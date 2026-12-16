"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";

const CHRISTMAS_STREAM = "https://bigrradio.cdnstream1.com/5190_128";
const BLUEGRASS_PICKS = [
  { title: "Blue Moon of Kentucky", artist: "Bill Monroe", id: "xtpiqdN2lJk" },
  { title: "How Mountain Girls Can Love", artist: "The Stanley Brothers", id: "dZVqClIwVOM" },
  { title: "Little Maggie", artist: "The Stanley Brothers", id: "kFECy0CgFLQ" },
  { title: "Train 45", artist: "The Stanley Brothers", id: "_9KEIBHsxEo" },
  { title: "I'm a Man of Constant Sorrow", artist: "The Stanley Brothers", id: "jgyu2c-JBlc" },
  { title: "Mountain Dew", artist: "The Stanley Brothers", id: "x81du4NMHZ0" },
  { title: "You'll Never Leave Harlan Alive", artist: "Patty Loveless", id: "MjFcllICjUc" },
];

// Bluegrass Christmas playlist (YouTube embeds, tap-to-play — costs the
// site nothing). Stanley Brothers style, all oEmbed-checked embeddable.
const CHRISTMAS_PICKS = [
  { title: "Christmas Is Near", artist: "The Stanley Brothers", id: "PA5SbRvk55E" },
  { title: "Christmas Time's A-Comin'", artist: "Bill Monroe", id: "sbmpNsQOZd8" },
  { title: "I'm Going Home, It's Christmas Time", artist: "Ralph Stanley & the Clinch Mountain Boys", id: "aJYcLMVRZ2k" },
  { title: "It's Christmas Time", artist: "Larry Sparks", id: "Rvb9pTG0Xfw" },
  { title: "Santa Train", artist: "Patty Loveless", id: "kwUxHZFDyqU" },
  { title: "Mountain City Christmas", artist: "The Kody Norris Show", id: "mdDZF9yXVIY" },
  { title: "Smoky Mountain Christmas [Full Album]", artist: "Smoky Mountain Christmas", id: "lOlE0dzzMao" },
  { title: "Old Fashioned Christmas", artist: "Jimmy Martin", id: "8EMgqtkRgJk" },
];

const DISMISSED_KEY = "smoke-ember:player-hidden";
const SESSION_KEY = "smoke-ember:player-session";

// A single persistent player that lives in the site layout, so it keeps
// playing while you click between pages (the layout does not remount on
// in-app navigation). The picks panel is collapsed with height 0, never
// unmounted, so hiding it does not stop playback. A full page refresh
// still restarts playback.
//
// The bar is dismissible: the ✕ hides it (and stops anything playing) and
// a small "♪ Music" pill brings it back. It also sits above the mobile
// bottom nav instead of covering it, and the page gets exactly enough
// bottom padding for the bar's real height, so it never covers headings,
// buttons, or recipe steps.
export default function PlayerBar() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [radioPlaying, setRadioPlaying] = useState(false);
  const [picksOpen, setPicksOpen] = useState(false);
  const [currentPick, setCurrentPick] = useState(BLUEGRASS_PICKS[0]);
  const [picksAutoplay, setPicksAutoplay] = useState(false);
  const [showChristmas, setShowChristmas] = useState(false);
  const [currentStream, setCurrentStream] = useState(CHRISTMAS_STREAM);
  // Bump to force the YouTube player to remount (reload paused) when stopping.
  const [playerKey, setPlayerKey] = useState(0);
  const [resumeStart, setResumeStart] = useState(0);
  // Visitor hid the player with the ✕ — remembered across visits.
  const [dismissed, setDismissed] = useState(false);
  // Height of the mobile bottom nav (0 on desktop, where it is hidden).
  // The player sits above it instead of covering it.
  const [navHeight, setNavHeight] = useState(0);
  // The bluegrass Christmas track is the active player while it was
  // started with autoplay, even when the picks panel is closed (the panel
  // never unmounts, so the music keeps playing). Tapping its button again
  // only minimizes/reopens the panel — it never stops the music.
  const isBanjoPlaying = CHRISTMAS_PICKS.some((p) => p.id === currentPick.id) && picksAutoplay;
  useEffect(() => {
    // Christmas Classics is a November/December feature: it arrives with
    // the Christmas music on November 1. Checked on the visitor's own clock.
    setShowChristmas(new Date() >= new Date(2026, 10, 1));
    try {
      if (window.localStorage.getItem(DISMISSED_KEY) === "1") setDismissed(true);
    } catch {
      // Storage unavailable — the player just stays visible.
    }
    // Resume Bluegrass Picks across a full page load (browser back/forward
    // restore, a service-worker update reload, or a plain link) — in-app
    // navigation already keeps this layout mounted, but a reload used to
    // stop the music cold. Restores the song near where it left off.
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { id?: string; startedAt?: number };
        const pick = [...BLUEGRASS_PICKS, ...CHRISTMAS_PICKS].find((p) => p.id === saved.id);
        if (pick && saved.startedAt && Date.now() - saved.startedAt < 2 * 60 * 60 * 1000) {
          setCurrentPick(pick);
          setResumeStart(Math.max(0, Math.floor((Date.now() - saved.startedAt) / 1000)));
          setPicksAutoplay(true);
          setPicksOpen(true);
        }
      }
    } catch {
      // Storage unavailable — playback just starts fresh.
    }
    const measureNav = () => {
      const nav = document.querySelector('nav[aria-label="Main navigation"]') as HTMLElement | null;
      setNavHeight(nav ? nav.offsetHeight : 0);
    };
    measureNav();
    window.addEventListener("resize", measureNav);
    const playRadio = () => {
      audioRef.current?.play().catch(() => {});
    };
    window.addEventListener("smoke-ember:play-radio", playRadio);
    return () => {
      window.removeEventListener("resize", measureNav);
      window.removeEventListener("smoke-ember:play-radio", playRadio);
    };
  }, []);

  // Keep the page's bottom padding exactly the height of the fixed chrome
  // (player bar + mobile bottom nav), so the player never covers content.
  // When hidden, fall back to the layout's own padding.
  useEffect(() => {
    const applyPadding = () => {
      if (dismissed) {
        document.body.style.paddingBottom = "";
        return;
      }
      const h = barRef.current ? barRef.current.offsetHeight : 0;
      document.body.style.paddingBottom = `${h + navHeight}px`;
    };
    const clearForPrint = () => {
      document.body.style.paddingBottom = "";
    };
    applyPadding();
    window.addEventListener("resize", applyPadding);
    window.addEventListener("beforeprint", clearForPrint);
    window.addEventListener("afterprint", applyPadding);
    return () => {
      document.body.style.paddingBottom = "";
      window.removeEventListener("resize", applyPadding);
      window.removeEventListener("beforeprint", clearForPrint);
      window.removeEventListener("afterprint", applyPadding);
    };
  }, [picksOpen, dismissed, navHeight]);

  // Remember the playing pick for this tab session so a reload can resume it.
  useEffect(() => {
    try {
      if (picksAutoplay) {
        window.sessionStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ id: currentPick.id, startedAt: Date.now() - resumeStart * 1000 })
        );
      } else {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Storage unavailable — resume just won't happen.
    }
    // resumeStart intentionally excluded: it is the offset at restore time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picksAutoplay, currentPick]);

  // Stop everything that is playing: pause the radio stream and reload
  // the YouTube player paused, so nothing keeps playing in the background.
  const stopPlayback = () => {
    audioRef.current?.pause();
    setPicksAutoplay(false);
    setPicksOpen(false);
    setPlayerKey((k) => k + 1);
  };

  const hidePlayer = () => {
    stopPlayback();
    try {
      window.localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Storage unavailable — the player just hides for this visit.
    }
    setDismissed(true);
  };

  const showPlayer = () => {
    try {
      window.localStorage.removeItem(DISMISSED_KEY);
    } catch {
      // Storage unavailable — the player just shows for this visit.
    }
    setDismissed(false);
  };

  // One audio element: tapping the station plays it, tapping it again pauses.
  const playStream = (url: string) => {
    const a = audioRef.current;
    if (!a) return;
    if (currentStream === url) {
      if (a.paused) a.play().catch(() => {});
      else a.pause();
      return;
    }
    setCurrentStream(url);
    a.src = url;
    a.play().catch(() => {});
  };

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={showPlayer}
        aria-label="Show music player"
        style={{ bottom: navHeight + 12 }}
        className="fixed right-3 z-50 inline-flex items-center rounded-full border border-[#5f6f50] bg-cream px-3 py-2 text-xs font-semibold text-ink shadow backdrop-blur-md print:hidden"
      >
        ♪ Music
      </button>
    );
  }

  return (
    <div ref={barRef} style={{ bottom: navHeight }} className="fixed inset-x-0 z-50 print:hidden">
      <div className={`mx-auto max-w-6xl px-4 ${picksOpen ? "" : "h-px overflow-hidden"}`}>
        <div className="max-h-[62vh] overflow-y-auto rounded-t-2xl border border-cream/25 border-b-0 bg-[#5f6f50]">
          <iframe
            key={playerKey}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            frameBorder="0"
            height="220"
            src={`https://www.youtube.com/embed/${currentPick.id}${picksAutoplay ? `?autoplay=1${resumeStart > 5 ? `&start=${resumeStart}` : ""}` : ""}`}
            className="w-full bg-[#5f6f50]"
            title={`${currentPick.title} — ${currentPick.artist}`}
          />
          <div className="flex max-h-44 flex-wrap gap-2 overflow-y-auto px-3 pb-3">
            {BLUEGRASS_PICKS.map((pick) => (
              <button
                key={pick.id}
                type="button"
                onClick={() => {
                  track("play_pick", { song: pick.title, artist: pick.artist });
                  setResumeStart(0);
                  setPicksAutoplay(true);
                  setCurrentPick(pick);
                }}
                aria-label={`Play ${pick.title} by ${pick.artist}`}
                className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs ${
                  currentPick.id === pick.id
                    ? "border-ink bg-cream font-semibold text-ink shadow-sm underline decoration-[#5f6f50] decoration-2 underline-offset-4"
                    : "border-cream bg-cream text-ink hover:bg-[#e9d8b4]"
                }`}
              >
                {pick.title} — {pick.artist}
              </button>
            ))}
            <div className="w-full pt-2 text-xs font-semibold uppercase tracking-wide text-cream">🎄 Bluegrass Christmas</div>
            {CHRISTMAS_PICKS.map((pick) => (
              <button
                key={pick.id}
                type="button"
                onClick={() => {
                  track("play_pick", { song: pick.title, artist: pick.artist });
                  setResumeStart(0);
                  setPicksAutoplay(true);
                  setCurrentPick(pick);
                }}
                aria-label={`Play ${pick.title} by ${pick.artist}`}
                className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs ${
                  currentPick.id === pick.id
                    ? "border-ink bg-cream font-semibold text-ink shadow-sm underline decoration-[#5f6f50] decoration-2 underline-offset-4"
                    : "border-cream bg-cream text-ink hover:bg-[#e9d8b4]"
                }`}
              >
                {pick.title} — {pick.artist}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-cream/25 bg-[#5f6f50]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2">
          <div className="flex min-w-0 flex-1 flex-nowrap items-center gap-2 overflow-x-auto">
            {showChristmas && (
              <button
                type="button"
                onClick={() => playStream(CHRISTMAS_STREAM)}
                aria-label="Play or pause Christmas Classics"
                className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-ink bg-cream px-3 py-1.5 text-sm font-semibold text-ink shadow-sm hover:bg-[#e9d8b4]"
              >
                {radioPlaying && currentStream === CHRISTMAS_STREAM ? "❚❚ Christmas Classics" : "▶ Christmas Classics"}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (!picksOpen) track("open_bluegrass_picks", {});
                setPicksOpen((o) => !o);
              }}
              aria-label="Show or hide the bluegrass picks playlist"
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-cream bg-cream px-3 py-1.5 text-sm font-medium text-ink hover:bg-[#e9d8b4]"
            >
              Bluegrass Picks {picksOpen ? "▲" : "▼"}
            </button>
            {showChristmas && (
              <button
                type="button"
                onClick={() => {
                  if (isBanjoPlaying) {
                    // Minimize (or reopen) the panel only — the music keeps
                    // playing while Kelly goes to another page. Stopping is
                    // the ✕ hide button, never this one.
                    setPicksOpen((o) => !o);
                    return;
                  }
                  track("play_pick", { song: CHRISTMAS_PICKS[0].title, artist: CHRISTMAS_PICKS[0].artist });
                  setResumeStart(0);
                  setPicksAutoplay(true);
                  setCurrentPick(CHRISTMAS_PICKS[0]);
                  setPicksOpen(true);
                }}
                aria-label={isBanjoPlaying ? "Show or hide the bluegrass Christmas playlist, music keeps playing" : `Play ${CHRISTMAS_PICKS[0].title} by ${CHRISTMAS_PICKS[0].artist}`}
                className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-cream bg-cream px-3 py-1.5 text-sm font-medium text-ink hover:bg-[#e9d8b4]"
              >
                {isBanjoPlaying ? `🎄 Bluegrass Christmas ${picksOpen ? "▲" : "▼"}` : "🎄 Bluegrass Christmas"}
              </button>
            )}
            <span className="hidden shrink-0 text-xs text-cream md:inline">Streams from the stations — costs the site nothing.</span>
          </div>
          <button
            type="button"
            onClick={hidePlayer}
            aria-label="Hide music player"
            title="Hide music player"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cream bg-cream text-sm text-ink hover:bg-[#e9d8b4]"
          >
            ✕
          </button>
        </div>
      </div>
      <audio
        ref={audioRef}
        preload="none"
        src={currentStream}
        onPlay={() => {
          setRadioPlaying(true);
          track("play_station", { station: "Christmas Classics" });
        }}
        onPause={() => setRadioPlaying(false)}
      />
    </div>
  );
}

export type CompEvent = {
  name: string;
  start: string; // ISO date
  end: string;   // ISO date
  city: string;
  state: string;
  body: string; // KCBS | MBN | IBCA | ...
  note?: string;
  url?: string;
};

// Seeded October 2026 from the Memphis Barbecue Network public calendar.
// Refreshed January 2027 — MBN events plus KCBS events
// in the southern states. Refreshed monthly.
export const events: CompEvent[] = [
  {
    name: "The Hog Drop",
    start: "2026-12-29",
    end: "2027-01-01",
    city: "Unadilla",
    state: "GA",
    body: "MBN",
    note: "New Year's Eve cook-off",
  },
  {
    name: "Jimmy Jam BBQ Slam",
    start: "2027-01-08",
    end: "2027-01-09",
    city: "Elkton",
    state: "FL",
    body: "KCBS",
    note: "State championship",
  },
  {
    name: "15th Annual Taste of Blanchard",
    start: "2027-01-15",
    end: "2027-01-16",
    city: "Blanchard",
    state: "LA",
    body: "KCBS",
  },
  {
    name: "Lakeland Pig Festival",
    start: "2027-01-21",
    end: "2027-01-24",
    city: "Lakeland",
    state: "FL",
    body: "KCBS",
    note: "State championship",
  },
  {
    name: "Great Mississippi Dixie National Barbecue Showdown",
    start: "2027-02-12",
    end: "2027-02-13",
    city: "Jackson",
    state: "MS",
    body: "MBN",
  },
  {
    name: "Ribs on the Ridge",
    start: "2027-02-19",
    end: "2027-02-20",
    city: "Haines City",
    state: "FL",
    body: "KCBS",
    note: "State championship",
  },
  {
    name: "Mission Farms - King of the Farm",
    start: "2027-02-26",
    end: "2027-02-27",
    city: "Iron Station",
    state: "NC",
    body: "KCBS",
  },
  {
    name: "Sip & Swine BBQ Festival",
    start: "2027-03-05",
    end: "2027-03-06",
    city: "Lawrenceville",
    state: "GA",
    body: "KCBS",
  },
  {
    name: "Boots, Brews, and BBQ Contest",
    start: "2027-03-12",
    end: "2027-03-14",
    city: "Fayetteville",
    state: "AR",
    body: "KCBS",
    note: "Double contest",
  },
  {
    name: "Foley BBQ & Blues Cook-Off",
    start: "2027-03-12",
    end: "2027-03-13",
    city: "Foley",
    state: "AL",
    body: "KCBS",
    note: "Backyard only",
  },
  {
    name: "Small Town Showdown",
    start: "2027-03-12",
    end: "2027-03-13",
    city: "Shady Hills",
    state: "FL",
    body: "KCBS",
  },
  {
    name: "Speed & Feed BBQ Festival & Car Show",
    start: "2027-03-12",
    end: "2027-03-13",
    city: "Darlington",
    state: "SC",
    body: "KCBS",
  },
  {
    name: "BBQ Gives Back",
    start: "2027-03-19",
    end: "2027-03-21",
    city: "Urbanna",
    state: "VA",
    body: "KCBS",
    note: "Double contest",
  },
  {
    name: "Smoke on the Shores BBQ Championship",
    start: "2027-03-19",
    end: "2027-03-20",
    city: "Lebanon",
    state: "TN",
    body: "KCBS",
  },
  {
    name: "Kickin' It Route 66 Barbecue Challenge",
    start: "2027-03-26",
    end: "2027-03-27",
    city: "St. Robert",
    state: "MO",
    body: "KCBS",
  },
  {
    name: "Atoka BBQ Fest",
    start: "2027-04-09",
    end: "2027-04-10",
    city: "Atoka",
    state: "TN",
    body: "MBN",
  },
  {
    name: "22nd Bi-Annual Spring BBQ Throwdown",
    start: "2027-04-16",
    end: "2027-04-17",
    city: "Marksville",
    state: "LA",
    body: "KCBS",
  },
  {
    name: "Groove, Smoke & Grill",
    start: "2027-04-23",
    end: "2027-04-24",
    city: "Fairburn",
    state: "GA",
    body: "KCBS",
  },
  {
    name: "Smoke on the Water BBQ Festival",
    start: "2027-04-23",
    end: "2027-04-24",
    city: "Florence",
    state: "AL",
    body: "KCBS",
    note: "Backyard only",
  },
  {
    name: "Smokin' in the Creek BBQ Contest",
    start: "2027-04-23",
    end: "2027-04-24",
    city: "Sugar Creek",
    state: "MO",
    body: "KCBS",
  },
  {
    name: "Southaven Springfest",
    start: "2027-04-23",
    end: "2027-04-24",
    city: "Southaven",
    state: "MS",
    body: "MBN",
  },
  {
    name: "Bear-B-Q",
    start: "2027-04-30",
    end: "2027-05-01",
    city: "New Bern",
    state: "NC",
    body: "KCBS",
  },
  {
    name: "Dr. George Smith BBQ Brawl",
    start: "2027-04-30",
    end: "2027-05-01",
    city: "Murfreesboro",
    state: "TN",
    body: "KCBS",
  },
  {
    name: "Quein' On the Red",
    start: "2027-04-30",
    end: "2027-05-01",
    city: "Alexandria",
    state: "LA",
    body: "KCBS",
  },
  {
    name: "21st Annual Boss Hog State Championship Cook-Off",
    start: "2027-05-06",
    end: "2027-05-08",
    city: "Waynesboro",
    state: "GA",
    body: "KCBS",
    note: "State championship",
  },
  {
    name: "Memphis in May World Championship Barbecue Cooking Contest",
    start: "2027-05-12",
    end: "2027-05-15",
    city: "Memphis",
    state: "TN",
    body: "MBN",
    note: "50th anniversary",
  },
  {
    name: "High on the Hog Festival",
    start: "2027-05-14",
    end: "2027-05-16",
    city: "Winchester",
    state: "TN",
    body: "KCBS",
    note: "Backyard only; double contest",
  },
  {
    name: "Que on the Yazoo",
    start: "2027-05-21",
    end: "2027-05-22",
    city: "Greenwood",
    state: "MS",
    body: "MBN",
  },
  {
    name: "Sweetwater Campground BBQ Contest",
    start: "2027-05-21",
    end: "2027-05-22",
    city: "Loranger",
    state: "LA",
    body: "KCBS",
  },
  {
    name: "KCBS World Invitational",
    start: "2027-05-28",
    end: "2027-05-30",
    city: "Lebanon",
    state: "TN",
    body: "KCBS",
    note: "World Chicken and Rib Finals",
  },
  {
    name: "Robertson County BBQ Throwdown",
    start: "2027-06-11",
    end: "2027-06-12",
    city: "Springfield",
    state: "TN",
    body: "KCBS",
  },
  {
    name: "10th Annual Cooking on the Creek BBQ Battle",
    start: "2027-06-18",
    end: "2027-06-19",
    city: "Biloxi",
    state: "MS",
    body: "KCBS",
  },
  {
    name: "Rhythm & BBQ Festival",
    start: "2027-06-18",
    end: "2027-06-19",
    city: "Morris",
    state: "IL",
    body: "KCBS",
    note: "Backyard only",
  },
  {
    name: "Knox County Ring of Smoke",
    start: "2027-06-25",
    end: "2027-06-26",
    city: "Edina",
    state: "MO",
    body: "KCBS",
  },
  {
    name: "Chillin & Grillin in the Glades",
    start: "2027-07-16",
    end: "2027-07-17",
    city: "Wise",
    state: "VA",
    body: "KCBS",
  },
  {
    name: "16th Annual BBQ Bash",
    start: "2027-07-30",
    end: "2027-07-31",
    city: "Morgan City",
    state: "LA",
    body: "KCBS",
  },
  {
    name: "Battle of the Blue Ridge",
    start: "2027-08-06",
    end: "2027-08-07",
    city: "Swannanoa",
    state: "NC",
    body: "KCBS",
  },
  {
    name: "Bucks Birds and BBQ",
    start: "2027-08-20",
    end: "2027-08-21",
    city: "Brookhaven",
    state: "MS",
    body: "KCBS",
  },
  {
    name: "20th Annual Smokin' Oldies BBQ Cook-off",
    start: "2027-09-10",
    end: "2027-09-11",
    city: "Port Allen",
    state: "LA",
    body: "KCBS",
  },
  {
    name: "Pigmaster's BBQ Challenge",
    start: "2027-09-17",
    end: "2027-09-18",
    city: "Connelly Springs",
    state: "NC",
    body: "KCBS",
  },
  {
    name: "The Shed BBQ",
    start: "2027-09-17",
    end: "2027-09-18",
    city: "Ocean Springs",
    state: "MS",
    body: "KCBS",
  },
  {
    name: "Big BBQ Bash",
    start: "2027-09-24",
    end: "2027-09-25",
    city: "Townsend",
    state: "TN",
    body: "KCBS",
  },
  {
    name: "Great Ruleville Roast",
    start: "2027-09-24",
    end: "2027-09-25",
    city: "Ruleville",
    state: "MS",
    body: "MBN",
  },
  {
    name: "Bartlett BBQ Fest & Carshow",
    start: "2027-10-01",
    end: "2027-10-02",
    city: "Bartlett",
    state: "TN",
    body: "MBN",
  },
  {
    name: "MS Delta Barbecue State Championship/Cleveland Octoberfest",
    start: "2027-10-08",
    end: "2027-10-09",
    city: "Cleveland",
    state: "MS",
    body: "MBN",
    note: "State championship",
  },
  {
    name: "Highland Oaks BBQ Festival",
    start: "2027-10-15",
    end: "2027-10-17",
    city: "Sturgis",
    state: "MS",
    body: "MBN",
  },
  {
    name: "Bolivar BBQ Blowout and Music Festival",
    start: "2027-10-22",
    end: "2027-10-23",
    city: "Bolivar",
    state: "TN",
    body: "MBN",
  },
  {
    name: "Boo-B-Que BBQ Championship",
    start: "2027-10-29",
    end: "2027-10-30",
    city: "Oak Grove",
    state: "MO",
    body: "KCBS",
  },
];

export function monthLabel(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function dayLabel(iso: string) {
  return new Date(iso + "T12:00:00").getDate().toString();
}

export function monthShort(iso: string) {
  return new Date(iso + "T12:00:00")
    .toLocaleDateString("en-US", { month: "short" })
    .toUpperCase();
}

export function dateRange(e: CompEvent) {
  const s = new Date(e.start + "T12:00:00");
  const en = new Date(e.end + "T12:00:00");
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  if (e.start === e.end) return s.toLocaleDateString("en-US", opts);
  return `${s.toLocaleDateString("en-US", opts)} – ${en.toLocaleDateString("en-US", opts)}`;
}

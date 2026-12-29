"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type R = { slug:string; title:string; protein:string; pitTemp?:string; finish?:string; wood?:string; hours?:{min:number;max:number}; summary?:string; image?:string };
const RULES: {k:string[]; title:string; body:string}[] = [
 {k:["wrap","foil","butcher paper","paper"],title:"Wrap — Smoke-Ember way",body:"Wrap only on a time crunch. Butcher paper if you wrap; foil loses some of your bark. Spares 2-2-1, baby backs 2-1-1 if wrapping."},
 {k:["rib","ribs","spare","baby back"],title:"Ribs — Smoke-Ember way",body:"Spares about 5 hours with 2-2-1 in butcher paper if wrapping. Baby backs about 3½–4½ hours at 250°F, 2-1-1 if wrapping. Bend and pull-back tell done. Rest 10 minutes."},
 {k:["rest","resting"],title:"Resting — Smoke-Ember way",body:"Resting is the biggest tip. Cut too soon and the juice runs on the board instead of staying in the meat."},
 {k:["binder","mustard","heinz"],title:"Binder — Smoke-Ember way",body:"Heinz 57, not mustard. Thin coat, faint caramel."},
 {k:["cold meat","room temperature","fridge"],title:"Cold meat — Smoke-Ember way",body:"Cold meat on the pit. It takes smoke better."},
 {k:["liquid smoke"],title:"Liquid smoke — Smoke-Ember way",body:"Liquid smoke is a sin here. Smoke it on the grill instead."},
 {k:["wood","chips","chunks"],title:"Wood — Smoke-Ember way",body:"Oak or hickory for beef and pork, apple or pecan for chicken. Poultry wood palm-sized, chips one small handful dry, no reloading, no soaked chips."},
];
const CHIPS=["How long for ribs?","Should I wrap?","Brisket temp and time","Chicken wood and temp","What binder?"];
export default function AskSmokeEmber(){
 const [recipes,setRecipes]=useState<R[]>([]); const [q,setQ]=useState(""); const [asked,setAsked]=useState("");
 useEffect(()=>{fetch("/api/catalog").then(r=>r.json()).then(d=>setRecipes(d.recipes||[])).catch(()=>{});},[]);
 const query=(asked||"").toLowerCase();
 const rule=RULES.find(r=>r.k.some(k=>query.includes(k)));
 const words=query.replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!["how","long","what","temp","temperature","time","cook","smoke","smoked","the","for","and"].includes(w));
 const scored=recipes.map(r=>{let s=0;const t=r.title.toLowerCase();words.forEach(w=>{if(t.includes(w))s+=5;if(r.slug.includes(w))s+=4;if(r.protein.includes(w))s+=2;if((r.summary||"").toLowerCase().includes(w))s+=1;});return{r,s};}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,5).map(x=>x.r);
 const top=scored[0];
 const talk=()=>{const SR=(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition; if(!SR){alert("Talk button is not supported on this browser. Type it instead.");return;} const rec=new SR(); rec.lang="en-US"; rec.onresult=(e:any)=>{const text=e.results[0][0].transcript; setQ(text); setAsked(text);}; rec.start();};
 return <div className="mx-auto max-w-3xl px-4 py-8">
  <h1 className="text-center font-display text-5xl font-bold text-ink">Ask Smoke-Ember</h1>
  <p className="mt-2 text-center text-xl text-[#55663f]">Ask about a cook. Answers come from {recipes.length?`${recipes.length} `:""} written recipes — temp, time, wood, and the recipe.</p>
  <div className="mt-6 rounded-3xl border border-[#d8c9a8] bg-[#fffaf0] p-4 shadow-sm sm:p-6">
   <label className="text-lg font-bold text-ink" htmlFor="ask">What are you cooking?</label>
   <textarea id="ask" value={q} onChange={e=>setQ(e.target.value)} rows={3} placeholder="How long for ribs?" className="mt-2 w-full rounded-2xl border border-[#d8c9a8] bg-white p-4 text-xl text-ink"/>
   <div className="mt-3 flex gap-3">
    <button onClick={()=>setAsked(q)} className="flex-1 rounded-2xl bg-[#55663f] px-4 py-4 text-xl font-extrabold text-white">Ask</button>
    <button onClick={talk} className="rounded-2xl border border-[#55663f] px-5 py-4 text-xl font-extrabold text-[#55663f]">🎤 Talk</button>
   </div>
   <div className="mt-4 flex flex-wrap gap-2">{CHIPS.map(c=><button key={c} onClick={()=>{setQ(c);setAsked(c);}} className="rounded-full bg-[#f3ead8] px-4 py-2 text-base font-bold text-ink">{c}</button>)}</div>
  </div>
  {asked&&<section className="mt-6 rounded-3xl border border-[#d8c9a8] bg-[#fffaf0] p-5 shadow-sm sm:p-6" aria-live="polite">
   {rule&&<><h2 className="font-display text-3xl font-bold text-ink">{rule.title}</h2><p className="mt-2 text-xl leading-relaxed text-ink">{rule.body}</p></>}
   {top?<div className={rule?"mt-6 border-t border-[#d8c9a8] pt-5":""}>
    <h2 className="font-display text-3xl font-bold text-ink">{top.title}</h2>
    {top.summary&&<p className="mt-2 text-lg text-ink/80">{top.summary}</p>}
    <div className="mt-4 grid grid-cols-2 gap-3 text-center">
     {top.pitTemp&&<div className="rounded-2xl bg-[#f3ead8] p-4"><p className="text-sm font-bold uppercase text-[#55663f]">Pit temp</p><p className="text-2xl font-extrabold text-ink">{top.pitTemp}</p></div>}
     {top.hours&&<div className="rounded-2xl bg-[#f3ead8] p-4"><p className="text-sm font-bold uppercase text-[#55663f]">Time</p><p className="text-2xl font-extrabold text-ink">{top.hours.min}–{top.hours.max} hrs</p></div>}
     {top.wood&&<div className="rounded-2xl bg-[#f3ead8] p-4"><p className="text-sm font-bold uppercase text-[#55663f]">Wood</p><p className="text-2xl font-extrabold text-ink">{top.wood}</p></div>}
     {top.finish&&<div className="rounded-2xl bg-[#f3ead8] p-4"><p className="text-sm font-bold uppercase text-[#55663f]">Done when</p><p className="text-lg font-extrabold text-ink">{top.finish}</p></div>}
    </div>
    <Link href={top.protein==="desserts"?`/desserts/${top.slug}`:`/recipes/${top.slug}`} className="mt-5 block rounded-2xl bg-[#55663f] px-4 py-4 text-center text-xl font-extrabold text-white">Open the full recipe →</Link>
    {scored.length>1&&<div className="mt-5"><p className="font-bold text-ink">More like it:</p><ul className="mt-2 space-y-2">{scored.slice(1).map(r=><li key={r.slug}><Link className="text-lg font-bold text-[#55663f] underline" href={r.protein==="desserts"?`/desserts/${r.slug}`:`/recipes/${r.slug}`}>{r.title}</Link></li>)}</ul></div>}
   </div>:!rule&&<p className="text-xl text-ink">I could not find that in the written recipes yet. Try the meat or dish name — brisket, ribs, chicken, ham.</p>}
  </section>}
 </div>;
}

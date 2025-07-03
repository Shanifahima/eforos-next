"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HomeAdmin() {
  const [data,setData]   = useState(null);
  const [saving,setSav]  = useState(false);

  useEffect(()=>{ fetch("/api/home").then(r=>r.json()).then(setData); }, []);

  // עוזר לשנות ערכים
  const setField = (path,val)=>{
    const copy = structuredClone(data);
    const ref  = path.slice(0,-1).reduce((o,k)=>o[k],copy);
    ref[path.at(-1)] = val;
    setData(copy);
  };

  const save = async ()=>{
    setSav(true);
    await fetch("/api/home",{method:"PUT",headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    setSav(false); alert("עודכן!");
  };

  if(!data) return <p className="p-10">טוען…</p>;

  const { hero={}, highlights=[], about={} } = data;

  return (
    <>
      <header><Navbar/></header>

      <main className="mx-auto w-full max-w-4xl p-6 space-y-12">
        <h1 className="text-2xl font-bold text-center">עריכת דף הבית</h1>

        {/* Hero */}
        <fieldset className="border p-4 rounded-lg space-y-4">
          <legend className="font-semibold">Hero</legend>

          <input className="w-full border p-2 rounded"
                 value={hero.title}
                 onChange={e=>setField(['hero','title'],e.target.value)}/>

          <textarea className="w-full min-h-24 border p-2 rounded"
                    value={hero.subtitle}
                    onChange={e=>setField(['hero','subtitle'],e.target.value)}/>

          <input className="w-full border p-2 rounded"
                 value={hero.ctaText}
                 onChange={e=>setField(['hero','ctaText'],e.target.value)}/>
        </fieldset>

        {/* Highlights */}
        {highlights.map((h,i)=>(
          <fieldset key={i} className="border p-4 rounded-lg space-y-4">
            <legend className="font-semibold">Highlight {i+1}</legend>

            <input className="w-full border p-2 rounded"
                   value={h.icon}
                   onChange={e=>setField(['highlights',i,'icon'],e.target.value)}/>

            <input className="w-full border p-2 rounded"
                   value={h.heading}
                   onChange={e=>setField(['highlights',i,'heading'],e.target.value)}/>

            <textarea className="w-full min-h-20 border p-2 rounded"
                      value={h.text}
                      onChange={e=>setField(['highlights',i,'text'],e.target.value)}/>
          </fieldset>
        ))}

        {/* About */}
        <fieldset className="border p-4 rounded-lg space-y-4">
          <legend className="font-semibold">About</legend>

          <input className="w-full border p-2 rounded"
                 value={about.heading}
                 onChange={e=>setField(['about','heading'],e.target.value)}/>

          {about.paragraphs.map((p,i)=>(
            <textarea key={i}
                      className="w-full min-h-20 border p-2 rounded"
                      value={p}
                      onChange={e=>setField(['about','paragraphs',i],e.target.value)}/>
          ))}
        </fieldset>

        <button onClick={save}
                disabled={saving}
                className="bg-emerald-600 text-white px-8 py-2 rounded disabled:opacity-50">
          {saving? "שומר…" : "שמור שינויים"}
        </button>
      </main>

      <Footer/>
    </>
  );
}

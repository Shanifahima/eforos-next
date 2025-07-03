"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CommunityAdmin() {
  const [data, setData] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/community").then(r => r.json()).then(setData);
  }, []);

  const handleChange = (secIdx, paraIdx, val) => {
    const copy = structuredClone(data);
    copy.sections[secIdx].paragraphs[paraIdx] = val;
    setData(copy);
  };

  const save = async () => {
    setSaving(true);
    await fetch("/api/community", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    setSaving(false);
    alert("עודכן!");
  };

  if (!data) return <p className="p-10">טוען…</p>;

  return (
    <>
      <header><Navbar /></header>

      <main className="mx-auto w-full max-w-5xl p-6 space-y-12">
        <h1 className="text-2xl font-bold text-center">עריכת דף עשייה בקהילה</h1>

        {data.sections.map((sec, i) => (
          <fieldset key={i} className="border p-6 rounded-xl space-y-4">
            <legend className="font-semibold">{sec.heading}</legend>

            {sec.paragraphs.map((txt, j) => (
              <textarea
                key={j}
                className="w-full border p-6 rounded"
                rows={3}
                value={txt}
                onChange={e => handleChange(i, j, e.target.value)}
              />
            ))}
          </fieldset>
        ))}

        <button
          onClick={save}
          disabled={saving}
          className="bg-emerald-600 text-white px-8 py-2 rounded disabled:opacity-50"
        >
          {saving ? "שומר…" : "שמור שינויים"}
        </button>
      </main>

      <Footer />
    </>
  );
}

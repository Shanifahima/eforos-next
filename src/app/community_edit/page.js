"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* מבנה ריק – יבטיח map בטוח */
const EMPTY = {
  title:    "עשייה בקהילה",
  sections: [{ heading: "", paragraphs: [""] }],
};

export default function CommunityAdmin() {
  const [data,   setData]   = useState(null);
  const [saving, setSaving] = useState(false);

  /* טעינה */
  useEffect(() => {
    fetch("/api/community")
      .then(r => r.json())
      .then(doc => setData({ ...EMPTY, ...doc }));
  }, []);

  /* עוזרי-שינוי */
  const setField = (path, val) => {
    setData(prev => {
      const copy = structuredClone(prev);
      const ref  = path.slice(0, -1).reduce((o, k) => o[k], copy);
      ref[path.at(-1)] = val;
      return copy;
    });
  };

  const addSection   = () => setField(["sections", data.sections.length], { heading: "", paragraphs: [""] });
  const removeSec    = i  => setData(prev => ({ ...prev, sections: prev.sections.filter((_,idx)=>idx!==i) }));
  const addParagraph = (secIdx) =>
    setField(["sections", secIdx, "paragraphs", data.sections[secIdx].paragraphs.length], "");

  const removePara = (secIdx, paraIdx) =>
    setData(prev => {
      const copy = structuredClone(prev);
      copy.sections[secIdx].paragraphs =
        copy.sections[secIdx].paragraphs.filter((_, idx) => idx !== paraIdx);
      return copy;
    });

  /* שמירה */
  const save = async () => {
    setSaving(true);
    await fetch("/api/community", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    alert("עודכן!");
  };

  if (!data) return <p className="p-10">טוען…</p>;

  return (
    <>
      <header><Navbar/></header>

      <main className="mx-auto max-w-5xl p-6 space-y-12">
        <h1 className="text-2xl font-bold text-center">עריכת דף עשייה בקהילה</h1>

        {/* כותרת הדף */}
        <input
          className="w-full border p-2 rounded text-center text-xl font-semibold"
          value={data.title}
          onChange={e => setField(["title"], e.target.value)}
        />

        {/* כל הסקשנים */}
        {data.sections.map((sec, i) => (
          <fieldset key={i} className="border p-6 rounded-xl space-y-4 relative">
            <button
              type="button"
              title="מחק סקשן"
              onClick={() => removeSec(i)}
              className="absolute -top-3 -left-3 bg-red-600 text-white w-7 h-7 rounded-full"
            >×</button>

            <input
              className="w-full border p-2 rounded font-semibold"
              value={sec.heading}
              placeholder="כותרת סקשן"
              onChange={e => setField(["sections", i, "heading"], e.target.value)}
            />

            {sec.paragraphs.map((txt, j) => (
              <div key={j} className="relative">
                <button
                  type="button"
                  title="מחק פסקה"
                  onClick={() => removePara(i, j)}
                  className="absolute -top-2 -left-2 bg-red-600 text-white w-6 h-6 rounded-full"
                >×</button>

                <textarea
                  className="w-full border p-3 rounded min-h-24"
                  rows={3}
                  value={txt}
                  placeholder="תוכן הפסקה"
                  onChange={e => setField(["sections", i, "paragraphs", j], e.target.value)}
                />
              </div>
            ))}

            <button
              type="button"
              onClick={() => addParagraph(i)}
              className="bg-emerald-600 text-white px-4 py-1 rounded"
            >
              + פסקה
            </button>
          </fieldset>
        ))}

        <button
          type="button"
          onClick={addSection}
          className="bg-teal-700 text-white px-6 py-2 rounded"
        >
          + סקשן חדש
        </button>

        <button
          onClick={save}
          disabled={saving}
          className="bg-emerald-600 text-white px-8 py-2 rounded disabled:opacity-50"
        >
          {saving ? "שומר…" : "שמור שינויים"}
        </button>
      </main>

      <Footer/>
    </>
  );
}

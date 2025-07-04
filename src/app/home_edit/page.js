"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ───── ברירות-מחדל בטוחות ───── */
const EMPTY = {
  right: {
    heading: "",
    items: [{ title: "", text: "" }],
  },
  left: {
    heading: "",
    paragraphs: [""],
  },
};

export default function ServicesAdmin() {
  const [data,   setData]   = useState(null);
  const [saving, setSaving] = useState(false);

  /* ───── טעינה ראשונית ───── */
  useEffect(() => {
    fetch("/api/services")
      .then(r => r.json())
      .then(doc => setData({ ...EMPTY, ...doc }));   // מיזוג עם ברירת-מחדל
  }, []);

  /* ───── עוזר כללי לשינוי ערכים ───── */
  const setField = (path, val) => {
    setData(prev => {
      const copy = structuredClone(prev);
      const ref  = path.slice(0, -1).reduce((o, k) => o[k], copy);
      ref[path.at(-1)] = val;
      return copy;
    });
  };

  /* ───── הוספה / מחיקה ───── */
  const addItem       = () => setField(["right","items", data.right.items.length], { title:"", text:"" });
  const removeItem    = i  => setData(prev => ({ ...prev, right:{ ...prev.right, items: prev.right.items.filter((_,idx)=>idx!==i) }}));
  const addParagraph  = () => setField(["left","paragraphs", data.left.paragraphs.length], "");
  const removePara    = i  => setData(prev => ({ ...prev, left:{ ...prev.left, paragraphs: prev.left.paragraphs.filter((_,idx)=>idx!==i) }}));

  /* ───── שמירה למסד ───── */
  const save = async () => {
    setSaving(true);
    await fetch("/api/services", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    alert("עודכן!");
  };

  if (!data) return <p className="p-10">טוען…</p>;

  const { right, left } = data;

  return (
    <>
      <header><Navbar /></header>

      <main className="mx-auto max-w-4xl p-6 space-y-12">
        <h1 className="text-2xl font-bold text-center">עריכת דף השירותים</h1>

        {/* ───── Right Column (Services) ───── */}
        <fieldset className="border p-4 rounded-lg space-y-6">
          <legend className="font-semibold">Services (Right Column)</legend>

          <input
            className="w-full border p-2 rounded"
            value={right.heading}
            placeholder="כותרת עמודה"
            onChange={e => setField(["right","heading"], e.target.value)}
          />

          {right.items.map((it, i) => (
            <div key={i} className="border p-4 rounded space-y-2 relative">
              <button
                type="button"
                onClick={() => removeItem(i)}
                className="absolute -top-2 -left-2 bg-red-600 text-white w-6 h-6 rounded-full"
                title="מחיקה"
              >×</button>

              <input
                className="w-full border p-2 rounded"
                value={it.title}
                placeholder="כותרת שירות"
                onChange={e => setField(["right","items", i, "title"], e.target.value)}
              />
              <textarea
                className="w-full min-h-24 border p-2 rounded"
                value={it.text}
                placeholder="תיאור"
                onChange={e => setField(["right","items", i, "text"], e.target.value)}
              />
            </div>
          ))}

          <button type="button"
                  onClick={addItem}
                  className="bg-emerald-600 text-white px-4 py-1 rounded">
            + שירות חדש
          </button>
        </fieldset>

        {/* ───── Left Column (About) ───── */}
        <fieldset className="border p-4 rounded-lg space-y-6">
          <legend className="font-semibold">About (Left Column)</legend>

          <input
            className="w-full border p-2 rounded"
            value={left.heading}
            placeholder="כותרת עמודה"
            onChange={e => setField(["left","heading"], e.target.value)}
          />

          {left.paragraphs.map((p, i) => (
            <div key={i} className="relative">
              <button
                type="button"
                onClick={() => removePara(i)}
                className="absolute -top-2 -left-2 bg-red-600 text-white w-6 h-6 rounded-full"
                title="מחיקה"
              >×</button>

              <textarea
                className="w-full min-h-24 border p-2 rounded"
                value={p}
                placeholder="פסקה"
                onChange={e => setField(["left","paragraphs", i], e.target.value)}
              />
            </div>
          ))}

          <button type="button"
                  onClick={addParagraph}
                  className="bg-emerald-600 text-white px-4 py-1 rounded">
            + פסקה
          </button>
        </fieldset>

        {/* ───── Save Button ───── */}
        <button
          onClick={save}
          disabled={saving}
          className="bg-teal-700 text-white px-8 py-2 rounded disabled:opacity-50"
        >
          {saving ? "שומר…" : "שמור שינויים"}
        </button>
      </main>

      <Footer />
    </>
  );
}

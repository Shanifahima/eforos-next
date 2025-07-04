"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function InvestmentAdmin() {
  const [data,   setData]   = useState(null);
  const [saving, setSaving] = useState(false);

  /* שליפת התוכן הקיים */
  useEffect(() => {
    fetch("/api/investment")
      .then(r => r.json())
      .then(setData);
  }, []);

  const handleChange = (section, idx, val) => {
    const copy = structuredClone(data);
    copy[section].paragraphs[idx] = val;
    setData(copy);
  };

  const save = async () => {
    setSaving(true);
    await fetch("/api/investment", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setSaving(false);
    alert("הטקסט עודכן בהצלחה");
  };

  if (!data) return <p className="p-10">טוען…</p>;

  return (
    <>
      <header><Navbar /></header>

      <main className="mx-auto max-w-3xl p-6 space-y-8">
        <h1 className="text-2xl font-bold text-center">עריכת דף השקעות</h1>

        {["adrian", "sigmacity"].map(section => (
          <fieldset key={section} className="space-y-4 border p-4 rounded-xl">
            <legend className="font-bold">
              {section === "adrian" ? "Adrian Barska" : "Sigmacity Fund"}
            </legend>

            {data[section].paragraphs.map((txt, idx) => (
              <textarea
                key={idx}
                className="w-full border p-2 rounded"
                rows={3}
                value={txt}
                onChange={e => handleChange(section, idx, e.target.value)}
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

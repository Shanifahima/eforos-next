/*  src/app/admin/page.js  (Client Component)  */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);   // spinner בזמן בדיקת־session
  const [saving, setSaving]   = useState(false);    // מחסום כפול־קליק

  /*  כשהעמוד נטען – בודקים אם כבר יש Cookie "auth"  */
  useEffect(() => {
    fetch("/api/auth/me").then(res => {
      if (res.ok) setLoggedIn(true);
      setChecking(false);
    });
  }, []);

  /*  ניסיון התחברות  */
  const login = async () => {
    if (!password) return;
    setSaving(true);
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    setSaving(false);

    if (res.ok) {
      setLoggedIn(true);
      setPassword("");
    } else {
      alert("סיסמה שגויה");
    }
  };

  if (checking) return null;    // אפשר לשים spinner

  return (
    <>
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-16 text-center">
        {!loggedIn ? (
          <>
            <h1 className="text-2xl font-bold mb-6">🔒 התחברות כמנהל</h1>

            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="הכנס סיסמה"
              className="w-full border p-2 rounded mb-4"
            />

            <button
              onClick={login}
              disabled={saving}
              className="bg-blue-600 text-white px-6 py-2 rounded disabled:opacity-60"
            >
              {saving ? "בודק…" : "התחבר"}
            </button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-10">🎛️ דף ניהול</h1>

            <div className="grid grid-cols-1 gap-6">
              <Link href="/investment_edit">
                <button className="bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 w-full">
                  עריכת דף אפיקי השקעה נוספים
                </button>
              </Link>

              <Link href="/community_edit">
                <button className="bg-green-600 text-white py-3 px-6 rounded hover:bg-green-700 w-full">
                  עריכת דף עשייה בקהילה
                </button>
              </Link>

              <Link href="/marketing_edit">
                <button className="bg-purple-600 text-white py-3 px-6 rounded hover:bg-purple-700 w-full">
                  עריכת דף פרויקטים בשיווק ותכנון
                </button>
              </Link>

              <Link href="/home_edit">
                <button className="bg-gray-700 text-white py-3 px-6 rounded hover:bg-gray-800 w-full">
                  עריכת דף הבית
                </button>
              </Link>
            </div>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

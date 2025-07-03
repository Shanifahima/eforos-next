"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const checkPassword = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setLoggedIn(true);
    } else {
      alert("סיסמה שגויה");
    }
  };

  return (
    <>
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-16 text-center">
        {!loggedIn ? (
          <>
            <h1 className="text-2xl font-bold mb-4">🔒 התחברות כמנהל</h1>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="הכנס סיסמה"
              className="w-full border p-2 rounded mb-4"
            />
            <button
              onClick={checkPassword}
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              התחבר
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

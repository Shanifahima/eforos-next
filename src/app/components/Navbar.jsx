"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);

  return (
    <nav
      className="
        h-16                /* 64 px – פס צר יותר */
        px-6                /* רווח אופקי */
        flex items-center justify-between
        shadow-sm bg-white z-20
        sticky top-0
      "
    >
      {/* לוגו */}
      <div className="eforos-logo">
        <Link href="/">
          {/* h-10 = 40 px שיתאים לגובה החדש */}
          <img src="/images/eforos.png" alt="Eforos logo" className="h-10" />
        </Link>
      </div>

      {/* כפתור המבורגר (מוצג במובייל בלבד) */}
      <button
        className={`hamburger ${open ? "open" : ""} block md:hidden h-6 w-8`}
        onClick={toggle}
        aria-label="פתח תפריט"
      >
        <span />{/* פסים מצוירים ב-CSS חיצוני שקיים אצלך */}
      </button>

      {/* תפריט דסקטופ */}
      <ul className="desktop hidden md:flex gap-10 text-[17px]">
        <li><Link href="/community">עשייה בקהילה</Link></li>
        <li><Link href="/marketing">פרויקטים בשיווק ותכנון</Link></li>
        <li><Link href="/investment">אפיקי השקעה נוספים</Link></li>
        <li><Link href="/contact">צרו קשר</Link></li>
      </ul>

      {/* תפריט מובייל – נפתח בסלייד/פייד (סגנון ב-CSS הקיים שלך) */}
      <ul className={`mobile ${open ? "open" : ""} md:hidden absolute top-16 left-0 w-full bg-white shadow-lg`}>
        <li><Link href="/community"  onClick={toggle}>עשייה בקהילה</Link></li>
        <li><Link href="/marketing"  onClick={toggle}>פרויקטים בשיווק ותכנון</Link></li>
        <li><Link href="/investment" onClick={toggle}>אפיקי השקעה נוספים</Link></li>
        <li><Link href="/contact"    onClick={toggle}>צרו קשר</Link></li>
      </ul>
    </nav>
  );
}

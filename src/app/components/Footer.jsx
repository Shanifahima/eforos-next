"use client";

export default function Footer() {
  return (
    <>
      {/* שכבת-בניינים – קבועה במסך */}
      <div
        className="
          fixed bottom-0 left-0 w-full h-48   
          bg-[url('/images/B.png')]
          bg-bottom bg-no-repeat bg-cover
          pointer-events-none z-50
        "
      />

      {/* מידע טקסטואלי – גלול רגיל */}
      <footer className="relative z-10 pb-48"> {/* ‎pb-48 = חיץ בגובה הבניינים */}
      </footer>
    </>
  );
}

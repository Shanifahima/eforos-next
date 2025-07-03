"use client";
import { useState, useEffect } from "react";

export default function ProjectsGallery() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);

  /* טעינת הפרויקטים */
  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then(setProjects);
  }, []);

  return (
    <>
      {/* ────── גריד כרטיסים – קטן יותר ────── */}
      <section
        className="
          relative z-10
          grid gap-6                /* פחות רווח בין כרטיסים */
          sm:grid-cols-3            /* 3 בעמודה במסכים קטנים */
          lg:grid-cols-4            /* 4 בעמודה במסכים גדולים */
        "
      >
        {projects.map((prj) => (
          <article
            key={prj._id}
            onClick={() => setSelected(prj)}
            className="
              bg-white cursor-pointer rounded-2xl
              shadow overflow-hidden hover:shadow-lg transition
            "
          >
            {/* תמונה נמוכה יותר – 8rem */}
            {prj.image ? (
              <img
                src={prj.image}
                alt={prj.name}
                className="h-32 w-full object-cover"     /* h-32 = 8rem */
              />
            ) : (
              <div className="h-32 w-full bg-gray-100" />
            )}

            {/* ריפוד וטיפוגרפיה מצומצמים */}
            <div className="p-3">
              <h3 className="font-semibold text-base">{prj.name}</h3>
              <p className="text-sm text-gray-600">{prj.status}</p>
            </div>
          </article>
        ))}
      </section>

      {/* ────── פופ-אפ ללא שינוי (max-w-md, w-80%) ────── */}
      {selected && (
        <div
          className="
            fixed inset-0 z-[1000] flex items-center justify-center
            bg-black/60 backdrop-blur-sm
          "
          onClick={() => setSelected(null)}
        >
          <div
            className="
              bg-white rounded-2xl
              max-w-md w-[80%] p-6 shadow-2xl
              relative transition-all
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* כפתור ✕ */}
            <button
              aria-label="סגור"
              onClick={() => setSelected(null)}
              className="
                absolute top-3 right-3
                text-3xl leading-none text-[#174963]
                bg-transparent border-none hover:opacity-80
              "
            >
              &times;
            </button>

            {selected.image ? (
              <img
                src={selected.image}
                alt={selected.name}
                className="rounded-lg mb-6 w-full h-48 object-cover"
              />
            ) : (
              <div className="rounded-lg mb-6 w-full h-48 bg-gray-100" />
            )}

            <h2 className="text-2xl font-bold mb-4">{selected.name}</h2>
            <p className="text-gray-700 whitespace-pre-line">
              {selected.summary}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

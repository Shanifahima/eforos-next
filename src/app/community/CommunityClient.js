'use client';

import { useEffect, useState } from 'react';
import '../styles/community.css';

export default function CommunityClient() {
  /* state */
  const [title,     setTitle]     = useState('');
  const [sections,  setSections]  = useState([]);

  /* fetch once */
  useEffect(() => {
    (async () => {
      const res  = await fetch('/api/community');
      const json = await res.json();
      console.log('🔵 DATA_FROM_API /community', json);

      setTitle(json.title ?? '');
      setSections(Array.isArray(json.sections) ? json.sections : []);
    })().catch(console.error);
  }, []);

  if (!sections.length)
    return <p style={{ textAlign: 'center' }}>טוען…</p>;

  /* חלוקה לשתי עמודות */
  const mid           = Math.ceil(sections.length / 2);
  const rightSections = sections.slice(0,  mid);
  const leftSections  = sections.slice(mid);

  return (
    <>
      {/* כותרת הדף */}
      <h1 className="text-3xl font-bold text-center mt-20 mb-12">{title}</h1>

      {/* שתי עמודות + קו מפריד */}
      <main className="community-grid">
        {/* ימנית */}
        <div className="right-col space-y-8">
          {rightSections.map((sec, i) => (
            <section key={i}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs?.map((p, j) => (
                <p key={j} className="whitespace-pre-line leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="separator" />

        {/* שמאלית */}
        <div className="left-col space-y-8">
          {leftSections.map((sec, i) => (
            <section key={i}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs?.map((p, j) => (
                <p key={j} className="whitespace-pre-line leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
    </>
  );
}

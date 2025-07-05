'use client';

import { useEffect, useState } from 'react';
import './styles/main.css';            // משתמש באותו CSS של community

export default function ServicesClient() {
  const [title, setTitle] = useState('');
  const [right, setRight] = useState({});
  const [left,  setLeft]  = useState({});

  /* fetch once */
  useEffect(() => {
    (async () => {
      const res  = await fetch('/api/services');
      const json = await res.json();
      console.log('🔵 DATA_FROM_API /services', json);

      setTitle(json.title ?? '');
      setRight(json.right ?? {});
      setLeft(json.left ?? {});
    })().catch(console.error);
  }, []);

  if (!right.items && !left.paragraphs)
    return <p style={{ textAlign: 'center' }}>טוען…</p>;

  return (
    <>
      {/* כותרת העמוד */}
      <h1 className="text-3xl font-bold text-center mt-20 mb-12">{title}</h1>

      {/* שתי עמודות + קו מפריד */}
      <main className="community-grid">
        {/* ימנית – השירותים שלנו */}
        <div className="right-col space-y-6">
          {right.heading && <h2>{right.heading}</h2>}
          {right.items?.map((item, i) => (
            <section key={i}>
              <h3 className="font-semibold">{item.title}</h3>
              <p>{item.text}</p>
            </section>
          ))}
        </div>

        <div className="separator" />

        {/* שמאלית – עלינו */}
        <div className="left-col space-y-6">
          {left.heading && <h2>{left.heading}</h2>}
          {left.paragraphs?.map((p, i) => (
            <p key={i} className="whitespace-pre-line leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </main>
    </>
  );
}

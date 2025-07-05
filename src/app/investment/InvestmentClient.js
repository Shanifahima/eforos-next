'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';          // לא חובה – רק אם את מעדיפה <Image>
import '../styles/investment.css';

export default function InvestmentClient() {
  const [adrian,    setAdrian]    = useState({});
  const [sigmacity, setSigmacity] = useState({});

  /*── fetch once ──*/
  useEffect(() => {
    (async () => {
      try {
        const res  = await fetch('/api/investment');
        const json = await res.json();
        console.log('🔵 DATA_FROM_API', json);

        setAdrian(json.adrian ?? {});
        setSigmacity(json.sigmacity ?? {});
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  /*── loading ──*/
  if (!adrian.title && !sigmacity.title) {
    return <p style={{ textAlign: 'center' }}>טוען…</p>;
  }

  /*── render ──*/
  return (
    <main className="ab-sigmacity">
      {/* עמודת ימין – Adrian Barska */}
      <section className="ab-block">
        <img
          src="/images/AB.png"
          alt={adrian.title ?? 'Adrian Barska'}
          className="logo adrian-logo"
        />
        {adrian.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
      </section>

      <div className="separator" />

      {/* עמודת שמאל – Sigmacity Fund */}
      <section className="sigmacity-block">
        <img
          src="/images/sigmacitylogo.png"
          alt={sigmacity.title ?? 'Sigmacity Fund'}
          className="logo sigmacity-logo"
        />
        {sigmacity.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
      </section>
    </main>
  );
}

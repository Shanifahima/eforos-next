/* ─────────────────── src/app/community/page.js ─────────────────── */

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/community.css';

export const revalidate = 60;              // ISR: דקה

/* ─── שליפת תוכן מה-API ─────────────────────────────────────────── */
async function getContent() {
  // אם אנחנו ב-Vercel בזמן build / runtime → יש VERCEL_URL
  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL ?? 'http://localhost:3000';

  const res = await fetch(`${base}/api/community`, { next: { revalidate: 60 } });
  if (!res.ok) return {};                  // fallback ריק אם ה-API קרס
  return res.json();
}

/* ─── קומפוננטת הדף ─────────────────────────────────────────────── */
export default async function Community() {
  const { title, sections = [] } = await getContent();

  /* חוצים את המערך לשתי עמודות – חצי-חצי */
  const mid           = Math.ceil(sections.length / 2);
  const rightSections = sections.slice(0,  mid);
  const leftSections  = sections.slice(mid);

  return (
    <>
      <header><Navbar /></header>

      {/* כותרת העמוד */}
      <h1 className="text-3xl font-bold text-center mt-20 mb-12">{title}</h1>

      {/* ─── שתי עמודות + קו מפריד ─── */}
      <main className="community-grid">
        {/* עמודה ימנית */}
        <div className="right-col">
          {rightSections.map((sec, i) => (
            <section key={i}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
        </div>

        {/* קו אנכי מפריד */}
        <div className="separator" />

        {/* עמודה שמאלית */}
        <div className="left-col">
          {leftSections.map((sec, i) => (
            <section key={i}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

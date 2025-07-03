// src/app/investment/page.jsx  (React Server Component)
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import "../styles/investment.css";

export const metadata = { title: 'Efroos – אפיקי השקעה נוספים' };
export const revalidate = 60;   // יצירה מחדש פעם בדקה

/* ─── שליפת תוכן מה-API ─────────────────────────── */
async function getContent() {
  const base =
    process.env.VERCEL_URL            // קיים ב-Vercel (Preview + Prod)
      ? `https://${process.env.VERCEL_URL}`
      : process.env.BASE_URL ?? 'http://localhost:3000';

  const res = await fetch(`${base}/api/investment`, {
    next: { revalidate: 60 }          // ISR – רענון כל דקה
  });

  if (!res.ok) return {};             // fallback ריק אם ה-API נכשל
  return res.json();
}


export default async function Investment() {
  const { adrian = {}, sigmacity = {} } = await getContent();

  return (
    <>
      <header><Navbar /></header>

      <main className="ab-sigmacity">
        {/* עמודת ימין – Adrian Barska */}
        <section className="ab-block">
          <img src="/images/AB.png" alt={adrian.title} className="logo adrian-logo" />
          {adrian.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
        </section>

        <div className="separator" />

        {/* עמודת שמאל – Sigmacity Fund */}
        <section className="sigmacity-block">
          <img src="/images/sigmacitylogo.png" alt={sigmacity.title} className="logo sigmacity-logo" />
          {sigmacity.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
        </section>
      </main>

      <Footer />
    </>
  );
}

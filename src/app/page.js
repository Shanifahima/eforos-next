/**
 *  src/app/page.js   –  דף-הבית הדינאמי (Services + About)
 *  --------------------------------------------------------
 *  ▸ מושך נתונים מ-/api/services   (ISR – רענון פעם בדקה)
 *  ▸ מציג שתי עמודות וקו מפריד לפי services.json
 */

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './styles/main.css';   // משתמשים באותו CSS של ה-community (right-col / left-col / separator)

export const metadata  = { title: 'Efroos – השירותים שלנו' };
export const revalidate = 60;      // ISR: דקה

/* ─── שליפת תוכן מה-API ─────────────────────────── */
async function getContent() {
  const base =
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.BASE_URL ?? 'http://localhost:3000';

  const res = await fetch(`${base}/api/services`, { next: { revalidate: 60 } });
  if (!res.ok) return {};          // fallback ריק אם ה-API נכשל
  return res.json();
}


/* ─── קומפוננטת הדף ─────────────────────────────── */
export default async function ServicesPage() {
  const { right = {}, left = {} } = await getContent();
  const { title = [] } = await getContent();

  return (
    <>
      <header><Navbar /></header>
      {/* כותרת עמוד */}
        <h1 className="text-3xl font-bold text-center mt-20 mb-12">{title}</h1>
        
      {/* ─── שתי עמודות + קו מפריד ─── */}
      <main className="community-grid">
        {/* עמודה ימנית – השירותים שלנו */}
        <div className="right-col">
          {right.heading && <h2>{right.heading}</h2>}
          {right.items?.map((item, i) => (
            <section key={i}>
              <h3 className="font-semibold">{item.title}</h3>
              <p>{item.text}</p>
            </section>
          ))}
        </div>

        {/* קו אנכי מפריד */}
        <div className="separator" />

        {/* עמודה שמאלית – עלינו */}
        <div className="left-col">
          {left.heading && <h2>{left.heading}</h2>}
          {left.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </main>

      <Footer />
    </>
  );
}

// דף אפיקי-השקעה
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/investment.css';

export const metadata   = { title: 'Efroos – אפיקי השקעה נוספים' };
export const revalidate = 60;   // ISR: דקה

/*── שליפת תוכן מה-API ──────────────────────────*/
async function getContent() {
  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL ?? 'http://localhost:3000';

  const res = await fetch(`${base}/api/investment`, {
    next: { revalidate: 60 },
  });
  return res.ok ? res.json() : {};
}

/*── קומפוננטת הדף ──────────────────────────────*/
export default async function Investment() {
  const { adrian = {}, sigmacity = {} } = await getContent();

  return (
    <>
      <header><Navbar /></header>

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

      <Footer />
    </>
  );
}

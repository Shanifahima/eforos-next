// src/app/investment/page.jsx  (React Server Component)
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import "../styles/investment.css";

export const metadata = { title: 'Efroos – אפיקי השקעה נוספים' };
export const revalidate = 60;   // יצירה מחדש פעם בדקה

async function getContent() {
  const res = await fetch(`${process.env.BASE_URL}/api/investment`, {
    // RSC → fetch במצב force-cache
    next: { revalidate: 60 }
  });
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

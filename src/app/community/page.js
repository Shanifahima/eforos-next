/* /src/app/community/page.js */
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import "../styles/community.css";          // ← הקובץ שלך

export const revalidate = 60;              // ISR: דקה

async function getContent() {
  const base = process.env.BASE_URL ?? 'http://localhost:3000';
  return fetch(`${base}/api/community`, { next: { revalidate: 60 } })
         .then(r => r.json());
}

export default async function Community() {
  /* מושכים מה-API */
  const { title, sections = [] } = await getContent();

  /* חוצים את המערך לשתי עמודות – חצי-חצי */
  const mid           = Math.ceil(sections.length / 2);
  const rightSections = sections.slice(0,  mid);  // יוצג בצד ימין
  const leftSections  = sections.slice(mid);      // בצד שמאל

  return (
    <>
      <header><Navbar /></header>

      <main>
        {/* כותרת עמוד */}
        <h1 className="text-3xl font-bold text-center mt-20 mb-12">{title}</h1>

        {/* ─── שתי עמודות + קו ─── */}
        <div className="community-grid">
          {/* עמודה ימנית */}
          <div className="right-col">
            {rightSections.map((sec, i) => (
              <section key={i}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
              </section>
            ))}
          </div>

          {/* קו מפריד */}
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
        </div>
      </main>

      <Footer />
    </>
  );
}

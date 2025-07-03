import Navbar from "../components/Navbar";          // יחסית ל־src/app/contact
import "../styles/contact.css";                  // יחסית ל־src/app
import Footer from "../components/Footer";   // או "@/components/Footer" אם יש alias

export const metadata = { title: "Efroos – צרו קשר" };

export default function Contact() {
  return (
    <>
      {/* ───── ניווט ───── */}
      <header>
        <Navbar />
      </header>

      {/* ───── טופס צרו קשר ───── */}
      <main>
        <section className="contact-section">
          <form id="contact-form" className="form-container">
            {/* צד שמאל – תיבת טקסט ארוכה */}
            <div className="left-side">
              <textarea
                id="message"
                name="message"
                placeholder="איך אנחנו יכולים לעזור?"
                required
              />
            </div>

            {/* צד ימין – שדות קצרים */}
            <div className="right-side">
              <input
                type="text"
                id="name"
                name="name"
                placeholder="איך קוראים לך?"
                required
              />
              <input
                type="email"
                id="email"
                name="email"
                placeholder="מה האימייל שלך?"
                required
              />
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="מה מספר הפלאפון שלך?"
                required
              />
            </div>
          </form>

          <button form="contact-form" type="submit">
            שלח
          </button>
        </section>
      </main>

      {/* ───── Footer ───── */}
      <footer>
        <Footer />
      </footer>
    </>
    
  );
}

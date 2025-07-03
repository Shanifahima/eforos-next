import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectsGallery from "../components/ProjectsGallery";

export const metadata = { title: "Efroos – פרויקטים בשיווק ותכנון" };

export default function MarketingPage() {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <ProjectsGallery />
      </main>
      <Footer />
    </>
  );
}

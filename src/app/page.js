// דף-הבית (Services + About)
import Navbar         from './components/Navbar';
import Footer         from './components/Footer';
import ServicesClient from './ServicesClient';

export const metadata = { title: 'Efroos – השירותים שלנו' };

export default function HomePage() {
  return (
    <>
      <header><Navbar /></header>

      {/* כל התוכן נטען בצד-לקוח */}
      <ServicesClient />

      <Footer />
    </>
  );
}

// דף אפיקי-השקעה
import Navbar            from '../components/Navbar';
import Footer            from '../components/Footer';
import InvestmentClient  from './InvestmentClient';

export const metadata = { title: 'Efroos – אפיקי השקעה נוספים' };

export default function InvestmentPage() {
  return (
    <>
      <header><Navbar /></header>

      {/* התוכן נטען בצד-לקוח */}
      <InvestmentClient />

      <Footer />
    </>
  );
}

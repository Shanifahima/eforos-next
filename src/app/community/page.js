// דף עשייה-בקהילה (Server Component דק)
import Navbar          from '../components/Navbar';
import Footer          from '../components/Footer';
import CommunityClient from './CommunityClient';

export const metadata = { title: 'Efroos – עשייה בקהילה' };

export default function CommunityPage() {
  return (
    <>
      <header><Navbar /></header>

      {/* התוכן נטען בצד-לקוח */}
      <CommunityClient />

      <Footer />
    </>
  );
}

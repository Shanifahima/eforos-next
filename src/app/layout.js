import './globals.css';
import { IBM_Plex_Sans_Hebrew } from 'next/font/google';

const ibm = IBM_Plex_Sans_Hebrew({
  subsets: ['hebrew'],
  weight: ['400', '700'],   // ← חייבים לציין
  display: 'swap',          // (רשות) שיפור CLS
});

export const metadata = { title: 'Efroos' };

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl" className={ibm.className}>
      <body>{children}</body>
    </html>
  );
}

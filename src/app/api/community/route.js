import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';

const COL = 'pages';
const ID  = 'community';

/* ברירת-מחדל בטוחה כשאין תוכן במסד */
const EMPTY = {
  title:    'עשייה בקהילה',
  sections: [
    { heading: 'כותרת מדגם 1', paragraphs: ['פסקה ראשונה…', 'פסקה שנייה…'] },
    { heading: 'כותרת מדגם 2', paragraphs: ['עוד טקסט הדגמה…'] },
  ],
};

/* GET – ל-ISR ול-FE */
export async function GET() {
  const doc = await (await db()).collection(COL).findOne({ _id: ID });
  return NextResponse.json(doc ?? EMPTY);
}

/* PUT – שמירה מה-Admin */
export async function PUT(req) {
  // TODO: auth-check (isAdmin)
  const body = await req.json();
  await (await db()).collection(COL).updateOne(
    { _id: ID },
    { $set: { ...body, updatedAt: new Date() } },
    { upsert: true },
  );

  // מרענן את ISR של /community מיד (Next.js 14)
  import('next/cache').then(({ revalidatePath }) =>
    revalidatePath('/community'),
  );

  return NextResponse.json({ ok: true });
}

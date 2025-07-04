import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';

const COL = 'pages';
const ID  = 'services';

/* ── מסמך ריק עם שדות בטוחים ── */
const EMPTY = {
  hero:       { title: '', subtitle: '', ctaText: '' },
  highlights: [],                         // יתווספו כשיוזנו
  about:      { heading: '', paragraphs: [] },
};

/* GET – משמש גם את ISR וגם את דף-העריכה */
export async function GET() {
  const doc = await (await db()).collection(COL).findOne({ _id: ID });
  return NextResponse.json(doc ?? EMPTY);
}

/* PUT – שמירה מ-HomeAdmin */
export async function PUT(req) {
  // (כאן אפשר בדיקת-admin אם צריך)
  const body = await req.json();

  await (await db()).collection(COL).updateOne(
    { _id: ID },
    { $set: { ...body, updatedAt: new Date() } },
    { upsert: true }
  );

  // אם יש ISR בדף-הבית:
  import('next/cache').then(({ revalidatePath }) =>
    revalidatePath('/')            // מרענן את דף-הבית מיד
  );

  return NextResponse.json({ ok: true });
}

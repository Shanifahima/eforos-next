import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';          // alias "@/lib" → src/lib

const COL = 'pages';
const ID  = 'investment';

/*──── GET – שליפת תוכן הדף ────*/
export async function GET() {
  const doc = await (await db())
    .collection(COL)
    .findOne({ _id: ID });

  return NextResponse.json(doc ?? {});       // {} אם ריק
}

/*──── PUT – עדכון ע״י מנהל ────*/
export async function PUT(req) {
  // TODO: auth check (isAdmin) אם צריך
  const body = await req.json();             // { adrian, sigmacity }

  await (await db()).collection(COL).updateOne(
    { _id: ID },
    { $set: { ...body, updatedAt: new Date() } },
    { upsert: true }
  );

  // מבטלים קאש ISR של /investment
  // (Next.js 14) – אם את ב-13.4 השתמשי revalidateTag
  import('next/cache').then(({ revalidatePath }) =>
    revalidatePath('/investment')
  );

  return NextResponse.json({ ok: true });
}

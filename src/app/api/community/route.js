import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';

const COL = 'pages';
const ID  = 'community';

/* GET – החזרת תוכן */
export async function GET() {
  const doc = await (await db()).collection(COL).findOne({ _id: ID });
  return NextResponse.json(doc ?? {});
}

/* PUT – עדכון (מוגבל למנהל) */
export async function PUT(req) {
  // TODO: auth / role check
  const body = await req.json();
  await (await db()).collection(COL).updateOne(
    { _id: ID },
    { $set: { ...body, updatedAt: new Date() } },
    { upsert: true }
  );
  return NextResponse.json({ ok: true });
}

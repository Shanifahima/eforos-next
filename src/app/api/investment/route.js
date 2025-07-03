import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';

const COL = 'pages';
const ID  = 'investment';

/* GET – הצגת תוכן הדף */
export async function GET() {
  const doc = await (await db()).collection(COL).findOne({ _id: ID });
  return NextResponse.json(doc ?? {});
}

/* PUT – עדכון ע״י מנהל */
export async function PUT(req) {
  // authentication/authorization כאן ←
  const body = await req.json();              // { adrian, sigmacity }
  await (await db()).collection(COL).updateOne(
    { _id: ID },
    { $set: { ...body, updatedAt: new Date() } },
    { upsert: true }
  );
  return NextResponse.json({ ok: true });
}

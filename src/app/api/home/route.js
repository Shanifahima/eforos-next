import { NextResponse } from 'next/server';
import { db } from '../../../lib/mongodb';

const COL = 'pages';
const ID  = 'services';

export async function GET() {
  const doc = await (await db()).collection(COL).findOne({ _id: ID });
  return NextResponse.json(doc ?? {});
}

export async function PUT(req) {
  // Authentication check here (admin only)
  const body = await req.json();
  await (await db()).collection(COL).updateOne(
    { _id: ID },
    { $set: { ...body, updatedAt: new Date() } },
    { upsert: true }
  );
  return NextResponse.json({ ok: true });
}

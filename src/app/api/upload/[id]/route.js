// הורדה – app/api/upload/[id]/route.js
import { getBucket } from '../../../../lib/mongodb';
import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET(_req, { params }) {
  const bucket = await getBucket();
  const oid = new ObjectId(params.id);

  const fileInfo = await bucket.find({ _id: oid }).next();
  if (!fileInfo) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const stream = bucket.openDownloadStream(oid);
  return new NextResponse(stream, {
    headers: { 'Content-Type': fileInfo.metadata?.contentType ?? 'application/octet-stream' },
  });
}

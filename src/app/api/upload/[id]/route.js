// src/app/api/upload/[id]/route.js
import { NextResponse } from 'next/server';
import { ObjectId }     from 'mongodb';
import { getBucket }    from '../../../../lib/mongodb.js';

export async function GET(_req, ctx) {
  const { id } = await ctx.params;        // ✅ await!
  const bucket  = await getBucket();
  const file    = await bucket.find({ _id: new ObjectId(id) }).next();

  if (!file) return NextResponse.json({ error:'Not found' }, { status:404 });
    const stream = bucket.openDownloadStream(oid);
  return new NextResponse(stream, {
    headers: { 'Content-Type': fileInfo.metadata?.contentType ?? 'application/octet-stream' },
  });
}

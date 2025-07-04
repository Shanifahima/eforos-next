// src/app/api/upload/route.js
import { getBucket } from '../../../lib/mongodb';   // או '@/lib/…' עם alias
import { Readable } from 'stream';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req) {
  const data = await req.formData();
  const file = data.get('file');
  if (!file) return NextResponse.json({ error: 'no file' }, { status: 400 });

  const bucket = await getBucket();

  // המרה ל-Node ReadableStream
  const nodeRead = Readable.fromWeb(file.stream());

  // WritableStream של GridFS
  const uploadStream = bucket.openUploadStream(file.name, {
    metadata: { contentType: file.type },
  });

  // pipe & await
  nodeRead.pipe(uploadStream);
  await new Promise((resolve, reject) => {
    uploadStream.on('finish', resolve);
    uploadStream.on('error', reject);
  });

  return NextResponse.json({ id: uploadStream.id.toString() });
}

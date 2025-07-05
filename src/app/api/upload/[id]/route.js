// src/app/api/upload/[id]/route.js
import { ObjectId }     from 'mongodb';
import { NextResponse } from 'next/server';
import { getBucket }    from '../../../../lib/mongodb';

export async function GET(_req, ctx) {
  try {
    /* 1️⃣   שליפת הפרמטר בצורה אסינכרונית   */
    const { id } = await ctx.params;          // ← await חשוב!

    /* 2️⃣   צור ObjectId ושמור במשתנה בשם שתשתמש בו בהמשך   */
    const oid = new ObjectId(id);             // ← זה ה-oid החסר

    /* חיבור לבאקט וזרימת הקובץ */
    const bucket = await getBucket();
    const file   = await bucket.find({ _id: oid }).next();
    if (!file) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const stream = bucket.openDownloadStream(oid);
    return new NextResponse(stream, {
      headers: {
        'Content-Type':  file.contentType ?? 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

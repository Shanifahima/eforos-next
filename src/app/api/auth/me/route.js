import { NextResponse } from 'next/server';

export async function GET(req) {
  return req.cookies.get('auth')?.value === '1'
    ? NextResponse.json({ ok:true })
    : NextResponse.json({ ok:false }, { status:401 });
}

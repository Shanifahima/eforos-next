import { NextResponse } from 'next/server';

export async function POST(req) {
  const { password } = await req.json();

  const ok = password === process.env.ADMIN_PASSWORD;

  if (!ok)
    return NextResponse.json({ ok:false }, { status: 401 });

  /* עוגיית Session HttpOnly */
  const res = NextResponse.json({ ok:true });
  res.cookies.set('auth', '1', {
    httpOnly: true,
    secure:   process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge:   60 * 60,   // שעה
    path:     '/',
  });
  return res;
}

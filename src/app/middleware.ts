import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (req.cookies.get('auth')?.value !== '1') {
      return NextResponse.redirect(new URL('/login', req.url));  // או דף התחברות
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };

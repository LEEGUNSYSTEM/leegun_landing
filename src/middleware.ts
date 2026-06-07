import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE } from '@/lib/admin-auth';

/**
 * /admin 이하 페이지를 보호한다.
 * - /admin/login 은 누구나 접근 가능 (로그인 폼)
 * - 그 외에는 유효한 세션 쿠키가 없으면 로그인으로 리다이렉트
 *
 * /api/admin/* 는 미들웨어로 막지 않고(401 JSON 응답이 적절하므로)
 * 각 라우트 핸들러에서 isValidSession 으로 직접 확인한다.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  const expected = process.env.ADMIN_SESSION_TOKEN;

  if (!expected || token !== expected) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    if (pathname !== '/admin') {
      url.searchParams.set('next', pathname);
    }
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};

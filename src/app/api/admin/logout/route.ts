import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE } from '@/lib/admin-auth';

export const runtime = 'nodejs';

/**
 * 로그아웃: 세션 쿠키를 비우고 로그인 페이지로 리다이렉트.
 * 폼 POST 한 번으로 동작하도록 redirect 응답을 돌려준다.
 */
export async function POST(req: Request) {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
  return NextResponse.redirect(new URL('/admin/login', req.url), { status: 303 });
}

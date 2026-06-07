/**
 * 관리자 백오피스 인증 (단일 비밀번호 방식)
 *
 * 로그인 성공 시 httpOnly 쿠키에 ADMIN_SESSION_TOKEN 값을 심고,
 * 이후 요청에서 쿠키 값이 토큰과 일치하는지로 인증을 판단한다.
 * 미들웨어(Edge)와 라우트 핸들러(Node) 양쪽에서 import 되므로
 * 여기에는 firebase-admin 같은 Node 전용 모듈을 들이지 않는다.
 */
export const ADMIN_COOKIE = 'admin_session';

/** 세션 유지 기간 (초) — 7일 */
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24 * 7;

/** 쿠키 값이 서버 시크릿과 일치하는 유효한 세션인지 확인 */
export function isValidSession(cookieValue: string | undefined | null): boolean {
  const expected = process.env.ADMIN_SESSION_TOKEN;
  return Boolean(expected) && cookieValue === expected;
}

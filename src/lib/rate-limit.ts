/**
 * 프로세스 로컬 고정 윈도우 rate limiter.
 *
 * 서버리스 환경에서는 인스턴스별로 따로 카운트되므로 완전한 방어가 아니라
 * 완화 장치다(단일 인스턴스 기준 상한). 외부 저장소 없이 의존성 0으로 동작한다.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

const MAX_BUCKETS = 5000;

/** windowMs 동안 key당 limit회까지 허용. 허용되면 true. */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size >= MAX_BUCKETS) {
      for (const [k, b] of buckets) {
        if (b.resetAt <= now) buckets.delete(k);
      }
    }
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  bucket.count += 1;
  return bucket.count <= limit;
}

/** 프록시 헤더에서 클라이언트 IP 추출 (Vercel은 x-forwarded-for 보장) */
export function getClientIp(req: Request): string | null {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    null
  );
}

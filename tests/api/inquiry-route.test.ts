import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/email', () => ({
  sendInquiryEmail: vi.fn(),
}));
vi.mock('@/lib/firebase-admin', () => ({
  getDb: vi.fn(() => ({
    collection: vi.fn(() => ({
      add: vi.fn().mockResolvedValue({ id: 'doc1', update: vi.fn() }),
    })),
  })),
}));
vi.mock('firebase-admin/firestore', () => ({
  FieldValue: { serverTimestamp: () => 'TIMESTAMP' },
}));
// after()는 실제 요청 스코프가 필요하므로, 테스트에선 즉시 실행으로 대체
vi.mock('next/server', async (importOriginal) => {
  const actual = await importOriginal<typeof import('next/server')>();
  return {
    ...actual,
    after: (fn: () => unknown) => {
      void Promise.resolve()
        .then(fn)
        .catch(() => {});
    },
  };
});

import { POST } from '@/app/api/inquiry/route';
import { sendInquiryEmail } from '@/lib/email';
import { getDb } from '@/lib/firebase-admin';

const validPayload = {
  company: '목동',
  contactName: '김민규',
  email: 'minkyu@example.com',
  phone: '010-1234-5678',
  productInterest: 'HB-104',
  message: '수평형 표준 모델 견적 문의드립니다.',
  privacy: true,
};

// 테스트마다 다른 IP를 부여해 프로세스 전역 rate limiter 간섭을 피한다
let ipSeq = 0;
function makeReq(body: unknown, ip?: string) {
  ipSeq += 1;
  return new Request('http://localhost/api/inquiry', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip ?? `10.0.0.${ipSeq}`,
    },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  process.env.ENABLE_DB_SAVE = 'true';
});

describe('POST /api/inquiry', () => {
  it('returns 200 on valid input, saves to DB, and sends email in background', async () => {
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
    expect(getDb).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(sendInquiryEmail).toHaveBeenCalledOnce());
  });

  it('returns 400 on invalid input', async () => {
    const res = await POST(makeReq({ ...validPayload, email: 'bad' }));
    expect(res.status).toBe(400);
    expect(sendInquiryEmail).not.toHaveBeenCalled();
  });

  it('returns 200 and skips work when honeypot triggered', async () => {
    const res = await POST(makeReq({ ...validPayload, website: 'http://spam' }));
    expect(res.status).toBe(200);
    expect(sendInquiryEmail).not.toHaveBeenCalled();
  });

  it('returns 500 when DB save fails (DB-first policy)', async () => {
    (getDb as any).mockReturnValueOnce({
      collection: () => ({ add: () => Promise.reject(new Error('db down')) }),
    });
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(500);
  });

  it('returns 500 when DB is disabled and email send fails', async () => {
    process.env.ENABLE_DB_SAVE = 'false';
    (sendInquiryEmail as any).mockRejectedValueOnce(new Error('smtp down'));
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(500);
  });

  it('skips DB save entirely when ENABLE_DB_SAVE=false', async () => {
    process.env.ENABLE_DB_SAVE = 'false';
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
    expect(getDb).not.toHaveBeenCalled();
  });

  it('returns 429 after exceeding the per-IP rate limit', async () => {
    (sendInquiryEmail as any).mockResolvedValue(undefined);
    const ip = '203.0.113.99';
    let last: Response | null = null;
    for (let i = 0; i < 6; i += 1) {
      last = await POST(makeReq(validPayload, ip));
    }
    expect(last?.status).toBe(429);
  });
});

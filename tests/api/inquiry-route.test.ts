import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/email', () => ({
  sendInquiryEmail: vi.fn(),
}));
vi.mock('@/lib/firebase-admin', () => ({
  getDb: vi.fn(() => ({
    collection: vi.fn(() => ({
      add: vi.fn().mockResolvedValue({ id: 'doc1' }),
    })),
  })),
}));
vi.mock('firebase-admin/firestore', () => ({
  FieldValue: { serverTimestamp: () => 'TIMESTAMP' },
}));

import { POST } from '@/app/api/inquiry/route';
import { sendInquiryEmail } from '@/lib/email';
import { getDb } from '@/lib/firebase-admin';

const validPayload = {
  company: '디파트',
  contactName: '김민규',
  email: 'minkyu@example.com',
  phone: '010-1234-5678',
  productInterest: 'HB-104',
  message: '수평형 표준 모델 견적 문의드립니다.',
  privacy: true,
};

function makeReq(body: unknown) {
  return new Request('http://localhost/api/inquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  process.env.ENABLE_DB_SAVE = 'true';
});

describe('POST /api/inquiry', () => {
  it('returns 200 on valid input and sends email', async () => {
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
    expect(sendInquiryEmail).toHaveBeenCalledOnce();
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

  it('returns 500 when email send fails', async () => {
    (sendInquiryEmail as any).mockRejectedValueOnce(new Error('smtp down'));
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(500);
  });

  it('still returns 200 when DB save fails but email succeeds', async () => {
    (getDb as any).mockReturnValueOnce({
      collection: () => ({ add: () => Promise.reject(new Error('db down')) }),
    });
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
  });

  it('skips DB save entirely when ENABLE_DB_SAVE=false', async () => {
    process.env.ENABLE_DB_SAVE = 'false';
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
    expect(getDb).not.toHaveBeenCalled();
  });
});

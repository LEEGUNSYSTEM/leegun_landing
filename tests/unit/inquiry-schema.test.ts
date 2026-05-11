import { describe, it, expect } from 'vitest';
import { inquirySchema } from '@/lib/inquiry-schema';

const valid = {
  company: '디파트',
  contactName: '김민규',
  email: 'minkyu@example.com',
  phone: '010-1234-5678',
  productInterest: 'HB-104',
  message: '수평형 표준 모델 견적 문의드립니다. 월 1만개 포장 예정입니다.',
  privacy: true,
};

describe('inquirySchema', () => {
  it('accepts a fully valid payload', () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });

  it('accepts payload without optional phone and productInterest', () => {
    const { phone, productInterest, ...rest } = valid;
    expect(inquirySchema.safeParse(rest).success).toBe(true);
  });

  it('rejects missing company', () => {
    const r = inquirySchema.safeParse({ ...valid, company: '' });
    expect(r.success).toBe(false);
  });

  it('rejects invalid email format', () => {
    const r = inquirySchema.safeParse({ ...valid, email: 'not-an-email' });
    expect(r.success).toBe(false);
  });

  it('rejects when privacy is false', () => {
    const r = inquirySchema.safeParse({ ...valid, privacy: false });
    expect(r.success).toBe(false);
  });

  it('rejects message shorter than 10 chars', () => {
    const r = inquirySchema.safeParse({ ...valid, message: '짧음' });
    expect(r.success).toBe(false);
  });

  it('rejects company over 100 chars', () => {
    const r = inquirySchema.safeParse({ ...valid, company: 'A'.repeat(101) });
    expect(r.success).toBe(false);
  });

  it('rejects message over 2000 chars', () => {
    const r = inquirySchema.safeParse({ ...valid, message: 'A'.repeat(2001) });
    expect(r.success).toBe(false);
  });
});

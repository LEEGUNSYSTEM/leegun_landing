import { describe, it, expect } from 'vitest';
import { buildInquiryEmail } from '@/lib/email-template';

const base = {
  company: '디파트',
  contactName: '김민규',
  email: 'minkyu@example.com',
  phone: '010-1234-5678',
  productInterest: 'HB-104',
  message: '수평형 표준 모델 견적 문의드립니다.',
  privacy: true as const,
};

describe('buildInquiryEmail', () => {
  it('produces subject including company name', () => {
    const { subject } = buildInquiryEmail(base);
    expect(subject).toContain('디파트');
    expect(subject).toContain('견적 문의');
  });

  it('html includes all required fields', () => {
    const { html } = buildInquiryEmail(base);
    expect(html).toContain('디파트');
    expect(html).toContain('김민규');
    expect(html).toContain('minkyu@example.com');
    expect(html).toContain('010-1234-5678');
    expect(html).toContain('HB-104');
    expect(html).toContain('수평형 표준 모델 견적');
  });

  it('escapes script tags in user message', () => {
    const { html } = buildInquiryEmail({
      ...base,
      message: '<script>alert("xss")</script>'.padEnd(20, ' '),
    });
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('handles missing phone and productInterest gracefully', () => {
    const { html } = buildInquiryEmail({
      ...base,
      phone: '',
      productInterest: '',
    });
    expect(html).toContain('디파트');
    expect(html).toContain('-');
  });

  it('sets replyTo to the user email', () => {
    const { replyTo } = buildInquiryEmail(base);
    expect(replyTo).toBe('minkyu@example.com');
  });
});

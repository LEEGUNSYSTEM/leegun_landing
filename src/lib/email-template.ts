import type { InquiryInput } from './inquiry-schema';
import { escapeHtml } from './escape-html';

export interface BuiltEmail {
  subject: string;
  html: string;
  text: string;
  replyTo: string;
}

export function buildInquiryEmail(data: InquiryInput): BuiltEmail {
  const company = escapeHtml(data.company);
  const name = escapeHtml(data.contactName);
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone) || '-';
  const product = escapeHtml(data.productInterest) || '-';
  const message = escapeHtml(data.message).replace(/\n/g, '<br>');
  const receivedAt = new Date().toLocaleString('ko-KR', {
    timeZone: 'Asia/Seoul',
  });

  const subject = `[이건시스템 홈페이지] 새 견적 문의 - ${data.company}`;

  const html = `
<div style="font-family:-apple-system,'Noto Sans KR',sans-serif;max-width:640px;margin:0 auto;color:#12192b;">
  <h2 style="background:#1a4fa0;color:#fff;padding:16px 20px;border-radius:8px 8px 0 0;margin:0;font-size:18px;">
    새로운 견적 문의가 접수되었습니다
  </h2>
  <table style="width:100%;border-collapse:collapse;font-size:14px;">
    <tr><td style="padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #dce4f0;width:120px;font-weight:600;">회사명</td><td style="padding:10px 12px;border-bottom:1px solid #dce4f0;">${company}</td></tr>
    <tr><td style="padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #dce4f0;font-weight:600;">담당자</td><td style="padding:10px 12px;border-bottom:1px solid #dce4f0;">${name}</td></tr>
    <tr><td style="padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #dce4f0;font-weight:600;">이메일</td><td style="padding:10px 12px;border-bottom:1px solid #dce4f0;"><a href="mailto:${email}" style="color:#1a4fa0;">${email}</a></td></tr>
    <tr><td style="padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #dce4f0;font-weight:600;">연락처</td><td style="padding:10px 12px;border-bottom:1px solid #dce4f0;"><a href="tel:${phone}" style="color:#1a4fa0;">${phone}</a></td></tr>
    <tr><td style="padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #dce4f0;font-weight:600;">관심 제품</td><td style="padding:10px 12px;border-bottom:1px solid #dce4f0;">${product}</td></tr>
    <tr><td style="padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #dce4f0;font-weight:600;">접수일시</td><td style="padding:10px 12px;border-bottom:1px solid #dce4f0;">${receivedAt}</td></tr>
  </table>
  <div style="padding:16px 12px;border:1px solid #dce4f0;border-top:none;border-radius:0 0 8px 8px;background:#fff;">
    <div style="font-weight:600;margin-bottom:8px;">문의 내용</div>
    <div style="line-height:1.7;">${message}</div>
  </div>
  <p style="font-size:12px;color:#5a6a7e;margin-top:16px;text-align:center;">
    이 메일에 그대로 회신하면 문의자에게 답장이 전달됩니다.
  </p>
</div>`.trim();

  const text = [
    '새로운 견적 문의가 접수되었습니다.',
    '',
    `회사명: ${data.company}`,
    `담당자: ${data.contactName}`,
    `이메일: ${data.email}`,
    `연락처: ${data.phone || '-'}`,
    `관심 제품: ${data.productInterest || '-'}`,
    `접수일시: ${receivedAt}`,
    '',
    '문의 내용:',
    data.message,
  ].join('\n');

  return {
    subject,
    html,
    text,
    replyTo: data.email,
  };
}

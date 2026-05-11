import nodemailer from 'nodemailer';
import { buildInquiryEmail } from './email-template';
import type { InquiryInput } from './inquiry-schema';

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('SMTP env vars missing');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendInquiryEmail(data: InquiryInput): Promise<void> {
  const to = process.env.INQUIRY_TO_EMAIL;
  const fromName = process.env.INQUIRY_FROM_NAME || '이건시스템 견적 시스템';
  const fromEmail = process.env.SMTP_USER;

  if (!to || !fromEmail) {
    throw new Error('INQUIRY_TO_EMAIL or SMTP_USER missing');
  }

  const { subject, html, text, replyTo } = buildInquiryEmail(data);
  const transporter = getTransporter();

  await transporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to,
    subject,
    html,
    text,
    replyTo,
  });
}

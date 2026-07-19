import { NextResponse, after } from 'next/server';
import { createHash } from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { inquirySchema, type InquiryInput } from '@/lib/inquiry-schema';
import { sendInquiryEmail } from '@/lib/email';
import { getDb } from '@/lib/firebase-admin';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

/** IP당 10분에 5건까지 문의 접수 허용 (DB 쓰기·메일 폭주 방지) */
const INQUIRY_LIMIT = 5;
const INQUIRY_WINDOW_MS = 10 * 60 * 1000;

function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  return createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

async function saveInquiry(data: InquiryInput, req: Request) {
  const db = getDb();
  const ip = getClientIp(req);
  return db.collection('inquiries').add({
    company: data.company,
    contactName: data.contactName,
    email: data.email,
    phone: data.phone || null,
    productInterest: data.productInterest || null,
    message: data.message,
    status: 'new',
    createdAt: FieldValue.serverTimestamp(),
    userAgent: req.headers.get('user-agent') || null,
    ipHash: hashIp(ip),
    emailSent: false,
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req) ?? 'unknown';
  if (!rateLimit(`inquiry:${ip}`, INQUIRY_LIMIT, INQUIRY_WINDOW_MS)) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  if (typeof body === 'object' && body !== null && 'website' in body && (body as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
  }

  const dbEnabled = process.env.ENABLE_DB_SAVE !== 'false';

  // DB 저장이 핵심: 먼저 저장해 데이터를 확보한 뒤 즉시 응답하고,
  // 메일 발송(느림)은 응답 후 백그라운드(after)로 돌려 사용자를 기다리게 하지 않는다.
  if (dbEnabled) {
    let docRef;
    try {
      docRef = await saveInquiry(parsed.data, req);
    } catch (err) {
      console.error('[inquiry] db_failed', err);
      return NextResponse.json({ error: 'save_failed' }, { status: 500 });
    }

    after(async () => {
      try {
        await sendInquiryEmail(parsed.data);
        await docRef.update({ emailSent: true });
      } catch (err) {
        console.error('[inquiry] email_failed', err);
      }
    });

    return NextResponse.json({ ok: true });
  }

  // DB 저장이 꺼져 있으면 메일이 유일한 전달 경로이므로 동기로 보내 결과를 확인한다.
  try {
    await sendInquiryEmail(parsed.data);
  } catch (err) {
    console.error('[inquiry] email_failed', err);
    return NextResponse.json({ error: 'send_failed' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

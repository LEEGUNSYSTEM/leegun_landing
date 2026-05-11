import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { inquirySchema, type InquiryInput } from '@/lib/inquiry-schema';
import { sendInquiryEmail } from '@/lib/email';
import { getDb } from '@/lib/firebase-admin';

export const runtime = 'nodejs';

function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  return createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

async function saveInquiry(data: InquiryInput, req: Request) {
  const db = getDb();
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    null;
  await db.collection('inquiries').add({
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
    emailSent: true,
  });
}

export async function POST(req: Request) {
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

  const tasks: Promise<unknown>[] = [sendInquiryEmail(parsed.data)];
  if (dbEnabled) tasks.push(saveInquiry(parsed.data, req));

  const [emailResult, dbResult] = await Promise.allSettled(tasks);

  if (emailResult.status === 'rejected') {
    console.error('[inquiry] email_failed', emailResult.reason);
    return NextResponse.json({ error: 'send_failed' }, { status: 500 });
  }
  if (dbResult && dbResult.status === 'rejected') {
    console.error('[inquiry] db_failed', dbResult.reason);
  }
  return NextResponse.json({ ok: true });
}

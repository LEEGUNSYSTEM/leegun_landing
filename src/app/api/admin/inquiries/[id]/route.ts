import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, isValidSession } from '@/lib/admin-auth';
import { getDb } from '@/lib/firebase-admin';

export const runtime = 'nodejs';

const ALLOWED_STATUS = ['new', 'in_progress', 'done'] as const;
type Status = (typeof ALLOWED_STATUS)[number];

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  return isValidSession(cookieStore.get(ADMIN_COOKIE)?.value);
}

/** 상태 변경: { status: 'new' | 'in_progress' | 'done' } */
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const status =
    typeof body === 'object' && body !== null && 'status' in body
      ? (body as { status?: unknown }).status
      : undefined;

  if (typeof status !== 'string' || !ALLOWED_STATUS.includes(status as Status)) {
    return NextResponse.json({ error: 'invalid_status' }, { status: 400 });
  }

  try {
    await getDb().collection('inquiries').doc(id).update({ status });
    return NextResponse.json({ ok: true, status });
  } catch (e) {
    console.error('[admin] status_update_failed', e);
    return NextResponse.json({ error: 'update_failed' }, { status: 500 });
  }
}

/** 문의 삭제 (스팸 정리용) */
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    await getDb().collection('inquiries').doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('[admin] delete_failed', e);
    return NextResponse.json({ error: 'delete_failed' }, { status: 500 });
  }
}

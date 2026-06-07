import { getDb } from '@/lib/firebase-admin';
import { InquiryTable, type InquiryRecord } from './InquiryTable';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type LoadResult =
  | { ok: true; items: InquiryRecord[] }
  | { ok: false; error: string };

async function loadInquiries(): Promise<LoadResult> {
  try {
    const db = getDb();
    const snap = await db
      .collection('inquiries')
      .orderBy('createdAt', 'desc')
      .limit(500)
      .get();

    const items: InquiryRecord[] = snap.docs.map((doc) => {
      const d = doc.data();
      const createdAt =
        d.createdAt && typeof d.createdAt.toDate === 'function'
          ? d.createdAt.toDate().toISOString()
          : null;
      return {
        id: doc.id,
        company: d.company ?? '',
        contactName: d.contactName ?? '',
        email: d.email ?? '',
        phone: d.phone ?? null,
        productInterest: d.productInterest ?? null,
        message: d.message ?? '',
        status: d.status === 'in_progress' || d.status === 'done' ? d.status : 'new',
        createdAt,
      };
    });

    return { ok: true, items };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'unknown error' };
  }
}

export default async function AdminInquiriesPage() {
  const result = await loadInquiries();

  return (
    <>
      <header className="admin-bar">
        <div className="admin-bar__brand">
          <span className="admin-bar__title">상담 문의</span>
          <span className="admin-bar__sub">이건시스템 백오피스</span>
        </div>
        <form action="/api/admin/logout" method="post">
          <button className="admin-logout" type="submit">
            로그아웃
          </button>
        </form>
      </header>

      <main className="admin-main">
        {result.ok ? (
          <InquiryTable initialItems={result.items} />
        ) : (
          <div className="admin-card">
            <div className="admin-empty">
              <h2>데이터베이스에 연결할 수 없습니다</h2>
              <p>
                Firebase 환경변수가 설정되지 않았거나 잘못되었습니다.
                <br />
                <code>.env.local</code> 의 FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL /
                FIREBASE_PRIVATE_KEY 와 <code>ENABLE_DB_SAVE=true</code> 를 확인하세요.
              </p>
              <code>{result.error}</code>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

'use client';

import { useMemo, useState } from 'react';

export type InquiryStatus = 'new' | 'in_progress' | 'done';

export interface InquiryRecord {
  id: string;
  company: string;
  contactName: string;
  email: string;
  phone: string | null;
  productInterest: string | null;
  message: string;
  status: InquiryStatus;
  createdAt: string | null; // ISO
}

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: '신규',
  in_progress: '확인중',
  done: '완료',
};

const TABS: Array<{ key: 'all' | InquiryStatus; label: string }> = [
  { key: 'all', label: '전체' },
  { key: 'new', label: '신규' },
  { key: 'in_progress', label: '확인중' },
  { key: 'done', label: '완료' },
];

function formatDate(iso: string | null): string {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function InquiryTable({ initialItems }: { initialItems: InquiryRecord[] }) {
  const [items, setItems] = useState<InquiryRecord[]>(initialItems);
  const [tab, setTab] = useState<'all' | InquiryStatus>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const counts = useMemo(() => {
    const c = { all: items.length, new: 0, in_progress: 0, done: 0 };
    for (const it of items) c[it.status] += 1;
    return c;
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (tab !== 'all' && it.status !== tab) return false;
      if (!q) return true;
      return (
        it.company.toLowerCase().includes(q) ||
        it.contactName.toLowerCase().includes(q) ||
        it.email.toLowerCase().includes(q) ||
        (it.phone ?? '').toLowerCase().includes(q) ||
        (it.productInterest ?? '').toLowerCase().includes(q) ||
        it.message.toLowerCase().includes(q)
      );
    });
  }, [items, tab, query]);

  const selected = items.find((it) => it.id === selectedId) ?? null;

  async function updateStatus(id: string, status: InquiryStatus) {
    const prev = items;
    setBusy(true);
    setItems((cur) => cur.map((it) => (it.id === id ? { ...it, status } : it)));
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('failed');
    } catch {
      setItems(prev); // 롤백
      alert('상태 변경에 실패했습니다.');
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm('이 문의를 삭제할까요? 되돌릴 수 없습니다.')) return;
    const prev = items;
    setBusy(true);
    setItems((cur) => cur.filter((it) => it.id !== id));
    setSelectedId(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('failed');
    } catch {
      setItems(prev);
      alert('삭제에 실패했습니다.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="admin-toolbar">
        <div className="admin-tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              className="admin-tab"
              data-active={tab === t.key}
              onClick={() => setTab(t.key)}
              type="button"
            >
              {t.label}
              <span className="admin-tab__count">{counts[t.key]}</span>
            </button>
          ))}
        </div>
        <input
          className="admin-search"
          type="search"
          placeholder="회사·담당자·이메일·내용 검색"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="admin-card">
        {filtered.length === 0 ? (
          <div className="admin-empty">
            <h2>표시할 문의가 없습니다</h2>
            <p>{items.length === 0 ? '아직 접수된 상담 문의가 없습니다.' : '검색/필터 조건에 맞는 문의가 없습니다.'}</p>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>회사</th>
                <th>담당자</th>
                <th>연락처</th>
                <th>관심 제품</th>
                <th>상태</th>
                <th>접수일</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((it) => (
                <tr
                  key={it.id}
                  className="admin-row"
                  onClick={() => setSelectedId(it.id)}
                >
                  <td className="admin-row__company">{it.company}</td>
                  <td className="admin-row__name">{it.contactName}</td>
                  <td className="admin-row__muted">{it.phone || it.email}</td>
                  <td className="admin-row__muted">{it.productInterest || '-'}</td>
                  <td>
                    <span className="admin-badge" data-status={it.status}>
                      {STATUS_LABEL[it.status]}
                    </span>
                  </td>
                  <td className="admin-row__date">{formatDate(it.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selected && (
        <>
          <div
            className="admin-drawer-backdrop"
            onClick={() => setSelectedId(null)}
          />
          <aside className="admin-drawer">
            <div className="admin-drawer__head">
              <div>
                <div className="admin-drawer__title">{selected.company}</div>
                <span className="admin-badge" data-status={selected.status}>
                  {STATUS_LABEL[selected.status]}
                </span>
              </div>
              <button
                className="admin-drawer__close"
                onClick={() => setSelectedId(null)}
                aria-label="닫기"
                type="button"
              >
                ×
              </button>
            </div>

            <div className="admin-drawer__body">
              <div className="admin-field">
                <div className="admin-field__label">담당자</div>
                <div className="admin-field__value">{selected.contactName}</div>
              </div>
              <div className="admin-field">
                <div className="admin-field__label">이메일</div>
                <div className="admin-field__value">
                  <a href={`mailto:${selected.email}`}>{selected.email}</a>
                </div>
              </div>
              {selected.phone && (
                <div className="admin-field">
                  <div className="admin-field__label">연락처</div>
                  <div className="admin-field__value">
                    <a href={`tel:${selected.phone.replace(/[^0-9+]/g, '')}`}>
                      {selected.phone}
                    </a>
                  </div>
                </div>
              )}
              {selected.productInterest && (
                <div className="admin-field">
                  <div className="admin-field__label">관심 제품</div>
                  <div className="admin-field__value">{selected.productInterest}</div>
                </div>
              )}
              <div className="admin-field">
                <div className="admin-field__label">접수일</div>
                <div className="admin-field__value">{formatDate(selected.createdAt)}</div>
              </div>
              <div className="admin-field">
                <div className="admin-field__label">문의 내용</div>
                <div className="admin-field__value admin-message">{selected.message}</div>
              </div>
            </div>

            <div className="admin-drawer__actions">
              {(['new', 'in_progress', 'done'] as InquiryStatus[]).map((s) => (
                <button
                  key={s}
                  className="admin-status-btn"
                  data-active={selected.status === s}
                  disabled={busy || selected.status === s}
                  onClick={() => updateStatus(selected.id, s)}
                  type="button"
                >
                  {STATUS_LABEL[s]}
                </button>
              ))}
              <button
                className="admin-delete"
                disabled={busy}
                onClick={() => remove(selected.id)}
                type="button"
              >
                삭제
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

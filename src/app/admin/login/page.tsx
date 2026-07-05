'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  // 내부 경로만 허용 — 외부 URL·'//host' 형태로의 오픈 리다이렉트 차단
  const rawNext = params?.get('next');
  const next =
    rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//')
      ? rawNext
      : '/admin/inquiries';

  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.replace(next);
        router.refresh();
        return;
      }
      if (res.status === 401) {
        setError('비밀번호가 올바르지 않습니다.');
      } else if (res.status === 500) {
        setError('관리자 비밀번호가 서버에 설정되지 않았습니다. (.env)');
      } else {
        setError('로그인에 실패했습니다.');
      }
    } catch {
      setError('네트워크 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="admin-login">
      <form className="admin-login__card" onSubmit={onSubmit}>
        <h1 className="admin-login__title">관리자 로그인</h1>
        <p className="admin-login__sub">이건시스템 상담 문의 백오피스</p>

        <label className="admin-login__label" htmlFor="admin-password">
          비밀번호
        </label>
        <input
          id="admin-password"
          className="admin-login__input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          autoFocus
          required
        />

        <button className="admin-login__btn" type="submit" disabled={submitting}>
          {submitting ? '확인 중…' : '로그인'}
        </button>

        {error && <p className="admin-login__error">{error}</p>}
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

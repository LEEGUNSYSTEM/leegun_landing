# 이건시스템(Leegun System) 랜딩 페이지 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 정적 HTML 레퍼런스를 Next.js 15(App Router) 기반의 운영 가능한 랜딩 페이지로 재구축하고, 견적 문의 폼을 Nodemailer + Gmail SMTP로 메일 발송 + Firestore 백업까지 처리한다.

**Architecture:** Vercel 호스팅의 Next.js App Router. Server Component 기반 정적 섹션 + 인터랙션 필요한 곳만 `'use client'`. 폼 제출은 `/api/inquiry` 서버리스 함수가 받아 `Promise.allSettled`로 메일·DB를 병렬 처리. 환경변수로 발신자·수신자·DB 저장 토글을 제어.

**Tech Stack:** Next.js 15, TypeScript, React 19, Nodemailer, firebase-admin, react-hook-form, zod, @hookform/resolvers, Vitest, Playwright, Tailwind 미사용(레퍼런스 CSS 직 이식).

**Spec:** `docs/specs/2026-05-12-leegun-landing-design.md`

---

## 파일 구조 (최종 모습)

```
leegun-landing/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ globals.css
│  │  ├─ privacy/page.tsx
│  │  └─ api/inquiry/route.ts
│  ├─ components/
│  │  ├─ layout/{Header,MobileNav,Footer,BackToTop}.tsx
│  │  ├─ sections/{Hero,About,Products,Features,Applications,Trust,Contact}.tsx
│  │  └─ ui/{SectionHeader,ProductCard,ContactForm}.tsx
│  ├─ lib/
│  │  ├─ firebase-admin.ts
│  │  ├─ email.ts
│  │  ├─ email-template.ts
│  │  ├─ inquiry-schema.ts
│  │  └─ escape-html.ts
│  └─ data/products.ts
├─ public/images/
├─ tests/
│  ├─ unit/{inquiry-schema,email-template,escape-html}.test.ts
│  ├─ api/inquiry-route.test.ts
│  └─ e2e/landing.spec.ts
├─ vitest.config.ts
├─ playwright.config.ts
├─ .env.example
├─ .env.local            (gitignored)
├─ .gitignore
├─ next.config.ts
├─ tsconfig.json
└─ package.json
```

---

## Task 1: Next.js 프로젝트 초기화

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css` (전부 create-next-app이 생성)

- [ ] **Step 1: 빈 폴더가 git init 상태인지 확인**

Run: `git status`
Expected: `On branch main` + untracked `.omc/`, `docs/`만 보임

- [ ] **Step 2: create-next-app 실행 (현재 디렉토리에 설치)**

Run: `npx create-next-app@latest . --typescript --app --src-dir --eslint --no-tailwind --import-alias "@/*" --use-npm --skip-install`

Prompts answers: `Yes` for any (TypeScript Yes, ESLint Yes, App Router Yes). `--skip-install`로 일단 파일만 생성.

Expected: `src/app/layout.tsx`, `src/app/page.tsx`, `package.json` 등 생성. `docs/`, `.omc/`는 그대로 유지.

- [ ] **Step 3: 추가 의존성 정의를 package.json에 직접 추가**

`package.json`의 `dependencies`에 추가:
```json
"firebase-admin": "^12.6.0",
"nodemailer": "^6.9.16",
"react-hook-form": "^7.54.2",
"@hookform/resolvers": "^3.9.1",
"zod": "^3.24.1"
```

`devDependencies`에 추가:
```json
"@types/nodemailer": "^6.4.17",
"vitest": "^2.1.8",
"@vitejs/plugin-react": "^4.3.4",
"@playwright/test": "^1.49.1",
"jsdom": "^25.0.1"
```

- [ ] **Step 4: 한 번에 설치**

Run: `npm install`
Expected: 모든 패키지 설치 완료, `node_modules/` 생성, `package-lock.json` 생성. 경고 무시.

- [ ] **Step 5: dev 서버 정상 실행 확인**

Run: `npm run dev`
Expected: `Local: http://localhost:3000` 표시. 브라우저로 열어 기본 Next.js 페이지 보이는지 확인 후 `Ctrl+C`로 종료.

- [ ] **Step 6: .gitignore 확인 및 보강**

`.gitignore`에 다음 항목이 없으면 추가:
```
.env.local
.env*.local
/node_modules
/.next
/coverage
/playwright-report
/test-results
```

- [ ] **Step 7: 커밋**

```bash
git add .
git commit -m "chore: scaffold Next.js project with dependencies"
```

---

## Task 2: Vitest 설정

**Files:**
- Create: `vitest.config.ts`
- Modify: `package.json` (scripts 추가)

- [ ] **Step 1: vitest.config.ts 작성**

Create `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'node',
    globals: false,
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    exclude: ['tests/e2e/**', 'node_modules/**'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

- [ ] **Step 2: package.json scripts에 추가**

`scripts` 객체에 다음 키 추가 (기존 키 유지):
```json
"test": "vitest run",
"test:watch": "vitest",
"test:e2e": "playwright test"
```

- [ ] **Step 3: 빈 테스트 파일로 동작 확인**

Create `tests/smoke.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
describe('smoke', () => {
  it('runs', () => {
    expect(1 + 1).toBe(2);
  });
});
```

Run: `npm test`
Expected: `1 passed`

- [ ] **Step 4: 스모크 테스트 제거 후 커밋**

Run: `rm tests/smoke.test.ts`

```bash
git add .
git commit -m "chore: configure vitest"
```

---

## Task 3: 환경변수 파일 정의

**Files:**
- Create: `.env.example`, `.env.local`

- [ ] **Step 1: .env.example 생성 (커밋 대상)**

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
INQUIRY_TO_EMAIL=
INQUIRY_FROM_NAME=이건시스템 견적 시스템
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
ENABLE_DB_SAVE=true
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- [ ] **Step 2: .env.local 생성 (gitignored, 본인 개발용 임시값)**

`.env.local` (커밋 안 됨):
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-dev-gmail@gmail.com
SMTP_PASS=your-app-password
INQUIRY_TO_EMAIL=your-dev-gmail@gmail.com
INQUIRY_FROM_NAME=이건시스템 견적 시스템(DEV)
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
ENABLE_DB_SAVE=false
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

(실제 SMTP_PASS는 Google 계정 → 보안 → 앱 비밀번호 발급 후 입력. Firebase 값은 Task 7에서 채움)

- [ ] **Step 3: 커밋 (.env.example만 들어감)**

```bash
git add .env.example
git commit -m "chore: add env var template"
```

---

## Task 4: HTML 이스케이프 유틸 (TDD)

**Files:**
- Create: `src/lib/escape-html.ts`
- Test: `tests/unit/escape-html.test.ts`

- [ ] **Step 1: 실패 테스트 작성**

Create `tests/unit/escape-html.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { escapeHtml } from '@/lib/escape-html';

describe('escapeHtml', () => {
  it('escapes basic HTML metacharacters', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt;'
    );
  });

  it('escapes ampersand', () => {
    expect(escapeHtml('A & B')).toBe('A &amp; B');
  });

  it('escapes both quote types', () => {
    expect(escapeHtml(`"hi" 'there'`)).toBe('&quot;hi&quot; &#39;there&#39;');
  });

  it('returns empty string for null/undefined', () => {
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
  });

  it('passes through plain text unchanged', () => {
    expect(escapeHtml('안녕하세요 123')).toBe('안녕하세요 123');
  });
});
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test -- tests/unit/escape-html.test.ts`
Expected: FAIL — `Cannot find module '@/lib/escape-html'`

- [ ] **Step 3: 최소 구현**

Create `src/lib/escape-html.ts`:
```ts
export function escapeHtml(input: string | null | undefined): string {
  if (input == null) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test -- tests/unit/escape-html.test.ts`
Expected: 5 passed

- [ ] **Step 5: 커밋**

```bash
git add src/lib/escape-html.ts tests/unit/escape-html.test.ts
git commit -m "feat: add html escape utility with tests"
```

---

## Task 5: Zod 폼 스키마 (TDD)

**Files:**
- Create: `src/lib/inquiry-schema.ts`
- Test: `tests/unit/inquiry-schema.test.ts`

- [ ] **Step 1: 실패 테스트 작성**

Create `tests/unit/inquiry-schema.test.ts`:
```ts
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
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test -- tests/unit/inquiry-schema.test.ts`
Expected: FAIL — module not found

- [ ] **Step 3: 스키마 구현**

Create `src/lib/inquiry-schema.ts`:
```ts
import { z } from 'zod';

export const inquirySchema = z.object({
  company: z.string().trim().min(1, '회사명을 입력해 주세요.').max(100),
  contactName: z.string().trim().min(1, '담당자명을 입력해 주세요.').max(50),
  email: z.string().trim().email('올바른 이메일 형식을 입력해 주세요.'),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  productInterest: z.string().trim().max(50).optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, '문의 내용은 10자 이상 입력해 주세요.')
    .max(2000, '문의 내용이 너무 깁니다.'),
  privacy: z.literal(true, {
    errorMap: () => ({ message: '개인정보 수집·이용에 동의해 주세요.' }),
  }),
  // honeypot
  website: z.string().optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test -- tests/unit/inquiry-schema.test.ts`
Expected: 8 passed

- [ ] **Step 5: 커밋**

```bash
git add src/lib/inquiry-schema.ts tests/unit/inquiry-schema.test.ts
git commit -m "feat: add zod schema for inquiry form"
```

---

## Task 6: 메일 템플릿 빌더 (TDD)

**Files:**
- Create: `src/lib/email-template.ts`
- Test: `tests/unit/email-template.test.ts`

- [ ] **Step 1: 실패 테스트 작성**

Create `tests/unit/email-template.test.ts`:
```ts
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
    expect(html).toContain('-'); // 빈 필드는 '-'로 표시
  });

  it('sets replyTo to the user email', () => {
    const { replyTo } = buildInquiryEmail(base);
    expect(replyTo).toBe('minkyu@example.com');
  });
});
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test -- tests/unit/email-template.test.ts`
Expected: FAIL

- [ ] **Step 3: 템플릿 구현**

Create `src/lib/email-template.ts`:
```ts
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test -- tests/unit/email-template.test.ts`
Expected: 5 passed

- [ ] **Step 5: 커밋**

```bash
git add src/lib/email-template.ts tests/unit/email-template.test.ts
git commit -m "feat: add inquiry email template builder"
```

---

## Task 7: Firebase Admin 초기화

**Files:**
- Create: `src/lib/firebase-admin.ts`

(Firebase 콘솔에서 프로젝트를 만들고 서비스 계정 JSON을 받아 `.env.local`에 채워 넣는 것은 별도 수동 작업. 이 Task에서는 코드만)

- [ ] **Step 1: 초기화 모듈 작성**

Create `src/lib/firebase-admin.ts`:
```ts
import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';

let cachedApp: App | null = null;

function getAdminApp(): App {
  if (cachedApp) return cachedApp;
  const existing = getApps()[0];
  if (existing) {
    cachedApp = existing;
    return cachedApp;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKeyRaw = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKeyRaw) {
    throw new Error(
      'Firebase Admin env vars missing (FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY)'
    );
  }

  const privateKey = privateKeyRaw.replace(/\\n/g, '\n');

  cachedApp = initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
  });
  return cachedApp;
}

export function getDb(): Firestore {
  return getFirestore(getAdminApp());
}
```

- [ ] **Step 2: 컴파일 통과 확인**

Run: `npx tsc --noEmit`
Expected: 에러 없음

- [ ] **Step 3: 커밋**

```bash
git add src/lib/firebase-admin.ts
git commit -m "feat: add firebase admin singleton init"
```

---

## Task 8: Nodemailer 발송 모듈

**Files:**
- Create: `src/lib/email.ts`

- [ ] **Step 1: 모듈 작성**

Create `src/lib/email.ts`:
```ts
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
```

- [ ] **Step 2: 컴파일 통과 확인**

Run: `npx tsc --noEmit`
Expected: 에러 없음

- [ ] **Step 3: 커밋**

```bash
git add src/lib/email.ts
git commit -m "feat: add nodemailer-based email sender"
```

---

## Task 9: API Route /api/inquiry (TDD)

**Files:**
- Create: `src/app/api/inquiry/route.ts`
- Test: `tests/api/inquiry-route.test.ts`

- [ ] **Step 1: 실패 테스트 작성**

Create `tests/api/inquiry-route.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/email', () => ({
  sendInquiryEmail: vi.fn(),
}));
vi.mock('@/lib/firebase-admin', () => ({
  getDb: vi.fn(() => ({
    collection: vi.fn(() => ({
      add: vi.fn().mockResolvedValue({ id: 'doc1' }),
    })),
  })),
}));

import { POST } from '@/app/api/inquiry/route';
import { sendInquiryEmail } from '@/lib/email';

const validPayload = {
  company: '디파트',
  contactName: '김민규',
  email: 'minkyu@example.com',
  phone: '010-1234-5678',
  productInterest: 'HB-104',
  message: '수평형 표준 모델 견적 문의드립니다.',
  privacy: true,
};

function makeReq(body: unknown) {
  return new Request('http://localhost/api/inquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  process.env.ENABLE_DB_SAVE = 'true';
});

describe('POST /api/inquiry', () => {
  it('returns 200 on valid input and sends email', async () => {
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
    expect(sendInquiryEmail).toHaveBeenCalledOnce();
  });

  it('returns 400 on invalid input', async () => {
    const res = await POST(makeReq({ ...validPayload, email: 'bad' }));
    expect(res.status).toBe(400);
    expect(sendInquiryEmail).not.toHaveBeenCalled();
  });

  it('returns 200 and skips work when honeypot triggered', async () => {
    const res = await POST(makeReq({ ...validPayload, website: 'http://spam' }));
    expect(res.status).toBe(200);
    expect(sendInquiryEmail).not.toHaveBeenCalled();
  });

  it('returns 500 when email send fails', async () => {
    (sendInquiryEmail as any).mockRejectedValueOnce(new Error('smtp down'));
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(500);
  });

  it('still returns 200 when DB save fails but email succeeds', async () => {
    const { getDb } = await import('@/lib/firebase-admin');
    (getDb as any).mockReturnValueOnce({
      collection: () => ({ add: () => Promise.reject(new Error('db down')) }),
    });
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
  });

  it('skips DB save entirely when ENABLE_DB_SAVE=false', async () => {
    process.env.ENABLE_DB_SAVE = 'false';
    const { getDb } = await import('@/lib/firebase-admin');
    (sendInquiryEmail as any).mockResolvedValueOnce(undefined);
    const res = await POST(makeReq(validPayload));
    expect(res.status).toBe(200);
    expect(getDb).not.toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test -- tests/api/inquiry-route.test.ts`
Expected: FAIL — route not found

- [ ] **Step 3: API Route 구현**

Create `src/app/api/inquiry/route.ts`:
```ts
import { NextResponse } from 'next/server';
import { inquirySchema } from '@/lib/inquiry-schema';
import { sendInquiryEmail } from '@/lib/email';
import { getDb } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { createHash } from 'node:crypto';

export const runtime = 'nodejs';

function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  return createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

async function saveInquiry(data: any, req: Request) {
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
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot — 봇에게도 성공 응답
  if (body?.website) {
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test -- tests/api/inquiry-route.test.ts`
Expected: 6 passed

- [ ] **Step 5: 커밋**

```bash
git add src/app/api/inquiry/ tests/api/
git commit -m "feat: add inquiry API route with email + firestore"
```

---

## Task 10: 글로벌 CSS 이식

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: 기존 globals.css 삭제 후 레퍼런스 CSS 전체 복사**

`src/app/globals.css` 파일을 열어 기존 내용을 모두 지우고, `/Users/dajungjung/Desktop/pagestyle.css`의 내용을 그대로 붙여넣음.

- [ ] **Step 2: Font Awesome CDN 사용을 위해 layout.tsx에 link 태그 추가는 다음 Task에서 처리**

(현재 단계에서는 CSS만 이식)

- [ ] **Step 3: 빌드 통과 확인**

Run: `npm run build`
Expected: 빌드 성공 (HTML 마크업이 없어도 CSS는 컴파일됨)

- [ ] **Step 4: 커밋**

```bash
git add src/app/globals.css
git commit -m "style: port reference stylesheet to globals.css"
```

---

## Task 11: 루트 레이아웃 + 메타데이터

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: layout.tsx 재작성**

Replace `src/app/layout.tsx`:
```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '이건시스템 | Band Sealer 전문 제조기업',
  description:
    '이건시스템은 고성능 밴드씰러(Band Sealer) 전문 제조기업입니다. 수평형·수직형 다양한 모델로 모든 열가소성 필름 포장을 완벽하게 실링합니다.',
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  openGraph: {
    title: '이건시스템 | Band Sealer 전문 제조기업',
    description: '밴드씰러 전문 제조 — 수평형·수직형·중량물용 라인업',
    type: 'website',
    locale: 'ko_KR',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800&family=Roboto:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: 빌드 통과 확인**

Run: `npm run build`
Expected: 성공

- [ ] **Step 3: 커밋**

```bash
git add src/app/layout.tsx
git commit -m "feat: configure root layout with fonts and metadata"
```

---

## Task 12: 제품 데이터 분리

**Files:**
- Create: `src/data/products.ts`

- [ ] **Step 1: 데이터 파일 작성**

Create `src/data/products.ts`:
```ts
export type ProductCategory = 'horizontal' | 'vertical' | 'heavy';

export interface ProductItem {
  code: string;
  type: string;
  description: string;
  features: string[];
  icon: string; // Font Awesome class
  badge?: string;
  isOption?: boolean;
}

export const PRODUCT_TABS: { id: ProductCategory; label: string; icon: string }[] = [
  { id: 'horizontal', label: '수평형 (Horizontal)', icon: 'fa-arrows-alt-h' },
  { id: 'vertical', label: '수직형 (Vertical)', icon: 'fa-arrows-alt-v' },
  { id: 'heavy', label: '중량물용', icon: 'fa-weight-hanging' },
];

export const PRODUCTS: Record<ProductCategory, ProductItem[]> = {
  horizontal: [
    {
      code: 'HB-104',
      type: '수평형 표준 모델',
      description:
        '범용 열가소성 필름 실링에 최적화된 표준형 밴드씰러입니다. 안정적인 접착 강도와 우수한 내구성을 자랑합니다.',
      features: [
        '모든 열가소성 필름 실링 가능',
        '컨베이어 높이·각도 조절',
        '거셋백·레토르트 파우치 대응',
      ],
      icon: 'fa-compress-alt',
      badge: '베스트셀러',
    },
    {
      code: 'HB-102P',
      type: '수평형 탈기 모델',
      description:
        '탈기 장치(Air Extractor)가 내장되어 포장 내부 공기를 제거, 포장 부피를 최소화합니다.',
      features: ['내장형 탈기 장치(Air Extractor)', '포장 부피 최소화', '물류비 절감 효과'],
      icon: 'fa-wind',
    },
    {
      code: 'HB-104D',
      type: '수평형 더블 실링',
      description:
        '더블 실링 방식으로 더욱 강력하고 신뢰성 높은 밀봉을 제공합니다. 내용물 보호가 중요한 포장에 적합합니다.',
      features: ['더블 실링으로 강화된 밀봉력', '내용물 보호 극대화', '분진 환경에서도 완벽 실링'],
      icon: 'fa-layer-group',
    },
    {
      code: 'HB-104P',
      type: '수평형 프린터 내장',
      description:
        'Lot No.(제조일자 등) 인쇄 기능이 내장되어 있어 별도 인쇄 장비 없이 날짜 및 코드 마킹이 가능합니다.',
      features: ['Lot No. 인쇄 기능 내장', '제조일자·코드 마킹 가능', '별도 장비 불필요'],
      icon: 'fa-tag',
    },
  ],
  vertical: [
    {
      code: 'HB-104V',
      type: '수직형 표준 모델',
      description:
        '최신 수직형 디자인으로 조작이 간편합니다. 스탠드업 파우치 및 최대 5kg 중량물 포장에 적합합니다.',
      features: ['스탠드업 파우치 최적화', '본체·컨베이어 독립 높이 조절', '최대 5kg 포장 대응'],
      icon: 'fa-arrow-up',
      badge: '추천',
    },
    {
      code: 'HB-104VP',
      type: '수직형 프린터 내장',
      description:
        '수직형 모델에 Lot No. 인쇄 기능이 추가된 모델입니다. 스탠드업 파우치에 날짜·코드 인쇄가 동시에 가능합니다.',
      features: ['수직 + 인쇄 복합 기능', '스탠드업 파우치 대응', '효율적인 공정 통합'],
      icon: 'fa-print',
    },
    {
      code: 'HB-3620A',
      type: '수직형 중량물 5kg',
      description:
        '최대 5kg 포장에 특화된 수직형 모델. 쌀, 사료 등 과립·분말 제품의 스탠드업 파우치 포장에 최적입니다.',
      features: ['최대 5kg 중량 포장', '쌀·사료·분말 포장 최적', '견고한 구조 설계'],
      icon: 'fa-boxes',
    },
  ],
  heavy: [
    {
      code: 'HB-10420K',
      type: '수평형 20kg 중량물',
      description:
        '최대 20kg까지 처리 가능한 대용량 중량물 전용 밴드씰러. SUS304 스테인리스 재질로 부식에 강하고 위생적입니다.',
      features: [
        '최대 20kg 처리 가능',
        'SUS304 스테인리스 재질',
        'Heavy Duty 컨베이어',
        '부식 방지·위생 우수',
      ],
      icon: 'fa-weight',
      badge: '대용량',
    },
    {
      code: '자동 계량기 AW-590',
      type: '옵션 장치 / 연동 가능',
      description:
        '밴드씰러와 연동하여 자동 계량 + 실링을 동시에 처리. 생산성과 정확도를 극대화합니다.',
      features: ['계량·실링 자동화', '생산 효율 극대화', 'HB 시리즈 전 모델 연동'],
      icon: 'fa-balance-scale',
      isOption: true,
    },
    {
      code: '자동 계량기 SY-1P',
      type: '옵션 장치 / 연동 가능',
      description:
        '소형 자동 계량 장치로 밴드씰러와 함께 사용 시 소분 포장 라인의 완전 자동화를 실현합니다.',
      features: ['소분 포장 자동화', '컴팩트 설계', '다양한 모델 호환'],
      icon: 'fa-compress-arrows-alt',
      isOption: true,
    },
  ],
};
```

- [ ] **Step 2: 컴파일 확인**

Run: `npx tsc --noEmit`
Expected: 에러 없음

- [ ] **Step 3: 커밋**

```bash
git add src/data/products.ts
git commit -m "feat: extract product catalog as data module"
```

---

## Task 13: SectionHeader 컴포넌트

**Files:**
- Create: `src/components/ui/SectionHeader.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/ui/SectionHeader.tsx`:
```tsx
interface Props {
  tag: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

export function SectionHeader({ tag, title, description }: Props) {
  return (
    <div className="section-header">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/ui/SectionHeader.tsx
git commit -m "feat: add SectionHeader ui component"
```

---

## Task 14: ProductCard 컴포넌트

**Files:**
- Create: `src/components/ui/ProductCard.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/ui/ProductCard.tsx`:
```tsx
import type { ProductItem } from '@/data/products';

interface Props {
  product: ProductItem;
  featured?: boolean;
}

export function ProductCard({ product, featured }: Props) {
  const classes = [
    'product-card',
    featured && 'featured',
    product.isOption && 'option-card',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classes}>
      {product.badge && <div className="product-badge">{product.badge}</div>}
      <div className={`product-icon ${product.isOption ? 'option-icon' : ''}`}>
        <i className={`fas ${product.icon}`} />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.code}</h3>
        <p className="product-type">{product.type}</p>
        <p className="product-desc">{product.description}</p>
        <ul className="product-features">
          {product.features.map((f) => (
            <li key={f}>
              <i className="fas fa-check" /> {f}
            </li>
          ))}
        </ul>
      </div>
      <a href="#contact" className="btn btn-product">
        {product.isOption ? '연동 문의' : '견적 문의'}
      </a>
    </article>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/ui/ProductCard.tsx
git commit -m "feat: add ProductCard ui component"
```

---

## Task 15: Header (스크롤 효과)

**Files:**
- Create: `src/components/layout/Header.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/layout/Header.tsx`:
```tsx
'use client';
import { useEffect, useState } from 'react';
import { MobileNav } from './MobileNav';

const NAV_ITEMS = [
  { href: '#about', label: '기업 소개' },
  { href: '#products', label: '제품 안내' },
  { href: '#features', label: '핵심 기술' },
  { href: '#applications', label: '적용 분야' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      let current = '';
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
      });
      setActiveId(current);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header id="header" className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#" className="logo" aria-label="이건시스템 홈">
            <span className="logo-mark">L</span>
            <span className="logo-text">
              <strong>이건시스템</strong>
              <small>Leegun System Co., Ltd.</small>
            </span>
          </a>

          <nav id="main-nav" className="main-nav" aria-label="주 메뉴">
            <ul className="nav-list">
              {NAV_ITEMS.map((it) => (
                <li key={it.href}>
                  <a
                    href={it.href}
                    className={`nav-link${activeId === it.href.slice(1) ? ' active-nav' : ''}`}
                  >
                    {it.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="nav-link nav-cta">
                  견적 문의
                </a>
              </li>
            </ul>
          </nav>

          <MobileNav navItems={NAV_ITEMS} />
        </div>
      </header>
    </>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: add Header with scroll-active state"
```

---

## Task 16: MobileNav 드로어

**Files:**
- Create: `src/components/layout/MobileNav.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/layout/MobileNav.tsx`:
```tsx
'use client';
import { useEffect, useState } from 'react';

interface NavItem {
  href: string;
  label: string;
}

interface Props {
  navItems: NavItem[];
}

export function MobileNav({ navItems }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <button
        id="mobile-menu-btn"
        className={`mobile-menu-btn${open ? ' open' : ''}`}
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      <nav
        id="mobile-nav"
        className={`mobile-nav${open ? ' open' : ''}`}
        aria-label="모바일 메뉴"
      >
        <ul className="mobile-nav-list">
          {navItems.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className="mobile-nav-link"
                onClick={() => setOpen(false)}
              >
                {it.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="mobile-nav-link mobile-cta"
              onClick={() => setOpen(false)}
            >
              견적 문의
            </a>
          </li>
        </ul>
      </nav>

      <div
        id="mobile-overlay"
        className={`mobile-overlay${open ? ' show' : ''}`}
        onClick={() => setOpen(false)}
      />
    </>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/layout/MobileNav.tsx
git commit -m "feat: add MobileNav drawer"
```

---

## Task 17: Footer

**Files:**
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/layout/Footer.tsx`:
```tsx
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-mark">L</span>
          <div>
            <strong>이건시스템 (Leegun System Co., Ltd.)</strong>
            <p>TEL: (032) 584-9904 | www.leegun.com</p>
          </div>
        </div>

        <nav className="footer-nav" aria-label="푸터 메뉴">
          <a href="#about">기업 소개</a>
          <a href="#products">제품 안내</a>
          <a href="#features">핵심 기술</a>
          <a href="#applications">적용 분야</a>
          <a href="#contact">문의하기</a>
          <a href="/privacy">개인정보 처리방침</a>
        </nav>

        <p className="footer-copy">
          © {new Date().getFullYear()} Leegun System Co., Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/layout/Footer.tsx
git commit -m "feat: add Footer with privacy link"
```

---

## Task 18: BackToTop 버튼

**Files:**
- Create: `src/components/layout/BackToTop.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/layout/BackToTop.tsx`:
```tsx
'use client';
import { useEffect, useState } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`back-to-top${visible ? ' visible' : ''}`}
      aria-label="맨 위로 이동"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <i className="fas fa-chevron-up" />
    </button>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/layout/BackToTop.tsx
git commit -m "feat: add BackToTop button"
```

---

## Task 19: Hero 섹션

**Files:**
- Create: `src/components/sections/Hero.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/Hero.tsx`:
```tsx
export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg">
        <div className="hero-grid" />
      </div>
      <div className="container hero-content">
        <div className="hero-badge">
          <i className="fas fa-certificate" />
          <span>포장 자동화 전문 기업</span>
        </div>
        <h1 className="hero-title">
          어떠한 열가소성 필름도<br />
          <span className="accent">완벽하게 밀봉</span>하는<br />
          이건시스템 밴드씰러
        </h1>
        <p className="hero-subtitle">
          수평형·수직형 밴드씰러 전문 제조기업 이건시스템.<br />
          거셋백, 레토르트 파우치, 스탠드업 파우치까지 — 모든 포장 솔루션을 담습니다.
        </p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">
            <i className="fas fa-box-open" /> 제품 라인업 보기
          </a>
          <a href="#contact" className="btn btn-outline">
            <i className="fas fa-headset" /> 무료 견적 문의
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <strong className="stat-num">10+</strong>
            <span className="stat-label">모델 라인업</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <strong className="stat-num">20kg</strong>
            <span className="stat-label">최대 처리 중량</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <strong className="stat-num">SUS304</strong>
            <span className="stat-label">프리미엄 재질</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>스크롤하여 더 보기</span>
        <i className="fas fa-chevron-down" />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/Hero.tsx
git commit -m "feat: add Hero section"
```

---

## Task 20: About 섹션

**Files:**
- Create: `src/components/sections/About.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/About.tsx`:
```tsx
import { SectionHeader } from '@/components/ui/SectionHeader';

const CARDS = [
  {
    icon: 'fa-industry',
    title: '전문 제조 기술',
    desc: '밴드씰러 분야의 오랜 기술 축적으로 내구성과 정밀도를 동시에 갖춘 제품을 제공합니다.',
  },
  {
    icon: 'fa-cogs',
    title: '맞춤형 솔루션',
    desc: '다양한 모델과 옵션 장치를 통해 고객사의 포장 환경에 최적화된 솔루션을 제안합니다.',
  },
  {
    icon: 'fa-shield-alt',
    title: '품질 보증',
    desc: '히터 내구성 보증, SUS304 재질 적용 등 검증된 품질 기준으로 장기적인 신뢰를 제공합니다.',
  },
  {
    icon: 'fa-headset',
    title: '사후 기술 지원',
    desc: '구매 후에도 체계적인 유지보수 지원으로 장비의 최적 운용 상태를 유지해 드립니다.',
  },
];

export function About() {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <SectionHeader
          tag="About Us"
          title={<>포장 기술의 혁신,<br />이건시스템이 함께합니다</>}
          description={
            <>
              이건시스템(Leegun System Co., Ltd.)은 고성능 밴드씰러 전문 제조기업으로,
              식품·화학·일반 제조업 등 다양한 산업 분야의 포장 공정을 혁신하고 있습니다.
            </>
          }
        />
        <div className="about-grid">
          {CARDS.map((c) => (
            <article key={c.title} className="about-card">
              <div className="about-icon">
                <i className={`fas ${c.icon}`} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/About.tsx
git commit -m "feat: add About section"
```

---

## Task 21: Products 섹션 (탭)

**Files:**
- Create: `src/components/sections/Products.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/Products.tsx`:
```tsx
'use client';
import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductCard } from '@/components/ui/ProductCard';
import { PRODUCT_TABS, PRODUCTS, type ProductCategory } from '@/data/products';

export function Products() {
  const [active, setActive] = useState<ProductCategory>('horizontal');
  const items = PRODUCTS[active];

  return (
    <section id="products" className="products-section section section-alt">
      <div className="container">
        <SectionHeader
          tag="Product Lineup"
          title="이건시스템 밴드씰러 라인업"
          description="수평형·수직형·중량물용까지 — 다양한 포장 환경에 맞는 최적의 모델을 선택하세요."
        />

        <div className="product-tabs">
          {PRODUCT_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`tab-btn${active === t.id ? ' active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              <i className={`fas ${t.icon}`} /> {t.label}
            </button>
          ))}
        </div>

        <div className="tab-content active">
          <div className="products-grid">
            {items.map((p, i) => (
              <ProductCard key={p.code} product={p} featured={i === 0 && !p.isOption} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/Products.tsx
git commit -m "feat: add Products section with category tabs"
```

---

## Task 22: Features 섹션

**Files:**
- Create: `src/components/sections/Features.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/Features.tsx`:
```tsx
import { SectionHeader } from '@/components/ui/SectionHeader';

const FEATURES = [
  {
    icon: 'fa-fire-alt',
    title: '히터 반영구 내구성 보증',
    desc: '히터 유닛의 수명이 보장되어 장기간 안정적인 운용이 가능합니다. 잦은 교체 비용과 다운타임을 최소화합니다.',
  },
  {
    icon: 'fa-recycle',
    title: '특수 롤러 분진 대응 실링',
    desc: '먼지가 많은 작업 환경에서도 특수 롤러가 필름을 완벽히 압착하여 균일하고 강력한 밀봉을 실현합니다.',
  },
  {
    icon: 'fa-ruler-combined',
    title: '컨베이어 높이·각도 자유 조절',
    desc: '컨베이어의 높낮이와 각도를 자유롭게 조절하여 거셋백, 레토르트 파우치 등 다양한 포장 형태에 대응합니다.',
  },
  {
    icon: 'fa-atom',
    title: 'SUS304 스테인리스 재질',
    desc: '식품·화학 등 위생이 중요한 산업에서 요구하는 SUS304 재질을 적용하여 부식 방지 및 청결 유지가 우수합니다.',
  },
  {
    icon: 'fa-wind',
    title: '탈기 장치(Air Extractor) 옵션',
    desc: '포장 내부 공기를 제거하여 부피를 최소화하고 신선도를 유지합니다. 냉동·냉장 식품 포장에 특히 효과적입니다.',
  },
];

export function Features() {
  return (
    <section id="features" className="features-section section">
      <div className="container">
        <SectionHeader
          tag="Core Technology"
          title="이건시스템 핵심 기술력"
          description="수십 년간 쌓아온 기술력으로 최고의 밀봉 품질을 보장합니다."
        />
        <div className="features-layout">
          <div className="features-visual">
            <div className="tech-diagram">
              <div className="tech-center">
                <i className="fas fa-cog fa-spin" />
                <span>Band Sealer</span>
              </div>
              <div className="tech-node node-1">
                <i className="fas fa-fire" />
                <span>히터 내구성</span>
              </div>
              <div className="tech-node node-2">
                <i className="fas fa-sync-alt" />
                <span>롤러 시스템</span>
              </div>
              <div className="tech-node node-3">
                <i className="fas fa-sliders-h" />
                <span>각도 조절</span>
              </div>
              <div className="tech-node node-4">
                <i className="fas fa-shield-alt" />
                <span>SUS304</span>
              </div>
            </div>
          </div>
          <div className="features-list">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-item">
                <div className="feature-icon-wrap">
                  <i className={`fas ${f.icon}`} />
                </div>
                <div className="feature-text">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/Features.tsx
git commit -m "feat: add Features section with tech diagram"
```

---

## Task 23: Applications 섹션

**Files:**
- Create: `src/components/sections/Applications.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/Applications.tsx`:
```tsx
import { SectionHeader } from '@/components/ui/SectionHeader';

const APPS = [
  {
    icon: 'fa-utensils',
    title: '식품 포장',
    desc: '쌀, 사료, 냉동식품, 레토르트 식품 등 다양한 식품 포장에 최적화된 위생 설계',
    tags: ['레토르트 파우치', '거셋백', '스탠드업 파우치'],
  },
  {
    icon: 'fa-flask',
    title: '화학·산업재',
    desc: '분진이 많은 환경에서도 완벽한 실링. 화학물질, 파우더 등 산업재 포장에 안정적',
    tags: ['파우더 포장', '화학제품', '분진 환경 대응'],
  },
  {
    icon: 'fa-seedling',
    title: '농축산물',
    desc: '쌀, 사료, 농업용 자재 등 20kg 대용량 포장까지 처리 가능한 견고한 시스템',
    tags: ['쌀 포장', '사료 포장', '대용량 20kg'],
  },
  {
    icon: 'fa-pills',
    title: '의약·위생용품',
    desc: '청결하고 균일한 실링으로 의약품, 위생용품 등 고청결 요구 포장 분야에 적합',
    tags: ['의약품', '위생용품', 'SUS304 재질'],
  },
];

const PACK_TYPES = [
  { icon: 'fa-shopping-bag', label: ['거셋백', '(Gusset Bag)'] },
  { icon: 'fa-box', label: ['레토르트 파우치', '(Retort Pouch)'] },
  { icon: 'fa-archive', label: ['스탠드업 파우치', '(Stand-up Pouch)'] },
  { icon: 'fa-envelope', label: ['일반 필름백', '(Film Bag)'] },
  { icon: 'fa-layer-group', label: ['복합 필름', '(Laminated Film)'] },
];

export function Applications() {
  return (
    <section id="applications" className="applications-section section section-alt">
      <div className="container">
        <SectionHeader
          tag="Applications"
          title="다양한 산업 분야에서 활약합니다"
          description="이건시스템 밴드씰러는 식품부터 산업재까지 폭넓은 분야에서 신뢰를 쌓고 있습니다."
        />
        <div className="applications-grid">
          {APPS.map((a) => (
            <article key={a.title} className="app-card">
              <div className="app-icon">
                <i className={`fas ${a.icon}`} />
              </div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="app-tags">
                {a.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="packaging-types">
          <h3 className="packaging-title">적용 가능 포장 형태</h3>
          <div className="packaging-grid">
            {PACK_TYPES.map((p) => (
              <div key={p.label[0]} className="pack-type">
                <i className={`fas ${p.icon}`} />
                <span>
                  {p.label[0]}
                  <br />
                  {p.label[1]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/Applications.tsx
git commit -m "feat: add Applications section"
```

---

## Task 24: Trust 섹션 (카운터 애니메이션)

**Files:**
- Create: `src/components/sections/Trust.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/Trust.tsx`:
```tsx
'use client';
import { useEffect, useRef, useState } from 'react';

const ITEMS = [
  { icon: 'fa-check-double', value: '100%', suffix: '%', numeric: 100, label: ['열가소성 필름', '실링 가능'] },
  { icon: 'fa-weight-hanging', value: '최대 20kg', suffix: 'kg', numeric: 20, prefix: '최대 ', label: ['중량물 포장', '처리 가능'] },
  { icon: 'fa-star', value: 'SUS304', label: ['프리미엄 재질', '부식 방지'] },
  { icon: 'fa-tools', value: '보증', label: ['히터 내구성', '품질 보증'] },
];

function Counter({ value, numeric, prefix, suffix }: { value: string; numeric?: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLElement | null>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (numeric == null) return;
    setDisplay((prefix ?? '') + '0' + (suffix ?? ''));
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (triggered.current) return;
        if (entries[0]?.isIntersecting) {
          triggered.current = true;
          const duration = 1200;
          const start = performance.now();
          function tick(now: number) {
            const t = Math.min(1, (now - start) / duration);
            const current = Math.floor(t * numeric!);
            setDisplay((prefix ?? '') + current + (suffix ?? ''));
            if (t < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          }
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [numeric, value, prefix, suffix]);

  return <strong ref={ref as any}>{display}</strong>;
}

export function Trust() {
  return (
    <section className="trust-section section">
      <div className="container">
        <div className="trust-grid">
          {ITEMS.map((it) => (
            <div key={it.value} className="trust-item">
              <i className={`fas ${it.icon} trust-icon-big`} />
              <Counter
                value={it.value}
                numeric={it.numeric}
                prefix={it.prefix}
                suffix={it.suffix}
              />
              <span>
                {it.label[0]}
                <br />
                {it.label[1]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/Trust.tsx
git commit -m "feat: add Trust section with counter animation"
```

---

## Task 25: ContactForm 컴포넌트

**Files:**
- Create: `src/components/ui/ContactForm.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/ui/ContactForm.tsx`:
```tsx
'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, type InquiryInput } from '@/lib/inquiry-schema';

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { privacy: false as unknown as true },
  });

  async function onSubmit(data: InquiryInput) {
    setSubmitError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('send_failed');
      setSubmitted(true);
      setTimeout(() => {
        document.getElementById('form-success')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    } catch (e) {
      setSubmitError('문의 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div id="form-success" className="form-success" role="status" aria-live="polite">
        <i className="fas fa-check-circle" />
        <p>
          문의가 성공적으로 접수되었습니다.
          <br />
          담당자가 빠른 시일 내에 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* honeypot — 사용자에겐 보이지 않음 */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }}
        aria-hidden="true"
        {...register('website')}
      />

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="company">
            회사명 <span className="required">*</span>
          </label>
          <input id="company" {...register('company')} placeholder="회사명을 입력해 주세요" />
          <span className="field-error" role="alert">{errors.company?.message}</span>
        </div>
        <div className="form-group">
          <label htmlFor="contactName">
            담당자명 <span className="required">*</span>
          </label>
          <input id="contactName" {...register('contactName')} placeholder="담당자 성함을 입력해 주세요" />
          <span className="field-error" role="alert">{errors.contactName?.message}</span>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">
            이메일 <span className="required">*</span>
          </label>
          <input id="email" type="email" {...register('email')} placeholder="example@company.com" />
          <span className="field-error" role="alert">{errors.email?.message}</span>
        </div>
        <div className="form-group">
          <label htmlFor="phone">연락처</label>
          <input id="phone" type="tel" {...register('phone')} placeholder="010-0000-0000" />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="productInterest">관심 제품</label>
        <select id="productInterest" {...register('productInterest')}>
          <option value="">관심 있는 제품을 선택해 주세요</option>
          <optgroup label="수평형 (Horizontal)">
            <option value="HB-104">HB-104 (수평형 표준)</option>
            <option value="HB-104P">HB-104P (수평형 + 인쇄)</option>
            <option value="HB-102P">HB-102P (탈기 내장)</option>
            <option value="HB-104D">HB-104D (더블 실링)</option>
          </optgroup>
          <optgroup label="수직형 (Vertical)">
            <option value="HB-104V">HB-104V (수직형 표준)</option>
            <option value="HB-104VP">HB-104VP (수직형 + 인쇄)</option>
            <option value="HB-3620A">HB-3620A (수직형 5kg)</option>
          </optgroup>
          <optgroup label="중량물용">
            <option value="HB-10420K">HB-10420K (20kg 중량물)</option>
          </optgroup>
          <option value="option">옵션 장치 (자동 계량기)</option>
          <option value="etc">기타 / 상담 필요</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">
          문의 내용 <span className="required">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          placeholder="포장하려는 제품, 포장 형태, 생산 수량 등 구체적인 정보를 입력해 주시면 더욱 정확한 상담이 가능합니다."
        />
        <span className="field-error" role="alert">{errors.message?.message}</span>
      </div>

      <div className="form-check">
        <input id="privacy" type="checkbox" {...register('privacy')} />
        <label htmlFor="privacy">
          <a href="/privacy" target="_blank" style={{ textDecoration: 'underline' }}>개인정보 수집·이용</a>에 동의합니다. <span className="required">*</span>
        </label>
        <span className="field-error" role="alert">{errors.privacy?.message}</span>
      </div>

      <button type="submit" className="btn btn-primary btn-submit" disabled={submitting}>
        {submitting ? (
          <>
            <i className="fas fa-spinner fa-spin" /> 접수 중...
          </>
        ) : (
          <>
            <i className="fas fa-paper-plane" /> 문의 접수하기
          </>
        )}
      </button>

      {submitError && (
        <p
          role="alert"
          style={{ color: 'var(--clr-error)', fontSize: '0.88rem', marginTop: 8, textAlign: 'center' }}
        >
          {submitError}
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 2: 컴파일 확인**

Run: `npx tsc --noEmit`
Expected: 에러 없음

- [ ] **Step 3: 커밋**

```bash
git add src/components/ui/ContactForm.tsx
git commit -m "feat: add ContactForm with RHF + zod"
```

---

## Task 26: Contact 섹션 조립

**Files:**
- Create: `src/components/sections/Contact.tsx`

- [ ] **Step 1: 컴포넌트 작성**

Create `src/components/sections/Contact.tsx`:
```tsx
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/ui/ContactForm';

export function Contact() {
  return (
    <section id="contact" className="contact-section section section-alt">
      <div className="container">
        <SectionHeader
          tag="Contact Us"
          title="지금 바로 문의하세요"
          description={
            <>
              맞춤형 상담과 무료 견적을 제공해 드립니다.
              <br />
              아래 양식을 작성하시면 빠르게 연락드리겠습니다.
            </>
          }
        />
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-info">
            <div className="info-card">
              <h3>이건시스템</h3>
              <p className="info-subtitle">Leegun System Co., Ltd.</p>
              <ul className="info-list">
                <li>
                  <i className="fas fa-phone" />
                  <div>
                    <strong>대표 전화</strong>
                    <a href="tel:0325849904">(032) 584-9904</a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-globe" />
                  <div>
                    <strong>공식 홈페이지</strong>
                    <a href="http://www.leegun.com" target="_blank" rel="noopener">
                      www.leegun.com
                    </a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-clock" />
                  <div>
                    <strong>운영 시간</strong>
                    <span>평일 09:00 – 18:00</span>
                  </div>
                </li>
              </ul>
              <div className="info-cta">
                <a href="tel:0325849904" className="btn btn-phone">
                  <i className="fas fa-phone-alt" /> 전화 상담
                </a>
              </div>
            </div>
            <div className="info-card catalog-card">
              <i className="fas fa-file-pdf catalog-icon" />
              <h4>제품 카탈로그</h4>
              <p>상세 스펙 및 모든 모델 정보가 담긴 공식 카탈로그를 요청하세요.</p>
              <a href="#contact-form" className="btn btn-outline btn-sm">
                카탈로그 요청
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/components/sections/Contact.tsx
git commit -m "feat: add Contact section assembling form and info card"
```

---

## Task 27: /privacy 페이지

**Files:**
- Create: `src/app/privacy/page.tsx`

- [ ] **Step 1: 페이지 작성 (초안 — 고객사 최종 검토 필요)**

Create `src/app/privacy/page.tsx`:
```tsx
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: '개인정보 처리방침 | 이건시스템',
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main style={{ padding: '120px 24px 80px', maxWidth: 880, margin: '0 auto', lineHeight: 1.8 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 24 }}>
          개인정보 처리방침
        </h1>

        <p style={{ color: '#5a6a7e', marginBottom: 24 }}>
          이건시스템(Leegun System Co., Ltd., 이하 &quot;회사&quot;)은 정보주체의 자유와 권리 보호를
          위해 「개인정보 보호법」 및 관계 법령이 정한 바를 준수하여, 적법하게 개인정보를 처리하고
          안전하게 관리하고 있습니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          1. 수집하는 개인정보 항목
        </h2>
        <p>견적 문의 폼을 통해 다음과 같은 항목을 수집합니다.</p>
        <ul style={{ paddingLeft: 20, marginTop: 8 }}>
          <li>필수: 회사명, 담당자명, 이메일, 문의 내용</li>
          <li>선택: 연락처, 관심 제품</li>
          <li>자동 수집: 접속 IP의 해시값, User-Agent (스팸 방지 목적)</li>
        </ul>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          2. 개인정보의 수집 및 이용 목적
        </h2>
        <ul style={{ paddingLeft: 20 }}>
          <li>견적 문의에 대한 상담 회신 및 후속 영업 활동</li>
          <li>서비스 이용 기록 보관 및 통계 분석</li>
        </ul>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          3. 개인정보의 보유 및 이용 기간
        </h2>
        <p>
          수집된 개인정보는 수집 목적이 달성된 후 즉시 파기되며, 관계 법령에 따라 보존이 필요한
          경우에는 해당 법령에서 정한 기간 동안 보관됩니다. 기본 보유 기간은 <strong>3년</strong>입니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          4. 개인정보의 제3자 제공
        </h2>
        <p>
          회사는 정보주체의 개인정보를 본 방침에서 명시한 범위 내에서만 처리하며, 정보주체의 사전 동의
          없이는 본래의 범위를 초과하여 처리하거나 제3자에게 제공하지 않습니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          5. 정보주체의 권리
        </h2>
        <p>
          정보주체는 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 요청은
          대표 전화 (032) 584-9904 또는 본 홈페이지의 문의 폼을 통해 접수해 주시기 바랍니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          6. 동의 거부 권리 및 불이익
        </h2>
        <p>
          정보주체는 개인정보 수집·이용 동의를 거부할 권리가 있습니다. 단, 동의를 거부할 경우 견적
          문의 접수 및 회신이 제공되지 않을 수 있습니다.
        </p>

        <p style={{ marginTop: 40, color: '#8a9bb0', fontSize: '0.9rem' }}>
          본 방침은 2026년 5월 12일부터 적용됩니다.
        </p>
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: 커밋**

```bash
git add src/app/privacy/page.tsx
git commit -m "feat: add /privacy page (draft, requires client review)"
```

---

## Task 28: 메인 페이지 조립

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: page.tsx 재작성**

Replace `src/app/page.tsx`:
```tsx
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Products } from '@/components/sections/Products';
import { Features } from '@/components/sections/Features';
import { Applications } from '@/components/sections/Applications';
import { Trust } from '@/components/sections/Trust';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Features />
        <Applications />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
```

- [ ] **Step 2: 빌드 통과 확인**

Run: `npm run build`
Expected: 모든 페이지 빌드 성공

- [ ] **Step 3: dev 서버로 시각 확인**

Run: `npm run dev`
브라우저로 `http://localhost:3000` 열어:
- 헤더·푸터·전체 섹션 정상 표시
- 스크롤 시 헤더 그림자 활성
- 모바일 메뉴 열림·닫힘
- 제품 탭 전환
- 매끄러운 앵커 스크롤
- 트러스트 카운터 애니메이션

확인 후 `Ctrl+C`로 종료.

- [ ] **Step 4: 커밋**

```bash
git add src/app/page.tsx
git commit -m "feat: assemble landing page from sections"
```

---

## Task 29: Playwright E2E 세팅 + 골든 패스

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/landing.spec.ts`

- [ ] **Step 1: Playwright 설치 (브라우저 바이너리)**

Run: `npx playwright install chromium`
Expected: 다운로드 완료

- [ ] **Step 2: playwright.config.ts 작성**

Create `playwright.config.ts`:
```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
```

- [ ] **Step 3: E2E 테스트 작성**

Create `tests/e2e/landing.spec.ts`:
```ts
import { test, expect } from '@playwright/test';

test.describe('Leegun landing page', () => {
  test('renders all main sections', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('완벽하게 밀봉');
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#products')).toBeVisible();
    await expect(page.locator('#features')).toBeVisible();
    await expect(page.locator('#applications')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
  });

  test('form submission shows validation errors then success', async ({ page }) => {
    await page.route('**/api/inquiry', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto('/#contact');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('.field-error').first()).not.toBeEmpty();

    await page.locator('#company').fill('디파트');
    await page.locator('#contactName').fill('김민규');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#message').fill('수평형 표준 모델 견적 문의드립니다.');
    await page.locator('#privacy').check();
    await page.locator('button[type="submit"]').click();

    await expect(page.locator('#form-success')).toBeVisible({ timeout: 5_000 });
  });

  test('product tabs switch content', async ({ page }) => {
    await page.goto('/#products');
    await page.getByRole('button', { name: /수직형/ }).click();
    await expect(page.getByText('HB-104V')).toBeVisible();
    await page.getByRole('button', { name: /중량물용/ }).click();
    await expect(page.getByText('HB-10420K')).toBeVisible();
  });
});
```

- [ ] **Step 4: E2E 실행**

Run: `npm run test:e2e`
Expected: 3 passed

- [ ] **Step 5: 커밋**

```bash
git add playwright.config.ts tests/e2e/
git commit -m "test: add e2e tests for landing page and form flow"
```

---

## Task 30: 전체 테스트 + 빌드 최종 점검

- [ ] **Step 1: 모든 단위·API 테스트 실행**

Run: `npm test`
Expected: 전부 통과 (escape-html 5, inquiry-schema 8, email-template 5, inquiry-route 6 = 24 passed)

- [ ] **Step 2: 빌드 점검**

Run: `npm run build`
Expected: 빌드 성공, 모든 라우트 정적/동적 분류 표시

- [ ] **Step 3: 실 메일 발송 1회 테스트 (수동)**

본인 `.env.local`에 정상 Gmail 자격증명 설정 후:
1. `npm run dev` 실행
2. 브라우저로 폼 작성 후 제출
3. 본인 메일함 확인 — 메일 도착, mailto/tel 링크 동작, 본문 정상 렌더
4. (선택) 회신 버튼 눌러 reply-to 검증

문제 없으면 다음.

- [ ] **Step 4: 모바일 반응형 수동 확인**

Chrome DevTools Device Toolbar로:
- iPhone 14 (390px): 모바일 메뉴, 카드 1열, 폼 1열, 카운터 애니메이션
- iPad (768px): 메뉴 전환, 탭 동작
- Desktop 1920px: 전체 레이아웃 정상

- [ ] **Step 5: 최종 커밋 — README 작성**

Create `README.md`:
```markdown
# 이건시스템(Leegun System) 랜딩 페이지

B2B 밴드씰러 제조사 이건시스템의 공식 랜딩 페이지.

## Stack

- Next.js 15 (App Router) + TypeScript
- Nodemailer + Gmail SMTP
- Firebase Firestore (백업)
- React Hook Form + Zod
- Vitest + Playwright

## 개발

```bash
npm install
cp .env.example .env.local   # 값 채우기
npm run dev
```

## 테스트

```bash
npm test            # 단위 + API
npm run test:e2e    # E2E (Playwright)
```

## 배포

Vercel 연결 후 환경변수 입력. `ENABLE_DB_SAVE=false`로 시작하고, Firebase 셋업 완료 후 `true`로 전환.

## 문서

- 설계: `docs/specs/2026-05-12-leegun-landing-design.md`
- 구현 계획: `docs/plans/2026-05-12-leegun-landing-implementation.md`
```

```bash
git add README.md
git commit -m "docs: add project README"
```

---

## Self-Review 노트

### Spec 커버리지

| Spec 섹션 | 구현 Task |
|----------|----------|
| §3 아키텍처 (Vercel + Firestore + Nodemailer 병렬) | Task 7, 8, 9 |
| §4 폴더 구조 | Task 1, 13~26 |
| §5 데이터 흐름 / API | Task 9 |
| §5 Zod 스키마 | Task 5 |
| §5 메일 템플릿 + XSS 이스케이프 | Task 4, 6 |
| §5 Firestore 문서 구조 | Task 9 (route.ts saveInquiry) |
| §6 에러 처리 + UX | Task 9, 25 |
| §6 접근성 (role=alert/status) | Task 25 |
| §7 단위 테스트 | Task 4, 5, 6 |
| §7 API 테스트 (분기 6종) | Task 9 |
| §7 E2E (골든 패스) | Task 29 |
| §8 보안 (honeypot, XSS, env) | Task 4, 5, 9 |
| §9 환경변수 | Task 3 |
| §10 시연 단계 DB 토글 | Task 3, 9 (`ENABLE_DB_SAVE`) |
| §11 배포 워크플로우 | Task 30 README |

### Placeholder 스캔
- "TBD", "TODO", "fill in later" 없음 ✓
- 모든 코드 블록 완전함 ✓
- 모든 명령에 expected 결과 명시 ✓

### 타입 일관성
- `InquiryInput` 정의(Task 5) → 사용(Task 6, 8, 9, 25) 일치 ✓
- `ProductItem`/`ProductCategory` 정의(Task 12) → 사용(Task 14, 21) 일치 ✓
- 함수 시그니처: `escapeHtml`, `buildInquiryEmail`, `sendInquiryEmail`, `getDb` 정의·호출 일치 ✓

---

## 실행 핸드오프

플랜 작성 완료. 두 가지 실행 옵션을 제공합니다.

**옵션 1: Subagent-Driven (권장)** — 매 Task마다 새 서브에이전트로 실행, Task 간 리뷰 체크포인트, 빠른 반복.

**옵션 2: Inline 실행** — 현 세션에서 executing-plans 스킬로 일괄 실행, 체크포인트마다 리뷰.

어느 방식으로 갈까요?

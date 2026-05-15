# 이건시스템(Leegun System) 랜딩 페이지 설계 문서

- **작성일**: 2026-05-12
- **프로젝트**: `leegun-landing`
- **상태**: 설계 승인 대기 (구현 전 단계)

---

## 1. 배경 및 목표

이건시스템은 수평형·수직형 밴드씰러를 전문 제조하는 B2B 기업이다. 본 프로젝트는 기존 정적 HTML 레퍼런스(`페이지html.html`, `pagestyle.css`, `main.js`)를 토대로, **운영·확장이 가능한 Next.js 기반 랜딩 페이지**를 구축하는 것을 목표로 한다.

핵심 비즈니스 가치는 단 한 가지: **잠재 고객의 견적 문의를 손실 없이 영업 담당자에게 전달**한다. 따라서 폼 발송 신뢰성이 가장 큰 품질 기준이다.

레퍼런스는 디자인·구조 가이드일 뿐, 코드 단계에서 세부 수정과 최적화를 함께 진행한다.

---

## 2. 의사결정 요약

| 항목 | 결정 | 근거 |
|------|------|------|
| 프레임워크 | Next.js 15 (App Router) + TypeScript | 정적 페이지 + 서버리스 API Route 동시 활용, SEO 강함 |
| 호스팅 | Vercel (Hobby로 시작 → 운영 시 고객사 계정 이관) | Next.js 네이티브, 무료, 글로벌 CDN |
| 데이터 저장 | Firebase Firestore (Spark 플랜) | 영구 무료, 문의 백업·향후 관리자 페이지 확장 대비 |
| 메일 발송 | Nodemailer + Gmail SMTP | DNS 권한 없이도 도달성 확보, 추후 Resend + leegun.com으로 교체 가능하게 추상화 |
| 이미지 | `public/images/` + Next.js `<Image>` | 단순·빠름·무료. CMS 필요 시 Firebase Storage로 확장 |
| 폼 검증 | React Hook Form + Zod | 클라이언트·서버 동일 스키마 공유 |
| 스타일 | 레퍼런스 CSS를 globals.css에 이식 | 1:1 톤 유지가 최우선, 추후 분리 |
| 봇 차단 | Honeypot 필드 (1차), Rate limit은 운영 후 도입 | 트래픽이 적은 B2B 폼에 충분 |
| 개인정보 처리 | `/privacy` 페이지 + 폼 체크박스 링크 | 한국 개인정보보호법 형식 충족 |
| 관리자 페이지 | **구축 안 함** (YAGNI), 데이터만 쌓아둠 | 고객 요구는 "메일"이 끝, 확장은 옵션 |

---

## 3. 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│ 사용자 브라우저                                                │
│  ↓ 페이지 방문 / 폼 제출                                       │
└─────────────────────────────────────────────────────────────┘
                ↓
┌─────────────────────────────────────────────────────────────┐
│ Vercel (Next.js App Router)                                  │
│  - Server Components로 정적 섹션 렌더                          │
│  - public/ 이미지를 Next.js Image로 최적화 서빙                │
│  - POST /api/inquiry  (서버리스 함수)                          │
└─────────────────────────────────────────────────────────────┘
                ↓
        ┌───────┴────────┐
        ↓                ↓
┌──────────────────┐  ┌──────────────────┐
│ Nodemailer       │  │ Firebase         │
│ + Gmail SMTP     │  │ Admin SDK        │
│  → 고객사 메일    │  │  → Firestore      │
└──────────────────┘  └──────────────────┘
```

### 핵심 동작

1. 사용자가 견적 문의 폼 작성 → Submit
2. Next.js API Route(`/api/inquiry`)가 JSON body 수신
3. Zod로 입력 검증, Honeypot 체크
4. `Promise.allSettled`로 메일 발송 + Firestore 저장을 **병렬 실행**
5. 메일이 성공하면 사용자에게 200 응답 (DB 실패는 로그만 남기고 사용자 UX는 성공)
6. 메일이 실패하면 500 응답, 폼에 에러 메시지 노출

### 왜 이런 분기인가

견적 문의는 **메일이 사실상의 비즈니스 채널**이고, Firestore는 백업·향후 확장용이다. 따라서:
- 메일 발송이 비즈니스 성공의 정의
- DB 저장은 보조 기록 (실패해도 일단 메일이 갔으면 사용자 입장에선 OK)
- 두 가지를 병렬로 시도하지만 우선순위가 다름

---

## 4. 폴더 구조 & 컴포넌트

```
leegun-landing/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               # 폰트, 메타데이터, 글로벌 CSS 로드
│  │  ├─ page.tsx                 # 랜딩 페이지 (섹션 조립)
│  │  ├─ globals.css              # 레퍼런스 pagestyle.css 이식
│  │  ├─ privacy/page.tsx         # /privacy 개인정보 처리방침
│  │  └─ api/
│  │     └─ inquiry/route.ts      # POST 핸들러 (메일 + Firestore)
│  │
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Header.tsx            # 데스크탑 nav + 스크롤 효과
│  │  │  ├─ MobileNav.tsx         # 모바일 드로어
│  │  │  ├─ Footer.tsx
│  │  │  └─ BackToTop.tsx
│  │  ├─ sections/
│  │  │  ├─ Hero.tsx
│  │  │  ├─ About.tsx
│  │  │  ├─ Products.tsx          # 탭 + 제품 카드 (client component)
│  │  │  ├─ Features.tsx
│  │  │  ├─ Applications.tsx
│  │  │  ├─ Trust.tsx             # 카운터 애니메이션 (client)
│  │  │  └─ Contact.tsx
│  │  └─ ui/
│  │     ├─ SectionHeader.tsx
│  │     ├─ ProductCard.tsx
│  │     └─ ContactForm.tsx       # 폼 본체 (client)
│  │
│  ├─ lib/
│  │  ├─ firebase-admin.ts        # Admin SDK 싱글톤 초기화
│  │  ├─ email.ts                 # sendInquiryEmail() — 추후 교체 가능
│  │  ├─ email-template.ts        # 문의 알림 메일 HTML 빌더 (XSS 이스케이프)
│  │  └─ inquiry-schema.ts        # Zod 스키마 + 타입
│  │
│  └─ data/
│     └─ products.ts              # 제품 정보 데이터화
│
├─ public/
│  ├─ images/                     # 제품·히어로 등 정적 이미지
│  └─ favicon.ico
│
├─ docs/specs/                    # 본 설계 문서 위치
├─ .env.local                     # 로컬 환경변수 (커밋 X)
├─ .env.example                   # 키 목록 (커밋 O)
├─ next.config.ts
├─ tsconfig.json
└─ package.json
```

### 설계 원칙

- **섹션 단위 컴포넌트 분리**: 한 파일이 비대해지지 않게
- **데이터 분리**: 제품 정보는 `data/products.ts`로 빼서 모델 추가 시 한 곳만 수정
- **재사용 UI 추출**: `SectionHeader`, `ProductCard` 등 반복 패턴 추상화
- **서버/클라이언트 경계 명확**: 정적 섹션은 Server Component, 인터랙션 있는 것만 `'use client'`
- **`lib/` 서버 전용 격리**: Firestore·Nodemailer는 절대 클라이언트 번들에 들어가지 않음

---

## 5. 데이터 흐름 & API

### Firestore 문서 구조

컬렉션 `inquiries`:
```ts
{
  id: string                       // 자동 생성
  company: string
  contactName: string
  email: string
  phone: string | null
  productInterest: string | null   // 'HB-104' 등 모델 코드 or 'etc'
  message: string
  status: 'new' | 'contacted' | 'closed'  // 향후 관리자 페이지용
  createdAt: Timestamp
  userAgent: string | null         // 디버깅용
  ipHash: string | null            // 스팸 추적용 해시 (원본 X)
  emailSent: boolean
}
```

Firestore 보안 규칙: **모든 클라이언트 직접 접근 차단**. 쓰기는 Admin SDK(서버)만 가능.

### API Route 핵심 로직

```ts
// src/app/api/inquiry/route.ts
export async function POST(req: Request) {
  const body = await req.json();

  // 1) Honeypot
  if (body.website) return Response.json({ ok: true });

  // 2) Zod 검증
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: 'invalid_input' }, { status: 400 });
  }

  // 3) 병렬 실행
  const [emailResult, dbResult] = await Promise.allSettled([
    sendInquiryEmail(parsed.data),
    saveInquiry(parsed.data, req),
  ]);

  // 4) 응답
  if (emailResult.status === 'rejected') {
    console.error('[inquiry] email_failed', emailResult.reason);
    return Response.json({ error: 'send_failed' }, { status: 500 });
  }
  if (dbResult.status === 'rejected') {
    console.error('[inquiry] db_failed', dbResult.reason);
    // 메일은 성공했으니 사용자엔 성공 응답
  }
  return Response.json({ ok: true });
}
```

### 메일 템플릿

수신자: `INQUIRY_TO_EMAIL` (고객사 지정)
- 제목: `[이건시스템 홈페이지] 새 견적 문의 - {회사명}`
- `reply-to` 헤더 = 사용자 이메일 (그대로 회신 가능)
- 본문은 HTML로 회사명·담당자·이메일(mailto)·연락처(tel)·관심 제품·접수일시·문의 내용 정렬 표시
- 사용자 입력은 모두 HTML 이스케이프 후 삽입 (XSS 방지)

### Zod 스키마

```ts
inquirySchema = {
  company: string.min(1).max(100)
  contactName: string.min(1).max(50)
  email: string.email()
  phone: string.optional()                  // 자유 형식
  productInterest: enum([HB-104, HB-104P, ..., 'option', 'etc']).optional()
  message: string.min(10).max(2000)
  privacy: literal(true)                    // 미체크 시 검증 실패
  website: string.optional()                // 허니팟 — 비어야 정상
}
```

---

## 6. 에러 처리 & UX

| 상황 | 사용자 화면 | 서버 처리 |
|------|------------|-----------|
| 폼 검증 실패 | 필드별 빨간 에러 메시지 | 400, DB·메일 호출 안 함 |
| 메일 실패 | 폼 하단 "잠시 후 다시 시도", 버튼 재활성화 | 500 + 로그 |
| DB만 실패 | **성공 화면** | 200 + `db_failed` 로그 |
| 둘 다 실패 | 폼 하단 에러 | 500 |
| 네트워크 끊김 | "네트워크 연결을 확인해 주세요" | 응답 없음 |
| 봇/허니팟 | **성공 화면** (속이기) | 200, 아무것도 안 함 |
| 이중 제출 | submit 버튼 disabled | — |

### UX 디테일

- `blur` 시점 필드별 실시간 검증, submit 시점 전체 검증 + 첫 에러로 스크롤·포커스
- 제출 중 모든 입력 disabled + 스피너
- 성공 후 폼 전체 disabled + 초록 성공 박스로 스크롤
- 실패 시 입력값 유지, 4초 후 에러 메시지 자동 제거

### 접근성

- 에러 메시지에 `role="alert"`, 성공 박스에 `role="status" aria-live="polite"`
- 키보드만으로 전체 폼 조작 가능 (레퍼런스 기준 이미 OK)
- iOS Safari 자동 줌인 방지: 입력 폰트 ≥ 16px (레퍼런스 OK)

---

## 7. 테스트 전략

```
                  ┌─────────────────────┐
                  │  E2E (Playwright)   │  1~2개, 골든 패스
                  └─────────────────────┘
              ┌────────────────────────────┐
              │  API Route (Vitest)        │  5~6개, 핵심 분기
              └────────────────────────────┘
        ┌──────────────────────────────────────┐
        │  Unit (Vitest) — 검증·템플릿        │  빠르게 커버
        └──────────────────────────────────────┘
```

### Unit (Vitest)

- `lib/inquiry-schema.ts`: 정상·이메일 형식 불량·길이 초과·privacy false·optional 필드 누락
- `lib/email-template.ts`: 정상 렌더, `<script>` 등 XSS 입력 이스케이프, reply-to 헤더 정확성

### API Route (Vitest, 가장 중요)

`nodemailer`, `firebase-admin` 모킹 후 분기 6종 검증:
정상 / 검증 실패 / 메일 성공 + DB 실패 / 메일 실패 + DB 성공 / 둘 다 실패 / 허니팟 트리거.

### E2E (Playwright)

API mock 상태에서 두 시나리오만:
1. 골든 패스: 폼 작성 → submit → 성공 박스 노출
2. 검증 실패 → 수정 → 성공

### 수동 체크리스트 (배포 전 1회)

- 데스크탑 1920/1440/1280 레이아웃
- 태블릿 960px 직전·이하 모바일 메뉴 전환
- 모바일 640/480 이하 모든 섹션
- iOS Safari, Android Chrome 폼 동작
- 스크롤 효과, 탭 전환, 카운터 애니메이션
- **실 메일 1회 발송 + 스팸함 미진입 확인**

### 운영 모니터링

Vercel Functions Logs에서 `email_failed`, `db_failed` 키워드 주기 점검. 첫 2주는 매일, 이후 주 1회.

### 의도적으로 안 하는 것

- 컴포넌트 단위 RTL 테스트 (E2E로 골든 패스 커버하면 충분)
- CSS 회귀 테스트 (수동으로 OK)
- Firestore 보안 규칙 테스트 (직접 접근 자체를 차단)

---

## 8. 보안·악용 방지

| 위협 | 대응 |
|------|------|
| 봇 스팸 | Honeypot `website` hidden 필드, 향후 Upstash Redis로 IP rate limit |
| XSS (메일 본문) | 사용자 입력은 HTML 이스케이프 |
| Firestore 무한 쓰기 | 클라이언트 직접 접근 차단, API Route 경유만 |
| 환경변수 노출 | 모든 키는 서버 전용, 클라이언트 번들 불포함 |
| 중복 제출 | submit 중 버튼 disabled |

---

## 9. 환경변수 (`.env.example`)

```
# Gmail SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=                  # 발송 Gmail 주소
SMTP_PASS=                  # 앱 비밀번호 (Google Account 보안 설정에서 발급)

# 메일 수신
INQUIRY_TO_EMAIL=           # 고객사가 받을 메일 주소
INQUIRY_FROM_NAME=이건시스템 견적 시스템

# Firebase Admin
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=       # 줄바꿈은 \n 그대로, 코드에서 .replace(/\\n/g, '\n') 처리

# 동작 토글
ENABLE_DB_SAVE=true         # 시연 단계엔 false로 두면 Firestore 저장 스킵 (메일만 발송)

# 운영
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://...    # SEO/OG용
```

---

## 10. 운영 시 결정해야 할 항목 (구현은 대응 가능하게 추상화)

1. **메일 발송 도메인** — 현재 Gmail SMTP로 시작. 고객사가 leegun.com DNS 권한 제공 시 Resend + DKIM 인증으로 교체 (`lib/email.ts`만 수정)
2. **개인정보 보관 기간** — `/privacy` 페이지 본문 작성 시 고객사 확정 (기본 3년 권장)
3. **수신 메일 주소** — `.env`로 즉시 변경 가능
4. **카탈로그 PDF** — 실 PDF 확보 시 `public/catalog.pdf` 직링크로 교체, 미확보 시 폼으로 유도 유지

---

## 11. 배포 워크플로우

### 개발 단계
1. 로컬 개발 + 본인 GitHub repo
2. 본인 Vercel 계정에 연결 → 프리뷰 URL로 시연
3. 본인 Firebase 프로젝트(개발용) + 본인 Gmail SMTP
4. **시연 단계에서는 Firestore 저장 비활성화 토글**로 시작 (가짜 문의가 운영 DB로 가는 것 방지)

### 운영 이관
1. 고객사 명의 Vercel 계정 생성 → Transfer Project 또는 새 연결
2. 고객사 명의 Firebase 프로젝트 생성 → 환경변수 교체
3. 고객사 명의 Gmail 또는 leegun.com 메일 발송 계정 준비 → SMTP 자격증명 교체
4. 도메인 연결 → 고객사 Vercel에서 leegun.com 또는 신규 도메인 바인딩
5. 본인 임시 Vercel/Firebase 프로젝트 정리

---

## 12. 의도적으로 안 하는 것 (YAGNI)

- 관리자 페이지·로그인 (요구사항 없음, 데이터만 보존)
- 다국어(i18n) (한국어 단일)
- ISR/SSG 정밀 최적화 (정적 페이지라 기본 빌드로 충분)
- 결제·예약·재고 기능 (랜딩 페이지 범위 외)
- CMS 도입 (변경 빈도 낮음)
- Sentry 등 외부 에러 추적 (Vercel Logs로 시작)

---

## 13. 다음 단계

1. 본 설계 문서 사용자 검토 → 승인
2. `writing-plans` 스킬로 구현 계획(스텝별 작업 목록) 작성
3. 계획 승인 후 Next.js 프로젝트 초기화부터 순차 구현

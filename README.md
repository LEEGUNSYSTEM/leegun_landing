# 이건시스템 (Leegun System)

B2B 밴드씰러 제조사 이건시스템의 공식 웹사이트. 제품 소개 페이지와 견적 문의 시스템으로 구성되어 있습니다.

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Form**: React Hook Form + Zod
- **Mail**: Nodemailer (SMTP)
- **Database**: Firebase Firestore
- **Test**: Vitest (단위/API), Playwright (E2E)
- **Deploy**: Vercel

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

문의 폼 등 서버 기능을 사용하려면 프로젝트 루트에 `.env.local` 파일이 필요합니다. 필요한 환경변수는 아래와 같으며, 실제 값은 별도로 관리됩니다.

```
SMTP_HOST
SMTP_PORT
SMTP_USER
SMTP_PASS
INQUIRY_TO_EMAIL
INQUIRY_FROM_NAME
FIREBASE_PROJECT_ID
FIREBASE_CLIENT_EMAIL
FIREBASE_PRIVATE_KEY
ENABLE_DB_SAVE
NEXT_PUBLIC_SITE_URL
ADMIN_PASSWORD
ADMIN_SESSION_TOKEN
```

## Scripts

```bash
npm run dev         # 개발 서버
npm run build       # 프로덕션 빌드
npm start           # 빌드 결과 서빙
npm run lint        # 린트
npm test            # 단위 + API 테스트
npm run test:e2e    # E2E 테스트 (최초 1회 npx playwright install chromium 필요)
```

## Project Structure

```
src/
├── app/                # 페이지 라우트 + API (문의 접수, 관리자, robots/sitemap)
├── components/
│   ├── layout/         # Header, Footer, 모바일 내비게이션
│   ├── sections/       # 메인 페이지 섹션 (Hero, About, Products, ...)
│   └── ui/             # 공용 UI 컴포넌트
├── lib/                # 메일 발송, Firebase, 폼 검증, rate limiting
├── data/               # 제품 카탈로그 등 정적 데이터
└── styles/             # 디자인 토큰, 모듈 스타일
```

## Deploy

`main` 브랜치에 머지되면 Vercel을 통해 자동 배포됩니다. 환경변수는 Vercel 프로젝트 설정에서 관리합니다.

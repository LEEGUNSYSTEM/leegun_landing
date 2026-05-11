# 이건시스템(Leegun System) 랜딩 페이지

B2B 밴드씰러 제조사 이건시스템의 공식 회사 랜딩 페이지. 정적 마케팅 페이지 + 견적 문의 폼(메일 발송 + Firestore 백업) 구성.

## Stack

- Next.js 16 (App Router) + TypeScript + React 19
- Nodemailer + Gmail SMTP (메일 발송)
- Firebase Firestore (문의 백업, Spark 플랜 무료)
- React Hook Form + Zod (폼 검증)
- Vitest (단위 / API 테스트)
- Playwright (E2E)

## 개발 시작

```bash
npm install
cp .env.example .env.local        # 후술 환경변수 채우기
npm run dev                       # http://localhost:3000
```

## 환경변수 (`.env.local`)

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=<발송용 Gmail 주소>
SMTP_PASS=<Google 앱 비밀번호>
INQUIRY_TO_EMAIL=<고객사 수신 메일>
INQUIRY_FROM_NAME=이건시스템 견적 시스템
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY=...           # \n 그대로 한 줄로
ENABLE_DB_SAVE=false               # 시연 단계는 false, 운영 전 true
NEXT_PUBLIC_SITE_URL=https://...
```

### Gmail 앱 비밀번호 발급

1. Google 계정 → 보안 → 2단계 인증 활성화
2. 보안 → 앱 비밀번호 → "메일" + 기기 선택 → 16자리 비밀번호 발급
3. `SMTP_PASS`에 그 비밀번호 입력

### Firebase 서비스 계정 키

1. Firebase Console에서 프로젝트 생성
2. 프로젝트 설정 → 서비스 계정 → 새 비공개 키 생성 → JSON 다운로드
3. JSON에서 `project_id`, `client_email`, `private_key` 추출해 `.env.local`에 입력
4. `private_key`는 줄바꿈을 `\n` 문자열로 유지하고 코드가 자동으로 실제 줄바꿈으로 변환

### 시연 단계 운영

처음에는 `ENABLE_DB_SAVE=false`로 두면 Firestore 저장이 비활성화되고 메일만 발송됩니다. 개발 시연 중 발생한 가짜 문의가 운영 DB로 흘러들어가지 않게 차단하기 위함. Firebase 운영 프로젝트 준비 끝나면 `true`로 전환.

## 테스트

```bash
npm test                # 단위 + API (24개)
npm run test:e2e        # E2E (Playwright, 3개)
```

E2E는 chromium 브라우저 바이너리가 필요하므로 첫 실행 전 `npx playwright install chromium` 1회.

## 빌드 / 배포

```bash
npm run build           # 프로덕션 빌드
npm start               # 빌드 결과 서빙
```

Vercel 배포 시 GitHub repo 연결 후 환경변수 입력. 도메인은 별도 연결.

## 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx              # 폰트 + 메타데이터
│   ├── page.tsx                # 메인 랜딩 (섹션 조립)
│   ├── globals.css             # 전역 스타일
│   ├── privacy/page.tsx        # 개인정보 처리방침
│   └── api/inquiry/route.ts    # POST 폼 핸들러
├── components/
│   ├── layout/                 # Header, MobileNav, Footer, BackToTop
│   ├── sections/               # Hero, About, Products, Features, ...
│   └── ui/                     # SectionHeader, ProductCard, ContactForm
├── lib/
│   ├── firebase-admin.ts       # Admin SDK 싱글톤
│   ├── email.ts                # Nodemailer 발송
│   ├── email-template.ts       # 메일 HTML 빌더 (XSS 안전)
│   ├── inquiry-schema.ts       # Zod 검증
│   └── escape-html.ts          # HTML 이스케이프 유틸
└── data/products.ts            # 제품 카탈로그 데이터
```

## 운영 전 매뉴얼 체크리스트

배포 전에 사용자가 직접 해야 할 작업:

- [ ] `.env.local`에 실제 Gmail 자격증명 + Firebase 키 입력
- [ ] `npm run dev`로 직접 폼 제출 1회 → 본인 메일함 도착 확인
- [ ] Chrome DevTools 모바일 보기로 iPhone 14, iPad, Desktop 반응형 확인
- [ ] Firebase Console에서 `inquiries` 컬렉션 생성 확인
- [ ] 메일이 스팸함으로 가지 않는지 점검 (Naver/Daum/Gmail 수신함 테스트)
- [ ] 고객사 명의 Vercel/Firebase 계정으로 환경변수 이관 (운영 전환 시)
- [ ] `/privacy` 페이지 본문을 고객사 최종 검토 후 확정

## 알려진 개선 후보 (운영 후)

- 메일 발신 도메인 인증 (Resend + leegun.com SPF/DKIM)
- IP 기반 rate limiting (Upstash Redis 무료 티어)
- Sentry 에러 추적
- 관리자 페이지 (Firestore 데이터 조회·상태 변경)

## 문서

- 설계 스펙: `docs/specs/2026-05-12-leegun-landing-design.md`
- 구현 계획: `docs/plans/2026-05-12-leegun-landing-implementation.md`

(위 두 문서는 git에 커밋되지 않은 로컬 전용 문서)

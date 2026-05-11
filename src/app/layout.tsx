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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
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

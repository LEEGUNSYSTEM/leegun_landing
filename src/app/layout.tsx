import type { Metadata } from 'next';
import { Manrope, IBM_Plex_Sans_KR } from 'next/font/google';
import './globals.css';

// next/font 셀프호스팅 — 외부 폰트 CSS 요청(렌더 블로킹) 제거
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const plexSansKr = IBM_Plex_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-kr',
  display: 'swap',
  preload: false, // 한글 서브셋은 unicode-range 분할 로드에 맡긴다
});
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { MobileStickyCTA } from '@/components/layout/MobileStickyCTA';
import { ConditionalChrome } from '@/components/layout/ConditionalChrome';
import { NoticePopup } from '@/components/ui/NoticePopup';

export const metadata: Metadata = {
  title: '이건시스템 | Band Sealer 전문 제조기업',
  description:
    '(주)이건시스템은 수평형·수직형·중량물용 밴드씰러및 진공포장기를 직접 설계하고 제작하는 제조 전문 기업입니다. 거셋백, 레토르트 파우치, 스탠드업 파우치까지 — 현장의 포장 환경에 정확히 맞는 한 대를 만듭니다.',
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  openGraph: {
    title: '이건시스템 | Band Sealer 전문 제조기업',
    description: '밴드씰러 전문 제조 — 수평형·수직형·중량물용 라인업',
    type: 'website',
    locale: 'ko_KR',
  },
  verification: {
    other: {
      'naver-site-verification': 'a8c3595f956d5da6032bcdd7c7b6555835eb71fd',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${manrope.variable} ${plexSansKr.variable}`}>
      <body>
        <ConditionalChrome
          header={<Header />}
          footer={<Footer />}
          extras={
            <>
              <MobileStickyCTA />
              <BackToTop />
              <NoticePopup />
            </>
          }
        >
          {children}
        </ConditionalChrome>
      </body>
    </html>
  );
}

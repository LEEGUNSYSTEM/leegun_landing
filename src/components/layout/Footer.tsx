import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Image
              src="/leegunLogo2-trim.webp"
              alt="LEEGUN SYSTEM"
              width={979}
              height={542}
              className="logo-image footer-logo-image"
            />
            <strong>“PURSUIT OF PERFECT PACKAGING”</strong>
            <p className="footer-meta">
              (주)이건시스템 · 인천광역시 제물포구 방축로37번길 45
              <br />
              Tel. (032) 584-9904 · Fax. (032) 584-9905 · E-mail leegunhq@gmail.com · www.leegun.co.kr
            </p>
          </div>

          <nav className="footer-nav" aria-label="푸터 메뉴">
            <Link href="/about/company">기업 소개</Link>
            <Link href="/products/horizontal">제품 안내</Link>
            <Link href="/features">핵심 기술</Link>
            <Link href="/applications">적용 분야</Link>
            <Link href="/contact">견적 및 A/S 문의</Link>
            <Link href="/privacy">개인정보 처리방침</Link>
          </nav>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} LEEGUN SYSTEM CO., LTD. — ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}

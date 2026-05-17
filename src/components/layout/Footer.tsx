import Image from 'next/image';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Image
              src="/leegunLogo.png"
              alt="LEEGUN SYSTEM"
              width={1080}
              height={401}
              className="logo-image footer-logo-image"
            />
            <strong>Band Sealer Manufacturer</strong>
            <p>
              인천광역시 본사 / TEL (032) 584-9904
              <br />
              www.leegun.com
            </p>
          </div>

          <nav className="footer-nav" aria-label="푸터 메뉴">
            <a href="#about">기업 소개</a>
            <a href="#products">제품 안내</a>
            <a href="#features">핵심 기술</a>
            <a href="#applications">적용 분야</a>
            <a href="#contact">문의하기</a>
            <a href="/privacy">개인정보 처리방침</a>
          </nav>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} LEEGUN SYSTEM CO., LTD. — ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}

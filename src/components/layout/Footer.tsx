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

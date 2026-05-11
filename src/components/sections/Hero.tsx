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

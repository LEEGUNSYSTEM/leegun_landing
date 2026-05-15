export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <span className="chevron-decoration left" aria-hidden="true" />
      <span className="chevron-decoration right" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-meta">
          <span>Leegun System</span>
          <span className="dot" />
          <span>Band Sealer Manufacturer / Since 2008</span>
        </div>
        <h1 className="hero-title">
          어떠한 열가소성 필름도{' '}
          <span className="accent">완벽하게 밀봉</span>하는<br />
          정밀 포장 기계
        </h1>
        <p className="hero-subtitle">
          이건시스템은 수평형·수직형·중량물용 밴드씰러를 직접 설계하고 제작하는
          제조 전문 기업입니다. 거셋백, 레토르트 파우치, 스탠드업 파우치까지 —
          현장의 포장 환경에 정확히 맞는 한 대를 만듭니다.
        </p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-arrow">제품 라인업</a>
          <a href="#contact" className="btn btn-outline btn-arrow">견적 문의</a>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-num">10+</span>
            <span className="stat-label">Models</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">20kg</span>
            <span className="stat-label">Max Capacity</span>
          </div>
          <div className="stat-item">
            <span className="stat-num">SUS304</span>
            <span className="stat-label">Material</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
      </div>
    </section>
  );
}

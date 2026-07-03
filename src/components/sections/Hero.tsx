import Link from 'next/link';
import { HeroSlideshow } from '@/components/sections/HeroSlideshow';
import { HeroReveal } from '@/components/sections/HeroReveal';

export function Hero() {
  return (
    <section id="hero" className="hero-section hero-section--photo">
      <HeroSlideshow variant="bleed" />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-text">
          <HeroReveal order={0}>
            <div className="hero-meta">
              <span>Leegun System</span>
              <span className="dot" />
              <span className="hero-meta__tag">PACKAGING MACHINE MANUFACTURER / SINCE 1996</span>
            </div>
          </HeroReveal>
          <HeroReveal order={1}>
            <h1 className="hero-title">
              어떠한 열가소성 필름도{' '}
              <span className="accent">완벽하게 밀봉</span>하는<br />
              정밀 포장 기계
            </h1>
          </HeroReveal>
          <HeroReveal order={2}>
            <div className="hero-rotator" aria-hidden="true">
              <span className="hero-rotator__item">수평·수직·중량물용 밴드씰러를 직접 설계·생산</span>
              <span className="hero-rotator__item">1996년부터 축적한 포장 기계 제조 노하우</span>
              <span className="hero-rotator__item">현장 포장 환경에 정확히 맞는 한 대를 제작</span>
            </div>
          </HeroReveal>
          <HeroReveal order={3}>
            <p className="hero-subtitle">
              (주)이건시스템은 수평형·수직형·중량물용 밴드씰러 및 진공포장기를 직접 설계하고 제작하는 제조 전문 기업입니다.{' '}
              <span className="hero-subtitle__detail">
                거셋백, 레토르트 파우치, 스탠드업 파우치까지 <br /> 현장의 포장 환경에 정확히 맞는 한 대를 만듭니다.
              </span>
            </p>
          </HeroReveal>
          <HeroReveal order={4}>
            <div className="hero-actions">
              <Link href="/products/horizontal" className="btn btn-arrow">제품 라인업</Link>
              <Link href="/contact" className="btn btn-outline btn-arrow">견적 문의</Link>
            </div>
          </HeroReveal>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
      </div>
    </section>
  );
}

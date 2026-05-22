import Image from 'next/image';

interface Slide {
  src: string;
  alt: string;
  label: string;
}

const SLIDES: Slide[] = [
  { src: '/mainimage1.webp', alt: '이건시스템 밴드씰러 생산 라인', label: 'Band Sealer Line' },
  { src: '/company.webp',    alt: '이건시스템 본사 전경',          label: 'Headquarters' },
  { src: '/mainimage2.webp', alt: '이건시스템 포장 기계 작업 현장', label: 'Production Floor' },
];

interface Props {
  variant?: 'frame' | 'bleed';
}

export function HeroSlideshow({ variant = 'frame' }: Props) {
  const sizes =
    variant === 'bleed'
      ? '100vw'
      : '(max-width: 860px) 100vw, 50vw';

  return (
    <div
      className={`hero-slideshow hero-slideshow--${variant}`}
      aria-label="이건시스템 소개 이미지"
    >
      <div className="hero-slideshow__stack">
        {SLIDES.map((slide, i) => (
          <figure
            key={slide.src}
            className="hero-slide"
            style={{ animationDelay: `${i * -6}s` }}
            aria-hidden={i === 0 ? 'false' : 'true'}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes={sizes}
              className="hero-slide__img"
            />
            <figcaption className="hero-slide__label">
              <span className="hero-slide__index">{String(i + 1).padStart(2, '0')}</span>
              <span className="hero-slide__name">{slide.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="hero-slideshow__ticks" aria-hidden="true">
        {SLIDES.map((_, i) => (
          <span
            key={i}
            className="hero-slideshow__tick"
            style={{ animationDelay: `${i * -6}s` }}
          />
        ))}
      </div>
    </div>
  );
}

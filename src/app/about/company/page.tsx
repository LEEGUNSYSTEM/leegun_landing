import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { COMPANY_PILLARS, TRUST_STATS } from '@/data/about';

export const metadata = {
  title: '회사 소개 | 이건시스템',
  description: '㈜이건시스템(Leegun System Co., Ltd.)은 밴드실러와 진공 포장기를 자체 설계·제조하는 포장 기계 전문 기업입니다.',
};

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Company"
        title={<>제조사가 직접<br />책임지는 포장 라인</>}
        description={`㈜이건시스템(Leegun System Co., Ltd.)은 밴드실러 및 진공 포장기계를 자체 설계·제조하는 포장 기계 전문 기업입니다.

1995년 ㈜리팩의 자회사로 설립된 이후, 국내 최초로 밴드실러와 진공 포장기를 개발한 기술력을 바탕으로 식품·화학·농축산·의약 등 위생과 정밀성이 중요한 다양한 산업 현장에 최적화된 포장 솔루션을 제공하고 있습니다.

‘Pursuit of Perfect Packaging’이라는 모토 아래, 고객 만족을 최우선 가치로 삼아 안정적인 품질과 신뢰할 수 있는 기술로 현장에 꼭 맞는 포장 기계를 만들어 가고 있습니다.`}
        visual={
          <figure className="company-hero-figure">
            <Image
              src="/company.webp"
              alt="이건시스템 본사 전경"
              width={1920}
              height={1080}
              priority
              sizes="(max-width: 860px) 100vw, 540px"
              className="company-hero-figure__img"
            />
            <figcaption className="company-hero-figure__caption">
              Leegun System · Headquarters
            </figcaption>
          </figure>
        }
      />

      <section className="container section">
        <div className="about-grid">
          {COMPANY_PILLARS.map((c, i) => (
            <article key={c.title} className="about-card">
              <div className="about-index">{String(i + 1).padStart(2, '0')}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="trust-section">
        <div className="container">
          <div className="trust-intro">
            <div className="trust-eyebrow">— By the Numbers</div>
            <h2 className="trust-heading">
              현장에서 검증된<br />수치로 말합니다.
            </h2>
          </div>
          <div className="trust-grid">
            {TRUST_STATS.map((it) => (
              <div key={it.value} className="trust-item">
                <strong>{it.value}</strong>
                <span>{it.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

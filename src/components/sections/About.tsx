import { SectionHeader } from '@/components/ui/SectionHeader';

const CARDS = [
  {
    icon: 'fa-industry',
    title: '전문 제조 기술',
    desc: '밴드씰러 분야의 오랜 기술 축적으로 내구성과 정밀도를 동시에 갖춘 제품을 제공합니다.',
  },
  {
    icon: 'fa-cogs',
    title: '맞춤형 솔루션',
    desc: '다양한 모델과 옵션 장치를 통해 고객사의 포장 환경에 최적화된 솔루션을 제안합니다.',
  },
  {
    icon: 'fa-shield-alt',
    title: '품질 보증',
    desc: '히터 내구성 보증, SUS304 재질 적용 등 검증된 품질 기준으로 장기적인 신뢰를 제공합니다.',
  },
  {
    icon: 'fa-headset',
    title: '사후 기술 지원',
    desc: '구매 후에도 체계적인 유지보수 지원으로 장비의 최적 운용 상태를 유지해 드립니다.',
  },
];

export function About() {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <SectionHeader
          tag="About Us"
          title={<>포장 기술의 혁신,<br />이건시스템이 함께합니다</>}
          description={
            <>
              이건시스템(Leegun System Co., Ltd.)은 고성능 밴드씰러 전문 제조기업으로,
              식품·화학·일반 제조업 등 다양한 산업 분야의 포장 공정을 혁신하고 있습니다.
            </>
          }
        />
        <div className="about-grid">
          {CARDS.map((c) => (
            <article key={c.title} className="about-card">
              <div className="about-icon">
                <i className={`fas ${c.icon}`} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

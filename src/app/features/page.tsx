import { PageHero } from '@/components/sections/PageHero';
import { InlineCTA } from '@/components/ui/InlineCTA';

const FEATURES = [
  { title: '히터 반영구 내구성 보증', desc: '히터 유닛 수명을 보장합니다. 잦은 교체 비용과 라인 다운타임을 줄입니다.' },
  { title: '특수 롤러 분진 대응', desc: '먼지가 많은 작업 환경에서도 특수 롤러가 필름을 균일하게 압착해 강력한 밀봉을 만듭니다.' },
  { title: '컨베이어 자유 조정', desc: '컨베이어 높이와 각도를 자유롭게 조절합니다. 거셋백·레토르트 파우치 등 다양한 포장 형태에 대응합니다.' },
  { title: 'SUS304 스테인리스', desc: '식품·화학 등 위생이 중요한 산업에서 요구하는 SUS304 재질을 적용해 부식에 강하고 청결합니다.' },
  { title: '탈기 장치 옵션', desc: '포장 내부 공기를 제거해 부피를 최소화합니다. 냉동·냉장 식품 포장과 물류비 절감에 효과적입니다.' },
];

export const metadata = {
  title: '핵심 기술 | 이건시스템',
  description: '밀봉 품질을 결정하는 다섯 가지 설계 원칙 — 히터 내구성, 특수 롤러, 컨베이어 조정, SUS304, 탈기 옵션',
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering"
        title={<>밀봉 품질을 결정하는<br />다섯 가지 설계 원칙</>}
        description="수십 년간 현장에서 축적된 기술이 한 대의 밴드씰러에 들어갑니다. 가격이 아닌 총 운용 비용으로 비교하세요."
      />
      <section className="container section features-layout">
        <aside className="features-aside">
          <p className="lead">
            가격이 아니라 <em>총 운용 비용</em>으로 비교하세요. 우리가 출고하는 모든 모델은 그 기준으로 설계되어 있습니다.
          </p>
          <div className="meta">
            <span>Designed in Incheon</span>
            <span>Assembled in-house</span>
            <span>SUS304 / Industrial Grade</span>
          </div>
        </aside>
        <div className="features-list">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="feature-item">
              <div className="feature-icon-wrap">{String(i + 1).padStart(2, '0')}</div>
              <div className="feature-text">
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="container">
        <InlineCTA
          title="우리 라인에 맞는 사양인지 궁금하신가요?"
          description="현장 환경·처리량 알려주시면 적합한 사양과 옵션을 회신드립니다."
        />
      </section>
    </>
  );
}

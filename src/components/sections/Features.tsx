import { SectionHeader } from '@/components/ui/SectionHeader';

const FEATURES = [
  {
    icon: 'fa-fire-alt',
    title: '히터 반영구 내구성 보증',
    desc: '히터 유닛의 수명이 보장되어 장기간 안정적인 운용이 가능합니다. 잦은 교체 비용과 다운타임을 최소화합니다.',
  },
  {
    icon: 'fa-recycle',
    title: '특수 롤러 분진 대응 실링',
    desc: '먼지가 많은 작업 환경에서도 특수 롤러가 필름을 완벽히 압착하여 균일하고 강력한 밀봉을 실현합니다.',
  },
  {
    icon: 'fa-ruler-combined',
    title: '컨베이어 높이·각도 자유 조절',
    desc: '컨베이어의 높낮이와 각도를 자유롭게 조절하여 거셋백, 레토르트 파우치 등 다양한 포장 형태에 대응합니다.',
  },
  {
    icon: 'fa-atom',
    title: 'SUS304 스테인리스 재질',
    desc: '식품·화학 등 위생이 중요한 산업에서 요구하는 SUS304 재질을 적용하여 부식 방지 및 청결 유지가 우수합니다.',
  },
  {
    icon: 'fa-wind',
    title: '탈기 장치(Air Extractor) 옵션',
    desc: '포장 내부 공기를 제거하여 부피를 최소화하고 신선도를 유지합니다. 냉동·냉장 식품 포장에 특히 효과적입니다.',
  },
];

export function Features() {
  return (
    <section id="features" className="features-section section">
      <div className="container">
        <SectionHeader
          tag="Core Technology"
          title="이건시스템 핵심 기술력"
          description="수십 년간 쌓아온 기술력으로 최고의 밀봉 품질을 보장합니다."
        />
        <div className="features-layout">
          <div className="features-visual">
            <div className="tech-diagram">
              <div className="tech-center">
                <i className="fas fa-cog fa-spin" />
                <span>Band Sealer</span>
              </div>
              <div className="tech-node node-1">
                <i className="fas fa-fire" />
                <span>히터 내구성</span>
              </div>
              <div className="tech-node node-2">
                <i className="fas fa-sync-alt" />
                <span>롤러 시스템</span>
              </div>
              <div className="tech-node node-3">
                <i className="fas fa-sliders-h" />
                <span>각도 조절</span>
              </div>
              <div className="tech-node node-4">
                <i className="fas fa-shield-alt" />
                <span>SUS304</span>
              </div>
            </div>
          </div>
          <div className="features-list">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-item">
                <div className="feature-icon-wrap">
                  <i className={`fas ${f.icon}`} />
                </div>
                <div className="feature-text">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

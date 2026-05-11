import { SectionHeader } from '@/components/ui/SectionHeader';

const APPS = [
  {
    icon: 'fa-utensils',
    title: '식품 포장',
    desc: '쌀, 사료, 냉동식품, 레토르트 식품 등 다양한 식품 포장에 최적화된 위생 설계',
    tags: ['레토르트 파우치', '거셋백', '스탠드업 파우치'],
  },
  {
    icon: 'fa-flask',
    title: '화학·산업재',
    desc: '분진이 많은 환경에서도 완벽한 실링. 화학물질, 파우더 등 산업재 포장에 안정적',
    tags: ['파우더 포장', '화학제품', '분진 환경 대응'],
  },
  {
    icon: 'fa-seedling',
    title: '농축산물',
    desc: '쌀, 사료, 농업용 자재 등 20kg 대용량 포장까지 처리 가능한 견고한 시스템',
    tags: ['쌀 포장', '사료 포장', '대용량 20kg'],
  },
  {
    icon: 'fa-pills',
    title: '의약·위생용품',
    desc: '청결하고 균일한 실링으로 의약품, 위생용품 등 고청결 요구 포장 분야에 적합',
    tags: ['의약품', '위생용품', 'SUS304 재질'],
  },
];

const PACK_TYPES = [
  { icon: 'fa-shopping-bag', label: ['거셋백', '(Gusset Bag)'] },
  { icon: 'fa-box', label: ['레토르트 파우치', '(Retort Pouch)'] },
  { icon: 'fa-archive', label: ['스탠드업 파우치', '(Stand-up Pouch)'] },
  { icon: 'fa-envelope', label: ['일반 필름백', '(Film Bag)'] },
  { icon: 'fa-layer-group', label: ['복합 필름', '(Laminated Film)'] },
];

export function Applications() {
  return (
    <section id="applications" className="applications-section section section-alt">
      <div className="container">
        <SectionHeader
          tag="Applications"
          title="다양한 산업 분야에서 활약합니다"
          description="이건시스템 밴드씰러는 식품부터 산업재까지 폭넓은 분야에서 신뢰를 쌓고 있습니다."
        />
        <div className="applications-grid">
          {APPS.map((a) => (
            <article key={a.title} className="app-card">
              <div className="app-icon">
                <i className={`fas ${a.icon}`} />
              </div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="app-tags">
                {a.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="packaging-types">
          <h3 className="packaging-title">적용 가능 포장 형태</h3>
          <div className="packaging-grid">
            {PACK_TYPES.map((p) => (
              <div key={p.label[0]} className="pack-type">
                <i className={`fas ${p.icon}`} />
                <span>
                  {p.label[0]}
                  <br />
                  {p.label[1]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { PageHero } from '@/components/sections/PageHero';
import { InlineCTA } from '@/components/ui/InlineCTA';

const APPS = [
  { title: '식품 포장', img: '식품 포장.png', desc: '쌀, 사료, 냉동식품, 레토르트 식품 등 위생이 요구되는 식품 포장에 최적화된 설계.', tags: ['레토르트 파우치', '거셋백', '스탠드업 파우치'] },
  { title: '화학·산업재', img: '화학산업재.png', desc: '분진이 많은 환경에서도 완벽한 실링. 화학물질, 파우더 등 산업재 포장에 안정적입니다.', tags: ['파우더 포장', '화학제품', '분진 환경 대응'] },
  { title: '농축산물', img: '농축산물.png', desc: '쌀, 사료, 농업용 자재 등 20kg 대용량 포장까지 처리 가능한 견고한 시스템.', tags: ['쌀 포장', '사료 포장', '대용량 20kg'] },
  { title: '의약·위생용품', img: '의약 위생용품.png', desc: '청결하고 균일한 실링으로 의약품, 위생용품 등 고청결 요구 포장 분야에 적합합니다.', tags: ['의약품', '위생용품', 'SUS304 재질'] },
];

const PACK_TYPES = [
  { ko: '거셋백', en: 'Gusset Bag', img: '거셋백.png' },
  { ko: '레토르트 파우치', en: 'Retort Pouch', img: '레토르트.png' },
  { ko: '스탠드업 파우치', en: 'Stand-up Pouch', img: '스탠드업 파우치.png' },
  { ko: '일반 필름백', en: 'Film Bag', img: '일반 필름백.png' },
  { ko: '복합 필름', en: 'Laminated Film', img: '복합필름.png' },
];

export const metadata = {
  title: '적용 분야 | 이건시스템',
  description: '식품·화학·농축산·의약 등 이건시스템 밴드씰러가 적용되는 산업 분야와 포장 형태',
};

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>식품부터 산업재까지,<br />폭넓은 현장에서</>}
        description="이건시스템 포장 기계는 다양한 산업 분야의 포장 라인에서 폭넓게 사용되고 있습니다. 모든 모델은 주문 후 생산이 진행되며, 고객사의 요구사항과 작업 환경을 고려해 제작됩니다."
      />
      <section className="container section applications-section">
        <div className="applications-grid">
          {APPS.map((a, i) => (
            <article key={a.title} className="app-card">
              <div className="app-photo">
                <Image
                  src={`/applicationsLogo/${a.img}`}
                  alt={`${a.title} 이미지`}
                  fill
                  sizes="(max-width: 540px) 90vw, (max-width: 1024px) 45vw, 300px"
                  className="app-photo__img"
                />
              </div>
              <div className="app-index">{String(i + 1).padStart(2, '0')}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <div className="app-tags">
                {a.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>

        <div className="packaging-types">
          <h3 className="packaging-title">— 적용 가능 포장 형태</h3>
          <div className="packaging-grid">
            {PACK_TYPES.map((p) => (
              <div key={p.ko} className="pack-type">
                <div className="pack-photo">
                  <Image
                    src={`/applicationsLogo/${p.img}`}
                    alt={`${p.ko} 이미지`}
                    fill
                    sizes="(max-width: 540px) 45vw, (max-width: 900px) 30vw, 180px"
                    className="pack-photo__img"
                  />
                </div>
                <span className="pack-ko">{p.ko}</span>
                <span className="pack-en">{p.en}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container">
        <InlineCTA
          title="우리 산업에 맞는 모델은?"
          description="포장 형태·처리량 알려주시면 적합한 모델을 추천드립니다."
        />
      </section>
    </>
  );
}

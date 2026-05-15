import { SectionHeader } from '@/components/ui/SectionHeader';

const CARDS = [
  {
    title: '직접 제조',
    desc: '설계부터 조립, 시운전까지 자사 공장에서 처리합니다. 부품 호환성과 사후 부속 공급이 안정적입니다.',
  },
  {
    title: '맞춤 설계',
    desc: '컨베이어 높이·각도, 실링 방식, 인쇄·탈기 옵션까지 — 현장 라인 조건에 맞춰 사양을 조정합니다.',
  },
  {
    title: '품질 보증',
    desc: 'SUS304 스테인리스 본체와 히터 유닛 내구성으로 장기 운용 시 부품 교체와 다운타임을 줄입니다.',
  },
  {
    title: '사후 지원',
    desc: '납품 이후에도 정기 점검과 부품 교체, 기술 상담을 직접 대응합니다. 일회성 거래가 아닙니다.',
  },
];

export function About() {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <SectionHeader
          tag="01 / About"
          title={<>제조사가 직접<br />책임지는 포장 라인</>}
          description={
            <>
              이건시스템(Leegun System Co., Ltd.)은 밴드씰러를 자체 설계·제조하는
              포장 기계 전문 기업입니다. 식품·화학·농축산·의약 등 위생과 정밀이
              요구되는 산업 현장에서 사용되고 있습니다.
            </>
          }
        />
        <div className="about-grid">
          {CARDS.map((c, i) => (
            <article key={c.title} className="about-card">
              <div className="about-index">
                {String(i + 1).padStart(2, '0')}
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

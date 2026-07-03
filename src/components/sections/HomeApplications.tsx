import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/ui/SectionHeader';

/* 홈 적용 분야 스트립 — 산업 4종 요약 타일, 상세는 /applications. */

const HOME_APPS = [
  { title: '식품 포장', img: '식품 포장.png', desc: '쌀·냉동식품·레토르트 등 위생이 요구되는 포장' },
  { title: '화학·산업재', img: '화학산업재.png', desc: '분진 환경에서도 안정적인 파우더·화학제품 실링' },
  { title: '농축산물', img: '농축산물.png', desc: '쌀·사료 등 20kg 대용량 포장까지 처리' },
  { title: '의약·위생용품', img: '의약 위생용품.png', desc: '청결하고 균일한 실링, 고청결 요구 분야' },
];

export function HomeApplications() {
  return (
    <section className="section home-apps">
      <div className="container">
        <SectionHeader
          tag="02 / Applications"
          title={<>식품부터 산업재까지,<br />폭넓은 현장에서</>}
          description="다양한 산업 분야의 포장 라인에서 이건시스템 기계가 사용되고 있습니다."
        />
        <div className="home-apps__grid">
          {HOME_APPS.map((a) => (
            <Link key={a.title} href="/applications" className="home-app-tile">
              <div className="home-app-tile__photo">
                <Image
                  src={`/applicationsLogo/${a.img}`}
                  alt={`${a.title} 이미지`}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 45vw, 300px"
                  className="home-app-tile__img"
                />
              </div>
              <div className="home-app-tile__body">
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="home-apps__cta">
          <Link href="/applications" className="btn btn-outline btn-arrow">적용 분야 전체 보기</Link>
        </div>
      </div>
    </section>
  );
}

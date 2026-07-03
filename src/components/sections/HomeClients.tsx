import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CLIENT_GROUPS, CLIENT_STATS } from '@/data/about';

/* 홈 신뢰 지표 — 지표 밴드 + 대표 로고 한 줄. 전체 거래처 월은 프로젝트 페이지에. */

const FEATURED_LOGOS = CLIENT_GROUPS.flatMap(
  (g): readonly { name: string; file: string }[] => g.items,
).slice(0, 8);

export function HomeClients() {
  return (
    <section className="section home-clients">
      <div className="container">
        <SectionHeader
          tag="03 / Trusted By"
          title={<>1996년부터 쌓아 온<br />거래처의 신뢰</>}
        />
        <div className="clients-stats">
          {CLIENT_STATS.map((s) => (
            <div key={s.label} className="clients-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <ul className="client-grid home-clients__grid">
          {FEATURED_LOGOS.map((c) => (
            <li key={c.name} className="client-logo" title={c.name}>
              <Image
                src={`/clientLogo/${c.file}`}
                alt={`${c.name} 로고`}
                fill
                sizes="(max-width: 600px) 45vw, (max-width: 960px) 22vw, 160px"
                className="client-logo__img"
              />
            </li>
          ))}
        </ul>
        <div className="home-clients__cta">
          <Link href="/about/projects" className="btn btn-outline btn-arrow">전체 거래처 보기</Link>
        </div>
      </div>
    </section>
  );
}

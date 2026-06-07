import Image from 'next/image';
import { CLIENT_GROUPS, CLIENT_STATS } from '@/data/about';

/**
 * 주요 거래처 로고 월.
 * - 산업군별 그룹 + hairline 구분선
 * - 로고는 평소 회색(grayscale), 호버 시 원색으로 살아남 (CSS only → 서버 컴포넌트 유지)
 * - 상단에 신뢰 지표 밴드
 */
export function ClientLogos() {
  return (
    <section className="container clients" aria-labelledby="clients-heading">
      <h2 id="clients-heading" className="sr-only">
        주요 거래처
      </h2>

      <div className="clients-stats">
        {CLIENT_STATS.map((s) => (
          <div key={s.label} className="clients-stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {CLIENT_GROUPS.map((group) => (
        <div key={group.label} className="client-group">
          <div className="client-group__head">
            <span className="client-group__label">{group.label}</span>
            <span className="client-group__rule" aria-hidden />
            <span className="client-group__count">{group.items.length}개사</span>
          </div>

          <ul className="client-grid">
            {group.items.map((c) => (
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
        </div>
      ))}
    </section>
  );
}

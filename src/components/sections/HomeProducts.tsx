import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CATEGORIES } from '@/data/products';

/* 홈 제품 라인업 — 카테고리별 대표 모델 카드. 상세는 각 제품 페이지로. */

const TAGLINES: Record<string, string> = {
  horizontal: '거셋백·레토르트 파우치 등 다양한 필름백을 실링하는 표준 라인업',
  vertical: '액체·분체처럼 쏟아지기 쉬운 내용물과 스탠드업 파우치 포장',
  heavy: '10kg 이상 대용량·중량물 포장 특화, SUS304 적용',
  vacuum: '복식 챔버·자동 벨트식 진공포장으로 신선도 유지',
};

const LINEUP = CATEGORIES.filter((c) => c.category !== 'etc');

export function HomeProducts() {
  return (
    <section className="section home-products">
      <div className="container">
        <SectionHeader
          tag="01 / Product Lineup"
          title={<>현장에 맞는 밴드씰러를<br />직접 설계·제작합니다</>}
          description="모든 모델은 주문 후 생산이 진행되며, 고객사의 포장 환경과 요구사항에 맞춰 제작됩니다."
        />
        <div className="home-products__grid">
          {LINEUP.map((c) => (
            <Link key={c.slug} href={`/products/${c.slug}`} className="home-product-card">
              <div className="home-product-card__photo">
                <Image
                  src={`/products/${c.models[0].representativeImageCode}.webp`}
                  alt={`${c.navLabel} 대표 이미지`}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
                  className="home-product-card__img"
                />
              </div>
              <span className="home-product-card__eyebrow">{c.eyebrow}</span>
              <h3 className="home-product-card__name">{c.navLabel}</h3>
              <p className="home-product-card__desc">{TAGLINES[c.category]}</p>
              <span className="home-product-card__more" aria-hidden="true">자세히 보기 →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

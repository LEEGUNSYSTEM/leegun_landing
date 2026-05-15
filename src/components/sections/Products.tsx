'use client';
import { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductCard } from '@/components/ui/ProductCard';
import { PRODUCT_TABS, PRODUCTS, type ProductCategory } from '@/data/products';

export function Products() {
  const [active, setActive] = useState<ProductCategory>('horizontal');
  const items = PRODUCTS[active];

  return (
    <section id="products" className="products-section section section-alt">
      <div className="container">
        <SectionHeader
          tag="02 / Lineup"
          title={<>밴드씰러 라인업</>}
          description="수평형·수직형·중량물용 — 포장 형태와 처리 중량에 따라 모델을 선택하세요. 모든 모델은 옵션 사양 변경이 가능합니다."
        />

        <div className="product-tabs">
          {PRODUCT_TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={active === t.id}
              className={`tab-btn${active === t.id ? ' active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              <span className="tab-index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {t.label}
            </button>
          ))}
        </div>

        <div className="tab-content active">
          <div className="products-grid">
            {items.map((p, i) => (
              <ProductCard
                key={p.code}
                product={p}
                index={i + 1}
                featured={i === 0 && !p.isOption}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

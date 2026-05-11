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
          tag="Product Lineup"
          title="이건시스템 밴드씰러 라인업"
          description="수평형·수직형·중량물용까지 — 다양한 포장 환경에 맞는 최적의 모델을 선택하세요."
        />

        <div className="product-tabs">
          {PRODUCT_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`tab-btn${active === t.id ? ' active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              <i className={`fas ${t.icon}`} /> {t.label}
            </button>
          ))}
        </div>

        <div className="tab-content active">
          <div className="products-grid">
            {items.map((p, i) => (
              <ProductCard key={p.code} product={p} featured={i === 0 && !p.isOption} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

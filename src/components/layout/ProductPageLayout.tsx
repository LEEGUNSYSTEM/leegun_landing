import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { ProductModelSection } from "@/components/sections/ProductModelSection";
import { SpecTable } from "@/components/ui/SpecTable";
import { InlineCTA } from "@/components/ui/InlineCTA";
import type { CategoryContent } from "@/data/products";

interface Props {
  data: CategoryContent;
}

export function ProductPageLayout({ data }: Props) {
  const firstModelCode = data.models[0]?.code;

  return (
    <>
      <PageHero
        eyebrow={data.eyebrow}
        title={data.pageTitle}
        description={data.intro}
      />

      <section className="container product-models">
        {data.models.map((model, i) => (
          <ProductModelSection key={model.code} model={model} index={i + 1} />
        ))}
      </section>

      {data.specs && (
        <section className="container product-specs">
          <h2 className="product-section-heading">SPECIFICATIONS</h2>
          <SpecTable data={data.specs} />
          {data.specsBrand && (
            <div className="product-specs__brand">
              {data.specsBrand.note && (
                <span className="product-specs__brand-note">
                  {data.specsBrand.note}
                </span>
              )}
              <Image
                src={data.specsBrand.src}
                alt={data.specsBrand.alt}
                width={164}
                height={53}
                className="product-specs__brand-logo"
              />
            </div>
          )}
        </section>
      )}

      {data.options.length > 0 && (
        <section className="container product-options">
          <h2 className="product-section-heading">OPTIONS</h2>
          <ul className="product-options__list">
            {data.options.map((opt) => (
              <li key={opt.code} className="product-options__item">
                <span className="product-options__code">{opt.code}</span>
                <strong className="product-options__label">{opt.label}</strong>
                <span className="product-options__desc">{opt.description}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container">
        <InlineCTA modelCode={firstModelCode} />
      </section>
    </>
  );
}

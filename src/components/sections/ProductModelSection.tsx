import { ProductImage } from '@/components/ui/ProductImage';
import type { ProductModel } from '@/data/products';

interface Props {
  model: ProductModel;
  index: number;
}

export function ProductModelSection({ model, index }: Props) {
  return (
    <article className="product-model" id={`model-${model.code.toLowerCase()}`}>
      <div className="product-model__head">
        <span className="product-model__index" aria-hidden="true">
          MODEL · {String(index).padStart(2, '0')}
        </span>
        <h2 className="product-model__code">{model.code}</h2>
        <p className="product-model__name">{model.name}</p>
      </div>
      <div className="product-model__body">
        <div className="product-model__visual">
          <ProductImage
            code={model.representativeImageCode}
            caption={model.imageCaption}
            width={520}
            height={360}
          />
        </div>
        <div className="product-model__info">
          <h3 className="product-model__subhead">특징</h3>
          <ul className="product-model__features">
            {model.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
          {model.applications && model.applications.length > 0 && (
            <>
              <h3 className="product-model__subhead">적용 분야</h3>
              <ul className="product-model__features">
                {model.applications.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

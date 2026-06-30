import { ProductImage } from '@/components/ui/ProductImage';
import type { ProductModel } from '@/data/products';

interface Props {
  model: ProductModel;
  index: number;
}

function renderFeature(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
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
              <li key={i}>{renderFeature(f)}</li>
            ))}
          </ul>
          {model.applications && model.applications.length > 0 && (
            <>
              <h3 className="product-model__subhead">적용 분야</h3>
              <ul className="product-model__features">
                {model.applications.map((a, i) => (
                  <li key={i}>{renderFeature(a)}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

import type { ProductItem } from '@/data/products';

interface Props {
  product: ProductItem;
  index?: number;
  featured?: boolean;
}

export function ProductCard({ product, index, featured }: Props) {
  const classes = [
    'product-card',
    featured && 'featured',
    product.isOption && 'option-card',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classes}>
      {product.badge && <div className="product-badge">{product.badge}</div>}
      {index != null && (
        <div className="product-index">
          {String(index).padStart(2, '0')} / {product.isOption ? 'Option' : 'Model'}
        </div>
      )}
      <div className="product-info">
        <h3 className="product-name">{product.code}</h3>
        <p className="product-type">{product.type}</p>
        <p className="product-desc">{product.description}</p>
        <ul className="product-features">
          {product.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <a href="#contact" className="btn btn-product">
        {product.isOption ? '연동 문의' : '견적 문의'}
      </a>
    </article>
  );
}

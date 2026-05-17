'use client';
import Image from 'next/image';
import { useState } from 'react';

interface Props {
  code: string;
  caption?: string;
  width?: number;
  height?: number;
}

const EXTENSIONS = ['webp', 'png', 'jpeg', 'jpg'] as const;

export function ProductImage({ code, caption, width = 480, height = 320 }: Props) {
  const [extIndex, setExtIndex] = useState(0);
  const exhausted = extIndex >= EXTENSIONS.length;

  if (exhausted) {
    return (
      <figure className="product-image product-image--placeholder">
        <div
          className="product-image__placeholder"
          style={{ width: '100%', aspectRatio: `${width} / ${height}` }}
          role="img"
          aria-label={`${code} 제품 이미지 (준비 중)`}
        >
          <span className="product-image__placeholder-code">{code}</span>
          <span className="product-image__placeholder-note">PHOTO PENDING</span>
        </div>
        {caption && <figcaption className="product-image__caption">{caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className="product-image">
      <Image
        key={EXTENSIONS[extIndex]}
        src={`/products/${code}.${EXTENSIONS[extIndex]}`}
        alt={`${code} 제품 이미지`}
        width={width}
        height={height}
        onError={() => setExtIndex((i) => i + 1)}
        sizes="(max-width: 768px) 100vw, 480px"
        priority={false}
      />
      {caption && <figcaption className="product-image__caption">{caption}</figcaption>}
    </figure>
  );
}

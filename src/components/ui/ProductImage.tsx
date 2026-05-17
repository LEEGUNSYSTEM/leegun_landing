'use client';
import Image from 'next/image';
import { useState } from 'react';

interface Props {
  code: string;
  caption?: string;
  width?: number;
  height?: number;
}

export function ProductImage({ code, caption, width = 480, height = 320 }: Props) {
  const [errored, setErrored] = useState(false);

  if (errored) {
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
        src={`/products/${code}.png`}
        alt={`${code} 제품 이미지`}
        width={width}
        height={height}
        onError={() => setErrored(true)}
        sizes="(max-width: 768px) 100vw, 480px"
        priority={false}
      />
      {caption && <figcaption className="product-image__caption">{caption}</figcaption>}
    </figure>
  );
}

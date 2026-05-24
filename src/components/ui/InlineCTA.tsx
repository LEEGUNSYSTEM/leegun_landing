import Link from 'next/link';

interface Props {
  title?: string;
  description?: string;
  modelCode?: string;
  ctaLabel?: string;
}

export function InlineCTA({
  title = '이 모델로 견적 요청',
  description = '사양에 맞는 옵션 구성을 회신드립니다. 영업일 기준 3일 이내 답변드립니다.',
  modelCode,
  ctaLabel = '견적 및 A/S 문의',
}: Props) {
  const href = modelCode ? `/contact?model=${encodeURIComponent(modelCode)}` : '/contact';

  return (
    <aside className="inline-cta">
      <div className="inline-cta__text">
        <h3 className="inline-cta__title">{title}</h3>
        <p className="inline-cta__description">{description}</p>
      </div>
      <Link href={href} className="btn inline-cta__btn">
        {ctaLabel}
      </Link>
    </aside>
  );
}

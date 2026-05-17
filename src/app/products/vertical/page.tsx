import { ProductPageLayout } from '@/components/layout/ProductPageLayout';
import { getCategoryBySlug } from '@/data/products';
import { notFound } from 'next/navigation';

export const metadata = {
  title: '수직형 밴드실러 (HB-V 시리즈) | 이건시스템',
  description: '스탠드업 파우치 포장과 최대 5kg 중량 포장에 최적화된 수직형 밴드실러',
};

export default function VerticalPage() {
  const data = getCategoryBySlug('vertical');
  if (!data) notFound();
  return <ProductPageLayout data={data} />;
}

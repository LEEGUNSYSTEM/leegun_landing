import { ProductPageLayout } from '@/components/layout/ProductPageLayout';
import { getCategoryBySlug } from '@/data/products';
import { notFound } from 'next/navigation';

export const metadata = {
  title: '중포장형 밴드실러 (HB-3620A 등) | 이건시스템',
  description: '비료·곡물·화학제품·광물 등 대용량 중량물 포장 전용 밴드실러',
};

export default function HeavyPage() {
  const data = getCategoryBySlug('heavy');
  if (!data) notFound();
  return <ProductPageLayout data={data} />;
}

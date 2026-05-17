import { ProductPageLayout } from '@/components/layout/ProductPageLayout';
import { getCategoryBySlug } from '@/data/products';
import { notFound } from 'next/navigation';

export const metadata = {
  title: '컨베이어 및 부속 장비 | 이건시스템',
  description: '포장 라인 구성에 맞춰 선택 가능한 컨베이어와 부속 장비',
};

export default function EtcPage() {
  const data = getCategoryBySlug('etc');
  if (!data) notFound();
  return <ProductPageLayout data={data} />;
}

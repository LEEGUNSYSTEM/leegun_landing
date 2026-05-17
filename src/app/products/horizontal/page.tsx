import { ProductPageLayout } from '@/components/layout/ProductPageLayout';
import { getCategoryBySlug } from '@/data/products';
import { notFound } from 'next/navigation';

export const metadata = {
  title: '수평형 밴드실러 (HB 시리즈) | 이건시스템',
  description: '거셋백·레토르트·일반 필름백까지 — 수평형 밴드실러 라인업 (HB-104, HB-102, HB-104P 등)',
};

export default function HorizontalPage() {
  const data = getCategoryBySlug('horizontal');
  if (!data) notFound();
  return <ProductPageLayout data={data} />;
}

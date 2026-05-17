import { ProductPageLayout } from '@/components/layout/ProductPageLayout';
import { getCategoryBySlug } from '@/data/products';
import { notFound } from 'next/navigation';

export const metadata = {
  title: '진공 포장기 (M 시리즈) | 이건시스템',
  description: '복식 챔버 구조의 SUS304 진공 포장기 — M-22, M-33, M-430',
};

export default function VacuumPage() {
  const data = getCategoryBySlug('vacuum');
  if (!data) notFound();
  return <ProductPageLayout data={data} />;
}

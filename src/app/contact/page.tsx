import { Suspense } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { ContactPanel } from './ContactPanel';

export const metadata = {
  title: '견적 문의 | 이건시스템',
  description: '포장하려는 제품과 형태, 처리 수량을 알려주시면 가장 적합한 모델과 옵션 구성을 회신드립니다.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="견적 문의"
        description="포장하려는 제품과 형태, 처리 수량을 알려주시면 가장 적합한 모델과 옵션 구성을 회신드립니다. 영업일 기준 1일 이내 답변드립니다."
      />
      <Suspense fallback={null}>
        <ContactPanel />
      </Suspense>
    </>
  );
}

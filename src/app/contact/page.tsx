import { Suspense } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { ContactPanel } from './ContactPanel';

export const metadata = {
  title: '견적 및 A/S 문의 | 이건시스템',
  description: '포장하려는 제품과 형태, 처리 수량을 알려주시면 가장 적합한 모델과 옵션 구성을 회신드립니다. 부품 및 A/S 문의도 함께 받습니다.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="견적 및 A/S 문의"
        description="포장하려는 제품과 형태, 백 사이즈를 알려주시면 가장 적합한 모델과 옵션 구성을 회신드립니다. 부품 교체 및 A/S 문의도 함께 받습니다. 영업일 기준 3일 이내에 연락을 드릴 것입니다."
      />
      <Suspense fallback={null}>
        <ContactPanel />
      </Suspense>
    </>
  );
}

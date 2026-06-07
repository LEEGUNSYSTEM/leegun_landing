import { PageHero } from '@/components/sections/PageHero';
import { ClientLogos } from '@/components/sections/ClientLogos';

export const metadata = {
  title: '주요 실적 | 이건시스템',
  description:
    '식품·농축산·화학 등 다양한 산업의 선도 기업들이 이건시스템의 밴드씰러를 선택했습니다.',
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Projects"
        title="주요 거래처"
        description="식품·농축산·화학 등 전 산업군의 선도 기업들이 이건시스템의 밴드씰러와 함께하고 있습니다."
      />
      <ClientLogos />
    </>
  );
}

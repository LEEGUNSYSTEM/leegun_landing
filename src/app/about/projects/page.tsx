import { PageHero } from '@/components/sections/PageHero';
import { InlineCTA } from '@/components/ui/InlineCTA';
import { PROJECTS_PLACEHOLDER } from '@/data/about';

export const metadata = {
  title: '주요 실적 | 이건시스템',
  description: '이건시스템의 주요 납품 사례를 정리한 페이지입니다.',
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Projects"
        title="주요 실적"
        description="식품·화학·농축산·의약 등 다양한 산업 현장에 납품된 밴드씰러 사례를 정리하고 있습니다."
      />
      <section className="container projects-placeholder">
        <div className="projects-placeholder__card">
          <p>{PROJECTS_PLACEHOLDER.message}</p>
        </div>
      </section>
      <section className="container">
        <InlineCTA
          title="납품 사례 자료가 필요하신가요?"
          description="요청 시 산업별 레퍼런스 자료를 제공해 드립니다."
        />
      </section>
    </>
  );
}

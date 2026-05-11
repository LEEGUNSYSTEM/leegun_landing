import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: '개인정보 처리방침 | 이건시스템',
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main style={{ padding: '120px 24px 80px', maxWidth: 880, margin: '0 auto', lineHeight: 1.8 }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 24 }}>
          개인정보 처리방침
        </h1>

        <p style={{ color: '#5a6a7e', marginBottom: 24 }}>
          이건시스템(Leegun System Co., Ltd., 이하 &quot;회사&quot;)은 정보주체의 자유와 권리 보호를
          위해 「개인정보 보호법」 및 관계 법령이 정한 바를 준수하여, 적법하게 개인정보를 처리하고
          안전하게 관리하고 있습니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          1. 수집하는 개인정보 항목
        </h2>
        <p>견적 문의 폼을 통해 다음과 같은 항목을 수집합니다.</p>
        <ul style={{ paddingLeft: 20, marginTop: 8 }}>
          <li>필수: 회사명, 담당자명, 이메일, 문의 내용</li>
          <li>선택: 연락처, 관심 제품</li>
          <li>자동 수집: 접속 IP의 해시값, User-Agent (스팸 방지 목적)</li>
        </ul>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          2. 개인정보의 수집 및 이용 목적
        </h2>
        <ul style={{ paddingLeft: 20 }}>
          <li>견적 문의에 대한 상담 회신 및 후속 영업 활동</li>
          <li>서비스 이용 기록 보관 및 통계 분석</li>
        </ul>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          3. 개인정보의 보유 및 이용 기간
        </h2>
        <p>
          수집된 개인정보는 수집 목적이 달성된 후 즉시 파기되며, 관계 법령에 따라 보존이 필요한
          경우에는 해당 법령에서 정한 기간 동안 보관됩니다. 기본 보유 기간은 <strong>3년</strong>입니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          4. 개인정보의 제3자 제공
        </h2>
        <p>
          회사는 정보주체의 개인정보를 본 방침에서 명시한 범위 내에서만 처리하며, 정보주체의 사전 동의
          없이는 본래의 범위를 초과하여 처리하거나 제3자에게 제공하지 않습니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          5. 정보주체의 권리
        </h2>
        <p>
          정보주체는 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 요청은
          대표 전화 (032) 584-9904 또는 본 홈페이지의 문의 폼을 통해 접수해 주시기 바랍니다.
        </p>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginTop: 32, marginBottom: 12 }}>
          6. 동의 거부 권리 및 불이익
        </h2>
        <p>
          정보주체는 개인정보 수집·이용 동의를 거부할 권리가 있습니다. 단, 동의를 거부할 경우 견적
          문의 접수 및 회신이 제공되지 않을 수 있습니다.
        </p>

        <p style={{ marginTop: 40, color: '#8a9bb0', fontSize: '0.9rem' }}>
          본 방침은 2026년 5월 12일부터 적용됩니다.
        </p>
      </main>
      <Footer />
    </>
  );
}

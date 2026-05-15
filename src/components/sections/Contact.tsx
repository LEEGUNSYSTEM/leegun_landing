import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/ui/ContactForm';

export function Contact() {
  return (
    <section id="contact" className="contact-section section">
      <div className="container">
        <SectionHeader
          tag="05 / Contact"
          title={<>현장 사양과 함께<br />문의 주세요.</>}
          description="포장하려는 제품과 형태, 처리 수량을 알려주시면 가장 적합한 모델과 옵션 구성을 회신드립니다. 영업일 기준 1일 이내 답변."
        />
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-info">
            <div className="info-card">
              <h3>이건시스템</h3>
              <p className="info-subtitle">Leegun System Co., Ltd.</p>
              <ul className="info-list">
                <li>
                  <div>
                    <strong>Tel.</strong>
                    <a href="tel:0325849904">(032) 584-9904</a>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Web.</strong>
                    <a href="http://www.leegun.com" target="_blank" rel="noopener">
                      www.leegun.com
                    </a>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Hours.</strong>
                    <span>평일 09:00 – 18:00</span>
                  </div>
                </li>
              </ul>
              <div className="info-cta">
                <a href="tel:0325849904" className="btn btn-phone btn-arrow">
                  전화 상담
                </a>
              </div>
            </div>
            <div className="info-card catalog-card">
              <h4>제품 카탈로그</h4>
              <p>전 모델 사양·옵션·치수 도면이 정리된 공식 카탈로그를 요청하실 수 있습니다.</p>
              <a href="#contact-form" className="btn btn-light-outline btn-sm btn-arrow">
                카탈로그 요청
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

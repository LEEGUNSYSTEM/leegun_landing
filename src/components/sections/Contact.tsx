import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/ui/ContactForm';

export function Contact() {
  return (
    <section id="contact" className="contact-section section section-alt">
      <div className="container">
        <SectionHeader
          tag="Contact Us"
          title="지금 바로 문의하세요"
          description={
            <>
              맞춤형 상담과 무료 견적을 제공해 드립니다.
              <br />
              아래 양식을 작성하시면 빠르게 연락드리겠습니다.
            </>
          }
        />
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-info">
            <div className="info-card">
              <h3>이건시스템</h3>
              <p className="info-subtitle">Leegun System Co., Ltd.</p>
              <ul className="info-list">
                <li>
                  <i className="fas fa-phone" />
                  <div>
                    <strong>대표 전화</strong>
                    <a href="tel:0325849904">(032) 584-9904</a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-globe" />
                  <div>
                    <strong>공식 홈페이지</strong>
                    <a href="http://www.leegun.com" target="_blank" rel="noopener">
                      www.leegun.com
                    </a>
                  </div>
                </li>
                <li>
                  <i className="fas fa-clock" />
                  <div>
                    <strong>운영 시간</strong>
                    <span>평일 09:00 – 18:00</span>
                  </div>
                </li>
              </ul>
              <div className="info-cta">
                <a href="tel:0325849904" className="btn btn-phone">
                  <i className="fas fa-phone-alt" /> 전화 상담
                </a>
              </div>
            </div>
            <div className="info-card catalog-card">
              <i className="fas fa-file-pdf catalog-icon" />
              <h4>제품 카탈로그</h4>
              <p>상세 스펙 및 모든 모델 정보가 담긴 공식 카탈로그를 요청하세요.</p>
              <a href="#contact-form" className="btn btn-outline btn-sm">
                카탈로그 요청
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

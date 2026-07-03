import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/ui/ContactForm';
import { CONTACT_INFO } from '@/data/contact';

export function Contact() {
  const telHref = `tel:${CONTACT_INFO.tel.replace(/-/g, '')}`;

  return (
    <section id="contact" className="contact-section section">
      <div className="container">
        <SectionHeader
          tag="04 / Contact"
          title={<>현장 사양과 함께<br />문의 주세요.</>}
          description="포장하려는 제품과 형태, 백 사이즈를 알려주시면 가장 적합한 모델과 옵션 구성을 회신드립니다.
          영업일 기준 3일 이내에 연락을 드리겠습니다."
        />
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-info">
            <div className="info-card">
              <h3>{CONTACT_INFO.company}</h3>
              <p className="info-subtitle">{CONTACT_INFO.companyEn}</p>
              <ul className="info-list">
                <li>
                  <div>
                    <strong>Tel.</strong>
                    <a href={telHref}>{CONTACT_INFO.telDisplay}</a>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Web.</strong>
                    <a href={CONTACT_INFO.web} target="_blank" rel="noopener">
                      {CONTACT_INFO.web.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                </li>
                <li>
                  <div>
                    <strong>Hours.</strong>
                    <span>
                      {CONTACT_INFO.hours}
                      <em className="info-meta">{CONTACT_INFO.closedNote}</em>
                    </span>
                  </div>
                </li>
              </ul>
              <div className="info-cta">
                <a href={telHref} className="btn btn-phone btn-arrow">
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

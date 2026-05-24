'use client';
import { useSearchParams } from 'next/navigation';
import { ContactForm } from '@/components/ui/ContactForm';
import { CONTACT_INFO } from '@/data/contact';

export function ContactPanel() {
  const params = useSearchParams();
  const model = params?.get('model') ?? undefined;

  return (
    <section className="container contact-section contact-section--page">
      <div className="contact-layout">
        <ContactForm defaultModel={model} />
        <aside className="contact-info">
          <div className="info-card">
            <h3>{CONTACT_INFO.company}</h3>
            <p className="info-subtitle">{CONTACT_INFO.companyEn}</p>
            <ul className="info-list">
              <li>
                <div>
                  <strong>Tel.</strong>
                  <a href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`}>
                    {CONTACT_INFO.telDisplay}
                  </a>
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
              <a href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`} className="btn btn-phone btn-arrow">
                전화 상담
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

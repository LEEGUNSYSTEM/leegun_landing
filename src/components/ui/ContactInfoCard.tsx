import { CONTACT_INFO, TEL_HREF } from '@/data/contact';

/** 연락처 안내 카드 — 홈 Contact 섹션과 /contact 페이지에서 공용 */
export function ContactInfoCard() {
  return (
    <div className="info-card">
      <h3>{CONTACT_INFO.company}</h3>
      <p className="info-subtitle">{CONTACT_INFO.companyEn}</p>
      <ul className="info-list">
        <li>
          <div>
            <strong>Tel.</strong>
            <a href={TEL_HREF}>{CONTACT_INFO.telDisplay}</a>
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
        <a href={TEL_HREF} className="btn btn-phone btn-arrow">
          전화 상담
        </a>
      </div>
    </div>
  );
}

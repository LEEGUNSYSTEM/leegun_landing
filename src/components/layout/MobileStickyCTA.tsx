import Link from 'next/link';
import { CONTACT_INFO } from '@/data/contact';

export function MobileStickyCTA() {
  return (
    <div className="mobile-sticky-cta" aria-label="모바일 빠른 연락">
      <a href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`} className="mobile-sticky-cta__phone">
        <span aria-hidden="true">📞</span>
        <span>전화 상담</span>
      </a>
      <Link href="/contact" className="mobile-sticky-cta__quote">
        견적 및 A/S 문의
      </Link>
    </div>
  );
}

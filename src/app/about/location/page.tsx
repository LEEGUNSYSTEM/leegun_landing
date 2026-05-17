import { PageHero } from '@/components/sections/PageHero';
import { CONTACT_INFO } from '@/data/contact';
import { LOCATION } from '@/data/about';

export const metadata = {
  title: '오시는 길 | 이건시스템',
  description: '이건시스템 본사 위치, 연락처, 교통편 안내',
};

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="About · Location"
        title="오시는 길"
        description="문의·방문 전 연락 주시면 더 빠르게 응대해 드립니다."
      />

      <section className="container location-section">
        <div className="location-grid">
          <div className="location-info">
            <h2 className="location-info__heading">{CONTACT_INFO.company}</h2>
            <p className="location-info__sub">{CONTACT_INFO.companyEn}</p>
            <dl className="location-info__list">
              <dt>주소</dt>
              <dd>{LOCATION.address || '주소는 후속 업데이트 예정'}</dd>
              <dt>전화</dt>
              <dd><a href={`tel:${CONTACT_INFO.tel.replace(/-/g, '')}`}>{CONTACT_INFO.telDisplay}</a></dd>
              <dt>운영 시간</dt>
              <dd>{CONTACT_INFO.hours}</dd>
              {LOCATION.transit && (
                <>
                  <dt>교통편</dt>
                  <dd>{LOCATION.transit}</dd>
                </>
              )}
              {LOCATION.parking && (
                <>
                  <dt>주차</dt>
                  <dd>{LOCATION.parking}</dd>
                </>
              )}
            </dl>
          </div>
          <div className="location-map">
            {LOCATION.mapEmbedSrc ? (
              <iframe
                src={LOCATION.mapEmbedSrc}
                title="이건시스템 위치 지도"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
              />
            ) : (
              <div className="location-map__placeholder">지도 임베드는 후속 업데이트 예정입니다.</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

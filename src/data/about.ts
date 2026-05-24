export const COMPANY_PILLARS = [
  {
    title: '직접 제조',
    desc: '설계부터 조립, 시운전까지 자사 공장에서 처리합니다. 부품 호환성과 사후 부속 공급이 안정적입니다.',
  },
  {
    title: '맞춤 설계',
    desc: '컨베이어 높이·각도, 실링 방식, 인쇄·탈기 옵션까지 — 현장 라인 조건에 맞춰 사양을 조정합니다.',
  },
  {
    title: '품질 보증',
    desc: 'SUS304 스테인리스 본체와 히터 유닛 내구성으로 장기 운용 시 부품 교체와 다운타임을 줄입니다.',
  },
  {
    title: '사후 지원',
    desc: '납품 이후에도 A/S, 기술 상담을 직접 대응합니다. 일회성 거래가 아닙니다.',
  },
] as const;

export const TRUST_STATS = [
  { value: '99%', suffix: '%', numeric: 99, label: 'Sealing coverage' },
  { value: '20kg', suffix: 'kg', numeric: 20, label: 'Max payload' },
  { value: 'SUS304', label: 'Material grade' },
  { value: 'Heater', label: 'Durability assured' },
] as const;

export const LOCATION = {
  address: '인천광역시 동구 방축로37번길 45',
  addressEn: '',
  transit: '',
  parking: '',
  mapEmbedSrc: `https://maps.google.com/maps?q=${encodeURIComponent('인천광역시 동구 방축로37번길 45')}&hl=ko&z=17&output=embed`,
};

export const PROJECTS_PLACEHOLDER = {
  message: '주요 실적은 곧 업데이트될 예정입니다. 자세한 납품 사례가 필요하시면 문의 주세요.',
};

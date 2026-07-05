export const CONTACT_INFO = {
  company: '이건시스템',
  companyEn: 'Leegun System Co., Ltd.',
  tel: '032-584-9904',
  telDisplay: '(032) 584-9904',
  web: 'http://www.leegun.co.kr',
  hours: '평일 08:00 – 17:00 (GMT +9)',
  closedNote: '토·일·공휴일 휴무',
} as const;

/** 전화 링크 href — 표시용 tel 에서 파생 (여러 컴포넌트 공용) */
export const TEL_HREF = `tel:${CONTACT_INFO.tel.replace(/-/g, '')}`;

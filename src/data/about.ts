export const COMPANY_PILLARS = [
  {
    title: "직접 제조",
    desc: "설계부터 조립, 시운전까지 자사 공장에서 처리합니다. 부품 호환성과 사후 부속 공급이 안정적입니다.",
  },
  {
    title: "맞춤 설계",
    desc: "컨베이어 높이·각도, 실링 방식, 인쇄·탈기 옵션까지 — 현장 라인 조건에 맞춰 사양을 조정합니다.",
  },
  {
    title: "품질 보증",
    desc: "SUS304 스테인리스 본체와 히터 유닛 내구성으로 장기 운용 시 부품 교체와 다운타임을 줄입니다.",
  },
  {
    title: "사후 지원",
    desc: "납품 이후에도 A/S, 기술 상담을 직접 대응합니다. 일회성 거래가 아닙니다.",
  },
] as const;

export const TRUST_STATS = [
  { value: "99%", suffix: "%", numeric: 99, label: "Sealing coverage" },
  { value: "20kg", suffix: "kg", numeric: 20, label: "Max payload" },
  { value: "SUS304", label: "Material grade" },
  { value: "Heater", label: "Durability assured" },
] as const;

export const LOCATION = {
  address: "인천광역시 제물포구 방축로37번길 45",
  addressEn: "",
  transit: "",
  parking: "",
  mapEmbedSrc: `https://maps.google.com/maps?q=${encodeURIComponent("인천광역시 제물포구 방축로37번길 45")}&hl=ko&z=17&output=embed`,
};

export const PROJECTS_PLACEHOLDER = {
  message:
    "주요 실적은 곧 업데이트될 예정입니다. 자세한 납품 사례가 필요하시면 문의 주세요.",
};

/* === Major accounts (주요 거래처) — logo wall grouped by industry ===
   파일은 public/clientLogo/ 아래. file 값은 실제 파일명과 1:1 일치해야 함. */
export const CLIENT_STATS = [
  { value: "100+", label: "주요 거래처" },
  { value: "전 산업", label: "식품 · 농축산 · 화학" },
  { value: "전국", label: "납품 네트워크" },
] as const;

export const CLIENT_GROUPS = [
  {
    label: "식품 · 종합",
    items: [
      { name: "농심", file: "농심 로고.png" },
      { name: "오뚜기", file: "오뚜기 로고.png" },
      { name: "대상", file: "대상 로고.png" },
      { name: "동원", file: "동원 로고.png" },
      { name: "롯데", file: "롯데 로고.png" },
      { name: "삼양식품", file: "삼양식품 로고.png" },
      { name: "사조", file: "사조 로고.png" },
      { name: "동서식품", file: "동서식품 로고.png" },
      { name: "아워홈", file: "아워홈 로고.png" },
      { name: "면사랑", file: "면사랑 로고.png" },
      { name: "칠갑농산", file: "칠갑농산 로고.png" },
      { name: "한미식품", file: "한미식품 로고.png" },
    ],
  },
  {
    label: "농 · 축 · 수산",
    items: [
      { name: "하림", file: "하림 로고.png" },
      { name: "마니커", file: "마니커 로고.png" },
      { name: "목우촌", file: "목우촌 로고.png" },
      { name: "참프레", file: "참프레 로고.png" },
      { name: "선진", file: "선진 로고.png" },
      { name: "사세", file: "사세 로고.png" },
      { name: "동우팜투테이블", file: "동우팜투테이블 로고.png" },
      { name: "이지바이오", file: "이지바이오 로고.png" },
      { name: "대한사료", file: "대한사료 로고.png" },
      { name: "농협", file: "농협 로고.png" },
      { name: "수협", file: "수협 로고.png" },
    ],
  },
  {
    label: "유제품 · 음료",
    items: [
      { name: "남양유업", file: "남양 로고.png" },
      { name: "매일유업", file: "메일유업 로고.png" },
    ],
  },
  {
    label: "제과 · 제빵 · 외식",
    items: [
      { name: "파리크라상", file: "파리크라상 로고.png" },
      { name: "삼립", file: "삼립 로고.png" },
      { name: "이성당", file: "이성당 로고.png" },
      { name: "교촌", file: "교촌 로고.png" },
      { name: "깐부", file: "깐부 로고.png" },
    ],
  },
  {
    label: "화학 · 바이오 · 기타",
    items: [
      { name: "KG케미칼", file: "KG케미칼 로고.png" },
      { name: "남해화학", file: "남해화학 로고.png" },
      { name: "대한뉴팜", file: "대한뉴팜 로고.png" },
      { name: "이수페타시스", file: "이수페타시스 로고.png" },
      { name: "엠코", file: "엠코 로고.png" },
      { name: "MSC", file: "msc 로고.png" },
    ],
  },
] as const;

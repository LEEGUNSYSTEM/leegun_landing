export type ProductCategory =
  | "horizontal"
  | "vertical"
  | "heavy"
  | "vacuum"
  | "etc";

export interface ProductOption {
  code: string;
  label: string;
  description: string;
}

export interface SpecTable {
  columns: { key: string; label: string }[];
  rows: { model: string; values: Record<string, string> }[];
  footnote?: string;
}

export interface ProductModel {
  code: string;
  name: string;
  category: ProductCategory;
  representativeImageCode: string;
  imageCaption?: string;
  features: string[];
  applications?: string[];
  /** 문의 폼 드롭다운 표기·저장 값 (기본: code) */
  dropdownLabel?: string;
  /** 문의 폼 드롭다운 보조 설명 */
  dropdownCaption?: string;
}

export interface CategoryContent {
  category: ProductCategory;
  slug: string;
  navLabel: string;
  /** 문의 폼 드롭다운 그룹명 */
  groupLabel: string;
  groupLabelEn: string;
  pageTitle: string;
  eyebrow: string;
  intro: string;
  models: ProductModel[];
  options: ProductOption[];
  specs?: SpecTable;
  /** SPECIFICATIONS 하단에 노출할 협력 브랜드 로고 */
  specsBrand?: { src: string; alt: string; note?: string };
}

// 카테고리별 콘텐츠 ---------------------------------------------------------

const horizontal: CategoryContent = {
  category: "horizontal",
  slug: "horizontal",
  navLabel: "밴드실러 (수평형)",
  groupLabel: "수평형",
  groupLabelEn: "Horizontal",
  pageTitle: "수평형 밴드실러 — HB 시리즈",
  eyebrow: "Horizontal Band Sealer",
  intro:
    "거셋백·레토르트 파우치·일반 필름백까지. 다양한 열가소성 필름을 안정적으로 실링하는 표준 수평형 밴드실러 라인업입니다.",
  models: [
    {
      code: "HB-104",
      name: "수평형 표준 모델",
      category: "horizontal",
      representativeImageCode: "HB-104P",
      imageCaption: "HB-104P 적용 이미지",
      features: [
        "다양한 필름에 안정적인 실링",
        "높이·각도·컨베이어 조절 가능",
        "거셋백·레토르트 파우치 대응",
        "압착 롤러로 안정적인 접착 성능 제공",
        "내구성을 높인 히터 적용",
        "[자동계량기(AW, SY) 연동 가능](https://leepack.com/kor/bbs/content.php?co_id=charget)",
      ],
    },
    {
      code: "HB-102",
      name: "탈기모터 장착 모델",
      category: "horizontal",
      dropdownCaption: "탈기모터",
      representativeImageCode: "HB-102-SUS",
      imageCaption: "HB-102 SUS 사양 적용 이미지",
      features: [
        "다양한 필름에 안정적인 실링",
        "높이·각도·컨베이어 조절 가능",
        "거셋백·레토르트 파우치 대응",
        "압착 롤러로 안정적인 접착 성능 제공",
        "내구성을 높인 히터 적용",
        "**봉투 내부 공기 제거 기능으로 파손 방지**",
        "[자동계량기(AW, SY) 연동 가능](https://leepack.com/kor/bbs/content.php?co_id=charget)",
      ],
    },
  ],
  options: [
    {
      code: "P",
      label: "날인기",
      description: "Lot No. 인쇄 기능 내장 (선택: 고체잉크 타입 or 압인식)",
    },
    { code: "D", label: "더블실바", description: "접착력 강화 (히터 4 EA)" },
    {
      code: "SUS",
      label: "SUS304 FRAME",
      description: "기계 부식방지, 기기의 수명 증가",
    },
    {
      code: "R",
      label: "압착롤러",
      description: "민무늬 / 방사형 / 일자형 중 선택",
    },
    {
      code: "←",
      label: "역방향",
      description: "투입부: 좌 → 우 (역방향), 우 → 좌 (정방향)",
    },
  ],
  specs: {
    columns: [
      { key: "model", label: "기종명 (Model)" },
      { key: "speed", label: "접착속도 (Seal speed)" },
      { key: "heater", label: "접착히타 (Seal Heater)" },
      { key: "power", label: "소요전력 (Power)" },
      { key: "conveyor", label: "컨베이어벨트 (Conveyor Belt)" },
      { key: "printer", label: "날인기 (Printer)" },
      { key: "printerHeater", label: "날인기히타 (Printer Heater)" },
      { key: "dimension", label: "외형치수 (Dimension)" },
    ],
    rows: [
      {
        model: "HB-104",
        values: {
          speed: "0~11m/min",
          heater: "400W X 2ea",
          power: "1kW",
          conveyor: "W200 X L1200",
          printer: "X",
          printerHeater: "X",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-104P",
        values: {
          speed: "0~11m/min",
          heater: "400W X 2ea",
          power: "1.2kW",
          conveyor: "W200 X L1200",
          printer: "O",
          printerHeater: "80W X 2ea",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-102",
        values: {
          speed: "0~11m/min",
          heater: "400W X 2ea",
          power: "1.7kW",
          conveyor: "W200 X L1200",
          printer: "X",
          printerHeater: "X",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-102P",
        values: {
          speed: "0~11m/min",
          heater: "400W X 2ea",
          power: "1.9kW",
          conveyor: "W200 X L1200",
          printer: "O",
          printerHeater: "80W X 2ea",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-104D",
        values: {
          speed: "0~11m/min",
          heater: "400W X 4ea",
          power: "1.9kW",
          conveyor: "W200 X L1200",
          printer: "X",
          printerHeater: "X",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-104DP",
        values: {
          speed: "0~11m/min",
          heater: "400W X 4ea",
          power: "2.1kW",
          conveyor: "W200 X L1200",
          printer: "O",
          printerHeater: "80W X 2ea",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-102D",
        values: {
          speed: "0~11m/min",
          heater: "400W X 4ea",
          power: "2.6kW",
          conveyor: "W200 X L1200",
          printer: "X",
          printerHeater: "X",
          dimension: "W547 X L1200 X H1140",
        },
      },
      {
        model: "HB-102DP",
        values: {
          speed: "0~11m/min",
          heater: "400W X 4ea",
          power: "2.8kW",
          conveyor: "W200 X L1200",
          printer: "O",
          printerHeater: "80W X 2ea",
          dimension: "W547 X L1200 X H1140",
        },
      },
    ],
    footnote:
      "접착선 넓이(Seal Width): 표준 10mm (선택: 3, 6, 15mm) / 온도조절(Heat control): 0~300°C / 냉각방식(Cooling): 강제공냉식",
  },
};

const vertical: CategoryContent = {
  category: "vertical",
  slug: "vertical",
  navLabel: "밴드실러 (수직형)",
  groupLabel: "수직형",
  groupLabelEn: "Vertical",
  pageTitle: "수직형 밴드실러 — HB-V 시리즈",
  eyebrow: "Vertical Band Sealer",
  intro:
    "액체·분체처럼 쏟아지기 쉬운 내용물 포장에 최적화된 수직형 밴드실러. 스탠드업 파우치 포장과 최대 5kg 중량 포장에 효과적입니다.",
  models: [
    {
      code: "HB-104V",
      name: "수직형 표준 모델",
      category: "vertical",
      representativeImageCode: "HB-104VP",
      imageCaption: "HB-104VP(STAND-260) 적용 이미지",
      features: [
        "액체·분체처럼 쏟아지기 쉬운 내용물 포장에 적합",
        "스탠드 파우치 포장에 효과적",
        "본체와 컨베이어를 각각 독립적으로 높이 조절 가능",
        "최대 5kg의 중량, 70~530mm 높이의 다양한 백 사이즈 포장 가능",
      ],
    },
  ],
  options: [
    {
      code: "P",
      label: "날인기",
      description: "Lot No. 인쇄 기능 내장 (선택: 고체잉크 타입 or 압인식)",
    },
    { code: "D", label: "더블실바", description: "접착력 강화 (히터 4 EA)" },
    {
      code: "STAND-260",
      label: "스탠드 높이 연장",
      description: "260mm 연장(백 사이즈: 70~790mm)",
    },
    {
      code: "STAND-520",
      label: "스탠드 높이 연장",
      description: "520mm 연장(백 사이즈: 70~1050mm)",
    },
    {
      code: "SUS",
      label: "SUS304 FRAME",
      description: "기계 부식방지, 기기의 수명 증가",
    },
    {
      code: "R",
      label: "압착롤러",
      description: "민무늬 / 방사형 / 일자형 중 선택",
    },
    {
      code: "←",
      label: "역방향",
      description: "투입부: 좌 → 우 (역방향), 우 → 좌 (정방향)",
    },
  ],
  specs: {
    columns: [
      { key: "model", label: "기종명" },
      { key: "speed", label: "접착속도" },
      { key: "heater", label: "접착히타" },
      { key: "power", label: "소요전력" },
      { key: "cooling", label: "냉각방식" },
      { key: "conveyor", label: "컨베이어벨트" },
      { key: "printer", label: "날인기" },
      { key: "printerHeater", label: "날인기히타" },
      { key: "dimension", label: "외형치수" },
    ],
    rows: [
      {
        model: "HB-104V",
        values: {
          speed: "0~10m/min",
          heater: "400W X 2ea",
          power: "1.2kW",
          cooling: "강제공냉식",
          conveyor: "W200 X L1630",
          printer: "X",
          printerHeater: "X",
          dimension: "W630 X L1630 X H1300",
        },
      },
      {
        model: "HB-104VP",
        values: {
          speed: "0~10m/min",
          heater: "400W X 2ea",
          power: "1.4kW",
          cooling: "강제공냉식",
          conveyor: "W200 X L1630",
          printer: "O",
          printerHeater: "80W X 2ea",
          dimension: "W630 X L1630 X H1300",
        },
      },
      {
        model: "HB-104DV",
        values: {
          speed: "0~10m/min",
          heater: "400W X 4ea",
          power: "2.0kW",
          cooling: "강제공냉식",
          conveyor: "W200 X L1630",
          printer: "X",
          printerHeater: "X",
          dimension: "W630 X L1630 X H1300",
        },
      },
      {
        model: "HB-104DVP",
        values: {
          speed: "0~10m/min",
          heater: "400W X 4ea",
          power: "2.2kW",
          cooling: "강제공냉식",
          conveyor: "W200 X L1630",
          printer: "O",
          printerHeater: "80W X 2ea",
          dimension: "W630 X L1630 X H1300",
        },
      },
    ],
    footnote:
      "접착선 넓이: 표준 10mm (선택: 3, 6, 15mm) / 온도조절: 0~300°C / 냉각방식: 강제공냉식",
  },
};

const heavy: CategoryContent = {
  category: "heavy",
  slug: "heavy",
  navLabel: "밴드실러 (중포장형)",
  groupLabel: "중량물용",
  groupLabelEn: "Heavy Duty",
  pageTitle: "중포장형 밴드실러 — HB 시리즈",
  eyebrow: "Heavy-Duty Band Sealer",
  intro:
    "10kg~대용량 중량물 포장에 특화. SUS304 적용으로 가혹한 작업 환경에서도 안정적이며 비료·곡물·화학제품·광물 포장에 적합합니다.",
  models: [
    {
      code: "HB-104-20K",
      name: "HB-3620A 경제형 모델",
      category: "heavy",
      representativeImageCode: "HB-104-20K",
      imageCaption: "HB-104-20K 적용 이미지",
      features: [
        "HB-3620A의 경제형 모델",
        "컨베이어 독립 구동 방식",
        "별도 장치 추가 시 속도 조절 가능",
        "10kg~20kg 제품 포장에 적합",
        "컨베이어 길이 : 3.05m(표준), 5m(선택)",
      ],
    },
    {
      code: "HB-3620A",
      name: "중포장 표준 모델",
      category: "heavy",
      representativeImageCode: "HB-3620A",
      imageCaption: "HB-3620A 적용 이미지",
      features: [
        "실바 간격과 압력 조절이 가능해 높은 접착 강도 구현",
        "방진형 컨트롤 박스 적용",
        "주요 부품 SUS304 적용으로 가혹한 작업 환경에서도 안정적",
        "실링밴드와 히터 교체가 용이해 유지보수 편리",
        "PID 방식 온도 제어로 정확한 접착 온도 유지",
        "히터 단선 경보장치와 계수기 기본 적용",
      ],
      applications: ["비료", "화학제품", "광물제품", "곡물류(쌀, 콩 등)"],
    },
  ],
  options: [
    {
      code: "P",
      label: "날인기",
      description: "Lot No. 인쇄 기능 내장 (선택: 고체잉크 타입 or 압인식)",
    },
    { code: "CONV-3.05M", label: "컨베이어 길이", description: "3.05M (표준)" },
    { code: "CONV-5M", label: "컨베이어 길이", description: "5M (선택)" },
    {
      code: "SUS",
      label: "SUS304 FRAME",
      description: "기계 부식방지, 기기의 수명 증가 (HB-3620 시리즈 제외)",
    },
    {
      code: "R",
      label: "압착롤러",
      description: "민무늬 / 방사형 / 일자형 중 선택",
    },
    {
      code: "←",
      label: "역방향",
      description: "투입부: 좌 → 우 (역방향), 우 → 좌 (정방향)",
    },
  ],
  specs: {
    columns: [
      { key: "model", label: "기종명" },
      { key: "speed", label: "접착속도" },
      { key: "heater", label: "접착히타" },
      { key: "power", label: "소요전력" },
      { key: "cooling", label: "냉각방식" },
      { key: "conveyor", label: "컨베이어벨트" },
      { key: "dimension", label: "외형치수" },
    ],
    rows: [
      {
        model: "HB-104-20K",
        values: {
          speed: "0~10m/min",
          heater: "400W X 4ea",
          power: "2kW",
          cooling: "강제공냉식",
          conveyor: "W200 X L3500",
          dimension: "W630 X L3500 X H1560",
        },
      },
      {
        model: "HB-3620A",
        values: {
          speed: "0~18m/min",
          heater: "400W X 8ea",
          power: "4kW",
          cooling: "수냉식",
          conveyor: "—",
          dimension: "W920 X L1990 X H1850",
        },
      },
    ],
    footnote:
      "접착선 넓이(Seal Width): 표준10mm(선택: 3, 6, 15mm) / 온도조절(Heat control):0~300°C / 냉각방식(Cooling) : 강제공냉식 / 3620A : 수냉식(소요전력 350W 추가)",
  },
};

const vacuum: CategoryContent = {
  category: "vacuum",
  slug: "vacuum",
  navLabel: "진공 포장",
  groupLabel: "진공포장",
  groupLabelEn: "Vacuum",
  pageTitle: "진공 포장기 — M 시리즈",
  eyebrow: "Vacuum Packaging",
  intro:
    "M-22, M-23 모델은 복식 챔버 구조로 설계되어 높은 작업 효율을 제공하며, SUS304 적용으로 내구성과 위생성을 더욱 강화했습니다.\n\nM-430 모델은 자동 벨트식 진공포장기로, M-22, M-23 모델보다 한층 편안한 작업환경을 제공하고 액체 및 유동성 제품 포장에도 효과적으로 사용할 수 있습니다.",
  models: [
    {
      code: "M-22",
      name: "플랫형 투입부 챔버",
      category: "vacuum",
      representativeImageCode: "M-22",
      features: [
        "**플랫형 투입부** 구조로 다양한 제품에 안정적 대응",
        "복식 챔버 구조로 높은 작업 효율",
        "SUS304 적용으로 내구성·위생성 강화",
        "방수형 Flat Key 패널로 세척 용이",
        "자동 제어 방식으로 누구나 쉽게 사용 가능",
      ],
    },
    {
      code: "M-33",
      name: "라운드형 투입부 챔버",
      category: "vacuum",
      representativeImageCode: "M-22",
      imageCaption: "M-22 적용 이미지 (M-33 동일 챔버 구조)",
      features: [
        "**라운드형 투입부** 구조로 큰 부피·유동성 제품·액체류 포장에 적합",
        "복식 챔버 구조로 높은 작업 효율",
        "SUS304 적용으로 내구성·위생성 강화",
        "방수형 Flat Key 패널로 세척 용이",
        "자동 제어 방식으로 누구나 쉽게 사용 가능",
      ],
    },
    {
      code: "M-430",
      name: "벨트식 진공포장기",
      category: "vacuum",
      dropdownCaption: "벨트식",
      representativeImageCode: "M-430",
      features: [
        "상부 진공챔버·프레임·스탠드 등 주요 부위 SUS304 제작",
        "가혹한 작업 환경에서도 안정적인 내구성",
        "벨트 컨베이어 각도 0~26° 조절 가능",
        "액체·유동성 제품 포장에 효과적",
      ],
    },
  ],
  options: [
    { code: "PUMP-100", label: "펌프 용량 100", description: "기본 사양" },
    {
      code: "PUMP-200",
      label: "펌프 용량 200",
      description: "작업 속도 향상형",
    },
  ],
  specs: {
    columns: [
      { key: "model", label: "기종명" },
      { key: "cycle", label: "능력 (Cycle/min)" },
      { key: "chamber", label: "챔버규격 (W X L X D mm)" },
      { key: "sealImprint", label: "접착선 (W X L mm)" },
      { key: "sealDistance", label: "접착선 간격 (mm)" },
      { key: "power", label: "소요전력" },
      { key: "pump", label: "진공펌프" },
      { key: "dimension", label: "외형치수" },
    ],
    rows: [
      {
        model: "M-22",
        values: {
          cycle: "2~3",
          chamber: "750 X 680 X 110",
          sealImprint: "2 X (10 x 650)",
          sealDistance: "560",
          power: "3PH, 220/380V, 4.5kW",
          pump: "100~200m³/h",
          dimension: "W820 X L1740 X H1030",
        },
      },
      {
        model: "M-33",
        values: {
          cycle: "2~3",
          chamber: "750 X 680 X 180",
          sealImprint: "2 X (10 x 650)",
          sealDistance: "560",
          power: "3PH, 220/380V, 4.5kW",
          pump: "100~200m³/h",
          dimension: "W820 X L1740 X H1030",
        },
      },
      {
        model: "M-430",
        values: {
          cycle: "3~4",
          chamber: "430 X 1100 X 80",
          sealImprint: "10 X 1000",
          sealDistance: "X",
          power: "3PH, 220/380V, 5.5kW",
          pump: "100~200m³/h",
          dimension: "W1750 X L1550 X H1200",
        },
      },
    ],
  },
  specsBrand: { src: "/buschLogo.png", alt: "BUSCH Vacuum Solutions" },
};

const etc: CategoryContent = {
  category: "etc",
  slug: "etc",
  navLabel: "기타",
  groupLabel: "기타",
  groupLabelEn: "Etc",
  pageTitle: "컨베이어 및 부속 장비",
  eyebrow: "기타 장비",
  intro: "포장 라인 구성에 맞춰 선택 가능한 컨베이어와 부속 장비입니다.",
  models: [
    {
      code: "CONVEYOR",
      name: "컨베이어",
      category: "etc",
      dropdownLabel: "컨베이어",
      representativeImageCode: "CONVEYOR",
      imageCaption: "컨베이어 3.05M 적용 이미지",
      features: [
        "포장 라인 구성에 맞춰 선택 가능",
        "길이 선택: 3.05M (표준) / 5M (선택)",
      ],
    },
  ],
  options: [
    {
      code: "SPEED-CTRL",
      label: "속도 조절",
      description: "컨베이어 속도 가변 옵션",
    },
    { code: "L", label: "길이 선택", description: "3.05M (표준), 5M (선택)" },
  ],
};

// 공개 API ------------------------------------------------------------------

export const CATEGORIES: CategoryContent[] = [
  horizontal,
  vertical,
  heavy,
  vacuum,
  etc,
];

export function getCategoryBySlug(slug: string): CategoryContent | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

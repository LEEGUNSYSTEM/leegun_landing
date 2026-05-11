export type ProductCategory = 'horizontal' | 'vertical' | 'heavy';

export interface ProductItem {
  code: string;
  type: string;
  description: string;
  features: string[];
  icon: string;
  badge?: string;
  isOption?: boolean;
}

export const PRODUCT_TABS: { id: ProductCategory; label: string; icon: string }[] = [
  { id: 'horizontal', label: '수평형 (Horizontal)', icon: 'fa-arrows-alt-h' },
  { id: 'vertical', label: '수직형 (Vertical)', icon: 'fa-arrows-alt-v' },
  { id: 'heavy', label: '중량물용', icon: 'fa-weight-hanging' },
];

export const PRODUCTS: Record<ProductCategory, ProductItem[]> = {
  horizontal: [
    {
      code: 'HB-104',
      type: '수평형 표준 모델',
      description:
        '범용 열가소성 필름 실링에 최적화된 표준형 밴드씰러입니다. 안정적인 접착 강도와 우수한 내구성을 자랑합니다.',
      features: [
        '모든 열가소성 필름 실링 가능',
        '컨베이어 높이·각도 조절',
        '거셋백·레토르트 파우치 대응',
      ],
      icon: 'fa-compress-alt',
      badge: '베스트셀러',
    },
    {
      code: 'HB-102P',
      type: '수평형 탈기 모델',
      description:
        '탈기 장치(Air Extractor)가 내장되어 포장 내부 공기를 제거, 포장 부피를 최소화합니다.',
      features: ['내장형 탈기 장치(Air Extractor)', '포장 부피 최소화', '물류비 절감 효과'],
      icon: 'fa-wind',
    },
    {
      code: 'HB-104D',
      type: '수평형 더블 실링',
      description:
        '더블 실링 방식으로 더욱 강력하고 신뢰성 높은 밀봉을 제공합니다. 내용물 보호가 중요한 포장에 적합합니다.',
      features: ['더블 실링으로 강화된 밀봉력', '내용물 보호 극대화', '분진 환경에서도 완벽 실링'],
      icon: 'fa-layer-group',
    },
    {
      code: 'HB-104P',
      type: '수평형 프린터 내장',
      description:
        'Lot No.(제조일자 등) 인쇄 기능이 내장되어 있어 별도 인쇄 장비 없이 날짜 및 코드 마킹이 가능합니다.',
      features: ['Lot No. 인쇄 기능 내장', '제조일자·코드 마킹 가능', '별도 장비 불필요'],
      icon: 'fa-tag',
    },
  ],
  vertical: [
    {
      code: 'HB-104V',
      type: '수직형 표준 모델',
      description:
        '최신 수직형 디자인으로 조작이 간편합니다. 스탠드업 파우치 및 최대 5kg 중량물 포장에 적합합니다.',
      features: ['스탠드업 파우치 최적화', '본체·컨베이어 독립 높이 조절', '최대 5kg 포장 대응'],
      icon: 'fa-arrow-up',
      badge: '추천',
    },
    {
      code: 'HB-104VP',
      type: '수직형 프린터 내장',
      description:
        '수직형 모델에 Lot No. 인쇄 기능이 추가된 모델입니다. 스탠드업 파우치에 날짜·코드 인쇄가 동시에 가능합니다.',
      features: ['수직 + 인쇄 복합 기능', '스탠드업 파우치 대응', '효율적인 공정 통합'],
      icon: 'fa-print',
    },
    {
      code: 'HB-3620A',
      type: '수직형 중량물 5kg',
      description:
        '최대 5kg 포장에 특화된 수직형 모델. 쌀, 사료 등 과립·분말 제품의 스탠드업 파우치 포장에 최적입니다.',
      features: ['최대 5kg 중량 포장', '쌀·사료·분말 포장 최적', '견고한 구조 설계'],
      icon: 'fa-boxes',
    },
  ],
  heavy: [
    {
      code: 'HB-10420K',
      type: '수평형 20kg 중량물',
      description:
        '최대 20kg까지 처리 가능한 대용량 중량물 전용 밴드씰러. SUS304 스테인리스 재질로 부식에 강하고 위생적입니다.',
      features: [
        '최대 20kg 처리 가능',
        'SUS304 스테인리스 재질',
        'Heavy Duty 컨베이어',
        '부식 방지·위생 우수',
      ],
      icon: 'fa-weight',
      badge: '대용량',
    },
    {
      code: '자동 계량기 AW-590',
      type: '옵션 장치 / 연동 가능',
      description:
        '밴드씰러와 연동하여 자동 계량 + 실링을 동시에 처리. 생산성과 정확도를 극대화합니다.',
      features: ['계량·실링 자동화', '생산 효율 극대화', 'HB 시리즈 전 모델 연동'],
      icon: 'fa-balance-scale',
      isOption: true,
    },
    {
      code: '자동 계량기 SY-1P',
      type: '옵션 장치 / 연동 가능',
      description:
        '소형 자동 계량 장치로 밴드씰러와 함께 사용 시 소분 포장 라인의 완전 자동화를 실현합니다.',
      features: ['소분 포장 자동화', '컴팩트 설계', '다양한 모델 호환'],
      icon: 'fa-compress-arrows-alt',
      isOption: true,
    },
  ],
};

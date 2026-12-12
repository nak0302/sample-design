import { Product } from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_architectural_room_1797054634040.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'koto-oak-lounge',
    sku: 'NR-FN-01',
    name: 'Koto 솔리드 오크 라운지 체어',
    subtitle: '유럽산 화이트 오크 · 아이보리 부클레',
    category: '가구',
    availabilityTag: '맞춤 제작',
    price: 1480000,
    image: '/src/assets/images/product_oak_chair_1797054632895.jpg',
    imageAlt: 'Koto 솔리드 오크 라운지 체어 스튜디오 사진',
    description:
      '완만한 곡선의 스팀 벤딩 암레스트와 낮은 시트 포지션이 거실의 시선을 차분하게 정돈하는 라운지 체어입니다. 고밀도 천연 부클레 원단을 수작업으로 마감했습니다.',
    leadTime: '주문 제작 14일 이내 출고',
    variants: [
      {
        id: 'ivory-oak',
        label: '내추럴 오크 / 아이보리 부클레',
        swatchHex: '#E8E3D8',
        priceDelta: 0,
        stockStatus: '제작 가능',
      },
      {
        id: 'smoked-oak',
        label: '스모크드 오크 / 웜 샌드 린넨',
        swatchHex: '#6F5E4D',
        priceDelta: 120000,
        stockStatus: '한정 수량',
      },
    ],
    specs: [
      { label: '크기 (W × D × H)', value: '740 × 780 × 710 mm' },
      { label: '좌방석 높이', value: '390 mm' },
      { label: '프레임 소재', value: 'FSC 인증 유럽산 화이트 오크' },
      { label: '패브릭', value: '벨기에산 울 혼방 부클레 (520gsm)' },
    ],
  },
  {
    id: 'monolith-travertine-table',
    sku: 'NR-FN-02',
    name: 'Monolith 호닝 트라버틴 테이블',
    subtitle: '천연 이탈리아산 베이지 트라버틴',
    category: '가구',
    availabilityTag: '한정 생산',
    price: 1920000,
    image: '/src/assets/images/product_travertine_table_1797054633036.jpg',
    imageAlt: 'Monolith 호닝 트라버틴 로우 커피 테이블',
    description:
      '천연 트라버틴 원석의 기공과 결을 그대로 살린 호닝 마감으로, 시간의 흐름과 빛의 각도에 따라 다른 표정을 보여주는 건축적 로우 테이블입니다.',
    leadTime: '전문 기사 직배송 (7–10일)',
    variants: [
      {
        id: 'beige-honed',
        label: '클래식 베이지 호닝',
        swatchHex: '#D8CEBC',
        priceDelta: 0,
        stockStatus: '재고 3점',
      },
      {
        id: 'silver-travertine',
        label: '실버 그레이 호닝',
        swatchHex: '#A7A49E',
        priceDelta: 180000,
        stockStatus: '예약 주문',
      },
    ],
    specs: [
      { label: '크기 (W × D × H)', value: '1,300 × 700 × 320 mm' },
      { label: '무게', value: '64.5 kg' },
      { label: '원석 원산지', value: '이탈리아 티볼리 채석장' },
      { label: '표면 처리', value: '무광 매트 실러 코팅' },
    ],
  },
  {
    id: 'solis-brass-lamp',
    sku: 'NR-LT-01',
    name: 'Solis 브러시드 황동 테이블 램프',
    subtitle: '무광 브러시드 황동 · 오팔 유리 돔',
    category: '조명',
    availabilityTag: '즉시 출고',
    price: 420000,
    image: '/src/assets/images/product_brass_lamp_1797054632007.jpg',
    imageAlt: 'Solis 브러시드 황동 오팔 글래스 테이블 램프',
    description:
      '입으로 불어 만든 삼중 오팔 글래스 돔이 눈부심 없이 따뜻한 2700K의 빛을 사방으로 확산시킵니다. 황동 베이스의 로터리 디머로 조도를 세밀하게 조절할 수 있습니다.',
    leadTime: '오후 2시 이전 주문 당일 출고',
    variants: [
      {
        id: 'brushed-brass',
        label: '무도장 브러시드 황동',
        swatchHex: '#B69A64',
        priceDelta: 0,
        stockStatus: '즉시 출고',
      },
      {
        id: 'aged-bronze',
        label: '브론즈 파티나 마감',
        swatchHex: '#4F443A',
        priceDelta: 40000,
        stockStatus: '즉시 출고',
      },
    ],
    specs: [
      { label: '크기 (Ø × H)', value: '280 × 390 mm' },
      { label: '광원 사양', value: 'E26 LED 2700K 디밍 지원 (포함)' },
      { label: '케이블', value: '2.0m 린넨 직조 코드' },
      { label: '조광 방식', value: '베이스 일체형 로터리 디머' },
    ],
  },
  {
    id: 'halo-opal-pendant',
    sku: 'NR-LT-02',
    name: 'Halo 오팔 링 펜던트 조명',
    subtitle: '매트 오팔 글래스 · 흑착색 브론즈',
    category: '조명',
    availabilityTag: '즉시 출고',
    price: 680000,
    image: '/src/assets/images/product_opal_pendant_1797054634847.jpg',
    imageAlt: 'Halo 오팔 글래스 링 펜던트 조명',
    description:
      '공중에 고요히 떠 있는 순백의 링 형태가 다이닝 테이블 위에 균일한 그림자 없는 빛을 내려줍니다. 얇은 브론즈 서스펜션 로드는 천장 높이에 맞춰 조절 가능합니다.',
    leadTime: '2–3일 이내 안전 배송',
    variants: [
      {
        id: 'opal-600',
        label: 'Ø 600mm (4–6인용 다이닝)',
        swatchHex: '#F0EFEA',
        priceDelta: 0,
        stockStatus: '즉시 출고',
      },
      {
        id: 'opal-800',
        label: 'Ø 800mm (6–8인용 다이닝)',
        swatchHex: '#DDDAD2',
        priceDelta: 220000,
        stockStatus: '재고 4점',
      },
    ],
    specs: [
      { label: '크기 (Ø × H)', value: '600 × 90 mm (드롭 최대 1,500mm)' },
      { label: '소비 전력', value: '28W 통합형 고연색 LED (CRI 95+)' },
      { label: '색온도', value: '2700K–3000K 웜 화이트' },
      { label: '프레임', value: '블랙 아노다이징 알루미늄' },
    ],
  },
  {
    id: 'kuro-stoneware-vessel',
    sku: 'NR-OB-01',
    name: 'Kuro 핸드스로우 스톤웨어 화병',
    subtitle: '1,250°C 환원 소성 무광 흑토',
    category: '오브제',
    availabilityTag: '작가 수작업',
    price: 185000,
    image: '/src/assets/images/product_stoneware_vase_1797054634182.jpg',
    imageAlt: 'Kuro 핸드스로우 매트 차콜 스톤웨어 세라믹 화병',
    description:
      '물레 성형으로 한 점씩 빚어낸 뒤 거친 규석 입자를 살려 1,250°C에서 소성했습니다. 내부 방수 유약 처리로 생화와 마른 가지 모두 안정적으로 연출할 수 있습니다.',
    leadTime: '전용 오동나무 박스 포장 출고',
    variants: [
      {
        id: 'matte-charcoal',
        label: '매트 차콜 스톤웨어',
        swatchHex: '#2E2D2B',
        priceDelta: 0,
        stockStatus: '소량 재고',
      },
      {
        id: 'raw-sand',
        label: '로우 샌드 스톤웨어',
        swatchHex: '#BDB2A3',
        priceDelta: 0,
        stockStatus: '재고 있음',
      },
    ],
    specs: [
      { label: '크기 (Ø × H)', value: '210 × 265 mm' },
      { label: '무게', value: '2.1 kg' },
      { label: '제작 방식', value: '경기도 이천 공방 핸드메이드 물레' },
      { label: '내부 마감', value: '투명 방수 유약 코팅' },
    ],
  },
  {
    id: 'atelier-material-kit',
    sku: 'NR-OB-02',
    name: 'NŌR 아틀리에 소재 샘플 키트',
    subtitle: '원목 · 트라버틴 · 황동 · 부클레 4종',
    category: '오브제',
    availabilityTag: '무료 쿠폰 포함',
    price: 35000,
    image: null,
    imageAlt: 'NŌR 아틀리에 4종 실물 소재 스와치 키트',
    description:
      '가구 주문 전 공간의 자연광과 바닥재에 직접 매치해 볼 수 있도록 구성한 실물 소재 샘플 박스입니다. 구매 시 본품 주문에 사용 가능한 ₩35,000 바우처가 동봉됩니다.',
    leadTime: '당일 발송 · 무료 배송',
    isSampleKit: true,
    variants: [
      {
        id: 'full-archive-box',
        label: '스탠다드 4종 아카이브 박스',
        swatchHex: '#1C2522',
        priceDelta: 0,
        stockStatus: '상시 출고',
      },
    ],
    specs: [
      { label: '박스 크기', value: '240 × 180 × 35 mm' },
      { label: '구성 원목', value: '화이트 오크 & 스모크드 오크 블록' },
      { label: '구성 석재/금속', value: '호닝 트라버틴 & 브러시드 황동' },
      { label: '혜택', value: '본품 ₩35,000 할인 바우처 포함' },
    ],
  },
];

export const FREE_SHIPPING_THRESHOLD = 300000;
export const STANDARD_SHIPPING_FEE = 15000;

export function formatKRW(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`;
}

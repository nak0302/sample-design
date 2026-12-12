import React from 'react';

const CRAFT_PILLARS = [
  {
    index: '01',
    title: '유럽산 FSC 인증 화이트 오크',
    metric: '함수율 8–10% 정밀 건조 · 장부맞춤(Mortise & Tenon) 결구',
    description:
      '휘어짐을 최소화하기 위해 자연 건조와 고주파 건조를 병행한 솔리드 원목만을 선별합니다. 금속 나사 노출을 줄인 전통 목공 결구 방식으로 세월이 흘러도 견고한 구조를 유지합니다.',
  },
  {
    index: '02',
    title: '이탈리아 티볼리 호닝 트라버틴',
    metric: '두께 30mm 통원석 · 무광 매트 실러 3회 마감',
    description:
      '인위적인 광택 대신 돌 본연의 미세한 기공과 결을 손끝으로 느낄 수 있도록 호닝 가공합니다. 생활 오염에 대비해 식품 등급의 투습성 매트 실러로 표면을 보호했습니다.',
  },
  {
    index: '03',
    title: '무도장 브러시드 황동 & 스톤웨어',
    metric: '1,250°C 환원 소성 · ±0.2mm CNC 선반 가공',
    description:
      '시간이 흐르며 자연스럽게 깊어지는 황동의 에이징과 이천 도예 공방에서 한 점씩 빚은 흑토의 질감이 공간에 차분한 밀도를 부여합니다.',
  },
];

export const CraftsmanshipSection: React.FC = () => {
  return (
    <section id="story" className="py-16 md:py-24 bg-[#F2F1EE] border-t border-b border-[#E5E3DE]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Editorial Intro & Architectural Joinery Diagram */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs text-[#6B6963] mb-3">Material Provenance & Craft</p>
              <h2 className="font-display text-3xl md:text-4xl font-medium leading-[1.18] text-[#141413] text-balance mb-4">
                재료의 솔직한 물성이 완성하는 오래된 새로움
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#52504B]">
                NŌR LIVING의 모든 가구와 조명은 대량 생산을 위한 합판이나 인조 마감재를 배제합니다. 서울 한남동 스튜디오의 설계와 국내외 장인 공방의 협업으로 제작됩니다.
              </p>
            </div>

            {/* Architectural Proportion & Joinery Line Drawing (Custom SVG) */}
            <div className="bg-[#FAFAF8] border border-[#E5E3DE] p-6">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#6B6963] mb-4">
                <span>FIG. 01 — KOTO ARM JOINT</span>
                <span>TOLERANCE ±0.2MM</span>
              </div>
              <svg
                viewBox="0 0 360 150"
                className="w-full h-auto text-[#141413]"
                fill="none"
                aria-label="Koto 라운지 체어 원목 암레스트 결구 도면"
              >
                {/* Reference grid lines */}
                <line x1="20" y1="125" x2="340" y2="125" stroke="#DCD9D0" strokeWidth="1" />
                <line x1="60" y1="15" x2="60" y2="135" stroke="#DCD9D0" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="290" y1="15" x2="290" y2="135" stroke="#DCD9D0" strokeWidth="1" strokeDasharray="3 3" />

                {/* Sculptural Chair Profile */}
                <path
                  d="M75 125 L88 64 C91 48 104 40 122 40 L215 40 C235 40 248 50 256 72 L272 125"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M112 88 L244 88"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M210 26 L236 88"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />

                {/* Dimension Callouts */}
                <circle cx="96" cy="48" r="5" stroke="#1C2522" strokeWidth="1.25" />
                <line x1="96" y1="48" x2="145" y2="22" stroke="#1C2522" strokeWidth="1" />
                <text x="150" y="25" fill="#52504B" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  R38 STEAM-BENT OAK
                </text>

                <text x="296" y="88" fill="#6B6963" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  710mm
                </text>
                <text x="156" y="141" fill="#6B6963" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  740mm
                </text>
              </svg>
            </div>
          </div>

          {/* Right: 3 Craftsmanship Pillars separated by hairlines */}
          <div className="lg:col-span-7 divide-y divide-[#DCD9D0] border-t border-b border-[#DCD9D0]">
            {CRAFT_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-8 first:pt-6 last:pb-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-[#141413]">
                    {pillar.index}. {pillar.title}
                  </h3>
                  <span className="text-xs font-mono text-[#6B6963] tabular-nums">
                    {pillar.metric}
                  </span>
                </div>
                <p className="text-sm leading-[1.7] text-[#52504B] max-w-[65ch]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

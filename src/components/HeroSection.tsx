import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  onExploreCollection: () => void;
}

const STUDIO_HIGHLIGHTS = [
  { label: '원목 및 석재', value: '유럽산 FSC · 이탈리아 트라버틴' },
  { label: '제작 및 검수', value: '평균 14일 아틀리에 핸드피니시' },
  { label: '배송 혜택', value: '30만 원 이상 전 품목 무료 배송' },
  { label: '품질 보증', value: '가구 프레임 5년 무상 보증' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreCollection }) => {
  return (
    <section id="top" className="border-b border-[#E5E3DE]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-10 md:py-14">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs text-[#6B6963] tracking-wide mb-5">
                2026 Autumn / Winter Collection · Hannam-dong, Seoul
              </p>

              <h1 className="font-display text-[clamp(2.35rem,3.8vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.015em] text-[#141413] text-balance mb-6">
                빛과 물성이 머무는 공간의 고요한 균형
              </h1>

              <p className="text-[15px] md:text-base leading-[1.65] text-[#52504B] max-w-[44ch]">
                과장된 장식을 덜어낸 원목과 천연 석재, 브러시드 황동의 본질적인 질감. 시간이 지날수록 공간에 깊이를 더하는 건축적 리빙 오브제를 제안합니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-10">
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2522]"
              >
                <span>컬렉션 살펴보기</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} />
              </button>

              <a
                href="#story"
                className="text-sm font-medium text-[#141413] hover:text-[#1C2522] underline underline-offset-4 decoration-[#CFCBC2] hover:decoration-[#141413] transition-colors duration-150 whitespace-nowrap shrink-0 py-2"
              >
                소재 및 제작 철학
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[460px] bg-[#ECEAE4] overflow-hidden">
              <MediaFrame
                src={HERO_IMAGE}
                alt="햇살이 드는 건축적 거실 공간에 배치된 Koto 오크 라운지 체어와 Monolith 트라버틴 테이블"
                priority
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-10 mt-10 border-t border-[#E5E3DE]">
          {STUDIO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-[#6B6963]">{item.label}</p>
              <p className="text-sm font-medium text-[#141413] tabular-nums">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

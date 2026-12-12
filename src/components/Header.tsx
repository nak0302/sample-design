import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { ProductCategory } from '../types/store';

interface HeaderProps {
  cartCount: number;
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  activeCategory,
  onSelectCategory,
  onOpenCart,
}) => {
  const handleNavClick = (category: ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAFAF8]/95 backdrop-blur-xs border-b border-[#E5E3DE]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single text element, no subtitles or badges) */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-[0.04em] text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2522]"
        >
          NŌR LIVING
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="주요 카테고리"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C5A54]"
        >
          {(['전체', '가구', '조명', '오브제'] as ProductCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleNavClick(cat)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2522] ${
                activeCategory === cat
                  ? 'text-[#141413] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#141413]'
                  : ''
              }`}
            >
              {cat}
            </button>
          ))}
          <a
            href="#story"
            className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2522]"
          >
            스토리
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2522]"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span className="tabular-nums">장바구니 ({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import { Heart, Plus, Search, X } from 'lucide-react';
import { formatKRW } from '../data/products';
import { Product, ProductCategory, SortOption } from '../types/store';
import { MediaFrame } from './MediaFrame';

interface ProductGridProps {
  products: Product[];
  activeCategory: ProductCategory;
  searchQuery: string;
  sortBy: SortOption;
  wishlistIds: string[];
  onCategoryChange: (cat: ProductCategory) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const CATEGORIES: ProductCategory[] = ['전체', '가구', '조명', '오브제'];

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  wishlistIds,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
}) => {
  return (
    <section id="collection" className="py-14 md:py-20">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Section Heading & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E3DE]">
          <div>
            <p className="text-xs text-[#6B6963] mb-2">Curated Collection · 2026</p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[#141413]">
              주요 컬렉션
            </h2>
          </div>

          {/* Search, Category Filter & Sort Toolbar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Category Segmented Tabs */}
            <div
              role="tablist"
              aria-label="카테고리 필터"
              className="inline-flex items-center p-1 bg-[#F2F1EE] rounded-sm"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[34px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1C2522] ${
                    activeCategory === category
                      ? 'bg-[#FAFAF8] text-[#141413] shadow-xs'
                      : 'text-[#6B6963] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Live Search */}
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-[#737069] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="제품명·소재 검색"
                aria-label="제품 검색"
                className="w-full sm:w-48 pl-8 pr-7 py-2 text-xs bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm text-[#141413] placeholder:text-[#8A8780] focus:outline-none focus:border-[#141413] min-h-[40px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="검색어 지우기"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#737069] hover:text-[#141413] p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="정렬 기준"
              className="px-3 py-2 text-xs font-medium bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm text-[#141413] focus:outline-none focus:border-[#141413] min-h-[40px] cursor-pointer"
            >
              <option value="featured">추천순</option>
              <option value="price-asc">낮은 가격순</option>
              <option value="price-desc">높은 가격순</option>
            </select>
          </div>
        </div>

        {/* Result Count Line */}
        <div className="flex items-center justify-between py-4 text-xs text-[#6B6963]">
          <span className="tabular-nums">총 {products.length}개 제품</span>
          {(activeCategory !== '전체' || searchQuery.trim() !== '') && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-[#141413] underline underline-offset-4 hover:text-[#1C2522] whitespace-nowrap shrink-0"
            >
              필터 초기화
            </button>
          )}
        </div>

        {/* 3-Column Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="py-20 text-center border border-[#E5E3DE] bg-[#F2F1EE]/50">
            <p className="text-base font-medium text-[#141413] mb-2">
              조건에 일치하는 제품이 없습니다
            </p>
            <p className="text-sm text-[#6B6963] mb-6">
              다른 검색어나 카테고리를 선택해 전체 컬렉션을 확인해 보세요.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-5 py-2.5 text-xs font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              전체 상품 보기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-4">
            {products.map((product) => {
              const isWished = wishlistIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Product Media Container (~70% visual dominance, uniform 4:3) */}
                  <div className="relative aspect-[4/3] w-full bg-[#F2F1EE] overflow-hidden mb-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C2522]"
                      aria-label={`${product.name} 상세 보기`}
                    >
                      <MediaFrame
                        src={product.image}
                        alt={product.imageAlt}
                        isSampleKit={product.isSampleKit}
                        className="transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>

                    {/* Top-right Wishlist & Bottom-right Quick Add */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={isWished ? `${product.name} 위시리스트 해제` : `${product.name} 위시리스트 저장`}
                      className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-[#FAFAF8]/90 hover:bg-[#FAFAF8] text-[#141413] rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1C2522]"
                    >
                      <Heart
                        className={`w-4 h-4 ${isWished ? 'fill-[#141413] text-[#141413]' : 'text-[#52504B]'}`}
                        strokeWidth={1.75}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAFAF8]/95 hover:bg-[#141413] text-[#141413] hover:text-white rounded-sm shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-2 focus-visible:outline-[#1C2522]"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>담기</span>
                    </button>
                  </div>

                  {/* Identical Field Order: Unboxed Metadata -> Title -> Tabular Price */}
                  <div className="flex items-center justify-between gap-4 text-xs text-[#6B6963] mb-1.5">
                    <span>
                      {product.category} · {product.availabilityTag}
                    </span>
                    <span className="font-mono text-[11px]">{product.sku}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left focus-visible:outline-2 focus-visible:outline-[#1C2522]"
                  >
                    <h3 className="text-base font-semibold text-[#141413] truncate group-hover:underline underline-offset-4 decoration-[#CFCBC2]">
                      {product.name}
                    </h3>
                  </button>

                  <p className="text-[13px] text-[#6B6963] truncate mt-0.5 mb-2">
                    {product.subtitle}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-2 border-t border-[#ECEAE4]">
                    <span className="text-[15px] font-medium text-[#141413] tabular-nums">
                      {formatKRW(product.price)}
                    </span>
                    <span className="text-xs text-[#6B6963] tabular-nums">
                      옵션 {product.variants.length}종
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

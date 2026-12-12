import React, { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, X } from 'lucide-react';
import { formatKRW } from '../data/products';
import { Product } from '../types/store';
import { MediaFrame } from './MediaFrame';

interface ProductDetailModalProps {
  product: Product | null;
  isWished: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWished,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);

  const handleAdd = () => {
    if (!activeVariant) return;
    onAddToCart(product, activeVariant.id, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full sm:h-auto sm:max-h-[90vh] sm:max-w-[1040px] bg-[#FAFAF8] border border-[#E5E3DE] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FAFAF8]/95 border-b border-[#E5E3DE]">
          <span className="text-xs font-mono text-[#6B6963]">
            {product.category} · {product.sku}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="제품 상세 창 닫기"
            className="w-9 h-9 flex items-center justify-center text-[#52504B] hover:text-[#141413] hover:bg-[#F2F1EE] rounded-sm transition-colors duration-150"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* 2-Column Contiguous PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-10">
          {/* Left Column: Gallery + Architectural Specifications */}
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[4/3] w-full bg-[#F2F1EE] overflow-hidden">
              <MediaFrame
                src={product.image}
                alt={product.imageAlt}
                isSampleKit={product.isSampleKit}
                priority
              />
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#141413] pb-3 border-b border-[#E5E3DE]">
                제품 규격 및 마감 사양
              </h4>
              <dl className="divide-y divide-[#ECEAE4]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3 flex items-center justify-between gap-4 text-xs"
                  >
                    <dt className="text-[#6B6963] shrink-0">{spec.label}</dt>
                    <dd className="text-[#141413] font-medium text-right tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="lg:sticky lg:top-20 space-y-6">
              <div>
                <p className="text-xs text-[#6B6963] mb-2">
                  {product.category} · {activeVariant?.stockStatus ?? product.availabilityTag}
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-2xl md:text-3xl font-medium text-[#141413] leading-tight mb-2"
                >
                  {product.name}
                </h2>
                <p className="text-xl font-medium text-[#141413] tabular-nums">
                  {formatKRW(unitPrice)}
                </p>
              </div>

              <p className="text-sm leading-[1.7] text-[#52504B]">{product.description}</p>

              {/* Variant Selector */}
              <div className="pt-4 border-t border-[#E5E3DE] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#141413]">마감 옵션 선택</span>
                  <span className="text-[#6B6963]">{activeVariant?.label}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex items-center justify-between px-3.5 py-2.5 text-xs rounded-sm border text-left transition-colors duration-150 min-h-[42px] ${
                          isSelected
                            ? 'border-[#141413] bg-[#F2F1EE] text-[#141413] font-medium'
                            : 'border-[#DCD9D0] bg-[#FAFAF8] text-[#52504B] hover:border-[#9E9A90]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-3.5 h-3.5 rounded-xs border border-black/15 shrink-0"
                            style={{ backgroundColor: variant.swatchHex }}
                          />
                          <span className="truncate">{variant.label}</span>
                        </span>
                        <span className="tabular-nums text-[#6B6963] shrink-0 ml-2">
                          {variant.priceDelta > 0 ? `+${formatKRW(variant.priceDelta)}` : '기본'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Buy Actions */}
              <div className="pt-4 border-t border-[#E5E3DE] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#141413]">수량</span>
                  <div className="inline-flex items-center border border-[#DCD9D0] rounded-sm">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="수량 감소"
                      className="w-9 h-9 flex items-center justify-center text-[#52504B] hover:text-[#141413] hover:bg-[#F2F1EE]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-xs font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="수량 증가"
                      className="w-9 h-9 flex items-center justify-center text-[#52504B] hover:text-[#141413] hover:bg-[#F2F1EE]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-stretch gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 min-h-[46px] whitespace-nowrap"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>장바구니에 담겼습니다</span>
                      </>
                    ) : (
                      <span className="tabular-nums">
                        {formatKRW(unitPrice * quantity)} · 장바구니에 담기
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isWished ? '위시리스트 해제' : '위시리스트 저장'}
                    className="w-12 flex items-center justify-center border border-[#DCD9D0] hover:border-[#141413] rounded-sm transition-colors duration-150 shrink-0"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWished ? 'fill-[#141413] text-[#141413]' : 'text-[#52504B]'
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                </div>

                <p className="text-xs text-[#6B6963]">
                  배송 안내 · {product.leadTime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

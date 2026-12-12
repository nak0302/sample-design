import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  STANDARD_SHIPPING_FEE,
  formatKRW,
} from '../data/products';
import { CartItem, ConfirmedOrder, OrderCustomerInfo } from '../types/store';
import { MediaFrame } from './MediaFrame';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [customer, setCustomer] = useState<OrderCustomerInfo>({
    name: '',
    phone: '',
    postalCode: '',
    address: '',
    paymentMethod: 'card',
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const variant =
        product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      return { ...item, product, variant, unitPrice };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingRatio = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customer.name.trim() ||
      !customer.phone.trim() ||
      !customer.postalCode.trim() ||
      !customer.address.trim()
    ) {
      setFormError('배송을 위해 수령인, 연락처, 우편번호 및 주소를 모두 입력해 주세요.');
      return;
    }

    setFormError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const order: ConfirmedOrder = {
      orderNumber: `NR-${randomCode}`,
      createdAt: new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      customer: { ...customer },
      items: resolvedItems.map((entry) => ({
        product: entry.product,
        variant: entry.variant,
        quantity: entry.quantity,
        unitPrice: entry.unitPrice,
      })),
      subtotal,
      shippingFee,
      total,
    };

    setConfirmedOrder(order);
    onClearCart();
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="장바구니 및 주문"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-[460px] h-full bg-[#FAFAF8] border-l border-[#E5E3DE] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E3DE]">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('cart');
                }}
                aria-label="장바구니로 돌아가기"
                className="p-1.5 -ml-1.5 text-[#52504B] hover:text-[#141413] rounded-sm"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="text-sm font-semibold text-[#141413]">
              {step === 'cart' && `장바구니 (${resolvedItems.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && '배송 정보 및 주문 확인'}
              {step === 'confirmed' && '주문 접수 완료'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="장바구니 닫기"
            className="w-9 h-9 flex items-center justify-center text-[#52504B] hover:text-[#141413] hover:bg-[#F2F1EE] rounded-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Cart Items */}
        {step === 'cart' && (
          <>
            {/* Free Shipping Progress */}
            {resolvedItems.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F2F1EE] border-b border-[#E5E3DE]">
                <p className="text-xs text-[#52504B] mb-2 tabular-nums">
                  {remainingForFreeShipping === 0
                    ? '무료 배송 혜택이 적용되었습니다.'
                    : `${formatKRW(remainingForFreeShipping)} 추가 시 무료 배송`}
                </p>
                <div className="w-full h-1 bg-[#DCD9D0] overflow-hidden">
                  <div
                    className="h-full bg-[#1C2522] transition-all duration-200"
                    style={{ width: `${freeShippingRatio}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {resolvedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-[#8A8780] mb-4" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-[#141413] mb-1.5">
                    장바구니가 비어 있습니다
                  </p>
                  <p className="text-xs text-[#6B6963] mb-6 max-w-[26ch]">
                    마음에 드는 가구나 조명을 장바구니에 담아 공간의 구성을 계획해 보세요.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="px-5 py-2.5 text-xs font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150"
                  >
                    컬렉션 계속 둘러보기
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5E3DE]">
                  {resolvedItems.map((entry) => (
                    <li
                      key={`${entry.productId}-${entry.variantId}`}
                      className="py-5 flex gap-4"
                    >
                      <div className="w-24 aspect-[4/3] bg-[#F2F1EE] shrink-0 overflow-hidden">
                        <MediaFrame
                          src={entry.product.image}
                          alt={entry.product.imageAlt}
                          isSampleKit={entry.product.isSampleKit}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-xs font-semibold text-[#141413] truncate">
                              {entry.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(entry.productId, entry.variantId)}
                              aria-label={`${entry.product.name} 삭제`}
                              className="text-[#8A8780] hover:text-[#141413] p-0.5 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#6B6963] truncate mt-0.5">
                            {entry.variant.label}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#DCD9D0] rounded-sm">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(entry.productId, entry.variantId, -1)
                              }
                              aria-label="수량 감소"
                              className="w-7 h-7 flex items-center justify-center text-[#52504B] hover:text-[#141413]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(entry.productId, entry.variantId, 1)
                              }
                              aria-label="수량 증가"
                              className="w-7 h-7 flex items-center justify-center text-[#52504B] hover:text-[#141413]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-xs font-medium text-[#141413] tabular-nums">
                            {formatKRW(entry.unitPrice * entry.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {resolvedItems.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E5E3DE] bg-[#F2F1EE]/60 space-y-3">
                <div className="flex justify-between text-xs text-[#6B6963]">
                  <span>상품 합계</span>
                  <span className="tabular-nums">{formatKRW(subtotal)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#6B6963]">
                  <span>배송비</span>
                  <span className="tabular-nums">
                    {shippingFee === 0 ? '무료' : formatKRW(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#141413] pt-2 border-t border-[#DCD9D0]">
                  <span>총 결제 예정 금액</span>
                  <span className="tabular-nums">{formatKRW(total)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 text-sm font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 min-h-[46px]"
                >
                  주문서 작성하기
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Verification Form */}
        {step === 'checkout' && (
          <form onSubmit={handleConfirmOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 px-6 py-6 space-y-5">
              <div className="p-4 bg-[#F2F1EE] border border-[#E5E3DE] space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[#6B6963]">
                  <span>주문 상품 {resolvedItems.length}건</span>
                  <span className="font-semibold text-[#141413] tabular-nums">
                    {formatKRW(total)}
                  </span>
                </div>
                <p className="text-[11px] text-[#6B6963]">
                  무료 배송 기준 (₩300,000 이상) · 서울/수도권 전문 기사 직배송 지원
                </p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 text-xs text-[#7F1D1D] bg-[#FEF2F2] border border-[#FECACA]"
                >
                  {formError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-medium text-[#141413] mb-1.5">
                    수령인 성함
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="홍길동"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-medium text-[#141413] mb-1.5">
                    연락처
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="010-1234-5678"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm focus:outline-none focus:border-[#141413] tabular-nums"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="chk-zip" className="block text-xs font-medium text-[#141413] mb-1.5">
                      우편번호
                    </label>
                    <input
                      id="chk-zip"
                      type="text"
                      value={customer.postalCode}
                      onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                      placeholder="04418"
                      className="w-full px-3 py-2.5 text-sm bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm focus:outline-none focus:border-[#141413] tabular-nums"
                    />
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="chk-addr" className="block text-xs font-medium text-[#141413] mb-1.5">
                      배송 주소
                    </label>
                    <input
                      id="chk-addr"
                      type="text"
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="서울시 용산구 한남대로 42길 18"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <span className="block text-xs font-medium text-[#141413] mb-2">
                    결제 수단
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card', label: '신용·체크카드' },
                      { id: 'transfer', label: '무통장 입금' },
                      { id: 'cod', label: '배송 후 결제' },
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() =>
                          setCustomer({
                            ...customer,
                            paymentMethod: method.id as OrderCustomerInfo['paymentMethod'],
                          })
                        }
                        className={`py-2.5 px-2 text-xs font-medium border rounded-sm transition-colors duration-150 ${
                          customer.paymentMethod === method.id
                            ? 'border-[#141413] bg-[#141413] text-white'
                            : 'border-[#DCD9D0] bg-[#FAFAF8] text-[#52504B] hover:border-[#9E9A90]'
                        }`}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-[#E5E3DE] bg-[#F2F1EE]/60">
              <button
                type="submit"
                className="w-full py-3.5 text-sm font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 min-h-[46px] tabular-nums"
              >
                {formatKRW(total)} 주문 완료하기
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmation Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#1C2522] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-mono text-[#6B6963]">
                    주문번호 #{confirmedOrder.orderNumber} · {confirmedOrder.createdAt}
                  </p>
                  <h3 className="text-lg font-semibold text-[#141413] mt-1">
                    주문이 확인되었습니다 — 배송 준비 중
                  </h3>
                  <p className="text-xs text-[#52504B] mt-1 leading-relaxed">
                    {confirmedOrder.customer.name}님 앞으로 아틀리에 검수 및 배송 일정 안내가 발송될 예정입니다.
                  </p>
                </div>
              </div>

              <div className="border-t border-b border-[#E5E3DE] py-4 space-y-3">
                <p className="text-xs font-semibold text-[#141413]">주문 요약</p>
                {confirmedOrder.items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.variant.id}`}
                    className="flex items-center justify-between text-xs gap-4"
                  >
                    <span className="text-[#52504B] truncate">
                      {item.product.name} ({item.variant.label}) × {item.quantity}
                    </span>
                    <span className="font-medium text-[#141413] tabular-nums shrink-0">
                      {formatKRW(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-3 border-t border-[#ECEAE4] flex justify-between text-sm font-semibold text-[#141413]">
                  <span>최종 결제 금액</span>
                  <span className="tabular-nums">{formatKRW(confirmedOrder.total)}</span>
                </div>
              </div>

              <div className="text-xs text-[#52504B] space-y-1.5">
                <p className="font-semibold text-[#141413]">배송지 정보</p>
                <p>
                  {confirmedOrder.customer.name} · {confirmedOrder.customer.phone}
                </p>
                <p>
                  ({confirmedOrder.customer.postalCode}) {confirmedOrder.customer.address}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="mt-8 w-full py-3.5 text-sm font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150"
            >
              스토어로 돌아가기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

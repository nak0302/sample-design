import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#FAFAF8] border-t border-[#E5E3DE] py-14">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E3DE]">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <span className="font-display text-2xl font-semibold tracking-[0.04em] text-[#141413] block">
              NŌR LIVING
            </span>
            <p className="text-xs leading-[1.7] text-[#6B6963] max-w-[34ch]">
              건축적 비례와 천연 소재의 고유한 결을 탐구하는 서울 기반 리빙 디자인 스튜디오.
            </p>
          </div>

          {/* Showroom */}
          <div className="md:col-span-3 space-y-2 text-xs text-[#52504B]">
            <p className="font-semibold text-[#141413] mb-3">한남 쇼룸</p>
            <p>서울특별시 용산구 한남대로 42길 18</p>
            <p>화요일 – 일요일 · 11:00 – 19:00</p>
            <p className="font-mono text-[#6B6963] pt-1">02-542-0918</p>
          </div>

          {/* Client Service */}
          <div className="md:col-span-2 space-y-2 text-xs text-[#52504B]">
            <p className="font-semibold text-[#141413] mb-3">고객 지원</p>
            <p>배송 및 설치 안내</p>
            <p>소재 관리 가이드</p>
            <p>5년 무상 보증 정책</p>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#141413]">컬렉션 소식 받기</p>
            {subscribed ? (
              <p className="text-xs text-[#1C2522] py-2">
                구독이 등록되었습니다. 새로운 시즌 에디션 소식을 전해드리겠습니다.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일 주소 입력"
                  aria-label="뉴스레터 이메일"
                  className="flex-1 min-w-0 px-3 py-2 text-xs bg-[#FAFAF8] border border-[#DCD9D0] rounded-sm focus:outline-none focus:border-[#141413] min-h-[38px]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-[#141413] hover:bg-[#1C2522] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  구독
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B6963]">
          <span>© 2026 NŌR LIVING Studio. All rights reserved.</span>
          <span>이용약관 · 개인정보처리방침 · 사업자정보확인</span>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { LandmarkId } from '../data/hanoiData';

interface HeaderProps {
  onSelectLandmarkFilter: (id: LandmarkId | 'all') => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectLandmarkFilter }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLandmarkNav = (id: LandmarkId) => {
    onSelectLandmarkFilter(id);
    setMobileMenuOpen(false);
    const el = document.getElementById('kham-pha');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollTo = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F3]/95 border-b border-[#E4DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
        >
          Hà Nội Di Sản
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A423C]" aria-label="Điều hướng chính">
          <button
            type="button"
            onClick={() => handleLandmarkNav('hoan-kiem')}
            className="hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hồ Hoàn Kiếm
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('van-mieu')}
            className="hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Văn Miếu
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('chua-mot-cot')}
            className="hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Chùa Một Cột
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('hoang-thanh')}
            className="hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hoàng Thành
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('am-thuc')}
            className="hover:text-[#B91C1C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ẩm thực
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleScrollTo('tro-choi')}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            Trò chơi đố vui
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            className="lg:hidden p-2 rounded-lg text-[#1F1A17] hover:bg-[#F3EDE2] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4DDD1] bg-[#FBF8F3] px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleLandmarkNav('hoan-kiem')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3EDE2]"
          >
            Hồ Hoàn Kiếm &amp; Phố Cổ
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('van-mieu')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3EDE2]"
          >
            Văn Miếu - Quốc Tử Giám
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('chua-mot-cot')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3EDE2]"
          >
            Chùa Một Cột
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('hoang-thanh')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3EDE2]"
          >
            Hoàng Thành Thăng Long
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('ho-tay')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3EDE2]"
          >
            Hồ Tây &amp; Chùa Trấn Quốc
          </button>
          <button
            type="button"
            onClick={() => handleLandmarkNav('ba-dinh')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#1F1A17] hover:bg-[#F3EDE2]"
          >
            Lăng Bác &amp; Quảng trường Ba Đình
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('am-thuc')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F766E] hover:bg-[#F3EDE2]"
          >
            Góc Ẩm thực đặc sắc
          </button>
        </div>
      )}
    </header>
  );
};

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F1A17] text-[#E4DDD1] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-white">Hà Nội Di Sản</p>
          <p className="text-sm text-stone-300 mt-1">
            Dự án học tập của học sinh — Chủ đề: Khám phá Du lịch, Lịch sử Văn hóa &amp; Ẩm thực Thủ đô Hà Nội, Việt Nam.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-5 text-sm text-stone-300" aria-label="Liên kết chân trang">
          <a href="#top" className="hover:text-white transition-colors whitespace-nowrap">
            Đầu trang
          </a>
          <a href="#kham-pha" className="hover:text-white transition-colors whitespace-nowrap">
            Địa danh 3D
          </a>
          <a href="#am-thuc" className="hover:text-white transition-colors whitespace-nowrap">
            Ẩm thực
          </a>
          <a href="#tro-choi" className="hover:text-white transition-colors whitespace-nowrap">
            Trò chơi đố vui
          </a>
        </nav>
      </div>
    </footer>
  );
};

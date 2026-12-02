import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/hanoiData';
import { MediaFrame, LandmarkIllustration } from './CulturalArt';

export const HeroSection: React.FC = () => {
  const scrollToExplorer = () => {
    const el = document.getElementById('kham-pha');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToQuiz = () => {
    const el = document.getElementById('tro-choi');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#E4DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#B91C1C] mb-3">
                Thủ đô Hà Nội · Việt Nam
              </p>
              <h1
                className="font-display font-bold text-[#1F1A17] leading-[1.15] tracking-tight mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Khám Phá Hà Nội — Nghìn Năm Văn Hiến &amp; Tinh Hoa Ẩm Thực
              </h1>
              <p className="text-base sm:text-lg text-[#4A423C] leading-relaxed max-w-xl mb-8">
                Hành trình tương tác dành cho học sinh và du khách yêu lịch sử: chiêm ngưỡng kiến trúc di sản qua mô hình 3D xoay 360°, tìm hiểu câu chuyện văn hóa và nếm trọn hương vị đặc sản phố cổ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToExplorer}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold text-base transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <span>Bắt đầu hành trình</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollToQuiz}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D6CEBE] bg-white hover:bg-[#F3EDE2] text-[#1F1A17] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#0F766E]" />
                <span>Thử tài Thổ địa</span>
              </button>
            </div>
          </div>

          {/* Right 16:9 Architectural Hero Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-[#E4DDD1] bg-[#F3EDE2] relative">
              <MediaFrame
                imageUrl={HERO_IMAGE_URL}
                alt="Hồ Hoàn Kiếm và Cầu Thê Húc rực rỡ trong ánh nắng mai tại Hà Nội"
                fallback={<LandmarkIllustration variant="hoan-kiem" />}
                className="lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 text-white">
                <p className="text-xs font-medium text-amber-200">Hồ Hoàn Kiếm · Cầu Thê Húc · Tháp Rùa</p>
                <p className="text-sm font-medium mt-0.5">Trái tim di sản giữa lòng Thủ đô Hà Nội</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E4DDD1] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#1F1A17] tabular-nums">06</p>
            <p className="text-sm text-[#4A423C] mt-1">Địa danh di sản tiêu biểu</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#1F1A17] tabular-nums">360°</p>
            <p className="text-sm text-[#4A423C] mt-1">Góc nhìn mô hình 3D tương tác</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#1F1A17] tabular-nums">06</p>
            <p className="text-sm text-[#4A423C] mt-1">Món ăn đặc sản trứ danh</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#1F1A17] tabular-nums">05</p>
            <p className="text-sm text-[#4A423C] mt-1">Câu đố thử tài Thổ địa</p>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Eye, MapPin, Utensils } from 'lucide-react';
import { LANDMARKS, type LandmarkCategory, type LandmarkDetail, type LandmarkId } from '../data/hanoiData';
import { LandmarkIllustration, MediaFrame } from './CulturalArt';

interface LandmarkExplorerProps {
  selectedLandmark: LandmarkId | 'all';
  onSelectLandmark: (id: LandmarkId | 'all') => void;
  selectedCategory: LandmarkCategory | 'all';
  onSelectCategory: (cat: LandmarkCategory | 'all') => void;
  onOpenDetail: (landmark: LandmarkDetail, initialTab?: '3d' | 'history' | 'food') => void;
}

export const LandmarkExplorer: React.FC<LandmarkExplorerProps> = ({
  selectedLandmark,
  onSelectLandmark,
  selectedCategory,
  onSelectCategory,
  onOpenDetail,
}) => {
  const filteredLandmarks = LANDMARKS.filter((item) => {
    const matchesLandmark = selectedLandmark === 'all' || item.id === selectedLandmark;
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesLandmark && matchesCategory;
  });

  return (
    <section id="kham-pha" className="py-14 sm:py-20 border-b border-[#E4DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2">
              01. Khu vực khám phá tương tác
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1F1A17] tracking-tight" style={{ textWrap: 'balance' }}>
              Những Địa Danh Biểu Tượng Của Hà Nội
            </h2>
          </div>

          {/* Category Segmented Filter */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#F3EDE2] rounded-lg border border-[#E4DDD1] self-start">
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSelectLandmark('all');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all' ? 'bg-white text-[#1F1A17] shadow-xs' : 'text-[#4A423C] hover:text-[#1F1A17]'
              }`}
            >
              Tất cả ({LANDMARKS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('lich-su');
                onSelectLandmark('all');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'lich-su' ? 'bg-white text-[#1F1A17] shadow-xs' : 'text-[#4A423C] hover:text-[#1F1A17]'
              }`}
            >
              Di tích lịch sử
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('van-hoa');
                onSelectLandmark('all');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'van-hoa' ? 'bg-white text-[#1F1A17] shadow-xs' : 'text-[#4A423C] hover:text-[#1F1A17]'
              }`}
            >
              Không gian văn hóa
            </button>
          </div>
        </div>

        {/* Interactive Place Filter Bar (instant client-side filtering without reload) */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Lọc theo địa điểm Hà Nội">
          <button
            type="button"
            role="tab"
            aria-selected={selectedLandmark === 'all'}
            onClick={() => onSelectLandmark('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedLandmark === 'all'
                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                : 'bg-white text-[#4A423C] border-[#E4DDD1] hover:border-[#B91C1C]/50 hover:text-[#1F1A17]'
            }`}
          >
            Tất cả địa danh
          </button>

          {LANDMARKS.map((lm) => (
            <button
              key={lm.id}
              type="button"
              role="tab"
              aria-selected={selectedLandmark === lm.id}
              onClick={() => {
                onSelectLandmark(lm.id);
                onSelectCategory('all');
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedLandmark === lm.id
                  ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                  : 'bg-white text-[#4A423C] border-[#E4DDD1] hover:border-[#B91C1C]/50 hover:text-[#1F1A17]'
              }`}
            >
              {lm.shortNavLabel}
            </button>
          ))}
        </div>

        {/* Destination Cards Grid */}
        {filteredLandmarks.length === 0 ? (
          <div className="bg-white border border-[#E4DDD1] rounded-xl p-10 text-center">
            <p className="text-[#4A423C] mb-4">Không có địa danh nào khớp với bộ lọc hiện tại.</p>
            <button
              type="button"
              onClick={() => {
                onSelectLandmark('all');
                onSelectCategory('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
            >
              Hiển thị tất cả địa danh
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              filteredLandmarks.length === 1 ? 'grid-cols-1 max-w-3xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredLandmarks.map((landmark) => (
              <article
                key={landmark.id}
                className="group bg-white border border-[#E4DDD1] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* Card Visual */}
                  <div className="aspect-[4/3] bg-[#F3EDE2] overflow-hidden relative border-b border-[#E4DDD1]">
                    <MediaFrame
                      imageUrl={landmark.imageUrl}
                      alt={landmark.name}
                      fallback={<LandmarkIllustration variant={landmark.artVariant} />}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex items-center gap-2 text-xs text-[#6E645C] mb-2">
                      <span>{landmark.district}</span>
                      <span aria-hidden="true">·</span>
                      <span>{landmark.era}</span>
                      <span aria-hidden="true">·</span>
                      <span>{landmark.categoryLabel}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#1F1A17] mb-2">{landmark.name}</h3>
                    <p className="text-sm text-[#4A423C] leading-relaxed mb-4">{landmark.summary}</p>

                    <div className="space-y-2.5 pt-3 border-t border-[#F0EAE0] text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#1F1A17]">Điểm tham quan nổi bật: </span>
                          <span className="text-[#4A423C]">{landmark.highlightSpot}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Utensils className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-[#1F1A17]">Đặc sản phải thử: </span>
                          <span className="text-[#0F766E] font-medium">{landmark.mustTryDishName}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(landmark, '3d')}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1F1A17] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Xem chi tiết</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

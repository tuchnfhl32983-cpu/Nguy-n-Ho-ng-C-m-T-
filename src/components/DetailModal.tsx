import React, { useEffect, useState } from 'react';
import { X, Box, BookOpen, Utensils, Clock, Ticket, Lightbulb, MapPin, ChefHat } from 'lucide-react';
import { DISHES, type LandmarkDetail } from '../data/hanoiData';
import { Landmark3DViewer } from './Landmark3DViewer';
import { DishIllustration, LandmarkIllustration, MediaFrame } from './CulturalArt';

interface DetailModalProps {
  landmark: LandmarkDetail | null;
  initialTab?: '3d' | 'history' | 'food';
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ landmark, initialTab = '3d', onClose }) => {
  const [activeTab, setActiveTab] = useState<'3d' | 'history' | 'food'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [landmark, initialTab]);

  useEffect(() => {
    if (!landmark) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [landmark, onClose]);

  if (!landmark) return null;

  const dish = DISHES.find((d) => d.id === landmark.dishId) || DISHES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-landmark-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] bg-[#FBF8F3] border border-[#E4DDD1] rounded-xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E4DDD1] flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6E645C] mb-1">
              <span>{landmark.district}</span>
              <span aria-hidden="true">·</span>
              <span>{landmark.historyCulture.timelineYear}</span>
              <span aria-hidden="true">·</span>
              <span>{landmark.categoryLabel}</span>
            </div>
            <h2 id="modal-landmark-title" className="font-display text-xl sm:text-2xl font-bold text-[#1F1A17]">
              {landmark.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="p-2 rounded-lg text-[#4A423C] hover:text-[#1F1A17] hover:bg-[#F3EDE2] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tab Switcher */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#F3EDE2] border-b border-[#E4DDD1] flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('3d')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === '3d' ? 'bg-[#B91C1C] text-white' : 'bg-white text-[#4A423C] hover:text-[#1F1A17]'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>Mô hình 3D &amp; Góc nhìn</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'history' ? 'bg-[#B91C1C] text-white' : 'bg-white text-[#4A423C] hover:text-[#1F1A17]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Lịch sử &amp; Mẹo du lịch</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('food')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'food' ? 'bg-[#0F766E] text-white' : 'bg-white text-[#4A423C] hover:text-[#1F1A17]'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Đặc sản: {dish.name}</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === '3d' && (
            <div className="space-y-5">
              <Landmark3DViewer
                landmarkId={landmark.id}
                landmarkName={landmark.name}
                subtitle={landmark.model3DSubtitle}
              />

              <div className="grid sm:grid-cols-3 gap-4">
                {landmark.model3DHighlights.map((highlight, idx) => (
                  <div key={idx} className="bg-white border border-[#E4DDD1] rounded-lg p-4">
                    <p className="text-xs font-semibold text-[#B91C1C] mb-1 tabular-nums">Chi tiết kiến trúc 0{idx + 1}</p>
                    <p className="text-sm font-medium text-[#1F1A17]">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#E4DDD1] rounded-xl overflow-hidden">
                <div className="aspect-[16/9] max-h-[280px] w-full bg-[#F3EDE2] border-b border-[#E4DDD1] overflow-hidden">
                  <MediaFrame
                    imageUrl={landmark.imageUrl}
                    alt={landmark.name}
                    fallback={<LandmarkIllustration variant={landmark.artVariant} />}
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-4">
                  <h3 className="font-display text-xl font-bold text-[#1F1A17]">Câu chuyện lịch sử &amp; Văn hóa</h3>
                  <p className="text-sm sm:text-base text-[#4A423C] leading-relaxed">{landmark.historyCulture.overview}</p>

                  <div className="pt-4 border-t border-[#F0EAE0] grid md:grid-cols-2 gap-5">
                    <div>
                      <h4 className="text-sm font-bold text-[#1F1A17] mb-1.5">Nét độc đáo kiến trúc</h4>
                      <p className="text-sm text-[#4A423C] leading-relaxed">{landmark.historyCulture.architectureNote}</p>
                    </div>
                    <div className="bg-[#FBF8F3] border border-[#E4DDD1] rounded-lg p-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-[#B45309] mb-1.5">
                        <Lightbulb className="w-4 h-4 shrink-0" />
                        <span>Điều thú vị có thể bạn chưa biết</span>
                      </div>
                      <p className="text-sm text-[#4A423C] leading-relaxed">{landmark.historyCulture.funFact}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E4DDD1] rounded-xl p-5 sm:p-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-[#1F1A17]">Mẹo tham quan dành cho học sinh &amp; du khách</h3>

                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-2.5 bg-[#FBF8F3] p-3.5 rounded-lg border border-[#E4DDD1]">
                    <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1F1A17]">Giờ mở cửa &amp; Thời điểm đẹp</p>
                      <p className="text-[#4A423C] mt-0.5">{landmark.travelTips.openingHours}</p>
                      <p className="text-[#0F766E] mt-1 font-medium">{landmark.travelTips.bestTime}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 bg-[#FBF8F3] p-3.5 rounded-lg border border-[#E4DDD1]">
                    <Ticket className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1F1A17]">Thông tin vé vào cửa</p>
                      <p className="text-[#4A423C] mt-0.5">{landmark.travelTips.ticketInfo}</p>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 pt-2">
                  {landmark.travelTips.studentTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-[#4A423C]">
                      <span className="font-semibold text-[#B91C1C] tabular-nums shrink-0">0{index + 1}.</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'food' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-12 gap-6 bg-white border border-[#E4DDD1] rounded-xl p-5 sm:p-6">
                <div className="md:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-[#E4DDD1] bg-[#F3EDE2]">
                  <MediaFrame
                    imageUrl={dish.imageUrl}
                    alt={dish.name}
                    fallback={<DishIllustration variant={dish.artVariant} />}
                  />
                </div>
                <div className="md:col-span-7 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-1">
                    Đặc sản gắn với {landmark.shortNavLabel}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#1F1A17] mb-2">{dish.name}</h3>
                  <p className="text-sm text-[#4A423C] leading-relaxed mb-4">{dish.flavorProfile}</p>
                  <div className="bg-[#FBF8F3] border border-[#E4DDD1] rounded-lg p-3.5 text-sm">
                    <span className="font-semibold text-[#1F1A17]">Cách thưởng thức chuẩn vị: </span>
                    <span className="text-[#4A423C]">{dish.howToEnjoy}</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Simple Home Recipe */}
                <div className="bg-white border border-[#E4DDD1] rounded-xl p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <ChefHat className="w-5 h-5 text-[#B91C1C]" />
                    <h4 className="font-display text-lg font-bold text-[#1F1A17]">Hướng dẫn cách làm đơn giản</h4>
                  </div>
                  <ol className="space-y-3">
                    {dish.simpleRecipe.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[#4A423C] leading-relaxed">
                        <span className="w-6 h-6 rounded-md bg-[#F3EDE2] text-[#1F1A17] font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Local Places & Food Tips */}
                <div className="bg-white border border-[#E4DDD1] rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5 text-[#0F766E]" />
                      <h4 className="font-display text-lg font-bold text-[#1F1A17]">Địa điểm thưởng thức gợi ý</h4>
                    </div>
                    <div className="space-y-3">
                      {dish.famousSpots.map((spot, idx) => (
                        <div key={idx} className="p-3.5 rounded-lg bg-[#FBF8F3] border border-[#E4DDD1]">
                          <p className="font-semibold text-sm text-[#1F1A17]">{spot.name}</p>
                          <p className="text-xs text-[#4A423C] mt-0.5">{spot.address}</p>
                          <p className="text-xs font-medium text-[#0F766E] mt-1 tabular-nums">Giá tham khảo: {spot.priceRange}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#FEF3C7]/45 border border-[#F59E0B]/30 text-sm text-[#4A423C]">
                    <span className="font-semibold text-[#92400E]">Mẹo nhỏ khi đi ăn: </span>
                    {dish.foodTip}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

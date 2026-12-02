import React from 'react';
import { MapPin, ChefHat } from 'lucide-react';
import { DISHES, LANDMARKS, type LandmarkDetail } from '../data/hanoiData';
import { DishIllustration, MediaFrame } from './CulturalArt';

interface CulinaryShowcaseProps {
  onOpenDishDetail: (landmark: LandmarkDetail) => void;
}

export const CulinaryShowcase: React.FC<CulinaryShowcaseProps> = ({ onOpenDishDetail }) => {
  const handleInspectDish = (landmarkId: string) => {
    const landmark = LANDMARKS.find((l) => l.id === landmarkId) || LANDMARKS[0];
    onOpenDishDetail(landmark);
  };

  return (
    <section id="am-thuc" className="py-14 sm:py-20 bg-[#F3EDE2]/60 border-b border-[#E4DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C] mb-2">
            02. Góc ẩm thực đặc sắc
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1F1A17] tracking-tight mb-3" style={{ textWrap: 'balance' }}>
            Bản Đồ Hương Vị Phố Cổ &amp; Địa Chỉ Thưởng Thức
          </h2>
          <p className="text-sm sm:text-base text-[#4A423C] leading-relaxed">
            Từ bát phở nóng sáng sớm đến ly cà phê trứng béo ngậy chiều thu, mỗi món ăn Hà Nội đều mang theo câu chuyện riêng cùng những quán quen lâu đời.
          </p>
        </div>

        {/* Featured Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISHES.map((dish, index) => {
            const primarySpot = dish.famousSpots[0];
            return (
              <article
                key={dish.id}
                className={`group bg-white border border-[#E4DDD1] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                  index === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div className={`${index === 0 ? 'lg:col-span-6 h-full min-h-[260px]' : 'aspect-[4/3]'} bg-[#F3EDE2] overflow-hidden border-b ${index === 0 ? 'lg:border-b-0 lg:border-r' : ''} border-[#E4DDD1]`}>
                  <MediaFrame
                    imageUrl={dish.imageUrl}
                    alt={dish.name}
                    fallback={<DishIllustration variant={dish.artVariant} />}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className={`${index === 0 ? 'lg:col-span-6' : ''} p-5 sm:p-6 flex flex-col justify-between`}>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6E645C] mb-2">
                      <span>Khu vực: {dish.landmarkName}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1F1A17] mb-2">{dish.name}</h3>
                    <p className="text-sm text-[#4A423C] leading-relaxed mb-4">{dish.shortDesc}</p>

                    {primarySpot && (
                      <div className="p-3.5 rounded-lg bg-[#FBF8F3] border border-[#E4DDD1] mb-4">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                          <div className="text-xs sm:text-sm">
                            <p className="font-semibold text-[#1F1A17]">{primarySpot.name}</p>
                            <p className="text-[#4A423C] mt-0.5">{primarySpot.address}</p>
                            <p className="text-[#0F766E] font-medium mt-1 tabular-nums">{primarySpot.priceRange}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleInspectDish(dish.landmarkId)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <ChefHat className="w-4 h-4" />
                    <span>Xem hương vị &amp; Cách làm</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

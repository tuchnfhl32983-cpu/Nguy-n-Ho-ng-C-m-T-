import React, { useState } from 'react';
import { Landmark, Utensils } from 'lucide-react';

interface LandmarkArtProps {
  variant: 'hoan-kiem' | 'van-mieu' | 'chua-mot-cot' | 'hoang-thanh' | 'ho-tay' | 'ba-dinh';
  className?: string;
}

export const LandmarkIllustration: React.FC<LandmarkArtProps> = ({ variant, className = '' }) => {
  if (variant === 'ho-tay') {
    return (
      <svg viewBox="0 0 600 450" className={`w-full h-full ${className}`} aria-label="Minh họa Hồ Tây và Chùa Trấn Quốc">
        <defs>
          <linearGradient id="hotay-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#FEF3C7" />
          </linearGradient>
          <linearGradient id="hotay-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F766E" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#134E4A" />
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#hotay-sky)" />
        <circle cx="430" cy="175" r="56" fill="#F59E0B" opacity="0.85" />
        <circle cx="430" cy="175" r="78" fill="#FDE047" opacity="0.25" />
        {/* Distant hills & trees */}
        <path d="M0 280 Q130 250 260 278 T600 268 L600 290 L0 290 Z" fill="#115E59" opacity="0.45" />
        {/* Lake water */}
        <rect x="0" y="285" width="600" height="165" fill="url(#hotay-water)" />
        {/* Water reflection */}
        <ellipse cx="430" cy="335" rx="68" ry="10" fill="#FCD34D" opacity="0.35" />
        <ellipse cx="220" cy="365" rx="110" ry="6" fill="#FEF3C7" opacity="0.2" />
        <ellipse cx="380" cy="398" rx="90" ry="5" fill="#FDE68A" opacity="0.2" />
        {/* Peninsula & bridge */}
        <path d="M60 315 Q200 292 340 315 L360 332 L40 332 Z" fill="#1E293B" />
        <path d="M90 315 C140 275 180 265 215 295" fill="none" stroke="#14532D" strokeWidth="18" strokeLinecap="round" />
        <circle cx="135" cy="272" r="24" fill="#15803D" />
        <circle cx="168" cy="264" r="28" fill="#166534" />
        <circle cx="295" cy="285" r="20" fill="#15803D" />
        {/* 11-tier Bao Thap Luc Do Dai Sen */}
        <g transform="translate(230, 82)">
          <rect x="-18" y="210" width="36" height="18" fill="#7C2D12" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((tier) => {
            const w = 34 - tier * 1.9;
            const y = 194 - tier * 16;
            return (
              <g key={tier}>
                <rect x={-w / 2} y={y} width={w} height="14" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1" />
                <polygon
                  points={`${-w / 2 - 4},${y + 2} ${w / 2 + 4},${y + 2} ${w / 2},${y - 2} ${-w / 2},${y - 2}`}
                  fill="#B45309"
                />
                <circle cx="0" cy={y + 7} r="2.2" fill="#FEF3C7" />
              </g>
            );
          })}
          <polygon points="-5,18 5,18 0,0" fill="#F59E0B" />
        </g>
        {/* Pagoda reflection */}
        <polygon points="215,332 245,332 238,425 222,425" fill="#7F1D1D" opacity="0.35" />
      </svg>
    );
  }

  if (variant === 'ba-dinh') {
    return (
      <svg viewBox="0 0 600 450" className={`w-full h-full ${className}`} aria-label="Minh họa Lăng Bác và Quảng trường Ba Đình">
        <defs>
          <linearGradient id="badinh-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#FEF9C3" />
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#badinh-sky)" />
        {/* Flagpole & Red Flag */}
        <rect x="468" y="65" width="4" height="225" fill="#78716C" />
        <path d="M472 68 L545 68 L540 112 L472 112 Z" fill="#DC2626" />
        <polygon
          points="508,79 511,88 521,88 513,94 516,103 508,97 500,103 503,94 495,88 505,88"
          fill="#FACC15"
        />
        {/* Mausoleum structure */}
        <g transform="translate(300, 195)">
          {/* Upper stepped roof */}
          <polygon points="-145,-55 145,-55 125,-80 -125,-80" fill="#57534E" />
          <rect x="-135" y="-55" width="270" height="18" fill="#78716C" />
          <rect x="-120" y="-37" width="240" height="14" fill="#44403C" />
          {/* Main colonnade */}
          <rect x="-128" y="-23" width="256" height="88" fill="#292524" />
          {[-108, -81, -54, -27, 0, 27, 54, 81, 108].map((x) => (
            <rect key={x} x={x - 7} y="-23" width="14" height="88" fill="#D6D3D1" />
          ))}
          {/* Base podium */}
          <rect x="-168" y="65" width="336" height="26" fill="#A8A29E" />
          <rect x="-185" y="91" width="370" height="14" fill="#78716C" />
          <rect x="-42" y="25" width="84" height="40" fill="#7F1D1D" />
        </g>
        {/* Ba Dinh Square Grass Grid */}
        <rect x="0" y="300" width="600" height="150" fill="#E7E5E4" />
        <g fill="#15803D">
          {[312, 348, 384, 420].map((y, rowIdx) =>
            [40, 125, 210, 315, 400, 485].map((x, colIdx) => (
              <rect key={`${rowIdx}-${colIdx}`} x={x} y={y} width="72" height="24" rx="2" opacity="0.88" />
            ))
          )}
        </g>
        {/* Center ceremonial path */}
        <rect x="282" y="300" width="36" height="150" fill="#D6D3D1" />
      </svg>
    );
  }

  // Fallback minimalist architectural badge for any variant
  return (
    <div className={`w-full h-full bg-gradient-to-br from-[#F3EDE2] to-[#E5DCCB] flex flex-col items-center justify-center p-6 text-center ${className}`}>
      <Landmark className="w-10 h-10 text-[#991B1B] mb-2" />
      <span className="font-display text-lg font-semibold text-[#1F1A17]">Di sản Hà Nội</span>
    </div>
  );
};

interface DishArtProps {
  variant: 'pho-bo' | 'bun-cha' | 'cha-ca' | 'com-vong' | 'banh-tom' | 'ca-phe-trung';
  className?: string;
}

export const DishIllustration: React.FC<DishArtProps> = ({ variant, className = '' }) => {
  if (variant === 'cha-ca') {
    return (
      <svg viewBox="0 0 600 450" className={`w-full h-full ${className}`} aria-label="Minh họa Chả cá Lã Vọng">
        <rect width="600" height="450" fill="#FEF7EC" />
        <circle cx="300" cy="225" r="165" fill="#FDE68A" opacity="0.4" />
        {/* Skillet */}
        <rect x="440" y="210" width="110" height="26" rx="13" fill="#292524" />
        <circle cx="300" cy="225" r="138" fill="#1C1917" stroke="#44403C" strokeWidth="10" />
        <circle cx="300" cy="225" r="118" fill="#F59E0B" opacity="0.28" />
        {/* Turmeric grilled fish chunks */}
        {[
          { x: 245, y: 185, r: -12 },
          { x: 335, y: 178, r: 18 },
          { x: 225, y: 252, r: 24 },
          { x: 300, y: 235, r: -8 },
          { x: 365, y: 252, r: 14 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.x}, ${f.y}) rotate(${f.r})`}>
            <rect x="-26" y="-18" width="52" height="36" rx="8" fill="#D97706" />
            <rect x="-22" y="-14" width="44" height="28" rx="6" fill="#F59E0B" />
            <line x1="-14" y1="-8" x2="14" y2="8" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {/* Dill & green scallions */}
        <g stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M210 215 Q260 195 320 215" />
          <path d="M250 275 Q310 250 375 270" />
          <path d="M270 155 Q310 175 350 155" />
          <path d="M240 235 L275 215" stroke="#16A34A" />
          <path d="M320 210 L360 230" stroke="#16A34A" />
        </g>
        {/* Peanuts */}
        {[
          [275, 200],
          [325, 240],
          [260, 260],
          [340, 205],
        ].map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="5" fill="#FDE68A" />
        ))}
      </svg>
    );
  }

  if (variant === 'com-vong') {
    return (
      <svg viewBox="0 0 600 450" className={`w-full h-full ${className}`} aria-label="Minh họa Cốm Làng Vòng gói lá sen">
        <rect width="600" height="450" fill="#ECFDF5" />
        <circle cx="300" cy="225" r="170" fill="#D1FAE5" />
        {/* Lotus Leaf base */}
        <path
          d="M140 245 C130 140 240 105 320 120 C430 135 475 215 445 295 C415 365 255 375 180 325 C150 305 145 275 140 245 Z"
          fill="#15803D"
        />
        <path
          d="M165 245 C165 160 255 130 325 145 C405 160 440 225 415 285 C385 340 265 345 200 305 Z"
          fill="#16A34A"
        />
        {/* Leaf veins */}
        <g stroke="#22C55E" strokeWidth="2" opacity="0.45">
          <line x1="300" y1="235" x2="195" y2="180" />
          <line x1="300" y1="235" x2="300" y2="145" />
          <line x1="300" y1="235" x2="405" y2="195" />
          <line x1="300" y1="235" x2="395" y2="305" />
          <line x1="300" y1="235" x2="215" y2="305" />
        </g>
        {/* Mound of young green rice flakes (Cốm) */}
        <ellipse cx="300" cy="245" rx="98" ry="62" fill="#84CC16" />
        <ellipse cx="300" cy="235" rx="82" ry="48" fill="#A3E635" />
        {/* Individual rice grains */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          const rx = (i % 3) * 24 + 18;
          const cx = 300 + Math.cos(angle) * rx;
          const cy = 235 + Math.sin(angle) * (rx * 0.55);
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="7"
              ry="3.5"
              transform={`rotate(${(i * 37) % 180} ${cx} ${cy})`}
              fill={i % 2 === 0 ? '#BEF264' : '#65A30D'}
            />
          );
        })}
        {/* Lotus flower accent */}
        <g transform="translate(455, 130)">
          <ellipse cx="0" cy="0" rx="16" ry="30" fill="#F472B6" />
          <ellipse cx="-18" cy="6" rx="14" ry="25" transform="rotate(-25 -18 6)" fill="#F9A8D4" />
          <ellipse cx="18" cy="6" rx="14" ry="25" transform="rotate(25 18 6)" fill="#F9A8D4" />
        </g>
      </svg>
    );
  }

  if (variant === 'banh-tom') {
    return (
      <svg viewBox="0 0 600 450" className={`w-full h-full ${className}`} aria-label="Minh họa Bánh tôm Hồ Tây">
        <rect width="600" height="450" fill="#FFF7ED" />
        {/* Ceramic plate */}
        <circle cx="300" cy="230" r="158" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="8" />
        <circle cx="300" cy="230" r="128" fill="#FAF8F5" stroke="#D6D3D1" strokeWidth="2" />
        {/* Crispy golden fritters */}
        {[
          { x: 245, y: 205, rot: -15 },
          { x: 350, y: 215, rot: 22 },
          { x: 295, y: 280, rot: -5 },
        ].map((item, idx) => (
          <g key={idx} transform={`translate(${item.x}, ${item.y}) rotate(${item.rot})`}>
            <ellipse cx="0" cy="0" rx="58" ry="40" fill="#D97706" />
            <ellipse cx="0" cy="-3" rx="52" ry="34" fill="#F59E0B" />
            {/* Shrimp on top */}
            <path d="M-24 -6 Q0 -26 26 -2 Q16 14 0 10 Q-16 8 -24 -6 Z" fill="#DC2626" />
            <path d="M-14 -4 Q0 -16 16 -2" fill="none" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {/* Small dipping bowl */}
        <circle cx="475" cy="340" r="46" fill="#FFFFFF" stroke="#D6D3D1" strokeWidth="4" />
        <circle cx="475" cy="340" r="35" fill="#F97316" opacity="0.75" />
        <circle cx="468" cy="336" r="4" fill="#DC2626" />
        <circle cx="484" cy="346" r="4" fill="#DC2626" />
      </svg>
    );
  }

  if (variant === 'ca-phe-trung') {
    return (
      <svg viewBox="0 0 600 450" className={`w-full h-full ${className}`} aria-label="Minh họa Cà phê trứng Giảng Hà Nội">
        <rect width="600" height="450" fill="#FBF5EE" />
        {/* Warm water bowl keeping cup warm */}
        <ellipse cx="300" cy="335" rx="145" ry="42" fill="#E7E5E4" stroke="#D6D3D1" strokeWidth="3" />
        <ellipse cx="300" cy="330" rx="125" ry="30" fill="#BAE6FD" opacity="0.55" />
        {/* Cup handle */}
        <path d="M385 210 C425 210 425 280 380 280" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
        {/* Cup body */}
        <path d="M210 175 L390 175 L370 315 C365 335 235 335 230 315 Z" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="3" />
        {/* Coffee base */}
        <path d="M225 250 L375 250 L366 310 C362 325 238 325 234 310 Z" fill="#451A03" />
        {/* Thick golden egg cream foam */}
        <ellipse cx="300" cy="175" rx="90" ry="26" fill="#FEF08A" />
        <path d="M214 175 L386 175 L376 252 L224 252 Z" fill="#FDE047" opacity="0.9" />
        <ellipse cx="300" cy="175" rx="80" ry="20" fill="#FEF9C3" />
        {/* Cocoa powder swirl */}
        <circle cx="300" cy="175" r="38" fill="#78350F" opacity="0.18" />
        <path d="M275 175 Q300 158 325 175 Q300 192 275 175" fill="none" stroke="#78350F" strokeWidth="3" opacity="0.6" />
        {/* Aroma curves */}
        <g stroke="#B45309" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45">
          <path d="M265 130 Q255 105 270 85" />
          <path d="M300 122 Q290 95 305 75" />
          <path d="M335 130 Q325 105 340 85" />
        </g>
      </svg>
    );
  }

  return (
    <div className={`w-full h-full bg-gradient-to-br from-[#F3EDE2] to-[#E5DCCB] flex flex-col items-center justify-center p-6 text-center ${className}`}>
      <Utensils className="w-10 h-10 text-[#0F766E] mb-2" />
      <span className="font-display text-lg font-semibold text-[#1F1A17]">Ẩm thực Hà Nội</span>
    </div>
  );
};

interface MediaFrameProps {
  imageUrl?: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({ imageUrl, alt, fallback, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (!imageUrl || hasError) {
    return <div className={`w-full h-full overflow-hidden ${className}`}>{fallback}</div>;
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
    />
  );
};

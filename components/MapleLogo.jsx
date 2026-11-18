'use client';

import Link from 'next/link';

export default function MapleLogo({
  variant = 'horizontal', // 'horizontal' | 'stacked'
  className = '',
  textColor = 'text-[#1d3d28]',
  subTextColor = 'text-[#365e38]',
  accentColor = '#2d5a32',
}) {
  const Emblem = (
    <div className="relative flex-shrink-0 flex items-center justify-center">
      <svg
        viewBox="0 0 200 180"
        className={variant === 'stacked' ? 'w-24 h-20' : 'w-10 h-10 md:w-11 md:h-11'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-Left Circular Arc */}
        <path
          d="M 62 135 C 50 110 50 65 80 40 C 105 20 135 22 150 38"
          stroke={accentColor}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Central Maple Leaf Body */}
        <path
          d="M 100 28 
             L 108 50 L 118 45 L 115 58 L 132 54 L 126 68 L 145 74 L 133 86 L 140 98 L 125 100 L 122 114 L 108 108 L 102 125 L 98 125 L 92 108 L 78 114 L 75 100 L 60 98 L 67 86 L 55 74 L 74 68 L 68 54 L 85 58 L 82 45 L 92 50 Z"
          fill="#336637"
        />

        {/* Maple Leaf Veins */}
        <path
          d="M 100 120 L 100 38 M 100 95 L 124 64 M 100 95 L 76 64 M 100 108 L 120 90 M 100 108 L 80 90"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Stem */}
        <path
          d="M 100 125 Q 98 138 92 148"
          stroke={accentColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Left Sprout Leaves */}
        <path
          d="M 68 152 C 60 138 65 125 74 124 C 76 135 73 146 68 152 Z"
          fill="#5a8b4e"
        />
        <path
          d="M 68 152 C 55 152 48 142 52 136 C 60 135 66 144 68 152 Z"
          fill="#6b9c5d"
        />

        {/* Right Grass Blades */}
        <path
          d="M 126 148 C 130 130 140 120 152 116 C 146 130 138 142 132 148 Z"
          fill="#3b6c3e"
        />
        <path
          d="M 136 148 C 145 133 158 126 168 124 C 160 136 150 144 142 148 Z"
          fill="#4f8252"
        />

        {/* Ground Hill Horizon Curves */}
        <path
          d="M 52 152 Q 100 136 155 150"
          stroke={accentColor}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 72 160 Q 105 148 138 158"
          stroke="#5a8b4e"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );

  if (variant === 'stacked') {
    return (
      <Link href="/" className={`inline-flex flex-col items-center text-center ${className}`}>
        {Emblem}
        <div className="mt-2 flex items-center justify-center gap-2 w-full">
          <span className="h-[1px] w-6 bg-gray-400"></span>
          <span className="text-[11px] font-semibold tracking-[0.25em] text-gray-700 uppercase">
            THE
          </span>
          <span className="h-[1px] w-6 bg-gray-400"></span>
        </div>
        <h1
          className={`text-2xl md:text-3xl font-extrabold tracking-wider ${textColor}`}
          style={{ fontFamily: 'Georgia, "Playfair Display", serif' }}
        >
          MAPLE
        </h1>
        <div className="flex items-center justify-center gap-2 w-full -mt-0.5">
          <span className="h-[1px] w-4 bg-[#365e38]"></span>
          <span className={`text-[10px] font-bold tracking-[0.28em] ${subTextColor} uppercase`}>
            LANDSCAPING
          </span>
          <span className="h-[1px] w-4 bg-[#365e38]"></span>
        </div>
        <p className="text-[8px] tracking-[0.2em] text-gray-500 uppercase mt-1">
          DESIGN • BUILD • MAINTAIN
        </p>
      </Link>
    );
  }

  // Default: Horizontal Header Layout
  return (
    <Link href="/" className={`flex items-center gap-2.5 flex-shrink-0 group ${className}`}>
      {Emblem}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="h-[0.5px] w-2.5 bg-gray-400"></span>
          <span className="text-[8px] font-semibold tracking-[0.22em] text-gray-500 uppercase">
            THE
          </span>
          <span className="h-[0.5px] w-2.5 bg-gray-400"></span>
        </div>
        <span
          className={`text-base md:text-lg font-extrabold tracking-wide ${textColor} group-hover:text-primary transition-colors`}
          style={{ fontFamily: 'Georgia, "Playfair Display", serif' }}
        >
          MAPLE
        </span>
        <div className="flex items-center gap-1 -mt-0.5">
          <span className="h-[0.5px] w-2 bg-[#365e38]"></span>
          <span className={`text-[8px] md:text-[9px] font-bold tracking-[0.2em] ${subTextColor} uppercase`}>
            LANDSCAPING
          </span>
          <span className="h-[0.5px] w-2 bg-[#365e38]"></span>
        </div>
      </div>
    </Link>
  );
}
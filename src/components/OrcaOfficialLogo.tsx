import React from 'react';

interface OrcaOfficialLogoProps {
  className?: string;
  theme?: 'dark' | 'light' | 'white-card' | 'glow';
  variant?: 'full' | 'icon' | 'horizontal';
  showSubtitle?: boolean;
}

export default function OrcaOfficialLogo({
  className = '',
  theme = 'light',
  variant = 'full',
  showSubtitle = true,
}: OrcaOfficialLogoProps) {
  // Theme color definitions
  const isDark = theme === 'dark' || theme === 'glow';
  const isWhiteCard = theme === 'white-card';

  const primaryColor = isDark ? '#ffffff' : '#000000';
  const strokeColor = isDark ? '#ffffff' : '#000000';
  const waveColor = isDark ? '#38bdf8' : '#000000';
  const foamColor = isDark ? '#ffffff' : '#ffffff';

  // Compute tight viewBox according to variant
  let computedViewBox = "50 40 735 325";
  if (variant === 'icon') {
    computedViewBox = "65 55 210 235";
  } else if (variant === 'horizontal' && !showSubtitle) {
    computedViewBox = "50 40 735 230";
  }

  return (
    <div
      className={`inline-flex items-center justify-center ${isWhiteCard ? 'bg-white text-black p-4 sm:p-6 rounded-2xl shadow-xl border border-slate-200' : ''} ${className}`}
    >
      <svg
        viewBox={computedViewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-full drop-shadow-xs select-none"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {theme === 'glow' && (
            <filter id="oceanGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          )}
        </defs>

        <g filter={theme === 'glow' ? 'url(#oceanGlow)' : undefined}>
          
          {/* =========================================================================
              1. ROTARACT EMBLEM & COLLEGE AFFILIATION (Top Right above C & A)
              ========================================================================= */}
          <g transform="translate(560, 130)">
            {/* "Rotaract" Word */}
            <text
              x="130"
              y="22"
              textAnchor="end"
              fill={primaryColor}
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="26"
              fontWeight="800"
              letterSpacing="0.02em"
            >
              Rotaract
            </text>

            {/* Official Rotary Wheel Insignia */}
            <g transform="translate(142, 2)">
              {/* Outer Gear Teeth / Cogs */}
              <circle cx="16" cy="16" r="15" fill="none" stroke={primaryColor} strokeWidth="2.5" strokeDasharray="3.5 2.5" />
              <circle cx="16" cy="16" r="12" fill={primaryColor} />
              <circle cx="16" cy="16" r="8" fill={isDark ? '#020617' : '#ffffff'} />
              {/* 6 Spokes */}
              <line x1="16" y1="4" x2="16" y2="28" stroke={primaryColor} strokeWidth="2" />
              <line x1="6" y1="10" x2="26" y2="22" stroke={primaryColor} strokeWidth="2" />
              <line x1="6" y1="22" x2="26" y2="10" stroke={primaryColor} strokeWidth="2" />
              {/* Hub & Keyway */}
              <circle cx="16" cy="16" r="4.5" fill={primaryColor} />
              <circle cx="16" cy="16" r="2.2" fill={isDark ? '#020617' : '#ffffff'} />
              <rect x="15" y="12" width="2" height="3" fill={isDark ? '#020617' : '#ffffff'} />
            </g>

            {/* "Club of SNS College of Technology" */}
            <text
              x="180"
              y="40"
              textAnchor="end"
              fill={isDark ? '#cbd5e1' : '#334155'}
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize="13.5"
              fontWeight="600"
              letterSpacing="-0.01em"
            >
              Club of SNS College of Technology
            </text>
          </g>

          {/* =========================================================================
              2. ORCA LOGOMARK (Orca-O, Serif R, Wave-C, Serif A)
              ========================================================================= */}

          {/* --- [A] THE ORCA 'O' --- */}
          <g transform="translate(120, 80)">
            {/* Outer Circular Orca Silhouette Breaching Downwards */}
            <path
              d="M 180,60 
                 C 200,90 205,140 185,190 
                 C 165,240 115,290 55,275 
                 C 15,265 -15,215 -10,165 
                 C -5,115 35,60 90,30 
                 C 125,10 160,30 180,60 Z"
              fill={primaryColor}
            />

            {/* Inner Hollow Circle / Eye of the 'O' */}
            <path
              d="M 160,160 
                 C 160,205 125,240 85,240 
                 C 45,240 15,205 15,160 
                 C 15,115 45,80 85,80 
                 C 125,80 160,115 160,160 Z"
              fill={isDark ? '#020617' : (isWhiteCard ? '#ffffff' : '#ffffff')}
            />

            {/* Realistic Anatomical White Saddle Patch & Eye Oval */}
            <ellipse
              cx="135"
              cy="205"
              rx="18"
              ry="32"
              fill={isDark ? '#020617' : (isWhiteCard ? '#ffffff' : '#ffffff')}
              transform="rotate(-25 135 205)"
            />
            <ellipse
              cx="142"
              cy="212"
              rx="12"
              ry="22"
              fill={foamColor}
              transform="rotate(-25 142 212)"
            />

            {/* White Ventral Throat & Chin Section */}
            <path
              d="M 165,235 
                 C 150,265 120,285 75,280 
                 C 60,265 85,250 115,245 
                 C 140,240 155,238 165,235 Z"
              fill={foamColor}
            />

            {/* Dorsal Fin on Top Curve */}
            <path
              d="M 115,20 
                 C 130,-15 155,-25 148,5 
                 C 142,20 135,28 128,32 Z"
              fill={primaryColor}
            />

            {/* Tail Flukes (Notched Whale Tail at Top-Right Arc) */}
            <path
              d="M 195,45 
                 C 215,30 235,40 228,60 
                 C 218,65 205,58 198,52 Z"
              fill={primaryColor}
            />
            <path
              d="M 198,55 
                 C 220,65 230,85 215,92 
                 C 205,85 198,72 192,62 Z"
              fill={primaryColor}
            />

            {/* Pectoral Fin on Left Outer Flank */}
            <path
              d="M -5,145 
                 C -35,140 -50,170 -42,195 
                 C -30,205 -15,185 -5,168 Z"
              fill={primaryColor}
            />

            {/* Eye Dot */}
            <circle cx="152" cy="225" r="3.5" fill={primaryColor} />
          </g>

          {/* --- [B] THE LETTER 'R' --- */}
          <g transform="translate(420, 240)">
            <text
              x="0"
              y="0"
              fill={primaryColor}
              fontFamily="'Times New Roman', 'Playfair Display', Georgia, serif"
              fontSize="185"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              R
            </text>
          </g>

          {/* --- [C] THE LETTER 'C' WITH GREAT CRASHING OCEAN WAVE --- */}
          <g transform="translate(540, 95)">
            {/* The Serif 'C' Frame */}
            <path
              d="M 105,75 
                 C 95,58 80,48 60,48 
                 C 25,48 8,78 8,145 
                 C 8,212 25,242 62,242 
                 C 82,242 98,230 108,212 
                 L 95,202 
                 C 88,216 76,225 62,225 
                 C 38,225 24,198 24,145 
                 C 24,92 38,65 60,65 
                 C 74,65 85,72 92,85 Z"
              fill={primaryColor}
            />

            {/* The Great Wave inside 'C' (Authentic Hokusai Wave Silhouette) */}
            <g transform="translate(10, 80)">
              {/* Wave Base & Swell */}
              <path
                d="M 12,110 
                   C 25,95 45,90 60,105 
                   C 75,118 90,85 85,60 
                   C 80,42 65,40 55,50 
                   C 48,58 52,68 45,72 
                   C 38,76 30,70 25,82 
                   C 18,92 12,105 12,110 Z"
                fill={waveColor}
              />
              {/* Wave Crest Claws & White Foam Droplets */}
              <path
                d="M 55,50 
                   C 60,35 75,36 82,46 
                   C 88,54 85,65 75,68 
                   C 68,70 60,62 55,50 Z"
                fill={foamColor}
              />
              <path
                d="M 42,65 
                   C 48,56 58,58 55,68 
                   C 52,74 46,75 42,65 Z"
                fill={foamColor}
              />
              <path
                d="M 28,78 
                   C 34,70 42,72 40,82 
                   C 36,88 30,86 28,78 Z"
                fill={foamColor}
              />
              {/* Foam Spray Specks */}
              <circle cx="88" cy="42" r="2.5" fill={foamColor} />
              <circle cx="94" cy="48" r="2" fill={foamColor} />
              <circle cx="78" cy="34" r="1.8" fill={foamColor} />
              <circle cx="68" cy="32" r="2.2" fill={foamColor} />

              {/* Lower Swirling Ocean Currents */}
              <path
                d="M 14,115 
                   C 35,130 65,135 85,120 
                   C 70,122 45,118 30,108 Z"
                fill={foamColor}
              />
            </g>
          </g>

          {/* --- [D] THE LETTER 'A' --- */}
          <g transform="translate(670, 240)">
            <text
              x="0"
              y="0"
              fill={primaryColor}
              fontFamily="'Times New Roman', 'Playfair Display', Georgia, serif"
              fontSize="185"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              A
            </text>
          </g>

          {/* =========================================================================
              3. HORIZONTAL RULES & THEME MOTTO ("ONE RIPPLE COUNTLESS ACTION")
              ========================================================================= */}
          <g transform="translate(310, 260)">
            
            {/* Top Rule above "ONE RIPPLE COUNTLESS ACTION" */}
            <line
              x1="0"
              y1="0"
              x2="465"
              y2="0"
              stroke={strokeColor}
              strokeWidth="2.5"
            />

            {/* "ONE RIPPLE COUNTLESS ACTION" */}
            <text
              x="232.5"
              y="22"
              textAnchor="middle"
              fill={primaryColor}
              fontFamily="'Times New Roman', 'Playfair Display', Georgia, serif"
              fontSize="16.5"
              fontWeight="900"
              letterSpacing="0.28em"
            >
              ONE RIPPLE COUNTLESS ACTION
            </text>

            {/* Second Rule below "ONE RIPPLE COUNTLESS ACTION" */}
            <line
              x1="0"
              y1="32"
              x2="465"
              y2="32"
              stroke={strokeColor}
              strokeWidth="2.5"
            />

            {/* =========================================================================
                4. PRESIDENT & ROTARACT CLUB OF SNS COLLEGE OF TECHNOLOGY
                ========================================================================= */}
            {showSubtitle && (
              <g transform="translate(0, 56)">
                {/* President Line */}
                <text
                  x="0"
                  y="0"
                  fill={primaryColor}
                  fontFamily="'Times New Roman', 'Playfair Display', Georgia, serif"
                  fontSize="19"
                  fontWeight="900"
                  letterSpacing="0.03em"
                >
                  Rtr. SMIYLA CHRISTY PRESIDENT (2026-27)
                </text>

                {/* Club Full Name Line */}
                <text
                  x="0"
                  y="26"
                  fill={primaryColor}
                  fontFamily="'Times New Roman', 'Playfair Display', Georgia, serif"
                  fontSize="16"
                  fontWeight="900"
                  letterSpacing="0.04em"
                >
                  ROTARACT CLUB OF SNS COLLEGE OF TECHNOLOGY
                </text>

                {/* Third Bottom Rule */}
                <line
                  x1="0"
                  y1="36"
                  x2="465"
                  y2="36"
                  stroke={strokeColor}
                  strokeWidth="2.5"
                />
              </g>
            )}

          </g>

        </g>
      </svg>
    </div>
  );
}

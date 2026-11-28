import React from 'react';

export const PinkRibbonBow: React.FC<{ className?: string }> = ({ className = 'w-12 h-8' }) => (
  <svg viewBox="0 0 120 72" fill="none" className={className} aria-hidden="true">
    {/* Left & right ribbon tails */}
    <path
      d="M52 38 L24 66 L37 64 L44 70 L58 42 Z"
      fill="#f472b6"
      opacity="0.88"
    />
    <path
      d="M68 38 L96 66 L83 64 L76 70 L62 42 Z"
      fill="#ec4899"
      opacity="0.85"
    />
    {/* Left bow loop */}
    <path
      d="M54 34 C34 10, 8 12, 12 34 C15 50, 42 48, 54 38 Z"
      fill="#fbcfe8"
      stroke="#f472b6"
      strokeWidth="2.5"
    />
    <path
      d="M49 34 C36 20, 20 22, 22 33 C24 41, 38 41, 49 36 Z"
      fill="#f9a8d4"
      opacity="0.6"
    />
    {/* Right bow loop */}
    <path
      d="M66 34 C86 10, 112 12, 108 34 C105 50, 78 48, 66 38 Z"
      fill="#fbcfe8"
      stroke="#f472b6"
      strokeWidth="2.5"
    />
    <path
      d="M71 34 C84 20, 100 22, 98 33 C96 41, 82 41, 71 36 Z"
      fill="#f9a8d4"
      opacity="0.6"
    />
    {/* Center knot */}
    <rect
      x="51"
      y="27"
      width="18"
      height="18"
      rx="7"
      fill="#f472b6"
      stroke="#fdf2f8"
      strokeWidth="2"
    />
  </svg>
);

export const GlowingHeartSvg: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="heartGlowGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#fbcfe8" />
        <stop offset="55%" stopColor="#f472b6" />
        <stop offset="100%" stopColor="#be185d" />
      </radialGradient>
    </defs>
    <path
      d="M32 54 C32 54 8 39 8 21.5 C8 14 14 8.5 21 8.5 C25.8 8.5 29.8 11.2 32 14.8 C34.2 11.2 38.2 8.5 43 8.5 C50 8.5 56 14 56 21.5 C56 39 32 54 32 54 Z"
      fill="url(#heartGlowGrad)"
    />
    <path
      d="M20 15 C16.5 16 14 19 14 23"
      stroke="#fff"
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity="0.65"
    />
  </svg>
);

export const CuteTeddyBear: React.FC<{
  className?: string;
  variant?: 'pink' | 'caramel';
  holdingHeart?: boolean;
}> = ({ className = 'w-28 h-28', variant = 'caramel', holdingHeart = true }) => {
  const fur = variant === 'pink' ? '#f9a8d4' : '#c68b59';
  const furDark = variant === 'pink' ? '#f472b6' : '#a46b3e';
  const innerEar = variant === 'pink' ? '#fdf2f8' : '#fbcfe8';
  const muzzle = variant === 'pink' ? '#fdf2f8' : '#f3d5b5';

  return (
    <svg viewBox="0 0 140 150" fill="none" className={className} aria-hidden="true">
      {/* Ears */}
      <circle cx="34" cy="34" r="18" fill={fur} />
      <circle cx="34" cy="34" r="10" fill={innerEar} />
      <circle cx="106" cy="34" r="18" fill={fur} />
      <circle cx="106" cy="34" r="10" fill={innerEar} />

      {/* Body */}
      <ellipse cx="70" cy="108" rx="34" ry="30" fill={furDark} />
      <ellipse cx="70" cy="110" rx="22" ry="20" fill={muzzle} opacity="0.7" />

      {/* Paws / Feet */}
      <ellipse cx="44" cy="134" rx="14" ry="10" fill={fur} />
      <ellipse cx="44" cy="134" rx="8" ry="5" fill={innerEar} />
      <ellipse cx="96" cy="134" rx="14" ry="10" fill={fur} />
      <ellipse cx="96" cy="134" rx="8" ry="5" fill={innerEar} />

      {/* Head */}
      <circle cx="70" cy="58" r="34" fill={fur} />

      {/* Cute bow on ear */}
      <path d="M98 18 L110 12 L108 24 Z" fill="#f472b6" />
      <path d="M114 20 L106 24 L118 28 Z" fill="#ec4899" />
      <circle cx="108" cy="21" r="3" fill="#fdf2f8" />

      {/* Muzzle */}
      <ellipse cx="70" cy="68" rx="15" ry="11.5" fill={muzzle} />
      {/* Nose */}
      <ellipse cx="70" cy="64" rx="5.5" ry="4" fill="#3b1d2e" />
      <path
        d="M70 68 V72 M64 73 Q70 77 76 73"
        stroke="#3b1d2e"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <circle cx="55" cy="53" r="4" fill="#23121c" />
      <circle cx="53.7" cy="51.5" r="1.4" fill="#ffffff" />
      <circle cx="85" cy="53" r="4" fill="#23121c" />
      <circle cx="83.7" cy="51.5" r="1.4" fill="#ffffff" />

      {/* Rosy cheeks */}
      <ellipse cx="45" cy="63" rx="6" ry="3.6" fill="#f472b6" opacity="0.55" />
      <ellipse cx="95" cy="63" rx="6" ry="3.6" fill="#f472b6" opacity="0.55" />

      {/* Arms */}
      <ellipse cx="36" cy="100" rx="12" ry="9" transform="rotate(-24 36 100)" fill={fur} />
      <ellipse cx="104" cy="100" rx="12" ry="9" transform="rotate(24 104 100)" fill={fur} />

      {/* Heart held in center */}
      {holdingHeart && (
        <path
          d="M70 123 C70 123 49 110 49 97.5 C49 91.5 54 87 59.5 87 C63.5 87 67.5 89.2 70 93 C72.5 89.2 76.5 87 80.5 87 C86 87 91 91.5 91 97.5 C91 110 70 123 70 123 Z"
          fill="#f472b6"
          stroke="#fdf2f8"
          strokeWidth="2"
        />
      )}
    </svg>
  );
};

export const FlowerSparkleAccent: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z"
      fill="#fbcfe8"
    />
  </svg>
);

export const TeddyCoupleArtwork: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 300 300" fill="none" className={className} aria-label="Cute teddy bears holding a glowing heart">
    <defs>
      <linearGradient id="puzzleBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1b0f18" />
        <stop offset="50%" stopColor="#2a1424" />
        <stop offset="100%" stopColor="#140a12" />
      </linearGradient>
      <radialGradient id="centerGlow" cx="50%" cy="48%" r="48%">
        <stop offset="0%" stopColor="rgba(244,114,182,0.35)" />
        <stop offset="100%" stopColor="rgba(244,114,182,0)" />
      </radialGradient>
    </defs>
    <rect width="300" height="300" fill="url(#puzzleBg)" />
    <circle cx="150" cy="145" r="120" fill="url(#centerGlow)" />

    {/* Little stars */}
    <path d="M46 52 L49 60 L57 63 L49 66 L46 74 L43 66 L35 63 L43 60 Z" fill="#fbcfe8" opacity="0.8" />
    <path d="M250 58 L252 64 L258 66 L252 68 L250 74 L248 68 L242 66 L248 64 Z" fill="#f9a8d4" opacity="0.8" />
    <path d="M150 32 L152 38 L158 40 L152 42 L150 48 L148 42 L142 40 L148 38 Z" fill="#fdf2f8" opacity="0.9" />

    {/* Left Teddy (Caramel) */}
    <circle cx="72" cy="108" r="15" fill="#c68b59" />
    <circle cx="72" cy="108" r="8" fill="#fbcfe8" />
    <circle cx="122" cy="108" r="15" fill="#c68b59" />
    <circle cx="122" cy="108" r="8" fill="#fbcfe8" />
    <ellipse cx="97" cy="186" rx="34" ry="34" fill="#a46b3e" />
    <circle cx="97" cy="134" r="31" fill="#c68b59" />
    <ellipse cx="97" cy="143" rx="13" ry="10" fill="#f3d5b5" />
    <ellipse cx="97" cy="139" rx="5" ry="3.5" fill="#3b1d2e" />
    <circle cx="84" cy="129" r="3.6" fill="#23121c" />
    <circle cx="110" cy="129" r="3.6" fill="#23121c" />
    <ellipse cx="75" cy="138" rx="5" ry="3" fill="#f472b6" opacity="0.5" />
    <ellipse cx="119" cy="138" rx="5" ry="3" fill="#f472b6" opacity="0.5" />

    {/* Right Teddy (Pastel Pink) */}
    <circle cx="178" cy="108" r="15" fill="#f9a8d4" />
    <circle cx="178" cy="108" r="8" fill="#fdf2f8" />
    <circle cx="228" cy="108" r="15" fill="#f9a8d4" />
    <circle cx="228" cy="108" r="8" fill="#fdf2f8" />
    <ellipse cx="203" cy="186" rx="34" ry="34" fill="#f472b6" />
    <circle cx="203" cy="134" r="31" fill="#f9a8d4" />
    <ellipse cx="203" cy="143" rx="13" ry="10" fill="#fdf2f8" />
    <ellipse cx="203" cy="139" rx="5" ry="3.5" fill="#3b1d2e" />
    <circle cx="190" cy="129" r="3.6" fill="#23121c" />
    <circle cx="216" cy="129" r="3.6" fill="#23121c" />
    <ellipse cx="181" cy="138" rx="5" ry="3" fill="#ec4899" opacity="0.45" />
    <ellipse cx="225" cy="138" rx="5" ry="3" fill="#ec4899" opacity="0.45" />

    {/* Shared Glowing Pink Heart */}
    <path
      d="M150 202 C150 202 119 182 119 162 C119 152 127 145 136 145 C142 145 147 148.5 150 153.5 C153 148.5 158 145 164 145 C173 145 181 152 181 162 C181 182 150 202 150 202 Z"
      fill="#f472b6"
      stroke="#fdf2f8"
      strokeWidth="3"
    />

    {/* Ribbon Banner Bottom */}
    <rect x="64" y="236" width="172" height="32" rx="16" fill="#160c14" stroke="#f9a8d4" strokeWidth="1.5" />
    <text
      x="150"
      y="256"
      textAnchor="middle"
      fill="#fbcfe8"
      fontSize="13"
      fontFamily="Georgia, serif"
      letterSpacing="1.5"
    >
      PRIYANSH &amp; ISHIKA ♡
    </text>
  </svg>
);

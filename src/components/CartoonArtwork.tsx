import { useState } from 'react';
import type { CartoonShow } from '../data/cartoons';

interface CartoonArtworkProps {
  show: CartoonShow;
  className?: string;
}

/** Custom original cartoon-style SVG illustrations for shows without a generated bitmap slot */
function OriginalCartoonSvg({ showId }: { showId: string }) {
  switch (showId) {
    case 'doraemon':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="sky-dora" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8EE2FF" />
              <stop offset="65%" stopColor="#D6F4FF" />
              <stop offset="100%" stopColor="#FFF5D6" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sky-dora)" />
          {/* Pastel Rainbow */}
          <path d="M-20 265 Q200 10 420 265" fill="none" stroke="#FF9EC4" strokeWidth="14" opacity="0.7" />
          <path d="M-20 279 Q200 24 420 279" fill="none" stroke="#FFE066" strokeWidth="14" opacity="0.7" />
          <path d="M-20 293 Q200 38 420 293" fill="none" stroke="#99E9B7" strokeWidth="14" opacity="0.7" />
          {/* Fluffy Clouds */}
          <g fill="#FFFFFF" stroke="#223557" strokeWidth="2.5">
            <path d="M25 245 Q25 220 52 220 Q62 198 92 204 Q118 208 118 232 Q132 232 132 248 Q132 260 112 260 L38 260 Q25 260 25 245Z" />
            <path d="M268 230 Q268 208 292 208 Q304 185 335 190 Q360 194 362 218 Q380 220 380 238 Q380 252 355 252 L285 252 Q268 252 268 230Z" />
          </g>
          {/* Floating Stars */}
          <g fill="#FFD43B" stroke="#223557" strokeWidth="2">
            <path d="M62 62 l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" />
            <path d="M332 76 l4 9 10 1-8 6 2 10-8-5-8 5 2-10-8-6 10-1z" />
            <circle cx="96" cy="118" r="5" fill="#FF87B7" />
            <circle cx="305" cy="138" r="6" fill="#A5F3FC" />
          </g>
          {/* Flying Blue Robot Helper Cat */}
          <g transform="translate(200, 152)">
            {/* Propeller Hat */}
            <rect x="-5" y="-88" width="10" height="22" rx="4" fill="#FFD43B" stroke="#223557" strokeWidth="3" />
            <ellipse cx="0" cy="-90" rx="44" ry="7" fill="#FFF3BF" stroke="#223557" strokeWidth="3" />
            {/* Body */}
            <ellipse cx="0" cy="48" rx="46" ry="44" fill="#1FA2FF" stroke="#223557" strokeWidth="3.5" />
            <ellipse cx="0" cy="50" rx="34" ry="30" fill="#FFFFFF" stroke="#223557" strokeWidth="2.8" />
            {/* Pocket */}
            <path d="M-22 48 L22 48 A22 22 0 0 1 -22 48Z" fill="#E6F6FF" stroke="#223557" strokeWidth="2.5" />
            {/* Arms */}
            <ellipse cx="-52" cy="36" rx="18" ry="11" transform="rotate(-22 -52 36)" fill="#1FA2FF" stroke="#223557" strokeWidth="3" />
            <circle cx="-67" cy="29" r="10" fill="#FFFFFF" stroke="#223557" strokeWidth="2.8" />
            <ellipse cx="52" cy="32" rx="18" ry="11" transform="rotate(24 52 32)" fill="#1FA2FF" stroke="#223557" strokeWidth="3" />
            <circle cx="67" cy="24" r="10" fill="#FFFFFF" stroke="#223557" strokeWidth="2.8" />
            {/* Feet */}
            <ellipse cx="-24" cy="88" rx="18" ry="10" fill="#FFFFFF" stroke="#223557" strokeWidth="3" />
            <ellipse cx="24" cy="88" rx="18" ry="10" fill="#FFFFFF" stroke="#223557" strokeWidth="3" />
            {/* Head */}
            <circle cx="0" cy="-14" r="56" fill="#1FA2FF" stroke="#223557" strokeWidth="3.5" />
            <ellipse cx="0" cy="-3" rx="46" ry="41" fill="#FFFFFF" stroke="#223557" strokeWidth="2.8" />
            {/* Eyes */}
            <ellipse cx="-14" cy="-26" rx="12" ry="15" fill="#FFFFFF" stroke="#223557" strokeWidth="2.8" />
            <ellipse cx="14" cy="-26" rx="12" ry="15" fill="#FFFFFF" stroke="#223557" strokeWidth="2.8" />
            <circle cx="-10" cy="-23" r="4.5" fill="#223557" />
            <circle cx="10" cy="-23" r="4.5" fill="#223557" />
            <circle cx="-9" cy="-25" r="1.8" fill="#FFFFFF" />
            <circle cx="11" cy="-25" r="1.8" fill="#FFFFFF" />
            {/* Cheeks & Nose */}
            <ellipse cx="-30" cy="-6" rx="8" ry="5" fill="#FFA8C5" opacity="0.7" />
            <ellipse cx="30" cy="-6" rx="8" ry="5" fill="#FFA8C5" opacity="0.7" />
            <circle cx="0" cy="-11" r="8" fill="#FF5964" stroke="#223557" strokeWidth="2.5" />
            <circle cx="-2.5" cy="-13.5" r="2.2" fill="#FFFFFF" />
            {/* Smile */}
            <line x1="0" y1="-3" x2="0" y2="12" stroke="#223557" strokeWidth="2.5" />
            <path d="M-24 10 Q0 30 24 10" fill="none" stroke="#223557" strokeWidth="2.8" strokeLinecap="round" />
            {/* Whiskers */}
            <g stroke="#223557" strokeWidth="2.2" strokeLinecap="round">
              <line x1="-18" y1="-2" x2="-46" y2="-8" />
              <line x1="-18" y1="5" x2="-48" y2="5" />
              <line x1="-18" y1="12" x2="-44" y2="18" />
              <line x1="18" y1="-2" x2="46" y2="-8" />
              <line x1="18" y1="5" x2="48" y2="5" />
              <line x1="18" y1="12" x2="44" y2="18" />
            </g>
            {/* Collar & Bell */}
            <rect x="-36" y="28" width="72" height="10" rx="5" fill="#FF5964" stroke="#223557" strokeWidth="2.6" />
            <circle cx="0" cy="39" r="10" fill="#FFD43B" stroke="#223557" strokeWidth="2.6" />
            <line x1="-7" y1="37" x2="7" y2="37" stroke="#223557" strokeWidth="2" />
            <circle cx="0" cy="42" r="2.2" fill="#223557" />
          </g>
        </svg>
      );

    case 'motu-patlu':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="sky-mp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFC2D4" />
              <stop offset="60%" stopColor="#FFE5EC" />
              <stop offset="100%" stopColor="#FFF6CC" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sky-mp)" />
          <circle cx="330" cy="60" r="34" fill="#FFD43B" stroke="#2A2038" strokeWidth="3" />
          <path d="M0 232 Q120 205 240 232 T400 228 L400 300 L0 300Z" fill="#95D5B2" stroke="#2A2038" strokeWidth="3" />
          {/* Tall Friend */}
          <g transform="translate(248, 165)">
            <rect x="-24" y="22" width="48" height="68" rx="18" fill="#FFD43B" stroke="#2A2038" strokeWidth="3" />
            <circle cx="0" cy="-18" r="30" fill="#F8D2B0" stroke="#2A2038" strokeWidth="3" />
            <circle cx="-12" cy="-20" r="8" fill="#FFFFFF" stroke="#2A2038" strokeWidth="2.5" />
            <circle cx="12" cy="-20" r="8" fill="#FFFFFF" stroke="#2A2038" strokeWidth="2.5" />
            <line x1="-4" y1="-20" x2="4" y2="-20" stroke="#2A2038" strokeWidth="2.5" />
            <circle cx="-12" cy="-20" r="3" fill="#2A2038" />
            <circle cx="12" cy="-20" r="3" fill="#2A2038" />
            <path d="M-10 -2 Q0 8 10 -2" fill="none" stroke="#2A2038" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M-26 -30 Q0 -58 26 -30" fill="#3D2B1F" stroke="#2A2038" strokeWidth="2.8" />
          </g>
          {/* Jolly Round Friend */}
          <g transform="translate(136, 178)">
            <ellipse cx="0" cy="40" rx="52" ry="48" fill="#FF5D8F" stroke="#2A2038" strokeWidth="3.2" />
            <rect x="-46" y="42" width="92" height="10" rx="4" fill="#2A2038" />
            <circle cx="0" cy="-22" r="38" fill="#F5C396" stroke="#2A2038" strokeWidth="3.2" />
            <circle cx="-12" cy="-26" r="5" fill="#2A2038" />
            <circle cx="12" cy="-26" r="5" fill="#2A2038" />
            <path d="M-22 -8 Q-10 -18 0 -8 Q10 -18 22 -8" fill="#3D2B1F" stroke="#2A2038" strokeWidth="2.2" />
            <path d="M-12 -1 Q0 12 12 -1" fill="#FFFFFF" stroke="#2A2038" strokeWidth="2.5" />
            <path d="M-30 -45 Q-8 -65 18 -46" fill="#3D2B1F" stroke="#2A2038" strokeWidth="2.8" />
          </g>
          {/* Yummy Samosa Plate */}
          <g transform="translate(200, 250)">
            <ellipse cx="0" cy="14" rx="54" ry="12" fill="#FFFFFF" stroke="#2A2038" strokeWidth="2.8" />
            <path d="M-32 10 L-8 -22 L12 10 Z" fill="#F4A261" stroke="#2A2038" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M-2 10 L20 -20 L38 10 Z" fill="#E9C46A" stroke="#2A2038" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M-16 -24 Q-20 -36 -14 -44" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M18 -26 Q22 -38 16 -46" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'oggy':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="400" height="300" fill="#FFD6E8" />
          {/* Pastel checkered floor */}
          <rect x="0" y="218" width="400" height="82" fill="#A8E6CF" />
          <path d="M0 218 L400 218" stroke="#1E3148" strokeWidth="3" />
          <rect x="44" y="42" width="110" height="86" rx="14" fill="#D8F3FF" stroke="#1E3148" strokeWidth="3" />
          <line x1="99" y1="42" x2="99" y2="128" stroke="#1E3148" strokeWidth="2.5" />
          {/* Cheerful Blue Cat */}
          <g transform="translate(185, 165)">
            <ellipse cx="0" cy="40" rx="46" ry="52" fill="#4FC3F7" stroke="#1E3148" strokeWidth="3.2" />
            <ellipse cx="0" cy="46" rx="28" ry="34" fill="#E1F5FE" stroke="#1E3148" strokeWidth="2.2" />
            <circle cx="0" cy="-22" r="46" fill="#4FC3F7" stroke="#1E3148" strokeWidth="3.2" />
            <polygon points="-38,-48 -24,-84 -6,-58" fill="#4FC3F7" stroke="#1E3148" strokeWidth="3" />
            <polygon points="38,-48 24,-84 6,-58" fill="#4FC3F7" stroke="#1E3148" strokeWidth="3" />
            <ellipse cx="-14" cy="-28" rx="11" ry="15" fill="#A7F3D0" stroke="#1E3148" strokeWidth="2.6" />
            <ellipse cx="14" cy="-28" rx="11" ry="15" fill="#A7F3D0" stroke="#1E3148" strokeWidth="2.6" />
            <circle cx="-12" cy="-28" r="4" fill="#1E3148" />
            <circle cx="12" cy="-28" r="4" fill="#1E3148" />
            <ellipse cx="0" cy="-8" rx="16" ry="12" fill="#FF4D6D" stroke="#1E3148" strokeWidth="2.8" />
            <circle cx="-5" cy="-12" r="3" fill="#FFFFFF" />
            <path d="M-24 12 Q0 28 24 12" fill="none" stroke="#1E3148" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          {/* Three silly colorful bugs peeking */}
          <g transform="translate(310, 128)" stroke="#1E3148" strokeWidth="2.5">
            <ellipse cx="0" cy="0" rx="14" ry="20" fill="#845EF7" />
            <circle cx="-5" cy="-6" r="5" fill="#FFF3BF" />
            <circle cx="5" cy="-6" r="5" fill="#FFF3BF" />
            <circle cx="-5" cy="-6" r="2" fill="#1E3148" />
            <circle cx="5" cy="-6" r="2" fill="#1E3148" />
            <line x1="-6" y1="-18" x2="-14" y2="-32" />
            <line x1="6" y1="-18" x2="14" y2="-32" />
          </g>
          <g transform="translate(342, 180)" stroke="#1E3148" strokeWidth="2.5">
            <ellipse cx="0" cy="0" rx="13" ry="18" fill="#51CF66" />
            <circle cx="-4" cy="-5" r="4.5" fill="#FFFFFF" />
            <circle cx="4" cy="-5" r="4.5" fill="#FFFFFF" />
            <circle cx="-4" cy="-5" r="2" fill="#1E3148" />
            <circle cx="4" cy="-5" r="2" fill="#1E3148" />
          </g>
          <g transform="translate(76, 198)" stroke="#1E3148" strokeWidth="2.5">
            <ellipse cx="0" cy="0" rx="12" ry="17" fill="#FF922B" />
            <circle cx="-4" cy="-5" r="4" fill="#FFFFFF" />
            <circle cx="4" cy="-5" r="4" fill="#FFFFFF" />
            <circle cx="-4" cy="-5" r="1.8" fill="#1E3148" />
            <circle cx="4" cy="-5" r="1.8" fill="#1E3148" />
          </g>
        </svg>
      );

    case 'pokemon':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="sky-poke" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#72EFDD" />
              <stop offset="55%" stopColor="#E9FCE9" />
              <stop offset="100%" stopColor="#FFF3BF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sky-poke)" />
          <path d="M0 222 Q100 185 210 220 T400 212 L400 300 L0 300Z" fill="#74C69D" stroke="#223328" strokeWidth="3" />
          {/* Cute Lightning Sparks */}
          <g fill="#FFE066" stroke="#223328" strokeWidth="2.5" strokeLinejoin="round">
            <polygon points="82,78 66,112 80,112 72,138 98,100 84,100" />
            <polygon points="318,70 304,98 316,98 309,120 332,88 320,88" />
          </g>
          {/* Red & White Adventure Sphere */}
          <g transform="translate(88, 224)" stroke="#223328" strokeWidth="3">
            <circle cx="0" cy="0" r="24" fill="#FFFFFF" />
            <path d="M-24 0 A24 24 0 0 1 24 0 Z" fill="#FF595E" />
            <line x1="-24" y1="0" x2="24" y2="0" />
            <circle cx="0" cy="0" r="7" fill="#FFFFFF" />
          </g>
          {/* Cheerful Yellow Electric Buddy */}
          <g transform="translate(210, 165)">
            {/* Lightning Tail */}
            <path d="M36 42 L68 24 L54 14 L88 -10 L62 -6 L74 -26 L44 4 Z" fill="#FFD43B" stroke="#223328" strokeWidth="3" strokeLinejoin="round" />
            {/* Ears */}
            <path d="M-28 -44 L-58 -96 L-12 -58 Z" fill="#FFD43B" stroke="#223328" strokeWidth="3" strokeLinejoin="round" />
            <path d="M-47 -76 L-58 -96 L-39 -82 Z" fill="#223328" />
            <path d="M28 -44 L58 -96 L12 -58 Z" fill="#FFD43B" stroke="#223328" strokeWidth="3" strokeLinejoin="round" />
            <path d="M47 -76 L58 -96 L39 -82 Z" fill="#223328" />
            {/* Body & Head */}
            <ellipse cx="0" cy="36" rx="44" ry="42" fill="#FFD43B" stroke="#223328" strokeWidth="3.2" />
            <circle cx="0" cy="-18" r="44" fill="#FFD43B" stroke="#223328" strokeWidth="3.2" />
            <circle cx="-16" cy="-26" r="7" fill="#223328" />
            <circle cx="16" cy="-26" r="7" fill="#223328" />
            <circle cx="-14" cy="-28" r="2.6" fill="#FFFFFF" />
            <circle cx="18" cy="-28" r="2.6" fill="#FFFFFF" />
            <circle cx="-29" cy="-8" r="9.5" fill="#FF6B6B" stroke="#223328" strokeWidth="2.2" />
            <circle cx="29" cy="-8" r="9.5" fill="#FF6B6B" stroke="#223328" strokeWidth="2.2" />
            <circle cx="0" cy="-14" r="3" fill="#223328" />
            <path d="M-12 -2 Q-6 5 0 -2 Q6 5 12 -2" fill="none" stroke="#223328" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'mr-bean':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="400" height="300" fill="#D3F9D8" />
          <path d="M0 215 L400 215 L400 300 L0 300Z" fill="#B2F2BB" stroke="#1E3528" strokeWidth="3" />
          {/* Tiny Lime Classic Car */}
          <g transform="translate(82, 198)" stroke="#1E3528" strokeWidth="2.8">
            <path d="M-56 18 L-48 -14 L18 -14 L34 6 L56 10 L56 26 L-56 26 Z" fill="#C0EB75" strokeLinejoin="round" />
            <rect x="-38" y="-8" width="46" height="14" rx="4" fill="#D0EBFF" />
            <circle cx="-32" cy="26" r="12" fill="#495057" />
            <circle cx="32" cy="26" r="12" fill="#495057" />
          </g>
          {/* Goofy Friendly Neighbor */}
          <g transform="translate(226, 152)">
            <rect x="-34" y="34" width="68" height="72" rx="18" fill="#8D6E63" stroke="#1E3528" strokeWidth="3" />
            <polygon points="-8,34 8,34 12,80 0,94 -12,80" fill="#E03131" stroke="#1E3528" strokeWidth="2.2" />
            <ellipse cx="0" cy="-16" rx="34" ry="44" fill="#F6C8A4" stroke="#1E3528" strokeWidth="3" />
            <path d="M-32 -30 Q-10 -68 28 -44 Q38 -32 32 -16" fill="#3D2B1F" stroke="#1E3528" strokeWidth="2.6" />
            <rect x="-24" y="-34" width="18" height="6" rx="3" fill="#3D2B1F" />
            <rect x="6" y="-34" width="18" height="6" rx="3" fill="#3D2B1F" />
            <circle cx="-12" cy="-20" r="5" fill="#1E3528" />
            <circle cx="12" cy="-20" r="5" fill="#1E3528" />
            <ellipse cx="0" cy="-4" rx="7" ry="10" fill="#EBB088" stroke="#1E3528" strokeWidth="2.2" />
            <path d="M-16 14 Q0 28 16 12" fill="none" stroke="#1E3528" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          {/* Cute Brown Teddy */}
          <g transform="translate(320, 198)" stroke="#1E3528" strokeWidth="2.5">
            <circle cx="-14" cy="-34" r="9" fill="#A06B3E" />
            <circle cx="14" cy="-34" r="9" fill="#A06B3E" />
            <ellipse cx="0" cy="14" rx="22" ry="26" fill="#A06B3E" />
            <circle cx="0" cy="-18" r="20" fill="#A06B3E" />
            <circle cx="-7" cy="-20" r="3" fill="#1E3528" />
            <circle cx="7" cy="-20" r="3" fill="#1E3528" />
            <circle cx="0" cy="-12" r="4" fill="#3D2B1F" />
          </g>
        </svg>
      );

    case 'jungle-book':
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="sky-jb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#96F2D7" />
              <stop offset="65%" stopColor="#D3F9D8" />
              <stop offset="100%" stopColor="#FFE8A3" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sky-jb)" />
          {/* Lush Jungle Canopy */}
          <path d="M0 0 L400 0 L400 58 Q330 85 260 52 Q180 90 110 48 Q45 80 0 54 Z" fill="#2F9E44" stroke="#183620" strokeWidth="3" />
          <path d="M0 232 Q130 198 250 234 T400 220 L400 300 L0 300Z" fill="#51CF66" stroke="#183620" strokeWidth="3" />
          {/* Hanging Vine */}
          <path d="M92 40 Q120 140 82 220" fill="none" stroke="#2B8A3E" strokeWidth="6" strokeLinecap="round" />
          {/* Friendly Big Bear */}
          <g transform="translate(262, 166)" stroke="#183620" strokeWidth="3">
            <circle cx="-30" cy="-58" r="14" fill="#6C757D" />
            <circle cx="30" cy="-58" r="14" fill="#6C757D" />
            <ellipse cx="0" cy="26" rx="58" ry="62" fill="#6C757D" />
            <ellipse cx="0" cy="34" rx="34" ry="42" fill="#CED4DA" />
            <circle cx="0" cy="-32" r="42" fill="#6C757D" />
            <ellipse cx="0" cy="-18" rx="22" ry="16" fill="#DEE2E6" />
            <circle cx="-13" cy="-38" r="5" fill="#183620" />
            <circle cx="13" cy="-38" r="5" fill="#183620" />
            <circle cx="0" cy="-22" r="6" fill="#183620" />
            <path d="M-14 -12 Q0 -2 14 -12" fill="none" strokeLinecap="round" />
          </g>
          {/* Cheerful Jungle Boy */}
          <g transform="translate(132, 186)" stroke="#183620" strokeWidth="3">
            <ellipse cx="0" cy="36" rx="22" ry="30" fill="#E6A972" />
            <path d="M-24 44 L24 44 L20 66 L-20 66 Z" fill="#FF6B6B" />
            <circle cx="0" cy="-14" r="30" fill="#E6A972" />
            <path d="M-30 -20 Q-18 -56 26 -42 Q38 -32 30 -16 Z" fill="#212529" />
            <circle cx="-10" cy="-14" r="4" fill="#183620" />
            <circle cx="10" cy="-14" r="4" fill="#183620" />
            <path d="M-10 -2 Q0 8 10 -2" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
}

export function CartoonArtwork({ show, className = '' }: CartoonArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (show.imageUrl && !imgError) {
    return (
      <img
        src={show.imageUrl}
        alt={`${show.name} cartoon illustration`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`w-full h-full ${className}`}>
      <OriginalCartoonSvg showId={show.id} />
    </div>
  );
}

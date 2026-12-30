import { Music, Volume2, VolumeX } from 'lucide-react';

interface TomJerryChaseTrackProps {
  musicOn: boolean;
  onToggleMusic: () => void;
  sfxOn: boolean;
  onToggleSfx: () => void;
}

export function TomJerryChaseTrack({
  musicOn,
  onToggleMusic,
  sfxOn,
  onToggleSfx,
}: TomJerryChaseTrackProps) {
  return (
    <div
      className="relative w-full h-[108px] sm:h-[126px] overflow-hidden rounded-b-[1.9rem] border-t border-[#CBE4FC] dark:border-[#2C4273] bg-gradient-to-b from-[#DFF4FF] via-[#FFF9E3] to-[#C8F2C4] dark:from-[#122248] dark:via-[#192852] dark:to-[#13323B] select-none"
    >
      {/* Distant rolling cartoon hills */}
      <svg
        viewBox="0 0 1200 130"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0 100 Q180 58 360 94 T720 88 T1080 96 T1200 84 L1200 130 L0 130 Z"
          className="fill-[#A7E6A8]/70 dark:fill-[#1D4B4A]/70"
        />
        <path
          d="M0 108 L1200 108 L1200 130 L0 130 Z"
          className="fill-[#F9DFAD] dark:fill-[#2B3552]"
        />
        {/* Wooden floor / garden path dashes */}
        <g className="stroke-[#E3B778] dark:stroke-[#3D4B70]" strokeWidth="3" strokeDasharray="24 22">
          <line x1="0" y1="118" x2="1200" y2="118" />
        </g>
      </svg>

      {/* Cute little cartoon flowers along the track */}
      <div className="pointer-events-none absolute bottom-[18px] left-[8%] w-5 h-5 rounded-full bg-[#FF99C8] border-2 border-[#182542]/20" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[18px] left-[36%] w-4 h-4 rounded-full bg-[#FFE066] border-2 border-[#182542]/20" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[18px] right-[26%] w-5 h-5 rounded-full bg-[#C4B5FD] border-2 border-[#182542]/20" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[18px] right-[7%] w-4 h-4 rounded-full bg-[#FF99C8] border-2 border-[#182542]/20" aria-hidden="true" />

      {/* Moving Chase Group: Jerry (front, holding cheese) + Dust + Tom (chasing right behind!) */}
      <div
        className="pointer-events-none absolute bottom-[10px] left-0 flex items-end animate-chase-across will-change-transform"
        aria-hidden="true"
      >
        {/* Tom-inspired Blue Cat Chasing */}
        <div className="relative mr-[-8px] sm:mr-[6px] animate-sprint-bounce">
          {/* Speed lines behind Tom */}
          <svg
            className="hidden sm:block absolute -left-12 top-5 w-14 h-12 text-[#0EA5E9]/65 dark:text-[#7DD3FC]/60"
            viewBox="0 0 60 48"
            fill="none"
          >
            <path d="M6 12 H48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 24 H54" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M4 36 H42" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>

          {/* Animated dust puff behind Tom */}
          <span className="absolute -left-6 bottom-1 w-7 h-7 rounded-full bg-white/90 border border-[#CBD5E1] animate-puff" />
          <span
            className="absolute -left-11 bottom-3 w-5 h-5 rounded-full bg-white/80 border border-[#CBD5E1] animate-puff"
            style={{ animationDelay: '0.2s' }}
          />

          <svg viewBox="0 0 132 104" className="w-[104px] sm:w-[126px] h-auto drop-shadow-sm">
            {/* Fluffy curved tail */}
            <path
              d="M28 58 Q4 44 10 22 Q14 10 22 20 Q20 34 34 48"
              fill="#607DA8"
              stroke="#182542"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M12 20 Q16 11 22 20 Q20 26 14 25 Z" fill="#FFFFFF" />

            {/* Back running leg */}
            <g className="origin-[52px_68px] animate-leg-swing-a">
              <path d="M52 66 L30 88 L22 86" fill="none" stroke="#607DA8" strokeWidth="11" strokeLinecap="round" />
              <ellipse cx="22" cy="88" rx="10" ry="6" fill="#FFFFFF" stroke="#182542" strokeWidth="2.5" />
            </g>

            {/* Front running leg */}
            <g className="origin-[74px_66px] animate-leg-swing-b">
              <path d="M74 66 L94 88 L104 86" fill="none" stroke="#607DA8" strokeWidth="11" strokeLinecap="round" />
              <ellipse cx="105" cy="86" rx="10" ry="6" fill="#FFFFFF" stroke="#182542" strokeWidth="2.5" />
            </g>

            {/* Leaning sprinting body */}
            <ellipse
              cx="60"
              cy="56"
              rx="28"
              ry="19"
              transform="rotate(-14 60 56)"
              fill="#607DA8"
              stroke="#182542"
              strokeWidth="3"
            />
            <ellipse
              cx="66"
              cy="60"
              rx="16"
              ry="10"
              transform="rotate(-14 66 60)"
              fill="#EDF4FF"
            />

            {/* Outstretched reaching paw trying to grab Jerry */}
            <g className="origin-[76px_46px] animate-arm-reach">
              <path d="M76 48 L112 38" stroke="#607DA8" strokeWidth="10" strokeLinecap="round" />
              <circle cx="116" cy="37" r="9" fill="#FFFFFF" stroke="#182542" strokeWidth="2.6" />
              <path d="M122 33 L127 31 M123 38 L128 38" stroke="#182542" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Expressive Cat Head */}
            <g transform="translate(88, 28) rotate(8)">
              <polygon points="-16,-16 -22,-34 -4,-22" fill="#607DA8" stroke="#182542" strokeWidth="2.8" strokeLinejoin="round" />
              <polygon points="-14,-18 -18,-28 -8,-21" fill="#F9A8D4" />
              <polygon points="4,-18 14,-36 18,-14" fill="#607DA8" stroke="#182542" strokeWidth="2.8" strokeLinejoin="round" />
              <polygon points="8,-18 13,-29 15,-16" fill="#F9A8D4" />

              <ellipse cx="0" cy="0" rx="23" ry="20" fill="#607DA8" stroke="#182542" strokeWidth="3" />
              <ellipse cx="6" cy="6" rx="16" ry="12" fill="#FFFFFF" />

              <ellipse cx="2" cy="-5" rx="6.5" ry="8" fill="#FFFBEB" stroke="#182542" strokeWidth="2.2" />
              <ellipse cx="14" cy="-5" rx="6" ry="7.5" fill="#FFFBEB" stroke="#182542" strokeWidth="2.2" />
              <circle cx="4.5" cy="-4" r="2.8" fill="#182542" />
              <circle cx="16.2" cy="-4" r="2.6" fill="#182542" />

              <path d="M-4 -14 L7 -11 M10 -11 L20 -14" stroke="#182542" strokeWidth="2.6" strokeLinecap="round" />

              <ellipse cx="14" cy="3" rx="4.5" ry="3.2" fill="#F43F5E" stroke="#182542" strokeWidth="1.8" />
              <path d="M4 9 Q13 18 20 8" fill="#FF8FA3" stroke="#182542" strokeWidth="2.2" strokeLinecap="round" />

              <path d="M-10 4 L-26 1 M-10 8 L-26 10" stroke="#182542" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        {/* Tiny Gap with Twinkling Chase Star */}
        <div className="relative w-12 sm:w-20 h-16 flex items-center justify-center shrink-0">
          <svg
            className="w-6 h-6 text-[#F59E0B] animate-twinkle"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
          </svg>
          <span
            className="absolute bottom-2 left-2 w-5 h-5 rounded-full bg-white/90 border border-[#E2E8F0] animate-puff"
            style={{ animationDelay: '0.1s' }}
          />
        </div>

        {/* Jerry-inspired Clever Mouse Sprinting with Golden Cheese */}
        <div className="relative animate-sprint-bounce-fast">
          <svg viewBox="0 0 100 76" className="w-[74px] sm:w-[90px] h-auto drop-shadow-sm">
            <path
              d="M22 48 Q4 44 8 28 Q12 18 4 14"
              fill="none"
              stroke="#9C6644"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            <g className="origin-[38px_52px] animate-leg-swing-b">
              <path d="M38 52 L24 68" stroke="#9C6644" strokeWidth="6.5" strokeLinecap="round" />
            </g>
            <g className="origin-[48px_52px] animate-leg-swing-a">
              <path d="M48 52 L64 68" stroke="#9C6644" strokeWidth="6.5" strokeLinecap="round" />
            </g>

            <ellipse
              cx="40"
              cy="44"
              rx="18"
              ry="13"
              transform="rotate(-12 40 44)"
              fill="#B07D52"
              stroke="#182542"
              strokeWidth="2.8"
            />
            <ellipse cx="44" cy="48" rx="10" ry="6" fill="#E6CCB2" />

            <g transform="translate(60, 26) rotate(10)">
              <polygon points="0,24 30,24 22,-4" fill="#FFD43B" stroke="#182542" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="15" cy="14" r="3.5" fill="#E6A800" />
              <circle cx="21" cy="7" r="2.2" fill="#E6A800" />
              <circle cx="9" cy="19" r="2" fill="#E6A800" />
            </g>

            <path d="M48 42 L66 38" stroke="#B07D52" strokeWidth="6" strokeLinecap="round" />

            <g transform="translate(52, 22)">
              <circle cx="-11" cy="-12" r="10.5" fill="#B07D52" stroke="#182542" strokeWidth="2.6" />
              <circle cx="-11" cy="-12" r="6" fill="#F9A8D4" />
              <circle cx="8" cy="-11" r="10.5" fill="#B07D52" stroke="#182542" strokeWidth="2.6" />
              <circle cx="8" cy="-11" r="6" fill="#F9A8D4" />

              <ellipse cx="0" cy="2" rx="15" ry="13.5" fill="#B07D52" stroke="#182542" strokeWidth="2.8" />
              <ellipse cx="5" cy="6" rx="9" ry="7" fill="#E6CCB2" />

              <circle cx="-3" cy="-1" r="3.8" fill="#FFFFFF" stroke="#182542" strokeWidth="1.8" />
              <circle cx="-4" cy="-1" r="1.8" fill="#182542" />
              <circle cx="6" cy="-1" r="3.8" fill="#FFFFFF" stroke="#182542" strokeWidth="1.8" />
              <circle cx="5" cy="-1" r="1.8" fill="#182542" />

              <circle cx="11" cy="3" r="3" fill="#182542" />
              <path d="M0 8 Q5 14 11 8" fill="none" stroke="#182542" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      </div>

      {/* Compact Music & Sound Icon Toggles inside the animated chase track */}
      <div className="absolute top-2.5 right-3 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={musicOn}
          aria-label={musicOn ? 'Turn background music off' : 'Turn background music on'}
          title={musicOn ? 'Music: On' : 'Music: Off'}
          className={`relative w-9 h-9 rounded-full flex items-center justify-center border shadow-sm transition-all hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899] ${
            musicOn
              ? 'bg-[#FFE3EC]/95 border-[#F9A8D4] text-[#BE185D] dark:bg-[#581C3E]/90 dark:border-[#EC4899] dark:text-[#F9A8D4]'
              : 'bg-white/88 border-[#CBE4FC] text-[#64748B] dark:bg-[#0D152B]/80 dark:border-[#2C4273] dark:text-[#94A3B8]'
          }`}
        >
          <Music className="w-4 h-4" aria-hidden="true" />
          {!musicOn && (
            <span
              className="absolute w-5 h-[2px] bg-[#64748B] dark:bg-[#94A3B8] rotate-45 rounded-full pointer-events-none"
              aria-hidden="true"
            />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleSfx}
          aria-pressed={sfxOn}
          aria-label={sfxOn ? 'Turn click sounds off' : 'Turn click sounds on'}
          title={sfxOn ? 'Sounds: On' : 'Sounds: Off'}
          className={`w-9 h-9 rounded-full flex items-center justify-center border shadow-sm transition-all hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
            sfxOn
              ? 'bg-[#E0F2FE]/95 border-[#7DD3FC] text-[#0369A1] dark:bg-[#143656]/90 dark:border-[#38BDF8] dark:text-[#7DD3FC]'
              : 'bg-white/88 border-[#CBE4FC] text-[#64748B] dark:bg-[#0D152B]/80 dark:border-[#2C4273] dark:text-[#94A3B8]'
          }`}
        >
          {sfxOn ? (
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

import { Play, Compass, Sparkles } from 'lucide-react';
import { HERO_CHASE_IMAGE } from '../data/cartoons';
import { soundEngine } from '../utils/soundEngine';
import { TomJerryChaseTrack } from './TomJerryChaseTrack';

interface HeroSectionProps {
  onWatchNow: () => void;
  onExplore: () => void;
  musicOn: boolean;
  onToggleMusic: () => void;
  sfxOn: boolean;
  onToggleSfx: () => void;
}

export function HeroSection({
  onWatchNow,
  onExplore,
  musicOn,
  onToggleMusic,
  sfxOn,
  onToggleSfx,
}: HeroSectionProps) {
  return (
    <section id="home" className="relative z-10 pt-5 pb-10 sm:pt-7 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Upgraded Split Showcase Hero + Live Animated Tom & Jerry Chase Track */}
        <div className="relative overflow-hidden rounded-[2.25rem] border border-[#CFE4FB] dark:border-[#2B4073] bg-gradient-to-br from-[#F4FAFF] via-[#FFF6FA] to-[#FFF9E0] dark:from-[#121D3D] dark:via-[#172148] dark:to-[#1F244D] toon-shadow">
          {/* Decorative soft floating clouds in upper hero sky */}
          <svg
            className="hidden sm:block absolute top-5 left-[38%] w-24 text-white/80 dark:text-white/10 animate-drift-cloud pointer-events-none"
            viewBox="0 0 120 60"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 48 Q12 48 12 38 Q12 28 24 28 Q28 14 48 16 Q66 10 78 24 Q96 22 100 36 Q108 38 106 48 Z" />
          </svg>

          {/* Upper Split Grid: Clean Unobstructed Copy on Left, Bright Tom & Jerry Scene on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-12 flex flex-col justify-center relative z-10">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0284C7] dark:text-[#7DD3FC] mb-3">
                <Sparkles className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Magical Kids Cartoon Universe</span>
              </div>

              <h1 className="font-display font-bold text-[#182542] dark:text-[#F8FAFF] leading-[1.07] tracking-tight text-[clamp(2.2rem,4.1vw,3.55rem)] text-balance">
                Welcome to the Magical{' '}
                <span className="bg-gradient-to-r from-[#0284C7] via-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">
                  Cartoon World!
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg font-bold text-[#415780] dark:text-[#D1DCFA] max-w-lg leading-relaxed">
                Where Fun Never Ends and Every Cartoon Has a Story! Watch your favorite classics and play fun games every day.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onExplore();
                  }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#0EA5E9] via-[#4F46E5] to-[#7C3AED] text-white font-display font-semibold text-base toon-shadow toon-btn-press whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
                >
                  <Compass className="w-5 h-5" aria-hidden="true" />
                  Explore Cartoons
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onWatchNow();
                  }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#1E2F5C] text-[#182542] dark:text-[#F8FAFF] border-2 border-[#FFD2E2] dark:border-[#394F8C] font-display font-semibold text-base toon-shadow toon-btn-press whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#FFF0F6] dark:hover:bg-[#273B70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5D8F]"
                >
                  <Play className="w-5 h-5 fill-[#FF5D8F] text-[#FF5D8F]" aria-hidden="true" />
                  Watch Now
                </button>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-bold text-[#4B638E] dark:text-[#AFC2EE]">
                <span>10 Classic Shows</span>
                <span aria-hidden="true">·</span>
                <span>Official YouTube Embeds</span>
                <span aria-hidden="true">·</span>
                <span>Catch the Falling Stars</span>
              </div>
            </div>

            {/* Right Framed Artwork Column — Both Tom & Jerry Fully Visible & Bright! */}
            <div className="lg:col-span-6 p-4 pt-0 sm:p-6 sm:pt-0 lg:p-6 lg:pl-2 flex items-center">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] rounded-[1.75rem] overflow-hidden border-[3px] border-white dark:border-[#2C4273] shadow-lg bg-[#D3F0FF] dark:bg-[#16274D]">
                <img
                  src={HERO_CHASE_IMAGE}
                  alt="Cartoon blue cat playfully chasing a little brown mouse holding golden Swiss cheese"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center animate-chase-bob select-none"
                />
                {/* Soft playful corner highlight */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onWatchNow();
                  }}
                  aria-label="Play Tom and Jerry episodes"
                  className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/94 dark:bg-[#101A36]/92 text-[#182542] dark:text-[#F8FAFF] text-xs sm:text-sm font-display font-bold shadow-md hover:scale-105 transition-transform cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-[#FF5D8F] text-[#FF5D8F]" />
                  Watch Tom &amp; Jerry
                </button>
              </div>
            </div>
          </div>

          {/* LIVE ANIMATED TOM CHASING JERRY ACROSS THE BOTTOM STAGE */}
          <TomJerryChaseTrack
            musicOn={musicOn}
            onToggleMusic={onToggleMusic}
            sfxOn={sfxOn}
            onToggleSfx={onToggleSfx}
          />
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Menu, Play, X, Moon, Sun, Music, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  onWatchNow: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  musicOn: boolean;
  onToggleMusic: () => void;
  sfxOn: boolean;
  onToggleSfx: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Popular Cartoons', href: '#popular' },
  { label: 'Watch Videos', href: '#gallery' },
  { label: 'Play Games', href: '#games' },
  { label: 'Contact Us', href: '#contact' },
];

export function CartoonLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg className="w-8 h-8 shrink-0" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 26 A14 14 0 0 1 34 26" fill="none" stroke="#FF5D8F" strokeWidth="4" strokeLinecap="round" />
        <path d="M10 26 A10 10 0 0 1 30 26" fill="none" stroke="#FFD43B" strokeWidth="4" strokeLinecap="round" />
        <path d="M14 26 A6 6 0 0 1 26 26" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="11" cy="27" r="5" fill="#FFFFFF" stroke="#182542" strokeWidth="2" />
        <circle cx="29" cy="27" r="5" fill="#FFFFFF" stroke="#182542" strokeWidth="2" />
        <rect x="11" y="25" width="18" height="7" fill="#FFFFFF" />
        <line x1="11" y1="32" x2="29" y2="32" stroke="#182542" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-[#0284C7] via-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">
        Cartoon World
      </span>
    </span>
  );
}

export function Navbar({
  onWatchNow,
  isDark,
  onToggleTheme,
  musicOn,
  onToggleMusic,
  sfxOn,
  onToggleSfx,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    soundEngine.playClick();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/88 dark:bg-[#101933]/90 backdrop-blur-md border-b border-[#DCE9FA] dark:border-[#24345C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          onClick={() => soundEngine.playClick()}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xl"
        >
          <CartoonLogo />
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-[15px] font-bold text-[#33466E] dark:text-[#CBD5F5]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => soundEngine.playClick()}
              className="whitespace-nowrap shrink-0 hover:text-[#0284C7] dark:hover:text-[#7DD3FC] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:w-0 after:bg-[#EC4899] after:rounded-full after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Dark/Light mode toggle + primary action + mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-[#EEF6FF] dark:bg-[#1C2A4F] hover:bg-[#DCEEFF] dark:hover:bg-[#273A6B] text-[#182542] dark:text-[#F1F5FF] text-sm font-bold border border-[#D4E6FA] dark:border-[#2C4273] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#FCD34D]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#6366F1]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onWatchNow();
            }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF5D8F] to-[#FF922B] text-white font-display font-semibold text-sm toon-shadow toon-btn-press whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5D8F]"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            Watch Now
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#EEF6FF] dark:bg-[#1C2A4F] text-[#182542] dark:text-[#F1F5FF] hover:bg-[#DCEEFF] dark:hover:bg-[#273A6B] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white dark:bg-[#121D3A] border-t border-[#DCE9FA] dark:border-[#24345C] px-4 py-5 shadow-lg">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="px-4 py-3 rounded-xl font-bold text-[15px] text-[#24355B] dark:text-[#E2E8F8] hover:bg-[#EEF6FF] dark:hover:bg-[#1E2E57] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E6EFFA] dark:border-[#24345C] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF6FF] dark:bg-[#1E2E57] text-sm font-bold text-[#182542] dark:text-[#F1F5FF] cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#FCD34D]" /> : <Moon className="w-4 h-4 text-[#4F46E5]" />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </button>
            <button
              type="button"
              onClick={onToggleMusic}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF6FF] dark:bg-[#1E2E57] text-sm font-bold text-[#182542] dark:text-[#F1F5FF] cursor-pointer"
            >
              <Music className="w-4 h-4 text-[#EC4899]" />
              Music: {musicOn ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={onToggleSfx}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF6FF] dark:bg-[#1E2E57] text-sm font-bold text-[#182542] dark:text-[#F1F5FF] cursor-pointer"
            >
              {sfxOn ? <Volume2 className="w-4 h-4 text-[#0284C7]" /> : <VolumeX className="w-4 h-4 text-[#94A3B8]" />}
              SFX: {sfxOn ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

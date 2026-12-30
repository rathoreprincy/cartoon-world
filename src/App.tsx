import { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  CARTOONS,
  GALLERY_VIDEOS,
  type CartoonCategory,
  type CartoonShow,
  type CartoonVideo,
} from './data/cartoons';
import type { CartoonTheme } from './data/cartoonThemes';
import { soundEngine } from './utils/soundEngine';
import { BackgroundUniverse } from './components/BackgroundUniverse';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PopularCartoons } from './components/PopularCartoons';
import { VideoGallery } from './components/VideoGallery';
import { FallingStarsGame } from './components/FallingStarsGame';
import { ContactAndFooter } from './components/ContactFooter';
import { VideoPlayerModal } from './components/VideoPlayerModal';

const THEME_STORAGE_KEY = 'cartoon-world-theme';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  });
  // Background music is strictly OFF by default per user requirement
  const [musicOn, setMusicOn] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<CartoonCategory>('All');
  const [activeTheme, setActiveTheme] = useState<CartoonTheme | null>(null);
  const [activeShow, setActiveShow] = useState<CartoonShow | null>(null);
  const [activeVideo, setActiveVideo] = useState<CartoonVideo | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Brief colorful entrance loader
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 620);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Sync audio toggles
  useEffect(() => {
    soundEngine.setSfxEnabled(sfxOn);
  }, [sfxOn]);

  useEffect(() => {
    soundEngine.setMusicEnabled(musicOn);
    return () => {
      soundEngine.setMusicEnabled(false);
    };
  }, [musicOn]);

  // Back-to-top scroll listener
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 380);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredCartoons = useMemo(() => {
    return CARTOONS.filter((show) =>
      selectedCategory === 'All' ? true : show.category === selectedCategory
    );
  }, [selectedCategory]);

  const openShow = (show: CartoonShow, video?: CartoonVideo) => {
    setActiveShow(show);
    setActiveVideo(video ?? show.videos[0]);
  };

  const handleCloseModal = () => {
    setActiveShow(null);
    setActiveVideo(null);
  };

  const handleHeroWatchNow = () => {
    const tomAndJerry = CARTOONS.find((c) => c.id === 'tom-and-jerry') ?? CARTOONS[0];
    openShow(tomAndJerry);
  };

  const handleExplore = () => {
    const el = document.getElementById('popular');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    soundEngine.playClick();
    setIsDark((prev) => !prev);
  };

  const handleToggleMusic = () => {
    soundEngine.playClick();
    setMusicOn((prev) => !prev);
  };

  const handleToggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    soundEngine.setSfxEnabled(next);
    if (next) soundEngine.playClick();
  };

  return (
    <div className="min-h-screen cartoon-sky-canvas text-[#182542] dark:text-[#F1F5FF] relative transition-colors duration-200">
      {/* Colorful Loading Screen */}
      {loading && (
        <div
          className="fixed inset-0 z-[60] bg-[#F6FAFF] dark:bg-[#0D152B] flex flex-col items-center justify-center transition-opacity duration-300"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-3 mb-5">
            {['#FF5D8F', '#FACC15', '#38BDF8', '#A78BFA'].map((color, idx) => (
              <span
                key={color}
                className="w-5 h-5 rounded-full animate-loader-bounce"
                style={{
                  backgroundColor: color,
                  animationDelay: `${idx * 0.12}s`,
                }}
              />
            ))}
          </div>
          <p className="font-display font-bold text-2xl bg-gradient-to-r from-[#0284C7] via-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">
            Loading Cartoon World...
          </p>
        </div>
      )}

      {/* Subtle floating bubbles, stars, and dynamic cartoon-themed background */}
      <BackgroundUniverse activeTheme={activeTheme} isDark={isDark} />

      {/* Top Navigation */}
      <Navbar
        onWatchNow={handleHeroWatchNow}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        musicOn={musicOn}
        onToggleMusic={handleToggleMusic}
        sfxOn={sfxOn}
        onToggleSfx={handleToggleSfx}
      />

      <main className="relative z-10">
        {/* Hero with Tom & Jerry Chase Scene */}
        <HeroSection
          onWatchNow={handleHeroWatchNow}
          onExplore={handleExplore}
          musicOn={musicOn}
          onToggleMusic={handleToggleMusic}
          sfxOn={sfxOn}
          onToggleSfx={handleToggleSfx}
        />

        {/* Popular Cartoons Grid (All 10 Shows) */}
        <PopularCartoons
          cartoons={filteredCartoons}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectCartoon={(show) => openShow(show)}
        />

        {/* Cartoon Video Gallery */}
        <VideoGallery
          videos={GALLERY_VIDEOS}
          allCartoons={CARTOONS}
          onPlayVideo={(video, show) => openShow(show, video)}
          isDark={isDark}
          onActiveThemeChange={setActiveTheme}
        />

        {/* Playable Catch the Falling Stars Mini-Game */}
        <FallingStarsGame />

        {/* Contact Us & Footer */}
        <ContactAndFooter />
      </main>

      {/* Video Player Popup Modal */}
      {activeShow && activeVideo && (
        <VideoPlayerModal
          show={activeShow}
          activeVideo={activeVideo}
          onSelectVideo={(vid) => setActiveVideo(vid)}
          onClose={handleCloseModal}
        />
      )}

      {/* Back-to-Top Floating Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white flex items-center justify-center toon-shadow toon-btn-press cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

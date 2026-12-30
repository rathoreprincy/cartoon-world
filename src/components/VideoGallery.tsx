import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Film, Search, SearchX, X, Palette } from 'lucide-react';
import type { CartoonShow, CartoonVideo } from '../data/cartoons';
import { findCartoonThemeFromQuery, type CartoonTheme } from '../data/cartoonThemes';
import { CartoonArtwork } from './CartoonArtwork';
import { soundEngine } from '../utils/soundEngine';

interface VideoGalleryProps {
  videos: CartoonVideo[];
  allCartoons: CartoonShow[];
  onPlayVideo: (video: CartoonVideo, show: CartoonShow) => void;
  isDark: boolean;
  onActiveThemeChange: (theme: CartoonTheme | null) => void;
}

const VIDEOS_PER_PAGE = 5;

export function VideoGallery({
  videos,
  allCartoons,
  onPlayVideo,
  isDark,
  onActiveThemeChange,
}: VideoGalleryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return videos;
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.cartoonName.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.channelName.toLowerCase().includes(q)
    );
  }, [videos, searchQuery]);

  // Compute dynamic cartoon theme based on search query
  const activeTheme = useMemo(() => {
    const firstMatchedId = filteredVideos[0]?.cartoonId;
    return findCartoonThemeFromQuery(searchQuery, firstMatchedId);
  }, [searchQuery, filteredVideos]);

  const activeThemeShow = useMemo(() => {
    if (!activeTheme) return null;
    return allCartoons.find((c) => c.id === activeTheme.id) ?? null;
  }, [activeTheme, allCartoons]);

  useEffect(() => {
    onActiveThemeChange(activeTheme);
  }, [activeTheme, onActiveThemeChange]);

  useEffect(() => {
    return () => onActiveThemeChange(null);
  }, [onActiveThemeChange]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / VIDEOS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * VIDEOS_PER_PAGE;
  const endIndex = Math.min(startIndex + VIDEOS_PER_PAGE, filteredVideos.length);
  const paginatedVideos = filteredVideos.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    if (next === safePage) return;
    soundEngine.playClick();
    setCurrentPage(next);
    const section = document.getElementById('gallery');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="gallery"
      className="relative z-10 py-16 sm:py-20 scroll-mt-20 overflow-hidden transition-all duration-700"
      style={
        activeTheme
          ? {
              background: isDark ? activeTheme.darkGradient : activeTheme.lightGradient,
            }
          : undefined
      }
    >
      {/* Subtle animated themed cartoon backdrop when searching a specific cartoon */}
      {activeThemeShow && (
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-700"
          aria-hidden="true"
        >
          <div className="absolute -right-12 -top-10 w-[420px] sm:w-[540px] h-[360px] opacity-[0.18] dark:opacity-[0.14] animate-chase-bob rounded-[3rem] overflow-hidden blur-[1px]">
            <CartoonArtwork show={activeThemeShow} />
          </div>
          <div className="absolute -left-16 bottom-0 w-[340px] sm:w-[420px] h-[280px] opacity-[0.14] dark:opacity-[0.10] animate-float-slow rounded-[3rem] overflow-hidden blur-[1px]">
            <CartoonArtwork show={activeThemeShow} />
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <div
              className="inline-flex items-center gap-2 text-sm font-extrabold mb-1.5"
              style={{ color: activeTheme ? activeTheme.accentHex : '#EC4899' }}
            >
              <Film className="w-4 h-4" aria-hidden="true" />
              <span>Episode Theater</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#182542] dark:text-[#F8FAFF] tracking-tight">
              Cartoon Video Gallery
            </h2>
            <p className="mt-2 text-[15px] sm:text-base font-semibold text-[#4E648E] dark:text-[#B9C9F0] tabular-nums">
              {filteredVideos.length === 0
                ? 'No matching videos'
                : `Showing ${startIndex + 1}–${endIndex} of ${filteredVideos.length} videos${totalPages > 1 ? ` · Page ${safePage} of ${totalPages}` : ''}`}
            </p>
            {activeTheme && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2B3F66] dark:text-[#E2EBFF]">
                <Palette className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} aria-hidden="true" />
                <span>Theme active: {activeTheme.label}</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSearchQuery('');
                  }}
                  className="underline cursor-pointer hover:opacity-80"
                  style={{ color: activeTheme.accentHex }}
                >
                  Reset
                </button>
              </p>
            )}
          </div>

          {/* Search Bar inside Video Gallery */}
          <div className="relative w-full lg:w-[360px] shrink-0">
            <Search
              className="w-4 h-4 text-[#5B729E] dark:text-[#98B0E6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Doraemon, Tom, Pikachu, Shinchan..."
              aria-label="Search cartoon videos"
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/95 dark:bg-[#152142]/95 text-[#182542] dark:text-[#F1F5FF] placeholder:text-[#6B80A8] dark:placeholder:text-[#7E95C7] border-2 font-semibold text-sm toon-shadow focus:outline-none focus:ring-2 transition-colors"
              style={{
                borderColor: activeTheme ? activeTheme.accentHex : undefined,
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSearchQuery('');
                }}
                aria-label="Clear video search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#5B729E] hover:bg-[#FFE3EC] hover:text-[#BE185D] dark:hover:bg-[#3A2033] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {paginatedVideos.length === 0 ? (
          <div className="rounded-3xl bg-white/95 dark:bg-[#152142]/95 border-2 border-[#DCE9FA] dark:border-[#263864] py-14 px-6 text-center toon-shadow">
            <SearchX className="w-11 h-11 mx-auto text-[#64748B] dark:text-[#94A3B8] mb-3" />
            <h3 className="font-display font-bold text-xl text-[#182542] dark:text-[#F8FAFF]">
              No videos found for &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-[#546B96] dark:text-[#B9C9F0]">
              Try searching for Doraemon, Tom &amp; Jerry, Shinchan, Pikachu, or Mr. Bean.
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSearchQuery('');
              }}
              className="mt-5 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#FF5D8F] to-[#F59E0B] text-white font-display font-semibold text-sm toon-btn-press cursor-pointer"
            >
              Show All Videos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {paginatedVideos.map((video) => {
              const show =
                allCartoons.find((c) => c.id === video.cartoonId) ?? allCartoons[0];

              return (
                <article
                  key={video.id}
                  onClick={() => {
                    soundEngine.playClick();
                    onPlayVideo(video, show);
                  }}
                  className="group rounded-[1.6rem] bg-white/95 dark:bg-[#152142]/95 border-2 border-[#E6F0FC] dark:border-[#263864] p-3 flex flex-col cursor-pointer toon-card backdrop-blur-[2px]"
                >
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#EEF6FF] dark:bg-[#0F1833]">
                    <CartoonArtwork
                      show={show}
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0D152B]/25 group-hover:bg-[#0D152B]/40 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-white/95 text-[#182542] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-5 h-5 fill-[#FF5D8F] text-[#FF5D8F] ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col flex-1 px-1">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#5A7099] dark:text-[#A0B4E0] truncate">
                      <span className="truncate">{video.cartoonName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">{video.duration}</span>
                    </div>

                    <h3 className="mt-1 font-display font-semibold text-[16px] text-[#182542] dark:text-[#F8FAFF] leading-snug line-clamp-2 flex-1">
                      {video.title}
                    </h3>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playClick();
                        onPlayVideo(video, show);
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold hover:underline cursor-pointer self-start"
                      style={{ color: show.accentColor }}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      Watch Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Video Gallery Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Video gallery pagination"
            className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#152142] border border-[#CFE4FB] dark:border-[#2A3D6B] text-[#182542] dark:text-[#F1F5FF] font-display font-semibold text-sm toon-shadow toon-btn-press disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const pageNum = idx + 1;
              const isActive = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`Go to video gallery page ${pageNum}`}
                  className={`min-w-[44px] h-[44px] px-3 rounded-2xl font-display font-bold text-sm tabular-nums transition-all cursor-pointer toon-btn-press ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF5D8F] to-[#F59E0B] text-white toon-shadow'
                      : 'bg-white dark:bg-[#152142] border border-[#CFE4FB] dark:border-[#2A3D6B] text-[#334B78] dark:text-[#C5D3F5] hover:bg-[#FFF0F6] dark:hover:bg-[#1E2E58]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white dark:bg-[#152142] border border-[#CFE4FB] dark:border-[#2A3D6B] text-[#182542] dark:text-[#F1F5FF] font-display font-semibold text-sm toon-shadow toon-btn-press disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
            >
              Next
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

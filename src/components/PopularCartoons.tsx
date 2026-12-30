import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { CartoonCategory, CartoonShow } from '../data/cartoons';
import { CartoonArtwork } from './CartoonArtwork';
import { soundEngine } from '../utils/soundEngine';

interface PopularCartoonsProps {
  cartoons: CartoonShow[];
  selectedCategory: CartoonCategory;
  onSelectCategory: (cat: CartoonCategory) => void;
  onSelectCartoon: (show: CartoonShow) => void;
}

const CATEGORIES: CartoonCategory[] = ['All', 'Comedy', 'Adventure', 'Action'];
const ITEMS_PER_PAGE = 4;

export function PopularCartoons({
  cartoons,
  selectedCategory,
  onSelectCategory,
  onSelectCartoon,
}: PopularCartoonsProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(cartoons.length / ITEMS_PER_PAGE));

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, cartoons.length]);

  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, cartoons.length);
  const paginatedCartoons = cartoons.slice(startIndex, endIndex);

  const goToPage = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    if (next === safePage) return;
    soundEngine.playClick();
    setCurrentPage(next);
    const section = document.getElementById('popular');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="popular" className="relative z-10 py-14 sm:py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <p className="text-sm font-extrabold text-[#0284C7] dark:text-[#7DD3FC] mb-1.5">
              Cartoon Library
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#182542] dark:text-[#F8FAFF] tracking-tight">
              Popular Cartoons
            </h2>
            <p className="mt-2 text-[15px] sm:text-base font-semibold text-[#4E648E] dark:text-[#B9C9F0] max-w-xl tabular-nums">
              Showing {cartoons.length === 0 ? 0 : startIndex + 1}–{endIndex} of {cartoons.length} cartoons
              {totalPages > 1 ? ` · Page ${safePage} of ${totalPages}` : ''}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter cartoons by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#E8F1FD] dark:bg-[#162344] border border-[#D4E6FA] dark:border-[#263864] self-start"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectCategory(category);
                  }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#273B70] text-[#182542] dark:text-[#F8FAFF] shadow-sm'
                      : 'text-[#4B618C] dark:text-[#A9BBE6] hover:text-[#182542] dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paginatedCartoons.map((show) => (
            <article
              key={show.id}
              onClick={() => {
                soundEngine.playClick();
                onSelectCartoon(show);
              }}
              className={`group rounded-[1.75rem] ${show.cardBgLight} ${show.cardBgDark} border-2 border-white dark:border-[#2C4273] p-3.5 flex flex-col cursor-pointer toon-card`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-white dark:bg-[#0F1833] border border-black/5 dark:border-white/10 shadow-inner">
                <CartoonArtwork
                  show={show}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0D152B]/0 group-hover:bg-[#0D152B]/18 transition-colors flex items-center justify-center pointer-events-none">
                  <span className="w-11 h-11 rounded-full bg-white/95 text-[#182542] flex items-center justify-center shadow-md opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200">
                    <Play className="w-4 h-4 fill-current ml-0.5" style={{ color: show.accentColor }} />
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#526892] dark:text-[#A8BBE6]">
                  <span>{show.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {show.videos.length} {show.videos.length === 1 ? 'video' : 'videos'}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display font-bold text-xl text-[#182542] dark:text-[#F8FAFF] leading-snug">
                  {show.name}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-[#425882] dark:text-[#C5D3F5] leading-relaxed line-clamp-2 flex-1">
                  {show.description}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playClick();
                    onSelectCartoon(show);
                  }}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-white font-display font-semibold text-sm toon-btn-press cursor-pointer"
                  style={{ backgroundColor: show.accentColor }}
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  Watch Now
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Popular cartoons pagination"
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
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
                  aria-label={`Go to page ${pageNum}`}
                  className={`min-w-[44px] h-[44px] px-3 rounded-2xl font-display font-bold text-sm tabular-nums transition-all cursor-pointer toon-btn-press ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] text-white toon-shadow'
                      : 'bg-white dark:bg-[#152142] border border-[#CFE4FB] dark:border-[#2A3D6B] text-[#334B78] dark:text-[#C5D3F5] hover:bg-[#EDF6FF] dark:hover:bg-[#1E2E58]'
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

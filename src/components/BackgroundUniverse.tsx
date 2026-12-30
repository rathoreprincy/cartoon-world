import type { CartoonTheme } from '../data/cartoonThemes';

interface BackgroundUniverseProps {
  activeTheme: CartoonTheme | null;
  isDark: boolean;
}

const DEFAULT_BUBBLES = [
  { left: '6%', top: '28%', size: 26, color: 'rgba(125, 211, 252, 0.35)', delay: '0s', duration: '11s' },
  { left: '18%', top: '72%', size: 18, color: 'rgba(249, 168, 212, 0.35)', delay: '2s', duration: '9.5s' },
  { left: '42%', top: '86%', size: 22, color: 'rgba(253, 224, 71, 0.35)', delay: '4s', duration: '12s' },
  { left: '74%', top: '62%', size: 28, color: 'rgba(196, 181, 253, 0.34)', delay: '1s', duration: '10.5s' },
  { left: '90%', top: '34%', size: 20, color: 'rgba(253, 186, 116, 0.34)', delay: '3s', duration: '11.5s' },
  { left: '84%', top: '84%', size: 16, color: 'rgba(134, 239, 172, 0.34)', delay: '5s', duration: '9s' },
];

const MOTIF_SLOTS = [
  { left: '5%', top: '18%', delay: '0s', size: 28 },
  { left: '88%', top: '22%', delay: '1.2s', size: 26 },
  { left: '12%', top: '58%', delay: '2.1s', size: 24 },
  { left: '91%', top: '62%', delay: '0.7s', size: 28 },
  { left: '26%', top: '80%', delay: '1.8s', size: 22 },
  { left: '76%', top: '82%', delay: '2.6s', size: 24 },
];

function CartoonMotifIcon({ motif, size, color }: { motif: CartoonTheme['motif']; size: number; color: string }) {
  switch (motif) {
    case 'lightning':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <polygon points="13,2 4,14 11,14 10,22 20,9 13,9" />
        </svg>
      );
    case 'petals':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 2 C18 6 20 14 12 22 C4 14 6 6 12 2Z" />
        </svg>
      );
    case 'shuriken':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 1 L15 9 L23 12 L15 15 L12 23 L9 15 L1 12 L9 9 Z" />
          <circle cx="12" cy="12" r="2.5" fill="white" />
        </svg>
      );
    case 'leaves':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M4 20 C4 10 12 4 20 4 C20 12 14 20 4 20 Z" />
        </svg>
      );
    case 'cheese':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <polygon points="3,19 21,19 16,5" />
          <circle cx="12" cy="14" r="2" fill="rgba(255,255,255,0.65)" />
          <circle cx="15.5" cy="10.5" r="1.2" fill="rgba(255,255,255,0.65)" />
        </svg>
      );
    case 'gadgets':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <rect x="6" y="10.5" width="12" height="2" rx="1" fill="rgba(255,255,255,0.75)" />
          <circle cx="12" cy="15" r="2" fill="rgba(255,255,255,0.85)" />
        </svg>
      );
    case 'diamonds':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" transform="rotate(45 12 12)" />
        </svg>
      );
    case 'laddoo':
    case 'swirls':
    case 'bubbles':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="9" r="2.2" fill="rgba(255,255,255,0.7)" />
        </svg>
      );
  }
}

export function BackgroundUniverse({ activeTheme, isDark }: BackgroundUniverseProps) {
  const palette = activeTheme?.bubbleColors;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-all duration-700"
      style={
        activeTheme
          ? {
              background: isDark ? activeTheme.darkGradient : activeTheme.lightGradient,
            }
          : undefined
      }
      aria-hidden="true"
    >
      {DEFAULT_BUBBLES.map((b, index) => (
        <span
          key={index}
          className="absolute rounded-full animate-float-bubble transition-colors duration-500"
          style={{
            left: b.left,
            top: b.top,
            width: `${b.size}px`,
            height: `${b.size}px`,
            backgroundColor: palette ? palette[index % palette.length] : b.color,
            border: '1px solid rgba(255,255,255,0.45)',
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}

      {/* Dynamic Cartoon-Specific Drifting Motifs when user searches a cartoon! */}
      {activeTheme &&
        MOTIF_SLOTS.map((slot, idx) => (
          <div
            key={`${activeTheme.id}-${idx}`}
            className={`absolute ${
              activeTheme.motif === 'petals' || activeTheme.motif === 'leaves'
                ? 'animate-petal-fall'
                : 'animate-spin-drift'
            }`}
            style={{
              left: slot.left,
              top: slot.top,
              animationDelay: slot.delay,
            }}
          >
            <CartoonMotifIcon
              motif={activeTheme.motif}
              size={slot.size}
              color={activeTheme.bubbleColors[idx % activeTheme.bubbleColors.length]}
            />
          </div>
        ))}

      {/* Soft drifting pastel stars */}
      <svg
        className="absolute top-[24%] left-[4%] w-7 h-7 text-[#FACC15]/70 dark:text-[#FDE047]/55 animate-twinkle"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
      </svg>
      <svg
        className="absolute top-[52%] right-[3%] w-6 h-6 text-[#F472B6]/65 dark:text-[#F9A8D4]/50 animate-twinkle"
        style={{ animationDelay: '1.3s' }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
      </svg>
    </div>
  );
}

export interface CartoonTheme {
  id: string;
  label: string;
  lightGradient: string;
  darkGradient: string;
  accentHex: string;
  bubbleColors: string[];
  motif:
    | 'gadgets'
    | 'petals'
    | 'laddoo'
    | 'shuriken'
    | 'cheese'
    | 'swirls'
    | 'bubbles'
    | 'lightning'
    | 'diamonds'
    | 'leaves';
  keywords: string[];
}

export const CARTOON_THEMES: Record<string, CartoonTheme> = {
  doraemon: {
    id: 'doraemon',
    label: 'Doraemon',
    lightGradient:
      'radial-gradient(circle at 12% 18%, rgba(56, 189, 248, 0.42) 0%, transparent 45%), radial-gradient(circle at 86% 24%, rgba(250, 204, 21, 0.32) 0%, transparent 40%), radial-gradient(circle at 50% 88%, rgba(147, 197, 253, 0.38) 0%, transparent 48%), #EBF7FF',
    darkGradient:
      'radial-gradient(circle at 12% 18%, rgba(14, 165, 233, 0.28) 0%, transparent 46%), radial-gradient(circle at 86% 24%, rgba(250, 204, 21, 0.16) 0%, transparent 40%), #0A1B33',
    accentHex: '#0284C7',
    bubbleColors: ['rgba(14,165,233,0.35)', 'rgba(250,204,21,0.35)', 'rgba(244,63,94,0.28)'],
    motif: 'gadgets',
    keywords: ['doraemon', 'nobita', 'gadget', 'disney', 'future', 'cat'],
  },
  shinchan: {
    id: 'shinchan',
    label: 'Shinchan',
    lightGradient:
      'radial-gradient(circle at 14% 20%, rgba(251, 146, 60, 0.38) 0%, transparent 44%), radial-gradient(circle at 84% 18%, rgba(244, 114, 182, 0.34) 0%, transparent 42%), radial-gradient(circle at 52% 85%, rgba(253, 224, 71, 0.32) 0%, transparent 48%), #FFF5EC',
    darkGradient:
      'radial-gradient(circle at 14% 20%, rgba(234, 88, 12, 0.26) 0%, transparent 46%), radial-gradient(circle at 84% 18%, rgba(236, 72, 153, 0.22) 0%, transparent 44%), #24151B',
    accentHex: '#EA580C',
    bubbleColors: ['rgba(251,146,60,0.36)', 'rgba(244,114,182,0.34)', 'rgba(250,204,21,0.36)'],
    motif: 'petals',
    keywords: ['shinchan', 'crayon', 'kasukabe', 'yokai', 'dancers'],
  },
  'chhota-bheem': {
    id: 'chhota-bheem',
    label: 'Chhota Bheem',
    lightGradient:
      'radial-gradient(circle at 15% 18%, rgba(245, 158, 11, 0.38) 0%, transparent 45%), radial-gradient(circle at 86% 26%, rgba(52, 211, 153, 0.30) 0%, transparent 42%), radial-gradient(circle at 50% 85%, rgba(253, 224, 71, 0.38) 0%, transparent 48%), #FFF9E5',
    darkGradient:
      'radial-gradient(circle at 15% 18%, rgba(217, 119, 6, 0.28) 0%, transparent 46%), radial-gradient(circle at 86% 26%, rgba(16, 185, 129, 0.16) 0%, transparent 42%), #241B0D',
    accentHex: '#D97706',
    bubbleColors: ['rgba(245,158,11,0.38)', 'rgba(250,204,21,0.38)', 'rgba(16,185,129,0.28)'],
    motif: 'laddoo',
    keywords: ['chhota', 'bheem', 'dholakpur', 'laddoo', 'genie', 'formula'],
  },
  'ninja-hattori': {
    id: 'ninja-hattori',
    label: 'Ninja Hattori',
    lightGradient:
      'radial-gradient(circle at 12% 22%, rgba(99, 102, 241, 0.36) 0%, transparent 44%), radial-gradient(circle at 88% 18%, rgba(244, 114, 182, 0.30) 0%, transparent 42%), radial-gradient(circle at 50% 88%, rgba(125, 211, 252, 0.34) 0%, transparent 48%), #EEF1FF',
    darkGradient:
      'radial-gradient(circle at 12% 22%, rgba(79, 70, 229, 0.30) 0%, transparent 46%), radial-gradient(circle at 88% 18%, rgba(236, 72, 153, 0.20) 0%, transparent 42%), #111636',
    accentHex: '#4F46E5',
    bubbleColors: ['rgba(99,102,241,0.34)', 'rgba(56,189,248,0.34)', 'rgba(244,114,182,0.32)'],
    motif: 'shuriken',
    keywords: ['ninja', 'hattori', 'kenichi', 'sonic'],
  },
  'tom-and-jerry': {
    id: 'tom-and-jerry',
    label: 'Tom and Jerry',
    lightGradient:
      'radial-gradient(circle at 14% 20%, rgba(250, 204, 21, 0.42) 0%, transparent 44%), radial-gradient(circle at 86% 24%, rgba(96, 165, 250, 0.34) 0%, transparent 42%), radial-gradient(circle at 55% 88%, rgba(244, 114, 182, 0.28) 0%, transparent 46%), #FFF9E6',
    darkGradient:
      'radial-gradient(circle at 14% 20%, rgba(234, 179, 8, 0.22) 0%, transparent 44%), radial-gradient(circle at 86% 24%, rgba(59, 130, 246, 0.25) 0%, transparent 44%), #1D1A31',
    accentHex: '#DB2777',
    bubbleColors: ['rgba(250,204,21,0.40)', 'rgba(96,165,250,0.36)', 'rgba(244,114,182,0.32)'],
    motif: 'cheese',
    keywords: ['tom', 'jerry', 'wb kids', 'cheese', 'winter', 'holiday'],
  },
  'motu-patlu': {
    id: 'motu-patlu',
    label: 'Motu Patlu',
    lightGradient:
      'radial-gradient(circle at 14% 18%, rgba(244, 63, 94, 0.30) 0%, transparent 44%), radial-gradient(circle at 86% 24%, rgba(251, 146, 60, 0.36) 0%, transparent 44%), radial-gradient(circle at 50% 88%, rgba(253, 224, 71, 0.34) 0%, transparent 48%), #FFF0F5',
    darkGradient:
      'radial-gradient(circle at 14% 18%, rgba(225, 29, 72, 0.26) 0%, transparent 46%), radial-gradient(circle at 86% 24%, rgba(234, 88, 12, 0.22) 0%, transparent 44%), #261423',
    accentHex: '#E11D48',
    bubbleColors: ['rgba(244,63,94,0.32)', 'rgba(251,146,60,0.36)', 'rgba(250,204,21,0.36)'],
    motif: 'swirls',
    keywords: ['motu', 'patlu', 'furfuri', 'samosa', 'wow kidz', 'future', 'alien'],
  },
  oggy: {
    id: 'oggy',
    label: 'Oggy and the Cockroaches',
    lightGradient:
      'radial-gradient(circle at 14% 20%, rgba(34, 211, 238, 0.38) 0%, transparent 44%), radial-gradient(circle at 86% 22%, rgba(244, 114, 182, 0.34) 0%, transparent 42%), radial-gradient(circle at 48% 88%, rgba(167, 139, 250, 0.32) 0%, transparent 48%), #ECFDFF',
    darkGradient:
      'radial-gradient(circle at 14% 20%, rgba(6, 182, 212, 0.28) 0%, transparent 46%), radial-gradient(circle at 86% 22%, rgba(236, 72, 153, 0.22) 0%, transparent 42%), #0C2332',
    accentHex: '#0891B2',
    bubbleColors: ['rgba(34,211,238,0.38)', 'rgba(244,114,182,0.36)', 'rgba(132,204,22,0.30)'],
    motif: 'bubbles',
    keywords: ['oggy', 'cockroaches', 'reunion', 'snake'],
  },
  pokemon: {
    id: 'pokemon',
    label: 'Pokémon',
    lightGradient:
      'radial-gradient(circle at 14% 20%, rgba(250, 204, 21, 0.46) 0%, transparent 44%), radial-gradient(circle at 86% 22%, rgba(45, 212, 191, 0.34) 0%, transparent 42%), radial-gradient(circle at 52% 88%, rgba(248, 113, 113, 0.26) 0%, transparent 46%), #FEFCE8',
    darkGradient:
      'radial-gradient(circle at 14% 20%, rgba(234, 179, 8, 0.24) 0%, transparent 46%), radial-gradient(circle at 86% 22%, rgba(20, 184, 166, 0.24) 0%, transparent 42%), #1F1F0E',
    accentHex: '#CA8A04',
    bubbleColors: ['rgba(250,204,21,0.44)', 'rgba(248,113,113,0.32)', 'rgba(45,212,191,0.32)'],
    motif: 'lightning',
    keywords: ['pokemon', 'pokémon', 'pikachu', 'pika', 'journeys', 'ash'],
  },
  'mr-bean': {
    id: 'mr-bean',
    label: 'Mr. Bean Animated',
    lightGradient:
      'radial-gradient(circle at 14% 20%, rgba(52, 211, 153, 0.36) 0%, transparent 44%), radial-gradient(circle at 86% 22%, rgba(163, 230, 53, 0.34) 0%, transparent 42%), radial-gradient(circle at 50% 88%, rgba(125, 211, 252, 0.28) 0%, transparent 46%), #EFFDF5',
    darkGradient:
      'radial-gradient(circle at 14% 20%, rgba(16, 185, 129, 0.24) 0%, transparent 46%), radial-gradient(circle at 86% 22%, rgba(132, 204, 22, 0.18) 0%, transparent 42%), #0E261F',
    accentHex: '#059669',
    bubbleColors: ['rgba(52,211,153,0.34)', 'rgba(163,230,53,0.36)', 'rgba(180,83,9,0.22)'],
    motif: 'diamonds',
    keywords: ['mr bean', 'bean', 'teddy', 'clock', 'dump', 'toad'],
  },
  'jungle-book': {
    id: 'jungle-book',
    label: 'The Jungle Book',
    lightGradient:
      'radial-gradient(circle at 14% 20%, rgba(34, 197, 94, 0.36) 0%, transparent 44%), radial-gradient(circle at 86% 22%, rgba(45, 212, 191, 0.32) 0%, transparent 42%), radial-gradient(circle at 52% 88%, rgba(250, 204, 21, 0.28) 0%, transparent 46%), #F0FDF4',
    darkGradient:
      'radial-gradient(circle at 14% 20%, rgba(22, 163, 74, 0.26) 0%, transparent 46%), radial-gradient(circle at 86% 22%, rgba(13, 148, 136, 0.22) 0%, transparent 42%), #0B2418',
    accentHex: '#16A34A',
    bubbleColors: ['rgba(34,197,94,0.36)', 'rgba(45,212,191,0.32)', 'rgba(250,204,21,0.30)'],
    motif: 'leaves',
    keywords: ['jungle', 'mowgli', 'baloo', 'akela', 'tabaqui', 'darzee', 'powerkids'],
  },
};

export function findCartoonThemeFromQuery(
  query: string,
  matchedCartoonId?: string
): CartoonTheme | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  // Prefer direct keyword match first
  for (const theme of Object.values(CARTOON_THEMES)) {
    if (
      theme.label.toLowerCase().includes(q) ||
      theme.keywords.some((kw) => kw.includes(q) || q.includes(kw))
    ) {
      return theme;
    }
  }

  // Fallback to the first matched video's cartoonId
  if (matchedCartoonId && CARTOON_THEMES[matchedCartoonId]) {
    return CARTOON_THEMES[matchedCartoonId];
  }

  return null;
}

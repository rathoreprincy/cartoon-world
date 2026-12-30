export type CartoonCategory = 'All' | 'Comedy' | 'Adventure' | 'Action';

export interface CartoonVideo {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
  duration: string;
  channelName: string;
  cartoonId: string;
  cartoonName: string;
}

export interface CartoonShow {
  id: string;
  name: string;
  rank?: number;
  category: Exclude<CartoonCategory, 'All'>;
  tagline: string;
  description: string;
  cardBgLight: string;
  cardBgDark: string;
  accentColor: string;
  accentText: string;
  imageUrl?: string;
  officialChannelUrl: string;
  officialChannelLabel: string;
  videos: CartoonVideo[];
}

export const HERO_CHASE_IMAGE =
  '/src/assets/images/hero_cat_mouse_chase_1798565591556.jpg';

export const CARTOONS: CartoonShow[] = [
  {
    id: 'doraemon',
    name: 'Doraemon',
    rank: 1,
    category: 'Adventure',
    tagline: 'Future gadgets & best friend fun',
    description:
      'Join the lovable blue robot cat from the future as he pulls magical gadgets out of his fourth-dimensional pocket to help Nobita.',
    cardBgLight: 'bg-[#E5F6FF]',
    cardBgDark: 'dark:bg-[#162C47]',
    accentColor: '#0284C7',
    accentText: 'text-[#0284C7] dark:text-[#7DD3FC]',
    officialChannelUrl:
      'https://www.youtube.com/results?search_query=Doraemon+official+Disney+India',
    officialChannelLabel: 'Disney India YouTube',
    videos: [
      {
        id: 'doraemon-1',
        youtubeId: 'odUgW-XMY1A',
        title: 'Doraemon Birthday Bash Special',
        description:
          'Celebrate Doraemon’s birthday with favorite gadget laughs, surprises, and joyful moments from Disney Channel India.',
        duration: 'Special Clip',
        channelName: 'Disney India Official',
        cartoonId: 'doraemon',
        cartoonName: 'Doraemon',
      },
      {
        id: 'doraemon-2',
        youtubeId: '4Ad0sKbag6U',
        title: 'Doraemon Adventure Highlights',
        description:
          'Peek into fun-filled new adventures with Doraemon, Nobita, Shizuka, Gian, and Suneo.',
        duration: 'Highlight',
        channelName: 'Disney India Official',
        cartoonId: 'doraemon',
        cartoonName: 'Doraemon',
      },
      {
        id: 'doraemon-3',
        youtubeId: 'cYjC_QbJ4Lc',
        title: 'Doraemon Fun-Time Promo Clip',
        description:
          'Catch playful scenes, clever gadgets, and non-stop smiles straight from the official channel.',
        duration: 'Clip',
        channelName: 'Disney India Official',
        cartoonId: 'doraemon',
        cartoonName: 'Doraemon',
      },
    ],
  },
  {
    id: 'shinchan',
    name: 'Shinchan',
    rank: 2,
    category: 'Comedy',
    tagline: 'Cheeky giggles & silly dances',
    description:
      'Meet the funniest five-year-old in Kasukabe! Shinchan turns ordinary family days and park walks into hilarious adventures.',
    cardBgLight: 'bg-[#FFF0E6]',
    cardBgDark: 'dark:bg-[#3A2322]',
    accentColor: '#EA580C',
    accentText: 'text-[#C2410C] dark:text-[#FDBA74]',
    imageUrl: '/src/assets/images/toon_mischief_kid_top2_1798565592419.jpg',
    officialChannelUrl: 'https://www.youtube.com/@kureshin_official',
    officialChannelLabel: 'Crayon Shin-chan Official',
    videos: [
      {
        id: 'shinchan-1',
        youtubeId: 'ocDkvAT4J_A',
        title: 'Shinchan: My Yōkai Monster Vacation Trailer',
        description:
          'Official trailer previewing a colorful, wacky, laugh-out-loud Shinchan family adventure movie.',
        duration: 'Trailer',
        channelName: 'Crayon Shin-chan Official',
        cartoonId: 'shinchan',
        cartoonName: 'Shinchan',
      },
      {
        id: 'shinchan-2',
        youtubeId: 'R6R8wNPYA5c',
        title: 'Shinchan: Kasukabe Dancers Official Preview',
        description:
          'Dance along with Shinchan and friends in this vibrant official movie trailer filled with silly surprises.',
        duration: 'Trailer',
        channelName: 'Crayon Shin-chan Official',
        cartoonId: 'shinchan',
        cartoonName: 'Shinchan',
      },
      {
        id: 'shinchan-3',
        youtubeId: 'BDxZhjtVWyc',
        title: 'Shinchan Special Teaser Clip',
        description:
          'A quick official teaser packed with Shinchan’s signature goofy energy and family laughs.',
        duration: 'Teaser',
        channelName: 'Crayon Shin-chan Official',
        cartoonId: 'shinchan',
        cartoonName: 'Shinchan',
      },
    ],
  },
  {
    id: 'chhota-bheem',
    name: 'Chhota Bheem',
    rank: 3,
    category: 'Action',
    tagline: 'Brave hero of Dholakpur',
    description:
      'Powered by kindness, courage, and yummy laddoos, Bheem and his loyal friends protect the sunny kingdom of Dholakpur.',
    cardBgLight: 'bg-[#FFF8DC]',
    cardBgDark: 'dark:bg-[#3A2E14]',
    accentColor: '#D97706',
    accentText: 'text-[#B45309] dark:text-[#FCD34D]',
    imageUrl: '/src/assets/images/toon_village_hero_top3_1798565593837.jpg',
    officialChannelUrl: 'https://www.youtube.com/@greengoldtv',
    officialChannelLabel: 'Green Gold TV Official',
    videos: [
      {
        id: 'bheem-1',
        youtubeId: 'rN0s2Z8h0vA',
        title: 'Chhota Bheem: Genie’s Magic Land',
        description:
          'Bheem, Chutki, Raju, and Jaggu step into a sparkling magical world full of tricky wishes and teamwork.',
        duration: 'Episode',
        channelName: 'Green Gold TV Official',
        cartoonId: 'chhota-bheem',
        cartoonName: 'Chhota Bheem',
      },
      {
        id: 'bheem-2',
        youtubeId: 'Gr0q1wULRVU',
        title: 'Chhota Bheem: The Curse of Bhrambhatt (Part 1)',
        description:
          'An exciting Dholakpur quest as Bheem solves a glowing mystery and stands up for his village.',
        duration: 'Episode',
        channelName: 'Green Gold TV Official',
        cartoonId: 'chhota-bheem',
        cartoonName: 'Chhota Bheem',
      },
      {
        id: 'bheem-3',
        youtubeId: 'eP_X6UynXkI',
        title: 'Chhota Bheem: Formula One Race',
        description:
          'Zoom onto the racetrack as Dholakpur’s favorite friends build speed and cheer for fair play!',
        duration: 'Episode',
        channelName: 'Green Gold TV Official',
        cartoonId: 'chhota-bheem',
        cartoonName: 'Chhota Bheem',
      },
    ],
  },
  {
    id: 'ninja-hattori',
    name: 'Ninja Hattori',
    rank: 4,
    category: 'Action',
    tagline: 'Swift leaps & loyal ninja help',
    description:
      'Ding-ding! Always ready with clever ninja tricks and a big heart, Hattori helps Kenichi out of everyday schoolyard mixes.',
    cardBgLight: 'bg-[#EEF1FF]',
    cardBgDark: 'dark:bg-[#1E274A]',
    accentColor: '#4F46E5',
    accentText: 'text-[#4338CA] dark:text-[#A5B4FC]',
    imageUrl: '/src/assets/images/toon_blue_ninja_top4_1798565593344.jpg',
    officialChannelUrl:
      'https://www.youtube.com/results?search_query=Ninja+Hattori+official',
    officialChannelLabel: 'Disney India / Sonic',
    videos: [
      {
        id: 'hattori-1',
        youtubeId: 'i8KanteAMdU',
        title: 'Ninja Hattori — Episode 34',
        description:
          'Watch Hattori use quick ninja wisdom and teamwork to brighten Kenichi’s day.',
        duration: 'Episode',
        channelName: 'Disney India Official',
        cartoonId: 'ninja-hattori',
        cartoonName: 'Ninja Hattori',
      },
      {
        id: 'hattori-2',
        youtubeId: 'Rf-ruFeeBNg',
        title: 'A Helpful Day With Hattori!',
        description:
          'A joyful compilation of Hattori’s kindest, funniest rooftop rescues and ninja lessons.',
        duration: 'Compilation',
        channelName: 'Disney India Official',
        cartoonId: 'ninja-hattori',
        cartoonName: 'Ninja Hattori',
      },
      {
        id: 'hattori-3',
        youtubeId: 'aXFelOH9mJs',
        title: 'Kenichi’s Funny Veggie Challenge',
        description:
          'Can Hattori help Kenichi finish his healthy veggies with a clever ninja trick?',
        duration: 'Episode Cut',
        channelName: 'Sonic Gang Official',
        cartoonId: 'ninja-hattori',
        cartoonName: 'Ninja Hattori',
      },
    ],
  },
  {
    id: 'tom-and-jerry',
    name: 'Tom and Jerry',
    rank: 5,
    category: 'Comedy',
    tagline: 'Timeless chases & giant laughs',
    description:
      'The world’s favorite slapstick duo! Watch clever traps, flying cheese wedges, and unforgettable friendship in every chase.',
    cardBgLight: 'bg-[#FFF3E0]',
    cardBgDark: 'dark:bg-[#2F2536]',
    accentColor: '#DB2777',
    accentText: 'text-[#BE185D] dark:text-[#F9A8D4]',
    imageUrl: '/src/assets/images/toon_cat_mouse_card_top5_1798565593518.jpg',
    officialChannelUrl: 'https://www.youtube.com/wbkids',
    officialChannelLabel: 'WB Kids Official',
    videos: [
      {
        id: 'tj-1',
        youtubeId: 'a-IvFUKbORs',
        title: 'Laugh Your Way Into the New Year! Mega Comp',
        description:
          'A huge official WB Kids compilation packed with Tom & Jerry’s funniest chases and classic slapstick gags.',
        duration: 'Mega Comp',
        channelName: 'WB Kids Official',
        cartoonId: 'tom-and-jerry',
        cartoonName: 'Tom and Jerry',
      },
      {
        id: 'tj-2',
        youtubeId: 'YQep-Tvl6No',
        title: 'Winter Tales! Tom and Jerry Tales',
        description:
          'Snowball fights, slippery ice rinks, and cozy winter giggles starring Tom and Jerry.',
        duration: 'Compilation',
        channelName: 'WB Kids Official',
        cartoonId: 'tom-and-jerry',
        cartoonName: 'Tom and Jerry',
      },
      {
        id: 'tj-3',
        youtubeId: '5u52v31YnKU',
        title: 'Holiday Classic Cartoons Mega Comp',
        description:
          'Timeless animated mischief and cheerful holiday classics straight from the WB Kids vault.',
        duration: 'Mega Comp',
        channelName: 'WB Kids Official',
        cartoonId: 'tom-and-jerry',
        cartoonName: 'Tom and Jerry',
      },
      {
        id: 'tj-4',
        youtubeId: 'bcIvYPILnrA',
        title: 'Welcome to the Jungle! Tom & Jerry',
        description:
          'Wild outdoor shenanigans as Tom and Jerry trade the living room for jungle fun.',
        duration: 'Compilation',
        channelName: 'WB Kids Official',
        cartoonId: 'tom-and-jerry',
        cartoonName: 'Tom and Jerry',
      },
    ],
  },
  {
    id: 'motu-patlu',
    name: 'Motu Patlu',
    category: 'Comedy',
    tagline: 'Samosa-powered town mischief',
    description:
      'In cheerful Furfuri Nagar, best buddies Motu and Patlu stumble into wild inventions, silly villains, and belly laughs.',
    cardBgLight: 'bg-[#FFF0F6]',
    cardBgDark: 'dark:bg-[#351E32]',
    accentColor: '#E11D48',
    accentText: 'text-[#BE123C] dark:text-[#FDA4AF]',
    officialChannelUrl: 'https://www.youtube.com/@WowKidz',
    officialChannelLabel: 'Wow Kidz Official',
    videos: [
      {
        id: 'mp-1',
        youtubeId: 'BxO8N3jDmiI',
        title: 'Man From Future | Time Travel Adventure',
        description:
          'A wacky visitor drops into Furfuri Nagar and sends Motu and Patlu zooming through time!',
        duration: 'Full Episode',
        channelName: 'Wow Kidz Official',
        cartoonId: 'motu-patlu',
        cartoonName: 'Motu Patlu',
      },
      {
        id: 'mp-2',
        youtubeId: 'UZ3zFMUt87A',
        title: 'Motu Aur Toy Aliens',
        description:
          'Tiny playful aliens crash-land right next to the tea stall in this hilarious kid-friendly episode.',
        duration: 'Full Episode',
        channelName: 'Wow Kidz Official',
        cartoonId: 'motu-patlu',
        cartoonName: 'Motu Patlu',
      },
      {
        id: 'mp-3',
        youtubeId: 'OqmRUkDKSNc',
        title: 'Welcome to Furfuri Nagar',
        description:
          'Meet the whole lively neighborhood gang for classic comedy and samosa-fueled fun.',
        duration: 'Compilation',
        channelName: 'Wow Kidz Official',
        cartoonId: 'motu-patlu',
        cartoonName: 'Motu Patlu',
      },
    ],
  },
  {
    id: 'oggy',
    name: 'Oggy and the Cockroaches',
    category: 'Comedy',
    tagline: 'Wacky cat vs silly trio',
    description:
      'Poor Oggy just wants a peaceful nap and a yummy snack—but three goofy prankster cockroaches have other plans!',
    cardBgLight: 'bg-[#E6FAFF]',
    cardBgDark: 'dark:bg-[#143040]',
    accentColor: '#0891B2',
    accentText: 'text-[#0E7490] dark:text-[#67E8F9]',
    officialChannelUrl: 'https://www.youtube.com/oggy',
    officialChannelLabel: 'Official Oggy Channel',
    videos: [
      {
        id: 'oggy-1',
        youtubeId: 'jMtFhvXJG70',
        title: 'Oggy’s Holiday Reunion!',
        description:
          'A full episode collection bursting with bouncy chase scenes, silly pranks, and zero-stop giggles.',
        duration: 'Collection',
        channelName: 'Official Oggy Channel',
        cartoonId: 'oggy',
        cartoonName: 'Oggy and the Cockroaches',
      },
      {
        id: 'oggy-2',
        youtubeId: 'yhcvYt-d3to',
        title: 'Don’t Feed the Snakes!',
        description:
          'Watch Oggy scramble to keep his bright pink house calm when mischievous surprises show up.',
        duration: 'Collection',
        channelName: 'Official Oggy Channel',
        cartoonId: 'oggy',
        cartoonName: 'Oggy and the Cockroaches',
      },
    ],
  },
  {
    id: 'pokemon',
    name: 'Pokémon',
    category: 'Adventure',
    tagline: 'Friendship & bright journeys',
    description:
      'Travel across sunny regions alongside energetic trainers and adorable electric buddies discovering teamwork and wonder.',
    cardBgLight: 'bg-[#FEFAE0]',
    cardBgDark: 'dark:bg-[#332E14]',
    accentColor: '#CA8A04',
    accentText: 'text-[#A16207] dark:text-[#FDE047]',
    officialChannelUrl: 'https://www.youtube.com/@OfficialPokémonTV',
    officialChannelLabel: 'Pokémon TV Official',
    videos: [
      {
        id: 'poke-1',
        youtubeId: 'EXAy0Gb06NQ',
        title: 'Pokémon Journeys EP1: Enter Pikachu!',
        description:
          'Discover the heartwarming origin story of how a tiny yellow Pichu became everyone’s favorite Pikachu.',
        duration: 'Full Episode',
        channelName: 'Official Pokémon Asia',
        cartoonId: 'pokemon',
        cartoonName: 'Pokémon',
      },
      {
        id: 'poke-2',
        youtubeId: 'RQFsDyyxhDA',
        title: 'Pokémon XY EP89: Lights! Camera! Pika!',
        description:
          'Pikachu steps into the movie spotlight for a sparkling, hilarious filmmaking adventure!',
        duration: 'Full Episode',
        channelName: 'Official Pokémon Asia',
        cartoonId: 'pokemon',
        cartoonName: 'Pokémon',
      },
    ],
  },
  {
    id: 'mr-bean',
    name: 'Mr. Bean Animated',
    category: 'Comedy',
    tagline: 'Goofy ideas & Teddy hugs',
    description:
      'With his beloved brown Teddy and trusty mini car, Mr. Bean turns simple everyday errands into laugh-filled puzzles.',
    cardBgLight: 'bg-[#ECFDF5]',
    cardBgDark: 'dark:bg-[#163329]',
    accentColor: '#059669',
    accentText: 'text-[#047857] dark:text-[#6EE7B7]',
    officialChannelUrl: 'https://www.youtube.com/@MrBean',
    officialChannelLabel: 'Official Mr. Bean',
    videos: [
      {
        id: 'bean-1',
        youtubeId: 'rBDjl90DyPc',
        title: 'Mr. Bean Accidentally Sends Teddy to the Dump!',
        description:
          'Hold onto your hat! Mr. Bean races to rescue his favorite fuzzy friend Teddy in this beloved episode.',
        duration: 'Full Episode',
        channelName: 'Official Mr. Bean',
        cartoonId: 'mr-bean',
        cartoonName: 'Mr. Bean Animated',
      },
      {
        id: 'bean-2',
        youtubeId: 'Nv-KvxRMVAI',
        title: 'The Amazing Grandfather Clock',
        description:
          'Tick-tock trouble starts when Mr. Bean tries to fix a giant noisy clock all by himself.',
        duration: 'Full Episode',
        channelName: 'Official Mr. Bean',
        cartoonId: 'mr-bean',
        cartoonName: 'Mr. Bean Animated',
      },
      {
        id: 'bean-3',
        youtubeId: 'MfKr8WdAdsA',
        title: 'Mr. Bean Animated & Toads Invasion',
        description:
          'A ribbit-ing afternoon full of hopping surprises and clever cartoon comedy.',
        duration: 'Full Episode',
        channelName: 'Official Mr. Bean',
        cartoonId: 'mr-bean',
        cartoonName: 'Mr. Bean Animated',
      },
    ],
  },
  {
    id: 'jungle-book',
    name: 'The Jungle Book',
    category: 'Adventure',
    tagline: 'Wild wonders & true friends',
    description:
      'Swing through emerald canopies with cheerful Mowgli, cuddly Baloo, and loyal Bagheera on sunny jungle journeys.',
    cardBgLight: 'bg-[#F0FDF4]',
    cardBgDark: 'dark:bg-[#183322]',
    accentColor: '#16A34A',
    accentText: 'text-[#15803D] dark:text-[#86EFAC]',
    officialChannelUrl: 'https://www.youtube.com/@powerkidsworld',
    officialChannelLabel: 'PowerKids World',
    videos: [
      {
        id: 'jb-1',
        youtubeId: '1bqm65pE6C4',
        title: 'Tabaqui’s Clever Schemes',
        description:
          'Mowgli and his forest friends team up to outsmart silly jungle tricks in this sunny episode.',
        duration: 'Full Episode',
        channelName: 'PowerKids World',
        cartoonId: 'jungle-book',
        cartoonName: 'The Jungle Book',
      },
      {
        id: 'jb-2',
        youtubeId: 'EOSyloW4FR8',
        title: 'Akela & The Wolf Pack',
        description:
          'Learn about courage, loyalty, and family under the towering jungle treetops.',
        duration: 'Full Episode',
        channelName: 'PowerKids World',
        cartoonId: 'jungle-book',
        cartoonName: 'The Jungle Book',
      },
      {
        id: 'jb-3',
        youtubeId: 'm03iEoK5O0E',
        title: 'Darzee’s High Flight',
        description:
          'Soar above sparkling waterfalls with tiny bird friend Darzee and brave Mowgli.',
        duration: 'Full Episode',
        channelName: 'PowerKids World',
        cartoonId: 'jungle-book',
        cartoonName: 'The Jungle Book',
      },
    ],
  },
];

export const GALLERY_VIDEOS: CartoonVideo[] = [
  CARTOONS[0].videos[0], // Doraemon
  CARTOONS[4].videos[0], // Tom and Jerry
  CARTOONS[2].videos[0], // Chhota Bheem
  CARTOONS[1].videos[0], // Shinchan
  CARTOONS[3].videos[1], // Ninja Hattori
  CARTOONS[7].videos[0], // Pokémon
  CARTOONS[8].videos[0], // Mr. Bean
  CARTOONS[5].videos[0], // Motu Patlu
  CARTOONS[6].videos[0], // Oggy
  CARTOONS[9].videos[0], // Jungle Book
];

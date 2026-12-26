export interface MusicTrack {
  id: number;
  title: string;
  artist: string;
  album: string;
  trackId: number;
  artworkUrl: string;
  previewUrl: string;
  appleMusicUrl: string;
  spotifySearchUrl: string;
  durationSec: number;
  accent: string;
  // Built-in Web Audio API Lo-Fi Vinyl Synth fallback & alternate mode
  bpm: number;
  chords: number[][]; // MIDI note arrays for 4-bar lo-fi progression
}

const sp = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;

export const DEFAULT_TRACK_INDEX = 5; // Unforgettable ft. Swae Lee

export const playlist: MusicTrack[] = [
  {
    id: 0,
    title: 'Truth or Dare',
    artist: 'Tyla',
    album: 'TYLA',
    trackId: 1717680252,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/6f/e3/09/6fe30938-89fb-e4ae-d67a-648746c26db1/196871668248.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/18/95/1e/18951e1c-0bd4-d3f2-9cfb-e7a3a63d88f7/mzaf_1392638384400347593.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/truth-or-dare/1717680174?i=1717680252&uo=4',
    spotifySearchUrl: sp('Tyla Truth or Dare'),
    durationSec: 190,
    accent: '#F59E0B',
    bpm: 112,
    chords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 65],
      [52, 55, 59, 62],
    ],
  },
  {
    id: 1,
    title: 'Rush',
    artist: 'Ayra Starr',
    album: '19 & Dangerous (Deluxe)',
    trackId: 1642898573,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/93/c1/9293c1af-2881-bcb7-439f-99a516e5d715/5059449090122.png/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a0/0c/07/a00c0745-9162-1e7f-af70-b92f891a728e/mzaf_12267370392753596352.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/rush/1642898371?i=1642898573&uo=4',
    spotifySearchUrl: sp('Ayra Starr Rush'),
    durationSec: 185,
    accent: '#EF4444',
    bpm: 100,
    chords: [
      [58, 61, 65, 68],
      [54, 58, 61, 65],
      [51, 54, 58, 61],
      [56, 60, 63, 66],
    ],
  },
  {
    id: 2,
    title: 'WILDFLOWER',
    artist: 'Billie Eilish',
    album: 'HIT ME HARD AND SOFT',
    trackId: 1739659144,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/de/c3/e8/dec3e884-7237-9622-718a-12c5f48c5ca2/mzaf_3134455671785145822.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/wildflower/1739659134?i=1739659144&uo=4',
    spotifySearchUrl: sp('Billie Eilish WILDFLOWER'),
    durationSec: 261,
    accent: '#3B82F6',
    bpm: 74,
    chords: [
      [54, 57, 61, 64],
      [50, 54, 57, 61],
      [52, 56, 59, 64],
      [57, 61, 64, 68],
    ],
  },
  {
    id: 3,
    title: "We Don't Talk Anymore",
    artist: 'Charlie Puth',
    album: 'Nine Track Mind',
    trackId: 1031416185,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/7e/05/fd/7e05fd3e-597b-db52-5d87-3ed146d2e2bb/mzm.omtrmqdi.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a9/05/42/a905420d-535d-e9f7-7885-b8e9c9831b70/mzaf_930790171806791983.plus.aac.p.m4a',
    appleMusicUrl:
      'https://music.apple.com/us/album/we-dont-talk-anymore-feat-selena-gomez/1031416178?i=1031416185&uo=4',
    spotifySearchUrl: sp("Charlie Puth We Don't Talk Anymore"),
    durationSec: 218,
    accent: '#60A5FA',
    bpm: 100,
    chords: [
      [57, 61, 64, 68],
      [59, 63, 66, 70],
      [56, 59, 63, 66],
      [49, 52, 56, 59],
    ],
  },
  {
    id: 4,
    title: 'Raindance (ft. Tems)',
    artist: 'Dave',
    album: 'The Boy Who Played the Harp',
    trackId: 1847992612,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/99/49/24/9949241c-e52c-3018-eae8-c686013a7474/25UM1IM68216.rgb.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d6/f4/71/d6f47137-43b6-8dce-4b2c-0827045c68ae/mzaf_15227156188895023873.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/raindance/1847992481?i=1847992612&uo=4',
    spotifySearchUrl: sp('Dave Raindance Tems'),
    durationSec: 220,
    accent: '#A1A1AA',
    bpm: 92,
    chords: [
      [50, 53, 57, 60],
      [55, 58, 62, 65],
      [48, 52, 55, 59],
      [53, 57, 60, 64],
    ],
  },
  {
    id: 5,
    title: 'Unforgettable ft. Swae Lee',
    artist: 'French Montana',
    album: 'Jungle Rules',
    trackId: 1254531914,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/53/78/e7/5378e7ed-1d0c-0d7c-4673-0b9d730ddd7d/886446572765.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a4/36/66/a436662e-e2e2-e8ea-ab02-b3a6cfde88dc/mzaf_8801288335502066775.plus.aac.p.m4a',
    appleMusicUrl:
      'https://music.apple.com/us/album/unforgettable-feat-swae-lee/1254531365?i=1254531914&uo=4',
    spotifySearchUrl: sp('French Montana Unforgettable Swae Lee'),
    durationSec: 234,
    accent: '#E8F020',
    bpm: 98,
    chords: [
      [57, 60, 64, 67],
      [55, 59, 62, 65],
      [53, 57, 60, 64],
      [52, 55, 59, 62],
    ],
  },
  {
    id: 6,
    title: 'Too Sweet',
    artist: 'Hozier',
    album: 'Unheard - EP',
    trackId: 1735414394,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/98/80/95/98809581-4a0e-68a6-04de-b72492e35939/196871908191.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a6/61/fc/a661fcaf-f8e5-03db-36f3-31f2e196b1a5/mzaf_18300083713037280538.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/too-sweet/1735414393?i=1735414394&uo=4',
    spotifySearchUrl: sp('Hozier Too Sweet'),
    durationSec: 251,
    accent: '#D97706',
    bpm: 117,
    chords: [
      [55, 58, 62, 65],
      [51, 55, 58, 62],
      [53, 57, 60, 64],
      [50, 53, 57, 60],
    ],
  },
  {
    id: 7,
    title: 'Folded',
    artist: 'Kehlani',
    album: 'Kehlani',
    trackId: 1885055409,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/da/ea/6c/daea6c92-0990-d691-3283-6f019c4c8529/075679584670.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/0e/04/12/0e041222-09a2-1e8a-a0d5-513721bf8e71/mzaf_13958734421753567020.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/folded/1885055310?i=1885055409&uo=4',
    spotifySearchUrl: sp('Kehlani Folded'),
    durationSec: 238,
    accent: '#EC4899',
    bpm: 88,
    chords: [
      [56, 60, 63, 67],
      [53, 56, 60, 63],
      [51, 55, 58, 62],
      [58, 62, 65, 68],
    ],
  },
  {
    id: 8,
    title: 'Pehla Pyaar',
    artist: 'Armaan Malik, Vishal Mishra',
    album: 'Kabir Singh (OST)',
    trackId: 1468448746,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/f6/70/84/f6708434-0123-ff36-0ac3-7401e8cf0f94/8902894360807_cover.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/37/87/d4378792-2886-6832-4142-39d9584c527c/mzaf_5034561154529818766.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/pehla-pyaar/1468448737?i=1468448746&uo=4',
    spotifySearchUrl: sp('Pehla Pyaar Vishal Mishra Armaan Malik'),
    durationSec: 273,
    accent: '#F43F5E',
    bpm: 78,
    chords: [
      [53, 57, 60, 64],
      [50, 53, 57, 60],
      [58, 62, 65, 69],
      [48, 52, 55, 60],
    ],
  },
  {
    id: 9,
    title: 'Co2',
    artist: 'Prateek Kuhad',
    album: 'The Way That Lovers Do',
    trackId: 1614528378,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/13/b2/5e/13b25e33-746d-9567-0c36-b11af5b55ab0/075679754943.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3a/2b/9e/3a2b9e23-6381-5513-bfbd-c77a8d82beb0/mzaf_325522060342302711.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/co2/1614527914?i=1614528378&uo=4',
    spotifySearchUrl: sp('Prateek Kuhad Co2'),
    durationSec: 164,
    accent: '#10B981',
    bpm: 84,
    chords: [
      [52, 56, 59, 63],
      [57, 61, 64, 68],
      [54, 57, 61, 64],
      [59, 63, 66, 70],
    ],
  },
  {
    id: 10,
    title: 'SG',
    artist: 'DJ Snake, Ozuna, Megan Thee Stallion, LISA',
    album: 'SG - Single',
    trackId: 1590925639,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b4/71/e1/b471e13b-b846-16de-28dc-ed4903da4630/21UM1IM27799.rgb.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/37/43/86/374386f2-4c90-75e5-e375-d2965d6d88ae/mzaf_7585503320919727119.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/sg/1590925628?i=1590925639&uo=4',
    spotifySearchUrl: sp('DJ Snake SG Ozuna LISA'),
    durationSec: 226,
    accent: '#F97316',
    bpm: 100,
    chords: [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [52, 55, 59, 62],
      [55, 59, 62, 65],
    ],
  },
  {
    id: 11,
    title: 'back to friends',
    artist: 'sombr',
    album: 'back to friends - Single',
    trackId: 1786481197,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5d/d5/ad/5dd5ad1b-fabf-9218-77f0-3adbfd5328ac/054391237118.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/63/7d/d7637dec-cf2d-1455-3398-f1a6340359d0/mzaf_88927986796632454.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/back-to-friends/1786481196?i=1786481197&uo=4',
    spotifySearchUrl: sp('sombr back to friends'),
    durationSec: 199,
    accent: '#818CF8',
    bpm: 94,
    chords: [
      [50, 54, 57, 61],
      [55, 59, 62, 66],
      [52, 55, 59, 62],
      [57, 61, 64, 67],
    ],
  },
  {
    id: 12,
    title: 'Kill Bill',
    artist: 'SZA',
    album: 'SOS',
    trackId: 1657869393,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bd/3b/a9/bd3ba9fb-9609-144f-bcfe-ead67b5f6ab3/196589564931.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/45/2b/ea/452bead6-c7f5-82d4-f5f7-ec876014b4cc/mzaf_2905911853279084717.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/kill-bill/1657869377?i=1657869393&uo=4',
    spotifySearchUrl: sp('SZA Kill Bill'),
    durationSec: 154,
    accent: '#38BDF8',
    bpm: 89,
    chords: [
      [56, 59, 63, 66],
      [49, 52, 56, 59],
      [54, 58, 61, 65],
      [59, 63, 66, 70],
    ],
  },
  {
    id: 13,
    title: 'you broke me first',
    artist: 'Tate McRae',
    album: 'you broke me first - Single',
    trackId: 1596755280,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/0d/d5/d1/0dd5d1b2-ca9c-dfc7-68e1-9197c2567e72/886449764150.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/90/28/f2/9028f2a6-c85c-985b-2540-1dd5b042019e/mzaf_5155984303919743655.plus.aac.p.m4a',
    appleMusicUrl:
      'https://music.apple.com/us/album/you-broke-me-first/1596755272?i=1596755280&uo=4',
    spotifySearchUrl: sp('Tate McRae you broke me first'),
    durationSec: 147,
    accent: '#C084FC',
    bpm: 124,
    chords: [
      [52, 55, 59, 62],
      [48, 52, 55, 59],
      [55, 59, 62, 66],
      [50, 54, 57, 62],
    ],
  },
  {
    id: 14,
    title: 'Zaalima',
    artist: 'Arijit Singh & Harshdeep Kaur',
    album: 'Raees (OST)',
    trackId: 1529525315,
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/1c/f2/3f/1cf23fe8-700b-f3ee-a6f5-5db99c40beb5/840780181069.png/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/db/ae/fc/dbaefc74-0d6c-ec3b-86c6-503e89eca2a1/mzaf_16093767555560391194.plus.aac.p.m4a',
    appleMusicUrl: 'https://music.apple.com/us/album/zaalima/1529525310?i=1529525315&uo=4',
    spotifySearchUrl: sp('Zaalima Arijit Singh Harshdeep Kaur'),
    durationSec: 299,
    accent: '#EAB308',
    bpm: 90,
    chords: [
      [58, 62, 65, 69],
      [55, 58, 62, 65],
      [51, 55, 58, 62],
      [53, 57, 60, 64],
    ],
  },
];

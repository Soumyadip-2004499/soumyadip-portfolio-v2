export interface MusicTrack {
  id: number;
  title: string;
  artist: string;
  album: string;
  src: string;
  artworkUrl: string;
  spotifySearchUrl: string;
  accent: string;
  vibeTag: string;
}

const sp = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;
const local = (fileName: string) => `/music/${encodeURIComponent(fileName)}`;

export const DEFAULT_TRACK_INDEX = 0; // Prateek Kuhad - Co2.m4a

export const playlist: MusicTrack[] = [
  {
    id: 0,
    title: 'Co2',
    artist: 'Prateek Kuhad',
    album: 'The Way That Lovers Do',
    src: local('Prateek Kuhad - Co2.m4a'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/13/b2/5e/13b25e33-746d-9567-0c36-b11af5b55ab0/075679754943.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('Prateek Kuhad Co2'),
    accent: '#E8F020',
    vibeTag: 'INDIE ACOUSTIC',
  },
  {
    id: 1,
    title: 'BIRDS OF A FEATHER',
    artist: 'Billie Eilish',
    album: 'HIT ME HARD AND SOFT',
    src: local('BIRDS OF A FEATHER - Billie Eilish.mp3'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('Billie Eilish BIRDS OF A FEATHER'),
    accent: '#3B82F6',
    vibeTag: 'DREAM POP',
  },
  {
    id: 2,
    title: "We Don't Talk Anymore",
    artist: 'Charlie Puth (feat. Selena Gomez)',
    album: 'Nine Track Mind',
    src: local('Charlie-puth-we-dont-talk-anymore.mp3'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/7e/05/fd/7e05fd3e-597b-db52-5d87-3ed146d2e2bb/mzm.omtrmqdi.jpg/600x600bb.jpg',
    spotifySearchUrl: sp("Charlie Puth We Don't Talk Anymore"),
    accent: '#60A5FA',
    vibeTag: 'POP',
  },
  {
    id: 3,
    title: 'Runaway',
    artist: 'AURORA',
    album: 'All My Demons Greeting Me as a Friend',
    src: local('AURORA - Runaway.m4a'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b7/5f/76/b75f7659-c7ac-36d8-e01f-2f6d02f5ef34/5056167160632.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('AURORA Runaway'),
    accent: '#94A3B8',
    vibeTag: 'INDIE',
  },
  {
    id: 4,
    title: 'Until I Found You',
    artist: 'Stephen Sanchez',
    album: 'Until I Found You - Single',
    src: local('Stephen Sanchez - Until I Found You.mp3'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/64/d2/c5/64d2c511-67f4-ae09-5153-d39c3da413a3/21UMGIM75467.rgb.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('Stephen Sanchez Until I Found You'),
    accent: '#F59E0B',
    vibeTag: 'RETRO SOUL',
  },
  {
    id: 5,
    title: 'I Think They Call This Love',
    artist: 'Elliot James Reay',
    album: 'I Think They Call This Love - Single',
    src: local('Elliot James Reay - I Think They Call This Love.m4a'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/30/a8/f1/30a8f1b6-e75d-55b4-ee88-667a062e0103/24UM1IM12416.rgb.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('Elliot James Reay I Think They Call This Love'),
    accent: '#F97316',
    vibeTag: 'VINTAGE POP',
  },
  {
    id: 6,
    title: 'At My Worst',
    artist: 'Pink Sweat$',
    album: 'At My Worst - Single',
    src: local('Pink Sweats - At My Worst.m4a'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/14/43/11/14431117-a504-f6f5-2f8d-0805e77ba809/075679792013.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('Pink Sweats At My Worst'),
    accent: '#EC4899',
    vibeTag: 'SOFT R&B',
  },
  {
    id: 7,
    title: 'Somewhere Only We Know',
    artist: 'Keane',
    album: 'Somewhere Only We Know - EP',
    src: local('Somewhere-only-we-know.mp3'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/89/a6/f7/89a6f7be-a0e0-2524-a13b-6b5df7b7534a/06UMGIM24399.rgb.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('Keane Somewhere Only We Know'),
    accent: '#22C55E',
    vibeTag: 'SOFT ROCK',
  },
  {
    id: 8,
    title: 'Mood (feat. iann dior)',
    artist: '24kGoldn',
    album: 'El Dorado',
    src: local('24kgoldn - Mood (feat. iann dior).mp3'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/ac/fe/35/acfe3571-3872-92c6-e208-072fe362d7c3/886449095070.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('24kGoldn Mood iann dior'),
    accent: '#FACC15',
    vibeTag: 'POP',
  },
  {
    id: 9,
    title: 'JUST A BOY',
    artist: 'DrINsaNE',
    album: 'JUST A BOY - Single',
    src: local('JUST_A_BOY.m4a'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/02/09/1f/02091f82-9396-6855-f155-dbc0e95188d5/cover.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('DrINsaNE JUST A BOY'),
    accent: '#A855F7',
    vibeTag: 'TRACK',
  },
  {
    id: 10,
    title: 'Write This Down',
    artist: 'SoulChef (feat. Nieve)',
    album: 'Escapism',
    src: local('smoke-write-this-down.mp3'),
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d8/bc/2b/d8bc2b62-82f5-b290-062b-37b0929702ca/196621710296_cover.jpg/600x600bb.jpg',
    spotifySearchUrl: sp('SoulChef Write This Down'),
    accent: '#64748B',
    vibeTag: 'CHILL HOP',
  },
];

export const animeList = [
  { id: 1, slug: 'VVU9CS', title: 'Attack on Titan', type: 'TV', status: 'Completed', episodes: 25, score: 8.0, added: 'May 25, 2026', poster: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg' },
  { id: 2, slug: '6PN2AS', title: 'One Piece', type: 'TV', status: 'Not Yet Aired', episodes: null, score: 8.0, added: 'May 24, 2026', poster: 'https://cdn.myanimelist.net/images/anime/6/13885.jpg' },
  { id: 3, slug: '815AKO', title: 'Baka & Test: Summon the Beasts', type: 'TV', status: 'Completed', episodes: 13, score: null, added: 'May 25, 2026', poster: 'https://cdn.myanimelist.net/images/anime/1/50389.jpg' },
  { id: 4, slug: '62ZO5C', title: 'Solo Leveling Season 2: Arise from the Shadow', type: 'TV', status: 'Completed', episodes: 13, score: 6.0, added: 'May 23, 2026', poster: 'https://cdn.myanimelist.net/images/anime/1/138851.jpg' },
];

export const episodes = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  anime: i === 0 ? 'Solo Leveling Season 2: Arise from the Shadow' : 'One Piece',
  ep: i === 0 ? 1 : i,
  title: `Episode ${i === 0 ? 1 : i}`,
  sub: true,
  dub: i !== 0,
}));

export const genres = [
  { id: 1, name: 'Action', slug: 'action', anime: 3 },
  { id: 2, name: 'Adult Cast', slug: 'adult-cast', anime: 1 },
  { id: 3, name: 'Adventure', slug: 'adventure', anime: 2 },
  { id: 4, name: 'Award Winning', slug: 'award-winning', anime: 1 },
  { id: 5, name: 'Comedy', slug: 'comedy', anime: 1 },
  { id: 6, name: 'Drama', slug: 'drama', anime: 1 },
  { id: 7, name: 'Fantasy', slug: 'fantasy', anime: 2 },
  { id: 8, name: 'Gore', slug: 'gore', anime: 0 },
  { id: 9, name: 'Love Polygon', slug: 'love-polygon', anime: 1 },
  { id: 10, name: 'Military', slug: 'military', anime: 0 },
  { id: 11, name: 'Romance', slug: 'romance', anime: 1 },
  { id: 12, name: 'School', slug: 'school', anime: 1 },
  { id: 13, name: 'Shounen', slug: 'shounen', anime: 2 },
  { id: 14, name: 'Survival', slug: 'survival', anime: 0 },
  { id: 15, name: 'Suspense', slug: 'suspense', anime: 1 },
  { id: 16, name: 'Urban Fantasy', slug: 'urban-fantasy', anime: 1 },
];

export const producers = [
  { id: 1, name: 'Aniplex', slug: 'aniplex', anime: 1 },
  { id: 2, name: 'Cospa', slug: 'cospa', anime: 1 },
  { id: 3, name: 'Crunchyroll', slug: 'crunchyroll', anime: 1 },
  { id: 4, name: 'D&C Media', slug: 'dc-media', anime: 1 },
  { id: 5, name: 'Dentsu', slug: 'dentsu', anime: 1 },
  { id: 6, name: 'Fuji TV', slug: 'fuji-tv', anime: 1 },
  { id: 7, name: 'Kakao piccoma', slug: 'kakao-piccoma', anime: 1 },
  { id: 8, name: 'Kodansha', slug: 'kodansha', anime: 1 },
  { id: 9, name: 'Lantis', slug: 'lantis', anime: 1 },
  { id: 10, name: 'Mainichi Broadcasting System', slug: 'mainichi-broadcasting-system', anime: 1 },
  { id: 11, name: 'Media Factory', slug: 'media-factory', anime: 1 },
  { id: 12, name: 'Netmarble', slug: 'netmarble', anime: 1 },
  { id: 13, name: 'Omnibus Promotion', slug: 'omnibus-promotion', anime: 1 },
  { id: 14, name: 'Pony Canyon', slug: 'pony-canyon', anime: 1 },
  { id: 15, name: 'Pony Canyon Enterprises', slug: 'pony-canyon-enterprises', anime: 1 },
  { id: 16, name: 'Production I.G', slug: 'production-ig', anime: 1 },
  { id: 17, name: 'Sonilude', slug: 'sonilude', anime: 1 },
  { id: 18, name: 'T.O Entertainment', slug: 'to-entertainment', anime: 1 },
  { id: 19, name: 'TAP', slug: 'tap', anime: 1 },
];

export const studios = [
  { id: 1, name: 'A-1 Pictures', slug: 'a-1-pictures', anime: 1 },
  { id: 2, name: 'SILVER LINK.', slug: 'silver-link', anime: 1 },
  { id: 3, name: 'Toei Animation', slug: 'toei-animation', anime: 1 },
  { id: 4, name: 'Wit Studio', slug: 'wit-studio', anime: 1 },
];

export const users = [
  { id: 1, name: 'Admin', email: 'saiflaghari04@gmail.com', role: 'Admin', status: 'Active', joined: 'May 23, 2026' },
];

export const comments = [
  { id: 1, user: 'Admin', text: 'nested reply 6', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 0 },
  { id: 2, user: 'Admin', text: 'nested reply 5', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 3, user: 'Admin', text: 'nested reply 4', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 4, user: 'Admin', text: 'nested reply 3', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 5, user: 'Admin', text: 'nested reply 2', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 6, user: 'Admin', text: 'reply to anime comment', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 7, user: 'Admin', text: 'testing anime comment', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 8, user: 'Admin', text: 'replytest', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 0 },
  { id: 9, user: 'Admin', text: 'Test||spoiler||- **jdslfks** afds> sdfsd > sdfsd', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 1 },
  { id: 10, user: 'Admin', text: 'Test||spoiler||- **jdslfks** afds> sdfsd > sdfsd', context: 'Solo Leveling Season 2: Arise from the Shadow', episode: 'Ep 1', status: 'Visible', date: 'May 24, 2026', replies: 0 },
];

export const reports = [
  { id: 1, anime: 'Solo Leveling Season 2...', episode: 'Episode 1', issueType: 'Wrong Skip Time', reports: 1, status: 'Open', lastReported: 'May 24, 2026' },
  { id: 2, anime: 'Solo Leveling Season 2...', episode: 'Episode 1', issueType: 'Audio Not Synced', reports: 1, status: 'Fixed', lastReported: 'May 24, 2026' },
  { id: 3, anime: 'Solo Leveling Season 2...', episode: 'Episode 1', issueType: 'Wrong Skip Time', reports: 1, status: 'Fixed', lastReported: 'May 24, 2026' },
];

export const requests = [
  { id: 1, title: 'TEst', ip: '127.0.0.1', reference: '12312', details: 'test request', status: 'New', submitted: 'May 25, 2026' },
];

export const contacts = [
  { id: 1, email: 'saiflaghari04@gmail.com', ip: '127.0.0.1', subject: 'testse subject', message: 'dkfjaldf', status: 'Resolved', date: 'May 25, 2026' },
];

export const importJobs = [
  { id: 1, startedBy: 'Admin', malId: '#21', sub: 1163, dub: 1133, progress: 100, status: 'Completed', started: 'May 25, 2026, 12:44 PM' },
  { id: 2, startedBy: 'Admin', malId: '#16498', sub: 25, dub: 25, progress: 100, status: 'Completed', started: 'May 25, 2026, 12:32 PM' },
  { id: 3, startedBy: 'Admin', malId: '#21', sub: 1163, dub: 1133, progress: 100, status: 'Completed', started: 'May 25, 2026, 03:19 AM' },
];

export const mediaFiles = [
  { id: 1, name: '47347l.jpg', size: '623 KB', dimensions: '386×600' },
  { id: 2, name: '138851l.jpg', size: '152.8 KB', dimensions: '385×600' },
  { id: 3, name: '50389l.jpg', size: '401 KB', dimensions: '310×450' },
  { id: 4, name: '50389l.jpg', size: '401 KB', dimensions: '310×450' },
  { id: 5, name: '138851l.jpg', size: '152.8 KB', dimensions: '385×600' },
  { id: 6, name: '37585a3ffa8ec292ee9e2255f3f63b48c.jpg', size: '17.5 KB', dimensions: '500×141' },
  { id: 7, name: '37585a3ffa8ec292ee9e2255f3f63b48c.jpg', size: '25.8 KB', dimensions: '513×513' },
  { id: 8, name: '138851l.jpg', size: '152.8 KB', dimensions: '385×600' },
  { id: 9, name: 'screenshot.png', size: '1.2 MB', dimensions: '1919×1079' },
];

export const scheduleEntries = [
  { id: 1, anime: 'Solo Leveling Season 2: Arise from the Shadow', date: '2026-05-25', time: '05:00 AM', episode: 2, lang: 'SUB', status: 'SCHEDULED' },
  { id: 2, anime: 'One Piece', date: '2026-05-24', time: '09:00 AM', episode: 1100, lang: 'DUB', status: 'SCHEDULED' },
  { id: 3, anime: 'Solo Leveling Season 2: Arise from the Shadow', date: '2026-05-23', time: '05:00 AM', episode: 1, lang: 'SUB', status: 'SCHEDULED' },
];

export const viewsChartData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(2026, 3, 27 + i).toLocaleDateString('en-US', { month: 'short', day: '2-digit' }),
  views: Math.random() < 0.9 ? 0 : Math.floor(Math.random() * 4),
}));

export const topAnime = [
  { rank: 1, title: 'Solo Leveling Season 2: Arise from the Shadow', status: 'completed', type: 'TV', views: 0 },
  { rank: 2, title: 'One Piece', status: 'not_yet_aired', type: 'TV', views: 0 },
  { rank: 3, title: 'Attack on Titan', status: 'completed', type: 'TV', views: 0 },
];

export const recentReports = [
  { id: 1, anime: 'Solo Leveling Season 2: Arise from the Shadow', issue: 'wrong skip time', count: 1, status: 'open' },
  { id: 2, anime: 'Solo Leveling Season 2: Arise from the Shadow', issue: 'audio not synced', count: 1, status: 'fixed' },
  { id: 3, anime: 'Solo Leveling Season 2: Arise from the Shadow', issue: 'wrong skip time', count: 1, status: 'fixed' },
];

export const seoSettings = {
  general: { titleSeparator: '|', siteNameOverride: 'AnimeKai', googleSearchConsole: '', bingWebmasterTools: '', yandexWebmaster: '' },
  homepage: { seoTitle: '{{site}} - Watch Free HD Anime Online with Sub and Dub', metaDescription: 'Watch and download anime in HD for free. Stream your favorite subbed and dubbed anime series and movies anytime.', socialTitle: '{{site}} - Watch Free HD Anime Online with Sub and Dub', socialDescription: 'Watch and download anime in HD for free. Stream your favorite subbed and dubbed anime series and movies anytime.' },
};

export const siteSettings = {
  general: { siteName: 'AnimeKai', tagline: 'Watch anime online free', siteDescription: '', contactEmail: '', maintenanceMode: false },
  content: { defaultLanguage: 'sub', episodesPerPage: 30, commentsEnabled: true, ratingsEnabled: true, allowPublicWatchlists: true },
  security: { allowRegistrations: true, requireEmailVerification: false },
  scripts: { headerScripts: '<!-- Google Analytics -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>', footerScripts: '<!-- Live chat or custom widget -->\n<script>/* your code here */</script>' },
};

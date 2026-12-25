// ─────────────────────────────────────────────────────────────
//  RELEASES — the only place to edit when a new song comes out.
//
//  For an upcoming song: status 'coming-soon', and optionally a releaseDate
//  to show a countdown that flips the site to "Out Now" by itself.
//
//  On release day: set status to 'out-now', paste the Spotify track ID
//  (the part after open.spotify.com/track/ and before any "?") and fill in
//  links. Services left out are not shown; links left as '' show as "Soon".
// ─────────────────────────────────────────────────────────────

const FEATURED_RELEASE = {
  title: 'Ah Need You So',
  year: 2026,
  status: 'out-now',              // 'coming-soon' | 'out-now'
  releaseDate: '',                // e.g. '2026-12-19T00:00:00-04:00'
  lyric: 'Girl without you ah doh feel whole',   // big drifting line under the hero; '' hides it
  cover: 'assets/releases/ah-need-you-so',   // -600/-1200 .webp/.jpg
  teaser: 'assets/releases/ah-need-you-so-chorus-720.mp4',  // muted loop; '' to show the cover only
  spotifyTrackId: '3jSmDTnsRmvdIVpxaqMgma',
  // From https://song.link/Eshwar-AhNeedYouSo
  links: {
    spotify:      'https://open.spotify.com/track/3jSmDTnsRmvdIVpxaqMgma',
    appleMusic:   'https://music.apple.com/tt/album/ah-need-you-so-single/6851310917',
    youtube:      'https://www.youtube.com/watch?v=cm4DG-jmED8',
    youtubeMusic: 'https://music.youtube.com/watch?v=cm4DG-jmED8',
    amazonMusic:  'https://music.amazon.com/albums/B0HXHP8JY5?trackAsin=B0HXHJ7XVR',
    deezer:       'https://www.deezer.com/album/1176594821',
    tidal:        'https://listen.tidal.com/track/590234074',
    pandora:      'https://www.pandora.com/TR:220752394',
    itunes:       'https://music.apple.com/tt/album/ah-need-you-so-single/6851310917?app=itunes',
    amazonStore:  'https://amazon.com/dp/B0HXHJ7XVR',
  },
};

const EARLIER_RELEASES = [
  {
    title: 'Always and Forever',
    year: 2026,
    cover: 'assets/releases/always-and-forever',   // -600 .webp/.jpg
    spotifyTrackId: '3Gz0tN5T2ZvjQSHGspug0A',
    links: {
      spotify:     'https://open.spotify.com/track/3Gz0tN5T2ZvjQSHGspug0A?si=f550634f1be64a87',
      appleMusic:  'https://music.apple.com/us/album/always-and-forever-single/1886542963',
      youtube:     'https://youtu.be/cTDs9CzNOdw?si=6wi6NHSQDAqSlBux',
      soundcloud:  'https://on.soundcloud.com/3tl92RgCu7CMzTeQCZ',
      amazonMusic: 'https://music.amazon.com/tracks/B0GT6Z5LXN',
    },
  },
];

window.FEATURED_RELEASE = FEATURED_RELEASE;
window.EARLIER_RELEASES = EARLIER_RELEASES;

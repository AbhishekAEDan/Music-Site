// ─────────────────────────────────────────────────────────────
//  RELEASES — the only place to edit on release day.
//
//  Once you know the release date, put it in releaseDate to show a countdown.
//
//  When "Ah Need You So" goes live:
//    1. Set status to 'out-now' (or let releaseDate flip it automatically).
//    2. Paste the Spotify track ID into spotifyTrackId
//       (the part after open.spotify.com/track/ and before any "?").
//    3. Paste the Spotify, Apple Music and YouTube links into links.
//  Links left as '' show as "Soon" and are not clickable.
// ─────────────────────────────────────────────────────────────

const FEATURED_RELEASE = {
  title: 'Ah Need You So',
  year: 2026,
  status: 'coming-soon',          // 'coming-soon' | 'out-now'
  releaseDate: '',                // e.g. '2026-12-19T00:00:00-04:00' shows a countdown,
                                  // and the site flips to "Out Now" by itself at that time
  lyric: 'Girl without you ah doh feel whole',   // big drifting line under the hero; '' hides it
  cover: 'assets/releases/ah-need-you-so',   // -600/-1200 .webp/.jpg
  teaser: 'assets/releases/ah-need-you-so-teaser-720.mp4',  // muted loop; '' to show the cover only
  spotifyTrackId: '',             // RELEASE DAY: e.g. '3Gz0tN5T2ZvjQSHGspug0A'
  links: {
    spotify:    '',               // RELEASE DAY: Spotify track URL
    appleMusic: '',               // RELEASE DAY: Apple Music URL
    youtube:    '',               // RELEASE DAY: YouTube URL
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

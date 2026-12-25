
const listenStyles = {
  section: {
    position: 'relative',
    padding: '140px 48px 160px',
    background: '#0a0a0a',
    borderTop: '1px solid #141414',
  },
  inner: {
    maxWidth: 1240,
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 80,
    paddingBottom: 28,
    borderBottom: '1px solid #181818',
  },
  sectionLabel: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    letterSpacing: '0.4em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.4)',
  },
  sectionTitle: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(48px, 7vw, 96px)',
    fontWeight: 600,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    lineHeight: 1,
  },
  index: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    letterSpacing: '0.3em',
    color: 'rgba(255,255,255,0.3)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 80,
    alignItems: 'center',
  },
  embedWrap: {
    position: 'relative',
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    background: '#0d0d0d',
    border: '1px solid #1c1c1c',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  releaseLabel: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    letterSpacing: '0.4em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.4)',
    marginBottom: 12,
  },
  trackTitle: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(42px, 5.5vw, 80px)',
    fontWeight: 600,
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
    lineHeight: 1.05,
    marginBottom: 24,
  },
  trackMeta: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 13,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.45)',
    marginBottom: 40,
  },
  divider: {
    height: 1,
    background: '#181818',
    margin: '0 0 32px',
  },
  streamLabel: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 10,
    letterSpacing: '0.4em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.35)',
    marginBottom: 20,
  },
  streamList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  streamRow: {
    display: 'grid',
    gridTemplateColumns: '28px 1fr auto',
    alignItems: 'center',
    gap: 18,
    padding: '16px 4px',
    borderBottom: '1px solid #151515',
    color: 'rgba(255,255,255,0.75)',
    cursor: 'pointer',
    transition: 'color 200ms ease, opacity 700ms cubic-bezier(.2,.7,.2,1), transform 700ms cubic-bezier(.2,.7,.2,1)',
    fontFamily: "'Inter', sans-serif",
    fontSize: 13,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
  },
  cover: {
    display: 'block',
    width: '100%',
    height: 'auto',
    aspectRatio: '1 / 1',
    objectFit: 'cover',
  },
  earlier: {
    marginTop: 120,
    paddingTop: 28,
    borderTop: '1px solid #181818',
  },
  earlierHeader: {
    marginBottom: 48,
  },
  earlierTitle: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(28px, 3vw, 40px)',
    fontWeight: 600,
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
    lineHeight: 1.05,
    marginBottom: 12,
  },
};

const STREAM_SERVICES = [
  { key: 'spotify',     name: 'Spotify',      Icon: window.IconSpotify },
  { key: 'appleMusic',  name: 'Apple Music',  Icon: window.IconAppleMusic },
  { key: 'youtube',     name: 'YouTube',      Icon: window.IconYouTube },
  { key: 'youtubeMusic', name: 'YouTube Music', Icon: window.IconYouTubeMusic },
  { key: 'soundcloud',  name: 'SoundCloud',   Icon: window.IconSoundCloud },
  { key: 'amazonMusic', name: 'Amazon Music', Icon: window.IconAmazonMusic },
  { key: 'deezer',      name: 'Deezer',       Icon: window.IconDeezer },
  { key: 'tidal',       name: 'Tidal',        Icon: window.IconTidal },
  { key: 'pandora',     name: 'Pandora',      Icon: window.IconPandora },
  { key: 'itunes',      name: 'iTunes Store', Icon: window.IconBuy, action: 'Buy' },
  { key: 'amazonStore', name: 'Amazon Store', Icon: window.IconBuy, action: 'Buy' },
];

// Rows for every service the release lists. An empty URL shows "Soon"
// and is not clickable; a filled one shows "Open". Rows stagger in on
// scroll and a faint paint smear sweeps under them on hover/tap.
function StreamList({ links }) {
  const rows = STREAM_SERVICES.filter((s) => s.key in links);

  return (
    <div className={rows.length > 6 ? 'stream-list stream-list-long' : 'stream-list'} style={listenStyles.streamList}>
      {rows.map(({ key, name, Icon, action = 'Open' }, i) => {
        const href = links[key];
        const delay = { transitionDelay: `${i * 60}ms` };

        if (!href) {
          return (
            <div
              key={key}
              className="rv"
              style={{ ...listenStyles.streamRow, ...delay, cursor: 'default', color: 'rgba(255,255,255,0.4)' }}
            >
              <Icon size={18} />
              <span>{name}</span>
              <span style={{ fontSize: 11, letterSpacing: '0.3em', color: 'rgba(255,255,255,0.35)' }}>Soon</span>
            </div>
          );
        }

        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="paint-row rv"
            style={{ ...listenStyles.streamRow, ...delay, color: 'rgba(255,255,255,0.8)' }}
          >
            <Icon size={18} />
            <span>{name}</span>
            <span
              className="row-arrow"
              style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.55)' }}
            >
              <span style={{ fontSize: 11, letterSpacing: '0.3em' }}>{action}</span>
              <window.IconArrow size={14} />
            </span>
          </a>
        );
      })}
    </div>
  );
}

function SpotifyEmbed({ trackId, height, title }) {
  return (
    <iframe
      data-testid="embed-iframe"
      style={{ borderRadius: 12, display: 'block' }}
      src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
      width="100%"
      height={height}
      frameBorder="0"
      allowFullScreen=""
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      title={title}
    />
  );
}

function PaintedDivider() {
  return <span className="brush-line rv-brush" aria-hidden="true" style={{ width: '100%', height: 7, opacity: 0.3, margin: '0 0 32px' }} />;
}

function Listen() {
  const featured = window.FEATURED_RELEASE;
  const earlier = window.EARLIER_RELEASES;
  const isOut = window.releaseIsOut(featured);
  const total = String(1 + earlier.length).padStart(2, '0');

  return (
    <section id="listen" style={listenStyles.section}>
      <div style={listenStyles.inner}>
        <div className="listen-header" style={{ ...listenStyles.header, borderBottom: 'none', position: 'relative' }}>
          <div>
            <div className="rv" style={listenStyles.sectionLabel}><window.BrushDash />Listen Now</div>
          </div>
          <div className="rv" style={listenStyles.index}>01 / {total}</div>
          <span className="brush-rule rv-brush" aria-hidden="true" />
        </div>

        {/* Featured release */}
        <div className="listen-grid" style={listenStyles.grid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="rv" style={listenStyles.embedWrap}>
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${featured.cover}-600.webp 600w, ${featured.cover}-1200.webp 1200w`}
                  sizes="(max-width: 768px) 100vw, 580px"
                />
                <img
                  className="rv-develop"
                  src={`${featured.cover}-1200.jpg`}
                  srcSet={`${featured.cover}-600.jpg 600w, ${featured.cover}-1200.jpg 1200w`}
                  sizes="(max-width: 768px) 100vw, 580px"
                  width="1200"
                  height="1200"
                  alt={`${featured.title} — Eshwar, single cover`}
                  style={listenStyles.cover}
                />
              </picture>
            </div>
            {isOut && featured.spotifyTrackId && (
              <div className="rv" style={listenStyles.embedWrap}>
                <SpotifyEmbed trackId={featured.spotifyTrackId} height="152" title={`${featured.title} on Spotify`} />
              </div>
            )}
          </div>

          <div style={listenStyles.info}>
            <div className="rv" style={listenStyles.releaseLabel}>
              {isOut ? 'New Single · Out Now' : 'New Single · Coming Soon'}
            </div>
            <h3 className="rv-head" style={{ ...listenStyles.trackTitle, marginBottom: 10 }}>{featured.title}</h3>
            <window.BrushLine style={{ marginBottom: 22 }} />
            <div className="rv" style={listenStyles.trackMeta}>Eshwar &nbsp;·&nbsp; {featured.year}</div>

            <PaintedDivider />

            <div className="rv" style={listenStyles.streamLabel}>{isOut ? 'Stream & Buy' : 'Coming Soon To'}</div>
            <StreamList links={featured.links} />
          </div>
        </div>

        {/* Earlier releases */}
        {earlier.map((rel) => (
          <div key={rel.title} style={{ ...listenStyles.earlier, borderTop: 'none', position: 'relative' }}>
            <span className="brush-rule rv-brush" aria-hidden="true" style={{ top: -4, bottom: 'auto' }} />
            <div className="rv" style={{ ...listenStyles.sectionLabel, ...listenStyles.earlierHeader }}>
              <window.BrushDash />Earlier Release
            </div>
            <div className="listen-grid" style={listenStyles.grid}>
              <div className="rv" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {rel.cover && (
                  <picture>
                    <source type="image/webp" srcSet={`${rel.cover}-600.webp`} />
                    <img
                      className="earlier-cover"
                      src={`${rel.cover}-600.jpg`}
                      width="600"
                      height="600"
                      loading="lazy"
                      alt={`${rel.title} — Eshwar, single cover`}
                      style={{ ...listenStyles.cover, maxWidth: 320, borderRadius: 12, border: '1px solid #1c1c1c' }}
                    />
                  </picture>
                )}
                <div style={listenStyles.embedWrap}>
                  <SpotifyEmbed trackId={rel.spotifyTrackId} height="152" title={`${rel.title} on Spotify`} />
                </div>
              </div>
              <div style={listenStyles.info}>
                <div className="rv" style={listenStyles.releaseLabel}>Single · Out Now</div>
                <h3 className="rv-head" style={listenStyles.earlierTitle}>{rel.title}</h3>
                <div className="rv" style={{ ...listenStyles.trackMeta, marginBottom: 24 }}>Eshwar &nbsp;·&nbsp; {rel.year}</div>
                <div className="rv" style={listenStyles.streamLabel}>Stream &amp; Buy</div>
                <StreamList links={rel.links} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

window.Listen = Listen;

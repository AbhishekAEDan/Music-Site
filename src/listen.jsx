const { useState: useListenState } = React;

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
    transition: 'color 200ms ease, padding-left 200ms ease, background 200ms ease',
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
  { key: 'soundcloud',  name: 'SoundCloud',   Icon: window.IconSoundCloud },
  { key: 'amazonMusic', name: 'Amazon Music', Icon: window.IconAmazonMusic },
];

// Rows for every service the release lists. An empty URL shows "Soon"
// and is not clickable; a filled one shows "Open".
function StreamList({ links, idPrefix }) {
  const [hoverRow, setHoverRow] = useListenState(null);
  const rows = STREAM_SERVICES.filter((s) => s.key in links);

  return (
    <div style={listenStyles.streamList}>
      {rows.map(({ key, name, Icon }) => {
        const href = links[key];
        const rowId = `${idPrefix}-${key}`;
        const hovered = href && hoverRow === rowId;

        if (!href) {
          return (
            <div
              key={key}
              style={{ ...listenStyles.streamRow, cursor: 'default', color: 'rgba(255,255,255,0.4)' }}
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
            style={{
              ...listenStyles.streamRow,
              color: hovered ? '#fff' : 'rgba(255,255,255,0.7)',
              paddingLeft: hovered ? 14 : 4,
              background: hovered ? 'rgba(255,255,255,0.025)' : 'transparent',
            }}
            onMouseEnter={() => setHoverRow(rowId)}
            onMouseLeave={() => setHoverRow(null)}
          >
            <Icon size={18} />
            <span>{name}</span>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: 'rgba(255,255,255,0.5)',
                transform: hovered ? 'translateX(4px)' : 'translateX(0)',
                transition: 'transform 200ms ease',
              }}
            >
              <span style={{ fontSize: 11, letterSpacing: '0.3em' }}>Open</span>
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

function Listen() {
  const featured = window.FEATURED_RELEASE;
  const earlier = window.EARLIER_RELEASES;
  const isOut = featured.status === 'out-now';
  const total = String(1 + earlier.length).padStart(2, '0');

  return (
    <section id="listen" style={listenStyles.section}>
      <div style={listenStyles.inner}>
        <div className="listen-header" style={listenStyles.header}>
          <div>
            <div style={listenStyles.sectionLabel}>— Listen Now</div>
          </div>
          <div style={listenStyles.index}>01 / {total}</div>
        </div>

        {/* Featured release */}
        <div className="listen-grid" style={listenStyles.grid}>
          <div style={listenStyles.embedWrap}>
            {isOut && featured.spotifyTrackId ? (
              <SpotifyEmbed trackId={featured.spotifyTrackId} height="352" title={`${featured.title} on Spotify`} />
            ) : (
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${featured.cover}-600.webp 600w, ${featured.cover}-1200.webp 1200w`}
                  sizes="(max-width: 768px) 100vw, 580px"
                />
                <img
                  src={`${featured.cover}-1200.jpg`}
                  srcSet={`${featured.cover}-600.jpg 600w, ${featured.cover}-1200.jpg 1200w`}
                  sizes="(max-width: 768px) 100vw, 580px"
                  width="1200"
                  height="1200"
                  alt={`${featured.title} — Eshwar, single cover`}
                  style={listenStyles.cover}
                />
              </picture>
            )}
          </div>

          <div style={listenStyles.info}>
            <div style={listenStyles.releaseLabel}>
              {isOut ? 'New Single · Out Now' : 'New Single · Coming Soon'}
            </div>
            <h3 style={listenStyles.trackTitle}>{featured.title}</h3>
            <div style={listenStyles.trackMeta}>Eshwar &nbsp;·&nbsp; {featured.year}</div>

            <div style={listenStyles.divider} />

            <div style={listenStyles.streamLabel}>{isOut ? 'Stream & Buy' : 'Coming Soon To'}</div>
            <StreamList links={featured.links} idPrefix="featured" />
          </div>
        </div>

        {/* Earlier releases */}
        {earlier.map((rel, i) => (
          <div key={rel.title} style={listenStyles.earlier}>
            <div style={{ ...listenStyles.sectionLabel, ...listenStyles.earlierHeader }}>
              — Earlier Release
            </div>
            <div className="listen-grid" style={listenStyles.grid}>
              <div style={listenStyles.embedWrap}>
                <SpotifyEmbed trackId={rel.spotifyTrackId} height="152" title={`${rel.title} on Spotify`} />
              </div>
              <div style={listenStyles.info}>
                <div style={listenStyles.releaseLabel}>Single · Out Now</div>
                <h3 style={listenStyles.earlierTitle}>{rel.title}</h3>
                <div style={{ ...listenStyles.trackMeta, marginBottom: 24 }}>Eshwar &nbsp;·&nbsp; {rel.year}</div>
                <div style={listenStyles.streamLabel}>Stream &amp; Buy</div>
                <StreamList links={rel.links} idPrefix={`earlier-${i}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

window.Listen = Listen;


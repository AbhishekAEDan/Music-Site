// A huge outlined lyric line drifting sideways between the hero and Listen.
// Two copies sit side by side so the loop is seamless; the drift pauses
// while the band is off screen.
const { useEffect: useLyricEffect, useRef: useLyricRef } = React;

const lyricStyles = {
  band: {
    position: 'relative',
    overflow: 'hidden',
    padding: '56px 0',
    background: '#050505',
    borderTop: '1px solid #111',
  },
  line: {
    flex: '0 0 auto',
    paddingRight: '0.6em',
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(64px, 12vw, 180px)',
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    color: 'transparent',
    WebkitTextStroke: '1px rgba(255,255,255,0.16)',
  },
  dot: {
    display: 'inline-block',
    width: '0.18em',
    height: '0.18em',
    margin: '0 0.5em',
    verticalAlign: 'middle',
    borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.2)',
  },
};

function LyricBand() {
  const lyric = window.FEATURED_RELEASE.lyric;
  const ref = useLyricRef(null);

  useLyricEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('paused', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!lyric) return null;

  const copy = (hidden) => (
    <div style={lyricStyles.line} aria-hidden={hidden || undefined}>
      {lyric}<span style={lyricStyles.dot} />{window.FEATURED_RELEASE.title}<span style={lyricStyles.dot} />
    </div>
  );

  return (
    <div ref={ref} className="lyric-band paused" style={lyricStyles.band} aria-label={`Lyric: ${lyric}`}>
      <div className="lyric-track">
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}

window.LyricBand = LyricBand;

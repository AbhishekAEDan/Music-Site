const { useEffect: useHeroEffect, useState: useHeroState, useRef: useHeroRef } = React;

const heroStyles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    width: '100%',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#000',
  },
  spotlight: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    transition: 'opacity 600ms ease',
    zIndex: 1,
  },
  vignette: {
    position: 'absolute',
    inset: 0,
    background:
      'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.55) 75%, #000 100%)',
    pointerEvents: 'none',
  },
  grid: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),' +
      'linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
    backgroundSize: '120px 120px',
    maskImage:
      'radial-gradient(ellipse at 50% 50%, #000 20%, transparent 70%)',
    WebkitMaskImage:
      'radial-gradient(ellipse at 50% 50%, #000 20%, transparent 70%)',
    pointerEvents: 'none',
  },
  content: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    maxWidth: 1240,
    margin: '0 auto',
    padding: '120px 48px 100px',
    display: 'grid',
    gridTemplateColumns: '1.25fr 1fr',
    alignItems: 'center',
    gap: 64,
  },
  textCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  mediaCol: {
    display: 'flex',
    justifyContent: 'center',
  },
  teaser: {
    display: 'block',
    height: 'min(640px, 70vh)',
    maxWidth: '100%',
    aspectRatio: '9 / 16',
    objectFit: 'cover',
    borderRadius: 12,
    border: '1px solid #1c1c1c',
    background: '#0d0d0d',
    boxShadow: '0 30px 120px rgba(0,0,0,0.6)',
  },
  teaserFrame: {
    position: 'relative',
    display: 'inline-block',
    maxWidth: '100%',
  },
  titleStroke: {
    width: 'min(100%, 360px)',
    height: 12,
  },
  soundBtn: {
    background: 'rgba(0,0,0,0.55)',
    color: '#fff',
    position: 'absolute',
    right: 14,
    bottom: 14,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    padding: '10px 14px',
    border: '1px solid rgba(255,255,255,0.5)',
    borderRadius: 0,
    cursor: 'pointer',
    fontFamily: "'Oswald', sans-serif",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: '0.3em',
    textTransform: 'uppercase',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    transition: 'background 200ms ease, color 200ms ease',
  },
  songTitle: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(40px, 5.2vw, 76px)',
    fontWeight: 600,
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
    lineHeight: 1.02,
    margin: 0,
  },
  songMeta: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 12,
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.45)',
  },
  eyebrow: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    fontWeight: 400,
    letterSpacing: '0.5em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.4)',
    marginBottom: 48,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
  },
  eyebrowLine: {
    display: 'inline-block',
    width: 40,
    height: 1,
    background: 'rgba(255,255,255,0.25)',
  },
  display: {
    display: 'block',
    width: 'min(44vw, 620px)',
    height: 'auto',
    margin: '0 auto',
    position: 'relative',
  },
  meta: {
    marginTop: 48,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14,
  },
  trackLine: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 12,
    fontWeight: 400,
    letterSpacing: '0.45em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.75)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
  },
  releaseStatus: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 11,
    fontWeight: 400,
    letterSpacing: '0.45em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.55)',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  trackLineLine: {
    display: 'inline-block',
    width: 32,
    height: 1,
    background: 'rgba(255,255,255,0.3)',
  },
  cta: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 16,
    padding: '16px 28px',
    border: '1px solid rgba(255,255,255,0.5)',
    background: 'transparent',
    color: '#fff',
    cursor: 'pointer',
    fontFamily: "'Oswald', sans-serif",
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '0.4em',
    textTransform: 'uppercase',
    transition: 'all 260ms ease',
  },
  scroll: {
    position: 'absolute',
    bottom: 32,
    left: '50%',
    transform: 'translateX(-50%)',
    fontFamily: "'Inter', sans-serif",
    fontSize: 10,
    letterSpacing: '0.4em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.35)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14,
  },
  scrollLine: {
    width: 1,
    height: 48,
    background: 'linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)',
    position: 'relative',
    overflow: 'hidden',
  },
  scrollPulse: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 16,
    background: 'linear-gradient(to bottom, #fff, transparent)',
    animation: 'scrollPulse 2.2s ease-in-out infinite',
  },
};

function Hero() {
  const ref = useHeroRef(null);
  const videoRef = useHeroRef(null);
  const [muted, setMuted] = useHeroState(true);
  const [signed, setSigned] = useHeroState(false);   // wordmark fully painted

  const release = window.FEATURED_RELEASE;
  window.useNow(30000); // re-check release state so the page flips to "Out Now" on time
  const isOut = window.releaseIsOut(release);
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pointer effects write CSS variables straight onto the section, so moving
  // the mouse never re-renders React. The easing loop only runs while the
  // pointer is inside the hero, and not at all on touch screens.
  useHeroEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion || !window.matchMedia('(hover: hover)').matches) return;

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = null;

    const onWindowMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      el.style.setProperty('--px', ((e.clientX - cx) / cx).toFixed(3));
      el.style.setProperty('--py', ((e.clientY - cy) / cy).toFixed(3));
    };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.1;
      cur.y += (target.y - cur.y) * 0.1;
      el.style.setProperty('--sx', `${cur.x.toFixed(1)}px`);
      el.style.setProperty('--sy', `${cur.y.toFixed(1)}px`);
      raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.5 ? requestAnimationFrame(tick) : null;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const local = (e) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e) => { Object.assign(target, local(e)); kick(); };
    const onEnter = (e) => {
      const p = local(e);
      Object.assign(target, p);
      Object.assign(cur, p);
      el.classList.add('spot-on');
      kick();
    };
    const onLeave = () => el.classList.remove('spot-on');

    window.addEventListener('mousemove', onWindowMove, { passive: true });
    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onWindowMove);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Teaser starts muted (browsers only autoplay silent video). The button
  // turns sound on from the start; scrolling the teaser off screen mutes it.
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.muted) {
      v.currentTime = 0;
      v.muted = false;
      v.play().catch(() => {});
      setMuted(false);
    } else {
      v.muted = true;
      setMuted(true);
    }
  };

  useHeroEffect(() => {
    const v = videoRef.current;
    if (!v || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !v.muted) {
        v.muted = true;
        setMuted(true);
      }
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const countdown = !isOut && release.releaseDate ? <window.Countdown date={release.releaseDate} /> : null;

  return (
    <section id="top" ref={ref} style={heroStyles.section}>
      <style>{`
        @keyframes scrollPulse {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroFade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .hero-title { transform: translate3d(calc(var(--px, 0) * 6px), calc(var(--py, 0) * 6px), 0); }
        .hero-paint { transform: translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -10px), 0); }
        .hero-spot  { opacity: 0; transition: opacity 600ms ease; }
        #top.spot-on .hero-spot { opacity: 1; }
        @media (hover: hover) {
          .hero-paint-reveal { opacity: 0; }
          #top.painted.spot-on .hero-paint-reveal { opacity: .16; }
        }
        .hero-step   { animation: heroFadeUp 900ms cubic-bezier(.2,.7,.2,1) both; }
        .hero-s1 { animation-delay: 900ms; }
        .hero-s2 { animation-delay: 1050ms; }
        .hero-s3 { animation-delay: 1200ms; }
        .hero-s4 { animation-delay: 1350ms; }
        @keyframes strokeIn { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        .hero-title-stroke { animation: strokeIn 650ms cubic-bezier(.7,0,.2,1) 1350ms both; }
        .hero-media  { animation: heroFade 1200ms ease 600ms both; }
        .hero-scroll { animation: heroFade 1200ms ease 1600ms both; }
        @media (prefers-reduced-motion: reduce) {
          .hero-step, .hero-media, .hero-scroll { animation: heroFade 300ms ease both !important; }
          .hero-title, .hero-paint { transform: none !important; }
          .hero-title-stroke { animation: none !important; }
        }
      `}</style>

      <window.PaintCanvas
        className="hero-paint"
        src="assets/paint/hero-texture.webp"
        width={1200}
        height={733}
        strokes={window.heroStrokes}
        delay={200}
        instant={reduceMotion}
        onDone={() => ref.current.classList.add('painted')}
      />
      <div className="hero-paint-reveal" aria-hidden="true" />
      <div
        className="hero-spot"
        style={{
          ...heroStyles.spotlight,
          background: 'radial-gradient(circle 500px at var(--sx) var(--sy), rgba(255,245,230,0.16) 0%, rgba(255,240,220,0.08) 30%, rgba(255,235,210,0.03) 60%, transparent 80%)',
        }}
      />
      <div style={heroStyles.vignette} />

      <div className="hero-grid" style={heroStyles.content}>
        <div className="hero-text" style={heroStyles.textCol}>
          <h1 className="hero-title" style={{ margin: 0 }}>
            <span className="hero-wordmark" style={heroStyles.display}>
              <img
                src="assets/logo-white.png"
                alt="Eshwar"
                width="891"
                height="294"
                style={{ display: 'block', width: '100%', height: 'auto', opacity: signed ? 1 : 0 }}
              />
              {!signed && (
                <window.PaintCanvas
                  src="assets/logo-white.png"
                  width={891}
                  height={294}
                  strokes={window.WORDMARK_STROKES}
                  delay={300}
                  instant={reduceMotion}
                  onDone={() => setSigned(true)}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                />
              )}
            </span>
          </h1>

          <div className="hero-meta hero-release" style={heroStyles.meta}>
            <div className="hero-status hero-step hero-s1" style={heroStyles.releaseStatus}>
              <span style={heroStyles.trackLineLine} />
              <span>{isOut ? 'New Single · Out Now' : 'New Single · Coming Soon'}</span>
              <span style={heroStyles.trackLineLine} />
            </div>
            <div className="hero-step hero-s2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <h2 className="hero-song" style={heroStyles.songTitle}>{release.title}</h2>
              <span className="brush-line hero-title-stroke" aria-hidden="true" style={heroStyles.titleStroke} />
            </div>
            <div className="hero-step hero-s3">
              {countdown || (
                <div style={heroStyles.songMeta}>Eshwar &nbsp;·&nbsp; Single &nbsp;·&nbsp; {release.year}</div>
              )}
            </div>
            <a
              href="#listen"
              className="paint-btn hero-step hero-s4"
              style={{ ...heroStyles.cta, marginTop: 16 }}
            >
              <span>Listen Now</span>
              <window.IconArrow size={14} />
            </a>
          </div>
        </div>

        <div className="hero-media" style={heroStyles.mediaCol}>
          {release.teaser && !reduceMotion ? (
            <div style={heroStyles.teaserFrame}>
              <video
                ref={videoRef}
                className="hero-teaser"
                src={release.teaser}
                poster={`${release.cover}-600.jpg`}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={`${release.title} — teaser`}
                style={{
                  ...heroStyles.teaser,
                  borderColor: muted ? '#1c1c1c' : 'rgba(255,255,255,0.85)',
                  transition: 'border-color 400ms ease',
                }}
              />
              <button
                type="button"
                className="paint-btn"
                onClick={toggleSound}
                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                aria-pressed={!muted}
                style={heroStyles.soundBtn}
              >
                {muted
                  ? <window.IconSoundOff size={16} />
                  : <span className="eq" aria-hidden="true"><span /><span /><span /></span>}
                <span>{muted ? 'Sound on' : 'Sound off'}</span>
              </button>
            </div>
          ) : (
            <img
              className="hero-teaser"
              src={`${release.cover}-600.jpg`}
              alt={`${release.title} — Eshwar, single cover`}
              style={{ ...heroStyles.teaser, aspectRatio: '1 / 1', height: 'auto', width: 'min(100%, 480px)' }}
            />
          )}
        </div>
      </div>

      <div className="hero-scroll" style={heroStyles.scroll}>
        <span>Scroll</span>
        <span style={heroStyles.scrollLine}>
          <span style={heroStyles.scrollPulse} />
        </span>
      </div>
    </section>
  );
}

window.Hero = Hero;

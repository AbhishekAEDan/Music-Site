// Shared motion helpers: scroll reveals, painted dashes, release state, countdown.
const { useEffect: useMotionEffect, useState: useMotionState } = React;

// ── Scroll reveals ──────────────────────────────────────────────
// Any element with .rv / .rv-head / .rv-brush / .rv-develop gets .in the
// first time it scrolls into view. A MutationObserver picks up elements
// React adds later (e.g. the contact form's "Message Sent" state).
const REVEAL_SELECTOR = '.rv, .rv-head, .rv-brush, .rv-develop';

function useScrollReveals() {
  useMotionEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showAll = (root) => root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => el.classList.add('in'));
    if (reduce || !('IntersectionObserver' in window)) {
      showAll(document);
      return;
    }
    // Elements that start fully clipped (.rv-head, .rv-brush) have no visible
    // area, so the observer never sees them. Watch their parent instead.
    const CLIPPED = '.rv-head, .rv-brush';
    const targets = new Map(); // observed element -> elements to reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (targets.get(e.target) || []).forEach((t) => t.classList.add('in'));
          targets.delete(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });

    const track = (el) => {
      if (el.classList.contains('in')) return;
      const host = el.matches(CLIPPED) && el.parentElement ? el.parentElement : el;
      if (!targets.has(host)) { targets.set(host, []); io.observe(host); }
      targets.get(host).push(el);
    };
    const watch = (root) => {
      if (root.matches && root.matches(REVEAL_SELECTOR)) track(root);
      root.querySelectorAll && root.querySelectorAll(REVEAL_SELECTOR).forEach(track);
    };
    watch(document);
    const mo = new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && watch(n))));
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

// ── Painted bits ────────────────────────────────────────────────
// Small painted stroke used in place of the "—" before section labels.
function BrushDash() {
  return <span className="brush-dash rv-brush" aria-hidden="true" />;
}

// Painted underline below a heading.
function BrushLine({ width = 'min(100%, 420px)', style }) {
  return <span className="brush-line rv-brush" aria-hidden="true" style={{ width, ...style }} />;
}

// ── Release state ───────────────────────────────────────────────
// Out if status says so, or once releaseDate has passed.
function releaseIsOut(release) {
  if (release.status === 'out-now') return true;
  if (!release.releaseDate) return false;
  const t = new Date(release.releaseDate).getTime();
  return !isNaN(t) && Date.now() >= t;
}

function useNow(intervalMs) {
  const [now, setNow] = useMotionState(Date.now());
  useMotionEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

// ── Countdown ───────────────────────────────────────────────────
const cdStyles = {
  wrap: { display: 'flex', alignItems: 'flex-start', gap: 18 },
  unit: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 44 },
  num: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(26px, 3vw, 38px)',
    fontWeight: 500,
    lineHeight: 1,
    letterSpacing: '0.04em',
    overflow: 'hidden',
    display: 'inline-flex',
  },
  label: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 9,
    letterSpacing: '0.35em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.45)',
  },
  sep: {
    fontFamily: "'Oswald', sans-serif",
    fontSize: 'clamp(22px, 2.4vw, 30px)',
    color: 'rgba(255,255,255,0.25)',
    lineHeight: 1.1,
  },
};

function Digits({ value }) {
  const s = String(value).padStart(2, '0');
  return (
    <span style={cdStyles.num}>
      {s.split('').map((d, i) => (
        <span key={`${i}-${d}`} className="cd-digit">{d}</span>
      ))}
    </span>
  );
}

// Returns null when there is no future date, so callers can fall back.
function Countdown({ date }) {
  const now = useNow(1000);
  const target = new Date(date).getTime();
  if (!date || isNaN(target) || target <= now) return null;
  let s = Math.floor((target - now) / 1000);
  const days = Math.floor(s / 86400); s -= days * 86400;
  const hrs = Math.floor(s / 3600); s -= hrs * 3600;
  const min = Math.floor(s / 60); const sec = s - min * 60;
  const units = [['Days', days], ['Hrs', hrs], ['Min', min], ['Sec', sec]];
  return (
    <div style={cdStyles.wrap} role="timer" aria-label={`Out in ${days} days ${hrs} hours ${min} minutes`}>
      {units.map(([label, v], i) => (
        <React.Fragment key={label}>
          {i > 0 && <span style={cdStyles.sep} aria-hidden="true">:</span>}
          <span style={cdStyles.unit}>
            <Digits value={v} />
            <span style={cdStyles.label}>{label}</span>
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

Object.assign(window, { useScrollReveals, BrushDash, BrushLine, releaseIsOut, Countdown, useNow });

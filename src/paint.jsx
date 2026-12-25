const { useEffect: usePaintEffect, useRef: usePaintRef } = React;

// ─────────────────────────────────────────────────────────────
//  Paint-on engine: reveals an image by moving a bristled brush along a list
//  of strokes, one after another. Nothing is wiped; only what the brush has
//  passed over is visible.
//
//  A stroke is { pts: [[x, y], ...], width, ms, wait } in image pixels.
// ─────────────────────────────────────────────────────────────

const easeStroke = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// Split a stroke into measured segments, each with its own normal.
function measureStroke(stroke) {
  const segs = [];
  let length = 0;
  for (let i = 1; i < stroke.pts.length; i++) {
    const [ax, ay] = stroke.pts[i - 1];
    const [bx, by] = stroke.pts[i];
    const len = Math.hypot(bx - ax, by - ay);
    if (!len) continue;
    segs.push({ ax, ay, ux: (bx - ax) / len, uy: (by - ay) / len, from: length, to: length + len });
    length += len;
  }
  return { ...stroke, segs, length };
}

// Bristles sit side by side across the brush. Each trails by a different
// amount, which gives the moving edge its ragged look.
function makeBristles(width) {
  const count = Math.max(4, Math.round(width / 7));
  const step = width / count;
  return Array.from({ length: count }, (_, i) => ({
    offset: (i + 0.5) * step - width / 2,
    lag: ((i * 37) % 11) / 11 * width * 0.7,
    size: step * 1.9,
  }));
}

function drawStretch(ctx, stroke, bristle, from, to) {
  ctx.lineWidth = bristle.size;
  for (const s of stroke.segs) {
    const a = Math.max(from, s.from);
    const b = Math.min(to, s.to);
    if (b <= a) continue;
    const nx = -s.uy * bristle.offset;
    const ny = s.ux * bristle.offset;
    ctx.beginPath();
    ctx.moveTo(s.ax + s.ux * (a - s.from) + nx, s.ay + s.uy * (a - s.from) + ny);
    ctx.lineTo(s.ax + s.ux * (b - s.from) + nx, s.ay + s.uy * (b - s.from) + ny);
    ctx.stroke();
  }
}

// Returns a cancel function. onDone fires once the whole image is showing.
function paintImage(canvas, img, strokes, { delay = 0, settle = 450, onDone }) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d');
  const mask = document.createElement('canvas');
  mask.width = w;
  mask.height = h;
  const mctx = mask.getContext('2d');
  mctx.strokeStyle = '#fff';
  mctx.fillStyle = '#fff';
  mctx.lineCap = 'round';

  let start = delay;
  const plan = strokes.map((raw) => {
    const s = measureStroke(raw);
    s.bristles = makeBristles(s.width).map((b) => ({ ...b, at: 0 }));
    s.reach = s.length + s.width * 0.7; // so trailing bristles finish too
    s.start = start + (raw.wait || 0);
    start = s.start + s.ms;
    return s;
  });
  const end = start;

  let raf = null;
  let t0 = null;
  const frame = (now) => {
    if (t0 === null) t0 = now;
    const t = now - t0;

    for (const s of plan) {
      if (s.done || t < s.start) continue;
      const p = Math.min(1, (t - s.start) / s.ms);
      const head = easeStroke(p) * s.reach;
      for (const b of s.bristles) {
        const to = Math.min(s.length, head - b.lag);
        if (to > b.at) {
          drawStretch(mctx, s, b, b.at, to);
          b.at = to;
        }
      }
      s.done = p === 1;
    }

    // Once the last stroke lands, let the few untouched flecks fill in.
    const settled = t >= end + settle;
    if (t > end) {
      mctx.globalAlpha = settled ? 1 : 0.08;
      mctx.fillRect(0, 0, w, h);
      mctx.globalAlpha = 1;
    }

    ctx.globalCompositeOperation = 'copy';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.drawImage(img, 0, 0, w, h);

    if (settled) {
      if (onDone) onDone();
    } else {
      raf = requestAnimationFrame(frame);
    }
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

// Canvas that paints `src` on once after mount. `strokes` is a list, or a
// function of the canvas element for strokes that depend on the screen shape.
function PaintCanvas({ src, width, height, strokes, delay, instant, onDone, ...rest }) {
  const ref = usePaintRef(null);

  usePaintEffect(() => {
    let cancel = null;
    let live = true;
    const img = new Image();
    img.onload = () => {
      if (!live) return;
      const canvas = ref.current;
      if (instant) {
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        if (onDone) onDone();
        return;
      }
      const list = typeof strokes === 'function' ? strokes(canvas) : strokes;
      cancel = paintImage(canvas, img, list, { delay, onDone });
    };
    img.onerror = () => { if (live && onDone) onDone(); };
    img.src = src;
    return () => { live = false; if (cancel) cancel(); };
  }, []);

  return <canvas ref={ref} width={width} height={height} aria-hidden="true" {...rest} />;
}

// ── Hero background ──────────────────────────────────────────
// The four streaks in hero-texture.webp (1200x733): centre line and
// thickness, in painting order. `dir` is the side the brush starts from.
// Each streak takes three passes, back and forth along its own angle, and
// the next one picks up from the side where the brush was lifted.
const HERO_STREAKS = [
  { a: [-30, 176], b: [940, 270],  thick: 185, ms: 560, dir: 1 },
  { a: [615, 388], b: [1150, 262], thick: 110, ms: 400, dir: -1 },
  { a: [225, 518], b: [1130, 422], thick: 160, ms: 540, dir: 1 },
  { a: [-30, 604], b: [750, 654],  thick: 135, ms: 480, dir: -1 },
];
const HERO_PASSES = 3;

function heroStrokes(canvas) {
  // On tall screens object-fit: cover crops the sides, so keep the brush
  // within the part people can see instead of painting off screen.
  const seen = Math.min(1200, (canvas.clientWidth / canvas.clientHeight) * 733) || 1200;
  const minX = 600 - seen / 2 - 60;
  const maxX = 600 + seen / 2 + 60;

  return HERO_STREAKS.flatMap(({ a, b, thick, ms, dir }) => {
    const slope = (b[1] - a[1]) / (b[0] - a[0]);
    const x0 = Math.max(a[0], minX);
    const x1 = Math.min(b[0], maxX);
    if (x1 <= x0) return [];
    const at = (x, dy) => [x, a[1] + slope * (x - a[0]) + dy];
    const lane = thick / HERO_PASSES;

    return Array.from({ length: HERO_PASSES }, (_, i) => {
      const dy = (i - (HERO_PASSES - 1) / 2) * lane;
      const forward = (i % 2 === 0) === (dir === 1);
      const pts = [at(x0, dy), at(x1, dy)];
      return {
        pts: forward ? pts : pts.reverse(),
        width: lane * 1.15,
        ms,
        wait: i === 0 ? 140 : 0,
      };
    });
  });
}

// ── Wordmark ─────────────────────────────────────────────────
// Brush path of each letter in logo-white.png (891x294), in writing order.
const WORDMARK_STROKES = [
  // E
  { pts: [[30, 68], [90, 42], [160, 22], [215, 18], [245, 38]], width: 58, ms: 260 },
  { pts: [[112, 20], [85, 95], [45, 165], [18, 225], [50, 268], [110, 255], [200, 190]], width: 62, ms: 420, wait: 40 },
  { pts: [[5, 160], [75, 140], [168, 124]], width: 40, ms: 180, wait: 40 },
  // S
  { pts: [[328, 86], [285, 78], [225, 112], [215, 145], [275, 168], [300, 205], [262, 242], [190, 240]], width: 56, ms: 420, wait: 50 },
  // H
  { pts: [[380, 72], [355, 150], [333, 245]], width: 48, ms: 220, wait: 50 },
  { pts: [[315, 165], [390, 152], [468, 142]], width: 40, ms: 170, wait: 40 },
  { pts: [[468, 48], [430, 160], [396, 292]], width: 52, ms: 240, wait: 40 },
  // W
  { pts: [[508, 78], [480, 160], [468, 240], [515, 185], [558, 110], [566, 180], [578, 240], [605, 160], [625, 72]], width: 50, ms: 480, wait: 50 },
  // A
  { pts: [[708, 74], [665, 150], [630, 232]], width: 50, ms: 200, wait: 50 },
  { pts: [[712, 72], [718, 160], [712, 266]], width: 50, ms: 200, wait: 40 },
  { pts: [[618, 182], [690, 172], [758, 164]], width: 38, ms: 150, wait: 40 },
  // R
  { pts: [[790, 88], [770, 170], [754, 266]], width: 50, ms: 210, wait: 50 },
  { pts: [[752, 112], [800, 78], [858, 78], [866, 115], [830, 158], [788, 188], [835, 218], [891, 240]], width: 50, ms: 420, wait: 40 },
];

Object.assign(window, { PaintCanvas, heroStrokes, WORDMARK_STROKES });

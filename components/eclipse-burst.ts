type Theme = "light" | "dark";
type RGB = [number, number, number];

const ORANGE: RGB = [255, 190, 90];
const PINK: RGB = [255, 98, 128];
const VIOLET: RGB = [158, 138, 255];

const DURATION = 2400;

function mix(colors: RGB[], t: number, alpha: number) {
  const x = Math.min(Math.max(t, 0), 0.999) * (colors.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const [r, g, b] = colors[i].map((c, k) => c + (colors[i + 1][k] - c) * f);
  return `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${alpha})`;
}

let cancel: (() => void) | null = null;

/** Swirl of sparks around the sun. Draws on a temporary full-screen canvas. */
export function eclipseBurst(sun: HTMLElement, next: Theme) {
  cancel?.();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // clientWidth excludes the scrollbar, matching what the canvas covers.
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    `position:fixed;top:0;left:0;width:${width}px;height:${height}px;pointer-events:none;z-index:2147483647`;
  document.body.appendChild(canvas);
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";

  const reach = Math.min(Math.hypot(width, height) * 0.6, 900);
  const palette =
    next === "dark" ? [ORANGE, PINK, VIOLET] : [VIOLET, PINK, ORANGE];

  const sparks = Array.from({ length: width < 640 ? 600 : 1300 }, () => ({
    angle: Math.random() * Math.PI * 2,
    distance: reach * Math.pow(Math.random(), 1.9),
    swirl: 1 + Math.random() * 0.9,
    delay: Math.random() * 450,
    life: 800 + Math.random() * 900,
    size: 0.6 + Math.random() * 1.2,
  }));

  const start = performance.now() + (next === "dark" ? 350 : 150);
  let frame = 0;

  const draw = (now: number) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, width, height);

    // Measured every frame, so the swirl stays on the toggle if it moves.
    const rect = sun.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = rect.width / 2 + 2;

    for (const s of sparks) {
      const p = (elapsed - s.delay) / s.life;
      if (p <= 0 || p >= 1) continue;

      const point = (q: number) => {
        const eased = 1 - Math.pow(1 - q, 2.2);
        const r = radius + s.distance * eased;
        const a = s.angle + s.swirl * eased;
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
      };

      const [x1, y1] = point(Math.max(p - 0.045, 0));
      const [x2, y2] = point(p);
      ctx.strokeStyle = mix(palette, elapsed / 1800, Math.min(1, (1 - p) * 1.8));
      ctx.lineWidth = s.size;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    if (elapsed < DURATION) frame = requestAnimationFrame(draw);
    else cancel?.();
  };

  cancel = () => {
    cancelAnimationFrame(frame);
    canvas.remove();
    cancel = null;
  };
  frame = requestAnimationFrame(draw);
}
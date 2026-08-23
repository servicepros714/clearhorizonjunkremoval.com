import styles from "./HorizonDivider.module.css";

/**
 * The page's signature element: a recurring horizon line.
 * `tone` (0 -> 1) moves the sun lower and the palette from
 * bright sunset toward deep dusk as the reader scrolls down the page,
 * literally tracing a sunset from the hero to the footer's night sky.
 */
export default function HorizonDivider({ tone = 0, flip = false }) {
  const t = Math.min(1, Math.max(0, tone));
  const sunY = 40 + t * 30;
  const topColor = lerpColor("#ffd98a", "#3a2a52", t);
  const bottomColor = lerpColor("#f2622e", "#0b1d3a", t);

  return (
    <div className={styles.wrap} style={{ transform: flip ? "scaleY(-1)" : "none" }} aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className={styles.svg}>
        <defs>
          <linearGradient id={`hz-${t}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} />
            <stop offset="100%" stopColor={bottomColor} />
          </linearGradient>
        </defs>
        <circle cx="600" cy={sunY} r="14" fill="var(--sun-core)" opacity="0.9" />
        <path
          d="M0,55 C150,30 300,68 450,45 C600,22 750,60 900,40 C1000,27 1100,50 1200,38 L1200,80 L0,80 Z"
          fill={`url(#hz-${t})`}
        />
      </svg>
    </div>
  );
}

function lerpColor(a, b, t) {
  const ah = hexToRgb(a);
  const bh = hexToRgb(b);
  const r = Math.round(ah.r + (bh.r - ah.r) * t);
  const g = Math.round(ah.g + (bh.g - ah.g) * t);
  const bl = Math.round(ah.b + (bh.b - ah.b) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean, 16);
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
}

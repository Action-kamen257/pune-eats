"use client";

import { useId } from "react";
import styles from "./LiquidHeart.module.css";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

// Two-period wave (48 wide) so shifting by one period (24) loops seamlessly.
const WAVE_PATH = "M0 2.6 Q6 -0.4 12 2.6 T24 2.6 T36 2.6 T48 2.6 V32 H0 Z";

/**
 * A heart that fills with sloshing liquid when `filled` is true.
 * Purely visual: render it inside a button that owns the aria attributes.
 */
export default function LiquidHeart({ filled = false, size = 16, className = "" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `lh-clip-${uid}`;
  const gradId = `lh-grad-${uid}`;

  return (
    <svg
      className={`${styles.heart} ${filled ? styles.filled : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={HEART_PATH} />
        </clipPath>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
      </defs>

      <path d={HEART_PATH} className={styles.glass} />

      <g clipPath={`url(#${clipId})`}>
        <g className={styles.level} data-liquid="level">
          <g className={styles.waveBack}>
            <path d={WAVE_PATH} fill="#fb7185" opacity="0.55" />
          </g>
          <g className={styles.waveFront}>
            <path d={WAVE_PATH} fill={`url(#${gradId})`} />
          </g>
          <circle className={styles.bubble1} cx="9" cy="14" r="0.9" />
          <circle className={styles.bubble2} cx="14.5" cy="15" r="0.7" />
        </g>
      </g>

      <path d={HEART_PATH} className={styles.outline} />
    </svg>
  );
}

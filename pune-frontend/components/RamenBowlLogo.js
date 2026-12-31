"use client";

import { useId } from "react";
import styles from "./RamenBowlLogo.module.css";

export default function RamenBowlLogo({
  size = 42,
  alt = "",
  className = "",
  priority = false,
}) {
  const uid = useId().replace(/:/g, "");
  const fillId = `ramenSteamFill-${uid}`;
  const mistId = `noodleMist-${uid}`;

  return (
    <span
      className={`${styles.bowl} ${className}`}
      style={{ "--bowl-size": `${size}px` }}
    >
      <img
        src="/ramen-hero-nosteam.webp"
        alt={alt}
        width={size}
        height={size}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={styles.img}
      />
      <svg
        className={styles.steam}
        viewBox="0 0 200 200"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={fillId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#fff7eb" stopOpacity="0.35" />
            <stop offset="35%" stopColor="#fff8ee" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.88" />
          </linearGradient>
          <radialGradient id={mistId} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#fff6e6" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#fff6e6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft warm heat mist right above the noodles */}
        <ellipse
          cx="100"
          cy="102"
          rx="36"
          ry="12"
          fill={`url(#${mistId})`}
          className={styles.mist}
        />

        {/* Wisp 1 (main center-left curl rising from noodles) */}
        <g className={`${styles.wisp} ${styles.wisp1}`}>
          <path
            d="M92 104 C82 91, 98 79, 88 65 C79 52, 94 39, 90 27 C99 36, 93 50, 102 62 C111 75, 95 88, 101 102 Z"
            fill={`url(#${fillId})`}
            stroke="rgba(72, 38, 22, 0.34)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>

        {/* Wisp 2 (right companion curl rising from noodles) */}
        <g className={`${styles.wisp} ${styles.wisp2}`}>
          <path
            d="M112 106 C105 95, 118 85, 111 73 C105 63, 115 52, 112 43 C119 51, 115 62, 121 72 C127 83, 115 94, 119 104 Z"
            fill={`url(#${fillId})`}
            stroke="rgba(72, 38, 22, 0.3)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </g>

        {/* Wisp 3 (soft back curl rising from left-center noodles) */}
        <g className={`${styles.wisp} ${styles.wisp3}`}>
          <path
            d="M80 105 C74 95, 84 85, 78 74 C73 65, 82 55, 79 47 C85 55, 82 65, 87 74 C92 84, 83 94, 86 104 Z"
            fill={`url(#${fillId})`}
            stroke="rgba(72, 38, 22, 0.24)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </span>
  );
}

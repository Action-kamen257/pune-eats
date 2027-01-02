"use client";

import { useId } from "react";
import styles from "./RamenBowlLogo.module.css";

export default function RamenBowlLogo({
  size = 40,
  alt = "Pune Eats",
  className = "",
}) {
  const uid = useId().replace(/:/g, "");
  const cupBodyGrad = `chai-cup-body-${uid}`;
  const saucerGrad = `chai-saucer-${uid}`;
  const teaGrad = `chai-tea-${uid}`;
  const brassGrad = `chai-brass-${uid}`;
  const steamMain = `chai-steam-main-${uid}`;
  const steamSoft = `chai-steam-soft-${uid}`;

  return (
    <span
      className={`${styles.wrap} ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={alt}
    >
      <svg
        className={styles.svg}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Matte glazed botanical forest-green ceramic body */}
          <linearGradient id={cupBodyGrad} x1="14" y1="30" x2="46" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2f6e4e" />
            <stop offset="38%" stopColor="#1e4d36" />
            <stop offset="82%" stopColor="#133424" />
            <stop offset="100%" stopColor="#0d2419" />
          </linearGradient>

          {/* Matching ceramic saucer shading */}
          <linearGradient id={saucerGrad} x1="8" y1="51" x2="54" y2="59" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2a6246" />
            <stop offset="50%" stopColor="#19412d" />
            <stop offset="100%" stopColor="#0f291c" />
          </linearGradient>

          {/* Rich creamy golden-amber masala chai surface */}
          <radialGradient id={teaGrad} cx="42%" cy="42%" r="62%">
            <stop offset="0%" stopColor="#e5b878" />
            <stop offset="58%" stopColor="#b8783a" />
            <stop offset="100%" stopColor="#7c471b" />
          </radialGradient>

          {/* Antique brushed brass rim */}
          <linearGradient id={brassGrad} x1="14" y1="26" x2="48" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e4c785" />
            <stop offset="48%" stopColor="#b58d46" />
            <stop offset="100%" stopColor="#7d5d27" />
          </linearGradient>

          {/* Soft translucent rising steam gradients */}
          <linearGradient id={steamMain} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="var(--text-primary)" stopOpacity="0.46" />
            <stop offset="55%" stopColor="var(--text-primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--text-primary)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={steamSoft} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="var(--star-accent)" stopOpacity="0.42" />
            <stop offset="60%" stopColor="var(--text-primary)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--text-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft studio contact shadow under saucer */}
        <ellipse
          cx="30"
          cy="58.5"
          rx="18"
          ry="2.6"
          fill="rgba(0, 0, 0, 0.28)"
        />

        {/* Continuous Looping Rising Steam Wisps from Hot Chai */}
        <g className={styles.steamLayer} aria-hidden="true">
          <path
            className={`${styles.wisp} ${styles.wispLeft}`}
            d="M 22 26 C 19 20, 25 16, 22 10 C 20 6, 23 3, 24 1"
            stroke={`url(#${steamSoft})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            className={`${styles.wisp} ${styles.wispCenter}`}
            d="M 30 26 C 27 19, 34 14, 30 8 C 28 4, 31 2, 32 0"
            stroke={`url(#${steamMain})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            className={`${styles.wisp} ${styles.wispRight}`}
            d="M 38 26 C 36 20, 41 16, 38 11 C 36 7, 39 4, 40 2"
            stroke={`url(#${steamSoft})`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Ceramic Saucer */}
        <ellipse cx="30" cy="53.5" rx="22" ry="4.8" fill={`url(#${saucerGrad})`} />
        <ellipse
          cx="30"
          cy="52.6"
          rx="21.4"
          ry="4.1"
          fill="none"
          stroke={`url(#${brassGrad})`}
          strokeWidth="1.1"
        />
        <ellipse cx="30" cy="52.8" rx="12" ry="2.2" fill="rgba(0, 0, 0, 0.26)" />

        {/* Ceramic Handle (behind rim, dimensional stroke) */}
        <path
          d="M 44 32.5 H 49.5 C 53.6 32.5 56 35.4 56 39 C 56 42.6 53.5 45.2 49.4 45.2 H 43.2"
          stroke="#183f2c"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 45 32.2 H 49.4 C 52.8 32.2 55 34.8 55 38.2"
          stroke="rgba(228, 199, 133, 0.45)"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />

        {/* Ceramic Cup Body */}
        <path
          d="M 14.5 29.5 V 39.5 C 14.5 48.2 21.3 53.2 30 53.2 C 38.7 53.2 45.5 48.2 45.5 39.5 V 29.5 Z"
          fill={`url(#${cupBodyGrad})`}
        />
        {/* Subtle studio left-side ceramic specular sheen */}
        <path
          d="M 18 33.5 C 18 41.5 20.4 46.8 23.6 49.4"
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Inner Cup Rim & Creamy Masala Chai */}
        <ellipse cx="30" cy="29.5" rx="15.5" ry="4.2" fill="#0f291c" />
        <ellipse cx="30" cy="30.1" rx="13.8" ry="3.2" fill={`url(#${teaGrad})`} />
        {/* Delicate tea sheen highlight */}
        <path
          d="M 22 29.5 C 25 28.4 31 28.3 34.5 29"
          stroke="rgba(255, 245, 224, 0.55)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        {/* Brushed antique brass rim */}
        <ellipse
          cx="30"
          cy="29.5"
          rx="15.5"
          ry="4.2"
          fill="none"
          stroke={`url(#${brassGrad})`}
          strokeWidth="1.4"
        />
      </svg>
    </span>
  );
}

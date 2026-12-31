"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CaretLeft, CaretRight, Star } from "@phosphor-icons/react";
import SiteFooter from "./SiteFooter";
import ThemeToggle from "./ThemeToggle";
import styles from "./HeroLanding.module.css";

const AMBIENT_MOTES = [
  { left: "12%", size: 4, dur: "11s", delay: "0s" },
  { left: "24%", size: 3, dur: "14s", delay: "-3s" },
  { left: "37%", size: 5, dur: "13s", delay: "-6s" },
  { left: "52%", size: 3, dur: "15s", delay: "-2s" },
  { left: "66%", size: 4, dur: "12s", delay: "-8s" },
  { left: "78%", size: 3, dur: "16s", delay: "-4s" },
  { left: "88%", size: 4, dur: "13s", delay: "-10s" },
  { left: "44%", size: 3, dur: "17s", delay: "-9s" },
];

const SURPRISE_CRAVINGS = [
  "Biryani",
  "North Indian",
  "Cafe",
  "South Indian",
  "Chinese",
  "Desserts",
  "Pizza",
  "Maharashtrian",
];

const PREVIEW_CARDS = [
  {
    name: "AB's - Absolute Barbecues",
    rating: "4.9",
    meta: "Hinjawadi · North Indian, Continental",
    photo:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "SP's Biryani House",
    rating: "4.7",
    meta: "Sadashiv Peth · Biryani, Mughlai",
    photo:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "Cafe Paashh",
    rating: "4.6",
    meta: "Kalyani Nagar · Cafe, Healthy Food",
    photo:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "Vaishali",
    rating: "4.6",
    meta: "FC Road · South Indian, Street Food",
    photo:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "Malaka Spice",
    rating: "4.5",
    meta: "Koregaon Park · Asian, Thai",
    photo:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "German Bakery",
    rating: "4.4",
    meta: "Koregaon Park · Bakery, Cafe, Desserts",
    photo:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "Kayani Bakery",
    rating: "4.7",
    meta: "Camp · Bakery, Desserts",
    photo:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
  {
    name: "Cafe Goodluck",
    rating: "4.5",
    meta: "Deccan Gymkhana · Irani, Cafe, Fast Food",
    photo:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&h=400&q=80&fm=webp",
  },
];

export default function HeroLanding({ onBrowseAsGuest, onQuickFilter }) {
  const pageRef = useRef(null);
  const trackRef = useRef(null);
  const bowlRef = useRef(null);
  const pausedRef = useRef(false);
  const manualUntilRef = useRef(0);
  const [bowlBurst, setBowlBurst] = useState(false);
  const [cravingHint, setCravingHint] = useState("");

  const handlePagePointerMove = (e) => {
    const el = pageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x.toFixed(0)}px`);
    el.style.setProperty("--my", `${y.toFixed(0)}px`);
  };

  const handleBowlPointerMove = (e) => {
    const el = bowlRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--rx", `${(-ny * 12).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(nx * 12).toFixed(2)}deg`);
    el.style.setProperty("--tx", `${(nx * 7).toFixed(2)}px`);
    el.style.setProperty("--ty", `${(ny * 7).toFixed(2)}px`);
  };

  const handleBowlPointerLeave = () => {
    const el = bowlRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  };

  const handleBowlClick = () => {
    const pick =
      SURPRISE_CRAVINGS[Math.floor(Math.random() * SURPRISE_CRAVINGS.length)];
    setBowlBurst(true);
    setCravingHint(`Serving ${pick}...`);
    setTimeout(() => {
      setBowlBurst(false);
      onQuickFilter?.({ type: "search", value: pick });
    }, 360);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const SPEED_PX_PER_SEC = 44;

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      if (pausedRef.current || now < manualUntilRef.current || document.hidden) {
        pos = el.scrollLeft;
        return;
      }

      const half = el.scrollWidth / 2;
      if (half <= 0) return;

      // Sync if the user scrolled manually via trackpad/wheel
      if (Math.abs(el.scrollLeft - pos) > 3) {
        pos = el.scrollLeft;
      }

      pos += SPEED_PX_PER_SEC * dt;
      if (pos >= half) {
        pos -= half;
      }
      el.scrollLeft = pos;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (direction < 0 && el.scrollLeft < 20 && half > 0) {
      el.scrollLeft += half;
    }
    manualUntilRef.current = performance.now() + 550;
    const step = Math.max(320, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const loopCards = [...PREVIEW_CARDS, ...PREVIEW_CARDS];
  return (
    <div
      ref={pageRef}
      className={styles.page}
      onPointerMove={handlePagePointerMove}
    >
      <div className={styles.bgStage} aria-hidden="true">
        <span className={styles.cursorGlow} />
        <div className={styles.motes}>
          {AMBIENT_MOTES.map((m, idx) => (
            <span
              key={idx}
              className={styles.mote}
              style={{
                left: m.left,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDuration: m.dur,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>
      </div>

      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.brand}>
            <img
              src="/ramen-hero.webp"
              alt=""
              width={40}
              height={40}
              className={styles.brandIcon}
            />
            <span>Pune Eats</span>
          </Link>

          <div className={styles.navActions}>
            <ThemeToggle />
            <Link href="/login" className={styles.btnGhost}>
              Sign in
            </Link>
            <Link href="/register" className={styles.btnPrimary}>
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.hero}>
        <section className={styles.heroSplit} aria-label="Welcome to Pune Eats">
          <button
            ref={bowlRef}
            type="button"
            className={`${styles.bowlWrap} ${bowlBurst ? styles.bowlBurst : ""}`}
            onPointerMove={handleBowlPointerMove}
            onPointerLeave={handleBowlPointerLeave}
            onClick={handleBowlClick}
            aria-label="Surprise me with a random Pune cuisine"
          >
            <span className={styles.bowlRing} aria-hidden="true" />
            <span className={styles.bowlRipple} aria-hidden="true" />
            <span className={styles.bowlStage}>
              <img
                src="/ramen-hero-nosteam.webp"
                alt="Pune Eats ramen emblem"
                width={196}
                height={196}
                fetchPriority="high"
                decoding="sync"
                className={styles.bowlImg}
              />
              <svg
                className={styles.bowlSteam}
                viewBox="0 0 200 200"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ramenSteamFill" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#fff7eb" stopOpacity="0.35" />
                    <stop offset="35%" stopColor="#fff8ee" stopOpacity="0.96" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.88" />
                  </linearGradient>
                  <radialGradient id="noodleMist" cx="50%" cy="55%" r="50%">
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
                  fill="url(#noodleMist)"
                  className={styles.steamMist}
                />

                {/* Wisp 1 (main center-left curl rising from noodles) */}
                <g className={`${styles.steamWisp} ${styles.steamWisp1}`}>
                  <path
                    d="M92 104 C82 91, 98 79, 88 65 C79 52, 94 39, 90 27 C99 36, 93 50, 102 62 C111 75, 95 88, 101 102 Z"
                    fill="url(#ramenSteamFill)"
                    stroke="rgba(72, 38, 22, 0.34)"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Wisp 2 (right companion curl rising from noodles) */}
                <g className={`${styles.steamWisp} ${styles.steamWisp2}`}>
                  <path
                    d="M112 106 C105 95, 118 85, 111 73 C105 63, 115 52, 112 43 C119 51, 115 62, 121 72 C127 83, 115 94, 119 104 Z"
                    fill="url(#ramenSteamFill)"
                    stroke="rgba(72, 38, 22, 0.3)"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Wisp 3 (soft back curl rising from left-center noodles) */}
                <g className={`${styles.steamWisp} ${styles.steamWisp3}`}>
                  <path
                    d="M80 105 C74 95, 84 85, 78 74 C73 65, 82 55, 79 47 C85 55, 82 65, 87 74 C92 84, 83 94, 86 104 Z"
                    fill="url(#ramenSteamFill)"
                    stroke="rgba(72, 38, 22, 0.24)"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </span>
            <span className={styles.bowlTip} aria-live="polite">
              {cravingHint || "Click for a surprise"}
            </span>
          </button>

          <div className={styles.heroCopy}>
            <h1 className={styles.title}>
              Find your next great
              <br />
              meal in <em className={styles.accentWord}>Pune</em>.
            </h1>

            <p className={styles.subtitle}>
              Filter 4,698 restaurants by locality, cuisine, and budget—then heart
              favorites into your personal Eatlist with your own ratings.
            </p>

            <div className={styles.ctaBlock}>
              <div className={styles.ctas}>
                <Link href="/login" className={styles.ctaMain}>
                  <span>Sign in to explore</span>
                  <ArrowRight size={17} weight="bold" aria-hidden="true" />
                </Link>
                <Link href="/register" className={styles.ctaSec}>
                  Create free account
                </Link>
              </div>

              {onBrowseAsGuest && (
                <button
                  type="button"
                  onClick={onBrowseAsGuest}
                  className={styles.guestLink}
                >
                  Or continue as guest
                </button>
              )}
            </div>

            <div className={styles.metaStrip} aria-label="Directory highlights">
              <div className={styles.statItem}>
                <strong className={styles.statValue}>4,698</strong>
                <span className={styles.statLabel}>Restaurants</span>
              </div>
              <span className={styles.sep} aria-hidden="true" />
              <div className={styles.statItem}>
                <strong className={styles.statValue}>85+</strong>
                <span className={styles.statLabel}>Localities</span>
              </div>
              <span className={styles.sep} aria-hidden="true" />
              <div className={styles.statItem}>
                <strong className={styles.statValue}>My Eatlist</strong>
                <span className={styles.statLabel}>Favorites &amp; Ratings</span>
              </div>
            </div>
          </div>
        </section>

        <section
          className={styles.previewWrap}
          aria-label="Featured Pune restaurants"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            pausedRef.current = false;
          }}
        >
          <button
            type="button"
            className={`${styles.scrollBtn} ${styles.scrollBtnPrev}`}
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll restaurants left"
          >
            <CaretLeft size={16} weight="bold" aria-hidden="true" />
          </button>

          <div ref={trackRef} className={styles.previewTrack}>
            {loopCards.map((card, idx) => {
              const isClone = idx >= PREVIEW_CARDS.length;
              return (
                <button
                  key={`${card.name}-${idx}`}
                  type="button"
                  tabIndex={isClone ? -1 : 0}
                  aria-hidden={isClone || undefined}
                  className={styles.previewCard}
                  onClick={() =>
                    onQuickFilter?.({ type: "search", value: card.name })
                  }
                  aria-label={isClone ? undefined : `Explore ${card.name}`}
                >
                  <div className={styles.cardPhotoWrap}>
                    <img
                      src={card.photo}
                      alt={isClone ? "" : card.name}
                      loading="lazy"
                      decoding="async"
                      className={styles.cardPhoto}
                    />
                  </div>
                  <div className={styles.cardInfo}>
                    <div className={styles.cardTop}>
                      <span className={styles.cardName}>{card.name}</span>
                      <span className={styles.badge}>
                        <Star size={11} weight="fill" aria-hidden="true" />
                        {card.rating}
                      </span>
                    </div>
                    <div className={styles.cardLoc}>{card.meta}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className={`${styles.scrollBtn} ${styles.scrollBtnNext}`}
            onClick={() => scrollTrack(1)}
            aria-label="Scroll restaurants right"
          >
            <CaretRight size={16} weight="bold" aria-hidden="true" />
          </button>
        </section>
      </main>

      <SiteFooter onQuickFilter={onQuickFilter} />
    </div>
  );
}

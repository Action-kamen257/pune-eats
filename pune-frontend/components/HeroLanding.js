"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, CaretLeft, CaretRight, Star } from "@phosphor-icons/react";
import SiteFooter from "./SiteFooter";
import styles from "./HeroLanding.module.css";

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
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };
  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.brand}>
            <img
              src="/ramen-hero.webp"
              alt=""
              width={28}
              height={28}
              className={styles.brandIcon}
            />
            <span>Pune Eats</span>
          </Link>

          <div className={styles.navActions}>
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
        <div className={styles.bowlWrap}>
          <div className={styles.bowlRing} aria-hidden="true" />
          <img
            src="/ramen-hero.webp"
            alt="Pune Eats ramen emblem"
            width={156}
            height={156}
            fetchPriority="high"
            decoding="sync"
            className={styles.bowlImg}
          />
        </div>

        <h1 className={styles.title}>
          Find your next great
          <br />
          meal in <span className={styles.accentWord}>Pune</span>.
        </h1>

        <p className={styles.subtitle}>
          Filter 4,698 restaurants by locality, cuisine, and budget—then save
          your own 0.1-star ratings and dining log.
        </p>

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

        <div className={styles.metaStrip} aria-label="Directory highlights">
          <span>
            <strong>4,698</strong> Restaurants
          </span>
          <span className={styles.sep} aria-hidden="true" />
          <span>
            <strong>85+</strong> Pune Localities
          </span>
          <span className={styles.sep} aria-hidden="true" />
          <span>
            <strong>0.1★</strong> Precision Ratings
          </span>
        </div>

        <section
          className={styles.previewWrap}
          aria-label="Featured Pune restaurants"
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
            {PREVIEW_CARDS.map((card) => (
              <button
                key={card.name}
                type="button"
                className={styles.previewCard}
                onClick={() =>
                  onQuickFilter?.({ type: "search", value: card.name })
                }
                aria-label={`Explore ${card.name}`}
              >
                <img
                  src={card.photo}
                  alt={card.name}
                  loading="lazy"
                  decoding="async"
                  className={styles.cardPhoto}
                />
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
            ))}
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

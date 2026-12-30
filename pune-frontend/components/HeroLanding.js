"use client";

import Link from "next/link";
import { ArrowRight, Star } from "@phosphor-icons/react";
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
];

export default function HeroLanding({ onBrowseAsGuest, onQuickFilter }) {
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

        <div className={styles.previewWrap} aria-hidden="true">
          <div className={styles.previewGrid}>
            {PREVIEW_CARDS.map((card) => (
              <div key={card.name} className={styles.previewCard}>
                <img
                  src={card.photo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={styles.cardPhoto}
                />
                <div className={styles.cardInfo}>
                  <div className={styles.cardTop}>
                    <span className={styles.cardName}>{card.name}</span>
                    <span className={styles.badge}>
                      <Star size={11} weight="fill" />
                      {card.rating}
                    </span>
                  </div>
                  <div className={styles.cardLoc}>{card.meta}</div>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.bottomFade} />
        </div>
      </main>

      <SiteFooter onQuickFilter={onQuickFilter} />
    </div>
  );
}

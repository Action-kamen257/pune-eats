"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react";
import RamenBowlLogo from "./RamenBowlLogo";
import styles from "./SiteFooter.module.css";

const HOVER_LINKS = [
  {
    label: "Koregaon Park",
    caption: "Cafes & Fine Dining",
    query: "Koregaon Park",
    photo:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=360&h=240&q=80&fm=webp",
  },
  {
    label: "Baner",
    caption: "Bistros & Gastropubs",
    query: "Baner",
    photo:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=360&h=240&q=80&fm=webp",
  },
  {
    label: "FC Road",
    caption: "Iconic Classics",
    query: "FC Road",
    photo:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=360&h=240&q=80&fm=webp",
  },
  {
    label: "Biryani",
    caption: "Slow-Cooked & Spiced",
    query: "Biryani",
    photo:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=360&h=240&q=80&fm=webp",
  },
  {
    label: "South Indian",
    caption: "Crisp Dosas & Filter Coffee",
    query: "South Indian",
    photo:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=360&h=240&q=80&fm=webp",
  },
  {
    label: "Cafes",
    caption: "Roasteries & Bakeries",
    query: "Cafe",
    photo:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=360&h=240&q=80&fm=webp",
  },
];

export default function SiteFooter({
  user,
  onQuickFilter,
  onOpenEatlist,
  onLogout,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const triggerFilter = (action) => {
    onQuickFilter?.(action);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBackToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Row 1: Compact Brand + Interactive Hover-Reveal Links */}
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <div className={styles.brandRow}>
              <RamenBowlLogo size={34} className={styles.brandIcon} />
              <span className={styles.brandName}>Pune Eats</span>
            </div>
            <p className={styles.tagline}>
              Independent dining guide to 4,698 kitchens across Pune.
            </p>
          </div>

          <nav
            className={styles.revealNav}
            aria-label="Explore neighborhoods and cuisines"
          >
            {HOVER_LINKS.map((item, idx) => {
              const isOpen = hoveredIdx === idx;
              return (
                <div
                  key={item.label}
                  className={styles.revealItem}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <div
                    className={`${styles.previewCard} ${
                      isOpen ? styles.previewCardOpen : ""
                    }`}
                    aria-hidden="true"
                  >
                    <img
                      src={item.photo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={styles.previewImg}
                    />
                    <div className={styles.previewMeta}>
                      <span className={styles.previewTitle}>{item.label}</span>
                      <span className={styles.previewSub}>{item.caption}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`${styles.revealLink} ${
                      isOpen ? styles.revealLinkActive : ""
                    }`}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                    onClick={() =>
                      triggerFilter({ type: "search", value: item.query })
                    }
                  >
                    {item.label}
                  </button>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Centerpiece Monument: Giant Sculptural PUNE EATS with Ink-Fill Reveal */}
        <div className={styles.wordmarkBand}>
          <button
            type="button"
            className={styles.wordmarkBtn}
            onClick={handleBackToTop}
            aria-label="Pune Eats — scroll back to top"
          >
            <span className={styles.wordmarkOutline} aria-hidden="true">
              PUNE EATS
            </span>
            <span className={styles.wordmarkFill} aria-hidden="true">
              PUNE EATS
            </span>
          </button>
        </div>

        {/* Row 2: Sleek Utility Links, Copyright & Back to Top */}
        <div className={styles.bottomRow}>
          <span className={styles.copyright}>
            © 2026 Pune Eats · Crafted by Tushar
          </span>

          <div className={styles.utilityLinks}>
            <button
              type="button"
              className={styles.utilBtn}
              onClick={() => triggerFilter({ type: "topRated" })}
            >
              Top Rated
            </button>
            <button
              type="button"
              className={styles.utilBtn}
              onClick={() => triggerFilter({ type: "budget" })}
            >
              Under ₹500
            </button>
            <button
              type="button"
              className={styles.utilBtn}
              onClick={() => triggerFilter({ type: "mostVoted" })}
            >
              Most Voted
            </button>

            {user ? (
              <>
                <button
                  type="button"
                  className={styles.utilBtn}
                  onClick={() => {
                    onOpenEatlist?.();
                    if (typeof window !== "undefined") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                >
                  My Eatlist
                </button>
                <button
                  type="button"
                  className={styles.utilBtn}
                  onClick={() => onLogout?.()}
                >
                  Log out
                </button>
              </>
            ) : (
              <Link href="/login" className={styles.utilLink}>
                Sign in
              </Link>
            )}

            <a
              href="https://github.com/Action-kamen257/pune-eats"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.utilLink}
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className={styles.backTop}
            onClick={handleBackToTop}
          >
            <span>Back to top</span>
            <ArrowUp size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

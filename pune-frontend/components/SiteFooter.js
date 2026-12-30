"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, ArrowRight } from "@phosphor-icons/react";
import styles from "./SiteFooter.module.css";

const FOOD_TILES = [
  {
    id: "pizza",
    label: "Pizza",
    query: "Pizza",
    depth: 12,
    slotClass: "t5",
    photo:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&h=280&q=80&fm=webp",
  },
  {
    id: "cafes",
    label: "Cafes",
    query: "Cafe",
    depth: 14,
    slotClass: "t6",
    photo:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&h=280&q=80&fm=webp",
  },
  {
    id: "north-indian",
    label: "North Indian",
    query: "North Indian",
    depth: 16,
    slotClass: "t1",
    photo:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&h=280&q=80&fm=webp",
  },
  {
    id: "biryani",
    label: "Biryani",
    query: "Biryani",
    depth: 22,
    slotClass: "t2",
    photo:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&h=280&q=80&fm=webp",
  },
  {
    id: "desserts",
    label: "Desserts",
    query: "Desserts",
    depth: 15,
    slotClass: "t3",
    photo:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&h=280&q=80&fm=webp",
  },
];

const SOUTH_INDIAN_TILE = {
  id: "south-indian",
  label: "South Indian",
  query: "South Indian",
  depth: 10,
  photo:
    "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&h=280&q=80&fm=webp",
};

const LOCALITIES = [
  "Koregaon Park",
  "Baner",
  "Hinjawadi",
  "Kalyani Nagar",
  "Viman Nagar",
  "Kothrud",
];

export default function SiteFooter({
  user,
  onQuickFilter,
  onOpenEatlist,
  onLogout,
}) {
  const footerRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = footerRef.current;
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
    el.style.setProperty("--mx", nx.toFixed(3));
    el.style.setProperty("--my", ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = footerRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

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
    <footer
      ref={footerRef}
      className={styles.footer}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={styles.foodField} aria-label="Interactive cuisine shortcuts">
        {FOOD_TILES.map((tile) => (
          <button
            key={tile.id}
            type="button"
            className={`${styles.foodTile} ${styles[tile.slotClass]}`}
            style={{ "--depth": `${tile.depth}px` }}
            onClick={() => triggerFilter({ type: "search", value: tile.query })}
            aria-label={`Filter restaurants by ${tile.label}`}
          >
            <img
              src={tile.photo}
              alt=""
              loading="lazy"
              decoding="async"
              className={styles.tileImg}
            />
            <span className={styles.tileTag}>
              <span className={styles.tagDefault}>{tile.label}</span>
              <span className={styles.tagHover}>
                {tile.label} · Filter <ArrowRight size={11} weight="bold" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className={styles.textScrim} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <div className={styles.brandRow}>
              <img
                src="/ramen-hero.webp"
                alt=""
                width={34}
                height={34}
                className={styles.brandIcon}
              />
              <span className={styles.brandName}>Pune Eats</span>
            </div>
            <p className={styles.brandDesc}>
              Independent dining directory for Pune. Filter by locality,
              cuisine, and budget—and save favorites to your personal Eatlist.
            </p>
            <div className={styles.statChips} aria-label="Directory stats">
              <div className={styles.chip}>
                <strong className={styles.chipVal}>4,698</strong>
                <span className={styles.chipLabel}>Spots</span>
              </div>
              <span className={styles.chipSep} aria-hidden="true" />
              <div className={styles.chip}>
                <strong className={styles.chipVal}>85+</strong>
                <span className={styles.chipLabel}>Localities</span>
              </div>
              <span className={styles.chipSep} aria-hidden="true" />
              <div className={styles.chip}>
                <strong className={styles.chipVal}>My Eatlist</strong>
                <span className={styles.chipLabel}>Saved</span>
              </div>
            </div>
            <div className={styles.interactiveHint}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <span>Click any floating dish to filter</span>
            </div>
          </div>

          <div className={styles.navCol}>
            <h3 className={styles.colTitle}>Explore</h3>
            <ul className={styles.linkList}>
              <li>
                <button
                  type="button"
                  className={`${styles.footerBtn} ${styles.footerBtnHighlight}`}
                  onClick={() => triggerFilter({ type: "topRated" })}
                >
                  <span>Top Rated (4.5★+)</span>
                  <ArrowRight size={13} weight="bold" aria-hidden="true" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={styles.footerBtn}
                  onClick={() => triggerFilter({ type: "budget" })}
                >
                  Budget Under ₹500
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={styles.footerBtn}
                  onClick={() => triggerFilter({ type: "mostVoted" })}
                >
                  Most Voted Spots
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={styles.footerBtn}
                  onClick={() => triggerFilter({ type: "all" })}
                >
                  All Restaurants
                </button>
              </li>
            </ul>
          </div>

          <div className={styles.navCol}>
            <h3 className={styles.colTitle}>Localities</h3>
            <ul className={styles.linkList}>
              {LOCALITIES.map((loc) => (
                <li key={loc}>
                  <button
                    type="button"
                    className={styles.footerBtn}
                    onClick={() =>
                      triggerFilter({ type: "search", value: loc })
                    }
                  >
                    {loc}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.navCol}>
            <h3 className={styles.colTitle}>Account</h3>
            <ul className={styles.linkList}>
              {user ? (
                <>
                  <li className={styles.signedInText}>
                    Signed in as <strong>{user.name}</strong>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={styles.footerBtn}
                      onClick={() => {
                        onOpenEatlist?.();
                        if (typeof window !== "undefined") {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                    >
                      My Eatlist
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={styles.footerBtn}
                      onClick={() => onLogout?.()}
                    >
                      Log out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href="/login" className={styles.footerLink}>
                      Sign in
                    </Link>
                  </li>
                  <li>
                    <Link href="/register" className={styles.footerLink}>
                      Create account
                    </Link>
                  </li>
                </>
              )}
              <li>
                <a
                  href="https://github.com/Action-kamen257/pune-eats"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerLink}
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <button
              type="button"
              className={`${styles.foodTile} ${styles.inlineTile}`}
              style={{ "--depth": `${SOUTH_INDIAN_TILE.depth}px` }}
              onClick={() =>
                triggerFilter({ type: "search", value: SOUTH_INDIAN_TILE.query })
              }
              aria-label={`Filter restaurants by ${SOUTH_INDIAN_TILE.label}`}
            >
              <img
                src={SOUTH_INDIAN_TILE.photo}
                alt=""
                loading="lazy"
                decoding="async"
                className={styles.tileImg}
              />
              <span className={styles.tileTag}>
                <span className={styles.tagDefault}>
                  {SOUTH_INDIAN_TILE.label}
                </span>
                <span className={styles.tagHover}>
                  {SOUTH_INDIAN_TILE.label} · Filter{" "}
                  <ArrowRight size={11} weight="bold" />
                </span>
              </span>
            </button>
          </div>

          <div className={styles.spacerCol} aria-hidden="true" />
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.bottomLeft}>
            <span>© 2026 Pune Eats · Crafted by Tushar</span>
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

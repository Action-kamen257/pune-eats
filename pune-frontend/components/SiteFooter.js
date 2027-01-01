"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react";
import RamenBowlLogo from "./RamenBowlLogo";
import styles from "./SiteFooter.module.css";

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
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <div className={styles.brandRow}>
              <RamenBowlLogo size={38} className={styles.brandIcon} />
              <span className={styles.brandName}>Pune Eats</span>
            </div>
            <p className={styles.brandDesc}>
              Independent dining directory for Pune. Filter 4,698 places by
              locality, cuisine, and budget—and keep your own Eatlist.
            </p>
          </div>

          <div className={styles.navCol}>
            <h3 className={styles.colTitle}>Explore</h3>
            <ul className={styles.linkList}>
              <li>
                <button
                  type="button"
                  className={styles.footerBtn}
                  onClick={() => triggerFilter({ type: "topRated" })}
                >
                  Top Rated (4.5★+)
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
                  Most Voted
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
                  <span>GitHub</span>
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.wordmarkRow} aria-hidden="true">
          <span className={styles.wordmark}>PUNE EATS</span>
        </div>

        <div className={styles.bottomBar}>
          <span>© 2026 Pune Eats · Crafted by Tushar</span>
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

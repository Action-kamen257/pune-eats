"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CaretLeft,
  CaretRight,
  MagnifyingGlass,
  Star,
} from "@phosphor-icons/react";
import SiteFooter from "./SiteFooter";
import ThemeToggle from "./ThemeToggle";
import RamenBowlLogo from "./RamenBowlLogo";
import styles from "./HeroLanding.module.css";

const EDITORIAL_LOCALITIES = [
  "Koregaon Park",
  "Baner",
  "FC Road",
  "Kalyani Nagar",
  "Camp",
  "Hinjawadi",
];

const HERO_MOSAIC = [
  {
    name: "SP's Biryani House",
    locality: "Sadashiv Peth",
    rating: "4.7",
    cuisine: "Biryani, Mughlai",
    photo:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&h=1050&q=85&fm=webp",
  },
  {
    name: "Malaka Spice",
    locality: "Koregaon Park",
    rating: "4.5",
    cuisine: "Asian, Thai",
    photo:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=720&h=520&q=85&fm=webp",
  },
  {
    name: "Cafe Paashh",
    locality: "Kalyani Nagar",
    rating: "4.6",
    cuisine: "Cafe, Artisanal",
    photo:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=720&h=520&q=85&fm=webp",
  },
];

const CURATED_GUIDES = [
  {
    num: "01",
    tag: "Dish Guide",
    title: "The Pune Biryani Trail",
    desc: "Sajuk tup mutton biryani, Awadhi handis, and late-night favorites from Sadashiv Peth to Camp.",
    action: { type: "search", value: "Biryani" },
  },
  {
    num: "02",
    tag: "Heritage",
    title: "Irani Cafes & Old-School Bakeries",
    desc: "Warm bun maska, cardamom mawa cake, and Shrewsbury biscuits at Pune's timeless institutions.",
    action: { type: "search", value: "Bakery" },
  },
  {
    num: "03",
    tag: "Hit List",
    title: "The 4.5★+ Essential Hit List",
    desc: "Pune's highest-rated dining rooms and neighborhood legends backed by thousands of local votes.",
    action: { type: "topRated" },
  },
  {
    num: "04",
    tag: "Everyday Eats",
    title: "Great Meals Under ₹500 for Two",
    desc: "Crisp dosas, filter kaapi, rolls, and daily comfort kitchens that deliver big flavor on a budget.",
    action: { type: "budget" },
  },
];

const NEIGHBORHOOD_ATLAS = [
  {
    name: "Koregaon Park",
    vibe: "Tree-lined cafes, Asian kitchens & artisanal brunch spots.",
    avgCost: "₹1,200 avg for two",
    query: "Koregaon Park",
  },
  {
    name: "FC Road & Deccan",
    vibe: "Heritage South Indian tiffin rooms, Irani cafes & college classics.",
    avgCost: "₹550 avg for two",
    query: "FC Road",
  },
  {
    name: "Camp & Sadashiv Peth",
    vibe: "Century-old bakeries, slow-cooked biryani & old-Pune staples.",
    avgCost: "₹650 avg for two",
    query: "Camp",
  },
  {
    name: "Baner",
    vibe: "Modern bistros, specialty coffee roasters & lively dinner spots.",
    avgCost: "₹1,100 avg for two",
    query: "Baner",
  },
  {
    name: "Kalyani Nagar",
    vibe: "Quiet courtyard cafes, sourdough bakeries & contemporary dining.",
    avgCost: "₹1,300 avg for two",
    query: "Kalyani Nagar",
  },
  {
    name: "Hinjawadi",
    vibe: "Group barbecue grills, North Indian buffets & weekday lunch hubs.",
    avgCost: "₹950 avg for two",
    query: "Hinjawadi",
  },
];

const EDITORS_PICKS = [
  {
    name: "AB's - Absolute Barbecues",
    rating: "4.9",
    locality: "Hinjawadi",
    cuisine: "North Indian, Continental",
    mustOrder: "Wish Grill Skewers & Cajun Potatoes",
    cost: "₹1,400 for two",
    photo:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=720&h=480&q=82&fm=webp",
  },
  {
    name: "Vaishali",
    rating: "4.6",
    locality: "FC Road",
    cuisine: "South Indian, Street Food",
    mustOrder: "SPDP & Mysore Masala Dosa",
    cost: "₹500 for two",
    photo:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=720&h=480&q=82&fm=webp",
  },
  {
    name: "Kayani Bakery",
    rating: "4.7",
    locality: "Camp",
    cuisine: "Bakery, Desserts",
    mustOrder: "Shrewsbury Biscuits & Mawa Cake",
    cost: "₹350 for two",
    photo:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=720&h=480&q=82&fm=webp",
  },
  {
    name: "German Bakery",
    rating: "4.4",
    locality: "Koregaon Park",
    cuisine: "Bakery, Cafe, Desserts",
    mustOrder: "Kheema Pav & Apple Strudel",
    cost: "₹900 for two",
    photo:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=720&h=480&q=82&fm=webp",
  },
  {
    name: "Cafe Goodluck",
    rating: "4.5",
    locality: "Deccan Gymkhana",
    cuisine: "Irani, Cafe, Fast Food",
    mustOrder: "Bun Maska, Keema Pav & Irani Chai",
    cost: "₹600 for two",
    photo:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=720&h=480&q=82&fm=webp",
  },
  {
    name: "Arthur's Theme",
    rating: "4.6",
    locality: "Koregaon Park",
    cuisine: "European, Continental",
    mustOrder: "Herb-Crusted Chicken & Mushroom Risotto",
    cost: "₹1,600 for two",
    photo:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=720&h=480&q=82&fm=webp",
  },
];

export default function HeroLanding({ onBrowseAsGuest, onQuickFilter }) {
  const [query, setQuery] = useState("");
  const trackRef = useRef(null);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const cleaned = query.trim();
    if (cleaned) {
      onQuickFilter?.({ type: "search", value: cleaned });
    } else {
      onBrowseAsGuest?.();
    }
  };

  const scrollTrack = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.brand}>
            <RamenBowlLogo size={36} className={styles.brandIcon} />
            <span>Pune Eats</span>
          </Link>

          <div className={styles.navActions}>
            <ThemeToggle />
            <Link href="/login" className={styles.btnGhost}>
              Sign in
            </Link>
            <Link href="/register" className={styles.btnPrimary}>
              Create account
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.cover} aria-label="Welcome to Pune Eats">
          <div className={styles.coverCopy}>
            <p className={styles.kicker}>Pune, Maharashtra · 4,698 Restaurants</p>

            <h1 className={styles.title}>
              The Pune
              <br />
              Dining Index.
            </h1>

            <p className={styles.subtitle}>
              An independent directory of Pune&apos;s dining rooms, Irani
              cafes, and neighborhood kitchens. Filter by locality, rating, and
              budget—and keep your own Eatlist.
            </p>

            <form
              className={styles.searchForm}
              onSubmit={handleSearchSubmit}
              role="search"
            >
              <MagnifyingGlass
                size={18}
                weight="regular"
                className={styles.searchIcon}
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Koregaon Park, Biryani, Vaishali..."
                aria-label="Search Pune restaurants, cuisines, or localities"
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchSubmit}>
                Explore
              </button>
            </form>

            <div className={styles.localityRow} aria-label="Popular neighborhoods">
              <span className={styles.localityLabel}>Neighborhoods:</span>
              {EDITORIAL_LOCALITIES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  className={styles.localityPill}
                  onClick={() => onQuickFilter?.({ type: "search", value: loc })}
                >
                  {loc}
                </button>
              ))}
            </div>

            <div className={styles.actionRow}>
              <Link href="/login" className={styles.ctaMain}>
                <span>Sign in to save Eatlist</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </Link>
              {onBrowseAsGuest && (
                <button
                  type="button"
                  onClick={onBrowseAsGuest}
                  className={styles.ctaText}
                >
                  Browse all 4,698 spots
                </button>
              )}
            </div>
          </div>

          <div className={styles.mosaic} aria-label="Featured Pune dishes">
            <button
              type="button"
              className={`${styles.mosaicTile} ${styles.mosaicPrimary}`}
              onClick={() =>
                onQuickFilter?.({ type: "search", value: HERO_MOSAIC[0].name })
              }
            >
              <img
                src={HERO_MOSAIC[0].photo}
                alt={HERO_MOSAIC[0].name}
                decoding="async"
                className={styles.mosaicImg}
              />
              <div className={styles.mosaicCaption}>
                <div className={styles.mosaicMeta}>
                  <span>{HERO_MOSAIC[0].locality}</span>
                  <span className={styles.mosaicRating}>
                    <Star size={11} weight="fill" aria-hidden="true" />
                    {HERO_MOSAIC[0].rating}
                  </span>
                </div>
                <strong className={styles.mosaicTitle}>
                  {HERO_MOSAIC[0].name}
                </strong>
              </div>
            </button>

            <div className={styles.mosaicStack}>
              {HERO_MOSAIC.slice(1).map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`${styles.mosaicTile} ${styles.mosaicSecondary}`}
                  onClick={() =>
                    onQuickFilter?.({ type: "search", value: item.name })
                  }
                >
                  <img
                    src={item.photo}
                    alt={item.name}
                    decoding="async"
                    className={styles.mosaicImg}
                  />
                  <div className={styles.mosaicCaption}>
                    <div className={styles.mosaicMeta}>
                      <span>{item.locality}</span>
                      <span className={styles.mosaicRating}>
                        <Star size={11} weight="fill" aria-hidden="true" />
                        {item.rating}
                      </span>
                    </div>
                    <strong className={styles.mosaicTitle}>{item.name}</strong>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.picksBand} aria-label="Editor's picks in Pune">
          <div className={styles.picksInner}>
            <div className={styles.picksHeader}>
              <div>
                <p className={styles.sectionKicker}>Curated Index</p>
                <h2 className={styles.sectionTitle}>Editor&apos;s picks in Pune</h2>
              </div>

              <div className={styles.picksControls}>
                <button
                  type="button"
                  className={styles.circleBtn}
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll picks left"
                >
                  <CaretLeft size={16} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.circleBtn}
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll picks right"
                >
                  <CaretRight size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div ref={trackRef} className={styles.picksTrack}>
              {EDITORS_PICKS.map((card, idx) => (
                <button
                  key={card.name}
                  type="button"
                  className={styles.pickCard}
                  onClick={() =>
                    onQuickFilter?.({ type: "search", value: card.name })
                  }
                >
                  <div className={styles.pickIndexRow}>
                    <span className={styles.pickNum}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.pickLocTag}>{card.locality}</span>
                  </div>
                  <div className={styles.pickPhotoWrap}>
                    <img
                      src={card.photo}
                      alt={card.name}
                      loading="lazy"
                      decoding="async"
                      className={styles.pickPhoto}
                    />
                  </div>
                  <div className={styles.pickInfo}>
                    <div className={styles.pickTop}>
                      <span className={styles.pickName}>{card.name}</span>
                      <span className={styles.pickRating}>
                        <Star size={12} weight="fill" aria-hidden="true" />
                        {card.rating}
                      </span>
                    </div>
                    <p className={styles.pickSub}>{card.cuisine}</p>
                    <p className={styles.pickMustOrder}>
                      <span>Must-order:</span> {card.mustOrder}
                    </p>
                    <span className={styles.pickCost}>{card.cost}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.guideSection} aria-label="Curated Pune food guides">
          <div className={styles.sectionIntro}>
            <p className={styles.sectionKicker}>Editorial Lists</p>
            <h2 className={styles.sectionTitle}>Curated Pune Food Guides</h2>
          </div>

          <div className={styles.guideGrid}>
            {CURATED_GUIDES.map((guide) => (
              <button
                key={guide.num}
                type="button"
                className={styles.guideCard}
                onClick={() => onQuickFilter?.(guide.action)}
              >
                <div className={styles.guideMeta}>
                  <span className={styles.guideNum}>{guide.num}</span>
                  <span className={styles.guideTag}>{guide.tag}</span>
                </div>
                <h3 className={styles.guideTitle}>{guide.title}</h3>
                <p className={styles.guideDesc}>{guide.desc}</p>
                <span className={styles.guideCta}>
                  Open guide <ArrowRight size={13} weight="bold" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className={styles.atlasBand} aria-label="Pune neighborhood dining guide">
          <div className={styles.atlasInner}>
            <div className={styles.sectionIntro}>
              <p className={styles.sectionKicker}>Neighborhood Atlas</p>
              <h2 className={styles.sectionTitle}>Where are you eating tonight?</h2>
            </div>

            <div className={styles.atlasGrid}>
              {NEIGHBORHOOD_ATLAS.map((hood) => (
                <button
                  key={hood.name}
                  type="button"
                  className={styles.atlasCard}
                  onClick={() =>
                    onQuickFilter?.({ type: "search", value: hood.query })
                  }
                >
                  <div className={styles.atlasHead}>
                    <h3 className={styles.atlasName}>{hood.name}</h3>
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </div>
                  <p className={styles.atlasVibe}>{hood.vibe}</p>
                  <span className={styles.atlasCost}>{hood.avgCost}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onQuickFilter={onQuickFilter} />
    </div>
  );
}

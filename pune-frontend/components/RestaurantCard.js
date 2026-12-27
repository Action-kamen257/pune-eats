"use client";

import { MapPin, Star } from "@phosphor-icons/react";
import GlyphRevealText from "./ui/glyph-reveal-text";
import styles from "./components.module.css";

export default function RestaurantCard({ restaurant, onClick }) {
  const { name, locality, rating, votes, cuisines, costForTwo } = restaurant;

  const isHighRating = rating >= 4.3;
  const ratingLabel = rating ? rating.toFixed(1) : "N/A";
  const localityLabel = locality || "Pune";
  const cuisinesLabel = cuisines || "Multi-cuisine";
  const costLabel = costForTwo ? `₹${costForTwo.toLocaleString()} for two` : "N/A";
  const votesLabel = votes ? `${votes.toLocaleString()} votes` : "Unrated";

  return (
    <button type="button" className={styles.card} onClick={onClick}>
      <div>
        <div className={styles.cardTop}>
          <h3 className={styles.cardTitle}>
            <GlyphRevealText text={name} baseDelay={40} stepDelay={45} />
          </h3>
          <span
            className={`${styles.ratingBadge} ${
              isHighRating ? styles.ratingBadgeHigh : ""
            }`}
          >
            <Star size={12} weight="fill" aria-hidden="true" />
            <GlyphRevealText text={ratingLabel} baseDelay={120} stepDelay={40} />
          </span>
        </div>

        <div className={styles.locality}>
          <MapPin size={14} weight="regular" aria-hidden="true" />
          <GlyphRevealText text={localityLabel} baseDelay={160} stepDelay={40} />
        </div>

        <p className={styles.cuisines}>
          <GlyphRevealText text={cuisinesLabel} baseDelay={220} stepDelay={35} />
        </p>
      </div>

      <div className={styles.costRow}>
        <span className={styles.costValue}>
          <GlyphRevealText text={costLabel} baseDelay={320} stepDelay={40} />
        </span>
        <span className={styles.votes}>
          <GlyphRevealText text={votesLabel} baseDelay={380} stepDelay={40} />
        </span>
      </div>
    </button>
  );
}

import { MapPin, Star } from "@phosphor-icons/react";
import styles from "./components.module.css";

export default function RestaurantCard({ restaurant, onClick }) {
  const { name, locality, rating, votes, cuisines, costForTwo } = restaurant;

  const isHighRating = rating >= 4.3;

  return (
    <button type="button" className={styles.card} onClick={onClick}>
      <div>
        <div className={styles.cardTop}>
          <h3 className={styles.cardTitle}>{name}</h3>
          <span
            className={`${styles.ratingBadge} ${
              isHighRating ? styles.ratingBadgeHigh : ""
            }`}
          >
            <Star size={12} weight="fill" aria-hidden="true" />
            {rating ? rating.toFixed(1) : "N/A"}
          </span>
        </div>

        <div className={styles.locality}>
          <MapPin size={14} weight="regular" aria-hidden="true" />
          <span>{locality || "Pune"}</span>
        </div>

        <p className={styles.cuisines}>{cuisines || "Multi-cuisine"}</p>
      </div>

      <div className={styles.costRow}>
        <span className={styles.costValue}>
          {costForTwo ? `₹${costForTwo.toLocaleString()}` : "N/A"}{" "}
          <span className={styles.costSuffix}>for two</span>
        </span>
        <span className={styles.votes}>
          {votes ? `${votes.toLocaleString()} votes` : "Unrated"}
        </span>
      </div>
    </button>
  );
}

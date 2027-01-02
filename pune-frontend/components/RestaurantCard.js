"use client";

import { useEffect, useMemo, useState } from "react";
import { CaretLeft, CaretRight, MapPin, Star } from "@phosphor-icons/react";
import LiquidHeart from "./LiquidHeart";
import { getRestaurantPhotos } from "../lib/foodPhotos";
import styles from "./components.module.css";

export default function RestaurantCard({
  restaurant,
  photos: photosProp,
  isFavorite = false,
  userRating,
  onToggleFavorite,
  onClick,
}) {
  const { name, locality, rating, votes, cuisines, costForTwo } = restaurant;
  const photos = useMemo(
    () => photosProp || getRestaurantPhotos(restaurant, 4),
    [photosProp, restaurant]
  );

  const [slideIndex, setSlideIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const isHighRating = rating >= 4.3;

  // Auto-advance slideshow smoothly while hovering the card (respects reduced motion)
  useEffect(() => {
    if (!hovered || photos.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % photos.length);
    }, 2200);

    return () => clearInterval(timer);
  }, [hovered, photos.length]);

  const handleCardKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick?.();
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev + 1) % photos.length);
  };

  const handleDotClick = (e, idx) => {
    e.stopPropagation();
    setSlideIndex(idx);
  };

  const handleHeartClick = (e) => {
    e.stopPropagation();
    onToggleFavorite?.(restaurant);
  };

  return (
    <article
      role="button"
      tabIndex={0}
      className={styles.card}
      onClick={onClick}
      onKeyDown={handleCardKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View details for ${name}`}
    >
      <div className={styles.cardMedia}>
        {photos.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`${name} dish ${idx + 1}`}
            loading="lazy"
            decoding="async"
            className={`${styles.slideImg} ${
              idx === slideIndex ? styles.slideImgActive : ""
            }`}
          />
        ))}

        <div className={styles.mediaScrim} aria-hidden="true" />

        <button
          type="button"
          className={`${styles.heartBtn} ${isFavorite ? styles.heartBtnActive : ""}`}
          onClick={handleHeartClick}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${name} from My Eatlist`
              : `Add ${name} to My Eatlist`
          }
          title={isFavorite ? "Remove from My Eatlist" : "Save to My Eatlist"}
        >
          <LiquidHeart size={18} filled={isFavorite} />
        </button>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.slideNav} ${styles.slideNavPrev}`}
              onClick={handlePrev}
              aria-label={`Previous photo of ${name}`}
            >
              <CaretLeft size={14} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.slideNav} ${styles.slideNavNext}`}
              onClick={handleNext}
              aria-label={`Next photo of ${name}`}
            >
              <CaretRight size={14} weight="bold" aria-hidden="true" />
            </button>

            <div className={styles.slideDots} role="tablist" aria-label="Photos">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`Photo ${idx + 1} of ${photos.length}`}
                  className={`${styles.slideDot} ${
                    idx === slideIndex ? styles.slideDotActive : ""
                  }`}
                  onClick={(e) => handleDotClick(e, idx)}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className={styles.cardBody}>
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
          {userRating !== undefined ? (
            <span className={styles.userRatingPill}>
              <Star size={11} weight="fill" aria-hidden="true" />
              Your rating: {Number(userRating).toFixed(1)}
            </span>
          ) : (
            <span className={styles.votes}>
              {votes ? `${votes.toLocaleString()} votes` : "Unrated"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

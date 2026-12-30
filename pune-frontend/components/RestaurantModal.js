"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  Heart,
  MapPin,
  Phone,
  Star,
  X,
} from "@phosphor-icons/react";
import { getRestaurantPhotos } from "../lib/foodPhotos";
import PeekRating from "./PeekRating";
import GlyphRevealText from "./ui/glyph-reveal-text";
import styles from "./components.module.css";

export default function RestaurantModal({
  restaurant,
  userRating,
  isFavorite = false,
  onToggleFavorite,
  onRate,
  onUndoRate,
  onClose,
}) {
  const photos = useMemo(
    () => (restaurant ? getRestaurantPhotos(restaurant, 4) : []),
    [restaurant]
  );
  const [slideIndex, setSlideIndex] = useState(0);
  const [mediaPaused, setMediaPaused] = useState(false);

  useEffect(() => {
    setSlideIndex(0);
  }, [restaurant?.id, restaurant?.name]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!restaurant || mediaPaused || photos.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % photos.length);
    }, 3400);

    return () => clearInterval(timer);
  }, [restaurant, mediaPaused, photos.length]);

  if (!restaurant) return null;

  const { name, locality, rating, votes, cuisines, costForTwo, phone, webLink } =
    restaurant;

  const originalRating = Number(rating) || 0;
  const activeRating = userRating ?? originalRating;
  const hasUserRated = userRating !== undefined;

  const ratingSummary = `${rating ? rating.toFixed(1) : "N/A"} (${
    votes ? votes.toLocaleString() : 0
  } votes)`;
  const costSummary = costForTwo
    ? `₹${costForTwo.toLocaleString()} for two`
    : "N/A";

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <div
      className={styles.modalOverlay}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-modal-title"
    >
      <div className={styles.modalContent}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={16} weight="bold" />
        </button>

        {photos.length > 0 && (
          <div
            className={styles.modalMedia}
            onMouseEnter={() => setMediaPaused(true)}
            onMouseLeave={() => setMediaPaused(false)}
          >
            {photos.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt={`${name} dish ${idx + 1}`}
                decoding="async"
                className={`${styles.slideImg} ${
                  idx === slideIndex ? styles.slideImgActive : ""
                }`}
              />
            ))}

            <div className={styles.mediaScrim} aria-hidden="true" />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.modalSlideNav} ${styles.slideNavPrev}`}
                  onClick={handlePrev}
                  aria-label={`Previous photo of ${name}`}
                >
                  <CaretLeft size={16} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={`${styles.modalSlideNav} ${styles.slideNavNext}`}
                  onClick={handleNext}
                  aria-label={`Next photo of ${name}`}
                >
                  <CaretRight size={16} weight="bold" aria-hidden="true" />
                </button>

                <span className={styles.modalSlideCount} aria-hidden="true">
                  {slideIndex + 1} / {photos.length}
                </span>

                <div
                  className={styles.slideDots}
                  role="tablist"
                  aria-label="Restaurant photos"
                >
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
                      onClick={() => setSlideIndex(idx)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className={styles.modalBody}>
          <div className={styles.modalHeader}>
            <div className={styles.modalTitleRow}>
              <h2 id="restaurant-modal-title" className={styles.modalTitle}>
                <GlyphRevealText text={name} baseDelay={30} stepDelay={45} />
              </h2>
              <button
                type="button"
                className={`${styles.modalHeartBtn} ${
                  isFavorite ? styles.modalHeartBtnActive : ""
                }`}
                onClick={() => onToggleFavorite?.(restaurant)}
                aria-pressed={isFavorite}
                aria-label={
                  isFavorite
                    ? `Remove ${name} from My Eatlist`
                    : `Add ${name} to My Eatlist`
                }
                title={
                  isFavorite ? "Saved in My Eatlist" : "Add to My Eatlist"
                }
              >
                <Heart
                  size={17}
                  weight={isFavorite ? "fill" : "bold"}
                  aria-hidden="true"
                />
                <span>{isFavorite ? "Saved" : "Eatlist"}</span>
              </button>
            </div>
            <div className={styles.modalLocality}>
              <MapPin size={14} weight="regular" aria-hidden="true" />
              <GlyphRevealText
                text={locality || "Pune"}
                baseDelay={120}
                stepDelay={40}
              />
            </div>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>
                <GlyphRevealText text="Rating" baseDelay={160} stepDelay={35} />
              </span>
              <span className={styles.detailValue}>
                <Star size={14} weight="fill" aria-hidden="true" />
                <GlyphRevealText
                  text={ratingSummary}
                  baseDelay={200}
                  stepDelay={40}
                />
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>
                <GlyphRevealText
                  text="Average cost"
                  baseDelay={220}
                  stepDelay={35}
                />
              </span>
              <span className={styles.detailValue}>
                <GlyphRevealText
                  text={costSummary}
                  baseDelay={260}
                  stepDelay={40}
                />
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>
                <GlyphRevealText
                  text="Cuisines"
                  baseDelay={280}
                  stepDelay={35}
                />
              </span>
              <span className={styles.detailValue}>
                <GlyphRevealText
                  text={cuisines || "Not listed"}
                  baseDelay={320}
                  stepDelay={35}
                />
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>
                <GlyphRevealText text="Phone" baseDelay={340} stepDelay={35} />
              </span>
              <span className={styles.detailValue}>
                {phone ? (
                  <>
                    <Phone size={14} weight="regular" aria-hidden="true" />
                    <GlyphRevealText
                      text={phone}
                      baseDelay={380}
                      stepDelay={35}
                    />
                  </>
                ) : (
                  <GlyphRevealText
                    text="Not listed"
                    baseDelay={380}
                    stepDelay={35}
                  />
                )}
              </span>
            </div>
          </div>

          <div className={styles.modalRatingSection}>
            <div className={styles.modalRatingHeader}>
              <span className={styles.detailLabel}>
                <GlyphRevealText
                  key={
                    hasUserRated
                      ? `rated-${activeRating}`
                      : `orig-${originalRating}`
                  }
                  text={
                    hasUserRated
                      ? `Your rating: ${activeRating.toFixed(1)} / 5.0`
                      : `Original rating: ${originalRating.toFixed(1)} / 5.0`
                  }
                  baseDelay={hasUserRated ? 0 : 420}
                  stepDelay={35}
                />
              </span>
              {hasUserRated && (
                <button
                  type="button"
                  className={styles.undoBtn}
                  onClick={() => onUndoRate?.()}
                  aria-label={`Undo your rating for ${name}`}
                  title="Undo your rating"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.undoIcon}
                    aria-hidden="true"
                  >
                    <path d="M9 14 4 9l5-5" />
                    <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
                  </svg>
                </button>
              )}
            </div>
            <PeekRating
              value={activeRating}
              count={5}
              step={0.1}
              shape="star"
              labels={["Poor", "Fair", "Good", "Great", "Superb"]}
              activeColor="#ffb627"
              idleColor="#52525b"
              tipColor="#202023"
              tipTextColor="#f5f5f5"
              size={40}
              lift={8}
              magnify={1.15}
              riseDuration={320}
              popScale={1.5}
              showTip
              allowClear={false}
              readOnly={false}
              ariaLabel={`Rate ${name}`}
              onChange={(val) => onRate?.(val)}
            />
          </div>

          <div className={styles.actionRow}>
            {webLink && (
              <a
                href={webLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                View on Zomato
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

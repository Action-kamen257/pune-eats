"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  ForkKnife,
  MapPin,
  Phone,
  Star,
  X,
} from "@phosphor-icons/react";
import { getRestaurantPhotos } from "../lib/foodPhotos";
import { getMustOrderDish, getRestaurantMenu } from "../lib/restaurantMenus";
import PeekRating from "./PeekRating";
import LiquidHeart from "./LiquidHeart";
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
  const menuSections = useMemo(
    () => (restaurant ? getRestaurantMenu(restaurant) : []),
    [restaurant]
  );
  const mustOrder = useMemo(
    () => (restaurant ? getMustOrderDish(restaurant) : null),
    [restaurant]
  );

  const [slideIndex, setSlideIndex] = useState(0);
  const [mediaPaused, setMediaPaused] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setSlideIndex(0);
    setActiveTab("overview");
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

  const totalDishes = menuSections.reduce((acc, s) => acc + s.items.length, 0);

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
                {name}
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
                <LiquidHeart size={18} filled={isFavorite} />
                <span>{isFavorite ? "Saved" : "Eatlist"}</span>
              </button>
            </div>
            <div className={styles.modalLocality}>
              <MapPin size={14} weight="regular" aria-hidden="true" />
              <span>{locality || "Pune"}</span>
            </div>

            <div className={styles.modalTabs} role="tablist" aria-label="Restaurant sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "overview"}
                className={`${styles.modalTab} ${
                  activeTab === "overview" ? styles.modalTabActive : ""
                }`}
                onClick={() => setActiveTab("overview")}
              >
                Overview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "menu"}
                className={`${styles.modalTab} ${
                  activeTab === "menu" ? styles.modalTabActive : ""
                }`}
                onClick={() => setActiveTab("menu")}
              >
                <ForkKnife size={14} weight="bold" aria-hidden="true" />
                <span>Menu</span>
                <span className={styles.tabCount}>{totalDishes}</span>
              </button>
            </div>
          </div>

          {activeTab === "overview" ? (
            <>
              {mustOrder && (
                <button
                  type="button"
                  className={styles.mustOrderBar}
                  onClick={() => setActiveTab("menu")}
                >
                  <div className={styles.mustOrderCopy}>
                    <span className={styles.mustOrderKicker}>Must-Order Dish</span>
                    <strong className={styles.mustOrderName}>
                      {mustOrder.name} · ₹{mustOrder.price}
                    </strong>
                  </div>
                  <span className={styles.mustOrderAction}>Full menu →</span>
                </button>
              )}

              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Rating</span>
                  <span className={styles.detailValue}>
                    <Star size={14} weight="fill" aria-hidden="true" />
                    <span>{ratingSummary}</span>
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Average cost</span>
                  <span className={styles.detailValue}>{costSummary}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Cuisines</span>
                  <span className={styles.detailValue}>
                    {cuisines || "Not listed"}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Phone</span>
                  <span className={styles.detailValue}>
                    {phone ? (
                      <>
                        <Phone size={14} weight="regular" aria-hidden="true" />
                        <span>{phone}</span>
                      </>
                    ) : (
                      "Not listed"
                    )}
                  </span>
                </div>
              </div>

              <div className={styles.modalRatingSection}>
                <div className={styles.modalRatingHeader}>
                  <span className={styles.detailLabel}>
                    {hasUserRated
                      ? `Your rating: ${activeRating.toFixed(1)} / 5.0`
                      : `Original rating: ${originalRating.toFixed(1)} / 5.0`}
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
                  activeColor="#c9a45c"
                  idleColor="#6f7a72"
                  tipColor="#161e19"
                  tipTextColor="#edebe4"
                  size={38}
                  lift={8}
                  magnify={1.15}
                  riseDuration={320}
                  popScale={1.4}
                  showTip
                  allowClear={false}
                  readOnly={false}
                  ariaLabel={`Rate ${name}`}
                  onChange={(val) => onRate?.(val)}
                />
              </div>
            </>
          ) : (
            <div className={styles.menuPanel}>
              {menuSections.map((group) => (
                <section key={group.section} className={styles.menuSection}>
                  <h3 className={styles.menuSectionTitle}>{group.section}</h3>
                  <ul className={styles.menuList}>
                    {group.items.map((dish) => (
                      <li key={dish.name} className={styles.menuItem}>
                        <div className={styles.menuItemMain}>
                          <div className={styles.menuItemHead}>
                            <span
                              className={`${styles.dietDot} ${
                                dish.veg ? styles.dietVeg : styles.dietNonVeg
                              }`}
                              title={dish.veg ? "Vegetarian" : "Non-vegetarian"}
                              aria-label={
                                dish.veg ? "Vegetarian" : "Non-vegetarian"
                              }
                            />
                            <span className={styles.dishName}>{dish.name}</span>
                            {dish.signature && (
                              <span className={styles.sigTag}>Signature</span>
                            )}
                          </div>
                          <p className={styles.dishDesc}>{dish.desc}</p>
                        </div>
                        <span className={styles.dishPrice}>₹{dish.price}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <p className={styles.menuNote}>
                Indicative Pune dining menu · prices reflect average meal cost
                for two.
              </p>
            </div>
          )}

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

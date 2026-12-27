"use client";

import { useEffect } from "react";
import { ArrowUpRight, MapPin, Phone, Star, X } from "@phosphor-icons/react";
import styles from "./components.module.css";

export default function RestaurantModal({ restaurant, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!restaurant) return null;

  const { name, locality, rating, votes, cuisines, costForTwo, phone, webLink } =
    restaurant;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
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

        <div className={styles.modalHeader}>
          <h2 id="restaurant-modal-title" className={styles.modalTitle}>
            {name}
          </h2>
          <div className={styles.locality}>
            <MapPin size={14} weight="regular" aria-hidden="true" />
            <span>{locality || "Pune"}</span>
          </div>
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Rating</span>
            <span className={styles.detailValue}>
              <Star size={14} weight="fill" aria-hidden="true" />
              {rating ? rating.toFixed(1) : "N/A"} (
              {votes ? votes.toLocaleString() : 0} votes)
            </span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Average cost</span>
            <span className={styles.detailValue}>
              {costForTwo ? `₹${costForTwo.toLocaleString()} for two` : "N/A"}
            </span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Cuisines</span>
            <span className={styles.detailValue}>{cuisines || "Not listed"}</span>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailLabel}>Phone</span>
            <span className={styles.detailValue}>
              {phone ? (
                <>
                  <Phone size={14} weight="regular" aria-hidden="true" />
                  {phone}
                </>
              ) : (
                "Not listed"
              )}
            </span>
          </div>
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
  );
}

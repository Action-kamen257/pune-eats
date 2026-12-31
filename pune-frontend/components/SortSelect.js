"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CaretDown, Check } from "@phosphor-icons/react";
import styles from "./SortSelect.module.css";

const ESTIMATED_MENU_HEIGHT = 236;
const MENU_GAP = 8;

export default function SortSelect({
  id,
  options,
  value,
  onChange,
  ariaLabel = "Sort restaurants",
}) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, options.findIndex((opt) => opt.value === value))
  );
  const [menuStyle, setMenuStyle] = useState({
    top: 0,
    left: 0,
    width: 236,
    originX: "50%",
    originY: "0px",
    placement: "bottom",
  });

  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const closeTimerRef = useRef(null);
  const listboxId = useId();

  useEffect(() => {
    setMounted(true);
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const selectedOption =
    options.find((opt) => opt.value === value) || options[0];

  const computePosition = useCallback((clickX = null, clickY = null) => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward =
      spaceBelow < ESTIMATED_MENU_HEIGHT + MENU_GAP &&
      rect.top > ESTIMATED_MENU_HEIGHT + MENU_GAP;

    const top = openUpward
      ? Math.max(12, rect.top - MENU_GAP)
      : Math.min(window.innerHeight - 12, rect.bottom + MENU_GAP);

    const hasPointer =
      typeof clickX === "number" &&
      typeof clickY === "number" &&
      (clickX !== 0 || clickY !== 0);

    const rawOriginX = hasPointer ? clickX - rect.left : rect.width / 2;
    const clampedOriginX = Math.max(12, Math.min(rect.width - 12, rawOriginX));

    // Anchor the vertical origin right at the clicked spot inside the trigger
    const originY = hasPointer
      ? openUpward
        ? `calc(100% + ${Math.round(clickY - top)}px)`
        : `${Math.round(clickY - top)}px`
      : openUpward
        ? `calc(100% + ${MENU_GAP}px)`
        : `${-MENU_GAP}px`;

    setMenuStyle({
      top,
      left: rect.left,
      width: rect.width,
      originX: `${Math.round(clampedOriginX)}px`,
      originY,
      placement: openUpward ? "top" : "bottom",
    });
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    if (!open || closing) return;
    setClosing(true);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
      if (restoreFocus) triggerRef.current?.focus();
    }, 150);
  }, [open, closing]);

  const openMenu = useCallback(
    (clickX = null, clickY = null) => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      setClosing(false);
      const currentIdx = options.findIndex((opt) => opt.value === value);
      setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
      computePosition(clickX, clickY);
      setOpen(true);
    },
    [computePosition, options, value]
  );

  const handleTriggerClick = (e) => {
    if (open && !closing) {
      closeMenu(false);
      return;
    }
    const isPointer = e.detail > 0;
    openMenu(isPointer ? e.clientX : null, isPointer ? e.clientY : null);
  };

  const handleSelect = useCallback(
    (optValue) => {
      if (optValue !== value) {
        onChange(optValue);
      }
      closeMenu(true);
    },
    [value, onChange, closeMenu]
  );

  // Close on outside click, Escape, and keep aligned on scroll/resize
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      ) {
        return;
      }
      closeMenu(false);
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      } else if (e.key === "Tab") {
        closeMenu(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % options.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      } else if (e.key === "Home") {
        e.preventDefault();
        setActiveIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setActiveIndex(options.length - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const chosen = options[activeIndex];
        if (chosen) handleSelect(chosen.value);
      }
    };

    const handleReposition = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        closeMenu(false);
        return;
      }
      const spaceBelow = window.innerHeight - rect.bottom;
      const openUpward =
        spaceBelow < ESTIMATED_MENU_HEIGHT + MENU_GAP &&
        rect.top > ESTIMATED_MENU_HEIGHT + MENU_GAP;
      const top = openUpward
        ? Math.max(12, rect.top - MENU_GAP)
        : Math.min(window.innerHeight - 12, rect.bottom + MENU_GAP);

      setMenuStyle((prev) => ({
        ...prev,
        top,
        left: rect.left,
        width: rect.width,
        placement: openUpward ? "top" : "bottom",
      }));
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleReposition, { passive: true });
    window.addEventListener("scroll", handleReposition, {
      passive: true,
      capture: true,
    });

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [open, activeIndex, options, closeMenu, handleSelect]);

  const handleTriggerKeyDown = (e) => {
    if (open) return;
    if (
      e.key === "ArrowDown" ||
      e.key === "ArrowUp" ||
      e.key === "Enter" ||
      e.key === " "
    ) {
      e.preventDefault();
      openMenu(null, null);
    }
  };

  return (
    <div className={styles.wrap}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={`${styles.trigger} ${
          open && !closing ? styles.triggerOpen : ""
        }`}
        aria-haspopup="listbox"
        aria-expanded={open && !closing}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className={styles.triggerText}>{selectedOption?.label}</span>
        <CaretDown
          size={14}
          weight="bold"
          className={`${styles.caret} ${
            open && !closing ? styles.caretOpen : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            className={`${styles.menu} ${
              menuStyle.placement === "top" ? styles.menuTop : ""
            } ${closing ? styles.menuClosing : styles.menuOpening}`}
            style={{
              top: `${menuStyle.top}px`,
              left: `${menuStyle.left}px`,
              width: `${menuStyle.width}px`,
              "--origin-x": menuStyle.originX,
              "--origin-y": menuStyle.originY,
            }}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isFocused = idx === activeIndex;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`${styles.option} ${
                    isSelected ? styles.optionSelected : ""
                  } ${isFocused ? styles.optionFocused : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(opt.value)}
                >
                  <span className={styles.optionLabel}>{opt.label}</span>
                  {isSelected && (
                    <span className={styles.optionCheck} aria-hidden="true">
                      <Check size={14} weight="bold" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}

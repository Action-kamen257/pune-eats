"use client";

import { useRef, useState } from "react";
import styles from "./RatingSegmentedControl.module.css";

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

export default function RatingSegmentedControl({
  options,
  value,
  onChange,
  ariaLabel = "Minimum rating",
}) {
  const count = options.length;
  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );

  const trackRef = useRef(null);
  const dragState = useRef({
    active: false,
    pointerId: null,
    rect: null,
    slotWidth: 0,
    maxOffset: 0,
    startX: 0,
    moved: false,
    lastIndex: selectedIndex,
  });

  const [dragging, setDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(null);

  const displayIndex =
    dragging && previewIndex !== null ? previewIndex : selectedIndex;

  const computeDrag = (clientX) => {
    const { rect, slotWidth, maxOffset } = dragState.current;
    if (!rect || slotWidth <= 0) return { offset: 0, index: selectedIndex };
    const pad = 4;
    const relX = clientX - rect.left - pad;
    const centeredOffset = clamp(relX - slotWidth / 2, 0, maxOffset);
    const index = clamp(Math.floor(relX / slotWidth), 0, count - 1);
    return { offset: centeredOffset, index };
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 || dragState.current.active) return;
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const pad = 4;
    const innerWidth = Math.max(1, rect.width - pad * 2);
    const slotWidth = innerWidth / count;
    const maxOffset = Math.max(0, innerWidth - slotWidth);

    dragState.current = {
      active: true,
      pointerId: e.pointerId,
      rect,
      slotWidth,
      maxOffset,
      startX: e.clientX,
      moved: false,
      lastIndex: selectedIndex,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}

    const { offset, index } = computeDrag(e.clientX);
    dragState.current.lastIndex = index;
    setDragOffsetPx(offset);
    setPreviewIndex(index);
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    const st = dragState.current;
    if (!st.active || e.pointerId !== st.pointerId) return;

    if (Math.abs(e.clientX - st.startX) > 3) {
      st.moved = true;
    }

    const { offset, index } = computeDrag(e.clientX);
    st.lastIndex = index;
    setDragOffsetPx(offset);
    setPreviewIndex(index);
  };

  const finishDrag = (e, commit) => {
    const st = dragState.current;
    if (!st.active || e.pointerId !== st.pointerId) return;

    const finalIndex = st.lastIndex;
    st.active = false;
    st.pointerId = null;

    setDragging(false);
    setPreviewIndex(null);

    if (commit && options[finalIndex] && options[finalIndex].value !== value) {
      onChange(options[finalIndex].value);
    }
  };

  const handleKeyDown = (e) => {
    let nextIdx = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (selectedIndex + 1) % count;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (selectedIndex - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      if (options[nextIdx] && options[nextIdx].value !== value) {
        onChange(options[nextIdx].value);
      }
      const buttons = trackRef.current?.querySelectorAll('[role="radio"]');
      buttons?.[nextIdx]?.focus();
    }
  };

  const thumbTransform = dragging
    ? `translateX(${dragOffsetPx}px) scale(1.03)`
    : `translateX(${selectedIndex * 100}%)`;

  return (
    <div
      ref={trackRef}
      className={`${styles.track} ${dragging ? styles.trackDragging : ""}`}
      role="radiogroup"
      aria-label={ariaLabel}
      style={{ "--segment-count": count }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e, true)}
      onPointerCancel={(e) => finishDrag(e, false)}
      onLostPointerCapture={(e) => finishDrag(e, false)}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`${styles.thumb} ${dragging ? styles.thumbDragging : ""}`}
        style={{ transform: thumbTransform }}
        aria-hidden="true"
      />

      {options.map((opt, idx) => {
        const isSelected = idx === selectedIndex;
        const isLit = idx === displayIndex;
        return (
          <button
            key={opt.value || "any"}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            className={`${styles.option} ${isLit ? styles.optionActive : ""}`}
            onClick={(e) => {
              // Keyboard activation (detail === 0); pointer commits in pointerup
              if (e.detail === 0 && opt.value !== value) {
                onChange(opt.value);
              }
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

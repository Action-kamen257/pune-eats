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
    lastX: 0,
    lastTime: 0,
    smoothVel: 0,
    moved: false,
    lastIndex: selectedIndex,
  });

  const [dragging, setDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [stretch, setStretch] = useState({ sx: 1, sy: 1, origin: "50% 50%" });
  const [snapKey, setSnapKey] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(null);

  const displayIndex =
    dragging && previewIndex !== null ? previewIndex : selectedIndex;

  const triggerSnapStretch = () => {
    setSnapKey((k) => k + 1);
  };

  const computeDrag = (clientX) => {
    const { rect, slotWidth, maxOffset } = dragState.current;
    if (!rect || slotWidth <= 0) {
      return { offset: 0, index: selectedIndex, over: 0 };
    }
    const pad = 4;
    const relX = clientX - rect.left - pad;
    const rawOffset = relX - slotWidth / 2;
    let over = 0;
    let offset = rawOffset;

    if (rawOffset < 0) {
      over = rawOffset;
      offset = -Math.min(5, Math.pow(Math.abs(rawOffset), 0.65));
    } else if (rawOffset > maxOffset) {
      over = rawOffset - maxOffset;
      offset = maxOffset + Math.min(5, Math.pow(over, 0.65));
    }

    const index = clamp(Math.floor(relX / slotWidth), 0, count - 1);
    return { offset, index, over };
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
    const now = performance.now();

    dragState.current = {
      active: true,
      pointerId: e.pointerId,
      rect,
      slotWidth,
      maxOffset,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: now,
      smoothVel: 0,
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
    setStretch({ sx: 1.07, sy: 0.94, origin: "50% 50%" });
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    const st = dragState.current;
    if (!st.active || e.pointerId !== st.pointerId) return;

    const now = performance.now();
    const dt = Math.max(8, now - st.lastTime);
    const dx = e.clientX - st.lastX;
    const instVel = dx / dt; // px per ms
    st.smoothVel = st.smoothVel * 0.55 + instVel * 0.45;
    st.lastX = e.clientX;
    st.lastTime = now;

    if (Math.abs(e.clientX - st.startX) > 3) {
      st.moved = true;
    }

    const { offset, index, over } = computeDrag(e.clientX);
    st.lastIndex = index;
    setDragOffsetPx(offset);
    setPreviewIndex(index);

    const speedStretch = Math.min(0.24, Math.abs(st.smoothVel) * 0.22);
    const edgeStretch = Math.min(0.18, Math.abs(over) * 0.008);
    const total = Math.min(0.28, Math.max(speedStretch, edgeStretch));
    const sx = 1.03 + total;
    const sy = 1 - total * 0.38;
    const origin =
      over < 0
        ? "0% 50%"
        : over > 0
          ? "100% 50%"
          : st.smoothVel > 0.05
            ? "15% 50%"
            : st.smoothVel < -0.05
              ? "85% 50%"
              : "50% 50%";

    setStretch({ sx, sy, origin });
  };

  const finishDrag = (e, commit) => {
    const st = dragState.current;
    if (!st.active || e.pointerId !== st.pointerId) return;

    const finalIndex = st.lastIndex;
    st.active = false;
    st.pointerId = null;

    setDragging(false);
    setPreviewIndex(null);
    setStretch({ sx: 1, sy: 1, origin: "50% 50%" });
    triggerSnapStretch();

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
        triggerSnapStretch();
        onChange(options[nextIdx].value);
      }
      const buttons = trackRef.current?.querySelectorAll('[role="radio"]');
      buttons?.[nextIdx]?.focus();
    }
  };

  const thumbTransform = dragging
    ? `translateX(${dragOffsetPx}px)`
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
      >
        <div
          key={dragging ? "drag" : `snap-${snapKey}`}
          className={`${styles.thumbBody} ${
            dragging
              ? styles.thumbBodyDragging
              : snapKey > 0
                ? styles.thumbBodySnap
                : ""
          }`}
          style={
            dragging
              ? {
                  transform: `scale(${stretch.sx.toFixed(3)}, ${stretch.sy.toFixed(3)})`,
                  transformOrigin: stretch.origin,
                }
              : undefined
          }
        />
      </div>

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
              if (e.detail === 0 && opt.value !== value) {
                triggerSnapStretch();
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

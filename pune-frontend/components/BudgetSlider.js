"use client";

import { useRef, useState } from "react";
import styles from "./BudgetSlider.module.css";

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

export default function BudgetSlider({
  id = "cost-slider",
  min = 200,
  max = 3000,
  step = 100,
  value,
  onChange,
}) {
  const numVal = Number(value);
  const pct = clamp(((numVal - min) / (max - min)) * 100, 0, 100);

  const trackRef = useRef(null);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastTime: 0,
    smoothVel: 0,
  });

  const [dragging, setDragging] = useState(false);
  const [stretch, setStretch] = useState({ sx: 1, sy: 1, overX: 0 });
  const [snapKey, setSnapKey] = useState(0);

  const handlePointerDown = (e) => {
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastTime: performance.now(),
      smoothVel: 0,
    };
    setDragging(true);
    setStretch({ sx: 1.14, sy: 0.9, overX: 0 });
  };

  const handlePointerMove = (e) => {
    const st = dragRef.current;
    if (!st.active) return;

    const now = performance.now();
    const dt = Math.max(8, now - st.lastTime);
    const dx = e.clientX - st.lastX;
    st.smoothVel = st.smoothVel * 0.55 + (dx / dt) * 0.45;
    st.lastX = e.clientX;
    st.lastTime = now;

    const rect = trackRef.current?.getBoundingClientRect();
    let over = 0;
    if (rect) {
      if (e.clientX < rect.left) over = e.clientX - rect.left;
      else if (e.clientX > rect.right) over = e.clientX - rect.right;
    }

    const speedStretch = Math.min(0.36, Math.abs(st.smoothVel) * 0.34);
    const edgeStretch = Math.min(0.24, Math.abs(over) * 0.01);
    const total = Math.min(0.4, Math.max(speedStretch, edgeStretch));
    const overX =
      over === 0
        ? 0
        : Math.sign(over) * Math.min(5, Math.pow(Math.abs(over), 0.6));

    setStretch({
      sx: 1.1 + total,
      sy: Math.max(0.76, 0.96 - total * 0.42),
      overX,
    });
  };

  const handlePointerEnd = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    setStretch({ sx: 1, sy: 1, overX: 0 });
    setSnapKey((k) => k + 1);
  };

  return (
    <div
      ref={trackRef}
      className={`${styles.wrap} ${dragging ? styles.wrapDragging : ""}`}
      style={{ "--slider-pct": `${pct}%` }}
    >
      <div className={styles.rail} aria-hidden="true">
        <div
          className={styles.fill}
          style={{
            width: `${pct}%`,
            transform:
              dragging && stretch.overX !== 0
                ? `scaleX(${1 + Math.abs(stretch.overX) * 0.012})`
                : undefined,
          }}
        />
      </div>

      <div
        className={styles.thumbAnchor}
        style={{
          left: `calc(${pct}% + ${stretch.overX.toFixed(1)}px)`,
        }}
        aria-hidden="true"
      >
        <div
          key={dragging ? "drag" : `snap-${snapKey}`}
          className={`${styles.thumb} ${
            dragging
              ? styles.thumbDragging
              : snapKey > 0
                ? styles.thumbSnap
                : ""
          }`}
          style={
            dragging
              ? {
                  transform: `scale(${stretch.sx.toFixed(3)}, ${stretch.sy.toFixed(3)})`,
                }
              : undefined
          }
        />
      </div>

      <input
        id={id}
        type="range"
        className={styles.nativeInput}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onBlur={handlePointerEnd}
      />
    </div>
  );
}

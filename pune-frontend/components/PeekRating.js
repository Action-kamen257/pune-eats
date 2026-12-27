'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { FavouriteIcon, FlashIcon, StarIcon } from '@hugeicons/core-free-icons';

import './PeekRating.css';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const SHAPES = { star: StarIcon, heart: FavouriteIcon, bolt: FlashIcon };

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const getStepDecimals = step => {
  if (step >= 1) return 0;
  const s = String(step).toLowerCase();
  const [mantissa, expPart] = s.split('e');
  const fracLen = mantissa.split('.')[1]?.length || 0;
  const exp = expPart ? parseInt(expPart, 10) : 0;
  return clamp(Math.max(0, fracLen - exp), 0, 20);
};
const roundToStep = (val, step, decimals) =>
  Number((Math.round(val / step) * step).toFixed(decimals));
const formatStepValue = (val, decimals) =>
  decimals > 0 ? val.toFixed(decimals) : String(val);
const reducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function PeekRating({
  value: valueProp,
  defaultValue = 0,
  onChange,
  onPreview,
  count = 5,
  step = 1,
  shape = 'star',
  icon,
  labels = [],
  activeColor = '#ffb627',
  idleColor = '#52525b',
  tipColor = '#202023',
  tipTextColor = '#f5f5f5',
  size = 28,
  lift = 6,
  magnify = 1.15,
  riseDuration = 320,
  popScale = 1.3,
  showTip = true,
  allowClear = true,
  readOnly = false,
  disabled = false,
  ariaLabel = 'Rating',
  className = ''
}) {
  const [inner, setInner] = useState(defaultValue);
  const safeStep = step > 0 && step <= 1 ? step : 1;
  const stepDecimals = getStepDecimals(safeStep);
  const isFractional = safeStep < 1;
  const value = clamp(Number(valueProp ?? inner) || 0, 0, count);
  const interactive = !readOnly && !disabled;

  const rootRef = useRef(null);
  const rowRef = useRef(null);
  const tipEl = useRef(null);
  const starEls = useRef([]);
  const liftEls = useRef([]);
  const glyphEls = useRef([]);
  const fillEls = useRef([]);
  const st = useRef({
    hover: null,
    pressing: false,
    pointerId: null,
    settled: false,
    rect: null,
    rtl: false
  });

  const paint = () => {
    const row = rowRef.current;
    if (row) {
      st.current.rtl = getComputedStyle(row).direction === 'rtl';
    }
    const { hover, settled, rtl } = st.current;
    const previewing = hover !== null && !settled;
    const shown = previewing ? hover : value;
    const hoverIndex = previewing ? clamp(Math.ceil(hover) - 1, 0, count - 1) : -1;
    const still = reducedMotion();

    for (let i = 0; i < count; i++) {
      const liftEl = liftEls.current[i];
      const glyphEl = glyphEls.current[i];
      const fillEl = fillEls.current[i];
      if (!liftEl || !glyphEl || !fillEl) continue;

      const lifted = previewing && !still && i <= hoverIndex;
      liftEl.style.transform = lifted
        ? `translateY(${-lift * Math.max(0.25, 1 - (hoverIndex - i) * 0.22)}px) scale(${i === hoverIndex ? magnify : 1})`
        : 'translateY(0px) scale(1)';

      const fillFraction = clamp(shown - i, 0, 1);
      const rightInset = ((1 - fillFraction) * 100).toFixed(2);
      fillEl.style.clipPath = rtl
        ? `inset(0 0 0 ${rightInset}%)`
        : `inset(0 ${rightInset}% 0 0)`;
      glyphEl.dataset.lit = fillFraction > 0 ? 'true' : 'false';
    }

    const tip = tipEl.current;
    if (!tip) return;
    if (previewing && showTip) {
      const width = row ? row.clientWidth : size * count;
      const ratio = clamp(hover / count, 0.05, 0.95);
      const visualX = (rtl ? 1 - ratio : ratio) * width;
      const wasHidden = tip.dataset.show !== 'true';
      if (wasHidden) tip.style.transition = 'none';
      const labelText = labels[hoverIndex];
      const formattedVal = formatStepValue(hover, stepDecimals);
      tip.textContent = labelText
        ? isFractional
          ? `${formattedVal} · ${labelText}`
          : labelText
        : formattedVal;
      tip.style.transform = `translate(calc(${visualX.toFixed(1)}px - 50%), 0)`;
      if (wasHidden) {
        void tip.offsetWidth;
        tip.style.transition = '';
      }
      tip.dataset.show = 'true';
    } else {
      tip.dataset.show = 'false';
    }
  };
  useIsomorphicLayoutEffect(paint);

  const setHover = nextHover => {
    if (nextHover === st.current.hover) return;
    st.current.hover = nextHover;
    if (nextHover !== null) st.current.settled = false;
    paint();
    onPreview?.(nextHover);
  };
  const setHoverRef = useRef(setHover);
  setHoverRef.current = setHover;

  const measure = () => {
    const row = rowRef.current;
    if (!row) return;
    st.current.rect = row.getBoundingClientRect();
    st.current.rtl = getComputedStyle(row).direction === 'rtl';
  };

  const valueAt = (x, y) => {
    const { rect, pressing, rtl } = st.current;
    if (!rect || !rect.width) return null;
    if (pressing && (y < rect.top - size || y > rect.bottom + size)) return null;
    let ratio = clamp((x - rect.left) / rect.width, 0, 1);
    if (rtl) ratio = 1 - ratio;
    if (!isFractional) {
      return clamp(Math.floor(ratio * count) + 1, 1, count);
    }
    const raw = ratio * count;
    const snapped = roundToStep(raw, safeStep, stepDecimals);
    return clamp(snapped, safeStep, count);
  };

  const commit = (next, pop = true) => {
    const clamped = clamp(next, 0, count);
    if (valueProp === undefined) setInner(clamped);
    onChange?.(clamped);
    st.current.settled = true;
    paint();
    const targetIdx = clamp(Math.ceil(clamped) - 1, 0, count - 1);
    const glyph = glyphEls.current[targetIdx];
    if (
      pop &&
      clamped > 0 &&
      popScale > 1 &&
      glyph &&
      typeof glyph.animate === 'function' &&
      !reducedMotion()
    ) {
      glyph.getAnimations().forEach(animation => animation.cancel());
      glyph.animate(
        [
          { transform: 'scale(1)', easing: EASE_OUT },
          { transform: `scale(${popScale})`, offset: 0.35, easing: EASE_OUT },
          { transform: 'scale(1)' }
        ],
        { duration: 300 }
      );
    }
  };

  const handlePointerEnter = e => {
    if (!interactive || e.pointerType !== 'mouse') return;
    rootRef.current?.removeAttribute('data-instant');
    measure();
  };

  const handlePointerDown = e => {
    if (!interactive || e.button !== 0 || st.current.pointerId !== null) return;
    rootRef.current?.removeAttribute('data-instant');
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    st.current.pointerId = e.pointerId;
    st.current.pressing = true;
    measure();
    setHover(valueAt(e.clientX, e.clientY));
  };

  const handlePointerMove = e => {
    if (!interactive) return;
    const { pressing, pointerId } = st.current;
    if (e.pointerType !== 'mouse' && !pressing) return;
    if (pressing && e.pointerId !== pointerId) return;
    if (!pressing && !st.current.rect) measure();
    setHover(valueAt(e.clientX, e.clientY));
  };

  const endPress = e => {
    const { pressing, pointerId, hover } = st.current;
    if (!pressing || e.pointerId !== pointerId) return;
    st.current.pressing = false;
    st.current.pointerId = null;
    if (e.type === 'pointerup' && hover !== null) {
      commit(allowClear && hover === value ? 0 : hover);
    }
    if (e.type !== 'pointerup' || e.pointerType !== 'mouse') setHover(null);
  };

  const handlePointerLeave = () => {
    if (!st.current.pressing) setHover(null);
  };

  const handleKeyDown = e => {
    if (!interactive) return;
    const min = allowClear ? 0 : safeStep;
    let next;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowLeft': {
        const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
        const delta = (e.key === 'ArrowRight') !== rtl ? safeStep : -safeStep;
        next = clamp(roundToStep(value + delta, safeStep, stepDecimals), min, count);
        break;
      }
      case 'ArrowUp':
        next = clamp(roundToStep(value + safeStep, safeStep, stepDecimals), min, count);
        break;
      case 'ArrowDown':
        next = clamp(roundToStep(value - safeStep, safeStep, stepDecimals), min, count);
        break;
      case 'Home':
        next = isFractional ? min : 1;
        break;
      case 'End':
        next = count;
        break;
      case 'Backspace':
      case 'Delete':
        if (!allowClear) return;
        next = 0;
        break;
      case ' ':
      case 'Enter': {
        const index = starEls.current.indexOf(e.target);
        if (index === -1) return;
        const candidate = index + 1;
        next = allowClear && candidate === value ? 0 : candidate;
        break;
      }
      default:
        return;
    }
    e.preventDefault();
    rootRef.current?.setAttribute('data-instant', 'true');
    st.current.hover = null;
    commit(next, false);
    if (!isFractional) {
      starEls.current[Math.max(next, 1) - 1]?.focus();
    }
  };

  useEffect(() => {
    const reset = () => {
      st.current.pressing = false;
      st.current.pointerId = null;
      setHoverRef.current(null);
    };
    const onVisibility = () => {
      if (document.hidden) reset();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', reset);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', reset);
    };
  }, []);

  const shapeIcon = SHAPES[shape] || SHAPES.star;
  const tipHeight = clamp(Math.round(size * 0.72), 25, 34);
  const tipRoom = interactive && showTip ? tipHeight + Math.max(0, magnify - 1) * size + 5 : 0;
  const renderGlyph = () =>
    icon ?? (
      <HugeiconsIcon
        icon={shapeIcon}
        size={size}
        fill="currentColor"
        strokeWidth={1.5}
      />
    );

  return (
    <div
      ref={rootRef}
      role={readOnly ? 'img' : isFractional ? 'slider' : 'radiogroup'}
      tabIndex={interactive && isFractional ? 0 : undefined}
      aria-label={readOnly ? `${formatStepValue(value, stepDecimals)} of ${count}` : ariaLabel}
      aria-valuemin={!readOnly && isFractional ? (allowClear || value === 0 ? 0 : safeStep) : undefined}
      aria-valuemax={!readOnly && isFractional ? count : undefined}
      aria-valuenow={!readOnly && isFractional ? value : undefined}
      aria-valuetext={
        !readOnly && isFractional
          ? value === 0
            ? 'Unrated'
            : `${formatStepValue(value, stepDecimals)} out of ${count}`
          : undefined
      }
      aria-disabled={disabled || undefined}
      className={`peek-rating${className ? ` ${className}` : ''}`}
      style={{
        '--pr-active': activeColor,
        '--pr-idle': idleColor,
        '--pr-tip': tipColor,
        '--pr-tip-height': tipHeight + 'px',
        '--pr-tip-text': tipTextColor,
        '--pr-size': `${size}px`,
        '--pr-gap': `${Math.round(size * 0.22)}px`,
        '--pr-room': `${lift + tipRoom}px`,
        '--pr-rise': `${riseDuration}ms`
      }}
      onKeyDown={readOnly ? undefined : handleKeyDown}
    >
      <div
        ref={rowRef}
        className="peek-rating__row"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPress}
        onPointerCancel={endPress}
        onLostPointerCapture={endPress}
        onPointerLeave={handlePointerLeave}
      >
        {interactive && showTip ? (
          <span ref={tipEl} className="peek-rating__tip" aria-hidden="true" />
        ) : null}
        {Array.from({ length: count }, (_, i) => {
          const checked = Math.round(value) === i + 1;
          const label = labels[i] ? `${i + 1} of ${count}, ${labels[i]}` : `${i + 1} of ${count}`;
          const StarTag = readOnly || isFractional ? 'span' : 'button';
          return (
            <StarTag
              key={i}
              ref={el => {
                starEls.current[i] = el;
              }}
              type={StarTag === 'button' ? 'button' : undefined}
              className="peek-rating__star"
              role={StarTag === 'button' ? 'radio' : undefined}
              aria-checked={StarTag === 'button' ? checked : undefined}
              onClick={
                StarTag === 'button'
                  ? e => {
                      if (interactive && e.detail === 0) commit(allowClear && checked ? 0 : i + 1, false);
                    }
                  : undefined
              }
              aria-label={StarTag === 'button' ? label : undefined}
              aria-hidden={StarTag === 'span' ? true : undefined}
              tabIndex={
                StarTag === 'button'
                  ? !interactive
                    ? -1
                    : (value === 0 ? i === 0 : checked)
                      ? 0
                      : -1
                  : undefined
              }
            >
              <span
                ref={el => {
                  liftEls.current[i] = el;
                }}
                className="peek-rating__lift"
              >
                <span
                  ref={el => {
                    glyphEls.current[i] = el;
                  }}
                  className="peek-rating__glyph"
                >
                  <span className="peek-rating__base">{renderGlyph()}</span>
                  <span
                    ref={el => {
                      fillEls.current[i] = el;
                    }}
                    className="peek-rating__fill"
                  >
                    {renderGlyph()}
                  </span>
                </span>
              </span>
            </StarTag>
          );
        })}
      </div>
    </div>
  );
}

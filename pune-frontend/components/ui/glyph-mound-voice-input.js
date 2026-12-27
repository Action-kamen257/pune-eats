"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";

export const T = {
  firstWord: 1.4,
  perWord: 0.3,
  flight: 0.62,
  resolve: 0.5,
  thinkAfter: 0.3,
  think: 2.3,
  hold: 3.1,
  clearStagger: 0.02,
  clearDur: 0.4,
  emptyGap: 0.45,
  restBeforeTap: 1.0,
};

export function clearSpan(words) {
  return (words - 1) * T.clearStagger + T.clearDur;
}

export function makeTimeline(words, tap, preClear, loop) {
  const spawns = Array.from({ length: words }, (_, i) => tap + T.firstWord + i * T.perWord);
  const last = spawns[spawns.length - 1] ?? tap + T.firstWord;
  const think = last + T.thinkAfter;
  const done = think + T.think;
  const clear = loop ? done + T.hold : Infinity;
  const placeholder = clear + clearSpan(words) + T.emptyGap;
  return {
    preClear,
    tap,
    spawns,
    fall: think - 0.9,
    think,
    done,
    clear,
    placeholder,
    next: placeholder + T.restBeforeTap,
  };
}

export function phaseAt(tl, t) {
  if (t < tl.tap) return tl.preClear ? "clearing" : "idle";
  if (t < tl.think) return "listening";
  if (t < tl.done) return "thinking";
  if (t < tl.clear) return "done";
  if (t < tl.placeholder) return "clearing";
  return "idle";
}

export function stopEarly(tl, t, loop) {
  if (t < tl.tap || t >= tl.think) return tl;
  const spawns = tl.spawns.map((s, i) => {
    if (s <= t) return s;
    const k = tl.spawns.slice(0, i).filter((x) => x > t).length;
    return t + 0.05 + k * 0.07;
  });
  const last = spawns[spawns.length - 1];
  const think = Math.max(t + 0.05, last + 0.15);
  const done = think + T.think;
  const clear = loop ? done + T.hold : Infinity;
  const placeholder = clear + clearSpan(spawns.length) + T.emptyGap;
  return {
    ...tl,
    spawns,
    fall: Math.min(tl.fall, t),
    think,
    done,
    clear,
    placeholder,
    next: placeholder + T.restBeforeTap,
  };
}

const hn = (a, b, c) => {
  const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

const TIER_FAINT = ".,:;~-=+'";
const TIER_LOW = "()/|1?ijltfrxvnuczj";
const TIER_MID = "JUYXCLQ0Zmwqpdbkhao";
const TIER_HIGH = "*#%&8$BMW@";

function pickChar(v) {
  const tier =
    v < 0.12 ? TIER_FAINT : v < 0.38 ? TIER_LOW : v < 0.62 ? TIER_MID : TIER_HIGH;
  return tier[(Math.random() * tier.length) | 0];
}

export default function GlyphMoundVoiceInput({
  variant = "glyph",
  phrase = "Find top rated restaurants in Baner under 1500 for two.",
  placeholder = "Tap the key and speak",
  listeningLabel = "Listening...",
  autoPlay = true,
  height = 200,
  className = "",
  onTranscript,
}) {
  const words = useMemo(
    () => phrase.trim().split(/[ \t\r\n]+/).filter(Boolean),
    [phrase]
  );

  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const wordRefs = useRef([]);
  const idlePhRef = useRef(null);
  const listenPhRef = useRef(null);
  const buttonRef = useRef(null);

  const [phase, setPhase] = useState("idle");
  const [seconds, setSeconds] = useState(0);

  const eng = useRef({
    clock: 0,
    tl: null,
    t0: 0,
    spawned: 0,
    particles: [],
    chars: [],
    color: "244,244,244",
    dark: true,
    phase: "idle",
    seconds: -1,
    reported: false,
    reduced: false,
  });

  const propsRef = useRef({ autoPlay, onTranscript, words, variant });
  propsRef.current = { autoPlay, onTranscript, words, variant };

  const begin = useCallback((preClear, tap) => {
    const e = eng.current;
    e.t0 = e.clock;
    e.tl = makeTimeline(
      propsRef.current.words.length,
      tap,
      preClear,
      propsRef.current.autoPlay
    );
    e.spawned = 0;
    e.particles = [];
    e.reported = false;
  }, []);

  useEffect(() => {
    if (autoPlay) begin(false, 0.55);
    else eng.current.tl = null;
  }, [autoPlay, words, begin]);

  const onPress = () => {
    const e = eng.current;
    const t = e.clock - e.t0;
    const p = e.tl ? phaseAt(e.tl, t) : "idle";
    if (p === "listening" && e.tl) {
      e.tl = stopEarly(e.tl, t, propsRef.current.autoPlay);
      return;
    }
    if (p === "thinking") return;
    const hasText = p === "done" || p === "clearing";
    begin(hasText, hasText ? clearSpan(propsRef.current.words.length) + 0.25 : 0.12);
  };

  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const e = eng.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    e.reduced = mq.matches;
    const onMq = () => {
      e.reduced = mq.matches;
    };
    mq.addEventListener?.("change", onMq);

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const r = card.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(card);

    let visible = true;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(card);

    let raf = 0;
    let last = performance.now();

    const moundCentre = (t) =>
      w * (0.52 + 0.035 * Math.sin(t * 0.9) + 0.02 * Math.sin(t * 2.3 + 1));

    const shape = (x, t, still) => {
      const c = still ? w * 0.52 : moundCentre(t);
      const dx = Math.abs(x - c) / (w * 0.33);
      const tri = dx < 1 ? (1 - dx) ** 1.15 : 0;
      const gau = Math.exp(-(((x - c) / (w * 0.15)) ** 2));
      const so = still ? w * 0.08 : w * 0.1 * Math.sin(t * 1.3 + 1);
      const sec = 0.3 * Math.exp(-(((x - c - so) / (w * 0.06)) ** 2));
      const so2 = still ? -w * 0.12 : -w * 0.14 * Math.sin(t * 0.7 + 2);
      const third = still
        ? 0
        : 0.22 * Math.max(0, Math.sin(t * 1.9)) * Math.exp(-(((x - c - so2) / (w * 0.05)) ** 2));
      const loud = still
        ? 1
        : 0.7 +
          0.22 * (0.5 + 0.5 * Math.sin(t * 8.3)) * (0.5 + 0.5 * Math.sin(t * 2.9 + 1)) +
          0.08 * Math.sin(t * 11.3 + x * 0.035);
      return ((0.6 * tri + 0.4 * gau + sec + third) / 1.05) * loud;
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      e.clock += dt;

      const { autoPlay: loop, words: ws, variant: v, onTranscript: report } = propsRef.current;
      let tl = e.tl;
      let t = e.clock - e.t0;
      if (tl && loop && t >= tl.next) {
        begin(false, 0);
        tl = e.tl;
        t = 0;
      }

      const ph = tl ? phaseAt(tl, t) : "idle";
      if (ph !== e.phase) {
        e.phase = ph;
        setPhase(ph);
        if (ph === "done" && !e.reported) {
          e.reported = true;
          report?.(ws.join(" "));
        }
      }
      const secs = tl && ph === "listening" ? Math.floor(Math.max(0, t - tl.tap)) : 0;
      if (secs !== e.seconds) {
        e.seconds = secs;
        setSeconds(secs);
      }

      const reduced = e.reduced;
      const idleOp = !tl
        ? 1
        : t < tl.tap
          ? tl.preClear
            ? 0
            : 1 - smooth((t - (tl.tap - 0.12)) / 0.12)
          : smooth((t - tl.placeholder) / 0.4);
      const firstSpawn = tl ? tl.spawns[0] ?? tl.think : 0;
      const listenOp =
        tl && t >= tl.tap && t < tl.think + 0.3
          ? smooth((t - tl.tap - 0.12) / 0.15) * (1 - smooth((t - firstSpawn - 0.05) / 0.3))
          : 0;
      if (idlePhRef.current) idlePhRef.current.style.opacity = String(idleOp);
      if (listenPhRef.current) listenPhRef.current.style.opacity = String(listenOp);

      for (let i = 0; i < ws.length; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        let op = 0;
        let blur = 0;
        let lift = 0;
        if (tl) {
          if (t < tl.tap) {
            if (tl.preClear) {
              const c = clamp01((t - i * T.clearStagger) / T.clearDur);
              op = 1 - c;
              blur = 6 * c;
            }
          } else if (t >= tl.clear) {
            const c = clamp01((t - tl.clear - i * T.clearStagger) / T.clearDur);
            op = 1 - smooth(c);
            blur = 6 * c;
            lift = -3 * smooth(c);
          } else {
            const land = tl.spawns[i] + (reduced ? 0 : T.flight);
            const p = clamp01((t - land + 0.1) / T.resolve);
            op = reduced ? smooth(p * 2) : p <= 0 ? 0 : 0.3 + 0.7 * smooth(p);
            blur = reduced ? 0 : 7 * (1 - smooth(p));
          }
        }
        el.style.opacity = op.toFixed(3);
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
        el.style.transform = lift < -0.05 ? `translateY(${lift.toFixed(2)}px)` : "";
      }

      if (buttonRef.current && tl && !reduced) {
        const k = Math.exp(-(((t - tl.tap) / 0.07) ** 2));
        buttonRef.current.style.transform = k > 0.01 ? `scale(${(1 - 0.08 * k).toFixed(3)})` : "";
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (!tl || w === 0) return;

      let env = 0;
      if (t >= tl.tap && t < tl.done) {
        env = smooth((t - tl.tap - 0.05) / 1.0) * (1 - 0.76 * smooth((t - tl.fall) / 1.1));
      } else if (t >= tl.done) {
        env = 0.24 * (1 - smooth((t - tl.done) / 0.6));
      }

      const col = e.color;
      const still = reduced;
      const base = h - 6;

      if (env > 0.005) {
        const cw = 5.0;
        const rh = 7.6;
        const cols = Math.floor((w - 8) / cw);
        const x0 = (w - cols * cw) / 2;
        const rows = 12;
        if (e.chars.length !== cols * rows) e.chars = new Array(cols * rows).fill("");
        ctx.font = "500 7.8px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const c = still ? w * 0.52 : moundCentre(t);
        for (let ci = 0; ci < cols; ci++) {
          const x = x0 + (ci + 0.5) * cw;
          const hp = env * 62 * shape(x, t, still);
          const floor = env * Math.exp(-(((x - c) / (w * 0.33)) ** 8));
          for (let r = 0; r < rows; r++) {
            const yc = r * rh + rh / 2;
            const d = hp - yc;
            let lv = d > 0 ? clamp01(d / (30 * Math.max(0.45, env)) + 0.3) : -1;
            if (r === 0 && floor > 0.2) lv = Math.max(lv, 0.18 + 0.3 * floor);
            let alpha;
            if (lv < 0) {
              if (d < -14 || still || Math.abs(x - c) > w * 0.34) continue;
              const idx = ci * rows + r;
              const seed = Math.sin(idx * 12.9898 + Math.floor(t * 9) * 78.233) * 43758.5453;
              if (seed - Math.floor(seed) > 0.1 * env) continue;
              lv = 0.05;
              alpha = 0.32 * env;
            } else {
              const n = still ? 0.7 : hn(ci, r, Math.floor(t * 12));
              if (r > 0 && n < 0.1 * (1 - lv)) continue;
              lv = clamp01(lv * (0.75 + 0.4 * n));
              alpha = (0.22 + 0.78 * lv) * Math.min(1, env * 3);
            }
            const idx = ci * rows + r;
            if (!e.chars[idx] || (!still && Math.random() < 0.32)) e.chars[idx] = pickChar(lv);
            ctx.fillStyle = `rgba(${col},${alpha.toFixed(3)})`;
            ctx.fillText(e.chars[idx], x, base - yc + 2);
          }
        }
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener?.("change", onMq);
    };
  }, [begin]);

  const live = phase === "listening" || phase === "thinking";
  const statusRef = useRef("0:00");
  if (phase === "thinking") statusRef.current = "thinking";
  else if (phase === "listening") {
    statusRef.current = `0:${String(Math.min(59, seconds)).padStart(2, "0")}`;
  }
  const status = statusRef.current;

  return (
    <div
      className={className}
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        height,
        minHeight: 160,
        background: "#0b0b0b",
        color: "#f4f4f4",
        borderRadius: 16,
      }}
    >
      <div
        ref={cardRef}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 440,
          height: 136,
          overflow: "hidden",
          borderRadius: 22,
          background: "#18181b",
          fontFamily: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 18,
            top: 15,
            right: 92,
            fontSize: 14,
            lineHeight: "19.5px",
            maxHeight: 78,
            overflow: "hidden",
          }}
          aria-live="polite"
        >
          <span
            ref={idlePhRef}
            aria-hidden={phase !== "idle"}
            style={{ position: "absolute", left: 0, top: 0, color: "#8a8a8a", opacity: 1 }}
          >
            {placeholder}
          </span>
          <span
            ref={listenPhRef}
            aria-hidden
            style={{ position: "absolute", left: 0, top: 0, color: "#8a8a8a", opacity: 0 }}
          >
            {listeningLabel}
          </span>
          <p style={{ position: "relative", margin: 0, color: "#f4f4f4" }}>
            {words.map((wd, i) => (
              <Fragment key={i}>
                <span
                  ref={(el) => {
                    wordRefs.current[i] = el;
                  }}
                  style={{ display: "inline-block", opacity: 0 }}
                >
                  {wd}
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden
          style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
        />

        <div
          style={{
            position: "absolute",
            right: 19,
            top: 15,
            height: 19.5,
            display: "flex",
            alignItems: "center",
            gap: 5,
            fontSize: 11,
            color: "#8a8a8a",
            opacity: live ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: "#f4f4f4",
            }}
          />
          <span>{status}</span>
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={onPress}
          aria-label={phase === "listening" ? "Stop dictation" : "Start dictation"}
          style={{
            position: "absolute",
            right: 14,
            bottom: 21,
            width: 41,
            height: 41,
            borderRadius: "50%",
            border: "none",
            background: "#27272a",
            color: "#f4f4f4",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
          }}
        >
          {phase === "listening" ? "■" : "●"}
        </button>
      </div>
    </div>
  );
}

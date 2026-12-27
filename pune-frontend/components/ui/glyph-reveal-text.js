"use client";

import { Fragment } from "react";
import styles from "../components.module.css";

export default function GlyphRevealText({
  text,
  baseDelay = 0,
  stepDelay = 45,
  className = "",
}) {
  const safeText = String(text ?? "");
  const words = safeText.trim().split(/\s+/).filter(Boolean);

  return (
    <span className={`${styles.glyphText}${className ? ` ${className}` : ""}`}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className={styles.glyphWord}
            style={{ animationDelay: `${baseDelay + index * stepDelay}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

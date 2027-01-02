"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowCounterClockwise, House } from "@phosphor-icons/react";
import styles from "./status.module.css";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Pune Eats runtime error:", error);
  }, [error]);

  return (
    <main className={styles.screen} role="alert">
      <div className={styles.card}>
        <span className={styles.kicker}>Service Interrupted</span>
        <h1 className={styles.title}>
          Something went wrong in the{" "}
          <em className={styles.titleItalic}>kitchen</em>.
        </h1>
        <p className={styles.desc}>
          We couldn&apos;t load this view right now. Try refreshing the page or
          head back to the Pune dining directory.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => reset?.()}
          >
            <ArrowCounterClockwise size={16} weight="bold" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <Link href="/" className={styles.secondaryBtn}>
            <House size={16} weight="bold" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

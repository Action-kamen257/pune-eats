import Link from "next/link";
import styles from "./status.module.css";

export default function NotFound() {
  return (
    <main className={styles.screen}>
      <div className={styles.card}>
        <span className={styles.kicker}>Pune Dining Guide</span>
        <div className={styles.codeDisplay} aria-hidden="true">
          404
        </div>
        <h1 className={styles.title}>
          Table <em className={styles.titleItalic}>not found</em>.
        </h1>
        <p className={styles.desc}>
          The page you&apos;re looking for isn&apos;t on tonight&apos;s menu.
          Explore 4,698 restaurants across Pune instead.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primaryBtn}>
            <span>Explore Pune Eats</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}

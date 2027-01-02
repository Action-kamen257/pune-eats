import styles from "./status.module.css";

export default function Loading() {
  return (
    <main className={styles.screen} aria-busy="true" aria-live="polite">
      <div className={styles.loaderWrap}>
        <div className={styles.loaderMark} aria-hidden="true">
          <span className={styles.loaderMonogram}>PE</span>
        </div>
        <span className={styles.kicker}>Pune Eats</span>
        <h1 className={styles.title}>
          Setting the <em className={styles.titleItalic}>table</em>...
        </h1>
        <div className={styles.loaderProgress} aria-hidden="true">
          <span className={styles.loaderBar} />
        </div>
      </div>
    </main>
  );
}

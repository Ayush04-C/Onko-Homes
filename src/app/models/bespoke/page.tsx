import Link from "next/link";
import styles from "../placeholder.module.css";

export default function BespokeModelsPage() {
  return (
    <main className={`${styles.page} ${styles.bespoke}`}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>The Studio · Later phase</p>
        <h1>Bespoke</h1>
        <p>
          The land-led studio journey follows after the Signature collection is
          proven.
        </p>
        <Link href="/models">Back to Models</Link>
      </div>
    </main>
  );
}

import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./CTA.module.css";

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.heading}>Ready to see the other side?</h2>
        <p className={styles.sub}>Free estimates. Most jobs cleared same day.</p>
        <div className={styles.row}>
          <Link to="/get-estimate" className={styles.primary}>
            Get My Free Estimate
          </Link>
          <a href={business.phoneHref} className={styles.secondary}>
            Or call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

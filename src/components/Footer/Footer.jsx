import business from "../../data/business";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.col}>
          <div className={styles.brand}>
            <img src={business.logo} alt={business.name} className={styles.logo} />
            <span>{business.name}</span>
          </div>
          <p className={styles.desc}>Serving {business.serviceArea}.</p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact</h4>
          <a href={business.phoneHref}>{business.phone}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
          <span>{business.address}</span>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Hours</h4>
          <span>{business.hours}</span>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Get Started</h4>
          <a href="/get-estimate" className={styles.cta}>
            Free Estimate
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

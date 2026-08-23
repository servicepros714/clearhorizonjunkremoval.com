import { Link } from "react-router-dom";
import business from "../../data/business";
import HorizonDivider from "../HorizonDivider/HorizonDivider";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.sky}>
        <div className={styles.sun} />
        <div className={styles.birds} aria-hidden="true">
          <span className={styles.bird} />
          <span className={styles.bird} />
        </div>

        <div className={`container ${styles.content}`}>
          <p className={`eyebrow ${styles.eyebrow}`}>San Clemente &amp; South Orange County</p>
          <h1 className={styles.headline}>
            See the other side
            <br />
            of clutter.
          </h1>
          <p className={styles.sub}>
            Same-day junk removal for homes, garages, and estates along the coast.
            One call, and it&rsquo;s gone by sundown.
          </p>

          <div className={styles.ctaRow}>
            <Link to="/get-estimate" className={styles.primaryCta}>
              Get My Free Estimate
            </Link>
            <a href={business.phoneHref} className={styles.secondaryCta}>
              <span className={styles.phoneIcon}>📞</span>
              {business.phone}
            </a>
          </div>

          <div className={styles.stats}>
            {business.trustStats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.waterline} aria-hidden="true">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
            <path
              d="M0,20 C200,45 400,0 600,22 C800,44 1000,8 1200,26 L1200,60 L0,60 Z"
              fill="var(--sand)"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

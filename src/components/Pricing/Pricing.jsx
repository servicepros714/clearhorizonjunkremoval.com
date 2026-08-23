import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow" style={{ color: "var(--ocean-teal)" }}>
          Simple Pricing
        </p>
        <h2 className={styles.heading}>What&rsquo;s always included</h2>
        <p className={styles.sub}>
          Every job is quoted up front by volume — no surprise fees once the truck shows up.
        </p>

        <ul className={styles.list}>
          {business.pricingIncludes.map((item) => (
            <li key={item} className={styles.item}>
              <span className={styles.check} aria-hidden="true">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>

        <Link to="/get-estimate" className={styles.cta}>
          Get My Free Estimate
        </Link>
      </div>
    </section>
  );
}

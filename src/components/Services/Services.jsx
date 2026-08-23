import business from "../../data/business";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <p className="eyebrow" style={{ color: "var(--ocean-teal)" }}>
          What We Haul
        </p>
        <h2 className={styles.heading}>Point at the pile. We&rsquo;ll clear the horizon.</h2>

        <div className={styles.grid}>
          {business.serviceTypes.map((s) => (
            <div key={s.id} className={styles.card}>
              <span className={styles.mark} aria-hidden="true">
                {s.label
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <h3 className={styles.cardTitle}>{s.label}</h3>
              <p className={styles.cardDesc}>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import business from "../../data/business";
import styles from "./BeforeAfter.module.css";

export default function BeforeAfter() {
  return (
    <section id="work" className={styles.section}>
      <div className="container">
        <p className="eyebrow" style={{ color: "var(--sun-gold)" }}>
          Recent Work
        </p>
        <h2 className={styles.heading}>The pile, then the horizon.</h2>

        <div className={styles.gallery}>
          {business.beforeAfter.map((item) => (
            <figure key={item.id} className={styles.card}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import business from "../../data/business";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow" style={{ color: "var(--sun-gold)" }}>
          About Us
        </p>
        <h2 className={styles.heading}>Local crew. Coastal standards.</h2>
        <p className={styles.body}>
          Clear Horizon Junk Removal is a locally owned crew serving {business.serviceArea}.
          We started this company because too many junk haulers in South Orange County
          leave properties half-cleared and quotes half-honest. We show up on time, quote
          by the truckload before we touch a thing, and leave every space swept clean —
          whether it&rsquo;s a single couch or a full estate.
        </p>
        <p className={styles.body}>
          Everything we haul is sorted for donation and recycling before it ever sees a
          landfill, because keeping this coastline clear matters to us as much as
          clearing your garage.
        </p>
      </div>
    </section>
  );
}

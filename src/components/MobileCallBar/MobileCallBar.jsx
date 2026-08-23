import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./MobileCallBar.module.css";

export default function MobileCallBar() {
  return (
    <div className={styles.bar}>
      <a href={business.phoneHref} className={styles.call}>
        <span className={styles.icon}>📞</span> Call Now
      </a>
      <Link to="/get-estimate" className={styles.estimate}>
        Free Estimate
      </Link>
    </div>
  );
}

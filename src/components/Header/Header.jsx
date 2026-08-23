import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Header.module.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/#services", label: "Services" },
    { href: "/#work", label: "Recent Work" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#about", label: "About" },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} onClick={() => setOpen(false)}>
          <img src={business.logo} alt={business.name} className={styles.logoImg} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{business.shortName}</span>
            <span className={styles.brandSub}>Junk Removal</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={business.phoneHref} className={styles.phone}>
            {business.phone}
          </a>
          <Link to="/get-estimate" className={styles.cta}>
            Free Estimate
          </Link>
          <button
            className={styles.burger}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <Link to="/get-estimate" onClick={() => setOpen(false)} className={styles.mobileCta}>
            Free Estimate
          </Link>
        </div>
      )}
    </header>
  );
}

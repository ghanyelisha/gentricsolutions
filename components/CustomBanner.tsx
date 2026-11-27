import Reveal from "./Reveal";
import styles from "./CustomBanner.module.css";

export default function CustomBanner() {
  return (
    <div className="container">
      <Reveal className={styles.banner} variant="scale">
        <div className={styles.copy}>
          <h3>Need a custom automation build?</h3>
          <p>Our solutions team designs agents around your exact systems, compliance rules and volume.</p>
        </div>
        <a href="#contact" className={`btn btn-light ${styles.btn}`}>
          Talk to our team
          <span className="arrow">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M3 1.5 6.5 5 3 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </a>
        <div className={styles.pixels} aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <i key={i} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}

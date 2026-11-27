import Reveal from "./Reveal";
import styles from "./Logos.module.css";

// Fictional customer wordmarks
const brands = [
  { name: "Northwind", mark: "◆" },
  { name: "halcyon", mark: "◐" },
  { name: "Kestrel", mark: "▲" },
  { name: "Lumen Labs", mark: "✳" },
  { name: "brightpath", mark: "●" },
  { name: "ORBITAL", mark: "◎" },
  { name: "Vantage", mark: "■" },
  { name: "meridian", mark: "◈" },
];

export default function Logos() {
  const row = [...brands, ...brands];
  return (
    <section className={styles.wrap} aria-label="Customers">
      <Reveal as="p" className={styles.caption} variant="fade">
        Trusted by 18,000+ operations, finance and support teams
      </Reveal>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {row.map((b, i) => (
            <span key={i} className={styles.brand} aria-hidden={i >= brands.length}>
              <i>{b.mark}</i>
              {b.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

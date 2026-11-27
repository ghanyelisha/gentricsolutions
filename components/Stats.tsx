import Reveal from "./Reveal";
import Counter from "./Counter";
import styles from "./Stats.module.css";

const stats = [
  { to: 18, suffix: "K", sup: "+", text: "Teams across 40 countries run their daily operations on Gentric." },
  { to: 4.2, decimals: 1, suffix: "M", sup: "/mo", text: "Workflow runs completed every month, each one logged and reversible." },
  { to: 31, suffix: "h", sup: "/wk", text: "Average hours a 10-person team gets back in the first quarter." },
];

export default function Stats() {
  return (
    <section className={styles.band} aria-label="Results">
      <div className={`container ${styles.grid}`}>
        {stats.map((s, i) => (
          <Reveal key={s.text} className={styles.stat} delay={i * 120}>
            <p className={styles.num}>
              <Counter to={s.to} decimals={s.decimals} suffix={s.suffix} />
              <sup>{s.sup}</sup>
            </p>
            <p className={styles.text}>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

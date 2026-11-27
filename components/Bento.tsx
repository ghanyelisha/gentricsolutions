import Reveal from "./Reveal";
import { Glyph } from "./Glyph";
import styles from "./Bento.module.css";

const dots = Array.from({ length: 13 * 15 }, (_, i) => {
  const x = i % 13;
  const y = Math.floor(i / 13);
  // distance from a point slightly above centre: makes a soft "head" shape
  const d = Math.hypot((x - 6) / 6, (y - 6) / 7.5);
  const on = d < 0.95 && !(y > 11 && Math.abs(x - 6) > 3);
  return { on, delay: ((x * 7 + y * 13) % 20) * 0.12, hot: on && (x + y) % 5 === 0 };
});

export default function Bento() {
  return (
    <section className={`container ${styles.wrap}`} aria-label="Platform highlights">
      <div className={styles.grid}>
        <Reveal className={`${styles.cell} ${styles.integrations}`} delay={0}>
          <div className={styles.chips}>
            {[
              { g: "mail", c: "#5b8cff" },
              { g: "sheet", c: "#22c55e" },
              { g: "chat", c: "#ff8a6b" },
              { g: "cal", c: "#a78bfa" },
            ].map((x) => (
              <span key={x.g} style={{ color: x.c }}>
                <Glyph name={x.g} />
              </span>
            ))}
          </div>
          <div>
            <h3>120+ integrations</h3>
            <p>Connect mail, docs, CRMs and databases in a few clicks. No code required.</p>
          </div>
        </Reveal>

        <Reveal className={`${styles.cell} ${styles.core}`} delay={80} variant="scale">
          <div className={styles.matrix} aria-hidden="true">
            {dots.map((d, i) => (
              <i
                key={i}
                className={d.on ? (d.hot ? styles.hot : styles.on) : ""}
                style={{ animationDelay: `${d.delay}s` }}
              />
            ))}
          </div>
          <div className={styles.coreLabel}>
            <span className={styles.pulse} />
            Agent core online
          </div>
        </Reveal>

        <Reveal className={`${styles.cell} ${styles.lime}`} delay={160}>
          <p className={styles.big}>
            85<sup>%</sup>
          </p>
          <p>of repetitive back-office steps handled without a human touch.</p>
        </Reveal>

        <Reveal className={`${styles.cell} ${styles.night}`} delay={240}>
          <div className={styles.folder} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p>
            <b>Projects</b>
            <small>36 workflows running</small>
          </p>
        </Reveal>

        <Reveal className={`${styles.cell} ${styles.volume}`} delay={120}>
          <p className={styles.big}>
            2.5B<sup>+</sup>
          </p>
          <p>Tasks completed by Gentric agents since launch, with a full audit trail for every one.</p>
        </Reveal>

        <Reveal className={`${styles.cell} ${styles.support}`} delay={200}>
          <h3>
            Automation-driven
            <br />
            support that scales
          </h3>
          <div className={styles.people} aria-hidden="true">
            {[
              { t: "SR", c: "#ffd9cc", top: "18%", left: "62%" },
              { t: "JO", c: "#d4f26a", top: "54%", left: "80%" },
              { t: "LP", c: "#c7d7ff", top: "64%", left: "52%" },
            ].map((p) => (
              <span key={p.t} style={{ background: p.c, top: p.top, left: p.left }}>
                {p.t}
              </span>
            ))}
            <svg viewBox="0 0 200 120" preserveAspectRatio="none">
              <path d="M128 30 C 150 60, 160 70, 165 75 M 128 30 C 120 60, 110 70, 108 82" />
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

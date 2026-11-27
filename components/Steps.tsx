import Reveal from "./Reveal";
import styles from "./Steps.module.css";

function SignupMock() {
  return (
    <div className={styles.mock}>
      <b className={styles.mockTitle}>Create your workspace</b>
      <span className={styles.sso}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Continue with work SSO
      </span>
      <span className={styles.or}>or</span>
      <span className={styles.inputRow}>
        <span>you@company.com</span>
        <em>Sign up</em>
      </span>
    </div>
  );
}

function BuildMock() {
  return (
    <div className={styles.mock}>
      <b className={styles.mockTitle}>Describe the workflow</b>
      <span className={styles.prompt}>
        “When a refund request arrives, check the order, refund under $50, and flag the rest to me.”
        <i className={styles.caret} />
      </span>
      <span className={styles.chips}>
        <i>Inbox</i>
        <i>Orders DB</i>
        <i>Payments</i>
      </span>
      <em className={styles.build}>Build agent</em>
    </div>
  );
}

function ScaleMock() {
  return (
    <div className={styles.mock}>
      <span className={styles.medal} aria-hidden="true">
        <svg viewBox="0 0 48 48" width="44" height="44">
          <circle cx="24" cy="24" r="20" fill="#d4f26a" />
          <circle cx="24" cy="24" r="14" fill="none" stroke="#0f110d" strokeWidth="1.5" strokeDasharray="2 3" />
          <path d="m24 15 2.6 5.4 5.9.8-4.3 4.1 1 5.9L24 28.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#0f110d" />
        </svg>
      </span>
      <b className={styles.mockTitle}>Fast mover</b>
      <small className={styles.sub}>Automated 12 workflows in month one</small>
      <span className={styles.progress}>
        <span>
          <small>Coverage</small>
          <small className="tnum">78%</small>
        </span>
        <i>
          <i />
        </i>
      </span>
    </div>
  );
}

const steps = [
  { n: "Step 1", title: "Sign up and connect", text: "Create a workspace in two minutes and link the apps your team uses every day.", mock: <SignupMock /> },
  { n: "Step 2", title: "Build and automate", text: "Describe the job in plain words or start from 60+ templates. Test it on real data first.", mock: <BuildMock /> },
  { n: "Step 3", title: "Track, tune and scale", text: "Watch results in real time, tighten the rules, and roll it out to more teams.", mock: <ScaleMock /> },
];

export default function Steps() {
  return (
    <section id="how" className={`section ${styles.section}`}>
      <div className="container">
        <div className="section-head center">
          <Reveal>
            <span className="eyebrow">How it works</span>
          </Reveal>
          <Reveal as="h2" delay={80}>
            Get started in three simple steps
          </Reveal>
          <Reveal as="p" delay={160}>
            From first login to your first automated workflow in an afternoon.
          </Reveal>
        </div>

        <ol className={styles.grid}>
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} className={styles.card} delay={i * 130}>
              <div className={styles.stage}>{s.mock}</div>
              <span className={styles.badge}>{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

import Reveal from "./Reveal";
import AppIcon from "./AppIcon";
import { LogoTile } from "./Logo";
import styles from "./Hero.module.css";

const orbitApps = [
  { ring: 1, angle: 20, icon: "gmail" },
  { ring: 1, angle: 140, icon: "slack" },
  { ring: 1, angle: 260, icon: "docs" },
  { ring: 2, angle: 50, icon: "calendar" },
  { ring: 2, angle: 115, icon: "sheets" },
  { ring: 2, angle: 200, icon: "drive" },
  { ring: 2, angle: 290, icon: "zoom" },
  { ring: 2, angle: 335, icon: "notion" },
  { ring: 3, angle: 10, icon: "cloud" },
  { ring: 3, angle: 80, icon: "asana" },
  { ring: 3, angle: 160, icon: "meet" },
  { ring: 3, angle: 215, icon: "figma" },
  { ring: 3, angle: 250, icon: "trello" },
  { ring: 3, angle: 300, icon: "github" },
];

const notifications = [
  { img: "/avatars/ama.jpg", initials: "AM", tone: "#d4f26a", ink: "#0f110d", who: "Ama Mensah", what: "approved", target: "Q4 vendor invoices", when: "2 min ago", tag: "Finance agent" },
  { img: "/avatars/daniel.jpg", initials: "DK", tone: "#c7d7ff", ink: "#0f110d", who: "Daniel Kim", what: "shipped", target: "Onboarding flow v3", when: "8 min ago", tag: "Product ops" },
  { img: "", initials: "AI", tone: "#0f110d", ink: "#d4f26a", who: "Gentric agent", what: "triaged", target: "48 support tickets", when: "just now", tag: "Support desk" },
];

function Arrow() {
  return (
    <span className="arrow">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M3 1.5 6.5 5 3 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Stars() {
  return (
    <span className={styles.stars} aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 12 12">
          <path d="M6 .8 7.6 4l3.5.5-2.6 2.4.7 3.5L6 8.7 2.8 10.4l.7-3.5L.9 4.5 4.4 4z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.orbit} aria-hidden="true">
        {[1, 2, 3].map((r) => (
          <div key={r} className={`${styles.ring} ${styles[`r${r}`]}`}>
            {orbitApps
              .filter((a) => a.ring === r)
              .map((a) => (
                <div key={a.icon} className={styles.node} style={{ ["--a" as string]: `${a.angle}deg` }}>
                  <span className={styles.app}>
                    <AppIcon name={a.icon} size={22} />
                  </span>
                </div>
              ))}
          </div>
        ))}
        <div className={styles.glow} />
      </div>

      <div className={`container ${styles.content}`}>
        <Reveal className={styles.ratings}>
          <span>
            <b>4.9</b>
            <Stars /> G2 rating
          </span>
          <i />
          <span>
            <b>4.8</b>
            <Stars /> Capterra
          </span>
        </Reveal>

        <Reveal as="h1" className={styles.title} delay={80}>
          Put your busywork on autopilot with intelligent <span>AI agents</span>
        </Reveal>

        <Reveal as="p" className={styles.lede} delay={160}>
          Gentric Solutions builds AI agents that plug into the tools your team already uses, take over the
          repetitive steps, and report back in plain language. Most teams go live in under a week.
        </Reveal>

        <Reveal className={styles.ctas} delay={240}>
          <a href="#pricing" className="btn btn-dark">
            Start free trial
            <Arrow />
          </a>
          <a href="#how" className="btn btn-light">
            See how it works
          </a>
        </Reveal>

        <Reveal className={styles.stack} variant="scale" delay={340}>
          {notifications.map((n, i) => (
            <div key={n.target} className={styles.note} style={{ ["--i" as string]: i }}>
              {n.img ? (
                <img className={styles.avatar} src={n.img} alt={n.who} width={36} height={36} loading="lazy" />
              ) : (
                <LogoTile size={36} variant="dark" />
              )}
              <div className={styles.noteBody}>
                <p>
                  <b>{n.who}</b> {n.what} <b>{n.target}</b>
                </p>
                <small>
                  {n.when} · {n.tag}
                </small>
              </div>
              <span className={styles.check}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="m2.5 6.2 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

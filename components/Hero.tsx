import Reveal from "./Reveal";
import { Glyph } from "./Glyph";
import styles from "./Hero.module.css";

const orbitApps = [
  { ring: 1, angle: 20, color: "#5b8cff", glyph: "mail", label: "Mail" },
  { ring: 1, angle: 160, color: "#ff8a6b", glyph: "chat", label: "Chat" },
  { ring: 1, angle: 270, color: "#0f110d", glyph: "doc", label: "Docs" },
  { ring: 2, angle: 60, color: "#22c55e", glyph: "sheet", label: "Sheets" },
  { ring: 2, angle: 125, color: "#a78bfa", glyph: "cal", label: "Calendar" },
  { ring: 2, angle: 215, color: "#f59e0b", glyph: "bolt", label: "Triggers" },
  { ring: 2, angle: 320, color: "#ec4899", glyph: "video", label: "Meetings" },
  { ring: 3, angle: 10, color: "#14b8a6", glyph: "db", label: "Database" },
  { ring: 3, angle: 100, color: "#0f110d", glyph: "code", label: "API" },
  { ring: 3, angle: 190, color: "#5b8cff", glyph: "cloud", label: "Storage" },
  { ring: 3, angle: 250, color: "#ff8a6b", glyph: "crm", label: "CRM" },
];

const notifications = [
  { initials: "AM", tone: "#d4f26a", ink: "#0f110d", who: "Ama Mensah", what: "approved", target: "Q4 vendor invoices", when: "2 min ago", tag: "Finance agent" },
  { initials: "DK", tone: "#c7d7ff", ink: "#0f110d", who: "Daniel Kim", what: "shipped", target: "Onboarding flow v3", when: "8 min ago", tag: "Product ops" },
  { initials: "AI", tone: "#0f110d", ink: "#d4f26a", who: "Gentric agent", what: "triaged", target: "48 support tickets", when: "just now", tag: "Support desk" },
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
                <div key={a.label} className={styles.node} style={{ ["--a" as string]: `${a.angle}deg` }}>
                  <span className={styles.app} style={{ color: a.color }}>
                    <Glyph name={a.glyph} />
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
              <span className={styles.avatar} style={{ background: n.tone, color: n.ink }}>
                {n.initials}
              </span>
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

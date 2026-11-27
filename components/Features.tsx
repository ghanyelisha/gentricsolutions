import Reveal from "./Reveal";
import AnalyticsChart from "./AnalyticsChart";
import { Glyph } from "./Glyph";
import AppIcon from "./AppIcon";
import styles from "./Features.module.css";

function WorkflowMock() {
  return (
    <div className={styles.flow}>
      <div className={styles.flowTop}>
        <span className={styles.node}>
          <AppIcon name="gmail" size={36} title="Gmail" />
          <small>New invoice email</small>
        </span>
        <span className={styles.link} />
        <span className={`${styles.node} ${styles.nodeAi}`}>
          <Glyph name="spark" />
          <small>Gentric agent</small>
        </span>
      </div>
      <div className={styles.flowList}>
        <div>
          <span className={styles.dotLime} />
          <p>
            <b>Extract totals & vendor</b>
            <small>Ran in 1.2s</small>
          </p>
          <em>Done</em>
        </div>
        <div>
          <span className={styles.dotBlue} />
          <p>
            <b>Match against PO #4471</b>
            <small>Waiting on approval</small>
          </p>
          <em className={styles.pending}>Review</em>
        </div>
      </div>
    </div>
  );
}

function TeamMock() {
  const pins = [
    { t: "AM", img: "/avatars/ama.jpg", c: "#d4f26a", x: "18%", y: "52%" },
    { t: "DK", img: "/avatars/daniel.jpg", c: "#c7d7ff", x: "40%", y: "22%" },
    { t: "SR", img: "/avatars/sara.jpg", c: "#ffd9cc", x: "62%", y: "48%" },
    { t: "JO", img: "/avatars/jo.jpg", c: "#e9d5ff", x: "82%", y: "20%" },
  ];
  return (
    <div className={styles.team}>
      {pins.map((p, i) => (
        <span key={p.t} className={styles.pin} style={{ left: p.x, top: p.y, ["--d" as string]: `${i * 0.4}s` }}>
          <img src={p.img} alt="" width={38} height={38} loading="lazy" style={{ background: p.c }} />
        </span>
      ))}
      <span className={styles.teamTag}>Ops squad · 4 online</span>
    </div>
  );
}

function ScheduleMock() {
  const rows = [
    { label: "Payroll sync", start: 0, span: 3, c: "#d4f26a" },
    { label: "Lead routing", start: 2, span: 3, c: "#c7d7ff" },
    { label: "Ticket triage", start: 1, span: 4, c: "#ffd9cc" },
  ];
  return (
    <div className={styles.sched}>
      <div className={styles.schedHead}>
        <b>Task schedule</b>
        <small>This week</small>
      </div>
      <div className={styles.days}>
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.label} className={styles.bar} style={{ gridColumn: `${r.start + 1} / span ${r.span}`, background: r.c }}>
          {r.label}
        </div>
      ))}
    </div>
  );
}

function InsightsMock() {
  const bars = [30, 42, 38, 55, 50, 68, 74, 88];
  return (
    <div className={styles.insights}>
      <div className={styles.schedHead}>
        <b>Recovery progress</b>
        <small>Hours reclaimed</small>
      </div>
      <div className={styles.bars}>
        {bars.map((h, i) => (
          <span key={i} style={{ ["--h" as string]: `${h}%`, ["--d" as string]: `${i * 70}ms` }} />
        ))}
      </div>
    </div>
  );
}

const cards = [
  { cls: "wide1", title: "Smart workflow automation", text: "Describe a process once. The agent runs it on every trigger and asks before anything risky.", mock: <WorkflowMock /> },
  { cls: "wide2", title: "Real-time analytics", text: "See hours saved, run volume and error rates as they happen, per team and per workflow.", mock: <AnalyticsChart /> },
  { cls: "", title: "Team collaboration", text: "Hand work between people and agents with comments, mentions and approvals in one thread.", mock: <TeamMock /> },
  { cls: "", title: "Task management", text: "Schedule recurring jobs, set owners and watch every run land on the board.", mock: <ScheduleMock /> },
  { cls: "", title: "AI-powered insights", text: "Weekly suggestions on which steps to automate next, ranked by the time they cost you.", mock: <InsightsMock /> },
];

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Features</span>
            <h2 style={{ marginTop: 14 }}>Features that boost your team’s output</h2>
          </Reveal>
          <Reveal as="p" delay={120}>
            Built for operations leaders who want reliable automation they can audit, with support from real
            people around the clock.
          </Reveal>
        </div>

        <div className={styles.grid}>
          {cards.map((c, i) => (
            <Reveal key={c.title} className={`${styles.card} ${c.cls ? styles[c.cls] : ""}`} delay={(i % 3) * 100}>
              <div className={styles.stage}>{c.mock}</div>
              <div className={styles.copy}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { Glyph } from "./Glyph";
import AppIcon from "./AppIcon";
import styles from "./Integrations.module.css";

const apps = [
  { g: "gmail", name: "Gmail", text: "Read, label and draft replies to inbound mail." },
  { g: "sheets", name: "Google Sheets", text: "Keep finance and ops sheets reconciled nightly." },
  { g: "slack", name: "Slack", text: "Post summaries and ask for approvals in-thread." },
  { g: "notion", name: "Notion", text: "Turn meeting notes into tasks with owners and dates." },
];

const points = [
  { g: "check", title: "Organised by default", text: "Every run is filed by workflow, owner and outcome." },
  { g: "bolt", title: "Ready-made connectors", text: "120+ apps work out of the box. Anything with an API works too." },
  { g: "doc", title: "Upload your playbooks", text: "Agents follow the SOPs and policy docs you already have." },
];

export default function Integrations() {
  const [on, setOn] = useState<Record<string, boolean>>({ Gmail: true, "Google Sheets": true, Slack: false, Notion: true });

  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal>
            <span className="eyebrow">Integrations</span>
            <h2>Plan projects and track work without switching tabs</h2>
          </Reveal>
          <Reveal as="p" className={styles.lede} delay={100}>
            Gentric sits between the tools you already pay for. Turn a connection on and the agent can start
            reading from it and acting on it within minutes.
          </Reveal>
          <ul className={styles.points}>
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={160 + i * 90}>
                <span>
                  <Glyph name={p.g} />
                </span>
                <div>
                  <b>{p.title}</b>
                  <p>{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className={styles.panel} variant="right" delay={120}>
          <div className={styles.panelHead}>
            <b>Connected apps</b>
            <small className="tnum">{Object.values(on).filter(Boolean).length} of {apps.length} active</small>
          </div>
          {apps.map((a) => (
            <div key={a.name} className={styles.row}>
              <span className={styles.icon}>
                <AppIcon name={a.g} size={22} />
              </span>
              <div className={styles.rowText}>
                <b>{a.name}</b>
                <small>{a.text}</small>
              </div>
              <button
                id={`toggle-${a.g}`}
                role="switch"
                aria-checked={on[a.name]}
                aria-label={`Connect ${a.name}`}
                className={styles.switch}
                onClick={() => setOn((s) => ({ ...s, [a.name]: !s[a.name] }))}
              >
                <i />
              </button>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import styles from "./Faq.module.css";

const faqs = [
  { q: "Do I need engineers to set up Gentric?", a: "No. Most workflows are built by describing them in plain language and connecting apps with a click. Engineers can use our API for anything custom." },
  { q: "Can an agent take an action I didn't approve?", a: "Only if you allow it. You set approval rules per workflow, for example auto-approve refunds under $50 and send anything larger to a person." },
  { q: "Where is my data stored?", a: "In encrypted storage in the region you choose. Enterprise plans can pin data to a specific region and bring their own keys." },
  { q: "What happens when a run fails?", a: "The agent stops, records what it tried, and notifies the workflow owner with a suggested fix. Nothing is retried without your rules saying so." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <span className="eyebrow">FAQ</span>
          <h2 className={styles.title}>Questions teams ask before they switch</h2>
          <p className={styles.sub}>
            Still unsure? <a href="#contact">Talk to a solutions engineer</a> and get a walkthrough on your own data.
          </p>
        </Reveal>
        <div className={styles.list}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} className={`${styles.item} ${isOpen ? styles.open : ""}`} delay={i * 80}>
                <button
                  id={`faq-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {f.q}
                  <span className={styles.plus} aria-hidden="true" />
                </button>
                <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-${i}`} className={styles.panel}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

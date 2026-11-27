"use client";

import { useRef } from "react";
import Reveal from "./Reveal";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);

  // Spotlight follows the pointer across the grid
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="cta" className="container">
      <Reveal variant="scale">
        <div ref={ref} className={styles.box} onPointerMove={onMove}>
          <div className={styles.inner}>
            <h2>Ready to automate your workflow?</h2>
            <p>Start free for 14 days. Connect your first app, build an agent, and see the hours come back this week.</p>
            <div className={styles.ctas}>
              <a href="#pricing" className="btn btn-dark">
                Start for free
                <span className="arrow">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M3 1.5 6.5 5 3 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </a>
              <a href="#contact" className="btn btn-light">
                Book a demo
              </a>
            </div>
            <small>No credit card required · Cancel any time</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import styles from "./Testimonials.module.css";

const quotes = [
  { img: "/avatars/amara.jpg", name: "Dr. Amara Lewis", role: "Clinic Operations Lead", c: "#d4f26a", text: "Before Gentric, our front desk spent hours a day on referrals and reminders. Now the agent handles intake and the team spends that time with patients." },
  { img: "/avatars/marcus.jpg", name: "Marcus Ortega", role: "Head of Finance, Brightpath", c: "#c7d7ff", text: "Month-end close went from six days to two. Every reconciliation the agent makes is logged, so audit prep is no longer a fire drill." },
  { img: "/avatars/priya.jpg", name: "Priya Nair", role: "Support Director, Kestrel", c: "#ffd9cc", text: "We tried three tools before this one. Gentric was the first that fitted how we already worked instead of making us rebuild everything." },
  { img: "/avatars/tom.jpg", name: "Tom Asante", role: "COO, Northwind Logistics", c: "#e9d5ff", text: "The approval rules are what sold us. Small refunds go straight through, anything larger lands in my queue with a summary." },
  { img: "/avatars/lena.jpg", name: "Lena Fischer", role: "RevOps Manager, Lumen Labs", c: "#d4f26a", text: "Lead routing used to break every time someone went on holiday. It just runs now, and I get a short report every Monday." },
];

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Customers</span>
            <h2 style={{ marginTop: 14 }}>What our clients say</h2>
          </Reveal>
          <Reveal as="p" delay={120}>
            Teams in healthcare, finance, logistics and software use Gentric to take repetitive work off their plates.
          </Reveal>
        </div>
      </div>

      <div className={`container ${styles.trackWrap}`}>
        <div ref={track} className={styles.track} onScroll={update}>
          {quotes.map((q, i) => (
            <Reveal as="article" key={q.name} className={`${styles.card} ${i % 2 ? styles.alt : ""}`} delay={Math.min(i, 3) * 100}>
              <svg className={styles.mark} width="28" height="22" viewBox="0 0 28 22" aria-hidden="true">
                <path d="M0 22V12.6C0 5.3 4.2 1 11.4 0l1 3.7C8 4.8 6.2 7.5 6 11h5.6v11zm16 0V12.6C16 5.3 20.2 1 27.4 0l1 3.7C24 4.8 22.2 7.5 22 11h5.6v11z" fill="currentColor" />
              </svg>
              <p className={styles.quote}>{q.text}</p>
              <div className={styles.who}>
                <img src={q.img} alt={q.name} width={40} height={40} loading="lazy" style={{ background: q.c }} />
                <div>
                  <b>{q.name}</b>
                  <small>{q.role}</small>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className={styles.controls}>
          <button id="reviews-prev" aria-label="Previous testimonial" onClick={() => go(-1)} disabled={atStart}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M8.5 3 4.5 7l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <button id="reviews-next" aria-label="Next testimonial" onClick={() => go(1)} disabled={atEnd}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5.5 3 9.5 7l-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

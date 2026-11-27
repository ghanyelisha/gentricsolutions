"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import styles from "./Pricing.module.css";

const plans = [
  {
    name: "Starter",
    for: "For freelancers and small teams",
    monthly: 29,
    features: ["5 active workflows", "1,000 agent runs / month", "Core integrations", "Basic analytics", "Email support"],
  },
  {
    name: "Professional",
    for: "For growing businesses",
    monthly: 79,
    featured: true,
    features: ["Everything in Starter", "Unlimited workflows", "25,000 agent runs / month", "Approval rules & audit log", "Priority chat support"],
  },
  {
    name: "Enterprise",
    for: "For larger organisations",
    monthly: 199,
    features: ["Everything in Professional", "Unlimited agent runs", "SSO & role-based access", "Dedicated success manager", "Custom data residency"],
  },
];

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path d="m5 8.2 2 2 4-4.2" stroke="var(--check-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const priceOf = (m: number) => (yearly ? Math.round(m * 0.8) : m);

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-head center">
          <Reveal>
            <span className="eyebrow">Pricing</span>
          </Reveal>
          <Reveal as="h2" delay={80}>
            Simple, transparent pricing
          </Reveal>
          <Reveal as="p" delay={160}>
            Pick the plan that fits your team today. Change or cancel any time.
          </Reveal>
          <Reveal className={styles.toggleWrap} delay={220}>
            <span className={!yearly ? styles.active : ""}>Monthly</span>
            <button
              id="billing-toggle"
              role="switch"
              aria-checked={yearly}
              aria-label="Bill yearly"
              className={styles.toggle}
              onClick={() => setYearly((v) => !v)}
            >
              <i />
            </button>
            <span className={yearly ? styles.active : ""}>Yearly</span>
            <em className={styles.save}>Save 20%</em>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {plans.map((p, i) => (
            <Reveal key={p.name} className={`${styles.card} ${p.featured ? styles.featured : ""}`} delay={i * 110}>
              <div className={styles.top}>
                <div>
                  <h3>{p.name} plan</h3>
                  <small>{p.for}</small>
                </div>
                {p.featured && <span className={styles.popular}>Most popular</span>}
              </div>
              <p className={styles.price}>
                <span key={`${p.name}-${yearly}`} className={`tnum ${styles.flip}`}>
                  ${priceOf(p.monthly)}
                </span>
                <small>{yearly ? "/ month, billed yearly" : "/ month"}</small>
              </p>
              <a href="#cta" className={`btn ${p.featured ? "btn-lime" : "btn-dark"} ${styles.cta}`}>
                Get started
              </a>
              <ul className={styles.list}>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

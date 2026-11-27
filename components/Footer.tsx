"use client";

import { useState } from "react";
import Logo from "./Logo";
import Reveal from "./Reveal";
import { CreditLine } from "./Credit";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

const columns = [
  { title: "Product", links: ["Features", "Pricing", "Integrations", "Changelog", "Developer API"] },
  { title: "Company", links: ["About us", "Careers", "Blog", "Press kit", "Contact"] },
  { title: "Support", links: ["Help centre", "Status", "Security", "Privacy policy", "Terms of service"] },
];

const socials = [
  { label: "X", d: "M4 4l16 16M20 4 4 20" },
  { label: "LinkedIn", d: "M6 10v8M6 6v.01M10 18v-5a3 3 0 0 1 6 0v5M10 10v8" },
  { label: "GitHub", d: "M9 19c-4 1.5-4-2-6-2.5m12 4.5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" },
  { label: "YouTube", d: "M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <Reveal className={styles.news}>
            <h3>Simplifying workflows with practical AI</h3>
            <form
              className={styles.form}
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
            >
              <label htmlFor="newsletter-email" className={styles.srOnly}>
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-dark">
                {done ? "Subscribed" : "Subscribe"}
              </button>
            </form>
            <small>{done ? "Thanks. The next issue lands in your inbox on Monday." : "One short email a month. Unsubscribe any time."}</small>
          </Reveal>

          <Reveal className={styles.contact} delay={120}>
            <div>
              <small>Location</small>
              <p>{site.address}</p>
            </div>
            <div>
              <small>Call us</small>
              <p className="tnum">{site.phone}</p>
            </div>
            <div>
              <small>Email</small>
              <p>{site.email}</p>
            </div>
            <div>
              <small>Working hours</small>
              <p>{site.hours}</p>
            </div>
          </Reveal>
        </div>

        <div className={styles.links}>
          <div className={styles.brandCol}>
            <Logo />
            <p>{site.tagline}</p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <b>{c.title}</b>
              {c.links.map((l) => (
                <a key={l} href={l === "Press kit" ? "/brand" : "#top"}>
                  {l}
                </a>
              ))}
            </nav>
          ))}
          <div>
            <b>Social</b>
            <div className={styles.socials}>
              {socials.map((s) => (
                <a key={s.label} href="#top" aria-label={s.label}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {site.brandFull}. All rights reserved.</span>
          <CreditLine />
          <span className={styles.legal}>
            <a href="#top">Terms of service</a>
            <a href="#top">Privacy policy</a>
          </span>
        </div>
      </div>
      <div className={styles.wordmark} aria-hidden="true">
        {site.brand.toLowerCase()}
      </div>
    </footer>
  );
}

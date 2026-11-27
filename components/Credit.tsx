"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import styles from "./Credit.module.css";

/** Floating designer credit. Appears after a short delay so it doesn't fight the hero. */
export default function Credit() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className={`${styles.credit} ${show ? styles.show : ""}`}>
      <span className={styles.dot} aria-hidden="true" />
      <span>
        {site.credit.role} <b>{site.credit.name}</b>
      </span>
    </a>
  );
}

export function CreditLine() {
  return (
    <span>
      {site.credit.role}{" "}
      <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className={styles.inline}>
        {site.credit.name}
      </a>
    </span>
  );
}

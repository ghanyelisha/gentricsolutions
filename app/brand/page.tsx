import type { Metadata } from "next";
import { LogoMark, LogoTile } from "@/components/Logo";
import { site } from "@/lib/site";
import styles from "./brand.module.css";

export const metadata: Metadata = { title: `${site.brandFull} · Brand marks` };

const files = [
  { file: "gentric-mark-black.svg", label: "Mark · ink" },
  { file: "gentric-mark-white.svg", label: "Mark · white" },
  { file: "gentric-mark-lime.svg", label: "Mark · lime" },
  { file: "gentric-app-icon.svg", label: "App icon · dark" },
  { file: "gentric-app-icon-lime.svg", label: "App icon · lime" },
  { file: "gentric-lockup.svg", label: "Lockup" },
];

export default function BrandPage() {
  return (
    <main className={`container ${styles.page}`}>
      <a href="/" className={styles.back}>
        ← Back to site
      </a>
      <h1>Gentric mark</h1>
      <p className={styles.lede}>Mark variations and app icons. Each one is an SVG in <code>/public/brand</code>.</p>

      <div className={styles.grid}>
        <figure className={styles.tile} style={{ background: "#ffffff" }}>
          <LogoMark size={120} tone="ink" />
          <figcaption>Ink on white</figcaption>
        </figure>
        <figure className={styles.tile} style={{ background: "#0f110d", color: "#9aa092" }}>
          <LogoMark size={120} tone="white" />
          <figcaption>White on ink</figcaption>
        </figure>
        <figure className={styles.tile} style={{ background: "#0f110d", color: "#9aa092" }}>
          <LogoMark size={120} tone="lime" />
          <figcaption>Lime on ink</figcaption>
        </figure>
        <figure className={styles.tile} style={{ background: "#d4f26a", color: "#3b4a12" }}>
          <LogoMark size={120} tone="ink" />
          <figcaption>Ink on lime</figcaption>
        </figure>
        <figure className={styles.tile} style={{ background: "#f2f3f0" }}>
          <LogoTile size={120} variant="dark" />
          <figcaption>App icon · favicon</figcaption>
        </figure>
        <figure className={styles.tile} style={{ background: "#f2f3f0" }}>
          <LogoTile size={120} variant="lime" />
          <figcaption>App icon · lime</figcaption>
        </figure>
      </div>

      <div className={styles.lockup}>
        <LogoMark size={88} />
        <span>
          Gentric <em>Solutions</em>
        </span>
      </div>

      <ul className={styles.files}>
        {files.map((f) => (
          <li key={f.file}>
            <a href={`/brand/${f.file}`} target="_blank" rel="noreferrer">
              {f.label}
              <code>{f.file}</code>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AnalyticsChart.module.css";

// Hours saved per week, Jan–Dec (sample data)
const data = [42, 48, 45, 58, 63, 60, 74, 81, 78, 92, 104, 118];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const W = 320;
const H = 140;
const PAD = { l: 26, r: 8, t: 10, b: 20 };
const max = 120;

const x = (i: number) => PAD.l + (i * (W - PAD.l - PAD.r)) / (data.length - 1);
const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);

function smoothPath(points: [number, number][]) {
  return points.reduce((d, [px, py], i, a) => {
    if (i === 0) return `M${px},${py}`;
    const [qx, qy] = a[i - 1];
    const cx = (qx + px) / 2;
    return `${d} C${cx},${qy} ${cx},${py} ${px},${py}`;
  }, "");
}

export default function AnalyticsChart() {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [hover, setHover] = useState(9);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setDrawn(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pts = data.map((v, i) => [x(i), y(v)] as [number, number]);
  const line = smoothPath(pts);
  const area = `${line} L${x(data.length - 1)},${H - PAD.b} L${x(0)},${H - PAD.b} Z`;

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <div>
          <small>Hours saved</small>
          <b className="tnum">{data[hover]}h / week</b>
        </div>
        <span className={styles.badge}>+181% YoY</span>
      </div>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className={`${styles.svg} ${drawn ? styles.drawn : ""}`}
        onMouseLeave={() => setHover(9)}
        role="img"
        aria-label="Hours saved per week grew from 42 in January to 118 in December"
      >
        <defs>
          <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5b8cff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5b8cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 40, 80, 120].map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} className={styles.grid} />
            <text x={PAD.l - 6} y={y(t) + 3} className={styles.tick} textAnchor="end">
              {t}
            </text>
          </g>
        ))}
        {months.map((m, i) => (
          <text key={i} x={x(i)} y={H - 5} className={styles.tick} textAnchor="middle">
            {m}
          </text>
        ))}
        <path d={area} fill="url(#areaFill)" className={styles.area} />
        <path d={line} className={styles.line} pathLength={1} />
        <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={H - PAD.b} className={styles.cursor} />
        <circle cx={x(hover)} cy={y(data[hover])} r="4.5" className={styles.dot} />
        {data.map((_, i) => (
          <rect
            key={i}
            x={x(i) - (W - PAD.l - PAD.r) / (data.length - 1) / 2}
            y={0}
            width={(W - PAD.l - PAD.r) / (data.length - 1)}
            height={H}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
      </svg>
    </div>
  );
}

import { site } from "@/lib/site";
import { GENTRIC_MARK_PATH, GENTRIC_MARK_VIEWBOX } from "@/lib/brandMark";

type Tone = "ink" | "white" | "lime";
const tones: Record<Tone, string> = { ink: "#0f110d", white: "#ffffff", lime: "#d4f26a" };

/** The Gentric "G" mark on its own. */
export function LogoMark({ size = 28, tone = "ink", className }: { size?: number; tone?: Tone; className?: string }) {
  return (
    <svg width={size} height={size} viewBox={GENTRIC_MARK_VIEWBOX} aria-hidden="true" className={className}>
      <path fillRule="evenodd" fill={tones[tone]} d={GENTRIC_MARK_PATH} />
    </svg>
  );
}

/** The mark inside a rounded app tile (used for the favicon too). */
export function LogoTile({ size = 32, variant = "dark" }: { size?: number; variant?: "dark" | "lime" }) {
  const bg = variant === "dark" ? tones.ink : tones.lime;
  const fg = variant === "dark" ? "lime" : "ink";
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.26,
        background: bg,
        display: "inline-grid",
        placeItems: "center",
        flex: "none",
      }}
    >
      <LogoMark size={size * 0.72} tone={fg} />
    </span>
  );
}

export default function Logo({ tone = "ink" }: { tone?: Tone }) {
  return (
    <a href="#top" className="logo" aria-label={`${site.brandFull} home`}>
      <LogoMark size={30} tone={tone} className="logo-mark" />
      <span>
        {site.brand}
        <em>Solutions</em>
      </span>
    </a>
  );
}

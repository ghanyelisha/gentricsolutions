import { site } from "@/lib/site";

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#0f110d" />
      <path d="M22.5 11.2A8 8 0 1 0 24 16h-7.5" stroke="#d4f26a" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="16" cy="16" r="2.2" fill="#ffffff" />
    </svg>
  );
}

export default function Logo() {
  return (
    <a href="#top" className="logo" aria-label={`${site.brandFull} home`}>
      <LogoMark />
      <span>
        {site.brand}
        <em>Solutions</em>
      </span>
    </a>
  );
}

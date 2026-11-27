import { appIcons } from "@/lib/appIcons";

/** Full-colour logo for a third-party app, by key in lib/appIcons.ts. */
export default function AppIcon({ name, size = 20, title }: { name: string; size?: number; title?: string }) {
  const icon = appIcons[name];
  if (!icon) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox={icon.vb}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

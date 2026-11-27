import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gentric Solutions",
  description: "AI agents that run your workflows.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

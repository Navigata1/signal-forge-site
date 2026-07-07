import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signal Forge — Now the Feed Layer of AgentPact",
  description: "Signal Forge merged into AgentPact as its feed layer. The live endpoint serves AGIF-typed, provenance-hashed intelligence behind HTTP 402.",
  metadataBase: new URL("https://signal-forge-site.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

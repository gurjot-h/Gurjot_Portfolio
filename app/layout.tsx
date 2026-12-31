import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { SpaceBackground } from "@/components/SpaceBackground";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${site.fullName} — ${site.role}`, template: `%s · ${site.fullName}` },
  description: "Portfolio of digital design and development work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme={site.theme}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500&family=Syncopate:wght@700&display=swap"
        />
      </head>
      <body>
        <SpaceBackground />
        <Nav />
        {children}
      </body>
    </html>
  );
}

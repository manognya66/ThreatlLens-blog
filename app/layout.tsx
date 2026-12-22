import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import { profile } from "@/data/profile";
import { site } from "@/lib/seo";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: site,
  title: { default: "Threat Lens", template: "%s | Threat Lens" },
  description: profile.tagline,
};
const themeScript =
  "try{var p=localStorage.getItem('tl-theme');document.documentElement.dataset.theme=p==='light'||p==='dark'?p:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <head>
        <script>{themeScript}</script>
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap foot">
            <div>
              <strong>Threat Lens</strong>
              <p>{profile.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-5">
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

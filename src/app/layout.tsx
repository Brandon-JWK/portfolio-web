import type { Metadata, Viewport } from "next";
import Link from "next/link";
import SiteHeader from "./site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-web-two-azure.vercel.app"),
  title: { default: "Brandon Kwan · Portfolio", template: "%s · Brandon Kwan" },
  description: "Software and analytics projects by Brandon Kwan, an Information Technology student at Singapore Polytechnic.",
};

export const viewport: Viewport = { themeColor: "#071122", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <noscript>
          <style>{`@media (max-width: 43rem) {
            html { scroll-padding-top: 9rem; }
            .header-inner { align-items: flex-start; flex-direction: column; justify-content: center; gap: 0.25rem; padding-block: 0.5rem; }
            .menu-toggle { display: none; }
            .site-nav { position: static; display: flex; flex-direction: row; flex-wrap: wrap; padding: 0; border: 0; background: none; box-shadow: none; }
            .site-nav a { padding-inline: 0.5rem; }
          }`}</style>
        </noscript>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <span>Brandon Kwan</span>
            <Link href="/#top" className="inline-link">
              Back to top <span className="action-arrow" data-direction="up" aria-hidden="true">↑</span>
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}

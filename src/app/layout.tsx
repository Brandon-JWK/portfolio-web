import type { Metadata } from "next";
import Link from "next/link";
import { githubProfile } from "./projects";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Brandon Kwan · Portfolio", template: "%s · Brandon Kwan" },
  description: "Software and analytics projects by Brandon Kwan, an Information Technology student at Singapore Polytechnic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href="/" aria-label="Brandon Kwan, portfolio home">
              <span className="wordmark-icon" aria-hidden="true">BK</span>
              <span className="wordmark-name">Brandon Kwan</span>
            </Link>
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/#projects">Projects</Link>
              <Link href="/#about">About</Link>
              <a href={githubProfile}>GitHub <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <span>Brandon Kwan</span>
            <a href={githubProfile}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </footer>
      </body>
    </html>
  );
}

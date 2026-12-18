import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell case-study" id="main-content" tabIndex={-1}>
      <h1>Page not found</h1>
      <Link className="primary-link" href="/#projects">
        Browse projects <span className="action-arrow" data-direction="right" aria-hidden="true">→</span>
      </Link>
    </main>
  );
}

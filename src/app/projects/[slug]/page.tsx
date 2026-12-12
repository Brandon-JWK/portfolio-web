import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CheckoutPreview from "../../checkout-preview";
import { checkoutRelease, projects } from "../../projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="shell case-study" id="main-content" tabIndex={-1}>
      <Link href="/#projects" className="back-link"><span aria-hidden="true">←</span> All projects</Link>
      <header className="case-heading">
        <p className="category">{project.area}</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <dl className="case-facts">
          <div><dt>Scope</dt><dd>{project.role}</dd></div>
          <div><dt>Tools</dt><dd>{project.tools}</dd></div>
        </dl>
      </header>
      {slug === "e-commerce-inventory" && <CheckoutPreview />}
      <div className="case-copy">
        <section aria-labelledby="problem"><h2 id="problem">The problem</h2><p>{project.problem}</p></section>
        <section aria-labelledby="decision"><h2 id="decision">Design decision</h2><p>{project.decision}</p></section>
        <section aria-labelledby="verification"><h2 id="verification">Verification</h2><p>{project.checks}</p></section>
        <section aria-labelledby="limits"><h2 id="limits">Scope and limits</h2><p>{project.limits}</p></section>
      </div>
      {slug === "e-commerce-inventory" && (
        <a className="primary-link" href={checkoutRelease}>View the GitHub release <span aria-hidden="true">↗</span></a>
      )}
    </main>
  );
}

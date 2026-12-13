import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectScreenshot from "../../project-screenshot";
import { projects } from "../../projects";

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
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  if (projectIndex < 0) notFound();

  const project = projects[projectIndex];
  const nextProject = projects[projectIndex + 1];
  const verificationImage = project.verificationImage;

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
          <div><dt>Result</dt><dd>{project.outcome}</dd></div>
        </dl>
        {project.contribution && <p className="case-contribution">{project.contribution}</p>}
      </header>
      <ProjectScreenshot image={project.image} title={project.title} />
      <div className="case-copy">
        <section aria-labelledby="problem"><h2 id="problem">The problem</h2><p>{project.problem}</p></section>
        <section aria-labelledby="decision"><h2 id="decision">Design decision</h2><p>{project.decision}</p></section>
        <section aria-labelledby="verification">
          <h2 id="verification">Verification</h2>
          <p>{project.checks}</p>
          {project.verificationExample && <p>{project.verificationExample}</p>}
          {verificationImage && (
            <figure className="verification-image">
              <Image
                src={verificationImage.src}
                width={verificationImage.width}
                height={verificationImage.height}
                alt={verificationImage.alt}
                unoptimized
              />
              <figcaption>{verificationImage.caption}</figcaption>
            </figure>
          )}
        </section>
        <section aria-labelledby="limits"><h2 id="limits">Scope and limits</h2><p>{project.limits}</p></section>
      </div>
      <section className="case-links" aria-labelledby="project-links">
        <h2 id="project-links">Project links</h2>
        {project.source ? (
          <div className="case-link-actions">
            <a className="primary-link" href={project.source.repository}>View GitHub repository <span aria-hidden="true">↗</span></a>
            {project.source.release && (
              <a className="inline-link" href={project.source.release}>View GitHub release <span aria-hidden="true">↗</span></a>
            )}
          </div>
        ) : (
          <p>The GitHub repository is private.</p>
        )}
      </section>
      <nav className="case-nav" aria-label="Browse case studies">
        <Link className="back-link" href="/#projects"><span aria-hidden="true">←</span> All projects</Link>
        {nextProject && (
          <Link className="inline-link" href={`/projects/${nextProject.slug}`}>
            Next project <span className="case-nav-title">{nextProject.title}</span> <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </main>
  );
}

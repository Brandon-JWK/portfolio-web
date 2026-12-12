import Link from "next/link";
import CheckoutPreview from "./checkout-preview";
import { githubProfile, projects } from "./projects";

export default function Home() {
  return (
    <main className="shell" id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="intro">
        <div className="hero-copy">
          <p className="category">Singapore Polytechnic · Information Technology</p>
          <h1 id="intro">Brandon Kwan</h1>
          <p className="hero-intro">
            I build software to make data easier to check, decisions easier to explain, and routine work easier to repeat.
          </p>
          <Link className="primary-link" href="#projects">Explore my projects <span aria-hidden="true">↓</span></Link>
        </div>
        <div className="feature">
          <div className="feature-head">
            <h2>E-Commerce &amp; Inventory Management</h2>
            <Link className="feature-arrow" href="/projects/e-commerce-inventory" aria-label="Read the e-commerce case study">↗</Link>
          </div>
          <CheckoutPreview />
        </div>
      </section>

      <section className="work" id="projects" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Selected projects</h2>
          <p>Five case studies in software, analytics, and data integrity.</p>
        </div>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.slug}>
              <article className="project">
                <p className="category">{project.area}</p>
                <h3><Link href={`/projects/${project.slug}`}>{project.title} <span aria-hidden="true">↗</span></Link></h3>
                <p className="project-summary">{project.summary}</p>
                <p className="project-outcome">{project.outcome}</p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About me</h2>
        <div>
          <p>I study Information Technology at Singapore Polytechnic. I’m interested in software engineering, applied AI, and analytics.</p>
          <p>I like to test an example end to end and then explain where the result came from. That might mean comparing two calculations, tracing an expense into a budget total, or showing exactly which items an order reserved.</p>
          <a href={githubProfile}>See my public work on GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}

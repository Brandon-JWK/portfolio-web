import Image from "next/image";
import Link from "next/link";
import PageMotion from "./page-motion";
import { githubProfile, projects } from "./projects";

const toolkit = [
  {
    title: "Data & analytics",
    description: "Model scenarios in Python and SQL, reconcile the results, and present them in Tableau or Power BI.",
    tools: ["Python", "PostgreSQL", "Tableau", "Power BI"],
  },
  {
    title: "Application development",
    description: "Build web and desktop workflows, from an expense dashboard to a Java booking flow and a library catalogue.",
    tools: ["JavaScript", "Express", "Prisma", "Java", "JSP", "Swing"],
  },
  {
    title: "Testing & delivery",
    description: "Use fictional fixtures to check edge cases and capture evidence others can reproduce.",
    tools: ["Playwright", "Git", "Next.js"],
  },
];

export default function Home() {
  const featured = projects[0];

  return (
    <main id="main-content" tabIndex={-1}>
      <PageMotion />
      <section className="hero" id="top" aria-labelledby="intro">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="category">Software development &amp; analytics</p>
            <h1 id="intro">Brandon <span>Kwan</span></h1>
            <p className="hero-intro">I build apps and data tools that help people trace a result, understand what changed, and decide what to do next.</p>
            <p className="hero-education">Information Technology at Singapore Polytechnic</p>
            <div className="hero-actions">
              <Link className="primary-link" href="#projects">Explore my projects <span aria-hidden="true">↓</span></Link>
              <a className="inline-link" href={githubProfile}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-preview">
            <Link className="hero-frame" href={`/projects/${featured.slug}`} aria-label={`Read ${featured.title}`}>
              <div className="hero-frame-bar"><span aria-hidden="true" /><span>Scenario dashboard</span><span aria-hidden="true">↗</span></div>
              <Image
                src={featured.image.src}
                width={featured.image.width}
                height={featured.image.height}
                alt={featured.image.alt}
                priority
                unoptimized
              />
            </Link>
            <figcaption>Financial Risk &amp; Scenario Analytics <span>· Synthetic data</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="shell section" id="projects" aria-labelledby="work-title" tabIndex={-1}>
        <div className="section-head" data-reveal>
          <h2 id="work-title">Selected projects</h2>
          <p>From comparing financial scenarios to checking what happened at checkout.</p>
        </div>
        <ul className="project-list">
          {projects.map((project, index) => (
            <li className={index === 0 ? "project-lead" : undefined} key={project.slug} data-reveal>
              <article className="project">
                <div className="project-media">
                  <Image
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt={project.image.alt}
                    unoptimized
                  />
                </div>
                <div className="project-copy">
                  <p className="category">{project.area}</p>
                  <h3><Link href={`/projects/${project.slug}`} className="project-link">{project.title}</Link></h3>
                  <p className="project-role">{project.role}</p>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-outcome">{project.outcome}</p>
                  <span className="project-cta" aria-hidden="true">Read case study <span>↗</span></span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title" tabIndex={-1}>
        <div className="shell about-inner" data-reveal>
          <div>
            <h2 id="about-title">About me</h2>
            <p className="about-lead">I’m interested in how software, analytics, and applied AI can make everyday decisions easier to explain.</p>
          </div>
          <div className="about-copy">
            <p>I study Information Technology at Singapore Polytechnic. My projects bring together application development and data work, from building a booking flow to reconciling two independent financial calculations.</p>
            <p>I like to follow a result all the way back to its source and test what happens when the inputs change. That can mean tracing an expense into a budget or checking which items a cart actually reserved.</p>
          </div>
        </div>
      </section>

      <section className="shell section" id="toolkit" aria-labelledby="toolkit-title" tabIndex={-1}>
        <div className="section-head" data-reveal>
          <h2 id="toolkit-title">Toolkit</h2>
        </div>
        <ul className="toolkit-list">
          {toolkit.map((group) => (
            <li className="toolkit-card" key={group.title} data-reveal>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="tool-list" aria-label={`${group.title} tools`}>
                {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell section connect" id="connect" aria-labelledby="connect-title" tabIndex={-1}>
        <div className="connect-panel" data-reveal>
          <div>
            <h2 id="connect-title">Let’s connect.</h2>
            <p>Find my public projects and follow my work on GitHub.</p>
          </div>
          <a className="primary-link" href={githubProfile}>Visit GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}

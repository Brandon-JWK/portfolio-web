import Image from "next/image";
import Link from "next/link";
import PageMotion from "./page-motion";
import { githubProfile, projects } from "./projects";

const toolkit = [
  {
    title: "Data & analytics",
    description: "Model scenarios in Python and SQL, reconcile the results, and present them in Tableau or Power BI.",
    tools: ["Python", "PostgreSQL", "Tableau", "Power BI"],
    project: { href: "/projects/financial-risk", label: "See the scenario dashboard" },
  },
  {
    title: "Application development",
    description: "Build web and desktop workflows, from an expense dashboard to a Java booking flow and a library catalogue.",
    tools: ["JavaScript", "Express", "Prisma", "Java", "JSP", "Swing"],
    project: { href: "/projects/silver-care", label: "See the booking flow" },
  },
  {
    title: "Testing & delivery",
    description: "Use fictional fixtures to check edge cases and capture evidence others can reproduce.",
    tools: ["Playwright", "Git", "Next.js"],
    project: { href: "/projects/e-commerce-inventory#verification", label: "See the checkout checks" },
  },
];

const experience = [
  {
    role: "Tech & Business Operations Intern",
    organisation: "Monetary Authority of Singapore",
    summary: "Worked on reporting dashboards and investigated discrepancies between datasets.",
  },
  {
    role: "Business Analyst Intern",
    organisation: "Accenture",
    summary: "Mapped user journeys and documented requirements for a public-sector web portal redevelopment.",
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
            <p className="hero-intro">I build and test software for financial analysis, budgeting, and everyday workflows.</p>
            <p className="hero-education">Information Technology at Singapore Polytechnic</p>
            <div className="hero-actions">
              <Link className="primary-link" href="#projects">
                Explore my projects <span className="action-arrow" data-direction="down" aria-hidden="true">↓</span>
              </Link>
              <a className="inline-link" href={githubProfile}>GitHub <span className="action-arrow" aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="hero-preview">
            <Link className="hero-frame" href={`/projects/${featured.slug}`} aria-label={`Read ${featured.title}`}>
              <div className="hero-frame-bar">
                <span aria-hidden="true" />
                <span>Scenario dashboard</span>
                <span className="action-arrow" aria-hidden="true">↗</span>
              </div>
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
                  <span className="project-cta" aria-hidden="true">Read case study <span className="action-arrow">↗</span></span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title" tabIndex={-1}>
        <div className="shell">
          <div className="about-inner" data-reveal>
            <div>
              <h2 id="about-title">About me</h2>
              <p className="about-lead">I like figuring out why a number changed and making the answer clear to the people who use it.</p>
            </div>
            <div className="about-copy">
              <p>My internships in business analysis and operations drew me towards data analytics, automation, and financial technology. I enjoy understanding how a process works, building something that helps, and checking whether the result makes sense.</p>
              <p>In my financial scenario project, I applied that approach by checking each result with two independent calculations before it reached the dashboard. I’m also building my skills in data engineering and applied AI.</p>
            </div>
          </div>
          <div className="background-grid">
            <section className="background-panel" aria-labelledby="experience-title" data-reveal>
              <h3 id="experience-title">Experience</h3>
              <ol className="experience-list">
                {experience.map((entry) => (
                  <li key={entry.organisation}>
                    <div className="experience-role">
                      <h4>{entry.role}</h4>
                      <time dateTime="2026">2026</time>
                    </div>
                    <p className="background-organisation">{entry.organisation}</p>
                    <p>{entry.summary}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="background-panel" aria-labelledby="education-title" data-reveal>
              <h3 id="education-title">Education</h3>
              <div>
                <h4>Diploma in Information Technology</h4>
                <p className="background-organisation">Singapore Polytechnic</p>
                <p>In progress</p>
              </div>
              <p>Outside coursework, I’ve taken part in Sanda as a co-curricular activity.</p>
            </section>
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
              <Link className="inline-link" href={group.project.href}>
                {group.project.label} <span className="action-arrow" aria-hidden="true">↗</span>
              </Link>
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
          <a className="primary-link" href={githubProfile}>Visit GitHub <span className="action-arrow" aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import CopyEmailButton from "../components/CopyEmailButton";

type Project = Readonly<{
  id: string;
  name: string;
  href: `https://${string}`;
  description: string;
  preview: `/projects/${string}.jpg`;
  status: "live" | "coming-soon";
}>;

const projects: readonly Project[] = [
  {
    id: "jonah-white",
    name: "Jonah White",
    href: "https://www.jonahwhitepxp.com/",
    description: "Sports broadcaster portfolio with demos, reporting, and Google Sheets content updates.",
    preview: "/projects/jonah-white.jpg",
    status: "live",
  },
  {
    id: "joaquin-morales",
    name: "Joaquín Morales",
    href: "https://www.joaquinmoralesdp.com/",
    description: "Director-of-photography portfolio with films, music, commercial work, and photography.",
    preview: "/projects/joaquin-morales.jpg",
    status: "live",
  },
  {
    id: "airlogic",
    name: "AirLogic",
    href: "https://airlogicchi.com/",
    description: "Demo website and application for a service company: an HVAC marketplace with an AI chat.",
    preview: "/projects/airlogic.jpg",
    status: "live",
  },
];

const email = "rawalvarez731@gmail.com";

// The Avenir files have no arrow glyph. A drawn arrow has the same position and weight on each device.
function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true" focusable="false">
      <path d="M1 6H18M12.5 1.2 18 6l-5.5 4.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header>
        <h1>Richard Álvarez</h1>
        <p>Web Developer & AI Engineer</p>
      </header>

      <div className="introduction">
        <p>
          Creative technologist building novel, effective and minimal internet experiences with a focus on integrating AI technologies.
        </p>
        <p>Based in Chicago, working globally.</p>
      </div>

      <section aria-labelledby="selected-websites">
        <h2 id="selected-websites">Selected websites</h2>
        <div className="project-list">
          {projects.map((project) => (
            <article key={project.id} aria-labelledby={`${project.id}-title`}>
              <div className="project-heading">
                <h3 id={`${project.id}-title`}>
                  <a href={project.href} className="project-link">
                    <Arrow />
                    <span className="link-label">{project.name}</span>
                  </a>
                </h3>
                {project.status === "coming-soon" && <span className="project-status">Coming soon</span>}
              </div>
              <p className="project-description">{project.description}</p>
              <details className="project-disclosure">
                <summary>Preview website</summary>
                <Image
                  src={project.preview}
                  alt={`${project.name} website screenshot`}
                  width={1440}
                  height={1000}
                  sizes="(min-width: 424px) 384px, calc(100vw - 40px)"
                  className="project-preview"
                />
              </details>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="contact-links" className="contact">
        <h2 id="contact-links">Links</h2>
        <CopyEmailButton email={email}>
          <Arrow />
        </CopyEmailButton>
        <Link href="/Richard_Alvarez_Resume.pdf" className="contact-link">
          <Arrow /><span className="link-label">resume (PDF)</span>
        </Link>
        <Link href="/Richard_Alvarez_CV.pdf" className="contact-link">
          <Arrow /><span className="link-label">academic CV (PDF)</span>
        </Link>
        {/* A plain link: the address is a static file, not an application route. */}
        <a href="/how-i-work-with-ai" className="contact-link">
          <Arrow /><span className="link-label">how I work with AI agents</span>
        </a>
      </section>
    </main>
  );
}

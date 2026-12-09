import { ArrowUpRight, LockKeyhole } from "lucide-react";
import Reveal from "./Reveal";

function ProjectShowcase({ project, index, total }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <Reveal>
      <article className={`work-feature ${index % 2 ? "work-feature-reversed" : ""}`}>
        <a
          className="work-preview"
          href={project.preview}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title}`}
        >
          <div className="work-browser">
            <div className="work-browser-bar" aria-hidden="true">
              <span className="work-browser-dots"><i /><i /><i /></span>
              <span className="work-browser-address"><LockKeyhole size={10} /><span>{new URL(project.preview).hostname}</span></span>
              <ArrowUpRight className="work-browser-open" size={13} />
            </div>
            <img
              src={project.image}
              alt={`${project.title} website preview`}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              width="1280"
              height="720"
            />
          </div>
        </a>
        <div className="work-story">
          <p className="work-index"><span>{number}</span> / {String(total).padStart(2, "0")}</p>
          <p className="work-focus">{project.focus}</p>
          <h3>{project.title}</h3>
          <p className="work-description">{project.description}</p>
          <ul className="work-tags" aria-label={`${project.title} technologies and features`}>
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <a
            className="work-link"
            href={project.preview}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Explore ${project.title}`}
          >
            Explore project <span><ArrowUpRight size={18} /></span>
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects({ projects }) {
  const orderedProjects = [...projects].sort((a, b) => {
    const featured = ["Spendwise", "Component Atlas"];
    const rank = (project) => featured.includes(project.title) ? featured.indexOf(project.title) : featured.length;
    return rank(a) - rank(b);
  });
  return (
    <section id="projects" className="section-band projects-band">
      <div className="page-shell section projects-section">
        <Reveal className="work-heading">
          <div>
            <p className="work-eyebrow">A few things I’ve built</p>
            <h2>Selected work<span>.</span></h2>
          </div>
          <p className="work-heading-note">From everyday problems<br />to thoughtful digital products.</p>
        </Reveal>

        <div className="work-list">
          {orderedProjects.map((project, index) => (
            <ProjectShowcase key={project.title} project={project} index={index} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

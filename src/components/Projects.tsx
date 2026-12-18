import { projects } from "../data/content";
import { MiniDiagram } from "./Diagrams";

/** Every other project, as a scannable index. Private repos get no link. */
const Projects = () => (
  <section className="projects" id="projects" aria-labelledby="projects-heading">
    <h2 id="projects-heading" data-reveal>More work</h2>
    <ol className="project-rows">
      {projects.slice(1).map((p) => (
        <li key={p.slug} id={`project-${p.slug}`} data-reveal>
          <div className="project-mark"><MiniDiagram slug={p.slug} /></div>
          <div className="project-text">
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="project-tools">{p.tools}</p>
          </div>
          <div className="project-meta">
            <span>{p.period}</span>
            {p.credit && <span>{p.credit}</span>}
            {p.link
              ? <a className="text-link" href={p.link} target="_blank" rel="noopener">Code</a>
              : <span>Private repository</span>}
            {p.live && <a className="text-link" href={p.live} target="_blank" rel="noopener">Live app</a>}
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default Projects;

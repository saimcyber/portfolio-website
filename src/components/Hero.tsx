import { heroText, personal, projects } from "../data/content";
import { MiniDiagram, PalisadeDiagram } from "./Diagrams";

/**
 * Opening. An "edition" layout: the headline across the top, the current
 * project large in the middle, earlier projects lined up beside it, and the
 * direct contact links at the foot of the left column.
 *
 * The id stays `landingDiv`: the blog's static nav, the navbar's active
 * state and the skip link all point at it.
 */
const Hero = () => {
  const earlier = projects.filter((p) => p.slug !== "palisade").slice(0, 3);
  return (
    <section className="hero" id="landingDiv" aria-label="Introduction">
      <h1 className="hero-title" data-intro>
        <span className="hero-name">{personal.fullName}</span>
        Secure pipelines, from commit to cluster.
      </h1>

      <div className="hero-context" data-intro>
        <p>{heroText}</p>
        <p className="hero-cta">
          <a className="button" href="#work">See the work</a>
          <a className="text-link" href={personal.resume} target="_blank" rel="noopener">
            Download resume
          </a>
        </p>
      </div>

      <ul className="hero-links" aria-label="Elsewhere" data-intro>
        <li><a href={personal.github} target="_blank" rel="noopener">GitHub</a></li>
        <li><a href={personal.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href={`mailto:${personal.email}`}>{personal.email}</a></li>
      </ul>

      <figure className="hero-work" data-intro>
        <PalisadeDiagram />
        <figcaption>
          <strong>Palisade</strong> · self-hosted LLM platform · {projects[0].period}
        </figcaption>
      </figure>

      <ul className="hero-other" aria-label="Earlier projects" data-intro>
        {earlier.map((p) => (
          <li key={p.slug}>
            <a href={`#project-${p.slug}`} className="hero-past">
              <MiniDiagram slug={p.slug} />
              <span>{p.name.replace(" Pipeline", "")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Hero;

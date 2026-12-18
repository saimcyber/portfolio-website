import { featuredPoints, projects } from "../data/content";

/** The lead project as a spread: big name, what it proves, the stack beside it. */
const Featured = () => {
  const p = projects[0];
  return (
    <section className="featured" id="work" aria-labelledby="work-heading">
      <h2 id="work-heading" data-reveal>{p.name}</h2>
      <p className="lede" data-reveal>{p.description}</p>
      <div className="featured-grid">
        <ul className="featured-points">
          {featuredPoints.map((point) => (
            <li key={point.lead} data-reveal><b>{point.lead}</b> {point.text}</li>
          ))}
        </ul>
        <aside className="featured-meta" data-reveal>
          <p className="featured-tools">{p.tools.split(", ").join(" · ")}</p>
          <p>STRIDE threat model, runbook, postmortem and 27 architecture decision records.</p>
          {p.link && <a className="text-link" href={p.link} target="_blank" rel="noopener">Read the repository</a>}
        </aside>
      </div>
    </section>
  );
};

export default Featured;

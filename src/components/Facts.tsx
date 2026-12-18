import { facts } from "../data/content";

/** Four sourced numbers. Keeps the `about` id the blog nav links to. */
const Facts = () => (
  <section className="facts" id="about" aria-label="At a glance">
    {facts.map((fact) => (
      <div className="fact" key={fact.figure} data-reveal>
        <b>{fact.figure}</b>
        <span>{fact.label}</span>
      </div>
    ))}
  </section>
);

export default Facts;

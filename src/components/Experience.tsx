import { award, careerData } from "../data/content";

/** Keeps the `career` id the blog nav links to. */
const Experience = () => (
  <section className="experience" id="career" aria-labelledby="career-heading">
    <h2 id="career-heading" data-reveal>Experience</h2>
    <ol className="timeline">
      {careerData.map((entry) => (
        <li key={entry.role} data-reveal>
          <span className="timeline-when">{entry.period}</span>
          <div>
            <h3>{entry.role} <span>· {entry.organization}</span></h3>
            <p>{entry.description}</p>
          </div>
        </li>
      ))}
    </ol>
    <div className="award" data-reveal>
      <span className="timeline-when">{award.date}</span>
      <div>
        <h3>{award.name} <span>· {award.where}</span></h3>
        <p>{award.text}</p>
      </div>
    </div>
  </section>
);

export default Experience;

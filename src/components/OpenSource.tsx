import { openSource } from "../data/content";

/** The one inverted band on the page. */
const OpenSource = () => (
  <section className="open-source" id="open-source" aria-labelledby="oss-heading">
    <div className="open-source-inner">
      <div data-reveal>
        <h2 id="oss-heading">Open source</h2>
        <p className="lede">{openSource.summary}</p>
        <a className="text-link" href={`${openSource.url}/pulls?q=is%3Apr+author%3Asaimcyber`} target="_blank" rel="noopener">
          See all my pull requests
        </a>
      </div>
      <ol className="pr-list">
        {openSource.contributions.map((pr) => (
          <li key={pr.number} data-reveal>
            <a href={`${openSource.url}/pull/${pr.number}`} target="_blank" rel="noopener">
              <span className="pr-area">{pr.area}</span>
              <span className="pr-title">{pr.title}</span>
              <span className="pr-state">#{pr.number} · merged</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default OpenSource;

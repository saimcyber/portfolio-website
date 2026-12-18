import { certifications, type Certification } from "../data/content";

const CertLink = ({ cert }: { cert: Certification }) =>
  cert.url ? (
    <a className="text-link" href={cert.url} target="_blank" rel="noopener"
      aria-label={`${cert.urlLabel ?? "View"} ${cert.name}`}>
      {cert.urlLabel ?? "View"}
    </a>
  ) : null;

/** Five featured cards, the rest one click away in a native disclosure. */
const Certifications = () => {
  const featured = certifications.filter((c) => c.featured);
  const rest = certifications.filter((c) => !c.featured);
  return (
    <section className="certs" id="certifications" aria-labelledby="certs-heading">
      <h2 id="certs-heading" data-reveal>Certifications</h2>
      <ul className="cert-grid">
        {featured.map((c) => (
          <li key={c.name} className={`cert${c.status ? " cert-pending" : ""}`} data-reveal>
            <p className="cert-issuer">{c.issuer}</p>
            <h3>{c.name}</h3>
            <p className="cert-foot">
              <span>{c.status === "in-progress" ? `In progress · ${c.date}` : c.date}</span>
              <CertLink cert={c} />
            </p>
          </li>
        ))}
      </ul>
      <details className="cert-more" data-reveal>
        <summary>All {certifications.length} certificates</summary>
        <ul className="cert-rows">
          {rest.map((c) => (
            <li key={c.name}>
              <span className="cert-row-name">{c.name}</span>
              <span className="cert-row-issuer">{c.issuer}</span>
              <span className="cert-row-date">{c.date}</span>
              <CertLink cert={c} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
};

export default Certifications;

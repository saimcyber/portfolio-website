import { heroText, personal } from "../data/content";

/**
 * Opening: the name leads, with the role and headline under it, and a
 * Palisade release run beside it as the one visual. Contact links live in the
 * nav and the contact section, not here.
 *
 * The id stays `landingDiv`: the blog's static nav, the navbar's active
 * state and the skip link all point at it.
 */

/** The role is already in the heading, so the paragraph starts with the place. */
const text = heroText.replace(/^DevSecOps engineer in /, "Based in ");

/** Palisade's release gate, step by step (see the Palisade repository). */
const run = [
  ["commit", "pushed to main"],
  ["Trivy gate", "0 critical CVEs"],
  ["cosign + SBOM", "image signed"],
  ["Argo CD", "synced to k3d"],
  ["Kyverno", "signature verified"],
];

const Hero = () => (
  <section className="hero" id="landingDiv" aria-label="Introduction">
    <div className="hero-copy" data-intro>
      <h1 className="hero-title">
        {personal.fullName}
        <span className="hero-role">{personal.role}. Secure pipelines, from commit to cluster.</span>
      </h1>
      <p className="hero-text">{text}</p>
      <p className="hero-cta">
        <a className="button" href="#work">See the work</a>
        <a className="text-link" href={personal.resume} target="_blank" rel="noopener">
          Download resume
        </a>
      </p>
    </div>
    <figure className="hero-run" data-intro>
      <figcaption>Palisade release, every image</figcaption>
      <ol>
        {run.map(([step, result]) => (
          <li key={step}>
            <span className="hero-run-mark" aria-hidden="true">✓</span>
            <span className="hero-run-step">{step}</span>
            <span className="hero-run-result">{result}</span>
          </li>
        ))}
      </ol>
    </figure>
  </section>
);

export default Hero;

/**
 * Line diagrams for the projects. Plain SVG, coloured only through CSS
 * custom properties (see .diag in styles/site.css), so they follow the
 * palette and cost nothing to load.
 */

export const PalisadeDiagram = () => (
  <svg
    className="diag diag-lg"
    viewBox="0 0 520 380"
    role="img"
    aria-labelledby="palisade-diag-title"
  >
    <title id="palisade-diag-title">
      Palisade: each commit passes a Trivy gate, is signed with an SBOM and
      delivered by Argo CD; Kyverno admits only signed images to the cluster
      that serves the model.
    </title>
    <g className="stroke">
      <rect x="16" y="24" width="112" height="52" rx="10" />
      <rect x="16" y="112" width="112" height="52" rx="10" />
      <rect x="16" y="200" width="112" height="52" rx="10" />
      <rect x="16" y="288" width="112" height="52" rx="10" />
      <path d="M72 76v36M72 164v36M72 252v36" />
      <path d="M128 314h70" />
      <rect x="198" y="40" width="300" height="320" rx="16" className="dash" />
      <rect x="226" y="282" width="244" height="52" rx="10" />
      <rect x="226" y="180" width="244" height="72" rx="10" className="fill-soft" />
      <rect x="226" y="88" width="112" height="62" rx="10" />
      <rect x="358" y="88" width="112" height="62" rx="10" />
      <path d="M348 282v-30M282 180v-30M414 180v-30" />
    </g>
    <g className="accent-stroke">
      <path d="M128 50h40v264" />
      <circle cx="168" cy="138" r="5" className="accent-fill" />
      <circle cx="168" cy="226" r="5" className="accent-fill" />
    </g>
    <g className="label" aria-hidden="true">
      <text x="72" y="55">commit</text>
      <text x="72" y="143">Trivy gate</text>
      <text x="72" y="231">cosign + SBOM</text>
      <text x="72" y="319">Argo CD</text>
      <text x="348" y="313">Kyverno: signed only</text>
      <text x="348" y="212">vLLM on k3d</text>
      <text x="348" y="232" className="small">4 GB GPU</text>
      <text x="282" y="124">Redis quotas</text>
      <text x="414" y="124">Prometheus</text>
      <text x="216" y="66" className="small start">cluster · default-deny network</text>
    </g>
  </svg>
);

/** Small decorative marks for the project list. Text beside them names each one. */
export const MiniDiagram = ({ slug }: { slug: string }) => {
  switch (slug) {
    case "securekubeops-pipeline":
      return (
        <svg className="diag" viewBox="0 0 200 150" aria-hidden="true">
          <g className="stroke">
            <rect x="10" y="20" width="56" height="34" rx="6" />
            <rect x="134" y="20" width="56" height="34" rx="6" />
            <rect x="40" y="96" width="120" height="40" rx="6" className="fill-soft" />
            <path d="M66 37h68M162 54v42M38 54v42" />
          </g>
          <g className="accent-stroke"><path d="M90 37h20" /></g>
        </svg>
      );
    case "stratus-cloud":
      return (
        <svg className="diag" viewBox="0 0 200 150" aria-hidden="true">
          <g className="stroke">
            <rect x="10" y="50" width="52" height="50" rx="6" />
            <rect x="74" y="20" width="52" height="50" rx="6" className="fill-soft" />
            <rect x="138" y="80" width="52" height="50" rx="6" className="dash" />
            <path d="M62 66l12-10M62 84l76 20" />
          </g>
          <g className="accent-stroke"><circle cx="100" cy="45" r="7" /></g>
        </svg>
      );
    case "aws-cloud-automation":
      return (
        <svg className="diag" viewBox="0 0 200 150" aria-hidden="true">
          <g className="stroke">
            <rect x="10" y="10" width="180" height="130" rx="8" className="dash" />
            <rect x="26" y="30" width="66" height="44" rx="6" />
            <rect x="108" y="30" width="66" height="44" rx="6" />
            <rect x="26" y="88" width="148" height="36" rx="6" className="fill-soft" />
          </g>
        </svg>
      );
    case "awarenet-platform":
      return (
        <svg className="diag" viewBox="0 0 200 150" aria-hidden="true">
          <g className="stroke">
            <rect x="70" y="10" width="60" height="30" rx="6" className="fill-soft" />
            <path d="M100 40v20M30 60h140M30 60v18M76 60v18M124 60v18M170 60v18" />
            <rect x="12" y="78" width="36" height="30" rx="5" />
            <rect x="58" y="78" width="36" height="30" rx="5" />
            <rect x="106" y="78" width="36" height="30" rx="5" />
            <rect x="152" y="78" width="36" height="30" rx="5" />
          </g>
        </svg>
      );
    default:
      return null;
  }
};

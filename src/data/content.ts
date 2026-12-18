// Single source of truth for all personal content on the site.
// Edit here instead of hunting through components. The terminal, the
// prerender script (JSON-LD) and every section read from this file.

export const personal = {
  firstName: "SAIM",
  lastName: "ZAIB",
  fullName: "Saim Zaib",
  initials: "SZ",
  role: "DevSecOps Engineer",
  email: "saimzaib.official@gmail.com",
  phone: "+92 300 0264566",
  phoneHref: "+923000264566",
  location: "Islamabad, Pakistan",
  github: "https://github.com/saimcyber",
  linkedin: "https://linkedin.com/in/saimzaib",
  resume: "/Saim_Zaib_DevSecOps_Resume.pdf",
};

/** The hero's one paragraph, next to the headline. */
export const heroText =
  "DevSecOps engineer in Islamabad. DevOps intern at Space Hosting, running 500+ VPS, 200+ dedicated servers and a Kubernetes cluster.";

/** Four facts a recruiter can scan in a few seconds, each one sourced. */
export interface Fact {
  figure: string;
  label: string;
}

export const facts: Fact[] = [
  { figure: "500+", label: "VPS on 9+ KVM nodes run day to day at Space Hosting" },
  { figure: "5", label: "merged pull requests to floci, a 32k-star open-source AWS emulator" },
  { figure: "3 → 0", label: "critical CVEs after the Palisade supply-chain gate" },
  { figure: "800+", label: "applicants from 20 countries. Selected for Positive Hack Camp 2026" },
];

/* ---------------------------------------------------------------- work */

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  stages: string[];
  /** Comma separated. Read by the terminal and by the JSON-LD. */
  tools: string;
  period: string;
  /** Left out for private repositories: no dead links. */
  link?: string;
  live?: string;
  credit?: string;
}

export const projects: Project[] = [
  {
    slug: "palisade",
    name: "Palisade",
    category: "Secure self-hosted LLM platform",
    description:
      "A self-hosted LLM platform that only runs code it can prove is safe. Signed images, per-tenant token budgets and policy checks at admission.",
    stages: ["Commit", "Trivy gate", "Sign + SBOM", "Argo CD", "Kyverno", "vLLM"],
    tools: "vLLM, k3d, Helm, Argo CD, Kyverno, Trivy, cosign, GitHub Actions, Prometheus, Grafana",
    period: "Sep–Nov 2026",
    link: "https://github.com/saimcyber/palisade",
  },
  {
    slug: "securekubeops-pipeline",
    name: "SecureKubeOps Pipeline",
    category: "GitOps CI/CD on Kubernetes",
    description:
      "Two-repo GitOps pipeline. Builds a non-root image, scans it with Trivy and promotes it through dev, staging and prod.",
    stages: ["Commit", "Build", "Scan", "Deploy", "Observe"],
    tools: "GitHub Actions, Docker, Kubernetes, Minikube, Trivy, Prometheus, Grafana",
    period: "Mar 2026",
    link: "https://github.com/saimcyber/SecureKubeOps",
  },
  {
    slug: "stratus-cloud",
    name: "Stratus Cloud",
    category: "Envelope encryption for cloud storage",
    description:
      "Files are encrypted in the browser. A key service wraps each data key, so the storage service only ever sees ciphertext.",
    stages: ["Browser", "KMS", "Vault"],
    tools: "TypeScript, Web Crypto, AES-256-GCM, KMS design",
    period: "Nov 2026",
    link: "https://github.com/saimcyber/stratus-cloud",
    live: "https://stratus-cloud-one.vercel.app",
    credit: "Team of three",
  },
  {
    slug: "aws-cloud-automation",
    name: "AWS in Terraform",
    category: "Infrastructure as Code on AWS",
    description:
      "A VPC with private subnets and NAT, an Auto Scaling group behind an ALB, private RDS, SNS to SQS fan-out and a Python Lambda.",
    stages: ["Terraform", "VPC", "Compute", "Data", "Monitor"],
    tools: "Terraform, EC2, ALB, RDS, Lambda, SNS, SQS, IAM",
    period: "Jan–Feb 2026",
    link: "https://github.com/saimcyber/AWS-Learning-Journey",
  },
  {
    slug: "awarenet-platform",
    name: "AwareNet",
    category: "Containerized microservices",
    description:
      "10+ Python microservices behind one API gateway, with JWT sign-in and role-based access.",
    stages: ["Gateway", "Authenticate", "Authorize", "Services"],
    tools: "Docker, Python, API Gateway, JWT, RBAC",
    period: "Sep–Dec 2025",
  },
];

/** What the featured project proves, one line each. */
export const featuredPoints: { lead: string; text: string }[] = [
  { lead: "No stored secrets.", text: "GitHub OIDC signs in to AWS IAM for each run." },
  { lead: "Signed or rejected.", text: "Keyless cosign signatures and an SBOM on every image. Kyverno turns away anything unsigned." },
  { lead: "Fair use.", text: "Redis-backed token budgets per tenant, behind a default-deny NetworkPolicy." },
  { lead: "Watched.", text: "4 Grafana dashboards, 7 alerts, and chaos and k6 load tests that found 5 bugs." },
];

/* --------------------------------------------------------- open source */

export interface Contribution {
  number: number;
  area: string;
  title: string;
}

export const openSource = {
  project: "floci",
  url: "https://github.com/floci-io/floci",
  summary:
    "floci is a free, open-source emulator for AWS with 32k stars on GitHub. My changes let its services trust a private certificate authority, so EventBridge, SNS and API Gateway can reach endpoints that use one instead of failing the TLS handshake.",
  contributions: [
    { number: 7850, area: "EventBridge", title: "Trust extra CAs for API destinations" },
    { number: 8063, area: "SNS", title: "Trust extra CAs for HTTPS subscriptions" },
    { number: 8285, area: "API Gateway", title: "Trust extra CAs for HTTP and proxy integrations" },
    { number: 8629, area: "Core", title: "Share one extra-CA client and test setup" },
    { number: 8712, area: "API Gateway", title: "Tidy the proxy timeout code" },
  ] as Contribution[],
};

/* ------------------------------------------------------- certifications */

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  /** ISO date for structured data. */
  iso?: string;
  /** A public verification page, or our copy of the certificate. */
  url?: string;
  urlLabel?: "Verify" | "View";
  status?: "in-progress";
  featured?: boolean;
}

export const certifications: Certification[] = [
  { name: "OCI DevOps Professional", issuer: "Oracle", date: "Oct 2025", iso: "2025-10-27", url: "/certs/oci-devops-professional.webp", urlLabel: "View", featured: true },
  { name: "OCI Architect Associate", issuer: "Oracle", date: "Oct 2025", iso: "2025-10-16", url: "/certs/oci-architect-associate.webp", urlLabel: "View", featured: true },
  { name: "Google Cloud Cybersecurity", issuer: "Google Cloud", date: "Nov 2025", iso: "2025-11-29", url: "https://coursera.org/verify/professional-cert/T4Y7YMUC7214", urlLabel: "Verify", featured: true },
  { name: "Offensive Security Explorer", issuer: "CyberED, at Positive Hack Camp", date: "Aug 2026", iso: "2026-08-01", url: "/certs/cybered-offensive-security-explorer.webp", urlLabel: "View", featured: true },
  { name: "AWS Solutions Architect Associate", issuer: "Amazon Web Services", date: "Expected Jan 2027", status: "in-progress", featured: true },
  { name: "ISO/IEC 27001 Information Security Associate", issuer: "SkillFront", date: "Dec 2025", iso: "2025-12-16", url: "/certs/iso-27001-associate.webp", urlLabel: "View" },
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google", date: "Sep 2025", iso: "2025-09-02", url: "https://coursera.org/verify/professional-cert/8F58PKZQDY1M", urlLabel: "Verify" },
  { name: "OCI Foundations Associate", issuer: "Oracle", date: "Sep 2025", iso: "2025-09-27", url: "/certs/oci-foundations-associate.webp", urlLabel: "View" },
  { name: "DevSecOps learning path", issuer: "TryHackMe", date: "Feb 2026", iso: "2026-02-16", url: "/certs/thm-devsecops.webp", urlLabel: "View" },
  { name: "Security Engineer learning path", issuer: "TryHackMe", date: "Feb 2026", iso: "2026-02-04", url: "/certs/thm-security-engineer.webp", urlLabel: "View" },
  { name: "Pre Security learning path", issuer: "TryHackMe", date: "Sep 2024", iso: "2024-09-30", url: "/certs/thm-pre-security.webp", urlLabel: "View" },
  { name: "Introduction to Cloud Security", issuer: "Great Learning", date: "Jul 2024", url: "https://verify.mygreatlearning.com/PMXOOZZS", urlLabel: "Verify" },
  { name: "Introduction to Cyber Security", issuer: "Great Learning", date: "Jul 2024", url: "https://verify.mygreatlearning.com/TSQWWSJN", urlLabel: "Verify" },
];

/* ------------------------------------------------------------ experience */

export interface CareerEntry {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export const careerData: CareerEntry[] = [
  {
    role: "DevOps Engineer Intern",
    organization: "Space Hosting, Italy (remote)",
    period: "Dec 2026 – now",
    description:
      "Run 500+ VPS on 9+ KVM nodes, 200+ dedicated servers and the company Kubernetes cluster. Harden new servers and stop DDoS and brute-force attempts at the firewall.",
  },
  {
    role: "Founding President",
    organization: "AWS Student Builders Community, FAST-NUCES",
    period: "Feb 2026 – now",
    description:
      "Started the campus chapter with AWS approval. Run workshops on AWS, CI/CD and Terraform, and mentor members on Docker and Kubernetes.",
  },
  {
    role: "DevSecOps Officer",
    organization: "Google Developer Groups on Campus, FAST-NUCES",
    period: "Nov 2025 – May 2026",
    description: "Replaced manual deployments with GitHub Actions and Docker pipelines.",
  },
  {
    role: "BS Cyber Security",
    organization: "FAST-NUCES Islamabad",
    period: "2024 – 2028",
    description: "CGPA 3.26 / 4.00.",
  },
];

/** Shown in the experience section, under the jobs. */
export const award = {
  name: "Positive Hack Camp 2026",
  where: "Positive Technologies, Moscow",
  date: "Aug 2026",
  text: "Selected from 800+ applicants across 20 countries for a fully sponsored two-week offensive security intensive.",
};

/* ----------------------------------------------------------------- skills */

/** Read by the terminal's `skills` command. */
export interface SkillCard {
  title: string;
  description: string;
  tags: string[];
}

export const skillCards: SkillCard[] = [
  {
    title: "AUTOMATE",
    description: "Pipelines that take code from commit to production, and the infrastructure they run on.",
    tags: ["Docker", "Kubernetes", "Helm", "Argo CD", "Terraform", "AWS", "GitHub Actions", "Linux", "KVM", "Python", "Bash"],
  },
  {
    title: "SECURE",
    description: "Security that lives inside the pipeline: scan, sign and admit only what passes.",
    tags: ["Trivy", "cosign", "SBOM", "Kyverno", "gitleaks", "Prometheus", "Grafana", "RBAC", "SAST/DAST", "OWASP Top 10"],
  },
];

/* ------------------------------------------------------------------ stack */

/**
 * The tech stack, arranged as the pipeline it actually forms rather than as a
 * flat logo wall. `icon` is a string key that TechStack.tsx maps onto a
 * react-icons/si glyph; a key with no glyph renders as a dot.
 */
export interface StackTool {
  name: string;
  icon: string;
}

export interface StackStage {
  name: string;
  /** One line under the stage name saying what happens here. */
  summary: string;
  tools: StackTool[];
}

export const stackStages: StackStage[] = [
  {
    name: "Source",
    summary: "Version control and review",
    tools: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
  {
    name: "Build",
    summary: "Containerise and automate",
    tools: [
      { name: "Docker", icon: "docker" },
      { name: "GitHub Actions", icon: "actions" },
      { name: "Jenkins", icon: "jenkins" },
    ],
  },
  {
    name: "Secure",
    summary: "Scan and sign before anything ships",
    tools: [
      { name: "Trivy", icon: "trivy" },
      { name: "cosign", icon: "cosign" },
      { name: "SonarQube", icon: "sonarqube" },
    ],
  },
  {
    name: "Ship",
    summary: "Orchestrate and release",
    tools: [
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Helm", icon: "helm" },
      { name: "Argo CD", icon: "argo" },
    ],
  },
  {
    name: "Observe",
    summary: "Measure and alert",
    tools: [
      { name: "Prometheus", icon: "prometheus" },
      { name: "Grafana", icon: "grafana" },
    ],
  },
];

/** Platform tools that underpin every stage rather than belonging to one. */
export const stackFoundation: StackTool[] = [
  { name: "AWS", icon: "aws" },
  { name: "Terraform", icon: "terraform" },
  { name: "Ansible", icon: "ansible" },
  { name: "Linux", icon: "linux" },
  { name: "Nginx", icon: "nginx" },
  { name: "Python", icon: "python" },
];

/* ---------------------------------------------------------------- writing */

export const latestPost = {
  title: "Calls On, Data Off",
  href: "/blog/calls-on-data-off-ajk-mobile-data-shutdown",
  summary:
    "How operators in Azad Kashmir cut mobile data while calls kept working, why SMS kept failing, and how roaming SIMs slip past it.",
  date: "6 December 2026",
  iso: "2026-12-06",
  readTime: "14 min read",
  image: "/images/blog/ajk-shutdown/og-calls-on-data-off.png",
};

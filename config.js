window.SITE = {
  name: "Imad Ibrahim",
  role: "Software Engineer @ NatWest Group",
  tagline: "Cloud | Backend | System Design",
  about: "I build and run cloud-native infrastructure: Kubernetes, GitOps, Terraform and the CI/CD around them. Lately I've been moving services onto GCP, running batch workloads on Airflow, and building AI agents that help debug deployments. I write about what I learn on the way.",
  email: "imadibrahim711@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/126380440?v=4",
  resume: "assets/resume.pdf",
  github: "imdibr",
  hashnode: "imdibr.hashnode.dev",
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com/in/imdibr" },
    { label: "X", url: "https://x.com/imdibrm" }
  ],
  skills: [
    "Java", "Python", "SQL", "C++", "Spring Boot", "Node.js", "Microservices",
    "AWS (EKS, EC2, IAM)", "Google Cloud", "GKE", "Kubernetes", "Helm", "FluxCD", "ArgoCD",
    "Terraform", "Docker", "Jenkins", "GitLab CI", "Apache Airflow", "Prometheus", "Grafana",
    "PostgreSQL", "Oracle", "SQLite", "Linux", "Ansible", "LangGraph", "MCP"
  ],

  experience: [
    {
      company: "NatWest Group", role: "Software Engineer", period: "Jul 2026 – Present", location: "Bengaluru",
      stack: ["GCP", "GKE", "Kubernetes", "OpenShift", "Helm", "FluxCD", "Airflow", "Python", "GitLab", "MCP"],
      points: [
        "Migrated 45+ services from OpenShift to the GCP Kubernetes platform, provisioning environment-specific namespaces.",
        "Implemented GitOps workflows with FluxCD, improving deployment consistency across environments.",
        "Deployed Apache Airflow on GKE to decouple batch processing from monolithic services, moving batch workloads to independent Kubernetes Jobs for better isolation and resilience.",
        "Built an internal Kubernetes environment dashboard (restart metrics, deployment tags, environment metadata) with an MCP-powered AI debugging agent connected to GitLab source and tag-specific pod logs.",
        "Executed 24+ Managed Change Requests and earned ownership of production deployments, shipping changes every 3-4 days."
      ]
    },
    {
      company: "Jar", role: "Software Development Intern", period: "Jan 2026 – Jun 2026", location: "Bengaluru",
      stack: ["Terraform", "EKS", "ArgoCD", "Jenkins", "AWS", "Prometheus", "Grafana"],
      points: [
        "Designed and deployed end-to-end AWS infrastructure for the mutual funds platform with reusable Terraform modules across multiple VPCs.",
        "Provisioned EKS clusters with Terraform, implemented Karpenter autoscaling and deployed Helm charts.",
        "Set up observability with Grafana, Prometheus and Mimir, and centralized logging with the EFK stack."
      ]
    },
    {
      company: "Festo", role: "Software Development Intern", period: "May 2025 – Dec 2025", location: "Bengaluru",
      stack: ["AWS", "Azure", "Terraform", "Python", "CI/CD", "LangGraph"],
      points: [
        "Automated CI/CD pipelines for Terraform-managed infrastructure, cutting manual effort by 66%.",
        "Deployed multi-cloud infrastructure for Festo GPT across AWS and Azure with 99.9% uptime and zero-downtime releases.",
        "Architected a decentralized multi-agent system on LangGraph with fault-tolerant workflows, using SerpAPI for search and MCP for inter-agent communication."
      ]
    }
  ],

  education: {
    school: "Christ University, Bangalore",
    degree: "B.Tech, Information Technology",
    period: "2022 – 2026",
    note: "CGPA 9.58"
  },

  achievements: [
    "Finalist among 260+ teams at the Tamil Nadu Police Hackathon; AdShield was adopted by the DGP Office.",
    "Final year project InternHunt accepted by the university CSE Department for managing placements.",
    "Given total ownership of the new Mutual Funds Platform at Jar."
  ],

  // Fetched directly, so org repos work. Format: "owner/repo".
  featuredRepos: ["dockcd/adshield_tn", "dockcd/InternHunt", "imdibr/k8s_e2e", "dockcd/datagem"],

  // Optional overrides keyed by repo name: description, image, tags
  projectOverrides: {
    "adshield_tn": {
      description: "AI-powered malicious ad detection using NLP and computer vision. 90% detection accuracy with BERT-based analysis. Finalist among 260+ teams; adopted by the DGP Office.",
      tags: ["Puppeteer", "MongoDB", "Hugging Face", "NLP"]
    },
    "k8s_e2e": {
      description: "Cloud-native DevOps platform: Jenkins CI/CD deploying microservices to AWS EKS, Terraform-provisioned VPC/EKS/Jenkins, HPA autoscaling, ALB Ingress, ConfigMaps/Secrets and PVCs.",
      tags: ["AWS EKS", "Terraform", "Jenkins", "Kubernetes", "PostgreSQL"]
    },
    "InternHunt": {
      description: "Placement management platform, accepted by the university CSE Department as a final year project.",
      tags: ["JavaScript"]
    }
  }
};

// ---- v2: AngelList-style layout fields ----
Object.assign(window.SITE, {
  heroLabel: "Software Engineer",
  heroSub: "I build and run cloud-native infrastructure: Kubernetes, GitOps, Terraform and the CI/CD around them. Currently moving services onto GCP at NatWest.",
  trustStat: { value: "45+", label: "services migrated to GKE" },
  metrics: {
    "NatWest Group": { value: "45+",   label: "services migrated from OpenShift to GKE" },
    "Jar":           { value: "0→1",   label: "mutual funds platform on AWS, owned end to end" },
    "Festo":         { value: "99.9%", label: "uptime for Festo GPT across AWS and Azure" }
  },
  mock: {
    eyebrow: "Currently",
    title: "NatWest Group",
    big: [
      { k: "Services migrated", v: "45+", s: "OpenShift → GKE" },
      { k: "Production changes", v: "24+", s: "managed change requests" }
    ],
    small: [ { v: "3", k: "Companies" }, { v: "9.58", k: "CGPA" } ],
    panelTitle: "Stack",
    tiles: [ { k: "Cloud", v: "GCP · AWS" }, { k: "GitOps", v: "FluxCD · ArgoCD" } ],
    panelNote: "Airflow on GKE: batch workloads as Kubernetes Jobs"
  }
});

// ---- v3: personal-portfolio fields ----
// Anything starting with "TODO" shows as a dashed placeholder on localhost and is hidden on the live site.
Object.assign(window.SITE, {
  location: "Bengaluru, India",
  roles: ["cloud infrastructure", "backend systems", "AI agents", "reliable deployments"],
  intro: "I'm a software engineer who likes making infrastructure boring in the best way. Right now I'm moving services onto GCP at NatWest, and I write about what I learn along the way.",
  photo: "assets/photo.jpg",   // ✏️ add your photo here; falls back to your GitHub avatar

  aboutParagraphs: [
    "TODO: a short, personal paragraph. Where you're from, what got you into computers.",
    "TODO: what you enjoy working on, and what you want to do next."
  ],
  facts: [
    { k: "Based in", v: "Bengaluru, India" },
    { k: "Studied", v: "B.Tech IT, Christ University (CGPA 9.58)" },
    { k: "Currently learning", v: "TODO" },
    { k: "Outside of code", v: "TODO" }
  ],
  now: [
    { k: "Building", v: "An internal Kubernetes dashboard with an MCP-powered debugging agent" },
    { k: "Learning", v: "TODO" },
    { k: "Reading", v: "TODO" }
  ],
  certifications: [
    // ✏️ e.g. { name: "AWS Certified Solutions Architect", issuer: "AWS", year: "2026" }
  ],
  skillGroups: [
    { title: "Languages", items: ["Java", "Python", "SQL", "C++"] },
    { title: "Backend", items: ["Spring Boot", "Node.js", "REST APIs", "Microservices"] },
    { title: "Cloud & DevOps", items: ["AWS (EKS, EC2, IAM)", "Google Cloud (GKE)", "Kubernetes", "Helm", "Terraform", "Docker", "Jenkins", "GitLab CI", "FluxCD", "ArgoCD", "Apache Airflow", "Ansible", "Linux"] },
    { title: "Observability", items: ["Prometheus", "Grafana", "Mimir", "EFK stack"] },
    { title: "Databases", items: ["PostgreSQL", "Oracle", "SQLite", "MongoDB"] },
    { title: "AI & Agents", items: ["LangGraph", "MCP", "Multi-agent systems", "Hugging Face"] }
  ],
  badges: { "NatWest Group": "45+ services migrated", "Jar": "Owned the platform", "Festo": "99.9% uptime" },

  // Shown instantly, then replaced by live Hashnode data. Update when you publish.
  fallbackPosts: [
    { title: "My Two Cents After Deploying to EKS — What Terraform Actually Teaches You",
      brief: "So in my first month of internship, I got handed this project straightaway: deploy a simple full-stack application on EKS using Terraform.",
      url: "https://imdibr.hashnode.dev/my-two-cents-after-deploying-to-eks-what-terraform-actually-teaches-you",
      publishedAt: "2026-04-07", readTimeInMinutes: 5 },
    { title: "Deploying on AWS EKS with Terraform, Jenkins & Kubernetes",
      url: "https://imdibr.hashnode.dev/deploying-on-aws-eks-with-terraform-jenkins-kubernetes",
      publishedAt: "2026-04-07", readTimeInMinutes: 9 },
    { title: "Why Google Disabled io_uring",
      url: "https://imdibr.hashnode.dev/why-google-disabled-iouring",
      publishedAt: "2025-11-05", readTimeInMinutes: 6 }
  ]
});

// project titles + screenshot slots (✏️ drop PNGs into assets/projects/)
(function () {
  const po = window.SITE.projectOverrides = window.SITE.projectOverrides || {};
  po.adshield_tn = Object.assign(po.adshield_tn || {}, { title: "AdShield", image: "assets/projects/adshield.png" });
  po.k8s_e2e     = Object.assign(po.k8s_e2e || {},     { title: "Cloud-Native DevOps Platform", image: "assets/projects/devops-platform.png" });
  po.InternHunt  = Object.assign(po.InternHunt || {},  { title: "InternHunt", image: "assets/projects/internhunt.png" });
  po.datagem     = Object.assign(po.datagem || {},     { title: "datagem", image: "assets/projects/datagem.png" });
})();

// ---- v3.1: filled-in profile (overrides the earlier TODO placeholders) ----
Object.assign(window.SITE, {
  aboutParagraphs: [
    "I'm a software engineer in Bengaluru working on cloud and platform engineering. I went from internships at Festo and Jar to a full-time role at NatWest Group, where I'm migrating services onto GCP.",
    "I enjoy multi-cloud deployments, Terraform and CI/CD."
  ],
  quote: { text: "One must imagine Sisyphus happy.", by: "Albert Camus, The Myth of Sisyphus" },
  facts: [
    { k: "Based in", v: "Bengaluru, India" },
    { k: "Studied", v: "B.Tech IT, Christ University (CGPA 9.58)" },
    { k: "Outside of code", v: "Frugal backpacking and reading Albert Camus" },
    { k: "Follows", v: "Aerospace and motorsport" }
  ],
  now: [
    { k: "Building", v: "An internal Kubernetes dashboard with an MCP-powered debugging agent" },
    { k: "Learning", v: "Apache Airflow" },
    { k: "Reading", v: "AI in the Cloud: Transforming Big Data Storage and Analysis",
      url: "https://www.researchgate.net/publication/387140435_AI_in_the_Cloud_Transforming_Big_Data_Storage_and_Analysis" }
  ],
  certifications: [
    { name: "GitHub Foundations", issuer: "GitHub", url: "https://www.credly.com/badges/403be9ad-5019-49f3-abfa-1adad25de486" }
  ]
});

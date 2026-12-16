// Central place for all portfolio copy — edit here, nothing else needs to change.

export const profile = {
  name: "Suraj Das",
  role: "Application Engineer",
  location: "Kolkata, India",
  email: "info@sdas.dev",
  phone: "+91 6291152021",
  github: "https://github.com/surajfeb14",
  linkedin: "https://www.linkedin.com/in/sdasdev",
  site: "https://sdas.dev",
  resumeUrl: "/resume.pdf",
  tagline: "I automate the slow, manual work behind healthcare software delivery.",
  subTagline:
    "Application Engineer at Clinisys, working across the Atlas and CLS laboratory platforms. Most recently delivered a CMS-compliant upgrade to 160 client labs — and I train the engineers who join the team after me.",
};

// Every figure below is drawn from documented performance reviews.
export const stats = [
  { value: 160, suffix: "", label: "Client labs served by the Atlas ABN upgrade I delivered" },
  { value: 200, suffix: "+", label: "Regulated ABN formats built and validated" },
  {
    value: 50,
    suffix: "%",
    label: "Effort saved on first-draft report work, using RAG",
  },
  { value: 3, suffix: "+ yrs", label: "Building healthcare laboratory software" },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "Python", "JavaScript", "SQL (Oracle)", "PL/SQL", "Bash", "HTML/CSS"],
  },
  {
    label: "Healthcare & Compliance",
    items: [
      "Clinisys Atlas",
      "Clinisys CLS",
      "LIMS",
      "HL7 Integration",
      "HIPAA",
      "GDPR",
      "CMS Guidelines",
    ],
  },
  {
    label: "Reporting & Data",
    items: ["Telerik Reporting", "SSRS", "Output Formats", "UDF Forms", "SQL Tuning"],
  },
  {
    label: "Frameworks & Web",
    items: ["React", "Node.js", "REST APIs", "Material UI", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Cloud & Platforms",
    items: [
      "Azure (AZ-900)",
      "Azure Container Apps",
      "Azure DevOps CI/CD",
      "Cosmos DB",
      "Red Hat Linux",
      "Docker",
      "Git",
    ],
  },
  {
    label: "AI & Agents",
    items: [
      "RAG",
      "Azure AI Search",
      "Knowledge base design",
      "Claude Code",
      "GitHub Copilot",
      "LLM code review & validation",
      "AI-assisted automation",
    ],
  },
];

export const agents = [
  {
    title: "Report Repository AI Agent",
    year: "2026",
    status: "In production",
    tags: ["RAG", "Azure AI Search", "Node.js", "Python", "React", "Cosmos DB"],
    stat: { value: "Up to 50%", label: "less time to a first draft" },
    problem:
      "Every new report design or modification request started from zero — even when something very close to it had already been built, validated and delivered. That knowledge stayed locked inside closed cases where nobody could reach it.",
    approach:
      "Coordinated a three-person team to build a retrieval-augmented agent over the team's own delivered work: Node.js and Python REST APIs, Azure AI Search for retrieval, Cosmos DB for storage and a React front end, with local pattern-matching rules validating results before an engineer sees them.",
    result:
      "Cuts up to 50% of the time to a first draft. Every case closed and delivered feeds back into the knowledge base, so the saving compounds as the team keeps using it. Running in production, shipped through Azure DevOps CI/CD onto Azure Container Apps.",
  },
];

export const projects = [
  {
    title: "Atlas ABN Upgrade",
    year: "2026",
    tags: ["Release Management", "CMS Compliance", "Automation", "Healthcare"],
    stat: { value: "160 labs", label: "across 200+ regulated formats" },
    problem:
      "A regulatory upgrade to Atlas had to reach 160 client laboratories across more than 200 ABN formats, in strict compliance with CMS guidelines — on a timeline that had already been accelerated.",
    approach:
      "Owned planning, coordination and deployment end to end, then built custom AI-assisted automation scripts to handle the repetitive pattern-matching and format work that dominated the release.",
    result:
      "Every high-priority component landed inside the deadline with minimal rework, and the deployment process itself went from taking weeks to taking hours.",
  },
  {
    title: "Atlas Interface Data Parser",
    year: "2025",
    tags: ["Python", "Tooling", "Pre-upgrade Automation"],
    stat: null,
    problem:
      "Identifying interface types during pre-upgrade was a manual inspection step that quietly added time to every single client upgrade.",
    approach:
      "Designed and built the parser backend to read interface data and classify types automatically, turning a judgement-heavy manual task into a repeatable one.",
    result:
      "Cut the time needed to identify interface types during pre-upgrade, removing a recurring bottleneck from the upgrade pipeline.",
  },
  {
    title: "Services Hub — Unified Internal Platform",
    year: "2026",
    tags: ["React", "Node.js", "Internal Tooling", "In progress"],
    stat: null,
    problem:
      "The team's tools, utilities, automation scripts, dashboards and known-issue repositories were scattered across different places, so knowledge and tooling were hard to find and easy to duplicate.",
    approach:
      "Leading the end-to-end design and build of Services Hub, a single platform that consolidates all of it — taking the initiative from prototype through to a formal business case for senior management.",
    result:
      "Prototype in active development, with a proposal going to leadership to adopt it as the team's default toolset.",
  },
];

export const experience = [
  {
    role: "Application Engineer",
    company: "Clinisys (India) Pvt. Ltd.",
    period: "2026 — Present",
    bullets: [
      "Planned, coordinated and deployed the business-critical Atlas ABN upgrade in strict compliance with CMS guidelines — delivering to 160 client laboratories across 200+ regulated formats on an accelerated timeline with minimal rework",
      "Coordinated a three-person team to design and ship the Report Repository AI Agent — a RAG system on Azure AI Search and Cosmos DB that reuses the team's delivered work, cutting up to 50% of the time to a first draft and improving with every case closed",
      "Integrated AI tooling into daily delivery workflows and built custom automation scripts for large-scale projects, compressing a deployment process that previously took weeks down to hours",
      "Leading development of Services Hub, a unified internal platform consolidating the team's tools, automation scripts, dashboards and known-issue repositories, including the business case to senior management",
      "Introduced a formal requirements intake process for CLS reporting to eliminate scope creep and reduce post-delivery rework",
      "Run Atlas and CLS training sessions and mentor new engineers through onboarding to get them productive faster",
    ],
  },
  {
    role: "Associate Application Engineer",
    company: "Clinisys (India) Pvt. Ltd.",
    period: "2023 — 2026",
    bullets: [
      "Became the team's go-to engineer for complex Atlas output-format issues on heavily customised client workflows, consistently resolving escalated client concerns",
      "Mastered the Telerik reporting tool and began independently delivering complex, error-free production-ready client reports — a goal originally set by management",
      "Built the Atlas Interface Data Parser, reducing the time required to identify interface types during pre-upgrade",
      "Stepped into a critical WorldCare project for the North America team at short notice, training up quickly to deliver UDF forms within a tight timeline",
      "Formalised documentation for recurring Atlas output-format issues and ran knowledge-transfer sessions that upskilled the team and cut repeat debugging time",
    ],
  },
  {
    role: "Associate Client Support Engineer (Intern)",
    company: "Clinisys (India) Pvt. Ltd.",
    period: "2022 — 2023 · 6-month internship",
    bullets: [
      "Completed full product, customer service and compliance training including HIPAA and GDPR",
      "Earned the Microsoft AZ-900 certification, supporting the organisation's strategic move to cloud",
      "Took ownership and accountability for client-facing cases and escalations, joining client calls to resolve issues directly",
      "Converted to a permanent engineering role at the end of the six-month internship",
    ],
  },
];

// Paraphrased from recurring themes across manager and self performance reviews.
export const principles = [
  {
    title: "I take work end to end",
    body: "Planning, coordination, deployment — including regulated releases where the deadline and the compliance bar are both non-negotiable. Ownership and follow-through are what my managers have consistently said they rely on.",
  },
  {
    title: "I teach what I learn",
    body: "I run Atlas and CLS training sessions, mentor new joiners through onboarding, and write up recurring issues so nobody on the team has to solve the same problem twice.",
  },
  {
    title: "I step up when it's urgent",
    body: "When another region needed cover on a critical project at short notice, I trained up fast and delivered inside the timeline. Escalations and client calls are where I do some of my best work.",
  },
  {
    title: "I fix the process, not just the ticket",
    body: "Requirement intake sheets, acceptance criteria, standardised documentation. I would rather remove a whole category of problem than keep firefighting the same one.",
  },
];

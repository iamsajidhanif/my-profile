/**
 * Portfolio Data — Single source of truth.
 * Resume facts are taken directly from Muhammad Sajid's resume.
 *
 * NOTE: The PROJECTS array below contains DUMMY placeholder entries.
 * Replace each object's title, description, tags, highlights, liveUrl,
 * and repoUrl with your real projects whenever you're ready!
 */

window.PORTFOLIO_DATA = {
  roles: [
    "Full Stack Engineer (MERN Stack)",
    "Certified Cloud Native Developer",
    "Enterprise ERP & IT Operations Lead",
  ],

  skills: [
    // Frontend
    {
      name: "HTML & CSS",
      category: "frontend",
      group: "Core Technical",
      note: "Semantic markup & responsive layouts",
    },
    {
      name: "JavaScript",
      category: "frontend",
      group: "Core Technical",
      note: "Modern client & server scripting",
    },
    {
      name: "ES6",
      category: "frontend",
      group: "Core Technical",
      note: "Async/await, modules & modern syntax",
    },
    {
      name: "TypeScript",
      category: "frontend",
      group: "Core Technical",
      note: "Type-safe full stack development",
    },
    {
      name: "React.js",
      category: "frontend",
      group: "Core Technical",
      note: "Component-driven UI engineering",
    },
    {
      name: "Next.js",
      category: "frontend",
      group: "Core Technical",
      note: "App Router, SSR & full stack React",
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      group: "Core Technical",
      note: "Utility-first design systems",
    },

    // Backend & Tooling
    {
      name: "Node.js",
      category: "backend",
      group: "Core Technical",
      note: "Event-driven server runtime",
    },
    {
      name: "Express.js",
      category: "backend",
      group: "Core Technical",
      note: "REST APIs & middleware architecture",
    },
    {
      name: "MongoDB",
      category: "backend",
      group: "Core Technical",
      note: "Document database & schema modeling",
    },
    {
      name: "Git & GitHub",
      category: "backend",
      group: "Core Technical",
      note: "Version control & collaborative workflows",
    },
    {
      name: "NPM & NVM",
      category: "backend",
      group: "Core Technical",
      note: "Package & Node version management",
    },

    // Cloud & DevOps
    {
      name: "Linux",
      category: "cloud",
      group: "Core Technical",
      note: "CLI, servers & deployment environments",
    },
    {
      name: "Docker",
      category: "cloud",
      group: "Core Technical",
      note: "Containerized builds & reproducible apps",
    },
    {
      name: "Kubernetes",
      category: "cloud",
      group: "Core Technical",
      note: "Container orchestration & scaling",
    },
    {
      name: "AWS",
      category: "cloud",
      group: "Core Technical",
      note: "Cloud infrastructure & services",
    },

    // AI & Agentic Track (Currently Enrolled)
    {
      name: "Python",
      category: "ai",
      group: "Agentic AI Track",
      note: "Currently studying · PIAIC program",
      learning: true,
    },
    {
      name: "OpenAI Agents SDK",
      category: "ai",
      group: "Agentic AI Track",
      note: "Currently studying · Autonomous agents",
      learning: true,
    },
    {
      name: "Microsoft AutoGen",
      category: "ai",
      group: "Agentic AI Track",
      note: "Currently studying · Multi-agent systems",
      learning: true,
    },
    {
      name: "LangGraph Cloud",
      category: "ai",
      group: "Agentic AI Track",
      note: "Currently studying · Agentic workflows",
      learning: true,
    },
    {
      name: "AgentOps",
      category: "ai",
      group: "Agentic AI Track",
      note: "Currently studying · Cloud-native AI ops",
      learning: true,
    },
    {
      name: "Knowledge Graphs",
      category: "ai",
      group: "Agentic AI Track",
      note: "Currently studying · Contextual reasoning",
      learning: true,
    },

    // Additional Skills
    {
      name: "WordPress",
      category: "additional",
      group: "Additional Skills",
      note: "CMS customization & site management",
    },
    {
      name: "E-Commerce Management",
      category: "additional",
      group: "Additional Skills",
      note: "Online store operations & workflows",
    },
    {
      name: "SEO (Search Engine Optimization)",
      category: "additional",
      group: "Additional Skills",
      note: "On-page, technical & organic growth",
    },
    {
      name: "Digital Marketing",
      category: "additional",
      group: "Additional Skills",
      note: "Campaign strategy & online reach",
    },
    {
      name: "Graphic Design",
      category: "additional",
      group: "Additional Skills",
      note: "Visual assets & brand communication",
    },

    // Interpersonal Skills
    {
      name: "Strong Interpersonal Communication Skills",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Quick Learner and Hard Worker",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Strong Planning and Analytical Skills",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Team & Independent Contributor",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Administrative Experience",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Empathy and Conflict Management",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Leadership Skills",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
    {
      name: "Organizational Skills",
      category: "interpersonal",
      group: "Interpersonal Skills",
    },
  ],

  /**
   * DUMMY PROJECTS — Replace freely with your real projects!
   * Categories supported: "fullstack" | "cloud" | "ai" | "enterprise"
   */
  projects: [
    {
      id: "novaflow-workspace",
      title: "NovaFlow Task Suite",
      category: "fullstack",
      categoryLabel: "Full Stack (MERN)",
      year: "2026",
      accent: "#4F46E5",
      pattern: "board",
      shortDesc:
        "A collaborative Kanban and sprint tracking web application with role-based workspaces, activity timelines, and RESTful API integration.",
      fullDesc:
        "Placeholder full-stack project demonstrating a modern MERN architecture. Designed for teams to organize sprints, assign tasks, filter priorities, and monitor delivery progress in real time through a clean, responsive dashboard.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      highlights: [
        "JWT-based authentication layout with role permissions",
        "Responsive Kanban board with status filtering & search",
        "REST API structure using Express.js and MongoDB schemas",
        "Dark/light interface ready for production customization",
      ],
      liveUrl: "https://github.com/iamsajidhanif",
      repoUrl: "https://github.com/iamsajidhanif",
    },
    {
      id: "cloudpulse-monitor",
      title: "CloudPulse Deploy Hub",
      category: "cloud",
      categoryLabel: "Cloud Native",
      year: "2025",
      accent: "#0D9488",
      pattern: "cluster",
      shortDesc:
        "Container orchestration and service health dashboard concept built around Dockerized microservices, Kubernetes pods, and AWS deployment pipelines.",
      fullDesc:
        "Placeholder cloud-native project layout highlighting DevOps and observability workflows. Replace this entry with your own Docker, Kubernetes, or AWS deployment project and live links.",
      tags: ["Docker", "Kubernetes", "AWS", "Linux", "Next.js"],
      highlights: [
        "Cluster health & pod readiness overview layout",
        "Multi-stage Dockerfile and Compose environment structure",
        "CI/CD pipeline status cards and log viewer concept",
        "Designed to showcase cloud-native deployment expertise",
      ],
      liveUrl: "https://github.com/iamsajidhanif",
      repoUrl: "https://github.com/iamsajidhanif",
    },
    {
      id: "agentgrid-orchestrator",
      title: "AgentGrid Workflow Studio",
      category: "ai",
      categoryLabel: "Agentic AI",
      year: "2026",
      accent: "#7C3AED",
      pattern: "graph",
      shortDesc:
        "Multi-agent task orchestration concept combining tool-calling agents, human-in-the-loop checkpoints, and structured execution traces.",
      fullDesc:
        "Placeholder Agentic AI showcase aligned with your ongoing Certified Agentic and Robotic AI Engineer track. Swap this out with your real OpenAI Agents SDK, AutoGen, or LangGraph Cloud builds.",
      tags: ["Python", "OpenAI Agents SDK", "LangGraph Cloud", "AutoGen"],
      highlights: [
        "Multi-step agent routing and tool execution timeline",
        "Structured state graph visualization concept",
        "Evaluation metrics and AgentOps monitoring placeholder",
        "Built for future replacement with live GitHub repos",
      ],
      liveUrl: "https://github.com/iamsajidhanif",
      repoUrl: "https://github.com/iamsajidhanif",
    },
    {
      id: "ledgercore-erp",
      title: "LedgerCore ERP Portal",
      category: "enterprise",
      categoryLabel: "Enterprise / ERP",
      year: "2025",
      accent: "#2563EB",
      pattern: "metrics",
      shortDesc:
        "Modernized internal operations portal concept inspired by enterprise HRM, inventory tracking, and departmental request workflows.",
      fullDesc:
        "Placeholder enterprise UI inspired by large-scale organizational ERP suites. Features clean data tables, approval queues, and reporting summaries—ready to be swapped with a personal case study or open-source ERP module.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
      highlights: [
        "Modular navigation for HRM, Inventory, and Support requests",
        "Searchable records table with quick status badges",
        "Executive KPI summary widgets for operational tracking",
        "Clean print-friendly reporting layout concept",
      ],
      liveUrl: "https://github.com/iamsajidhanif",
      repoUrl: "https://github.com/iamsajidhanif",
    },
    {
      id: "shopforge-commerce",
      title: "ShopForge Storefront",
      category: "fullstack",
      categoryLabel: "Full Stack (MERN)",
      year: "2025",
      accent: "#EA580C",
      pattern: "store",
      shortDesc:
        "Responsive e-commerce storefront and product management layout built with SEO-friendly pages, cart state, and streamlined checkout UX.",
      fullDesc:
        "Placeholder full-stack commerce project combining MERN engineering with e-commerce management and SEO best practices. Replace with your own storefront or client demo anytime.",
      tags: ["Next.js", "React.js", "MongoDB", "SEO", "Tailwind CSS"],
      highlights: [
        "Category filtering, search, and product detail views",
        "Persistent shopping cart and order summary drawer",
        "Admin inventory panel layout placeholder",
        "SEO metadata structure and fast responsive assets",
      ],
      liveUrl: "https://github.com/iamsajidhanif",
      repoUrl: "https://github.com/iamsajidhanif",
    },
    {
      id: "documind-graph",
      title: "DocuMind Knowledge Base",
      category: "ai",
      categoryLabel: "Agentic AI",
      year: "2026",
      accent: "#059669",
      pattern: "nodes",
      shortDesc:
        "Context-aware research assistant concept using knowledge graph linking and semantic retrieval for faster technical documentation lookups.",
      fullDesc:
        "Placeholder AI knowledge retrieval showcase reflecting ongoing study in knowledge graphs and autonomous reasoning workflows. Update with your real demo, screenshots, and architecture notes later.",
      tags: ["Python", "Knowledge Graphs", "TypeScript", "React.js"],
      highlights: [
        "Entity-relationship graph preview layout",
        "Source-grounded answer panel with citation slots",
        "Fast document tagging and collection filtering",
        "Ready to link to a deployed demo & repository",
      ],
      liveUrl: "https://github.com/iamsajidhanif",
      repoUrl: "https://github.com/iamsajidhanif",
    },
  ],

  certifications: [
    {
      date: "APR 2025 – TO DATE",
      title: "Certified Agentic and Robotic AI Engineer",
      issuer:
        "PIAIC (Presidential Initiative for Artificial Intelligence & Computing) — Karachi",
      duration: "In Progress",
      category: "tech",
      inProgress: true,
    },
    {
      date: "JUN 2022 – JUN 2024",
      title: "Certified Cloud Native Developer",
      issuer:
        "PIAIC (Presidential Initiative for Artificial Intelligence & Computing) — Karachi",
      duration: "2 Years",
      category: "tech",
      inProgress: false,
    },
    {
      date: "OCT 2022 – OCT 2023",
      title: "Advance Digital Marketing Training Program",
      issuer: "IDMPAKISTAN (Institute of Digital Marketing Pakistan)",
      duration: "1 Year",
      category: "digital",
      inProgress: false,
    },
    {
      date: "FEB 2021 – MAY 2021",
      title: "E-Commerce Management",
      issuer:
        "DigiSkills Training Program — Executed by Virtual University of Pakistan",
      duration: "3 Months",
      category: "digital",
      inProgress: false,
    },
    {
      date: "FEB 2021 – MAY 2021",
      title: "SEO (Search Engine Optimization)",
      issuer:
        "DigiSkills Training Program — Executed by Virtual University of Pakistan",
      duration: "3 Months",
      category: "digital",
      inProgress: false,
    },
    {
      date: "OCT 2020 – JAN 2021",
      title: "WordPress",
      issuer:
        "DigiSkills Training Program — Executed by Virtual University of Pakistan",
      duration: "3 Months",
      category: "digital",
      inProgress: false,
    },
    {
      date: "OCT 2020 – JAN 2021",
      title: "Digital Marketing",
      issuer:
        "DigiSkills Training Program — Executed by Virtual University of Pakistan",
      duration: "3 Months",
      category: "digital",
      inProgress: false,
    },
    {
      date: "MAY 2020 – AUG 2020",
      title: "Graphic Design",
      issuer:
        "DigiSkills Training Program — Executed by Virtual University of Pakistan",
      duration: "3 Months",
      category: "digital",
      inProgress: false,
    },
  ],
};

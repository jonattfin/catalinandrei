export const experience = [
  {
    company: "Independent",
    role: "Independent Software Engineer",
    period: "2026",
    shortPeriod: "JUN — NOW",
    location: "Remote",
    description:
      "Working independently to validate small product ideas. I own the architecture and product ideas; AI is my primary implementation accelerator.",
    highlights: [
      "Architecture and product direction",
      "Rapid product experimentation",
      "AI-assisted implementation",
      "Problem discovery and validation",
    ],
    projects: [
      {
        title: "Book Nook",
        description:
          "A focused marketplace prototype for discovering and trading second-hand books.",
        technologies: ["Next.js", "C#", "PostgreSQL"],
        screenshots: [
          "/book-nook.svg",
          "/book-nook-alt.svg",
          "/project-placeholder-1.svg",
        ],
        repoUrl: "https://github.com/jonattfin/booknook",
      },
      {
        title: "Small ideas lab",
        description:
          "A collection of lightweight experiments used to test product concepts and technical approaches.",
        technologies: ["React", "TypeScript", "AI tools"],
        screenshots: [
          "/project-placeholder-1.svg",
          "/project-placeholder-1-alt.svg",
          "/project-placeholder-2.svg",
        ],
        repoUrl: "https://github.com/jonattfin/pentafocus",
      },
    ],
  },
  {
    company: "rinf.tech",
    role: "Full Stack Engineer",
    period: "2026",
    shortPeriod: "MAR — MAY",
    location: "Cluj, Romania",
    description:
      "Diagnosed and resolved critical client- and server-side performance bottlenecks across modern JavaScript/TypeScript and .NET applications.",
    highlights: [
      "Frontend and backend performance diagnostics",
      "JavaScript, TypeScript, and .NET bottlenecks",
      "Fast-paced Kanban delivery",
    ],
    projects: [
      {
        title: "Application performance work",
        description:
          "Diagnosed slow paths across client and server code and delivered targeted performance improvements.",
        technologies: ["JavaScript", "TypeScript", ".NET"],
        screenshots: [
          "/project-placeholder-2.svg",
          "/project-placeholder-2-alt.svg",
          "/project-placeholder-1.svg",
        ],
        repoUrl: "https://github.com/jonattfin/catalinandrei",
      },
    ],
  },
  {
    company: "CREATEQ",
    role: "Full Stack Engineer",
    period: "2023 — 2025",
    shortPeriod: "MAY — JUN",
    location: "Iași, Romania",
    description:
      "Designed autonomous frontend systems and connected them to distributed, event-driven backend platforms.",
    highlights: [
      "Micro-frontends with React and Next.js",
      "Apollo GraphQL and Styled Components",
      "Jest testing, Kafka, .NET Core, and PostgreSQL",
      "AWS, CircleCI, and ArgoCD delivery",
    ],
    projects: [
      {
        title: "Autonomous frontend platform",
        description:
          "Designed micro-frontend experiences and connected them to distributed application services.",
        technologies: ["React", "Next.js", "Apollo GraphQL"],
        screenshots: [
          "/project-placeholder-1-alt.svg",
          "/project-placeholder-2.svg",
          "/project-placeholder-2-alt.svg",
        ],
        repoUrl: "https://github.com/jonattfin/ecosia",
      },
      {
        title: "Event-driven integration",
        description:
          "Worked across event-based services and operational delivery pipelines.",
        technologies: ["Kafka", ".NET Core", "PostgreSQL"],
        screenshots: [
          "/project-placeholder-2.svg",
          "/project-placeholder-1.svg",
          "/project-placeholder-1-alt.svg",
        ],
        repoUrl: "https://github.com/jonattfin/ecosia-api",
      },
    ],
  },
  {
    company: "Steelcase",
    role: "Software Engineer",
    period: "2019 — 2022",
    shortPeriod: "JUN — JUL",
    location: "Cluj-Napoca, Romania",
    description:
      "Maintained cloud-hosted applications and microservices while improving containerization and operational visibility.",
    highlights: [
      ".NET Core microservices on Microsoft Azure",
      "Docker and Kubernetes environments",
      "Serilog, Datadog, and Azure DevOps",
    ],
    projects: [
      {
        title: "Cloud application operations",
        description:
          "Maintained cloud-hosted applications and microservices with a focus on reliability and observability.",
        technologies: ["Azure", ".NET Core", "Kubernetes"],
        screenshots: [
          "/project-placeholder-2-alt.svg",
          "/project-placeholder-1.svg",
          "/project-placeholder-2.svg",
        ],
        repoUrl: "https://github.com/jonattfin/spot-that-fire-v3",
      },
    ],
  },
  {
    company: "Accenture",
    role: "Software Engineer",
    period: "2015 — 2019",
    shortPeriod: "JUL — JUN",
    location: "Cluj, Romania",
    description:
      "Built full-stack applications and established frontend testing practices across modern JavaScript systems.",
    highlights: [
      "React, Redux, ES6+, and Webpack",
      "Express.js and Node.js",
      "Jest, Jasmine, Chai, and snapshot testing",
    ],
    projects: [
      {
        title: "Enterprise full-stack applications",
        description:
          "Built user-facing React applications backed by Node.js services and reusable frontend architecture.",
        technologies: ["React", "Redux", "Node.js"],
        screenshots: [
          "/project-placeholder-1.svg",
          "/project-placeholder-2.svg",
          "/project-placeholder-1-alt.svg",
        ],
        repoUrl: "https://github.com/jonattfin/cleanair-web-react",
      },
      {
        title: "Frontend testing foundation",
        description:
          "Established unit and snapshot testing patterns for maintainable JavaScript applications.",
        technologies: ["Jest", "Jasmine", "Webpack"],
        screenshots: [
          "/project-placeholder-2-alt.svg",
          "/project-placeholder-1-alt.svg",
          "/project-placeholder-1.svg",
        ],
        repoUrl: "https://github.com/jonattfin/cleanair-api",
      },
    ],
  },
] as const;

export const systems = [
  { label: "Interfaces", value: "React / Next.js" },
  { label: "Services", value: ".NET Core / C#" },
  { label: "Data", value: "PostgreSQL / ORM" },
  { label: "Events", value: "Kafka / GraphQL" },
  { label: "Runtime", value: "Docker / Kubernetes" },
  { label: "Cloud", value: "Azure / AWS" },
] as const;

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
        title: "Market Wizard Prototype",
        description:
          "A prototype for understanding market trends and making informed decisions.",
        technologies: ["Aspire.NET", "Next.js", "C#", "GraphQL", "Redis", "PostgreSQL", "AI tools"],
        architecture: `flowchart LR
  U[Investors] --> W[Next.js Frontend]
  W --> G[GraphQL /api/graphql]
  G --> S[ASP.NET Modular Server]
  S --> M[Market, Catalog, Workspace, Sentiment]
  M --> R[(Redis Cache)]
  M --> P[(PostgreSQL)]
  M --> X[Market and Sentiment Sources]
  A[.NET Aspire] -.-> W
  A -.-> S
  A -.-> P
  A -.-> R`,
        repoUrl: "https://github.com/jonattfin/marketwizard",
      },
      {
        title: "Book Nook Prototype",
        description:
          "A focused marketplace prototype for discovering and trading second-hand books.",
        technologies: ["Aspire.NET", "Next.js", "C#", "GraphQL", "PostgreSQL", "AI tools"],
        architecture: `flowchart LR
  U[Readers and Sellers] --> W[Next.js Marketplace]
  W --> G[Hot Chocolate GraphQL]
  G --> S[BookNookStore]
  S --> D[(EF In-Memory Store)]
  W --> C[Local Cart State]
  A[.NET Aspire] -.-> W
  A -.-> G
  A -.-> P[(PostgreSQL Provisioned)]`,
        repoUrl: "https://github.com/jonattfin/booknook",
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
    projects: [],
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
        title: "Energy Platform Rebuild",
        description:
          "Rebuilt the energy platform around independent microfrontend experiences and distributed C# services.",
        technologies: ["Next.js", "Microfrontends", "Hive Gateway", "C#", "Kafka", "Redis", "PostgreSQL", "MongoDB"],
        architecture: `flowchart LR
  U[Platform Users] --> N[Next.js Shell]

  subgraph FE[Next.js Microfrontend Stacks]
    M1[Energy Dashboard]
    M2[Operations Console]
    M3[Account Portal]
  end

  N --> M1
  N --> M2
  N --> M3

  M1 --> H[Hive Gateway]
  M2 --> H
  M3 --> H

  subgraph S1[Energy Microservice Stack]
    A1[C# Energy API] --> D1[(PostgreSQL)]
  end

  subgraph S2[Operations Microservice Stack]
    A2[C# Operations API] --> D2[(MongoDB)]
  end

  subgraph S3[Account Microservice Stack]
    A3[C# Account API] --> D3[(PostgreSQL)]
  end

  H --> A1
  H --> A2
  H --> A3

  K[(Kafka)]
  A1 --> K
  A2 --> K
  A3 --> K
  K --> A1
  K --> A2
  K --> A3

  A1 --> R[(Redis)]
  A2 --> R
  A3 --> R`,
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
    projects: [],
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
    projects: [],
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

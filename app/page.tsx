"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  Heading,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";

const experience = [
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
];

const systems = [
  { label: "Interfaces", value: "React / Next.js" },
  { label: "Services", value: ".NET Core / C#" },
  { label: "Data", value: "PostgreSQL / ORM" },
  { label: "Events", value: "Kafka / GraphQL" },
  { label: "Runtime", value: "Docker / Kubernetes" },
  { label: "Cloud", value: "Azure / AWS" },
];

function CareerProject({
  project,
}: {
  project: (typeof experience)[number]["projects"][number];
}) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  const showPrevious = () =>
    setActiveScreenshot((current) =>
      current === 0 ? project.screenshots.length - 1 : current - 1,
    );

  const showNext = () =>
    setActiveScreenshot((current) =>
      (current + 1) % project.screenshots.length,
    );

  return (
    <Box
      border="1px solid var(--line)"
      rounded="sm"
      bg="var(--page)"
      overflow="hidden"
    >
      <Box position="relative" aspectRatio="16 / 9" bg="var(--panel)" overflow="hidden">
        {project.screenshots.map((screenshot, screenshotIndex) => (
          [screenshot, screenshot.replace(".svg", "-light.svg")].map(
            (preview, previewIndex) => (
              <Image
                key={`${preview}-${previewIndex}`}
                className={previewIndex === 0 ? "project-dark-preview" : "project-light-preview"}
                src={preview}
                alt={`${project.title} preview ${screenshotIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 760px"
                loading={activeScreenshot === screenshotIndex ? "eager" : "lazy"}
                style={{
                  objectFit: "cover",
                  opacity: activeScreenshot === screenshotIndex ? 1 : 0,
                  transition: "opacity 220ms ease",
                }}
              />
            ),
          )
        ))}
        <Flex
          position="absolute"
          right={3}
          bottom={3}
          align="center"
          gap={1.5}
          p={1}
          rounded="sm"
          bg="var(--panel)"
          border="1px solid var(--line)"
        >
          <Button
            size="xs"
            minW="26px"
            h="26px"
            p={0}
            rounded="sm"
            bg="transparent"
            border="1px solid var(--line)"
            aria-label={`Previous screenshot for ${project.title}`}
            onClick={showPrevious}
          >
            ‹
          </Button>
          <Flex gap={1.5} px={1}>
            {project.screenshots.map((screenshot, screenshotIndex) => (
              <button
                key={screenshot}
                type="button"
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "999px",
                  border: 0,
                  padding: 0,
                  cursor: "pointer",
                  background:
                    activeScreenshot === screenshotIndex
                      ? "var(--accent)"
                      : "var(--quiet)",
                }}
                aria-label={`Show screenshot ${screenshotIndex + 1} for ${project.title}`}
                onClick={() => setActiveScreenshot(screenshotIndex)}
              />
            ))}
          </Flex>
          <Button
            size="xs"
            minW="26px"
            h="26px"
            p={0}
            rounded="sm"
            bg="transparent"
            border="1px solid var(--line)"
            aria-label={`Next screenshot for ${project.title}`}
            onClick={showNext}
          >
            ›
          </Button>
        </Flex>
      </Box>
      <VStack align="stretch" gap={3} p={4}>
        <Heading as="h4" fontSize="18px" letterSpacing="-0.025em">
          {project.title}
        </Heading>
        <Text fontSize="sm" color="var(--muted)" lineHeight="1.65">
          {project.description}
        </Text>
        <Flex wrap="wrap" justify="space-between" align="center" gap={3}>
          <Flex wrap="wrap" gap={2}>
            {project.technologies.map((technology) => (
              <Text
                key={technology}
                px={2}
                py={1}
                border="1px solid var(--line)"
                rounded="sm"
                fontSize="xs"
                color="var(--quiet)"
              >
                {technology}
              </Text>
            ))}
          </Flex>
          <Link
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            display="inline-flex"
            alignItems="center"
            gap={1.5}
            px={3}
            py={1.5}
            border="1px solid var(--line)"
            rounded="sm"
            fontSize="xs"
            fontWeight="800"
            color="var(--muted)"
            _hover={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            GitHub ↗
          </Link>
        </Flex>
      </VStack>
    </Box>
  );
}

function HobbyIcon({ type }: { type: "hiking" | "climbing" | "biking" }) {
  if (type === "hiking") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20 9.5 9l3.2 6.2L15 12l5 8H4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m9.5 9 1.7 3.2M15 12l-1.2 2.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (type === "climbing") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 20V8m0 3 5-4 4 4 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="19" cy="4" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (type === "biking") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="5" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="19" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="m5 17 4-7 4 7h6l-4-7h-3M9 10h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return null;
}

function NavIcon({ type }: { type: "about" | "career" | "projects" | "foundation" | "outside" }) {
  const paths = {
    about: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M5.5 20c.7-4 3-6 6.5-6s5.8 2 6.5 6" />
      </>
    ),
    career: (
      <>
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7V5h6v2M4 12h16M10 12v2h4v-2" />
      </>
    ),
    projects: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 9v11" />
      </>
    ),
    foundation: (
      <>
        <path d="M3 21h18M5 18V9h14v9M8 9V6h8v3M8 13h3v5M13 13h3v5" />
      </>
    ),
    outside: (
      <>
        <path d="m3 19 5-8 3 4 4-7 6 11H3Z" />
        <path d="m8 11 2 2" />
      </>
    ),
  };

  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

function SystemMap() {
  return (
    <Box
      position="relative"
      w="100%"
      minH={{ base: "330px", md: "440px" }}
      overflow="hidden"
      aria-label="Abstract system architecture diagram"
    >
      <svg
        viewBox="0 0 620 440"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        style={{ position: "absolute", inset: 0 }}
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="#26322e" strokeWidth="0.7" />
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="620" height="440" fill="url(#grid)" />

        <path d="M40 220H130V130H220V220H310V310H400V220H580" fill="none" stroke="#4c5a54" strokeWidth="2" />
        <path d="M130 220V350H250V400H500V310H580" fill="none" stroke="#4c5a54" strokeWidth="2" />
        <path d="M220 130V70H360V220H470V130H580" fill="none" stroke="#4c5a54" strokeWidth="2" />

        <path d="M40 220H130V130H220V220H310" fill="none" stroke="var(--accent)" strokeWidth="3" filter="url(#glow)" />
        <path d="M310 220V310H400V220H580" fill="none" stroke="#b4a0ff" strokeWidth="3" />
        <path
          d="M40 220H130V130H220V220H310V310H400V220H580"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="8 18"
          className="data-flow-primary"
        />
        <path
          d="M130 220V350H250V400H500V310H580"
          fill="none"
          stroke="#b4a0ff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 22"
          className="data-flow-secondary"
        />

        <circle r="5" fill="var(--accent)" filter="url(#glow)">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M40 220H130V130H220V220H310V310H400V220H580" />
        </circle>
        <circle r="4" fill="#cbbcff">
          <animateMotion dur="6.2s" begin="-2s" repeatCount="indefinite" path="M130 220V350H250V400H500V310H580" />
        </circle>
        <circle r="3" fill="var(--accent)">
          <animateMotion dur="3.8s" begin="-1.1s" repeatCount="indefinite" path="M220 130V70H360V220H470V130H580" />
        </circle>

        <g className="diagram-label">
          <text x="58" y="192" fill="var(--muted)" fontSize="12" fontWeight="800" letterSpacing="1.4">INPUT</text>
          <text x="58" y="208" fill="var(--quiet)" fontSize="10">Requirements</text>
        </g>
        <g className="diagram-label">
          <text x="238" y="102" fill="var(--muted)" fontSize="12" fontWeight="800" letterSpacing="1.4">DESIGN</text>
          <text x="238" y="118" fill="var(--quiet)" fontSize="10">System boundaries</text>
        </g>
        <g className="diagram-label">
          <text x="332" y="350" fill="var(--muted)" fontSize="12" fontWeight="800" letterSpacing="1.4">SERVICE</text>
          <text x="332" y="366" fill="var(--quiet)" fontSize="10">Domain logic</text>
        </g>
        <g className="diagram-label">
          <text x="480" y="192" fill="var(--muted)" fontSize="12" fontWeight="800" letterSpacing="1.4">OUTPUT</text>
          <text x="480" y="208" fill="var(--quiet)" fontSize="10">Reliable systems</text>
        </g>

        {[
          [40, 220],
          [130, 130],
          [220, 220],
          [310, 220],
          [400, 310],
          [400, 220],
          [470, 130],
          [580, 220],
          [250, 400],
          [580, 310],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="12" fill="#111713" stroke="var(--accent)" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="3" fill="var(--accent)" />
          </g>
        ))}
      </svg>

    </Box>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const closeOnWideScreen = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnWideScreen);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnWideScreen);
    };
  }, []);

  useEffect(() => {
    const sectionIds = [
      "map",
      "experience",
      "foundation",
      "outside",
    ];
    const updateActiveSection = () => {
      const marker = 180;
      let current = "about";
      let nearestDistance = Infinity;

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          const top = element.getBoundingClientRect().top;
          if (top <= marker) {
            const distance = Math.abs(top - marker);
            if (distance < nearestDistance) {
              nearestDistance = distance;
              current = id === "map" ? "about" : id;
            }
          }
        }
      });

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    let audioContext: AudioContext | null = null;

    const playHoverClick = () => {
      const AudioContextClass =
        window.AudioContext ??
        (window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }).webkitAudioContext;

      if (!AudioContextClass) return;
      audioContext ??= new AudioContextClass();
      if (audioContext.state === "suspended") {
        void audioContext.resume();
      }

      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(680, now);
      oscillator.frequency.exponentialRampToValueAtTime(420, now + 0.035);
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.045);
    };

    const clickTargets = document.querySelectorAll(
      "main a, main button, [role='button']",
    );
    clickTargets.forEach((target) =>
      target.addEventListener("pointerdown", playHoverClick),
    );

    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      const main = document.querySelector("main");
      main?.classList.remove("theme-dark", "theme-light");
      main?.classList.add(`theme-${savedTheme}`);
      document.querySelectorAll("[id^='theme-toggle']").forEach((button) => {
        button.setAttribute(
          "aria-label",
          savedTheme === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme",
        );
      });
    }

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      clickTargets.forEach((target) =>
        target.removeEventListener("pointerdown", playHoverClick),
      );
      if (audioContext && audioContext.state !== "closed") {
        void audioContext.close();
      }
    };
  }, []);

  const toggleTheme = () => {
    const main = document.querySelector("main");
    const isDark = main?.classList.contains("theme-dark");
    const nextTheme = isDark ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextTheme);
    main?.classList.remove("theme-dark", "theme-light");
    main?.classList.add(`theme-${nextTheme}`);
    document.querySelectorAll("[id^='theme-toggle']").forEach((button) => {
      button.setAttribute(
        "aria-label",
        nextTheme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme",
      );
    });
  };

  return (
    <Box
      as="main"
      className="theme-dark"
      minH="100vh"
      bg="var(--page)"
      color="var(--text)"
      overflow="hidden"
    >
      <Box
        position="fixed"
        inset={0}
        pointerEvents="none"
        opacity={0.3}
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <Container
        position="relative"
        w="100%"
        maxW="1240px"
        mx="auto"
        px={{ base: 5, md: 8 }}
        pt={{ base: 24, md: 28 }}
        pb={{ base: 5, md: 8 }}
      >
        <Flex
          as="nav"
          position="fixed"
          top={{ base: 4, md: 6 }}
          left="50%"
          transform="translateX(-50%)"
          w={{ base: "calc(100% - 40px)", md: "calc(100% - 64px)", xl: "1240px" }}
          zIndex={100}
          justify="space-between"
          align="center"
          mb={{ base: 12, md: 16 }}
          py={3}
          px={{ base: 3, md: 4 }}
          border="1px solid var(--line)"
          rounded="sm"
          bg="color-mix(in srgb, var(--page) 92%, transparent)"
          backdropFilter="blur(12px)"
        >
          <Flex align="center" gap={3}>
            <Box w="10px" h="10px" rounded="full" bg="var(--accent)" boxShadow="0 0 8px var(--accent)" />
            <Text fontSize="sm" fontWeight="800" letterSpacing="0.12em">
              CATALIN / ANDREI
            </Text>
          </Flex>
          <Flex
            display={{ base: "none", md: "flex" }}
            gap={{ md: 7 }}
            align="center"
          >
            <Link
              href="#map"
              display={{ base: "none", sm: "flex" }}
              alignItems="center"
              gap={1.5}
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.08em"
              color={activeSection === "about" ? "var(--accent)" : "var(--text)"}
              aria-current={activeSection === "about" ? "location" : undefined}
              _hover={{ color: "var(--accent)" }}
            >
              <NavIcon type="about" />
              ABOUT
            </Link>
            <Link
              href="#experience"
              display="flex"
              alignItems="center"
              gap={1.5}
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.08em"
              color={activeSection === "experience" ? "var(--accent)" : "var(--text)"}
              aria-current={activeSection === "experience" ? "location" : undefined}
              _hover={{ color: "var(--accent)" }}
            >
              <NavIcon type="career" />
              CAREER
            </Link>
            <Link
              href="#foundation"
              display={{ base: "none", md: "flex" }}
              alignItems="center"
              gap={1.5}
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.08em"
              color={activeSection === "foundation" ? "var(--accent-warm)" : "var(--text)"}
              aria-current={activeSection === "foundation" ? "location" : undefined}
              _hover={{ color: "var(--accent-warm)" }}
            >
              <NavIcon type="foundation" />
              FOUNDATION
            </Link>
            <Link
              href="#outside"
              display={{ base: "none", md: "flex" }}
              alignItems="center"
              gap={1.5}
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.08em"
              color={activeSection === "outside" ? "var(--accent-warm)" : "var(--text)"}
              aria-current={activeSection === "outside" ? "location" : undefined}
              _hover={{ color: "var(--accent-warm)" }}
            >
              <NavIcon type="outside" />
              OUTSIDE
            </Link>
            <button
              id="theme-toggle"
              className="theme-toggle"
              type="button"
              aria-label="Switch to light theme"
              title="Switch theme"
              onClick={toggleTheme}
            >
              <span className="theme-sun">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <span className="theme-moon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20.5 14.2A8.4 8.4 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <Button
              size="xs"
              rounded="sm"
              bg="var(--accent)"
              color="var(--accent-ink)"
              px={4}
              onClick={() => window.print()}
              _hover={{ bg: "var(--accent)" }}
            >
              PRINT
            </Button>
          </Flex>
          <Button
            display={{ base: "inline-flex", md: "none" }}
            size="sm"
            variant="outline"
            borderColor="var(--line)"
            rounded="sm"
            color="var(--text)"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            _hover={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {isMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </Button>
          <Box
            id="mobile-navigation"
            display={{ base: isMenuOpen ? "block" : "none", md: "none" }}
            position="absolute"
            top="calc(100% + 8px)"
            left={0}
            right={0}
            p={3}
            border="1px solid var(--line)"
            rounded="sm"
            bg="color-mix(in srgb, var(--page) 96%, transparent)"
            backdropFilter="blur(12px)"
            boxShadow="0 14px 34px rgba(0, 0, 0, 0.18)"
          >
            <VStack align="stretch" gap={1}>
              {[
                { href: "#map", label: "About", section: "about", icon: "about" as const },
                { href: "#experience", label: "Career", section: "experience", icon: "career" as const },
                { href: "#foundation", label: "Foundation", section: "foundation", icon: "foundation" as const },
                { href: "#outside", label: "Outside", section: "outside", icon: "outside" as const },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  display="flex"
                  alignItems="center"
                  gap={3}
                  px={3}
                  py={3}
                  rounded="sm"
                  fontSize="xs"
                  fontWeight="800"
                  letterSpacing="0.08em"
                  color={activeSection === item.section ? "var(--accent)" : "var(--text)"}
                  aria-current={activeSection === item.section ? "location" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  _hover={{ bg: "var(--panel)", color: "var(--accent)" }}
                >
                  <NavIcon type={item.icon} />
                  {item.label.toUpperCase()}
                </Link>
              ))}
              <Flex justify="space-between" align="center" pt={2} mt={1} borderTop="1px solid var(--line)">
                <button
                  id="theme-toggle-mobile"
                  className="theme-toggle"
                  type="button"
                  aria-label="Switch to light theme"
                  title="Switch theme"
                  onClick={toggleTheme}
                >
                  <span className="theme-sun">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="theme-moon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M20.5 14.2A8.4 8.4 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <Button
                  size="xs"
                  rounded="sm"
                  bg="var(--accent)"
                  color="var(--accent-ink)"
                  px={4}
                  onClick={() => {
                    setIsMenuOpen(false);
                    window.print();
                  }}
                  _hover={{ bg: "var(--accent)" }}
                >
                  PRINT
                </Button>
              </Flex>
            </VStack>
          </Box>
        </Flex>

        <Grid
          id="map"
          templateColumns={{ base: "1fr", lg: "0.78fr 1.22fr" }}
          gap={{ base: 8, lg: 12 }}
          alignItems="center"
          minH={{ base: "auto", lg: "560px" }}
          mb={{ base: 20, md: 28 }}
        >
          <Box zIndex={1}>
            <Badge
              rounded="sm"
              px={3}
              py={1.5}
              bg="var(--panel)"
              color="var(--accent)"
              border="1px solid var(--line)"
              textTransform="uppercase"
              letterSpacing="0.16em"
              fontSize="2xs"
              mb={7}
            >
              Product Engineer / Full-Stack Engineer · 10+ years
            </Badge>
            <Heading
              as="h1"
              fontSize={{ base: "64px", sm: "82px", lg: "104px" }}
              lineHeight="0.82"
              letterSpacing="-0.075em"
              fontWeight="800"
              mb={8}
            >
              Think in
              <br />
              <Text as="span" color="var(--accent)">
                systems.
              </Text>
            </Heading>
            <Text
              maxW="520px"
              fontSize={{ base: "lg", md: "xl" }}
              lineHeight="1.65"
              color="var(--muted)"
              mb={8}
            >
              Senior software engineer with deep React and TypeScript experience
              and a solid C# backend background. I enjoy building complete products,
              from user interface to database and deployment.
            </Text>
            <Flex wrap="wrap" gap={3}>
              <Link
                href="https://www.linkedin.com/in/catalin-andrei-57936032/"
                target="_blank"
                rel="noreferrer"
                display="flex"
                alignItems="center"
                justifyContent="center"
                h="44px"
                px={5}
                rounded="sm"
                border="1px solid var(--line)"
                fontSize="sm"
                fontWeight="800"
                _hover={{ borderColor: "var(--accent)", color: "var(--accent)" }}
              >
                LinkedIn ↗
              </Link>
            </Flex>
          </Box>

          <SystemMap />
        </Grid>

        <Box mb={{ base: 20, md: 28 }}>
          <Flex justify="space-between" align="end" mb={8}>
            <Box>
              <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent)" mb={3}>
                01 / STACK
              </Text>
              <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">
                System layers
              </Heading>
            </Box>
            <Text display={{ base: "none", md: "block" }} fontSize="sm" color="var(--quiet)">
              From interface to infrastructure
            </Text>
          </Flex>
          <Grid templateColumns={{ base: "1fr", md: "repeat(12, 1fr)" }} gap={3} alignItems="stretch">
            {systems.map((system, index) => (
              <Flex
                key={system.label}
                className="hover-card"
                direction="column"
                justify="space-between"
                gridColumn={{
                  base: "1",
                  md: `span ${[7, 5, 4, 8, 8, 4][index]}`,
                }}
                minH={{ base: "150px", md: index % 3 === 0 ? "190px" : "150px" }}
                p={5}
                border="1px solid var(--line)"
                rounded={{
                  base: "sm",
                  md: index % 2 === 0 ? "0 24px 24px 24px" : "24px 24px 24px 0",
                }}
                bg="var(--panel)"
                position="relative"
                mt={{ base: 0, md: index === 2 || index === 5 ? 5 : 0 }}
                overflow="hidden"
                _hover={{ borderColor: "var(--accent)", transform: "translateY(-2px)" }}
                transition="all 180ms ease"
              >
                <Text fontSize="3xs" fontWeight="800" letterSpacing="0.15em" color="var(--quiet)">
                  LAYER_{String(index + 1).padStart(2, "0")}
                </Text>
                <Box>
                  <Text fontSize="xs" color="var(--quiet)" mb={1}>
                    {system.label}
                  </Text>
                  <Text fontSize="lg" fontWeight="800" letterSpacing="-0.025em">
                    {system.value}
                  </Text>
                </Box>
              </Flex>
            ))}
          </Grid>
        </Box>

        <Box id="experience" mb={{ base: 20, md: 28 }}>
          <Flex justify="space-between" align="end" mb={10}>
            <Box>
              <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>
                02 / TRACE
              </Text>
              <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">
                Career route
              </Heading>
            </Box>
            <Text display={{ base: "none", md: "block" }} fontSize="sm" color="var(--quiet)">
              2015 → now
            </Text>
          </Flex>

          <Box position="relative">
            <Box
              position="absolute"
              left={{ base: "7px", md: "205px" }}
              top="20px"
              bottom="20px"
              w="1px"
              bg="var(--line)"
            />
            <VStack align="stretch" gap={3}>
              {experience.map((item, index) => (
                <Grid
                  key={item.company}
                  className="hover-row"
                  templateColumns={{ base: "16px 1fr", md: "205px 16px 1fr" }}
                  gap={{ base: 4, md: 5 }}
                  py={{ base: 5, md: 7 }}
                  borderTop="1px solid var(--line)"
                >
                  <Box display={{ base: "none", md: "block" }} pt={1}>
                    <Text fontSize="sm" fontWeight="800" color="var(--accent-warm)">
                      {item.period}
                    </Text>
                    <Text fontSize="xs" color="var(--quiet)" mt={1}>
                      {item.location}
                    </Text>
                  </Box>
                  <Flex justify="center" pt={{ base: "11px", md: "11px" }}>
                    <Box
                      w="15px"
                      h="15px"
                      rounded="full"
                      border="2px solid var(--accent-warm)"
                      bg="var(--page)"
                      boxShadow={index === 0 ? "0 0 8px var(--accent-warm)" : "none"}
                      flexShrink={0}
                    />
                  </Flex>
                  <Box>
                    <Flex direction={{ base: "column", sm: "row" }} justify="space-between" gap={2} mb={4}>
                      <Box>
                        <Heading as="h3" fontSize={{ base: "26px", md: "32px" }} letterSpacing="-0.04em" mb={1}>
                          {item.company}
                        </Heading>
                        <Text fontSize="sm" fontWeight="800" color="var(--muted)">
                          {item.role}
                        </Text>
                      </Box>
                      <Text display={{ base: "block", md: "none" }} fontSize="xs" color="var(--accent-warm)">
                        {item.shortPeriod} · {item.location}
                      </Text>
                    </Flex>
                    <Text maxW="760px" color="var(--muted)" lineHeight="1.75" mb={5}>
                      {item.description}
                    </Text>
                    <Grid templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }} gap={2}>
                      {item.highlights.map((highlight) => (
                        <Flex
                          key={highlight}
                          className="hover-chip"
                          align="center"
                          minH="44px"
                          px={3}
                          border="1px solid var(--line)"
                          rounded="sm"
                          bg="var(--panel)"
                        >
                          <Text fontSize="sm" color="var(--muted)">
                            <Text as="span" color="var(--accent)" mr={2}>›</Text>
                            {highlight}
                          </Text>
                        </Flex>
                      ))}
                    </Grid>
                    <Box
                      as="details"
                      mt={4}
                    >
                      <Box
                        as="summary"
                        listStyle="none"
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        w="fit-content"
                        minH="38px"
                        px={3}
                        gap={4}
                        cursor="pointer"
                        fontSize="xs"
                        fontWeight="800"
                        letterSpacing="0.06em"
                        color="var(--accent-warm)"
                        border="1px solid var(--accent-warm)"
                        rounded="sm"
                        bg="color-mix(in srgb, var(--accent-warm) 7%, var(--panel))"
                        _marker={{ display: "none" }}
                      >
                        <Text as="span">
                          PROJECTS <Text as="span" color="var(--muted)">/ {item.projects.length}</Text>
                        </Text>
                        <Text
                          as="span"
                          className="career-project-chevron"
                          aria-hidden="true"
                          color="var(--accent-warm)"
                          fontSize="16px"
                          lineHeight="1"
                        >
                          +
                        </Text>
                      </Box>
                      <VStack align="stretch" gap={3} p={4} pt={1} borderTop="1px solid var(--line)">
                        {item.projects.map((project) => (
                          <CareerProject key={project.title} project={project} />
                        ))}
                      </VStack>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </VStack>
          </Box>
        </Box>

        <Grid
          id="foundation"
          templateColumns={{ base: "1fr", md: "0.35fr 0.65fr" }}
          gap={{ base: 8, md: 16 }}
          pb={{ base: 16, md: 20 }}
        >
          <Box>
            <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>
              03 / BASE
            </Text>
            <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">
              Foundation
            </Heading>
          </Box>
          <VStack align="stretch" gap={6}>
            {[
              ["2000 — 2004", "Universitatea “Transilvania” din Brașov", "Bachelor’s · Mathematics and Computer Science"],
              ["1996 — 2000", "“Regina Maria” High School", "Information Technology"],
            ].map(([period, school, study]) => (
              <Flex
                key={school}
                className="hover-row"
                direction={{ base: "column", sm: "row" }}
                justify="space-between"
                gap={3}
                px={2}
                pb={6}
                borderBottom="1px solid var(--line)"
              >
                <Box>
                  <Text fontSize="xs" color="var(--quiet)" mb={2}>{period}</Text>
                  <Text fontSize="xl" fontWeight="800">{school}</Text>
                </Box>
                <Text color="var(--muted)" pt={{ base: 0, sm: 6 }}>{study}</Text>
              </Flex>
            ))}
          </VStack>
        </Grid>

        <Grid
          id="outside"
          templateColumns={{ base: "1fr", md: "0.35fr 0.65fr" }}
          gap={{ base: 8, md: 16 }}
          pb={{ base: 16, md: 20 }}
        >
          <Box>
            <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>
              04 / OUTSIDE
            </Text>
            <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">
              Off the grid
            </Heading>
          </Box>
          <Box>
            <Text maxW="760px" color="var(--muted)" lineHeight="1.75" mb={5}>
              Creating experiences in the mountains, where movement, planning,
              and connection turn a route into a memorable journey.
            </Text>
            <Grid templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }} gap={3}>
              {[
                { label: "Hiking", type: "hiking" as const },
                { label: "Climbing", type: "climbing" as const },
                { label: "Mountain biking", type: "biking" as const },
              ].map((hobby) => (
                <Flex
                  key={hobby.label}
                  className="hover-chip"
                  align="center"
                  minH="56px"
                  px={4}
                  gap={3}
                  border="1px solid var(--line)"
                  rounded="sm"
                  bg="var(--panel)"
                >
                  <Box color="var(--accent-warm)" flexShrink={0}>
                    <HobbyIcon type={hobby.type} />
                  </Box>
                  <Text fontSize="sm" fontWeight="800" color="var(--text)">
                    {hobby.label}
                  </Text>
                </Flex>
              ))}
            </Grid>
          </Box>
        </Grid>

        <Flex
          as="footer"
          className="hover-row"
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          align={{ base: "flex-start", sm: "center" }}
          gap={5}
          py={8}
          borderTop="1px solid var(--line)"
        >
          <Box>
            <Text fontSize="xs" color="var(--quiet)" mb={1}>STATUS</Text>
            <Text fontWeight="800" color="var(--accent)">Open to full stack roles</Text>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}

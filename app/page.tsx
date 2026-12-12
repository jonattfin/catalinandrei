"use client";

import { useEffect } from "react";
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
  },
  {
    company: "MarketWizard",
    role: "Full Stack Engineer",
    period: "2025",
    shortPeriod: "JUL — DEC",
    location: "Startup",
    description:
      "Built fast React and Next.js interfaces with scalable data workflows and reusable component systems.",
    highlights: [
      "React and Next.js application interfaces",
      "React Query, Drizzle ORM, and PostgreSQL",
      "Reusable components designed in Storybook",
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
            <feGaussianBlur stdDeviation="4" result="blur" />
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

        <path d="M40 220H130V130H220V220H310" fill="none" stroke="#d7ef73" strokeWidth="3" filter="url(#glow)" />
        <path d="M310 220V310H400V220H580" fill="none" stroke="#b4a0ff" strokeWidth="3" />
        <path
          d="M40 220H130V130H220V220H310V310H400V220H580"
          fill="none"
          stroke="#f4ffb4"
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

        <circle r="5" fill="#f4ffb4" filter="url(#glow)">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M40 220H130V130H220V220H310V310H400V220H580" />
        </circle>
        <circle r="4" fill="#cbbcff">
          <animateMotion dur="6.2s" begin="-2s" repeatCount="indefinite" path="M130 220V350H250V400H500V310H580" />
        </circle>
        <circle r="3" fill="#d7ef73">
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
            <circle cx={cx} cy={cy} r="12" fill="#111713" stroke="#d7ef73" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="3" fill="#d7ef73" />
          </g>
        ))}
      </svg>

    </Box>
  );
}

export default function Home() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      const main = document.querySelector("main");
      main?.classList.remove("theme-dark", "theme-light");
      main?.classList.add(`theme-${savedTheme}`);
      document.querySelector("#theme-toggle")?.setAttribute(
        "aria-label",
        savedTheme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme",
      );
    }
  }, []);

  const toggleTheme = () => {
    const main = document.querySelector("main");
    const isDark = main?.classList.contains("theme-dark");
    const nextTheme = isDark ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextTheme);
    main?.classList.remove("theme-dark", "theme-light");
    main?.classList.add(`theme-${nextTheme}`);
    document.querySelector("#theme-toggle")?.setAttribute(
      "aria-label",
      nextTheme === "dark"
        ? "Switch to light theme"
        : "Switch to dark theme",
    );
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

      <Container position="relative" maxW="1240px" px={{ base: 5, md: 8 }} py={{ base: 5, md: 8 }}>
        <Flex as="nav" justify="space-between" align="center" mb={{ base: 12, md: 16 }}>
          <Flex align="center" gap={3}>
            <Box w="10px" h="10px" rounded="full" bg="var(--accent)" boxShadow="0 0 18px var(--accent)" />
            <Text fontSize="sm" fontWeight="800" letterSpacing="0.12em">
              CATALIN / ANDREI
            </Text>
          </Flex>
          <Flex gap={{ base: 3, md: 7 }} align="center">
            <Link
              href="#map"
              display={{ base: "none", sm: "block" }}
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.08em"
              _hover={{ color: "var(--accent)" }}
            >
              SYSTEM
            </Link>
            <Link
              href="#experience"
              fontSize="xs"
              fontWeight="700"
              letterSpacing="0.08em"
              _hover={{ color: "var(--accent)" }}
            >
              TRACE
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
              Software Engineer · 10+ years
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
              Software Engineer connecting frontend experience, backend
              architecture, distributed services, and reliable delivery.
            </Text>
            <Flex wrap="wrap" gap={3}>
              <Link
                href="mailto:andrei.catalin@outlook.com"
                display="flex"
                alignItems="center"
                justifyContent="center"
                h="44px"
                px={5}
                rounded="sm"
                bg="var(--text)"
                color="var(--page)"
                fontSize="sm"
                fontWeight="800"
                _hover={{ bg: "var(--accent)" }}
              >
                Start a conversation
              </Link>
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
          <Grid templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={3}>
            {systems.map((system, index) => (
              <Flex
                key={system.label}
                direction="column"
                justify="space-between"
                minH="150px"
                p={5}
                border="1px solid var(--line)"
                rounded="sm"
                bg="var(--panel)"
                position="relative"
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
              <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent)" mb={3}>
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
                  templateColumns={{ base: "16px 1fr", md: "205px 16px 1fr" }}
                  gap={{ base: 4, md: 5 }}
                  py={{ base: 5, md: 7 }}
                  borderTop="1px solid var(--line)"
                >
                  <Box display={{ base: "none", md: "block" }} pt={1}>
                    <Text fontSize="sm" fontWeight="800" color="var(--accent)">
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
                      border="2px solid var(--accent)"
                      bg="var(--page)"
                      boxShadow={index === 0 ? "0 0 16px rgba(215,239,115,.7)" : "none"}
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
                      <Text display={{ base: "block", md: "none" }} fontSize="xs" color="var(--accent)">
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
                  </Box>
                </Grid>
              ))}
            </VStack>
          </Box>
        </Box>

        <Grid
          templateColumns={{ base: "1fr", md: "0.35fr 0.65fr" }}
          gap={{ base: 8, md: 16 }}
          pb={{ base: 16, md: 20 }}
        >
          <Box>
            <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent)" mb={3}>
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
              <Flex key={school} direction={{ base: "column", sm: "row" }} justify="space-between" gap={3} pb={6} borderBottom="1px solid var(--line)">
                <Box>
                  <Text fontSize="xs" color="var(--quiet)" mb={2}>{period}</Text>
                  <Text fontSize="xl" fontWeight="800">{school}</Text>
                </Box>
                <Text color="var(--muted)" pt={{ base: 0, sm: 6 }}>{study}</Text>
              </Flex>
            ))}
          </VStack>
        </Grid>

        <Flex
          as="footer"
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          align={{ base: "flex-start", sm: "center" }}
          gap={5}
          py={8}
          borderTop="1px solid var(--line)"
        >
          <Box>
            <Text fontSize="xs" color="var(--quiet)" mb={1}>STATUS</Text>
            <Text fontWeight="800" color="var(--accent)">Open to backend engineering</Text>
          </Box>
          <Link
            href="mailto:andrei.catalin@outlook.com"
            fontSize="sm"
            fontWeight="800"
            _hover={{ color: "var(--accent)" }}
          >
            andrei.catalin@outlook.com ↗
          </Link>
        </Flex>
      </Container>
    </Box>
  );
}

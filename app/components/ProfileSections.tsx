"use client";

import { Box, Flex, Grid, Heading, Link, Text, VStack } from "@chakra-ui/react";
import { experience, systems } from "../data/portfolio";
import { HobbyIcon } from "./Icons";
import { MermaidArchitecture } from "./MermaidArchitecture";
import { SystemMap } from "./SystemMap";

export function AboutSection() {
  return (
    <Grid
      id="map"
      templateColumns={{ base: "1fr", lg: "0.78fr 1.22fr" }}
      gap={{ base: 8, lg: 12 }}
      alignItems="center"
      minH={{ base: "auto", lg: "600px" }}
      mb={{ base: 16, md: 24 }}
      borderBottom="1px solid var(--line)"
    >
      <Box zIndex={1}>
        <Text
          color="var(--accent-warm)"
          textTransform="uppercase"
          letterSpacing="0.18em"
          fontSize="2xs"
          fontWeight="800"
          mb={5}
        >
          PRODUCT ENGINEER / FULL-STACK ENGINEER
        </Text>
        <Text fontSize="sm" color="var(--text)" fontWeight="800" mb={5}>
          Catalin Andrei
        </Text>
        <Heading
          as="h1"
          fontSize={{ base: "62px", sm: "82px", lg: "104px" }}
          lineHeight="0.9"
          letterSpacing="-0.075em"
          fontWeight="800"
          mb={8}
        >
          Build
          <br />
          <Text as="span" color="var(--accent)" fontFamily="Georgia, serif" fontWeight="700">what matters.</Text>
        </Heading>
        <Text
          maxW="540px"
          fontSize={{ base: "lg", md: "xl" }}
          lineHeight="1.7"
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
  );
}

export function StackSection() {
  return (
    <Box id="stack" mb={{ base: 16, md: 24 }}>
      <Flex justify="space-between" align="end" mb={10}>
        <Box>
          <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent)" mb={3}>
            01 / FOCUS
          </Text>
          <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">
            From interface
            <Text as="span" fontStyle="italic" color="var(--muted)"> to infrastructure.</Text>
          </Heading>
        </Box>
      </Flex>
      <Grid templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap={0} alignItems="stretch" borderTop="1px solid var(--line)" borderLeft="1px solid var(--line)">
        {systems.map((system, index) => (
          <Flex
            key={system.label}
            className={`layer-card layer-${index + 1}`}
            direction="column"
            justify="space-between"
            minH={{ base: "150px", md: "220px" }}
            p={5}
            borderRight="1px solid var(--line)"
            borderBottom="1px solid var(--line)"
            bg="transparent"
            position="relative"
            overflow="hidden"
          >
            <Text fontSize="3xs" fontWeight="800" letterSpacing="0.15em" color="var(--quiet)">
              LAYER_{String(index + 1).padStart(2, "0")}
            </Text>
            <Box>
              <Text fontSize="xs" color="var(--quiet)" mb={1}>{system.label}</Text>
              <Text fontSize="lg" fontWeight="800" letterSpacing="-0.025em">{system.value}</Text>
            </Box>
          </Flex>
        ))}
      </Grid>
    </Box>
  );
}

export function WorkSection() {
  const projects = [
    {
      number: "01",
      category: "INDEPENDENT / PROTOTYPE",
      title: "Market Wizard",
      description:
        "A market-intelligence prototype for understanding trends and making informed investment decisions.",
      technologies: ["Next.js", "C#", "GraphQL", "Redis", "PostgreSQL", "AI"],
      url: "https://github.com/jonattfin/marketwizard",
    },
    {
      number: "02",
      category: "INDEPENDENT / MARKETPLACE",
      title: "Book Nook",
      description:
        "A focused marketplace prototype for discovering and trading second-hand books.",
      technologies: ["Next.js", "C#", "GraphQL", "PostgreSQL", "AI"],
      url: "https://github.com/jonattfin/booknook",
    },
  ];

  return (
    <Box id="work" mb={{ base: 16, md: 24 }}>
      <Flex justify="space-between" align="end" mb={10}>
        <Box>
          <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>
            02 / WORK
          </Text>
          <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">
            Startup ideas
          </Heading>
        </Box>
      </Flex>
      <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={0} borderLeft="1px solid var(--line)">
        {projects.map((project) => (
          <Flex
            key={project.title}
            className={`startup-card startup-${project.number === "01" ? "1" : "2"}`}
            direction="column"
            minH={{ base: "340px", md: "390px" }}
            p={{ base: 5, md: 7 }}
            borderTop="1px solid var(--line)"
            borderRight="1px solid var(--line)"
            borderBottom="1px solid var(--line)"
            rounded="sm"
            bg="var(--panel)"
            justify="space-between"
          >
            <Flex justify="space-between" align="start">
              <Text fontSize="xs" fontWeight="800" letterSpacing="0.14em" color="var(--quiet)">
                {project.category}
              </Text>
              <Text fontSize="sm" color="var(--accent-warm)" fontWeight="800">
                {project.number}
              </Text>
            </Flex>
            <Box>
              <Heading as="h3" fontSize={{ base: "30px", md: "38px" }} letterSpacing="-0.045em" mb={4}>
                {project.title}
              </Heading>
              <Text color="var(--muted)" lineHeight="1.75" mb={6}>
                {project.description}
              </Text>
              <Flex wrap="wrap" gap={2} mb={6}>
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
                href={project.url}
                target="_blank"
                rel="noreferrer"
                fontSize="sm"
                fontWeight="800"
                color="var(--text)"
                _hover={{ color: "var(--accent)" }}
              >
                View project ↗
              </Link>
            </Box>
          </Flex>
        ))}
      </Grid>
    </Box>
  );
}

function CareerProject({
  project,
}: {
  project: (typeof experience)[number]["projects"][number];
}) {
  return (
    <Box border="1px solid var(--line)" rounded="sm" bg="var(--page)" overflow="hidden">
      <MermaidArchitecture
        diagram={project.architecture}
        title={`${project.title} / SYSTEM ARCHITECTURE`}
      />
      <VStack align="stretch" gap={3} p={4}>
        <Heading as="h4" fontSize="18px" letterSpacing="-0.025em">{project.title}</Heading>
        <Text fontSize="sm" color="var(--muted)" lineHeight="1.65">{project.description}</Text>
        <Flex wrap="wrap" justify="space-between" align="center" gap={3}>
          <Flex wrap="wrap" gap={2}>
            {project.technologies.map((technology) => (
              <Text key={technology} px={2} py={1} border="1px solid var(--line)" rounded="sm" fontSize="xs" color="var(--quiet)">{technology}</Text>
            ))}
          </Flex>
          {"repoUrl" in project && (
            <Link href={project.repoUrl} target="_blank" rel="noreferrer" display="inline-flex" alignItems="center" gap={1.5} px={3} py={1.5} border="1px solid var(--line)" rounded="sm" fontSize="xs" fontWeight="800" color="var(--muted)" _hover={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
              GitHub ↗
            </Link>
          )}
        </Flex>
      </VStack>
    </Box>
  );
}

export function CareerSection() {
  return (
    <Box id="experience" mb={{ base: 20, md: 28 }}>
      <Flex justify="space-between" align="end" mb={10}>
        <Box>
          <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>03 / EXPERIENCE</Text>
          <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">Industry to <Text as="span" fontStyle="italic" color="var(--muted)">product.</Text></Heading>
        </Box>
        <Text display={{ base: "none", md: "block" }} fontSize="sm" color="var(--quiet)">2015 → now</Text>
      </Flex>
      <Box position="relative">
        <Box position="absolute" left={{ base: "7px", md: "205px" }} top="20px" bottom="20px" w="1px" bg="var(--line)" />
        <VStack align="stretch" gap={3}>
          {experience.map((item, index) => (
            <Grid key={item.company} className="hover-row" templateColumns={{ base: "16px 1fr", md: "205px 16px 1fr" }} gap={{ base: 4, md: 5 }} py={{ base: 5, md: 7 }} borderTop="1px solid var(--line)">
              <Box display={{ base: "none", md: "block" }} pt={1}>
                <Text fontSize="sm" fontWeight="800" color="var(--accent-warm)">{item.period}</Text>
                <Text fontSize="xs" color="var(--quiet)" mt={1}>{item.location}</Text>
              </Box>
              <Flex justify="center" pt="11px">
                <Box w="15px" h="15px" rounded="full" border="2px solid var(--accent-warm)" bg="var(--page)" boxShadow={index === 0 ? "0 0 8px var(--accent-warm)" : "none"} flexShrink={0} />
              </Flex>
              <Box>
                <Flex direction={{ base: "column", sm: "row" }} justify="space-between" gap={2} mb={4}>
                  <Box>
                    <Heading as="h3" fontSize={{ base: "26px", md: "32px" }} letterSpacing="-0.04em" mb={1}>{item.company}</Heading>
                    <Text fontSize="sm" fontWeight="800" color="var(--muted)">{item.role}</Text>
                  </Box>
                  <Text display={{ base: "block", md: "none" }} fontSize="xs" color="var(--accent-warm)">
                    {item.shortPeriod} · {item.location}
                  </Text>
                </Flex>
                <Text maxW="760px" color="var(--muted)" lineHeight="1.75" mb={5}>{item.description}</Text>
                <Grid templateColumns={{ base: "1fr", sm: "repeat(2, 1fr)" }} gap={2}>
                  {item.highlights.map((highlight) => (
                    <Flex key={highlight} className="hover-chip" align="center" minH="44px" px={3} border="1px solid var(--line)" rounded="sm" bg="var(--panel)">
                      <Text fontSize="sm" color="var(--muted)">
                        <Text as="span" color="var(--accent)" mr={2}>›</Text>{highlight}
                      </Text>
                    </Flex>
                  ))}
                </Grid>
                {item.projects.length > 0 && (
                  <Box as="details" mt={4}>
                    <Box as="summary" listStyle="none" display="flex" alignItems="center" justifyContent="space-between" w="fit-content" minH="38px" px={3} gap={4} cursor="pointer" fontSize="xs" fontWeight="800" letterSpacing="0.06em" color="var(--accent-warm)" border="1px solid var(--accent-warm)" rounded="sm" bg="color-mix(in srgb, var(--accent-warm) 7%, var(--panel))" _marker={{ display: "none" }}>
                      <Text as="span">PROJECTS <Text as="span" color="var(--muted)">/ {item.projects.length}</Text></Text>
                      <Text as="span" className="career-project-chevron" aria-hidden="true" color="var(--accent-warm)" fontSize="16px" lineHeight="1">+</Text>
                    </Box>
                    <VStack align="stretch" gap={3} p={4} pt={4} borderTop="1px solid var(--line)">
                      {item.projects.map((project) => <CareerProject key={project.title} project={project} />)}
                    </VStack>
                  </Box>
                )}
              </Box>
            </Grid>
          ))}
        </VStack>
      </Box>
    </Box>
  );
}

export function FoundationSection() {
  return (
    <Grid id="foundation" templateColumns={{ base: "1fr", md: "0.35fr 0.65fr" }} gap={{ base: 8, md: 16 }} pb={{ base: 16, md: 20 }}>
      <Box>
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>04 / FOUNDATION</Text>
        <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">Foundation</Heading>
      </Box>
      <VStack align="stretch" gap={6}>
        {[
          ["2000 — 2004", "Universitatea “Transilvania” din Brașov", "Bachelor’s · Mathematics and Computer Science"],
          ["1996 — 2000", "“Regina Maria” High School", "Information Technology"],
        ].map(([period, school, study]) => (
          <Flex key={school} className="hover-row" direction={{ base: "column", sm: "row" }} justify="space-between" gap={3} px={2} pb={6} borderBottom="1px solid var(--line)">
            <Box>
              <Text fontSize="xs" color="var(--quiet)" mb={2}>{period}</Text>
              <Text fontSize="xl" fontWeight="800">{school}</Text>
            </Box>
            <Text color="var(--muted)" pt={{ base: 0, sm: 6 }}>{study}</Text>
          </Flex>
        ))}
      </VStack>
    </Grid>
  );
}

export function OutsideSection() {
  return (
    <Grid id="outside" templateColumns={{ base: "1fr", md: "0.35fr 0.65fr" }} gap={{ base: 8, md: 16 }} pb={{ base: 16, md: 20 }}>
      <Box>
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>05 / OUTSIDE</Text>
        <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">Off the grid</Heading>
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
            <Flex key={hobby.label} className="hover-chip" align="center" minH="56px" px={4} gap={3} border="1px solid var(--line)" rounded="sm" bg="var(--panel)">
              <Box color="var(--accent-warm)" flexShrink={0}><HobbyIcon type={hobby.type} /></Box>
              <Text fontSize="sm" fontWeight="800" color="var(--text)">{hobby.label}</Text>
            </Flex>
          ))}
        </Grid>
      </Box>
    </Grid>
  );
}

export function FooterSection() {
  return (
    <Flex as="footer" className="hover-row" direction={{ base: "column", sm: "row" }} justify="space-between" align={{ base: "flex-start", sm: "center" }} gap={5} py={8} borderTop="1px solid var(--line)">
      <Box>
        <Text fontSize="xs" color="var(--quiet)" mb={1}>STATUS</Text>
        <Text fontWeight="800" color="var(--accent)">Open to full stack roles</Text>
      </Box>
    </Flex>
  );
}

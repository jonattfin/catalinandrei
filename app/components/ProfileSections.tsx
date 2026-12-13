"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge, Box, Button, Flex, Grid, Heading, Link, Text, VStack } from "@chakra-ui/react";
import { experience, systems } from "../data/portfolio";
import { HobbyIcon } from "./Icons";
import { SystemMap } from "./SystemMap";

export function AboutSection() {
  return (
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
          <Text as="span" color="var(--accent)">systems.</Text>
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
  );
}

export function StackSection() {
  return (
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
            gridColumn={{ base: "1", md: `span ${[7, 5, 4, 8, 8, 4][index]}` }}
            minH={{ base: "150px", md: index % 3 === 0 ? "190px" : "150px" }}
            p={5}
            border="1px solid var(--line)"
            rounded={{ base: "sm", md: index % 2 === 0 ? "0 24px 24px 24px" : "24px 24px 24px 0" }}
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
              <Text fontSize="xs" color="var(--quiet)" mb={1}>{system.label}</Text>
              <Text fontSize="lg" fontWeight="800" letterSpacing="-0.025em">{system.value}</Text>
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
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const showPrevious = () => setActiveScreenshot((current) => current === 0 ? project.screenshots.length - 1 : current - 1);
  const showNext = () => setActiveScreenshot((current) => (current + 1) % project.screenshots.length);

  return (
    <Box border="1px solid var(--line)" rounded="sm" bg="var(--page)" overflow="hidden">
      <Box position="relative" aspectRatio="16 / 9" bg="var(--panel)" overflow="hidden">
        {project.screenshots.map((screenshot, screenshotIndex) =>
          [screenshot, screenshot.replace(".svg", "-light.svg")].map((preview, previewIndex) => (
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
          )),
        )}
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
          <Button size="xs" minW="26px" h="26px" p={0} rounded="sm" bg="transparent" border="1px solid var(--line)" aria-label={`Previous screenshot for ${project.title}`} onClick={showPrevious}>‹</Button>
          <Flex gap={1.5} px={1}>
            {project.screenshots.map((screenshot, screenshotIndex) => (
              <button
                key={screenshot}
                type="button"
                style={{ width: "7px", height: "7px", borderRadius: "999px", border: 0, padding: 0, cursor: "pointer", background: activeScreenshot === screenshotIndex ? "var(--accent)" : "var(--quiet)" }}
                aria-label={`Show screenshot ${screenshotIndex + 1} for ${project.title}`}
                onClick={() => setActiveScreenshot(screenshotIndex)}
              />
            ))}
          </Flex>
          <Button size="xs" minW="26px" h="26px" p={0} rounded="sm" bg="transparent" border="1px solid var(--line)" aria-label={`Next screenshot for ${project.title}`} onClick={showNext}>›</Button>
        </Flex>
      </Box>
      <VStack align="stretch" gap={3} p={4}>
        <Heading as="h4" fontSize="18px" letterSpacing="-0.025em">{project.title}</Heading>
        <Text fontSize="sm" color="var(--muted)" lineHeight="1.65">{project.description}</Text>
        <Flex wrap="wrap" justify="space-between" align="center" gap={3}>
          <Flex wrap="wrap" gap={2}>
            {project.technologies.map((technology) => (
              <Text key={technology} px={2} py={1} border="1px solid var(--line)" rounded="sm" fontSize="xs" color="var(--quiet)">{technology}</Text>
            ))}
          </Flex>
          <Link href={project.repoUrl} target="_blank" rel="noreferrer" display="inline-flex" alignItems="center" gap={1.5} px={3} py={1.5} border="1px solid var(--line)" rounded="sm" fontSize="xs" fontWeight="800" color="var(--muted)" _hover={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
            GitHub ↗
          </Link>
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
          <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>02 / TRACE</Text>
          <Heading as="h2" fontSize={{ base: "38px", md: "52px" }} letterSpacing="-0.055em">Career route</Heading>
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
                <Box as="details" mt={4}>
                  <Box as="summary" listStyle="none" display="flex" alignItems="center" justifyContent="space-between" w="fit-content" minH="38px" px={3} gap={4} cursor="pointer" fontSize="xs" fontWeight="800" letterSpacing="0.06em" color="var(--accent-warm)" border="1px solid var(--accent-warm)" rounded="sm" bg="color-mix(in srgb, var(--accent-warm) 7%, var(--panel))" _marker={{ display: "none" }}>
                    <Text as="span">PROJECTS <Text as="span" color="var(--muted)">/ {item.projects.length}</Text></Text>
                    <Text as="span" className="career-project-chevron" aria-hidden="true" color="var(--accent-warm)" fontSize="16px" lineHeight="1">+</Text>
                  </Box>
                  <VStack align="stretch" gap={3} p={4} pt={1} borderTop="1px solid var(--line)">
                    {item.projects.map((project) => <CareerProject key={project.title} project={project} />)}
                  </VStack>
                </Box>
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
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>03 / BASE</Text>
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
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.18em" color="var(--accent-warm)" mb={3}>04 / OUTSIDE</Text>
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

"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";

type MermaidArchitectureProps = {
  diagram: string;
  title: string;
};

export function MermaidArchitecture({ diagram, title }: MermaidArchitectureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderId = `architecture-${useId().replace(/:/g, "")}`;
  const [isLoading, setIsLoading] = useState(true);
  const [zoom, setZoom] = useState(1);

  const applyZoom = (nextZoom: number) => {
    setZoom(nextZoom);
    requestAnimationFrame(() => {
      const svg = containerRef.current?.querySelector("svg");
      if (!svg) return;
      svg.style.width = `${nextZoom * 100}%`;
      svg.style.maxWidth = "none";
      svg.style.maxHeight = "none";
    });
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const svg = containerRef.current?.querySelector("svg");
      if (!svg) return;
      svg.style.width = `${zoom * 100}%`;
      svg.style.maxWidth = "none";
      svg.style.maxHeight = "none";
    });
    return () => cancelAnimationFrame(frame);
  }, [zoom, isLoading]);

  useEffect(() => {
    let cancelled = false;

    const renderDiagram = async () => {
      if (!containerRef.current) return;
      setIsLoading(true);

      const { default: mermaid } = await import("mermaid");
      const isDark = document.querySelector("main")?.classList.contains("theme-dark");

      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "base",
        themeVariables: {
          background: isDark ? "#111713" : "#ffffff",
          primaryColor: isDark ? "#1a241e" : "#f1f5e8",
          primaryBorderColor: isDark ? "#aabd84" : "#668c35",
          primaryTextColor: isDark ? "#edf1ed" : "#17211e",
          secondaryColor: isDark ? "#1f2923" : "#f7f3e6",
          secondaryBorderColor: isDark ? "#c0a45e" : "#987323",
          secondaryTextColor: isDark ? "#edf1ed" : "#17211e",
          tertiaryColor: isDark ? "#151c18" : "#ffffff",
          tertiaryBorderColor: isDark ? "#26332d" : "#d3cebe",
          tertiaryTextColor: isDark ? "#aab6af" : "#526159",
          lineColor: isDark ? "#718078" : "#718078",
          fontFamily: "var(--font-geist-sans), Arial, sans-serif",
        },
      });

      try {
        const { svg } = await mermaid.render(renderId, diagram);
        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch {
        if (!cancelled && containerRef.current) {
          containerRef.current.textContent = "Architecture diagram unavailable.";
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void renderDiagram();

    const main = document.querySelector("main");
    const observer = new MutationObserver(() => void renderDiagram());
    if (main) observer.observe(main, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [diagram, renderId]);

  return (
    <Box
      border="1px solid var(--line)"
      rounded="sm"
      bg="var(--panel)"
      overflow="hidden"
      aria-label={title}
    >
      <Flex
        align="center"
        justify="space-between"
        gap={3}
        px={4}
        py={3}
        borderBottom="1px solid var(--line)"
      >
        <Text fontSize="xs" fontWeight="800" letterSpacing="0.12em" color="var(--accent-warm)">
          {title}
        </Text>
        <Flex align="center" gap={1}>
          <Button
            type="button"
            size="xs"
            minW="30px"
            h="30px"
            p={0}
            variant="outline"
            borderColor="var(--line)"
            color="var(--text)"
            aria-label="Zoom out"
            disabled={zoom <= 1}
            onClick={() => applyZoom(Math.max(1, zoom - 0.25))}
          >
            -
          </Button>
          <Button
            type="button"
            size="xs"
            minW="52px"
            h="30px"
            px={2}
            variant="ghost"
            color="var(--quiet)"
            aria-label="Reset diagram zoom"
            onClick={() => applyZoom(1)}
          >
            {Math.round(zoom * 100)}%
          </Button>
          <Button
            type="button"
            size="xs"
            minW="30px"
            h="30px"
            p={0}
            variant="outline"
            borderColor="var(--line)"
            color="var(--text)"
            aria-label="Zoom in"
            disabled={zoom >= 2.5}
            onClick={() => applyZoom(Math.min(2.5, zoom + 0.25))}
          >
            +
          </Button>
        </Flex>
      </Flex>
      {isLoading && (
        <Text px={4} py={8} textAlign="center" fontSize="sm" color="var(--quiet)">
          Rendering architecture...
        </Text>
      )}
      <Box
        ref={containerRef}
        className="mermaid-architecture"
        p={{ base: 3, md: 5 }}
        minH={{ base: "260px", md: "360px" }}
        maxH={{ base: "520px", md: "600px" }}
        overflow="auto"
        display="flex"
        alignItems="center"
        justifyContent={zoom > 1 ? "flex-start" : "center"}
      />
    </Box>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Box, Button, Flex, Link, Text, VStack } from "@chakra-ui/react";
import { NavIcon } from "./Icons";

type HeaderProps = {
  activeSection: string;
  toggleTheme: () => void;
};

export function Header({ activeSection, toggleTheme }: HeaderProps) {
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

  const themeButton = (mobile = false) => (
    <button
      id={mobile ? "theme-toggle-mobile" : "theme-toggle"}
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
  );

  return (
    <Flex
      as="nav"
      position="fixed"
      top={{ base: 3, md: 5 }}
      left="50%"
      transform="translateX(-50%)"
      w={{ base: "calc(100% - 32px)", md: "calc(100% - 64px)", xl: "1180px" }}
      zIndex={100}
      justify="space-between"
      align="center"
      mb={{ base: 12, md: 16 }}
      py={{ base: 2, md: 3 }}
      px={{ base: 3, md: 4 }}
      borderBottom="1px solid var(--line)"
      bg="color-mix(in srgb, var(--page) 88%, transparent)"
      backdropFilter="blur(16px)"
    >
      <Flex align="center" gap={3}>
        <Box w="8px" h="8px" rounded="full" bg="var(--accent)" boxShadow="0 0 8px var(--accent)" />
        <Text fontSize="sm" fontWeight="800" letterSpacing="-0.02em">
          CATALIN / ANDREI
        </Text>
      </Flex>

      <Flex display={{ base: "none", md: "flex" }} gap={{ md: 7 }} align="center">
        {[
          { href: "#map", label: "ABOUT", section: "about", icon: "about" as const },
          { href: "#work", label: "WORK", section: "work", icon: "career" as const },
          { href: "#experience", label: "CAREER", section: "experience", icon: "career" as const },
          { href: "#foundation", label: "FOUNDATION", section: "foundation", icon: "foundation" as const },
          { href: "#outside", label: "OUTSIDE", section: "outside", icon: "outside" as const },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            display={{ base: "none", sm: "flex" }}
            alignItems="center"
            gap={1.5}
            fontSize="xs"
            fontWeight="700"
            letterSpacing="0.08em"
            color={activeSection === item.section ? "var(--accent)" : "var(--text)"}
            aria-current={activeSection === item.section ? "location" : undefined}
            _hover={{ color: "var(--accent)" }}
          >
            <NavIcon type={item.icon} />
            {item.label}
          </Link>
        ))}
        {themeButton()}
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
            { href: "#work", label: "Work", section: "work", icon: "career" as const },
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
            {themeButton(true)}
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
  );
}

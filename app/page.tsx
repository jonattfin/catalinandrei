"use client";

import { useEffect, useState } from "react";
import { Box, Container } from "@chakra-ui/react";
import { Header } from "./components/Header";
import {
  AboutSection,
  CareerSection,
  FooterSection,
  FoundationSection,
  OutsideSection,
  StackSection,
  WorkSection,
} from "./components/ProfileSections";

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sectionIds = ["map", "stack", "work", "experience", "foundation", "outside"];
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
        (window as typeof window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;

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
      className="theme-light"
      minH="100vh"
      bg="var(--page)"
      color="var(--text)"
      overflow="hidden"
    >
      <Box
        position="fixed"
        inset={0}
        pointerEvents="none"
        opacity={0.55}
        style={{
          backgroundImage:
          "linear-gradient(rgba(18,32,29,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(18,32,29,.025) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <Container
        position="relative"
        w="100%"
        maxW="1260px"
        mx="auto"
        px={{ base: 5, md: 10 }}
        pt={{ base: 20, md: 24 }}
        pb={{ base: 5, md: 8 }}
      >
        <Header activeSection={activeSection} toggleTheme={toggleTheme} />
        <AboutSection />
        <StackSection />
        <WorkSection />
        <CareerSection />
        <FoundationSection />
        <OutsideSection />
        <FooterSection />
      </Container>
    </Box>
  );
}

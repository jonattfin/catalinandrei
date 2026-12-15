"use client";

import { useEffect, useState } from "react";
import { Box } from "@chakra-ui/react";

export function SystemMap() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((slide) => (slide + 1) % 3);
    }, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <Box
      position="relative"
      w="100%"
      minH={{ base: "330px", md: "440px" }}
      overflow="hidden"
      aria-label={
        activeSlide === 0
          ? "Illustration of people discovering, using, moving through, and paying for a digital product"
          : activeSlide === 1
            ? "Illustration of somebody calling for emergency help from a smart watch"
            : "Illustration of a coordinated drone network communicating with a ground station"
      }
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
            <path d="M28 0H0V28" fill="none" stroke="var(--line)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="620" height="440" fill="url(#grid)" />

        <g
          className="system-map-slide diagram-label"
          style={{ opacity: activeSlide === 0 ? 1 : 0 }}
        >
          <text x="36" y="42" fill="var(--quiet)" fontSize="10" fontWeight="800" letterSpacing="1.8">HUMAN-CENTERED PRODUCTS</text>
          <text x="36" y="62" fill="var(--text)" fontSize="16" fontWeight="800" letterSpacing="-0.4">From intent to outcome</text>
        </g>

        <g
          className="system-map-slide"
          style={{ opacity: activeSlide === 0 ? 1 : 0, pointerEvents: "none" }}
        >
          <path d="M86 272C155 272 155 170 240 170" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="7 8" className="data-flow-primary" />
          <path d="M310 170C390 170 390 272 474 272" fill="none" stroke="var(--accent-warm)" strokeWidth="2" strokeDasharray="7 8" className="data-flow-secondary" />

          <circle r="5" fill="var(--accent)">
            <animateMotion dur="4.2s" repeatCount="indefinite" path="M86 272C155 272 155 170 240 170" />
          </circle>
          <circle r="5" fill="var(--accent-warm)">
            <animateMotion dur="4.2s" begin="-1.4s" repeatCount="indefinite" path="M310 170C390 170 390 272 474 272" />
          </circle>

          <g>
            <circle cx="86" cy="248" r="18" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M68 318c2-34 10-52 18-52s16 18 18 52" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M76 274l-18 24M96 274l18 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <path d="M75 318l-8 48M97 318l8 48" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="86" cy="248" r="4" fill="var(--accent-warm)" />
          </g>

          <g>
            <circle cx="206" cy="252" r="18" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M188 322c2-34 10-52 18-52s16 18 18 52" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M195 278l-23 20M217 278l23 20" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <path d="M195 322l-8 44M217 322l8 44" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="206" cy="252" r="4" fill="var(--accent)" />
          </g>

          <g>
            <rect x="278" y="118" width="130" height="210" rx="12" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <rect x="289" y="132" width="108" height="168" rx="5" fill="var(--page)" stroke="var(--line)" strokeWidth="1" />
            <circle cx="343" cy="312" r="5" fill="var(--accent)" />
            <rect x="302" y="148" width="82" height="8" rx="4" fill="var(--line)" />
            <rect x="302" y="169" width="60" height="46" rx="5" fill="var(--accent)" opacity="0.22" />
            <circle cx="319" cy="192" r="9" fill="var(--accent)" />
            <rect x="302" y="228" width="82" height="10" rx="5" fill="var(--line)" />
            <rect x="302" y="248" width="58" height="10" rx="5" fill="var(--line)" />
            <rect x="302" y="268" width="82" height="18" rx="9" fill="var(--accent)" />
            <circle cx="372" cy="277" r="4" fill="var(--accent-ink)" />
          </g>

          <g>
            <circle cx="474" cy="248" r="18" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M456 318c2-34 10-52 18-52s16 18 18 52" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M465 274l-20 24M485 274l20 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <path d="M465 318l-8 48M485 318l8 48" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="474" cy="248" r="4" fill="var(--accent-warm)" />
          </g>

          <g>
            <rect x="510" y="158" width="82" height="52" rx="7" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" transform="rotate(-5 551 184)" />
            <rect x="521" y="172" width="16" height="11" rx="2" fill="var(--accent-warm)" transform="rotate(-5 529 178)" />
            <text x="544" y="197" fill="var(--text)" fontSize="10" fontWeight="800" transform="rotate(-5 544 197)">•••• 4821</text>
          </g>

          <g className="diagram-label">
            <text x="48" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">DISCOVER</text>
            <text x="322" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">USE</text>
            <text x="526" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">PAY</text>
          </g>
        </g>

        <g
          className="system-map-slide diagram-label"
          style={{ opacity: activeSlide === 1 ? 1 : 0, pointerEvents: "none" }}
        >
          <text x="36" y="42" fill="var(--quiet)" fontSize="10" fontWeight="800" letterSpacing="1.8">CONNECTED EMERGENCY CARE</text>
          <text x="36" y="62" fill="var(--text)" fontSize="16" fontWeight="800" letterSpacing="-0.4">One signal can save a life</text>

          <circle cx="188" cy="208" r="76" fill="none" stroke="var(--accent-warm)" strokeWidth="2" opacity="0.28" className="emergency-pulse" />
          <circle cx="188" cy="208" r="52" fill="none" stroke="var(--accent-warm)" strokeWidth="2" opacity="0.5" />

          <g>
            <circle cx="188" cy="164" r="22" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M158 294c3-48 14-76 30-76s27 28 30 76" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <path d="M174 220l-34 52M202 220l34 52" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <path d="M174 294l-12 70M202 294l12 70" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="188" cy="164" r="5" fill="var(--accent-warm)" />
          </g>

          <g transform="rotate(-12 242 238)">
            <rect x="230" y="158" width="24" height="48" rx="7" fill="var(--text)" />
            <rect x="233" y="166" width="18" height="32" rx="4" fill="#fff" />
            <circle cx="242" cy="182" r="7" fill="var(--accent-warm)" />
            <path d="M242 178v8M238 182h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          </g>

          <path d="M266 256C330 256 330 154 390 154" fill="none" stroke="var(--accent-warm)" strokeWidth="2" strokeDasharray="7 8" className="data-flow-secondary" />
          <circle r="6" fill="var(--accent-warm)">
            <animateMotion dur="3.8s" repeatCount="indefinite" path="M266 256C330 256 330 154 390 154" />
          </circle>

          <g>
            <rect x="390" y="118" width="178" height="178" rx="12" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="479" cy="182" r="34" fill="#fff" stroke="var(--accent-warm)" strokeWidth="2" />
            <path d="M479 164v36M461 182h36" stroke="var(--accent-warm)" strokeWidth="5" strokeLinecap="round" />
            <text x="479" y="237" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="800" letterSpacing="1">EMERGENCY CALL</text>
            <text x="479" y="258" textAnchor="middle" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.2">SOS / LOCATION / HEART RATE</text>
            <rect x="433" y="272" width="92" height="4" rx="2" fill="var(--accent-warm)" />
          </g>

          <g className="diagram-label">
            <text x="112" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">PERSON</text>
            <text x="220" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">SMART WATCH</text>
            <text x="454" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">RESPONDERS</text>
          </g>
        </g>

        <g
          className="system-map-slide diagram-label"
          style={{ opacity: activeSlide === 2 ? 1 : 0, pointerEvents: "none" }}
        >
          <text x="36" y="42" fill="var(--quiet)" fontSize="10" fontWeight="800" letterSpacing="1.8">AUTONOMOUS DRONE SYSTEM</text>
          <text x="36" y="62" fill="var(--text)" fontSize="16" fontWeight="800" letterSpacing="-0.4">One fleet, shared intelligence</text>

          <path d="M126 184C198 184 238 134 302 134" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="7 8" className="data-flow-primary" />
          <path d="M126 184C210 184 238 252 332 252" fill="none" stroke="var(--accent-warm)" strokeWidth="2" strokeDasharray="7 8" className="data-flow-secondary" />
          <path d="M332 252C404 252 462 208 514 208" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="7 8" className="data-flow-primary" />

          <circle r="5" fill="var(--accent)">
            <animateMotion dur="4.8s" repeatCount="indefinite" path="M126 184C198 184 238 134 302 134C354 134 384 252 332 252C404 252 462 208 514 208" />
          </circle>
          <circle r="4" fill="var(--accent-warm)">
            <animateMotion dur="5.4s" begin="-2s" repeatCount="indefinite" path="M514 208C462 208 404 252 332 252C238 252 210 184 126 184" />
          </circle>

          {[["302", "134"], ["332", "252"], ["514", "208"]].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="34" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.22" className="emergency-pulse" />
              <ellipse cx={cx} cy={cy} rx="32" ry="8" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
              <ellipse cx={cx} cy={cy} rx="12" ry="5" fill="var(--accent)" />
              <path d={`M${Number(cx) - 32} ${cy}l-18-18M${Number(cx) + 32} ${cy}l18-18M${Number(cx) - 32} ${cy}l-18 18M${Number(cx) + 32} ${cy}l18 18`} fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
              <circle cx={Number(cx) - 50} cy={Number(cy) - 18} r="5" fill="var(--panel)" stroke="var(--text)" strokeWidth="1.5" />
              <circle cx={Number(cx) + 50} cy={Number(cy) - 18} r="5" fill="var(--panel)" stroke="var(--text)" strokeWidth="1.5" />
              <circle cx={Number(cx) - 50} cy={Number(cy) + 18} r="5" fill="var(--panel)" stroke="var(--text)" strokeWidth="1.5" />
              <circle cx={Number(cx) + 50} cy={Number(cy) + 18} r="5" fill="var(--panel)" stroke="var(--text)" strokeWidth="1.5" />
            </g>
          ))}

          <g>
            <rect x="66" y="278" width="120" height="86" rx="8" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <rect x="78" y="290" width="96" height="48" rx="4" fill="var(--page)" stroke="var(--line)" strokeWidth="1" />
            <path d="M86 326l18-12 16 6 20-18 26 9" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="126" cy="184" r="7" fill="var(--accent-warm)" />
            <path d="M126 191v87" fill="none" stroke="var(--text)" strokeWidth="2" strokeDasharray="4 6" />
            <text x="126" y="352" textAnchor="middle" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.2">GROUND STATION</text>
          </g>

          <g>
            <rect x="458" y="278" width="112" height="86" rx="8" fill="var(--panel)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="514" cy="318" r="24" fill="var(--page)" stroke="var(--accent-warm)" strokeWidth="2" />
            <path d="M514 300a18 18 0 0 1 18 18M514 336a18 18 0 0 1-18-18" fill="none" stroke="var(--accent-warm)" strokeWidth="2" strokeDasharray="3 5" />
            <circle cx="514" cy="318" r="5" fill="var(--accent-warm)" />
            <text x="514" y="352" textAnchor="middle" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.2">LIVE TELEMETRY</text>
          </g>

          <g className="diagram-label">
            <text x="92" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">COMMAND</text>
            <text x="294" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">DRONE FLEET</text>
            <text x="488" y="390" fill="var(--quiet)" fontSize="9" fontWeight="800" letterSpacing="1.4">TELEMETRY</text>
          </g>
        </g>
      </svg>

      <Box
        position="absolute"
        right={4}
        bottom={4}
        display="flex"
        gap={2}
        zIndex={2}
      >
        {[0, 1, 2].map((slide) => (
          <Box
            key={slide}
            as="button"
            aria-label={
              slide === 0
                ? "Show product journey"
                : slide === 1
                  ? "Show emergency call journey"
                  : "Show drone fleet journey"
            }
            aria-current={activeSlide === slide ? "true" : undefined}
            w={activeSlide === slide ? "24px" : "8px"}
            h="8px"
            rounded="full"
            border="0"
            p={0}
            bg={activeSlide === slide ? "var(--text)" : "var(--line)"}
            transition="width 180ms ease, background 180ms ease"
            onClick={() => setActiveSlide(slide)}
          />
        ))}
      </Box>
    </Box>
  );
}

import { Box } from "@chakra-ui/react";

export function SystemMap() {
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

import { useId, type SVGProps } from "react";

/**
 * On-brand illustrated banners for blog posts, built entirely in code (no external
 * image generator used) so every post gets a crisp, infinitely-scalable, theme-matched
 * graphic that loads instantly and never needs hosting. Palette matches the site's
 * CSS variables in globals.css: brand-500 #10b981, brand-600 #059669, brand-700 #047857,
 * ink #0f172a, surface #f8fafc.
 */

type ArtProps = SVGProps<SVGSVGElement>;

function Frame({
  id,
  className,
  children,
  ...props
}: ArtProps & { id: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 240"
      className={`h-auto w-full ${className ?? ""}`}
      role="img"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="400" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#10b981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#064e3b" floodOpacity="0.28" />
        </filter>
      </defs>

      <rect width="400" height="240" rx="24" fill={`url(#${id}-bg)`} />
      {/* soft depth blobs */}
      <circle cx="360" cy="30" r="90" fill="#ffffff" opacity="0.07" />
      <circle cx="20" cy="220" r="110" fill="#000000" opacity="0.08" />
      {/* subtle dot texture */}
      <g fill="#ffffff" opacity="0.18">
        <circle cx="30" cy="40" r="2.2" />
        <circle cx="46" cy="40" r="2.2" />
        <circle cx="30" cy="56" r="2.2" />
        <circle cx="370" cy="200" r="2.2" />
        <circle cx="354" cy="200" r="2.2" />
        <circle cx="370" cy="184" r="2.2" />
      </g>

      {children}
    </svg>
  );
}

function Chip({
  x,
  y,
  rotate = 0,
  filterId,
  children,
}: {
  x: number;
  y: number;
  rotate?: number;
  filterId: string;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} filter={`url(#${filterId})`}>
      <rect x={-34} y={-15} width="68" height="30" rx="10" fill="#ffffff" />
      <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857" fontFamily="ui-sans-serif, system-ui, sans-serif">
        {children}
      </text>
    </g>
  );
}

export function PercentageArt(props: ArtProps) {
  const id = useId();
  const chipFilter = `${id}-chip-shadow`;
  return (
    <Frame id={id} {...props}>
      <defs>
        <filter id={chipFilter} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#064e3b" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        <circle cx="160" cy="95" r="21" fill="none" stroke="#ffffff" strokeWidth="9" />
        <circle cx="240" cy="155" r="21" fill="none" stroke="#ffffff" strokeWidth="9" />
        <line x1="150" y1="168" x2="250" y2="82" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" />
      </g>
      <Chip x={88} y={58} rotate={-8} filterId={chipFilter}>20%</Chip>
      <Chip x={312} y={182} rotate={8} filterId={chipFilter}>150</Chip>
    </Frame>
  );
}

export function TrendArt(props: ArtProps) {
  const id = useId();
  const chipFilter = `${id}-chip-shadow`;
  const bars = [
    { x: 120, h: 40 },
    { x: 160, h: 65 },
    { x: 200, h: 55 },
    { x: 240, h: 90 },
    { x: 280, h: 115 },
  ];
  return (
    <Frame id={id} {...props}>
      <defs>
        <filter id={chipFilter} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#064e3b" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        {bars.map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={190 - b.h}
            width="26"
            height={b.h}
            rx="7"
            fill="#ffffff"
            opacity="0.92"
          />
        ))}
        <polyline
          points="120,150 160,125 200,135 240,100 280,75"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M280 75 L298 70 L292 88 Z" fill="#ffffff" />
      </g>
      <Chip x={100} y={55} rotate={-8} filterId={chipFilter}>+25%</Chip>
      <Chip x={322} y={190} rotate={6} filterId={chipFilter}>−10%</Chip>
    </Frame>
  );
}

export function DiscountArt(props: ArtProps) {
  const id = useId();
  const chipFilter = `${id}-chip-shadow`;
  return (
    <Frame id={id} {...props}>
      <defs>
        <filter id={chipFilter} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#064e3b" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`} transform="translate(200 120) rotate(-8)">
        <path
          d="M-70 -46 L28 -46 Q40 -46 48 -38 L74 -12 Q82 -4 82 8 Q82 20 74 28 L28 74 Q20 82 8 82 Q-4 82 -12 74 L-58 28 Q-70 16 -70 0 Z"
          fill="#ffffff"
        />
        <circle cx="-42" cy="-18" r="11" fill={`url(#${id}-bg)`} />
        <text
          x="14"
          y="20"
          textAnchor="middle"
          fontSize="40"
          fontWeight="800"
          fill="#047857"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          %
        </text>
      </g>
      {/* sparkles */}
      <g fill="#ffffff" opacity="0.9">
        <path d="M110 70 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 Z" />
        <path d="M312 150 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 Z" />
      </g>
      <Chip x={100} y={185} rotate={-6} filterId={chipFilter}>SALE</Chip>
      <Chip x={318} y={62} rotate={8} filterId={chipFilter}>OFF</Chip>
    </Frame>
  );
}

export function MentalMathArt(props: ArtProps) {
  const id = useId();
  const chipFilter = `${id}-chip-shadow`;
  return (
    <Frame id={id} {...props}>
      <defs>
        <filter id={chipFilter} x="-60%" y="-60%" width="220%" height="220%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#064e3b" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter={`url(#${id}-shadow)`}>
        {/* bulb */}
        <path
          d="M200 55 a38 38 0 0 1 24 68 q-8 7 -8 18 v6 h-32 v-6 q0 -11 -8 -18 a38 38 0 0 1 24 -68 Z"
          fill="#ffffff"
        />
        <rect x="184" y="147" width="32" height="10" rx="3" fill="#ffffff" />
        <rect x="188" y="159" width="24" height="8" rx="3" fill="#ffffff" />
        <text
          x="200"
          y="108"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          fill="#047857"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          %
        </text>
        {/* rays */}
        <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round">
          <line x1="200" y1="20" x2="200" y2="34" />
          <line x1="150" y1="40" x2="160" y2="50" />
          <line x1="250" y1="40" x2="240" y2="50" />
        </g>
      </g>
      <Chip x={86} y={70} rotate={-8} filterId={chipFilter}>×2</Chip>
      <Chip x={316} y={190} rotate={8} filterId={chipFilter}>÷10</Chip>
    </Frame>
  );
}

export const blogArt: Record<string, (props: ArtProps) => React.JSX.Element> = {
  "how-to-calculate-percentage": PercentageArt,
  "how-to-calculate-percentage-increase-decrease": TrendArt,
  "how-to-calculate-discount-percentage": DiscountArt,
  "mental-math-percentage-tricks": MentalMathArt,
};

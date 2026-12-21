import { cn } from "cn";

export interface HeroStoryProps {
  className?: string;
}

const STAR_POINTS = [136, 176, 216, 256, 296].map((cx) => {
  const cy = 444;
  return `${cx},${cy - 13} ${cx + 4},${cy - 3.5} ${cx + 14.3},${cy - 2.6} ${cx + 6.4},${cy + 4.1} ${cx + 8.8},${cy + 14.1} ${cx},${cy + 8.8} ${cx - 8.8},${cy + 14.1} ${cx - 6.4},${cy + 4.1} ${cx - 14.3},${cy - 2.6} ${cx - 4},${cy - 3.5}`;
});

/**
 * Animated Studio Artboard story illustrating the 3-step customer journey:
 * Google search -> Mobile website -> WhatsApp enquiry.
 * Uses theme CSS variables so a single inline SVG adapts to both light and dark modes,
 * and shows the complete final frame when prefers-reduced-motion is enabled.
 */
export function HeroStory({ className }: HeroStoryProps) {
  return (
    <div
      className={cn(
        "w-full max-w-2xl mx-auto lg:max-w-none animate-hero-visual",
        className
      )}
    >
      <div className="relative rounded-2xl sm:rounded-3xl bento-card overflow-hidden p-2 sm:p-3.5 shadow-xl shadow-black/5 dark:shadow-black/30">
        {/* Corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 right-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 right-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>

        {/* Studio Artboard top bar */}
        <div className="flex items-center justify-between gap-2 px-3 pb-2 mb-1.5 border-b border-border/70 font-mono text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-border hero-story-step-1" />
            <span className="h-2 w-2 rounded-full bg-border hero-story-step-2" />
            <span className="h-2 w-2 rounded-full bg-border hero-story-step-3" />
          </div>
          <span className="truncate">
            01 Google → 02 Website → 03 WhatsApp
          </span>
        </div>

        {/* Single theme-aware animated SVG story */}
        <svg
          viewBox="40 60 1560 1040"
          role="img"
          aria-labelledby="hero-story-title hero-story-desc"
          className="block w-full h-auto select-none"
          fontFamily="var(--font-inter), Inter, Arial, sans-serif"
        >
          <title id="hero-story-title">
            How your website brings you customers
          </title>
          <desc id="hero-story-desc">
            Animated three-step story: first, a customer searches Google for
            best cafe near me and sees your business as the top result; second,
            they open your fast mobile website to explore and tap Book now or
            Chat; third, a new customer enquiry arrives directly on WhatsApp.
          </desc>

          {/* Step Captions */}
          <g>
            <circle
              cx="110"
              cy="122"
              r="30"
              fill="none"
              stroke="var(--theme-primary-end)"
              strokeWidth="3"
            />
            <text
              x="110"
              y="133"
              textAnchor="middle"
              fontSize="30"
              fontWeight="600"
              fill="var(--theme-fg)"
            >
              1
            </text>
            <text
              x="156"
              y="134"
              fontSize="32"
              fontWeight="600"
              fill="var(--theme-fg)"
            >
              Customers find you on Google
            </text>

            <circle
              cx="970"
              cy="122"
              r="30"
              fill="none"
              stroke="var(--theme-primary-end)"
              strokeWidth="3"
            />
            <text
              x="970"
              y="133"
              textAnchor="middle"
              fontSize="30"
              fontWeight="600"
              fill="var(--theme-fg)"
            >
              2
            </text>
            <text
              x="1016"
              y="134"
              fontSize="32"
              fontWeight="600"
              fill="var(--theme-fg)"
            >
              They love your website
            </text>

            <circle
              cx="110"
              cy="712"
              r="30"
              fill="none"
              stroke="var(--theme-primary-end)"
              strokeWidth="3"
            />
            <text
              x="110"
              y="723"
              textAnchor="middle"
              fontSize="30"
              fontWeight="600"
              fill="var(--theme-fg)"
            >
              3
            </text>
            <text
              x="156"
              y="724"
              fontSize="32"
              fontWeight="600"
              fill="var(--theme-fg)"
            >
              Enquiries arrive on WhatsApp
            </text>
          </g>

          {/* 1. GOOGLE SEARCH CARD */}
          <g>
            <rect
              x="80"
              y="176"
              width="704"
              height="440"
              rx="36"
              fill="var(--theme-surface)"
              stroke="var(--theme-border)"
              strokeWidth="2.5"
            />
            {/* Search bar */}
            <rect
              x="112"
              y="208"
              width="640"
              height="76"
              rx="38"
              fill="var(--theme-bg)"
              stroke="var(--theme-border)"
              strokeWidth="2"
            />
            <circle
              cx="164"
              cy="244"
              r="15"
              fill="none"
              stroke="var(--theme-muted-fg)"
              strokeWidth="5"
            />
            <line
              x1="175"
              y1="255"
              x2="190"
              y2="270"
              stroke="var(--theme-muted-fg)"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Typed query + caret */}
            <text
              x="216"
              y="255"
              fontSize="30"
              fill="var(--theme-fg)"
              className="hero-story-query"
            >
              best cafe near me
            </text>
            <rect
              x="216"
              y="228"
              width="3"
              height="34"
              rx="1.5"
              fill="var(--theme-primary-end)"
              className="hero-story-caret"
            />

            {/* Top Result Card */}
            <g className="hero-story-result">
              <rect
                x="112"
                y="312"
                width="640"
                height="170"
                rx="26"
                fill="color-mix(in srgb, var(--theme-primary-end) 12%, var(--theme-surface))"
                stroke="var(--theme-primary-end)"
                strokeWidth="3"
              />
              <circle cx="170" cy="372" r="30" fill="var(--theme-primary)" />
              <path
                d="M156 372 l10 10 l20 -22"
                stroke="var(--theme-fg-on-primary)"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="220"
                y="368"
                fontSize="32"
                fontWeight="700"
                fill="var(--theme-fg)"
              >
                Your Business Name
              </text>
              <text
                x="220"
                y="402"
                fontSize="24"
                fill="var(--theme-primary-end)"
              >
                yourbusiness.com
              </text>
              {STAR_POINTS.map((points, idx) => (
                <polygon
                  key={idx}
                  points={points}
                  fill="var(--theme-primary-end)"
                />
              ))}
              <text
                x="352"
                y="454"
                fontSize="24"
                fill="var(--theme-muted-fg)"
              >
                Open now
              </text>
              <rect
                x="590"
                y="330"
                width="140"
                height="44"
                rx="22"
                fill="var(--theme-primary)"
              />
              <text
                x="660"
                y="361"
                textAnchor="middle"
                fontSize="22"
                fontWeight="700"
                fill="var(--theme-fg-on-primary)"
              >
                Top result
              </text>
            </g>

            {/* Muted skeleton results below */}
            <rect
              x="112"
              y="504"
              width="470"
              height="18"
              rx="9"
              fill="var(--theme-fg)"
              fillOpacity="0.12"
            />
            <rect
              x="112"
              y="538"
              width="360"
              height="14"
              rx="7"
              fill="var(--theme-fg)"
              fillOpacity="0.08"
            />
            <rect
              x="112"
              y="570"
              width="420"
              height="14"
              rx="7"
              fill="var(--theme-fg)"
              fillOpacity="0.06"
            />
          </g>

          {/* Connector 1: Google -> Phone */}
          <g className="hero-story-connector-1">
            <path
              d="M 796 360 C 860 360 860 470 906 470"
              stroke="var(--theme-primary-end)"
              strokeWidth="5"
              strokeDasharray="4 16"
              strokeLinecap="round"
              fill="none"
            />
            <polygon
              points="0,-13 24,0 0,13"
              fill="var(--theme-primary-end)"
              transform="translate(914 470)"
            />
          </g>

          {/* 2. PHONE WEBSITE PREVIEW */}
          <g>
            {/* Outer frame & screen */}
            <rect
              x="944"
              y="170"
              width="440"
              height="860"
              rx="76"
              fill="var(--theme-surface)"
              stroke="var(--theme-fg)"
              strokeWidth="5"
            />
            <rect
              x="962"
              y="188"
              width="404"
              height="824"
              rx="60"
              fill="var(--theme-bg)"
            />
            <rect
              x="1100"
              y="204"
              width="128"
              height="30"
              rx="15"
              fill="var(--theme-primary)"
            />

            {/* Animated phone page content */}
            <g className="hero-story-phone-content">
              <circle cx="1000" cy="290" r="22" fill="var(--theme-primary)" />
              <rect
                x="1034"
                y="276"
                width="110"
                height="14"
                rx="7"
                fill="var(--theme-fg)"
                fillOpacity="0.85"
              />
              <rect
                x="1034"
                y="298"
                width="70"
                height="10"
                rx="5"
                fill="var(--theme-fg)"
                fillOpacity="0.32"
              />
              <rect
                x="1300"
                y="276"
                width="40"
                height="6"
                rx="3"
                fill="var(--theme-fg)"
                fillOpacity="0.55"
              />
              <rect
                x="1300"
                y="290"
                width="40"
                height="6"
                rx="3"
                fill="var(--theme-fg)"
                fillOpacity="0.55"
              />
              <rect
                x="1300"
                y="304"
                width="40"
                height="6"
                rx="3"
                fill="var(--theme-fg)"
                fillOpacity="0.55"
              />

              {/* Hero visual inside phone */}
              <rect
                x="988"
                y="340"
                width="352"
                height="250"
                rx="30"
                fill="color-mix(in srgb, var(--theme-primary-end) 18%, var(--theme-surface))"
              />
              <circle
                cx="1260"
                cy="420"
                r="46"
                fill="var(--theme-primary-end)"
                fillOpacity="0.35"
              />
              <path
                d="M988 530 C 1060 470 1120 560 1200 500 C 1260 455 1300 500 1340 480 L1340 560 a30 30 0 0 1 -30 30 L1018 590 a30 30 0 0 1 -30 -30 Z"
                fill="var(--theme-primary-end)"
                fillOpacity="0.30"
              />
              <rect
                x="1018"
                y="380"
                width="170"
                height="20"
                rx="10"
                fill="var(--theme-fg)"
                fillOpacity="0.85"
              />
              <rect
                x="1018"
                y="414"
                width="120"
                height="14"
                rx="7"
                fill="var(--theme-fg)"
                fillOpacity="0.35"
              />

              {/* Headline & subcopy placeholders */}
              <rect
                x="988"
                y="624"
                width="300"
                height="24"
                rx="12"
                fill="var(--theme-fg)"
                fillOpacity="0.90"
              />
              <rect
                x="988"
                y="662"
                width="220"
                height="24"
                rx="12"
                fill="var(--theme-fg)"
                fillOpacity="0.90"
              />
              <rect
                x="988"
                y="704"
                width="330"
                height="12"
                rx="6"
                fill="var(--theme-fg)"
                fillOpacity="0.24"
              />
              <rect
                x="988"
                y="726"
                width="270"
                height="12"
                rx="6"
                fill="var(--theme-fg)"
                fillOpacity="0.16"
              />

              {/* Book now + Chat buttons */}
              <rect
                x="988"
                y="768"
                width="190"
                height="68"
                rx="34"
                fill="var(--theme-primary)"
              />
              <text
                x="1083"
                y="813"
                textAnchor="middle"
                fontSize="26"
                fontWeight="700"
                fill="var(--theme-fg-on-primary)"
              >
                Book now
              </text>
              <rect
                x="1193"
                y="769"
                width="146"
                height="66"
                rx="33"
                fill="var(--theme-surface)"
                stroke="var(--theme-primary-end)"
                strokeWidth="3"
              />
              <path
                d="M-18 -17 h36 a9 9 0 0 1 9 9 v16 a9 9 0 0 1 -9 9 h-16 l-12 11 v-11 h-8 a9 9 0 0 1 -9 -9 v-16 a9 9 0 0 1 9 -9z"
                fill="var(--theme-fg)"
                transform="translate(1228 799) scale(0.6)"
              />
              <text
                x="1296"
                y="811"
                textAnchor="middle"
                fontSize="24"
                fontWeight="700"
                fill="var(--theme-fg)"
              >
                Chat
              </text>

              {/* Feature cards */}
              <rect
                x="988"
                y="868"
                width="168"
                height="112"
                rx="22"
                fill="var(--theme-surface)"
                stroke="var(--theme-border)"
                strokeWidth="2"
              />
              <rect
                x="1008"
                y="896"
                width="28"
                height="3"
                rx="1.5"
                fill="var(--theme-primary-end)"
              />
              <rect
                x="1008"
                y="920"
                width="110"
                height="12"
                rx="6"
                fill="var(--theme-fg)"
                fillOpacity="0.55"
              />
              <rect
                x="1008"
                y="942"
                width="74"
                height="10"
                rx="5"
                fill="var(--theme-fg)"
                fillOpacity="0.24"
              />

              <rect
                x="1172"
                y="868"
                width="168"
                height="112"
                rx="22"
                fill="var(--theme-surface)"
                stroke="var(--theme-border)"
                strokeWidth="2"
              />
              <rect
                x="1192"
                y="896"
                width="28"
                height="3"
                rx="1.5"
                fill="var(--theme-primary-end)"
              />
              <rect
                x="1192"
                y="920"
                width="110"
                height="12"
                rx="6"
                fill="var(--theme-fg)"
                fillOpacity="0.55"
              />
              <rect
                x="1192"
                y="942"
                width="74"
                height="10"
                rx="5"
                fill="var(--theme-fg)"
                fillOpacity="0.24"
              />
            </g>

            {/* Floating callout chips */}
            <g className="hero-story-chip-1">
              <rect
                x="1302"
                y="344"
                width="250"
                height="84"
                rx="42"
                fill="var(--theme-surface)"
                stroke="var(--theme-primary-end)"
                strokeWidth="2.5"
              />
              <circle
                cx="1346"
                cy="386"
                r="24"
                fill="none"
                stroke="var(--theme-primary-end)"
                strokeWidth="2.5"
              />
              <path
                d="M1349 372 l-12 18 h9 l-3 14 l13 -19 h-9z"
                fill="var(--theme-primary-end)"
              />
              <text
                x="1386"
                y="396"
                fontSize="28"
                fontWeight="700"
                fill="var(--theme-fg)"
              >
                Loads fast
              </text>
            </g>

            <g className="hero-story-chip-2">
              <rect
                x="1256"
                y="664"
                width="296"
                height="84"
                rx="42"
                fill="var(--theme-surface)"
                stroke="var(--theme-primary-end)"
                strokeWidth="2.5"
              />
              <circle
                cx="1300"
                cy="706"
                r="24"
                fill="none"
                stroke="var(--theme-primary-end)"
                strokeWidth="2.5"
              />
              <path
                d="M1290 716 l2 -9 l13 -13 l7 7 l-13 13 z"
                fill="var(--theme-primary-end)"
              />
              <text
                x="1340"
                y="716"
                fontSize="28"
                fontWeight="700"
                fill="var(--theme-fg)"
              >
                Edit it yourself
              </text>
            </g>
          </g>

          {/* Connector 2: Phone -> WhatsApp Enquiry */}
          <g className="hero-story-connector-2">
            <path
              d="M 934 930 C 900 930 892 900 868 900"
              stroke="var(--theme-primary-end)"
              strokeWidth="5"
              strokeDasharray="4 16"
              strokeLinecap="round"
              fill="none"
            />
            <polygon
              points="0,-13 24,0 0,13"
              fill="var(--theme-primary-end)"
              transform="translate(858 900) rotate(180)"
            />
          </g>

          {/* 3. WHATSAPP ENQUIRY CARD */}
          <g>
            {/* Subtle base shell so the area stays grounded between loops */}
            <rect
              x="80"
              y="762"
              width="740"
              height="300"
              rx="36"
              fill="var(--theme-surface)"
              fillOpacity="0.45"
              stroke="var(--theme-border)"
              strokeWidth="2"
              strokeDasharray="8 8"
            />

            <g className="hero-story-wa-card">
              <rect
                x="80"
                y="762"
                width="740"
                height="300"
                rx="36"
                fill="var(--theme-surface)"
                stroke="var(--theme-border)"
                strokeWidth="2.5"
              />
              <circle cx="150" cy="830" r="38" fill="var(--theme-primary)" />
              <circle
                cx="180"
                cy="802"
                r="10"
                fill="var(--chart-2)"
                stroke="var(--theme-surface)"
                strokeWidth="3"
              />
              <path
                d="M-18 -17 h36 a9 9 0 0 1 9 9 v16 a9 9 0 0 1 -9 9 h-16 l-12 11 v-11 h-8 a9 9 0 0 1 -9 -9 v-16 a9 9 0 0 1 9 -9z"
                fill="var(--theme-fg-on-primary)"
                transform="translate(150 825)"
              />
              <text
                x="210"
                y="822"
                fontSize="34"
                fontWeight="700"
                fill="var(--theme-fg)"
              >
                New enquiry
              </text>
              <text
                x="210"
                y="858"
                fontSize="24"
                fill="var(--theme-muted-fg)"
              >
                Just now
              </text>

              <g className="hero-story-wa-badge">
                <circle
                  cx="760"
                  cy="830"
                  r="20"
                  fill="none"
                  stroke="var(--theme-primary-end)"
                  strokeWidth="2.5"
                />
                <path
                  d="M751 830 l7 7 l12 -14"
                  stroke="var(--theme-primary-end)"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              <rect
                x="112"
                y="896"
                width="620"
                height="124"
                rx="30"
                fill="color-mix(in srgb, var(--theme-primary-end) 12%, var(--theme-surface))"
                stroke="var(--theme-primary-end)"
                strokeOpacity="0.55"
                strokeWidth="2.5"
              />
              <text x="146" y="948" fontSize="30" fill="var(--theme-fg)">
                Hi! I&apos;d love to know more
              </text>
              <text x="146" y="990" fontSize="30" fill="var(--theme-fg)">
                about your services.
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

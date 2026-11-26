/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckIcon,
  InfoIcon,
  ListOrderedIcon,
  XIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { homeFeaturesData } from "../../assets/assets";

/* ---------- Example output per capability ----------
   Data and wording come from the real analysis dashboard. */

type Tone = "good" | "warn" | "info";
type Status = "good" | "warn" | "critical" | "info";
type Tag = "Critical" | "Warning" | "Info";

type Row = {
  label: string;
  value?: string; // right-aligned text
  status?: Status; // icon
  bar?: number; // 0-100 fill
  tone?: Tone; // bar colour
  tag?: Tag; // severity badge, shown before the label
};
type Preview = {
  big: string;
  unit: string;
  bigTone?: "good" | "warn";
  trend?: boolean; // show an up arrow after the big number
  rows: Row[];
};

const previews: [string, Preview][] = [
  [
    "score",
    {
      big: "75",
      unit: "SEO score",
      bigTone: "warn",
      rows: [
        { label: "Meta description", status: "critical", value: "45 chars" },
        { label: "Page content", status: "critical", value: "159 words" },
        { label: "Page title", status: "warn", value: "31 chars" },
        {
          label: "Heading hierarchy",
          status: "warn",
          value: "17 H2s, 0 H3–H6s",
        },
        { label: "H1 tag", status: "good", value: "1 found" },
      ],
    },
  ],
  [
    "performance",
    {
      big: "90",
      unit: "Performance",
      bigTone: "good",
      rows: [
        { label: "Load time", bar: 72, value: "2038ms", tone: "info" },
        { label: "Page size", bar: 84, value: "624KB", tone: "good" },
        {
          label: "Load time is acceptable but could be further optimized",
          tag: "Info",
        },
      ],
    },
  ],
  [
    "best",
    {
      big: "88",
      unit: "Best Practices",
      bigTone: "good",
      rows: [
        { label: "Internal links", status: "good", value: "148" },
        { label: "External links", status: "info", value: "0" },
        { label: "Total links", status: "good", value: "167" },
      ],
    },
  ],
  [
    "accessib",
    {
      big: "85",
      unit: "Accessibility",
      bigTone: "good",
      rows: [
        { label: "Total images", value: "19" },
        { label: "With alt text", bar: 84, value: "16", tone: "good" },
        { label: "Missing alt text", bar: 16, value: "3", tone: "warn" },
        { label: "3 images are missing alt text", tag: "Warning" },
      ],
    },
  ],
  [
    "rank",
    {
      big: "#12",
      unit: "ranking position",
      bigTone: "good",
      trend: true,
      rows: [
        { label: "Keyword", value: "seo audit tool" },
        { label: "Website", value: "example.com" },
        { label: "Position", status: "good", value: "#12" },
        { label: "Keyword growth", status: "good", value: "+28%" },
      ],
    },
  ],
  [
    "keyword",
    {
      big: "10",
      unit: "top keywords",
      rows: [
        { label: "agents", bar: 100, value: "0.044%", tone: "info" },
        { label: "apps", bar: 84, value: "0.037%", tone: "info" },
        { label: "infrastructure", bar: 84, value: "0.037%", tone: "info" },
        { label: "deploy", bar: 84, value: "0.037%", tone: "info" },
      ],
    },
  ],
  [
    "fix",
    {
      big: "7",
      unit: "issues found",
      rows: [
        { label: "Meta description is too short (45 chars)", tag: "Critical" },
        { label: "Page content is too thin (159 words)", tag: "Critical" },
        {
          label: "Page title is shorter than optimal length (31 chars)",
          tag: "Warning",
        },
        { label: "3 images are missing alt text", tag: "Warning" },
      ],
    },
  ],
];

const findPreview = (title: string): Preview | undefined => {
  const t = (title || "").toLowerCase();
  return previews.find(([key]) => t.includes(key))?.[1];
};

const barColor: Record<Tone, string> = {
  good: "bg-green-500",
  warn: "bg-amber-500",
  info: "bg-primary",
};

const tagStyle: Record<Tag, string> = {
  Critical: "border-red-500/30 bg-red-500/10 text-red-500",
  Warning: "border-amber-500/30 bg-amber-500/10 text-amber-500",
  Info: "border-blue-500/30 bg-blue-500/10 text-blue-500",
};

const statusStyle: Record<Status, string> = {
  good: "bg-green-500/15 text-green-500",
  warn: "bg-amber-500/15 text-amber-500",
  critical: "bg-red-500/15 text-red-500",
  info: "bg-blue-500/15 text-blue-500",
};

function StatusIcon({ status }: { status: Status }) {
  const props = { size: 11, strokeWidth: 3 };
  return (
    <span
      className={`flex size-5 shrink-0 items-center justify-center rounded-full ${statusStyle[status]}`}
    >
      {status === "good" && <CheckIcon {...props} />}
      {status === "warn" && <AlertTriangleIcon size={11} />}
      {status === "critical" && <XIcon {...props} />}
      {status === "info" && <InfoIcon size={11} />}
    </span>
  );
}

/* One panel for every screen size. It scales with Tailwind breakpoints:
   compact on phones, full size from `sm` (tablets) up. `stage` adds the
   fixed minimum height used by the desktop side panel. */
function PreviewPanel({
  data,
  stage = false,
}: {
  data: Preview;
  stage?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-background/60 p-3.5 sm:p-5 ${
        stage ? "min-h-[19rem]" : ""
      }`}
    >
      <div className="flex items-end justify-between border-b border-border pb-3 sm:pb-4">
        <div className="flex items-baseline gap-2">
          <span
            className={`dm-serif text-3xl leading-none sm:text-5xl ${
              data.bigTone === "good"
                ? "text-green-500"
                : data.bigTone === "warn"
                  ? "text-amber-500"
                  : "text-foreground"
            }`}
          >
            {data.big}
            {data.trend && (
              <ArrowUpIcon
                strokeWidth={3}
                className="ml-1 inline-block size-5 align-baseline sm:size-7"
              />
            )}
          </span>
          <span className="text-xs text-muted-foreground sm:text-sm">
            {data.unit}
          </span>
        </div>
        {/* Hidden on phones so the header never crowds */}
        <span className="hidden text-xs text-muted-foreground/70 sm:block">
          Example output
        </span>
      </div>

      <ul className="divide-y divide-border/70">
        {data.rows.map((r, i) => (
          <li
            key={r.label}
            className="flex items-center gap-2 py-2 text-xs sm:gap-3 sm:py-3 sm:text-sm"
          >
            {r.tag && (
              <span
                className={`shrink-0 rounded-full border px-1.5 py-0.5 text-[10px] font-medium sm:px-2 sm:text-[11px] ${tagStyle[r.tag]}`}
              >
                {r.tag}
              </span>
            )}

            <span
              className={`min-w-0 flex-1 text-foreground/85 ${
                r.tag ? "text-xs leading-snug sm:text-[13px]" : "truncate"
              }`}
            >
              {r.label}
            </span>

            {r.bar !== undefined && (
              <span className="h-1.5 w-12 shrink-0 overflow-hidden rounded-full bg-muted sm:w-20">
                <span
                  className={`rk-grow block h-full rounded-full ${barColor[r.tone ?? "info"]}`}
                  style={
                    { width: `${r.bar}%`, "--i": i } as React.CSSProperties
                  }
                />
              </span>
            )}

            {r.value && (
              <span className="shrink-0 text-right text-[11px] text-muted-foreground sm:text-xs">
                {r.value}
              </span>
            )}

            {r.status && <StatusIcon status={r.status} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Rank Tracking is a separate tool from the audit. If it isn't in
   homeFeaturesData yet, it's appended here so it always shows. */
const rankTrackingFeature = {
  title: "Rank Tracking",
  desc: "Enter a keyword and your website URL to see exactly where your site ranks in search results.",
  icon: <ListOrderedIcon size={18} />,
};

/* Collapsed rows must not be reachable by keyboard or screen reader.
   Set via a ref so it works on React 18 and 19 alike. */
const setInert = (isInert: boolean) => (el: HTMLDivElement | null) => {
  if (!el) return;
  if (isInert) el.setAttribute("inert", "");
  else el.removeAttribute("inert");
};

export default function Features() {
  const base: any[] = homeFeaturesData;
  const features: any[] = base.some((f: any) => /rank|track/i.test(f.title))
    ? base
    : [...base, rankTrackingFeature];
  const [active, setActive] = useState(0);
  /* Phones/tablets: a row can be closed again by tapping it.
     Desktop: one capability is always selected, so this stays true there. */
  const [expanded, setExpanded] = useState(true);

  const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setExpanded(true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Hover and focus only select on desktop. On touch, the browser fires
     them just before the tap's click, which would fight the toggle. */
  const selectOnDesktop = (i: number) => {
    if (!isDesktop()) return;
    setActive(i);
    setExpanded(true);
  };

  const handleClick = (i: number, el: HTMLElement) => {
    if (isDesktop()) {
      setActive(i);
      setExpanded(true);
      return;
    }
    if (i === active && expanded) {
      setExpanded(false); // tap an open row to close it
    } else {
      setActive(i);
      setExpanded(true);
      keepInView(el);
    }
  };
  const current = features[active];
  const preview = current ? findPreview(current.title) : undefined;

  /* On phones, keep the tapped row in view once the previous one has closed */
  const keepInView = (el: HTMLElement) => {
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.setTimeout(
      () =>
        el.scrollIntoView({
          block: "nearest",
          behavior: reduce ? "auto" : "smooth",
        }),
      320,
    );
  };

  return (
    <section className="relative py-16 sm:py-24 md:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-border"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <h2 className="dm-serif mb-3 text-3xl font-normal leading-[1.05] tracking-tight text-foreground text-balance sm:mb-4 sm:text-4xl md:text-5xl">
            Everything you need to rank higher
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Real browser rendering meets AI analysis. Get the same view search
            engines see, plus actionable fixes ranked by impact.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Index: hover, focus or tap a capability */}
          <ul className="border-b border-border">
            {features.map((f: any, i: number) => {
              const isActive = i === active && expanded;
              const rowPreview = findPreview(f.title);

              return (
                <li key={f.title} className="border-t border-border">
                  <button
                    type="button"
                    onMouseEnter={() => selectOnDesktop(i)}
                    onFocus={() => selectOnDesktop(i)}
                    onClick={(e) => handleClick(i, e.currentTarget)}
                    aria-expanded={isActive}
                    className="group relative flex w-full items-center gap-3 py-4 text-left outline-none sm:gap-4 lg:py-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 h-full w-0.5 origin-top bg-primary transition-transform duration-300 ${
                        isActive ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                    <span
                      className={`dm-serif text-xl leading-tight transition-all duration-300 group-focus-visible:text-foreground sm:text-[1.65rem] ${
                        isActive
                          ? "translate-x-2.5 text-foreground sm:translate-x-4"
                          : "text-muted-foreground/60 group-hover:text-muted-foreground"
                      }`}
                    >
                      {f.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto flex size-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 sm:size-9 [&_svg]:size-4 ${
                        isActive
                          ? "border-primary bg-primary text-background"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {f.icon}
                    </span>
                  </button>

                  {/* Mobile / tablet: description + example open inline */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${
                      isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden" ref={setInert(!isActive)}>
                      <div className="space-y-3 pb-5 pl-2.5 pr-1 sm:pl-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {f.desc}
                        </p>
                        {rowPreview && (
                          /* key remounts it on open so the bars animate in */
                          <PreviewPanel
                            key={isActive ? "open" : "closed"}
                            data={rowPreview}
                          />
                        )}
                        {/rank/i.test(f.title) && (
                          <Link
                            to="/rank-tracker"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                          >
                            Open Rank Tracker
                            <ArrowRightIcon size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop stage: example output + explanation */}
          {current && (
            <div className="hidden self-start rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-28 lg:block">
              <div key={active} className="rk-swap space-y-5">
                {preview ? (
                  <PreviewPanel data={preview} stage />
                ) : (
                  /* Fallback for a feature with no example yet */
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-background [&_svg]:size-5"
                    >
                      {current.icon}
                    </span>
                    <h3 className="dm-serif text-2xl text-foreground">
                      {current.title}
                    </h3>
                  </div>
                )}

                <div className="px-1 pb-1">
                  <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                    {current.desc}
                  </p>
                  {/rank/i.test(current.title) && (
                    <Link
                      to="/rank-tracker"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
                    >
                      Open Rank Tracker
                      <ArrowRightIcon size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

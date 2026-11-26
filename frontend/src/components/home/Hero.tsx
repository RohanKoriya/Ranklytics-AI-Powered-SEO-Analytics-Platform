import {
  ArrowRightIcon,
  ArrowUpIcon,
  TriangleAlertIcon,
  TrendingUpIcon,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

const cardBase =
  "rk-float absolute rounded-2xl border border-border bg-card/90 px-4 py-3 text-left shadow-lg shadow-black/20 backdrop-blur-md";

const delay = (s: string) => ({ "--in": s }) as React.CSSProperties;

/* Floating stat cards anchored within the max-w-6xl stage so they frame
   the headline cleanly on wide screens and never drift to the edges. */
function FloatingStats() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden xl:block"
    >
      {/* Left top: audit score */}
      <div
        className={`${cardBase} left-2 top-[16%] flex items-center gap-3`}
        style={delay("0.3s")}
      >
        <div className="relative size-11 shrink-0">
          <svg viewBox="0 0 64 64" className="size-full -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              strokeWidth="7"
              className="stroke-muted"
            />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              strokeWidth="7"
              strokeLinecap="round"
              className="rk-gauge stroke-green-500"
              style={{ strokeDashoffset: 163.4 * (1 - 0.82) }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-foreground">
            82
          </span>
        </div>
        <div>
          <p className="text-[11px] text-muted-foreground">Overall Score</p>
          <p className="text-xs font-medium text-green-500">Looking good</p>
        </div>
      </div>

      {/* Left bottom: audit issues */}
      <div
        className={`${cardBase} bottom-[18%] left-8 text-center`}
        style={delay("0.8s")}
      >
        <p className="mb-1.5 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
          <TriangleAlertIcon size={12} /> Issues found
        </p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl font-semibold leading-none text-foreground">
            7
          </span>
          <span className="rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-[10px] font-medium text-red-500">
            2 Critical
          </span>
        </div>
      </div>

      {/* Right top: keyword growth */}
      <div
        className={`${cardBase} right-2 top-[18%] text-center`}
        style={delay("0.5s")}
      >
        <p className="mb-1 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
          <TrendingUpIcon size={12} /> Keyword Growth
        </p>
        <p className="text-xl font-semibold leading-none text-primary">+28%</p>
      </div>

      {/* Right bottom: rank change */}
      <div
        className={`${cardBase} bottom-[20%] right-8 text-center`}
        style={delay("1.1s")}
      >
        <p className="mb-1 text-[11px] text-muted-foreground">Rank Change</p>
        <p className="flex items-center justify-center gap-1 text-xl font-semibold leading-none text-green-500">
          #12
          <ArrowUpIcon size={18} strokeWidth={3} />
        </p>
      </div>
    </div>
  );
}

/* Compact 2x2 snapshot below the form on mobile/tablet so the hero
   doesn't leave an empty gap at the bottom of tall screens. */
function MobileStatsStrip() {
  return (
    <div
      aria-hidden="true"
      className="mt-9 grid w-full max-w-md grid-cols-2 divide-x divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/70 text-left xl:hidden"
    >
      <div className="px-4 py-3">
        <p className="text-[11px] text-muted-foreground">Overall Score</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-green-500">82</span>
          <span className="text-[11px] text-muted-foreground">
            Looking good
          </span>
        </div>
      </div>

      <div className="px-4 py-3">
        <p className="text-[11px] text-muted-foreground">Issues Found</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-lg font-semibold text-foreground">7</span>
          <span className="rounded-full border border-red-500/30 bg-red-500/10 px-1.5 py-0.5 text-[10px] font-medium text-red-500">
            2 Critical
          </span>
        </div>
      </div>

      <div className="px-4 py-3">
        <p className="text-[11px] text-muted-foreground">Keyword Growth</p>
        <p className="mt-1 text-lg font-semibold text-primary">+28%</p>
      </div>

      <div className="px-4 py-3">
        <p className="text-[11px] text-muted-foreground">Rank Change</p>
        <p className="mt-1 flex items-center gap-1 text-lg font-semibold text-green-500">
          #12
          <ArrowUpIcon size={15} strokeWidth={3} />
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();
  const { user } = useApp();

  const handleQuickAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate("/analyze");
      return;
    }

    const trimmed = url.trim();
    if (!trimmed) return;
    navigate(`/analyze?url=${encodeURIComponent(trimmed)}`);
  };

  return (
    <section className="relative flex items-center justify-center overflow-hidden px-4 py-12 sm:px-6 md:py-20 xl:min-h-[calc(100vh-4rem)]">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center py-4 text-center xl:min-h-[34rem] xl:py-8">
        <FloatingStats />

        {/* Badge */}
        <div className="relative z-10 mb-6 inline-flex select-none items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs text-muted-foreground">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          Powered by BrowserBase &amp; Gemini AI
        </div>

        {/* Headline */}
        <h1 className="dm-serif relative z-10 mb-4 max-w-2xl text-[clamp(2.35rem,4.6vw,3.85rem)] font-normal leading-[1.08] tracking-tight text-foreground">
          Know exactly where <br className="hidden sm:block" />
          your pages rank
        </h1>

        {/* Subheadline */}
        <p className="relative z-10 mb-8 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          AI-powered SEO audits and keyword rank tracking. Paste a URL to get a
          full breakdown of issues and opportunities in seconds.
        </p>

        {/* URL input bar */}
        <form
          onSubmit={handleQuickAnalyze}
          className="relative z-10 w-full max-w-lg"
          aria-label="Analyze a website URL"
        >
          <div className="flex items-center rounded-xl border border-border bg-card p-1.5 shadow-lg shadow-black/10 transition-all focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
            <span
              className="hidden select-none pl-3 text-sm text-muted-foreground/50 sm:inline"
              aria-hidden="true"
            >
              https://
            </span>
            <input
              type="text"
              id="hero-url-input"
              required={Boolean(user)}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="example.com"
              autoComplete="url"
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-left text-sm text-foreground outline-none placeholder:text-muted-foreground/60 sm:pl-1"
              aria-label="Website URL to analyze"
            />
            <button
              type="submit"
              id="hero-analyze-btn"
              className="group flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium transition-all hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:px-5"
              style={{ color: "var(--background)" }}
            >
              Analyze
              <ArrowRightIcon
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>

        {/* Helper caption */}
        <p className="relative z-10 mt-3.5 text-xs text-muted-foreground/75">
          Free &mdash; no credit card &nbsp;&middot;&nbsp; 5 analyses per day
        </p>

        <MobileStatsStrip />
      </div>
    </section>
  );
}

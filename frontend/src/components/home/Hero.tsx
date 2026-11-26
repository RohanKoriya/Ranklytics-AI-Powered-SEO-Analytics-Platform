import {
  ArrowRightIcon,
  ArrowUpIcon,
  TriangleAlertIcon,
  TrendingUpIcon,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HomeWave } from "../../assets/assets";

const cardBase =
  "rk-float absolute rounded-2xl border border-border bg-card/80 px-5 py-3.5 text-center shadow-lg shadow-black/10 backdrop-blur";

const delay = (s: string) => ({ "--in": s }) as React.CSSProperties;

/* Floating stat cards. Left = what the audit tells you, right = what the
   Rank Tracker tells you. Decorative; wide screens only so they never crowd
   the copy. */
function FloatingStats() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden xl:block"
    >
      {/* Audit: overall score */}
      <div
        className={`${cardBase} left-[4%] top-[22%] flex items-center gap-3 text-left`}
        style={delay("0.3s")}
      >
        <div className="relative size-12">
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
          <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-foreground">
            82
          </span>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Overall Score</p>
          <p className="text-sm font-medium text-green-500">Looking good</p>
        </div>
      </div>

      {/* Audit: issues */}
      <div className={`${cardBase} left-[8%] top-[56%]`} style={delay("0.8s")}>
        <p className="mb-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <TriangleAlertIcon size={12} /> Issues found
        </p>
        <div className="flex items-center justify-center gap-2.5">
          <span className="text-2xl font-semibold leading-none text-foreground">
            7
          </span>
          <span className="rounded-full border border-red-500/30 bg-red-500/10 px-2 py-0.5 text-[11px] font-medium text-red-500">
            2 Critical
          </span>
        </div>
      </div>

      {/* Tracker: keyword growth */}
      <div className={`${cardBase} right-[5%] top-[24%]`} style={delay("0.5s")}>
        <p className="mb-1.5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <TrendingUpIcon size={12} /> Keyword Growth
        </p>
        <p className="text-2xl font-semibold leading-none text-primary">+28%</p>
      </div>

      {/* Tracker: rank change */}
      <div className={`${cardBase} right-[9%] top-[54%]`} style={delay("1.1s")}>
        <p className="mb-1.5 text-xs text-muted-foreground">Rank Change</p>
        <p className="flex items-center justify-center gap-1 text-2xl font-semibold leading-none text-green-500">
          #12
          <ArrowUpIcon size={20} strokeWidth={3} />
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const handleQuickAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/analyze?url=${encodeURIComponent(url)}`);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-4 pb-24 pt-16 text-center sm:px-6">
      <FloatingStats />

      <div className="mb-7 inline-flex select-none items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        Powered by BrowserBase &amp; Gemini AI
      </div>

      <h1 className="dm-serif mb-5 max-w-3xl text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.04] tracking-tight text-foreground">
        Know exactly where <br className="hidden sm:block" />
        your pages rank
      </h1>

      <p className="mb-9 max-w-lg text-[1.0625rem] leading-7 text-muted-foreground">
        AI-powered SEO audits and keyword rank tracking. Paste a URL to get a
        full breakdown of issues and opportunities in seconds.
      </p>

      {/* URL field */}
      <form
        onSubmit={handleQuickAnalyze}
        className="relative w-full max-w-xl"
        aria-label="Analyze a website URL"
      >
        <div className="flex items-center rounded-xl border border-border bg-card p-1.5 shadow-lg shadow-black/5 transition-all focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
          <span
            className="hidden select-none pl-3 text-sm text-muted-foreground/50 sm:inline"
            aria-hidden="true"
          >
            https://
          </span>
          <input
            type="text"
            id="hero-url-input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="example.com"
            autoComplete="url"
            className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-left text-sm text-foreground outline-none placeholder:text-muted-foreground/60 sm:pl-0.5"
            aria-label="Website URL to analyze"
          />
          <button
            type="submit"
            id="hero-analyze-btn"
            className="group flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium transition-all hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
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

      <p className="mt-4 text-xs text-muted-foreground/80">
        Free &mdash; no credit card &nbsp;&middot;&nbsp; 5 analyses per day
      </p>

      {/* Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 w-full overflow-hidden">
        <HomeWave />
      </div>
    </section>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { ChartNoAxesColumnIcon } from "lucide-react";

const linkClass =
  "text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none";

const socialClass =
  "flex size-9 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-card">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        {/* Top Section */}
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                <ChartNoAxesColumnIcon size={18} className="text-primary" />
              </div>
              <span className="text-lg font-semibold text-foreground">
                Ranklytics
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              AI-powered SEO audits, website analysis, and keyword tracking
              designed to help websites improve search visibility.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-14 sm:gap-20">
            <nav aria-label="Product">
              <h3 className="mb-4 text-sm font-medium text-foreground">
                Product
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="/dashboard" className={linkClass}>
                    Dashboard
                  </a>
                </li>
                <li>
                  <a href="/analyze" className={linkClass}>
                    Analyze
                  </a>
                </li>
                <li>
                  <a href="/rank-tracker" className={linkClass}>
                    Rank Tracker
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Project">
              <h3 className="mb-4 text-sm font-medium text-foreground">
                Project
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-border pt-6 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Ranklytics. Built by Rohan.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/rohankoriya"
              aria-label="GitHub"
              className={socialClass}
            >
              <SiGithub size={15} />
            </a>

            <a href="#" aria-label="X (Twitter)" className={socialClass}>
              <SiX size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the footer edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mb-[0.18em] mt-6 select-none text-center"
      >
        <span className="dm-serif block bg-gradient-to-b from-foreground/15 to-transparent bg-clip-text text-[clamp(4rem,17vw,14rem)] leading-[0.9] tracking-tight text-transparent">
          Ranklytics
        </span>
      </div>
    </footer>
  );
}

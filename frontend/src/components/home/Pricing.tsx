import { Link } from "react-router-dom";
import { CheckIcon } from "lucide-react";

export default function Pricing() {
  return (
    <section className="relative py-20 md:py-24">
      <div
        className="absolute inset-x-0 top-0 h-px bg-border"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-10 text-center">
          <h2 className="dm-serif mb-3 text-3xl font-normal tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="text-sm text-muted-foreground">
            Start free. Upgrade when your team needs more.
          </p>
        </div>

        {/* Plans: equal weight, Free is the one you can use today */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 md:grid-cols-2">
          {/* Free plan */}
          <article className="flex flex-col rounded-2xl border border-border bg-card p-7">
            <h3 className="mb-1 text-base font-semibold text-foreground">
              Free
            </h3>
            <p className="mb-5 text-xs text-muted-foreground">
              For individuals exploring SEO.
            </p>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-3xl font-semibold tracking-tight text-foreground">
                $0
              </span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>

            <ul
              className="mb-7 flex-1 space-y-2.5 border-t border-border pt-6"
              aria-label="Free plan features"
            >
              {[
                "5 analyses per day",
                "Full SEO report",
                "Keyword analysis",
                "Issue detection",
                "Export results",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground"
                >
                  <CheckIcon
                    size={14}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <Link
              to="/register"
              className="block w-full rounded-lg bg-primary py-2.5 text-center text-sm font-medium outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              style={{ color: "var(--background)" }}
            >
              Get started free
            </Link>
          </article>

          {/* Pro plan: not available yet, so it's quiet and clearly inactive */}
          <article
            className="flex flex-col rounded-2xl border border-dashed border-border bg-card/40 p-7"
            aria-label="Pro plan — coming soon"
          >
            <h3 className="mb-1 text-base font-semibold text-foreground/80">
              Pro
            </h3>
            <p className="mb-5 text-xs text-muted-foreground">
              For professionals who need it all.
            </p>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-3xl font-semibold tracking-tight text-foreground/80">
                $19
              </span>
              <span className="text-sm text-muted-foreground">/month</span>
            </div>

            <ul
              className="mb-7 flex-1 space-y-2.5 border-t border-border pt-6"
              aria-label="Pro plan features"
            >
              {[
                "Unlimited analyses",
                "Priority processing",
                "Competitor analysis",
                "Historical tracking",
                "API access",
                "Email reports",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground/80"
                >
                  <CheckIcon
                    size={14}
                    className="shrink-0 text-muted-foreground/60"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <button
              disabled
              className="w-full cursor-not-allowed rounded-lg border border-border bg-muted/50 py-2.5 text-sm font-medium text-muted-foreground"
            >
              Upgrade to Pro
            </button>

            {/* Coming soon note — preserving original "not working future feature" intent */}
            <p className="mt-3 text-center text-[11px] text-muted-foreground/70">
              Payments coming soon
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

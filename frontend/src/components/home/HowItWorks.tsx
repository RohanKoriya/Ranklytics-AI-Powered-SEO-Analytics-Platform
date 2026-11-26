/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";
import { homeHowItWorksData } from "../../assets/assets";

const NAV = 64; // 4rem navbar height

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export default function HowItWorks() {
  const steps: any[] = homeHowItWorksData;
  const n = steps.length;

  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  /* Scroll progress through the pinned area, 0 -> 1 */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - (window.innerHeight - NAV);
      setProgress(range > 0 ? clamp((NAV - rect.top) / range) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = Math.min(n - 1, Math.floor(progress * n));

  /* Click a step on the right -> scroll to it */
  const goTo = (i: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - (window.innerHeight - NAV);
    window.scrollTo({
      top: top - NAV + ((i + 0.5) / n) * range,
      behavior: "smooth",
    });
  };

  const heading = (
    <>
      <h2 className="dm-serif mb-5 text-4xl font-normal leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl">
        From URL to insights in three steps
      </h2>
      <p className="max-w-sm leading-relaxed text-muted-foreground">
        Ranklytics simulates a real browser visit, then applies AI to surface
        what matters most for your rankings.
      </p>
    </>
  );

  return (
    <section className="relative bg-muted/30">
      <div
        className="absolute inset-x-0 top-0 h-px bg-border"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-border"
        aria-hidden="true"
      />

      {/* Desktop: pinned, scroll-driven */}
      <div
        ref={wrapRef}
        className="relative hidden lg:block"
        style={{ height: `${100 + n * 50}vh` }}
      >
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-[1fr_0.85fr] gap-20 px-6">
            {/* Left: copy that changes as you scroll */}
            <div>
              {heading}

              <div className="mt-10 border-t border-border pt-8">
                <div key={active} className="rk-swap min-h-[14rem]">
                  <div className="mb-5 flex items-baseline gap-3">
                    <span className="dm-serif text-7xl leading-none text-primary">
                      {active + 1}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      of {n}
                    </span>
                  </div>
                  <h3 className="mb-2 text-2xl font-semibold text-foreground">
                    {steps[active]?.title}
                  </h3>
                  <p className="max-w-md leading-relaxed text-muted-foreground">
                    {steps[active]?.desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: progress rail, click to jump */}
            <ol className="flex flex-col justify-center">
              {steps.map((step: any, i: number) => {
                const isActive = i === active;
                const isPast = i < active;
                const fill = clamp(progress * n - i);
                return (
                  <li key={step.num} className="relative pb-14 last:pb-0">
                    {i < n - 1 && (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute bottom-0 left-8 top-[4.5rem] w-px bg-border"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute bottom-0 left-8 top-[4.5rem] w-px origin-top bg-primary"
                          style={{ transform: `scaleY(${fill})` }}
                        />
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={isActive ? "step" : undefined}
                      className="relative z-10 flex items-center gap-5 rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                      <span
                        className={`flex size-16 shrink-0 items-center justify-center rounded-2xl border transition-all duration-500 ${
                          isActive
                            ? "scale-105 border-primary bg-primary text-background shadow-lg shadow-primary/20"
                            : isPast
                              ? "border-primary/40 bg-primary/10 text-primary"
                              : "border-border bg-card text-muted-foreground"
                        }`}
                      >
                        {step.icon}
                      </span>
                      <span
                        className={`text-lg transition-colors duration-300 ${
                          isActive
                            ? "font-semibold text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: plain list */}
      <div className="mx-auto max-w-xl px-4 py-20 sm:px-6 lg:hidden">
        <div className="mb-12">{heading}</div>
        <ol className="space-y-10">
          {steps.map((step: any, i: number) => (
            <li key={step.num} className="flex gap-5">
              <div className="relative shrink-0">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-border bg-card text-primary">
                  {step.icon}
                </div>
                <span
                  className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border-2 border-background bg-foreground text-[10px] font-bold"
                  style={{ color: "var(--background)" }}
                  aria-label={`Step ${i + 1}`}
                >
                  {i + 1}
                </span>
              </div>
              <div className="pt-1">
                <h3 className="mb-1.5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

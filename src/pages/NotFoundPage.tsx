import { Link, useNavigate } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Logo } from "../components/ui/Logo";
import { EASE_OUT_EXPO } from "../lib/motion";
import { scrollToSection } from "../lib/utils";

export function NotFoundPage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const motionDuration = reduceMotion ? 0 : 0.55;

  const goToSection = (id: string) => {
    navigate({ to: "/", hash: id });
    const startedAt = performance.now();
    const scrollWhenReady = () => {
      if (document.getElementById(id)) {
        scrollToSection(id);
        return;
      }
      if (performance.now() - startedAt < 2500) {
        window.requestAnimationFrame(scrollWhenReady);
      }
    };
    window.requestAnimationFrame(scrollWhenReady);
  };

  return (
    <section className="not-found relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-white text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_42%_at_82%_45%,rgba(176,86,47,0.09),transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-32 size-[26rem] rounded-full border border-ink/[0.04] sm:size-[36rem]"
      />

      <header className="relative z-10 border-b border-ink/10">
        <div className="mx-auto flex w-full max-w-[86rem] items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
          <Logo className="origin-left scale-[0.68]" />
          <div className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60 sm:text-[11px]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-clay" />
            Page not found <span className="text-clay">/ 404</span>
          </div>
        </div>
      </header>

      <div className="relative mx-auto flex w-full max-w-[86rem] flex-1 flex-col px-5 sm:px-8">

        <div className="grid flex-1 content-center items-center gap-12 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-10">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionDuration, ease: EASE_OUT_EXPO }}
            className="relative z-10 max-w-[37rem]"
          >
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] text-clay-deep sm:text-[11px]">
              <span aria-hidden="true" className="h-px w-8 bg-clay/70" />
              A wrong turn in the weave
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.99] font-medium tracking-[-0.045em] text-balance">
              This thread has <span className="italic text-clay">lost its way.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-7 text-ink/70 sm:text-base">
              We couldn't find the page you requested. It may have moved, or the address may be out of date.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/"
                className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-full bg-clay px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-paper transition-colors duration-200 hover:bg-clay-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay sm:text-xs"
              >
                <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                Return to homepage
              </Link>
              <button
                type="button"
                onClick={() => goToSection("fabrics")}
                className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-full border border-ink/20 px-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition-colors duration-200 hover:border-ink/45 hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay sm:text-xs"
              >
                Explore fabrics
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>

            <p className="mt-7 text-sm text-ink/65">
              Need a hand?{" "}
              <button
                type="button"
                onClick={() => goToSection("contact")}
                className="cursor-pointer font-semibold text-clay-deep underline decoration-clay/35 underline-offset-4 transition-colors hover:text-clay focus-visible:outline-clay"
              >
                Talk to our team
              </button>
            </p>
          </motion.div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.08, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[39rem]"
          >
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 size-24 rounded-full border border-clay/25 sm:-right-5 sm:-top-5 sm:size-32"
            />
            <nav
              aria-label="Where to go next"
              className="relative overflow-hidden rounded-[1.6rem] border border-ink/10 bg-night p-6 text-paper shadow-panel sm:rounded-[2rem] sm:p-8"
            >
              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-paper/65 sm:text-[10px]">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-clay-soft" />
                Where to next
              </div>
              <p className="mt-3 font-display text-2xl italic text-paper/90 sm:text-3xl">
                Back on the right track
              </p>

              <ul className="mt-6 divide-y divide-paper/10 border-y border-paper/10">
                {[
                  { label: "Homepage", hint: "Start from the beginning", action: () => navigate({ to: "/" }) },
                  { label: "Fabrics", hint: "Woven, knit & specialty", action: () => goToSection("fabrics") },
                  { label: "Quality", hint: "Certifications & standards", action: () => goToSection("quality") },
                  { label: "Contact", hint: "Talk to our team", action: () => goToSection("contact") },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={item.action}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-paper">{item.label}</span>
                        <span className="block text-[11px] text-paper/50">{item.hint}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-clay-soft transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

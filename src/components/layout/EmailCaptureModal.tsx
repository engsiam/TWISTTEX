import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { EMAIL_PATTERN } from "../../features/enquiry/validation";
import { EASE_OUT_EXPO } from "../../lib/motion";
import { Button } from "../ui/Button";

const MODAL_DELAY_MS = 10_000;
const MODAL_SEEN_STORAGE_KEY = "twisttex-email-modal-seen";

/**
 * Timed email capture modal. Appears once per browser session after a
 * short delay, collects a work email, and closes after a successful submit.
 */
export function EmailCaptureModal() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = useReducedMotion();
  const motionDuration = reduceMotion ? 0 : 0.22;

  const close = useCallback(() => {
    setOpen(false);
    setEmail("");
    setError("");
    setSubmitted(false);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let timer: number | undefined;
    try {
      if (window.sessionStorage.getItem(MODAL_SEEN_STORAGE_KEY)) return;
    } catch {
      return;
    }
    timer = window.setTimeout(() => setOpen(true), MODAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        panelRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsOutside = !panelRef.current.contains(document.activeElement);

      if (event.shiftKey && (document.activeElement === first || focusIsOutside)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (document.activeElement === last || focusIsOutside)) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [open, close]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid =
      trimmed.length > 0 &&
      trimmed.length <= 254 &&
      EMAIL_PATTERN.test(trimmed) &&
      !trimmed.includes("..");

    if (!isValid) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  }

  if (!open) return null;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/65 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: motionDuration }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-capture-title"
        aria-describedby="email-capture-description"
        tabIndex={-1}
        className="flex max-h-[90dvh] w-[calc(100%-1rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-panel sm:max-h-[88dvh]"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: motionDuration, ease: EASE_OUT_EXPO }}
      >
        <div className="flex items-start justify-between gap-5 border-b border-ink/10 px-5 py-5 sm:px-7 sm:py-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-clay">
              Email capture
            </p>
            <h2 id="email-capture-title" className="mt-2 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Get more information
            </h2>
            <p id="email-capture-description" className="mt-2 max-w-md text-sm leading-relaxed text-ink/60">
              Enter your email and our team will share the sourcing details you need.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close email capture"
            onClick={close}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-parchment focus-visible:outline-clay"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center px-5 py-8 text-center sm:px-7 sm:py-10">
            <span className="flex size-14 items-center justify-center rounded-full bg-clay/10">
              <CheckCircle2 aria-hidden="true" className="size-7 text-clay" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-ink">Thank you.</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
              Your email address has been received. Our team will reach out with the sourcing information you need.
            </p>
          </div>
        ) : (
        <form onSubmit={handleSubmit} noValidate className="px-5 py-5 sm:px-7 sm:py-6">
          <div>
            <label htmlFor="email-capture-email" className="block text-xs font-semibold text-ink/75">
              Work email
            </label>
            <input
              ref={emailInputRef}
              id="email-capture-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError("");
              }}
              placeholder="you@company.com"
              autoComplete="email"
              className="mt-1.5 w-full rounded-lg border border-ink/15 bg-paper/60 px-4 py-3 text-base leading-relaxed text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-clay focus:bg-white focus:outline-none sm:text-[15px]"
            />
            {error ? (
              <p role="alert" className="mt-2 text-xs font-semibold text-red-700">
                {error}
              </p>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-ink/55">
                We will only use this address to follow up on your enquiry.
              </p>
            )}
          </div>

          <Button type="submit" variant="accent" size="lg" className="mt-5 w-full">
            Get More Information
            <ArrowRight aria-hidden="true" className="size-4" />
          </Button>
        </form>
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
}

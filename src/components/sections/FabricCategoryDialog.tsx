import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { fabricDetailLists } from "../../data/products";
import { EASE_OUT_EXPO } from "../../lib/motion";

interface FabricCategoryDialogProps {
  categoryId:
    | "woven-details"
    | "knit-details"
    | "other-details";
  onClose: () => void;
}

const categoryCopy = {
  "woven-details": {
    label: "Woven range",
    title: "Woven fabric categories",
    description: "Choose a construction family to explore the fabrics and fibre options we source.",
  },
  "knit-details": {
    label: "Knit range",
    title: "Knitted fabric categories",
    description: "Explore knit constructions, premium cottons and fibre options.",
  },
  "other-details": {
    label: "Additional ranges",
    title: "Other fabric categories",
    description: "Explore premium cotton, functional performance and fancy fabrics, with wool and animal fibre ranges planned for the future.",
  },
} as const;

export function FabricCategoryDialog({ categoryId, onClose }: FabricCategoryDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const motionDuration = reduceMotion ? 0 : 0.22;
  const category = fabricDetailLists.find((list) => list.id === categoryId);
  const groups = category?.groups ?? [];
  const [openGroup, setOpenGroup] = useState<string | null>(groups[0]?.title ?? null);
  const copy = categoryCopy[categoryId];
  const titleId = `${categoryId}-dialog-title`;
  const descriptionId = `${categoryId}-dialog-description`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) {
        event.preventDefault();
        panelRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsOutside = !panelRef.current?.contains(document.activeElement);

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
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/65 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: motionDuration }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="flex max-h-[90dvh] w-[calc(100%-1rem)] max-w-3xl flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-panel sm:max-h-[88dvh]"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
        transition={{ duration: motionDuration, ease: EASE_OUT_EXPO }}
      >
        <div className="flex items-start justify-between gap-5 border-b border-ink/10 px-5 py-5 sm:px-7 sm:py-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-clay">
              {copy.label}
            </p>
            <h2 id={titleId} className="mt-2 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              {copy.title}
            </h2>
            <p id={descriptionId} className="mt-2 max-w-xl text-sm leading-relaxed text-ink/60">
              {copy.description}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={`Close ${copy.title}`}
            onClick={onClose}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:bg-parchment focus-visible:outline-clay"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto px-5 py-3 sm:px-7 sm:py-4">
          <div className="divide-y divide-ink/10">
            {groups.map((group, index) => {
              const groupId = group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
              const buttonId = `${categoryId}-group-${groupId}-button`;
              const panelId = `${categoryId}-group-${groupId}-panel`;
              const isOpen = openGroup === group.title;

              return (
                <div key={group.title}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenGroup(isOpen ? null : group.title)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left focus-visible:outline-clay"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-clay/10 text-[10px] font-bold tracking-wide text-clay-deep">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-lg font-medium text-ink sm:text-xl">
                          {group.title}
                        </span>
                        {group.future && (
                          <span className="rounded-full border border-dashed border-clay/45 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-clay-deep">
                            Future
                          </span>
                        )}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-clay transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.26, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-2 pb-5 pl-11 pr-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-medium text-ink/75 shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

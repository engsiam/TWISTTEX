import { useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { globalReadiness } from "../../data/capabilities";
import { sourcingOrigins } from "../../data/trade";
import { useSiteContent } from "../../features/content/SiteContentProvider";

function InteractiveGlobe() {
  const { content } = useSiteContent();
  const regions = content.sourcingRegions;
  const [rotation, setRotation] = useState(0);
  const [activeId, setActiveId] = useState(regions[0]?.id ?? "");
  const dragStart = useRef<{
    pointerId: number;
    x: number;
    rotation: number;
  } | null>(null);
  const activeRegion = regions.find((region) => region.id === activeId) ?? regions[0];

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("button")) return;
    dragStart.current = { pointerId: event.pointerId, x: event.clientX, rotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragStart.current?.pointerId !== event.pointerId) return;
    const degrees = dragStart.current.rotation + (event.clientX - dragStart.current.x) * 0.45;
    setRotation(degrees);
  }

  function stopDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragStart.current?.pointerId === event.pointerId) {
      dragStart.current = null;
    }
  }

  return (
    <div className="mx-auto w-full max-w-[22rem] max-sm:max-w-[17rem]">
      <div
        role="group"
        aria-label="Indicative fabric sourcing regions in China. Drag or use the turn buttons to rotate; hover, focus or select a numbered marker to view its region."
        className="relative aspect-square cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_34%_28%,rgba(217,146,103,0.2),rgba(30,41,56,0.22)_56%,rgba(22,30,41,0.05)_75%)] shadow-[inset_-18px_-12px_40px_rgba(0,0,0,0.18)]" />

        <div
          className="absolute inset-0"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <svg
            viewBox="0 0 320 320"
            className="absolute inset-0 h-full w-full text-paper/30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="160" cy="160" r="126" opacity="0.75" />
            <ellipse cx="160" cy="160" rx="126" ry="52" opacity="0.5" />
            <ellipse cx="160" cy="160" rx="126" ry="94" opacity="0.32" />
            <ellipse cx="160" cy="160" rx="54" ry="126" opacity="0.45" />
            <ellipse cx="160" cy="160" rx="94" ry="126" opacity="0.3" />
            <ellipse cx="218" cy="150" rx="24" ry="43" fill="#D99267" stroke="none" opacity="0.16" />
            <path
              d="M206 124 Q226 142 234 166 Q224 179 211 190"
              stroke="#D99267"
              strokeWidth="2"
              strokeDasharray="4 5"
              opacity="0.9"
            />
          </svg>

          {regions.map((region, index) => {
            const isActive = region.id === activeRegion?.id;
            return (
              <button
                key={region.id}
                type="button"
                aria-label={`Sourcing region ${region.name}`}
                aria-pressed={isActive}
                onClick={() => setActiveId(region.id)}
                onMouseEnter={() => setActiveId(region.id)}
                onFocus={() => setActiveId(region.id)}
                className="absolute z-10 flex size-11 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-clay-soft focus-visible:ring-offset-4 focus-visible:ring-offset-night"
                style={{
                  left: `${region.left}%`,
                  top: `${region.top}%`,
                  transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
                }}
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-full border transition-colors ${
                    isActive
                      ? "border-clay-soft bg-clay text-paper shadow-[0_0_0_7px_rgba(217,146,103,0.14)]"
                      : "border-paper/45 bg-night-raised text-paper"
                  }`}
                >
                  <span className="text-[10px] font-bold leading-none">{index + 1}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-center text-[11px] text-mist/70">
        Drag to turn the globe, or use the turn buttons. Hover, focus or select a numbered marker to view its region.
      </p>

      <div role="group" aria-label="Globe rotation controls" className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          aria-label="Turn the globe left"
          onClick={() => setRotation((current) => current - 30)}
          className="flex size-11 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-soft"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Turn the globe right"
          onClick={() => setRotation((current) => current + 30)}
          className="flex size-11 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-soft"
        >
          <RotateCw aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-5 min-h-28 border-l-2 border-clay pl-5 max-sm:mt-4 max-sm:min-h-24"
      >
        {activeRegion ? (
          <>
            <p className="text-xs font-bold tracking-wide text-clay-soft">
              Sourcing region {regions.findIndex((region) => region.id === activeRegion.id) + 1}
            </p>
            <h3 className="mt-1 font-display text-2xl font-medium text-paper">
              {activeRegion.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              {content.sourcingRegionNote}
            </p>
          </>
        ) : (
          <p className="text-sm leading-relaxed text-mist">Sourcing regions will be added here.</p>
        )}
      </div>
    </div>
  );
}

export function GlobalReachCard() {
  return (
    <RevealItem className="rounded-xl border border-ink/10 bg-night p-7 text-paper shadow-card sm:p-8 max-sm:p-5">
      <div id="global" role="region" aria-labelledby="global-heading">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10 max-sm:gap-8">
          <div className="order-2 flex justify-center lg:order-1 lg:col-span-5">
            <InteractiveGlobe />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionHeading
              tone="dark"
              label="Global Reach"
              title={
                <span id="global-heading">
                  Built for <span className="italic text-clay-soft">cross-border</span> business
                </span>
              }
              lead={`${sourcingOrigins.headline}. Hover a marker to explore the indicative regions. Shipment documentation, carriage and delivery are shown in the Trade route.`}
            />

            <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-3 max-sm:mt-8 max-sm:gap-5">
              {globalReadiness.map((point) => (
                <RevealItem key={point.id} className="border-t border-paper/15 pt-5">
                  <h3 className="text-sm font-bold tracking-wide">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{point.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <RevealItem className="mt-10 max-w-xl max-sm:mt-8">
              <a
                href="#trade"
                className="inline-flex cursor-pointer items-center gap-2 border-l-2 border-clay pl-5 text-sm font-semibold text-paper transition-colors hover:text-clay-soft focus-visible:outline-clay-soft"
              >
                Follow the three-stage logistics route in Trade <span aria-hidden="true">→</span>
              </a>
            </RevealItem>
          </div>
        </div>
      </div>
    </RevealItem>
  );
}

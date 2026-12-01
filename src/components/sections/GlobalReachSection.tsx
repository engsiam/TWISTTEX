import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { RotateCcw, RotateCw } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { globalReadiness } from "../../data/capabilities";
import { sourcingOrigins } from "../../data/trade";
import { useSiteContent } from "../../features/content/SiteContentProvider";

const DEG = Math.PI / 180;
const RADIUS = 126;
const VIEW_LAT = 20;
const INITIAL_VIEW_LON = 100;

type GlobePoint = { x: number; y: number; z: number; visible: boolean };

/** Coarse continent outlines (lon, lat) used to draw a dotted land surface. */
const LAND_MASSES: Array<Array<[number, number]>> = [
  [[-168, 65], [-150, 70], [-130, 60], [-125, 48], [-117, 32], [-105, 23], [-95, 16], [-83, 9], [-80, 25], [-66, 44], [-55, 50], [-65, 60], [-95, 72], [-125, 72]],
  [[-80, 10], [-70, 2], [-60, -8], [-50, -18], [-44, -30], [-52, -45], [-60, -54], [-70, -50], [-75, -30], [-80, -10]],
  [[-10, 36], [-5, 43], [5, 45], [15, 42], [25, 40], [30, 48], [40, 52], [35, 62], [20, 70], [5, 58], [-8, 50]],
  [[-17, 35], [0, 37], [15, 33], [32, 31], [43, 12], [51, 11], [42, -12], [35, -25], [22, -34], [12, -35], [2, -20], [-8, -2], [-16, 14]],
  [[26, 40], [35, 47], [50, 50], [60, 58], [75, 70], [95, 75], [115, 72], [135, 65], [145, 55], [143, 45], [132, 38], [126, 30], [121, 22], [110, 18], [105, 10], [98, 8], [95, 16], [88, 22], [80, 8], [72, 20], [62, 25], [52, 30], [45, 38]],
  [[68, 24], [72, 18], [78, 8], [82, 12], [88, 22], [80, 30], [72, 28]],
  [[95, 15], [105, 10], [115, 3], [125, -4], [135, -6], [128, -9], [115, -6], [105, 2]],
  [[113, -22], [125, -12], [140, -16], [152, -28], [147, -38], [130, -40], [115, -32]],
  [[129, 32], [135, 34], [141, 41], [145, 43], [140, 36], [134, 31]],
  [[-9, 50], [-2, 51], [1, 55], [-4, 58], [-8, 54]],
  [[-55, 60], [-35, 68], [-22, 78], [-45, 83], [-65, 76]],
];

function projectPoint(lon: number, lat: number, viewLon: number): GlobePoint {
  const dLon = (lon - viewLon) * DEG;
  const latR = lat * DEG;
  const viewLatR = VIEW_LAT * DEG;
  const cosLat = Math.cos(latR);
  const sinLat = Math.sin(latR);
  const cosView = Math.cos(viewLatR);
  const sinView = Math.sin(viewLatR);
  const z = sinView * sinLat + cosView * cosLat * Math.cos(dLon);
  const x = cosLat * Math.sin(dLon);
  const y = cosView * sinLat - sinView * cosLat * Math.cos(dLon);
  return {
    x: 160 + x * RADIUS,
    y: 160 - y * RADIUS,
    z,
    visible: z > 0.012,
  };
}

function isLand(lon: number, lat: number): boolean {
  return LAND_MASSES.some((polygon) => {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];
      if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
        inside = !inside;
      }
    }
    return inside;
  });
}

const LAND_DOTS = (() => {
  const dots: Array<{ lon: number; lat: number; highlight: boolean }> = [];
  for (let lat = -80; lat <= 80; lat += 5) {
    for (let lon = -180; lon < 180; lon += 5) {
      if (isLand(lon, lat)) {
        dots.push({
          lon,
          lat,
          highlight: lon >= 100 && lon <= 135 && lat >= 18 && lat <= 43,
        });
      }
    }
  }
  return dots;
})();

function graticulePaths(viewLon: number): string[] {
  const paths: string[] = [];
  const append = (points: Array<[number, number]>) => {
    let path = "";
    for (const [lon, lat] of points) {
      const point = projectPoint(lon, lat, viewLon);
      if (point.visible) {
        path += `${path ? " L" : "M"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
      } else if (path) {
        paths.push(path);
        path = "";
      }
    }
    if (path) paths.push(path);
  };

  for (let lon = -180; lon < 180; lon += 30) {
    const points: Array<[number, number]> = [];
    for (let lat = -88; lat <= 88; lat += 6) points.push([lon, lat]);
    append(points);
  }
  for (let lat = -60; lat <= 60; lat += 20) {
    const points: Array<[number, number]> = [];
    for (let lon = -180; lon <= 180; lon += 6) points.push([lon, lat]);
    append(points);
  }
  return paths;
}

/* The four mill regions sit close together geographically; offset the pins
   just enough to keep each one tappable, with a leader back to its location. */
const MARKER_OFFSETS = [
  { dx: -36, dy: -26 },
  { dx: 26, dy: -42 },
  { dx: -36, dy: 30 },
  { dx: 32, dy: 24 },
];

function InteractiveGlobe() {
  const { content } = useSiteContent();
  const regions = content.sourcingRegions;
  const reduceMotion = useReducedMotion();
  const [rotation, setRotation] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeId, setActiveId] = useState(regions[0]?.id ?? "");
  const [isVisible, setIsVisible] = useState(false);
  const sphereRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{
    pointerId: number;
    x: number;
    rotation: number;
  } | null>(null);
  const activeRegion = regions.find((region) => region.id === activeId) ?? regions[0];

  useEffect(() => {
    const node = sphereRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || isPaused || !isVisible) return;
    const timer = window.setInterval(() => {
      if (dragStart.current) return;
      setRotation((current) => current + 0.18);
    }, 60);
    return () => window.clearInterval(timer);
  }, [reduceMotion, isPaused, isVisible]);

  /* Positive rotation turns the surface right, so the view longitude moves west. */
  const viewLon = INITIAL_VIEW_LON - rotation;
  const grid = useMemo(() => graticulePaths(viewLon), [viewLon]);
  const land = useMemo(
    () =>
      LAND_DOTS.map((dot) => {
        const point = projectPoint(dot.lon, dot.lat, viewLon);
        return { ...dot, point };
      }).filter((dot) => dot.point.visible),
    [viewLon]
  );
  const markers = regions.map((region, index) => {
    const lon = region.lon ?? 40 + region.left * 1.2;
    const lat = region.lat ?? 75 - region.top * 1.1;
    const point = projectPoint(lon, lat, viewLon);
    const offset = MARKER_OFFSETS[index % MARKER_OFFSETS.length];
    const rawX = point.x + offset.dx;
    const rawY = point.y + offset.dy;
    const dx = rawX - 160;
    const dy = rawY - 160;
    const distance = Math.hypot(dx, dy);
    const maxDistance = RADIUS - 16;
    const scale = distance > maxDistance ? maxDistance / distance : 1;
    return {
      region,
      index,
      point,
      pinX: 160 + dx * scale,
      pinY: 160 + dy * scale,
    };
  });

  useEffect(() => {
    if (reduceMotion || isPaused || !isVisible || regions.length === 0) return;
    const index = Math.floor(Math.abs(rotation) / 18) % regions.length;
    const nextId = regions[index]?.id;
    if (nextId && nextId !== activeId) setActiveId(nextId);
  }, [activeId, isPaused, isVisible, reduceMotion, regions, rotation]);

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
        ref={sphereRef}
        role="group"
        aria-label="Indicative fabric sourcing regions in China. Drag or use the turn buttons to rotate the globe; hover, focus or select a numbered marker to view its region."
        className="relative aspect-square cursor-grab touch-pan-y select-none rounded-full shadow-[0_0_50px_rgba(217,146,103,0.09)] active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onLostPointerCapture={stopDrag}
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
        }}
      >
        <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="globe-ocean" cx="34%" cy="26%" r="80%">
              <stop offset="0%" stopColor="#31485c" />
              <stop offset="52%" stopColor="#1b2a39" />
              <stop offset="100%" stopColor="#0b131c" />
            </radialGradient>
            <radialGradient id="globe-warmth" cx="28%" cy="22%" r="62%">
              <stop offset="0%" stopColor="#d99267" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#d99267" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="globe-shade" cx="42%" cy="38%" r="70%">
              <stop offset="42%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.66" />
            </radialGradient>
            <clipPath id="globe-clip">
              <circle cx="160" cy="160" r="126" />
            </clipPath>
          </defs>

          <circle cx="160" cy="160" r="131" fill="none" stroke="#d99267" strokeOpacity="0.14" strokeWidth="1" />
          <circle cx="160" cy="160" r="126" fill="url(#globe-ocean)" />

          <g clipPath="url(#globe-clip)">
            <circle cx="160" cy="160" r="126" fill="url(#globe-warmth)" />
            {grid.map((path, index) => (
              <path
                key={`grid-${index}`}
                d={path}
                fill="none"
                stroke="#cbd8e2"
                strokeOpacity={index < 12 ? 0.24 : 0.14}
                strokeWidth="0.7"
              />
            ))}
            {land.map((dot, index) => {
              const depth = Math.min(1, dot.point.z);
              return (
                <circle
                  key={`land-${index}`}
                  cx={dot.point.x}
                  cy={dot.point.y}
                  r={dot.highlight ? 1.35 + depth * 0.65 : 0.9 + depth * 0.5}
                  fill={dot.highlight ? "#d99267" : "#b7c7d2"}
                  opacity={dot.highlight ? 0.42 + depth * 0.48 : 0.2 + depth * 0.42}
                />
              );
            })}
            <circle cx="160" cy="160" r="126" fill="url(#globe-shade)" pointerEvents="none" />
          </g>

          <circle cx="160" cy="160" r="126" fill="none" stroke="#f7f4ed" strokeOpacity="0.18" strokeWidth="1" />
          {markers.map((marker) =>
            marker.point.visible ? (
              <line
                key={`leader-${marker.region.id}`}
                x1={marker.point.x}
                y1={marker.point.y}
                x2={marker.pinX}
                y2={marker.pinY}
                stroke="#d99267"
                strokeOpacity="0.55"
                strokeWidth="0.9"
              />
            ) : null
          )}
        </svg>

        {markers.map(({ region, index, point, pinX, pinY }) => {
          const isActive = region.id === activeRegion?.id;
          return (
            <button
              key={region.id}
              type="button"
              aria-label={`Sourcing region ${region.name}`}
              aria-pressed={isActive}
              aria-hidden={!point.visible}
              tabIndex={point.visible ? 0 : -1}
              onClick={() => setActiveId(region.id)}
              onMouseEnter={() => setActiveId(region.id)}
              onFocus={() => setActiveId(region.id)}
              className="absolute z-10 flex size-11 items-center justify-center rounded-full transition-opacity duration-200 focus-visible:ring-2 focus-visible:ring-clay-soft focus-visible:ring-offset-4 focus-visible:ring-offset-night"
              style={{
                left: `${(pinX / 320) * 100}%`,
                top: `${(pinY / 320) * 100}%`,
                transform: "translate(-50%, -50%)",
                opacity: point.visible ? 1 : 0,
                pointerEvents: point.visible ? "auto" : "none",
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

            <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-3 max-sm:mt-8 max-sm:grid-cols-2 max-sm:gap-2.5">
              {globalReadiness.map((point, index) => (
                <RevealItem
                  key={point.id}
                  className={`border-t border-paper/15 pt-5 max-sm:rounded-lg max-sm:border max-sm:border-paper/15 max-sm:bg-paper/[0.05] max-sm:p-3${index === globalReadiness.length - 1 ? " max-sm:col-span-2" : ""}`}
                >
                  <h3 className="text-sm font-bold tracking-wide max-sm:text-[13px] max-sm:leading-snug">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist max-sm:mt-1 max-sm:text-[11px] max-sm:leading-snug">{point.description}</p>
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

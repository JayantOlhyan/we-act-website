"use client";

import { useMemo, useState } from "react";
import { IndiaMap } from "indiamap";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Globe2, Languages, MapPin, ShieldCheck } from "lucide-react";
import { AnimatedMetric } from "@/components/animated-metric";
import { APPROVED_PROOF_METRICS, INDIA_COVERAGE_ZONES } from "@/lib/site-config";
import { fade, spring, verticalSlideVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ZONE_STATE_CODES: Record<string, readonly string[]> = {
  north: ["JK", "LA", "HP", "PB", "CH", "UT", "HR", "DL", "RJ", "UP"],
  south: ["KA", "TN", "TG", "AP", "KL", "PY", "LD", "AN"],
  east: ["WB", "BR", "JH", "OD", "AS", "SK", "AR", "NL", "MN", "MZ", "TR", "ML"],
};

interface HoveredRegion {
  name?: string;
  code?: string;
  stateCode?: string;
}

export function IndiaCoverageConsole() {
  const prefersReducedMotion = useReducedMotion();
  const [[activeZoneIdx, zoneDirection], setZoneState] = useState<[number, number]>([0, 1]);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const activeZone =
    INDIA_COVERAGE_ZONES[activeZoneIdx] ?? INDIA_COVERAGE_ZONES[0];

  const selectZone = (nextIdx: number) => {
    setZoneState(([prevIdx]) => [nextIdx, nextIdx >= prevIdx ? 1 : -1]);
  };

  const stateColors = useMemo(() => {
    const colorMap: Record<string, string> = {};
    const activeCodes = ZONE_STATE_CODES[activeZone.id] ?? [];

    for (const code of activeCodes) {
      colorMap[code] = "var(--accent)";
    }

    // Always distinguish New Delhi HQ subtly when North Zone is active
    if (activeZone.id === "north") {
      colorMap.DL = "var(--brand-charcoal)";
    }

    return colorMap;
  }, [activeZone.id]);

  const handleStateClick = (data: HoveredRegion | null) => {
    const code = data?.stateCode || data?.code;
    if (!code) return;

    const matchedIdx = INDIA_COVERAGE_ZONES.findIndex((z) =>
      (ZONE_STATE_CODES[z.id] ?? []).includes(code)
    );
    if (matchedIdx !== -1) {
      selectZone(matchedIdx);
    }
  };

  const handleStateHover = (data: HoveredRegion | null) => {
    if (data?.name) {
      setHoveredState(data.name);
    } else {
      setHoveredState(null);
    }
  };

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-accent-text">
              <MapPin className="size-4" aria-hidden="true" />
              <span>PAN-India operations &amp; last-mile delivery network</span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              10,000+ PIN codes mapped across metros, Tier I, II &amp; III towns
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Select a regional operating zone or click any state on the map to inspect hub cities, regional language capabilities, and field dispatch coverage.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {APPROVED_PROOF_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-md border border-border bg-surface-elevated px-3.5 py-2.5"
              >
                <p className="font-mono text-lg font-semibold text-foreground tabular-nums">
                  <AnimatedMetric value={metric.value} />
                </p>
                <p className="text-xs text-muted-foreground leading-tight">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: 3 Verified Zone Selector Tabs */}
          <div
            role="tablist"
            aria-label="PAN-India operating zones"
            className="flex flex-col gap-2.5 lg:col-span-4"
          >
            {INDIA_COVERAGE_ZONES.map((item, idx) => {
              const isActive = idx === activeZoneIdx;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`zone-panel-${item.id}`}
                  id={`zone-tab-${item.id}`}
                  onClick={() => selectZone(idx)}
                  className={cn(
                    "relative w-full rounded-md px-5 py-4 text-left transition-colors duration-150 cursor-pointer",
                    isActive
                      ? "text-foreground"
                      : "border border-border bg-surface-elevated/60 text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="tab-indicator-zone"
                      transition={spring.smooth}
                      className="weact-tab-active pointer-events-none absolute inset-0 rounded-md"
                    />
                  ) : null}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-semibold text-foreground">
                        {item.zone}
                      </span>
                      <span className="text-xs font-medium text-accent-text">
                        {isActive ? "Selected" : "View"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                      {item.hubs}
                    </p>
                  </div>
                </button>
              );
            })}

            <p className="mt-2 rounded-md border border-border bg-surface-elevated px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              Need coverage in additional cities or specific PIN codes?{" "}
              <a
                href="#enquiry"
                className="font-medium text-accent-text underline underline-offset-4"
              >
                Confirm PIN availability
              </a>{" "}
              directly with our Director desk.
            </p>
          </div>

          {/* Center: Accurate State-by-State Interactive SVG Map of India */}
          <div className="lg:col-span-4">
            <div className="weact-card-elevated relative flex flex-col items-center justify-center rounded-xl p-5 sm:p-6">
              <div className="flex w-full items-center justify-between gap-2 border-b border-border pb-3 text-xs">
                <span className="font-semibold text-foreground">
                  {hoveredState ?? "India Field Network"}
                </span>
                <span className="font-mono font-medium text-accent-text">
                  {activeZone.zone}
                </span>
              </div>

              <div
                className="weact-india-map mt-4 flex w-full items-center justify-center"
                onMouseLeave={() => setHoveredState(null)}
              >
                <IndiaMap
                  zoom={1}
                  width="100%"
                  height="auto"
                  mapColor="var(--border)"
                  colors={stateColors}
                  hoverScale={1}
                  onClick={handleStateClick}
                  onHover={handleStateHover}
                  className="mx-auto w-full max-w-[300px]"
                />
              </div>

              <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="size-2.5 rounded-xs bg-accent"
                      aria-hidden="true"
                    />
                    <span>{activeZone.zone}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="size-2.5 rounded-xs bg-border"
                      aria-hidden="true"
                    />
                    <span>Other regions</span>
                  </span>
                </div>
                <span className="font-mono text-foreground">HQ: New Delhi</span>
              </div>
            </div>
          </div>

          {/* Right: Active Zone Operational Telemetry */}
          <div
            role="tabpanel"
            id={`zone-panel-${activeZone.id}`}
            aria-labelledby={`zone-tab-${activeZone.id}`}
            className="weact-card-elevated relative overflow-hidden rounded-xl p-6 lg:col-span-4"
          >
            <AnimatePresence mode="popLayout" custom={zoneDirection} initial={false}>
              <motion.div
                key={activeZone.id}
                custom={zoneDirection}
                variants={prefersReducedMotion ? undefined : verticalSlideVariants}
                initial={prefersReducedMotion ? { opacity: 0 } : "enter"}
                animate={prefersReducedMotion ? { opacity: 1 } : "center"}
                exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
                transition={prefersReducedMotion ? fade : spring.gentle}
              >
                <div className="inline-flex items-center gap-2 rounded-sm bg-accent-subtle px-2.5 py-1 text-xs font-semibold text-accent-text">
                  <Globe2 className="size-3.5" aria-hidden="true" />
                  <span>Regional Dispatch Specification</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">
                  {activeZone.zone}
                </h3>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="border-b border-border pb-3.5">
                    <dt className="font-medium text-foreground">
                      Key dispatch hubs &amp; clusters
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      {activeZone.hubs}
                    </dd>
                  </div>

                  <div className="border-b border-border pb-3.5">
                    <dt className="flex items-center gap-1.5 font-medium text-foreground">
                      <Languages className="size-4 text-accent-text" aria-hidden="true" />
                      <span>On-ground language fluency</span>
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      {activeZone.languages}
                    </dd>
                  </div>

                  <div className="border-b border-border pb-3.5">
                    <dt className="flex items-center gap-1.5 font-medium text-foreground">
                      <CheckCircle2 className="size-4 text-accent-text" aria-hidden="true" />
                      <span>Location tier reach</span>
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      {activeZone.tiers}
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-1.5 font-medium text-foreground">
                      <ShieldCheck className="size-4 text-accent-text" aria-hidden="true" />
                      <span>Active field capabilities</span>
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      {activeZone.capabilities}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

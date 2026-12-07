"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

interface ParsedMetric {
  target: number;
  suffix: string;
}

function parseMetricValue(raw: string): ParsedMetric | null {
  const match = raw.trim().match(/^([\d,]+)(.*)$/);
  if (!match || !match[1]) return null;
  const numeric = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(numeric)) return null;
  return {
    target: numeric,
    suffix: match[2] ?? "",
  };
}

export function AnimatedMetric({ value, className }: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const parsed = useMemo(() => parseMetricValue(value), [value]);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!parsed || prefersReducedMotion || !isInView) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, parsed.target, {
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setDisplay(`${rounded.toLocaleString("en-US")}${parsed.suffix}`);
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, parsed, prefersReducedMotion, value]);

  return (
    <span ref={ref} aria-label={value} className={className}>
      {display}
    </span>
  );
}

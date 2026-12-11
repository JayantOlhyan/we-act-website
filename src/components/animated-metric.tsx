"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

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

function SpringCounter({
  target,
  suffix,
  fallback,
  className,
}: {
  target: number;
  suffix: string;
  fallback: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const mv = useSpring(0, { stiffness: 120, damping: 20 });
  const text = useTransform(mv, (latest) => {
    const rounded = Math.round(latest);
    return `${rounded.toLocaleString("en-US")}${suffix}`;
  });

  useEffect(() => {
    if (prefersReducedMotion) {
      mv.jump(target);
      return;
    }
    if (isInView) {
      mv.set(target);
    }
  }, [isInView, mv, prefersReducedMotion, target]);

  if (prefersReducedMotion) {
    return (
      <span ref={ref} aria-label={fallback} className={`tabular-nums ${className ?? ""}`}>
        {fallback}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      aria-label={fallback}
      className={`tabular-nums ${className ?? ""}`}
    >
      {text}
    </motion.span>
  );
}

export function AnimatedMetric({ value, className }: AnimatedMetricProps) {
  const parsed = useMemo(() => parseMetricValue(value), [value]);

  if (!parsed) {
    return (
      <span aria-label={value} className={`tabular-nums ${className ?? ""}`}>
        {value}
      </span>
    );
  }

  return (
    <SpringCounter
      target={parsed.target}
      suffix={parsed.suffix}
      fallback={value}
      className={className}
    />
  );
}

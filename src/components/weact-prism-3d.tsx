"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

interface WeActPrism3DProps {
  /** Scroll-driven normalized progress (0..1) from parent chapter track */
  scrollProgress?: MotionValue<number>;
  /** Visual scale preset */
  variant?: "stage" | "compact";
  className?: string;
}

interface PrismBoxProps {
  width: number;
  height: number;
  depth: number;
  frontBg: string;
  sideBg: string;
  topBg: string;
  backBg: string;
  borderColor: string;
}

function PrismBox({
  width,
  height,
  depth,
  frontBg,
  sideBg,
  topBg,
  backBg,
  borderColor,
}: PrismBoxProps) {
  const halfW = width / 2;
  const halfH = height / 2;
  const halfD = depth / 2;

  return (
    <div
      className="weact-prism-3d relative"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <div
        className="weact-prism-face absolute inset-0"
        style={{
          background: frontBg,
          border: `1px solid ${borderColor}`,
          transform: `translateZ(${halfD}px)`,
        }}
      />
      <div
        className="weact-prism-face absolute inset-0"
        style={{
          background: backBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateY(180deg) translateZ(${halfD}px)`,
        }}
      />
      <div
        className="weact-prism-face absolute top-0"
        style={{
          width: `${depth}px`,
          height: `${height}px`,
          left: `${(width - depth) / 2}px`,
          background: sideBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateY(90deg) translateZ(${halfW}px)`,
        }}
      />
      <div
        className="weact-prism-face absolute top-0"
        style={{
          width: `${depth}px`,
          height: `${height}px`,
          left: `${(width - depth) / 2}px`,
          background: sideBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateY(-90deg) translateZ(${halfW}px)`,
        }}
      />
      <div
        className="weact-prism-face absolute left-0"
        style={{
          width: `${width}px`,
          height: `${depth}px`,
          top: `${(height - depth) / 2}px`,
          background: topBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateX(90deg) translateZ(${halfH}px)`,
        }}
      />
      <div
        className="weact-prism-face absolute left-0"
        style={{
          width: `${width}px`,
          height: `${depth}px`,
          top: `${(height - depth) / 2}px`,
          background: backBg,
          border: `1px solid ${borderColor}`,
          transform: `rotateX(-90deg) translateZ(${halfH}px)`,
        }}
      />
    </div>
  );
}

/**
 * Clean architectural 3D WeAct Monolith (flat-shaded solid Signal Orange & Charcoal faces,
 * neutral contact shadow, zero AI glows or radial washes).
 */
export function WeActPrism3D({
  scrollProgress,
  variant = "stage",
  className,
}: WeActPrism3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [canHover, setCanHover] = useState(false);

  const fallbackProgress = useMotionValue(0.35);
  const activeProgress = scrollProgress ?? fallbackProgress;

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerTiltY = useSpring(rawPointerX, { stiffness: 120, damping: 20 });
  const pointerTiltX = useSpring(rawPointerY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const scrollRotateY = useTransform(
    activeProgress,
    [0, 0.25, 0.5, 0.78, 1],
    [-24, 26, 20, -30, -18]
  );
  const scrollRotateX = useTransform(
    activeProgress,
    [0, 0.3, 0.6, 0.85, 1],
    [10, 7, 12, 13, 8]
  );
  const upperTwistZ = useTransform(
    activeProgress,
    [0, 0.35, 0.7, 1],
    [-14, -20, -12, -16]
  );
  const upperLiftY = useTransform(
    activeProgress,
    [0, 0.35, 0.7, 1],
    [-6, -14, -4, -8]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !canHover || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawPointerX.set(nx * 6);
    rawPointerY.set(-ny * 6);
  };

  const handlePointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  const isCompact = variant === "compact";
  const upperDims = isCompact
    ? { width: 108, height: 76, depth: 56 }
    : { width: 146, height: 104, depth: 76 };
  const lowerDims = isCompact
    ? { width: 108, height: 144, depth: 56 }
    : { width: 146, height: 198, depth: 76 };

  return (
    <div
      ref={containerRef}
      onPointerMove={variant === "compact" ? handlePointerMove : undefined}
      onPointerLeave={variant === "compact" ? handlePointerLeave : undefined}
      aria-hidden="true"
      className={cn(
        "weact-prism-scene relative flex items-center justify-center select-none",
        isCompact ? "h-[280px] w-[240px]" : "h-[420px] w-[320px]",
        className
      )}
    >
      {/* Crisp architectural hairline circle (zero glow) */}
      <div className="pointer-events-none absolute inset-6 rounded-full border border-border bg-surface/50" />

      {/* Neutral ground contact shadow */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full blur-md"
        style={{
          backgroundColor: "color-mix(in oklch, var(--foreground) 12%, transparent)",
        }}
      />

      <motion.div
        className="weact-prism-3d relative flex flex-col items-center gap-3"
        style={
          prefersReducedMotion
            ? { transform: "rotateX(9deg) rotateY(-22deg)" }
            : scrollProgress
              ? { rotateY: scrollRotateY, rotateX: scrollRotateX }
              : { rotateY: pointerTiltY, rotateX: pointerTiltX, rotateZ: 0 }
        }
      >
        {/* Upper solid faceted WeAct Signal Orange block */}
        <motion.div
          className="weact-prism-3d"
          style={
            prefersReducedMotion
              ? { transform: "rotateZ(-14deg) translateY(-6px)" }
              : scrollProgress
                ? { rotateZ: upperTwistZ, y: upperLiftY }
                : { transform: "rotateZ(-14deg) translateY(-6px)" }
          }
        >
          <PrismBox
            {...upperDims}
            frontBg="var(--accent)"
            sideBg="var(--accent-deep)"
            topBg="var(--accent-hover)"
            backBg="var(--accent-deep)"
            borderColor="color-mix(in oklch, var(--accent-deep) 50%, transparent)"
          />
        </motion.div>

        {/* Lower solid matte WeAct Charcoal pillar */}
        <div className="weact-prism-3d">
          <PrismBox
            {...lowerDims}
            frontBg="var(--brand-charcoal)"
            sideBg="var(--foreground)"
            topBg="color-mix(in oklch, var(--brand-charcoal) 85%, var(--surface-elevated))"
            backBg="var(--surface-dark)"
            borderColor="color-mix(in oklch, var(--surface-elevated) 16%, var(--brand-charcoal))"
          />
        </div>
      </motion.div>
    </div>
  );
}

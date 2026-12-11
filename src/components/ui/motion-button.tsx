"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { spring } from "@/lib/motion";

export interface MotionButtonProps
  extends Omit<HTMLMotionProps<"button">, "ref"> {
  pressScale?: number;
}

export const MotionButton = React.forwardRef<
  HTMLButtonElement,
  MotionButtonProps
>(({ disabled, pressScale = 0.97, whileTap, transition, ...props }, ref) => {
  return (
    <motion.button
      ref={ref}
      disabled={disabled}
      whileTap={disabled ? undefined : (whileTap ?? { scale: pressScale })}
      transition={transition ?? spring.snappy}
      {...props}
    />
  );
});
MotionButton.displayName = "MotionButton";

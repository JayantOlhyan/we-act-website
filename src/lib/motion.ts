export const spring = {
  snappy: { type: "spring", stiffness: 500, damping: 30, mass: 0.8 },
  smooth: { type: "spring", stiffness: 300, damping: 30 },
  gentle: { type: "spring", stiffness: 180, damping: 24 },
} as const;

export const fade = { duration: 0.15, ease: [0.2, 0, 0, 1] } as const;

export const directionalSlideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -28 : 28,
    opacity: 0,
  }),
} as const;

export const verticalSlideVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 18 : -18,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -18 : 18,
    opacity: 0,
  }),
} as const;

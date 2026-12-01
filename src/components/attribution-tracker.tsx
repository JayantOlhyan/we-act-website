"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureFirstTouchAttribution } from "@/lib/attribution";

export function AttributionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureFirstTouchAttribution();
  }, [pathname]);

  return null;
}

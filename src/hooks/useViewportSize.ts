import { useSyncExternalStore } from "react";
export type ViewportBand = "largeDesktop" | "desktop" | "tabletLandscape" | "tabletPortrait" | "mobile" | "smallMobile";
export interface Viewport { width: number; height: number; band: ViewportBand }
export function classifyViewport(width: number, height: number): ViewportBand {
  if (width < 375) return "smallMobile";
  if (width < 600) return "mobile";
  if (width < 768 || (width < 1024 && height >= width)) return "tabletPortrait";
  if (width < 1024) return "tabletLandscape";
  if (width < 1440) return "desktop";
  return "largeDesktop";
}
const subscribe = (notify: () => void) => {
  window.addEventListener("resize", notify);
  window.addEventListener("orientationchange", notify);
  return () => { window.removeEventListener("resize", notify); window.removeEventListener("orientationchange", notify); };
};
const snapshot = () => `${window.innerWidth}x${window.innerHeight}`;
export function useViewportSize(): Viewport {
  const value = useSyncExternalStore(subscribe, snapshot, () => "1440x900");
  const [width, height] = value.split("x").map(Number);
  return { width, height, band: classifyViewport(width, height) };
}

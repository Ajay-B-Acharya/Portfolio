import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { useAdaptiveQuality } from "../../hooks/useAdaptiveQuality";

/**
 * Invisible component that monitors FPS and adjusts quality level.
 */
export function QualityMonitor() {
  const { measure } = useAdaptiveQuality();

  const elapsed = useRef(0);
  const samples = useRef<number[]>([]);
  const panel = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!import.meta.env.DEV || !new URLSearchParams(location.search).has("perf")) return;
    const element = document.createElement("div");
    element.setAttribute("aria-hidden", "true");
    element.style.cssText = "position:fixed;z-index:200;left:8px;top:8px;padding:8px;background:#080a0edb;color:#e8edf2;font:12px monospace;pointer-events:none;white-space:pre";
    document.body.appendChild(element);
    panel.current = element;
    return () => { element.remove(); panel.current = null; };
  }, []);
  useFrame((state, delta) => {
    measure(delta);
    if (!panel.current || delta > .25) return;
    samples.current.push(delta * 1000);
    elapsed.current += delta;
    if (elapsed.current < 1) return;
    const ordered = samples.current.slice().sort((a, b) => a - b);
    const average = samples.current.reduce((a, b) => a + b, 0) / samples.current.length;
    const p95 = ordered[Math.min(ordered.length - 1, Math.floor(ordered.length * .95))];
    const info = state.gl.info;
    const heap = (performance as Performance & { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize;
    panel.current.textContent = `FPS ${(1000 / average).toFixed(1)} | mean ${average.toFixed(1)} ms | p95 ${p95.toFixed(1)} ms\nDraws ${info.render.calls} | triangles ${info.render.triangles}\nGeometries ${info.memory.geometries} | textures ${info.memory.textures}${heap ? ` | heap ${(heap / 1048576).toFixed(1)} MB` : ""}`;
    elapsed.current = 0;
    samples.current.length = 0;
  });

  return null;
}

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useAdaptiveQuality } from "../../hooks/useAdaptiveQuality";

/**
 * Invisible component that monitors FPS and adjusts quality level.
 */
export function QualityMonitor() {
  const { measure } = useAdaptiveQuality();

  const elapsed = useRef(0);
  useFrame((state, delta) => {
    elapsed.current += delta;
    if (elapsed.current >= 1) {
      elapsed.current = 0;
      const scene = document.querySelector<HTMLElement>(".scene");
      if (scene) {
        scene.dataset.drawCalls = String(state.gl.info.render.calls);
        scene.dataset.geometries = String(state.gl.info.memory.geometries);
        scene.dataset.textures = String(state.gl.info.memory.textures);
      }
    }
    measure(delta);
  });

  return null;
}

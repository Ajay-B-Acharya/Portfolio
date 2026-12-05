import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useEffect } from "react";
import { Vector3 } from "three";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useInteractionStore } from "../../hooks/useInteractionStore";

export function CameraController() {
  const reducedMotion = useReducedMotion();
  const { camera, size, invalidate } = useThree();
  useEffect(() => {
    const mobile = size.width < 600;
    const portrait = size.width < 1024 && size.height >= size.width;
    const width = mobile ? 3 : portrait ? 6 : size.width < 1024 ? 7.5 : 9;
    const height = mobile ? 5 : portrait ? 7 : 6.8;
    camera.position.z = Math.max(height / 2, width / (2 * size.width / size.height)) / Math.tan(42 * Math.PI / 360) + .5;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);
  const target = useMemo(() => new Vector3(0, 0, 0), []);

  useFrame((state, delta) => {


    const store = useInteractionStore.getState();

    // Reduce camera response when panel is expanded or dragging
    const isActive = !store.expandedPanel && !store.draggingPanel;
    const responseFactor = isActive && !reducedMotion && window.matchMedia("(pointer: fine)").matches ? 1 : 0;

    // Combine drift and mouse parallax
    const drift = Math.sin(state.clock.elapsedTime * 0.18) * 0.025 * responseFactor;
    const mouseX = store.mousePosition.x * 0.25 * responseFactor;
    const mouseY = store.mousePosition.y * 0.15 * responseFactor;

    const targetX = drift + mouseX;
    const targetY = mouseY;

    const lerpSpeed = reducedMotion ? 1 : 1 - Math.exp(-Math.min(delta, .05) * 5);
    state.camera.position.x +=
      (targetX - state.camera.position.x) * lerpSpeed;
    state.camera.position.y +=
      (targetY - state.camera.position.y) * lerpSpeed;
    state.camera.lookAt(target);
  });

  return null;
}

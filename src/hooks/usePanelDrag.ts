import { useEffect, useMemo, useRef } from "react";
import { useThree, type ThreeEvent } from "@react-three/fiber";
import { Plane, Vector2, Vector3, type Group } from "three";
import type { RefObject } from "react";
import type { PanelId } from "../types/portfolio";
import { useInteractionStore } from "./useInteractionStore";

/** Pointer capture and a fixed world-depth plane keep dragging independent of mesh hits. */
export function usePanelDrag(id: PanelId, group: RefObject<Group | null>, base: RefObject<Vector3>, open?: () => void) {
  const { camera, raycaster, gl, size, invalidate } = useThree();
  const active = useRef(false);
  const openRef = useRef(open);
  openRef.current = open;
  const drag = useMemo(() => ({ plane: new Plane(new Vector3(0, 0, 1)), hit: new Vector3(), offset: new Vector3(), pointer: new Vector2(), start: new Vector2(), id: -1, moved: false, touch: false }), []);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerId !== drag.id || !group.current) return;
      if (Math.hypot(e.clientX - drag.start.x, e.clientY - drag.start.y) > 6) drag.moved = true;
      if (!drag.moved || drag.touch) return;
      active.current = true;
      useInteractionStore.getState().setDraggingPanel(id);
      const rect = gl.domElement.getBoundingClientRect();
      drag.pointer.set((e.clientX - rect.left) / rect.width * 2 - 1, -(e.clientY - rect.top) / rect.height * 2 + 1);
      raycaster.setFromCamera(drag.pointer, camera);
      if (raycaster.ray.intersectPlane(drag.plane, drag.hit)) {
        // Clamp the center to a safe region in the visible plane.
        const halfHeight = Math.abs(camera.position.z - base.current.z) * Math.tan(42 * Math.PI / 360);
        const halfWidth = halfHeight * size.width / size.height;
        base.current.x = Math.max(-halfWidth + 1.4, Math.min(halfWidth - 1.4, drag.hit.x + drag.offset.x));
        base.current.y = Math.max(-halfHeight + 1.25, Math.min(halfHeight - 1.25, drag.hit.y + drag.offset.y));
      }
      gl.domElement.style.cursor = "grabbing";
      invalidate();
    };
    const finish = (e?: PointerEvent) => {
      if (drag.id < 0 || (e && e.pointerId !== drag.id)) return;
      const clicked = e?.type === "pointerup" && !drag.moved;
      const pointerId = drag.id;
      drag.id = -1;
      active.current = false;
      if (gl.domElement.hasPointerCapture(pointerId)) gl.domElement.releasePointerCapture(pointerId);
      gl.domElement.style.cursor = "";
      document.body.style.userSelect = "";
      useInteractionStore.getState().setDraggingPanel(null);
      if (clicked) openRef.current?.();
      invalidate();
    };
    const cancel = () => finish();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    window.addEventListener("blur", cancel);
    gl.domElement.addEventListener("lostpointercapture", finish);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      window.removeEventListener("blur", cancel);
      gl.domElement.removeEventListener("lostpointercapture", finish);
      finish();
    };
  }, [base, camera, drag, gl, group, id, invalidate, raycaster, size]);
  return { active, onPointerDown: (e: ThreeEvent<PointerEvent>) => {
    if (e.isPrimary === false || e.button !== 0 || useInteractionStore.getState().draggingPanel || useInteractionStore.getState().expandedPanel || drag.id >= 0 || !group.current) return;
    e.stopPropagation();
    drag.id = e.pointerId;
    drag.touch = e.pointerType === "touch" || window.matchMedia("(pointer: coarse)").matches;
    drag.moved = false;
    drag.start.set(e.clientX, e.clientY);
    drag.plane.constant = -group.current.position.z;
    if (e.ray.intersectPlane(drag.plane, drag.hit)) drag.offset.copy(group.current.position).sub(drag.hit);
    gl.domElement.setPointerCapture(e.pointerId);
    document.body.style.userSelect = "none";
  }};
}

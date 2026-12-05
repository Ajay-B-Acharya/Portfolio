import { useEffect, useRef } from "react";
import { useInteractionStore } from "../../hooks/useInteractionStore";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * Controls the entrance animation timing.
 * Sets entranceComplete after all panels have entered.
 */
export function EntranceController() {
  const setEntranceComplete = useInteractionStore(
    (s) => s.setEntranceComplete,
  );
  const reducedMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (reducedMotion) {
      setEntranceComplete(true);
      return;
    }

    // 6 panels * 0.15s delay + ~0.6s animation = ~1.5s total
    timerRef.current = setTimeout(() => {
      setEntranceComplete(true);
    }, 2000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [reducedMotion, setEntranceComplete]);

  return null;
}

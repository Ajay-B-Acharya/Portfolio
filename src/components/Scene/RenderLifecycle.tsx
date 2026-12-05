import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useInteractionStore } from "../../hooks/useInteractionStore";
/** Demand rendering stops completely when hidden, reduced-motion idle, or a modal has settled. */
export function RenderLifecycle({ hidden, reducedMotion }: { hidden: boolean; reducedMotion: boolean }) {
 const invalidate = useThree(s=>s.invalidate);
 const expanded = useInteractionStore(s=>s.expandedPanel);
 useEffect(()=> {
  if (hidden) return;
  let frame=0;
  const until=performance.now()+900;
  const tick=()=> { invalidate(); if ((!reducedMotion && !expanded) || performance.now()<until) frame=requestAnimationFrame(tick); };
  tick();
  const unsubscribe=useInteractionStore.subscribe(()=>invalidate());
  return ()=> { cancelAnimationFrame(frame); unsubscribe(); };
 },[hidden,reducedMotion,expanded,invalidate]);
 return null;
}

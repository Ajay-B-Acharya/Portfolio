import { useCallback, useRef } from "react";
import { measuredQuality } from "./qualityPolicy";
import { useInteractionStore } from "./useInteractionStore";
/** Five complete sample windows, warmup and cooldown; session-only downgrades avoid oscillation. */
export function useAdaptiveQuality() {
 const elapsed=useRef(0), frames=useRef(0), history=useRef<number[]>([]), warmup=useRef(3), cooldown=useRef(0);
 const measure=useCallback((delta: number)=> {
  const s=useInteractionStore.getState();
  if (document.hidden || s.expandedPanel || window.matchMedia("(prefers-reduced-motion: reduce)").matches || delta>1) {
   elapsed.current=0; frames.current=0; history.current=[]; return;
  }
  if (warmup.current>0) { warmup.current-=delta; return; }
  elapsed.current+=delta; frames.current++;
  if(elapsed.current<1) return;
  const fps=frames.current/elapsed.current;
  const scene=document.querySelector<HTMLElement>(".scene");
  if(scene) { scene.dataset.fps=fps.toFixed(1); scene.dataset.frameMs=(elapsed.current*1000/frames.current).toFixed(2); }
  cooldown.current=Math.max(0,cooldown.current-elapsed.current);
  elapsed.current=0; frames.current=0;
  history.current.push(fps); if(history.current.length>5) history.current.shift();
  if(history.current.length<5 || cooldown.current>0) return;
  const next = measuredQuality(s.qualityLevel, history.current);
  if (next !== s.qualityLevel) {
   s.setQualityLevel(next); cooldown.current=15; history.current=[];
  }
 },[]);
 return { measure };
}

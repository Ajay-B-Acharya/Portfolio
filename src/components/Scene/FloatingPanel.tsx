import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import { Group, Mesh, MeshStandardMaterial, Shape, Path, Vector3 } from "three";
import { Html, RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useInteractionStore } from "../../hooks/useInteractionStore";
import { usePanelDrag } from "../../hooks/usePanelDrag";
import { GlassMaterial } from "./PanelMaterials";
import type { PanelId } from "../../types/portfolio";
interface Props {
 position?: [number, number, number]; rotation?: [number, number, number]; width?: number; height?: number; depth?: number;
 animationPhase?: number; animationSpeed?: number; children?: ReactNode; panelId: PanelId;
 onHover?: (hovering: boolean) => void; onClick?: () => void; isExpanded?: boolean; isHovered?: boolean; entranceDelay?: number;
}
function outline(path: Shape | Path, w: number, h: number, r: number) {
 path.moveTo(-w/2+r, -h/2); path.lineTo(w/2-r, -h/2); path.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);
 path.lineTo(w/2,h/2-r); path.quadraticCurveTo(w/2,h/2,w/2-r,h/2); path.lineTo(-w/2+r,h/2);
 path.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r); path.lineTo(-w/2,-h/2+r); path.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
 return path;
}
export function FloatingPanel({ position=[0,0,0], rotation=[0,0,0], width=3.2, height=2.4, depth=.08, animationPhase=0, animationSpeed=1, children, panelId, onHover, onClick, entranceDelay=0 }: Props) {
 const group = useRef<Group>(null), border = useRef<Mesh>(null), content = useRef<HTMLDivElement>(null);
 const base = useRef(new Vector3(...position));
 const reduced = useReducedMotion();
 const quality = useInteractionStore(s=>s.qualityLevel);
 const { active, onPointerDown } = usePanelDrag(panelId, group, base, onClick);
 const frame = useMemo(()=> { const s = outline(new Shape(),width+.025,height+.025,.1) as Shape; s.holes.push(outline(new Path(),width-.025,height-.025,.08)); return s; },[width,height]);
 const elapsed = useRef(0);
 useFrame((state, delta)=> {
  if (!group.current) return;
  const s = useInteractionStore.getState();
  elapsed.current += Math.min(delta,.05);
  const entered = reduced ? 1 : Math.max(0, Math.min(1,(elapsed.current-entranceDelay*.12)/.65));
  const entrance = 1-Math.pow(1-entered,3);
  const selected = s.expandedPanel === panelId;
  const muted = !!s.expandedPanel && !selected;
  const hover = !s.expandedPanel && !s.draggingPanel && s.hoveredPanel === panelId;
  const moving = !reduced && !s.expandedPanel && !s.draggingPanel;
  const t = state.clock.elapsedTime * animationSpeed + animationPhase;
  const d = 1 + position[2]*.2;
  const blend = reduced ? 1 : 1-Math.exp(-Math.min(delta,.05)*(active.current ? 24 : 7));
  const x = selected ? 0 : base.current.x + (moving ? s.mousePosition.x*.055*d : 0);
  const y = selected ? 0 : base.current.y + (moving ? Math.sin(t*.48)*(.045+animationPhase*.003)+s.mousePosition.y*.035 : 0) + (1-entrance)*.6;
  const z = selected ? .65 : base.current.z + (hover ? .16 : muted ? -.25 : 0);
  group.current.position.x += (x-group.current.position.x)*blend;
  group.current.position.y += (y-group.current.position.y)*blend;
  group.current.position.z += (z-group.current.position.z)*blend;
  group.current.rotation.x += ((selected ? 0 : rotation[0]+(moving ? Math.sin(t*.35)*.012+s.mousePosition.y*.015 : 0))-group.current.rotation.x)*blend;
  group.current.rotation.y += ((selected ? 0 : rotation[1]+(moving ? Math.sin(t*.28)*.02+s.mousePosition.x*.02 : 0))-group.current.rotation.y)*blend;
  const scale = (.85+entrance*.15)*(selected ? 1.2 : hover ? 1.025 : 1);
  group.current.scale.setScalar(group.current.scale.x+(scale-group.current.scale.x)*blend);
  group.current.visible = entered > 0;
  if (content.current) content.current.style.opacity = String(selected ? 0 : entrance*(muted ? .3 : 1));
  if (border.current) { const mat=border.current.material as MeshStandardMaterial; mat.emissiveIntensity += ((selected || hover ? .38 : .08)-mat.emissiveIntensity)*blend; }
 });
 return <group ref={group} position={position} rotation={rotation}>
  <RoundedBox args={[width,height,depth]} radius={.035} smoothness={2} onPointerDown={onPointerDown}
   onPointerEnter={()=> { const s=useInteractionStore.getState(); if (!s.expandedPanel && !s.draggingPanel) onHover?.(true); }}
   onPointerLeave={()=>onHover?.(false)}>
   <GlassMaterial quality={quality}/>
  </RoundedBox>
  <mesh ref={border} position={[0,0,depth/2+.002]}>
   <shapeGeometry args={[frame,8]}/><meshStandardMaterial color="#aeb8c6" metalness={.9} roughness={.24} emissive="#b7c6d7" emissiveIntensity={.08}/>
  </mesh>
  <Html transform position={[0,0,depth/2+.015]} distanceFactor={4} zIndexRange={[2,0]} style={{width:width*100, pointerEvents:"none",userSelect:"none"}}>
   <div ref={content} style={{padding:"1rem",maxHeight:height*100,overflow:"hidden",opacity:0}}>{children}</div>
  </Html>
 </group>;
}

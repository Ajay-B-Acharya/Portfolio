import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useState } from "react";
import { CameraController } from "./CameraController";
import { ChromeObjects } from "./ChromeObjects";
import { FloatingPanel } from "./FloatingPanel";
import { RenderLifecycle } from "./RenderLifecycle";
import { QualityMonitor } from "./QualityMonitor";
import { panelLayout } from "./panelLayout";
import { createGlassMaterial } from "./PanelMaterials";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useViewportSize } from "../../hooks/useViewportSize";
import { useInteractionStore } from "../../hooks/useInteractionStore";
import { portfolio } from "../../data/portfolio";
import type { PanelId } from "../../types/portfolio";
const summaries: Record<PanelId, string> = {
  about: portfolio.about.description[0], skills: "Languages, frameworks & tools", projects: "Four selected projects",
  experience: "Education & technical experience", achievements: "Athernex, hackathons & engineering", contact: "Get in touch",
};
export function MainScene() {
  const reducedMotion = useReducedMotion();
  const viewport = useViewportSize();
  const quality = useInteractionStore(s => s.qualityLevel);
  const setMousePosition = useInteractionStore(s => s.setMousePosition);
  const setExpandedPanel = useInteractionStore(s => s.setExpandedPanel);
  const setHoveredPanel = useInteractionStore(s => s.setHoveredPanel);
  const [hidden, setHidden] = useState(document.hidden);
  const placements = useMemo(() => panelLayout(viewport.band), [viewport.band]);
  const glassMaterial = useMemo(() => createGlassMaterial(quality), [quality]);
  useEffect(() => () => glassMaterial.dispose(), [glassMaterial]);
  useEffect(() => {
    const visibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, []);
  useEffect(() => {
    if (viewport.width < 1024 || reducedMotion || !matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => setMousePosition({ x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2 });
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [viewport.width, reducedMotion, setMousePosition]);
  const mobile = viewport.width < 600;
  return <div className="scene" data-quality={quality} aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 10], fov: 42 }}
      dpr={quality === "low" ? [0.75, 1] : quality === "medium" ? [1, 1.25] : [1, 1.5]}
      frameloop={hidden ? "never" : "demand"}
      gl={{ antialias: quality !== "low", alpha: false, powerPreference: "default", stencil: false }}>
      <color attach="background" args={["#080A0E"]} />
      <Suspense fallback={null}>
        <Environment frames={1} resolution={quality === "low" ? 64 : 128} environmentIntensity={.65}>
          <Lightformer position={[-4, 3, 2]} intensity={3} scale={[4, 6, 1]} />
          <Lightformer position={[4, 1, 1]} intensity={2} scale={[2, 5, 1]} />
        </Environment>
        <directionalLight position={[4, 5, 3]} intensity={2.5} color="#f2f4f7" />
        <directionalLight position={[-3, -2, 2]} intensity={1} color="#69717f" />
        <ambientLight intensity={.5} color="#a5acb7" />
        <directionalLight position={[0, 0, -4]} intensity={.6} color="#d9dee7" />
        {placements.map((panel, index) => <FloatingPanel key={`${viewport.band}-${panel.id}`}
          panelId={panel.id} position={panel.position} rotation={panel.rotation} width={panel.width} height={panel.height}
          glassMaterial={glassMaterial}
          animationPhase={index * 1.3} animationSpeed={.85 + index * .045} entranceDelay={index}
          onClick={() => setExpandedPanel(panel.id)} onHover={hover => setHoveredPanel(hover ? panel.id : null)}>
          <div className="scene-panel-copy"><h3>{panel.id}</h3><p>{summaries[panel.id]}</p><small>Click to explore</small></div>
        </FloatingPanel>)}
        {mobile && <mesh position={[0, -1.75, -1]} rotation={[.35, .25, 0]}>
          <torusGeometry args={[.65, .045, 10, 48]} /><meshStandardMaterial color="#dce2e9" metalness={.95} roughness={.18} />
        </mesh>}
        <ChromeObjects /><CameraController /><QualityMonitor /><RenderLifecycle hidden={hidden} reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  </div>;
}

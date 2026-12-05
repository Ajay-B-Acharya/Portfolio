import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useEffect, useCallback, useState } from "react";
import { CameraController } from "./CameraController";
import { ChromeObjects } from "./ChromeObjects";
import { FloatingPanel } from "./FloatingPanel";
import { RenderLifecycle } from "./RenderLifecycle";
import { EntranceController } from "./EntranceController";
import { QualityMonitor } from "./QualityMonitor";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useViewportSize } from "../../hooks/useViewportSize";
import { useInteractionStore } from "../../hooks/useInteractionStore";
import type { PanelId } from "../../types/portfolio";
import {
  AboutPanel,
  SkillsPanel,
  ProjectsPanel,
  ExperiencePanel,
  AchievementsPanel,
  ContactPanel,
} from "../Panels";

export function MainScene() {
  const reducedMotion = useReducedMotion();
  const breakpoint = useViewportSize();
  const setExpandedPanel = useInteractionStore((s) => s.setExpandedPanel);
  const setHoveredPanel = useInteractionStore((s) => s.setHoveredPanel);
  const setMousePosition = useInteractionStore((s) => s.setMousePosition);
  const expandedPanel = useInteractionStore((s) => s.expandedPanel);
  const hoveredPanel = useInteractionStore((s) => s.hoveredPanel);
  const qualityLevel = useInteractionStore((s) => s.qualityLevel);

  const isDesktop = breakpoint === "desktop";
  const isTablet = breakpoint === "tablet";
  const isMobile = breakpoint === "mobile";

  const [hidden, setHidden] = useState(document.hidden);

  // Mouse tracking for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDesktop || reducedMotion) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [setMousePosition, isDesktop, reducedMotion]);

  // Tab visibility: pause rendering when hidden
  useEffect(() => {
    const handleVisibility = () => {
      setHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const handlePanelClick = useCallback(
    (panelId: string) => {
      setExpandedPanel(panelId as PanelId);
    },
    [setExpandedPanel],
  );

  const handlePanelHover = useCallback(
    (panelId: string, hovering: boolean) => {
      setHoveredPanel(hovering ? (panelId as PanelId) : null);
    },
    [setHoveredPanel],
  );

  // Click background to deselect
  const handleCanvasPointerMissed = useCallback(() => {
    // Don't interfere with expanded panel
  }, []);

  return (
    <div className="scene" aria-hidden="true" data-quality={qualityLevel}>
      <Canvas
        camera={{
          position: [0, 0, isMobile ? 8 : isTablet ? 9 : 9.5],
          fov: 42,
        }}
        dpr={
          qualityLevel === "low"
            ? [0.75, 1]
            : qualityLevel === "medium"
              ? [1, 1.25]
              : [1, 1.5]
        }
        frameloop={
          hidden ? "never" : "demand"
        }
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "default",
          stencil: false,
          depth: true,
        }}
        onPointerMissed={handleCanvasPointerMissed}
      >
        <color attach="background" args={["#080A0E"]} />

        <Suspense fallback={null}>
          {/* Environment for reflections */}
          <Environment frames={1} resolution={128} environmentIntensity={0.65}>
            <Lightformer position={[-4, 3, 2]} intensity={3} scale={[4, 6, 1]} />
            <Lightformer position={[4, 1, 1]} intensity={2} scale={[2, 5, 1]} />
            <Lightformer position={[0, 5, -2]} rotation={[Math.PI/2, 0, 0]} intensity={2} scale={[6, 2, 1]} />
          </Environment>

          {/* ─── Lighting System ─────────────────────────────── */}
          {/* Main key light */}
          <directionalLight
            position={[4, 5, 3]}
            intensity={2.5}
            color="#F2F4F7"
            castShadow={false}
          />
          {/* Fill light */}
          <directionalLight
            position={[-3, -2, 2]}
            intensity={1.0}
            color="#69717F"
          />
          {/* Ambient fill */}
          <ambientLight intensity={0.5} color="#A5ACB7" />
          {/* Rim light from behind */}
          <directionalLight
            position={[0, 0, -4]}
            intensity={0.6}
            color="#D9DEE7"
          />
          {/* Top spot for metallic highlights */}
          <spotLight
            position={[0, 5, 2]}
            intensity={1.2}
            angle={0.8}
            penumbra={0.6}
            color="#F2F4F7"
            castShadow={false}
          />
          {/* Subtle point light for glass glow */}
          <pointLight
            position={[0, 0, 3]}
            intensity={0.6}
            color="#D9DEE7"
            distance={10}
            decay={2}
          />

          {/* ─── Desktop: All 6 panels ──────────────────────── */}
          {isDesktop && (
            <>
              <FloatingPanel
                panelId="about"
                position={[-2.6, 1.8, -0.6]}
                rotation={[0.04, 0.12, 0]}
                width={2.6}
                height={2}
                animationPhase={0}
                animationSpeed={0.9}
                onClick={() => handlePanelClick("about")}
                onHover={(h) => handlePanelHover("about", h)}
                isExpanded={expandedPanel === "about"}
                isHovered={hoveredPanel === "about"}
                entranceDelay={0}
              >
                <AboutPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="skills"
                position={[0, 2.2, -0.9]}
                rotation={[0.06, 0, 0]}
                width={3}
                height={2.2}
                animationPhase={1.5}
                animationSpeed={1.1}
                onClick={() => handlePanelClick("skills")}
                onHover={(h) => handlePanelHover("skills", h)}
                isExpanded={expandedPanel === "skills"}
                isHovered={hoveredPanel === "skills"}
                entranceDelay={1}
              >
                <SkillsPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="projects"
                position={[2.6, 1.8, -0.5]}
                rotation={[0.04, -0.12, 0]}
                width={2.6}
                height={2}
                animationPhase={3}
                animationSpeed={0.85}
                onClick={() => handlePanelClick("projects")}
                onHover={(h) => handlePanelHover("projects", h)}
                isExpanded={expandedPanel === "projects"}
                isHovered={hoveredPanel === "projects"}
                entranceDelay={2}
              >
                <ProjectsPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="experience"
                position={[-2.6, -1.8, -0.7]}
                rotation={[-0.04, 0.1, 0]}
                width={2.6}
                height={1.9}
                animationPhase={4.5}
                animationSpeed={0.95}
                onClick={() => handlePanelClick("experience")}
                onHover={(h) => handlePanelHover("experience", h)}
                isExpanded={expandedPanel === "experience"}
                isHovered={hoveredPanel === "experience"}
                entranceDelay={3}
              >
                <ExperiencePanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="achievements"
                position={[2.6, -1.8, -0.8]}
                rotation={[-0.04, -0.1, 0]}
                width={2.6}
                height={1.9}
                animationPhase={6}
                animationSpeed={1.05}
                onClick={() => handlePanelClick("achievements")}
                onHover={(h) => handlePanelHover("achievements", h)}
                isExpanded={expandedPanel === "achievements"}
                isHovered={hoveredPanel === "achievements"}
                entranceDelay={4}
              >
                <AchievementsPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="contact"
                position={[0, -2.4, -0.6]}
                rotation={[-0.06, 0, 0]}
                width={2.4}
                height={1.7}
                animationPhase={7.5}
                animationSpeed={0.88}
                onClick={() => handlePanelClick("contact")}
                onHover={(h) => handlePanelHover("contact", h)}
                isExpanded={expandedPanel === "contact"}
                isHovered={hoveredPanel === "contact"}
                entranceDelay={5}
              >
                <ContactPanel />
              </FloatingPanel>
            </>
          )}

          {/* ─── Tablet: 4 panels ───────────────────────────── */}
          {isTablet && (
            <>
              <FloatingPanel
                panelId="about"
                position={[-2.2, 1.6, -0.5]}
                rotation={[0.04, 0.1, 0]}
                width={2.3}
                height={1.9}
                animationPhase={0}
                animationSpeed={0.9}
                onClick={() => handlePanelClick("about")}
                onHover={(h) => handlePanelHover("about", h)}
                isHovered={hoveredPanel === "about"}
                entranceDelay={0}
              >
                <AboutPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="skills"
                position={[2.2, 1.6, -0.4]}
                rotation={[0.04, -0.1, 0]}
                width={2.5}
                height={2.1}
                animationPhase={1.5}
                animationSpeed={1.1}
                onClick={() => handlePanelClick("skills")}
                onHover={(h) => handlePanelHover("skills", h)}
                isHovered={hoveredPanel === "skills"}
                entranceDelay={1}
              >
                <SkillsPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="projects"
                position={[-2.2, -1.6, -0.6]}
                rotation={[-0.04, 0.08, 0]}
                width={2.3}
                height={1.9}
                animationPhase={3}
                animationSpeed={0.95}
                onClick={() => handlePanelClick("projects")}
                onHover={(h) => handlePanelHover("projects", h)}
                isHovered={hoveredPanel === "projects"}
                entranceDelay={2}
              >
                <ProjectsPanel />
              </FloatingPanel>

              <FloatingPanel
                panelId="contact"
                position={[2.2, -1.6, -0.5]}
                rotation={[-0.04, -0.08, 0]}
                width={2.2}
                height={1.7}
                animationPhase={4.5}
                animationSpeed={0.88}
                onClick={() => handlePanelClick("contact")}
                onHover={(h) => handlePanelHover("contact", h)}
                isHovered={hoveredPanel === "contact"}
                entranceDelay={3}
              >
                <ContactPanel />
              </FloatingPanel>
            </>
          )}

          {/* ─── Mobile: project preview with accessible navigation to every section ──────── */}
          {isMobile && (
            <>
              <FloatingPanel
                panelId="projects"
                position={[0, -0.2, -0.6]}
                rotation={[-0.03, 0, 0]}
                width={2.5}
                height={1.9}
                animationPhase={4}
                animationSpeed={0.88}
                onClick={() => handlePanelClick("projects")}
                entranceDelay={2}
              >
                <ProjectsPanel />
              </FloatingPanel>
            </>
          )}

          {/* Chrome decorative objects */}
          <ChromeObjects />

          {/* Controllers */}
          <CameraController />
          <EntranceController />
          <QualityMonitor />

          {/* Demand rendering lifecycle */}
          <RenderLifecycle hidden={hidden} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}

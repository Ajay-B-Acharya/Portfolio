// ─── Panel Types ──────────────────────────────────────────────────
export type PanelId = "about" | "skills" | "projects" | "experience" | "achievements" | "contact";

export type QualityLevel = "high" | "medium" | "low";

export interface PanelConfig {
  id: PanelId;
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  animationPhase: number;
  animationSpeed: number;
}

export interface DragState {
  isDragging: boolean;
  panelId: PanelId | null;
  offset: [number, number, number];
}

export interface InteractionState {
  expandedPanel: PanelId | null;
  hoveredPanel: PanelId | null;
  selectedPanel: PanelId | null;
  draggingPanel: PanelId | null;
  mousePosition: { x: number; y: number };
  qualityLevel: QualityLevel;
  entranceComplete: boolean;
}

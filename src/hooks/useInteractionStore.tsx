import { create } from "zustand";
import type { PanelId, QualityLevel } from "../types/portfolio";

interface InteractionStore {
  // Panel states
  expandedPanel: PanelId | null;
  hoveredPanel: PanelId | null;
  selectedPanel: PanelId | null;
  draggingPanel: PanelId | null;

  // Mouse
  mousePosition: { x: number; y: number };

  // Quality
  qualityLevel: QualityLevel;
  qualityMode: "auto" | "manual";

  // Entrance animation
  entranceComplete: boolean;

  // Actions
  setExpandedPanel: (panelId: PanelId | null) => void;
  setHoveredPanel: (panelId: PanelId | null) => void;
  setSelectedPanel: (panelId: PanelId | null) => void;
  setDraggingPanel: (panelId: PanelId | null) => void;
  setMousePosition: (position: { x: number; y: number }) => void;
  setQualityLevel: (level: QualityLevel) => void;
  setManualQuality: (level: QualityLevel) => void;
  setEntranceComplete: (complete: boolean) => void;
}

export const useInteractionStore = create<InteractionStore>((set) => ({
  expandedPanel: null,
  hoveredPanel: null,
  selectedPanel: null,
  draggingPanel: null,
  mousePosition: { x: 0, y: 0 },
  qualityLevel: typeof window !== "undefined" && (navigator.hardwareConcurrency <= 4 || (window.innerWidth < 600 && window.devicePixelRatio > 2)) ? "low" : typeof window !== "undefined" && window.innerWidth < 1024 ? "medium" : "high",
  qualityMode: "auto",
  entranceComplete: false,

  setExpandedPanel: (panelId) =>
    set({ expandedPanel: panelId, selectedPanel: panelId, hoveredPanel: null, draggingPanel: null, mousePosition: { x: 0, y: 0 } }),
  setHoveredPanel: (panelId) => set({ hoveredPanel: panelId }),
  setSelectedPanel: (panelId) => set({ selectedPanel: panelId }),
  setDraggingPanel: (panelId) => set({ draggingPanel: panelId }),
  setMousePosition: (position) => set({ mousePosition: position }),
  setQualityLevel: (level) => set({ qualityLevel: level }),
  setManualQuality: (level) => set({ qualityLevel: level, qualityMode: "manual" }),
  setEntranceComplete: (complete) => set({ entranceComplete: complete }),
}));

// ─── Legacy context wrapper for backward compatibility ───────────
import { createContext, useContext, type ReactNode } from "react";

interface InteractionContextType {
  expandedPanel: string | null;
  hoveredPanel: string | null;
  mousePosition: { x: number; y: number };
  setExpandedPanel: (panelId: string | null) => void;
  setHoveredPanel: (panelId: string | null) => void;
  setMousePosition: (position: { x: number; y: number }) => void;
}

const InteractionContext = createContext<InteractionContextType | null>(null);

export function InteractionProvider({ children }: { children: ReactNode }) {
  const store = useInteractionStore();

  return (
    <InteractionContext.Provider
      value={{
        expandedPanel: store.expandedPanel,
        hoveredPanel: store.hoveredPanel,
        mousePosition: store.mousePosition,
        setExpandedPanel: (id) => store.setExpandedPanel(id as PanelId | null),
        setHoveredPanel: (id) => store.setHoveredPanel(id as PanelId | null),
        setMousePosition: store.setMousePosition,
      }}
    >
      {children}
    </InteractionContext.Provider>
  );
}

export function useInteraction() {
  const context = useContext(InteractionContext);
  if (!context) {
    throw new Error("useInteraction must be used within InteractionProvider");
  }
  return context;
}

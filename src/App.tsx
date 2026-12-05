import { MainScene } from "./components/Scene/MainScene";
import { Overlay } from "./components/UI/Overlay";
import { ExpandedPanel } from "./components/UI/ExpandedPanel";

import { useInteractionStore } from "./hooks/useInteractionStore";

function AppContent() {
  const expandedPanel = useInteractionStore((s) => s.expandedPanel);
  const setExpandedPanel = useInteractionStore((s) => s.setExpandedPanel);

  return (
    <main className="interface-shell" aria-label="Floating Interface portfolio">
      <MainScene />
      <Overlay />
      <ExpandedPanel
        panelId={expandedPanel}
        onClose={() => setExpandedPanel(null)}
      />
    </main>
  );
}

export default function App() {
  return (
    <>
      <AppContent />
    </>
  );
}

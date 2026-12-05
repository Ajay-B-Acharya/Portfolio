import { lazy, Suspense } from "react";
import { Overlay } from "./components/UI/Overlay";
const MainScene = lazy(() => import("./components/Scene/MainScene").then(module => ({ default: module.MainScene })));
const ExpandedPanel = lazy(() => import("./components/UI/ExpandedPanel").then(module => ({ default: module.ExpandedPanel })));

import { useInteractionStore } from "./hooks/useInteractionStore";

function AppContent() {
  const expandedPanel = useInteractionStore((s) => s.expandedPanel);
  const setExpandedPanel = useInteractionStore((s) => s.setExpandedPanel);

  return (
    <main className="interface-shell" aria-label="Floating Interface portfolio">
      <Suspense fallback={null}><MainScene /></Suspense>
      <Overlay />
      {expandedPanel && <Suspense fallback={null}><ExpandedPanel
        panelId={expandedPanel}
        onClose={() => setExpandedPanel(null)}
      /></Suspense>}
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

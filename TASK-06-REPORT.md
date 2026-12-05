# Task 06 — responsive interface

The existing scene now selects layouts at 1440, 1024, 768, 600, and 375 CSS pixels. Desktop retains all six draggable 3D panels. Landscape tablet shows four smaller panels; portrait tablet shows two panels beneath the introduction. Mobile shows the introduction, a small 3D ornament, and six large section buttons opening the existing expanded content. The camera recalculates framing when the canvas size changes. Touch navigation remains available at every width and does not require hover or dragging.

Modified: `src/hooks/useViewportSize.ts`, `src/components/Scene/MainScene.tsx`, `src/components/Scene/CameraController.tsx`, `src/components/Scene/ChromeObjects.tsx`, `src/components/Scene/FloatingPanel.tsx`, `src/styles/global.css`. Added: `src/components/Scene/panelLayout.ts`.

The CSS adds safe-area padding, dynamic viewport height for expanded panels, clamped hero type, a three-column mobile navigation grid, overflow protection, and visible existing focus styling. The scene retains glass, chrome, dragging, expansion, reduced motion, and adaptive DPR. Tablet and mobile use fewer objects through the existing quality system.

Validation: TypeScript and production build passed. The requested nine visual viewport checks, orientation exercise, touch actions, and clipping inspection could not be performed: the in-app browser reported no available browsers. The nine dimensions therefore remain an acceptance checklist, not a tested claim. Phase 2.2 remains separately pending.

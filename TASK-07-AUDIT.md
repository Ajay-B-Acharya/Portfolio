# Task 07 — pre-optimization audit

Inspection date: 2026-12-05. Source inspected: application entry, React scene and UI components, hooks, styles, package configuration, and prior task reports. This audit precedes Task 07 code changes.

## Measured baseline available

The Task 06 production build emitted a 1,322.25 kB JavaScript chunk (384.40 kB gzip) and an 11.97 kB CSS chunk (3.32 kB gzip). This is a transfer/build measurement, not a frame or GPU benchmark. The browser plugin exposed zero browsers, so no initial FPS, frame-time percentile, draw-call, triangle, heap, or memory baseline could be captured. Their values are unknown.

## Bottlenecks and risks identified in source

- `src/App.tsx` imports the entire Three.js scene and expanded UI at startup; the hero waits for the same bundle to download and parse.
- `FloatingPanel.tsx` creates a new glass material and border material for each panel; the glass surfaces share properties and can share one material per quality tier.
- `ChromeObjects.tsx` recreates matching sphere and torus geometry for separate objects. It already shares one metal material.
- `QualityMonitor.tsx` and `useAdaptiveQuality.ts` query and mutate the DOM during production measurements. Diagnostics belong in development only.
- `useAdaptiveQuality.ts` calls `matchMedia` during every rendered frame and uses render cadence as its FPS proxy. Repeated media lookup is avoidable; frame cadence remains an imperfect proxy for GPU time.
- The renderer maintains continuous motion on the ordinary scene. The existing demand loop stops when hidden, expanded, or reduced-motion; it still renders continually when idle motion is enabled. Low quality can use a lower idle cadence while retaining input responsiveness.
- The local environment map renders once. No dynamic shadows, refraction, or bloom are active. Those are already favorable and need no replacement.
- `usePanelDrag.ts` installs a set of pointer listeners per panel. Cleanup exists, but source inspection alone cannot prove repeated mounting has no GPU or DOM leak.
- The mobile composition has no 3D panels, so their draw calls disappear naturally. The ornament and limited chrome remain.

## Audit limits

No quantitative claim of an FPS, draw-call, or memory improvement is possible until a browser becomes available. The optimization will expose development-only diagnostics and report only production bundle measurements actually obtained.

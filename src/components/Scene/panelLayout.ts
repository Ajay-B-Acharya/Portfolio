import type { PanelId } from "../../types/portfolio";
import type { ViewportBand } from "../../hooks/useViewportSize";
export interface PanelPlacement { id: PanelId; position: [number, number, number]; width: number; height: number; rotation: [number, number, number] }
const desktopIds: PanelId[] = ["about", "skills", "projects", "experience", "achievements", "contact"];
const desktopXY: [number, number][] = [[-2.9, 1.9], [0, 2.35], [2.9, 1.9], [-2.9, -1.9], [2.9, -1.9], [0, -2.45]];
const tabletIds: PanelId[] = ["about", "skills", "projects", "contact"];
const tabletXY: [number, number][] = [[-2.1, 1.65], [2.1, 1.65], [-2.1, -1.65], [2.1, -1.65]];
export function panelLayout(band: ViewportBand): PanelPlacement[] {
  if (band === "mobile" || band === "smallMobile") return [];
  if (band === "tabletPortrait") return [
    { id: "about", position: [-1.35, -1.85, -.3], width: 2.25, height: 1.3, rotation: [0, .06, 0] },
    { id: "projects", position: [1.35, -1.85, -.3], width: 2.25, height: 1.3, rotation: [0, -.06, 0] },
  ];
  const tablet = band === "tabletLandscape";
  const ids = tablet ? tabletIds : desktopIds;
  const xy = tablet ? tabletXY : desktopXY;
  return ids.map((id, index) => ({ id, position: [xy[index][0], xy[index][1], -.4 - index * .045],
    width: tablet ? 2.35 : id === "skills" ? 2.8 : 2.45, height: tablet ? 1.45 : 1.55,
    rotation: [xy[index][1] > 0 ? .025 : -.025, xy[index][0] < 0 ? .07 : xy[index][0] > 0 ? -.07 : 0, 0] }));
}

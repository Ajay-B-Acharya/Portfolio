import { MeshPhysicalMaterial, MeshStandardMaterial } from "three";
import type { QualityLevel } from "../../types/portfolio";
export function createGlassMaterial(quality: QualityLevel) {
  if (quality === "high") return new MeshPhysicalMaterial({color: "#17212b", metalness: .28, roughness: .32, transparent: true, opacity: .78, depthWrite: false, clearcoat: .7, clearcoatRoughness: .23, envMapIntensity: .65});
  return new MeshStandardMaterial({color: "#151d26", metalness: .2, roughness: quality === "low" ? .48 : .35, transparent: true, opacity: .78, depthWrite: false});
}

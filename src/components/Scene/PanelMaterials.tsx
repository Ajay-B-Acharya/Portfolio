import type { QualityLevel } from "../../types/portfolio";
// No transmission pass: frosted alpha glass with a restrained environment highlight.
export function GlassMaterial({ quality }: { quality: QualityLevel }) {
  return quality !== "high" ? <meshStandardMaterial color="#151d26" metalness={0.2} roughness={quality === "low" ? 0.48 : 0.35} transparent opacity={0.78} depthWrite={false} /> :
    <meshPhysicalMaterial color="#17212b" metalness={0.28} roughness={0.32} transparent opacity={0.78} depthWrite={false} clearcoat={0.7} clearcoatRoughness={0.23} envMapIntensity={0.65} />;
}

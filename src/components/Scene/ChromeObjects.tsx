import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshStandardMaterial, TorusGeometry, SphereGeometry, OctahedronGeometry, TorusKnotGeometry, type BufferGeometry, type Mesh } from "three";
import { useViewportSize } from "../../hooks/useViewportSize";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useInteractionStore } from "../../hooks/useInteractionStore";
import type { QualityLevel } from "../../types/portfolio";

interface ChromeObjectConfig {
  type: "torus" | "sphere" | "octahedron" | "torusKnot";
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
  emissive: string;
  rotationSpeed: [number, number, number];
  floatSpeed: number;
  floatAmplitude: number;
  minQuality: QualityLevel;
}

const OBJECTS: ChromeObjectConfig[] = [
  // Large torus - top left
  {
    type: "torus",
    position: [-3.2, 2.0, -2.2],
    rotation: [0.6, 0.3, 0.2],
    scale: 1,
    color: "#E8ECF0",
    emissive: "#B0B8C0",
    rotationSpeed: [0.12, 0.08, 0],
    floatSpeed: 0.3,
    floatAmplitude: 0.06,
    minQuality: "low",
  },
  // Small torus - bottom right
  {
    type: "torus",
    position: [3.0, -2.0, -2.4],
    rotation: [0.3, 0.7, -0.3],
    scale: 0.75,
    color: "#D4DAE2",
    emissive: "#8A94A0",
    rotationSpeed: [0.1, 0, 0.06],
    floatSpeed: 0.25,
    floatAmplitude: 0.05,
    minQuality: "low",
  },
  // Chrome sphere - top right
  {
    type: "sphere",
    position: [2.8, 2.5, -2.8],
    rotation: [0, 0, 0],
    scale: 0.12,
    color: "#F8FAFC",
    emissive: "#E0E6ED",
    rotationSpeed: [0, 0.05, 0],
    floatSpeed: 0.4,
    floatAmplitude: 0.1,
    minQuality: "low",
  },
  // Small sphere - bottom left
  {
    type: "sphere",
    position: [-2.8, -2.2, -2.3],
    rotation: [0, 0, 0],
    scale: 0.08,
    color: "#F2F6FA",
    emissive: "#C8D0D8",
    rotationSpeed: [0, 0.03, 0],
    floatSpeed: 0.35,
    floatAmplitude: 0.08,
    minQuality: "medium",
  },
  // Octahedron - center right
  {
    type: "octahedron",
    position: [3.5, 0.3, -3.0],
    rotation: [0.4, 0.2, 0.1],
    scale: 0.14,
    color: "#E0E6F0",
    emissive: "#A0A8B8",
    rotationSpeed: [0.06, 0.1, 0.04],
    floatSpeed: 0.28,
    floatAmplitude: 0.07,
    minQuality: "medium",
  },
  // Torus knot - center left (only on high)
  {
    type: "torusKnot",
    position: [-3.5, -0.2, -3.2],
    rotation: [0.5, 0.3, 0],
    scale: 0.12,
    color: "#D8DEE8",
    emissive: "#8890A0",
    rotationSpeed: [0.04, 0.06, 0.02],
    floatSpeed: 0.22,
    floatAmplitude: 0.05,
    minQuality: "high",
  },
  // Small accent sphere - mid top
  {
    type: "sphere",
    position: [0.8, 3.2, -3.5],
    rotation: [0, 0, 0],
    scale: 0.06,
    color: "#F0F4F8",
    emissive: "#D0D8E0",
    rotationSpeed: [0, 0.02, 0],
    floatSpeed: 0.45,
    floatAmplitude: 0.12,
    minQuality: "high",
  },
];

const QUALITY_RANK: Record<QualityLevel, number> = {
  low: 0,
  medium: 1,
  high: 2,
};

export function ChromeObjects() {
  const reducedMotion = useReducedMotion();
  const breakpoint = useViewportSize();
  const material = useMemo(() => new MeshStandardMaterial({color: "#dce2e9", metalness: .98, roughness: .18, envMapIntensity: 1.5}), []);
  useEffect(() => () => material.dispose(), [material]);
  const geometries = useMemo<Record<ChromeObjectConfig["type"], BufferGeometry>>(() => ({
    torus: new TorusGeometry(.35, .04, 12, 48), sphere: new SphereGeometry(1, 24, 24),
    octahedron: new OctahedronGeometry(1, 0), torusKnot: new TorusKnotGeometry(1, .3, 64, 8, 2, 3),
  }), []);
  useEffect(() => () => Object.values(geometries).forEach(geometry => geometry.dispose()), [geometries]);
  const qualityLevel = useInteractionStore((s) => s.qualityLevel);

  const filteredObjects = useMemo(() => {
    return OBJECTS.filter(
      (obj) => QUALITY_RANK[qualityLevel] >= QUALITY_RANK[obj.minQuality],
    ).slice(0, breakpoint.width < 600 || qualityLevel === "low" ? 1 : qualityLevel === "medium" ? 3 : 5);
  }, [qualityLevel, breakpoint.width]);

  return (
    <group>
      {filteredObjects.map((config, i) => (
        <ChromeObject
          key={`chrome-${config.type}-${i}`}
          config={config}
          material={material}
          geometry={geometries[config.type]}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

function ChromeObject({
  config,
  reducedMotion,
  material,
  geometry,
}: {
  material: MeshStandardMaterial;
  geometry: BufferGeometry;
  config: ChromeObjectConfig;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<Mesh>(null);
  const basePos = useRef(config.position);

  useFrame((state, delta) => {
    if (reducedMotion || !meshRef.current) return;

    const t = state.clock.elapsedTime;
    const store = useInteractionStore.getState();
    if (store.expandedPanel || store.draggingPanel) return;
    delta = Math.min(delta, .05);
    meshRef.current.scale.setScalar(config.scale * Math.min(1, state.clock.elapsedTime / .9));

    // Rotation
    meshRef.current.rotation.x += delta * config.rotationSpeed[0];
    meshRef.current.rotation.y += delta * config.rotationSpeed[1];
    meshRef.current.rotation.z += delta * config.rotationSpeed[2];

    // Floating
    meshRef.current.position.y =
      basePos.current[1] +
      Math.sin(t * config.floatSpeed) * config.floatAmplitude;

    // Subtle mouse response (smooth interpolation)
    if (!store.expandedPanel) {
      const mouseInfluence = 0.05;
      const targetX =
        basePos.current[0] + store.mousePosition.x * mouseInfluence;
      const targetZ =
        basePos.current[2] + store.mousePosition.y * mouseInfluence * 0.5;

      meshRef.current.position.x +=
        (targetX - meshRef.current.position.x) * Math.min(delta * 1.5, 1);
      meshRef.current.position.z +=
        (targetZ - meshRef.current.position.z) * Math.min(delta * 1.5, 1);
    }
  });

  return (
    <mesh
      ref={meshRef}
      material={material}
      geometry={geometry}
      position={config.position}
      rotation={config.rotation}
      scale={config.scale}
    >
    </mesh>
  );
}


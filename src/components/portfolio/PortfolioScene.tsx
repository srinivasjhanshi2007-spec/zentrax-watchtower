import { Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

type Palette = {
  electric: string;
  violet: string;
  mint: string;
};

function readThemeColor(element: HTMLElement, token: string, context: CanvasRenderingContext2D) {
  const value = getComputedStyle(element).getPropertyValue(token).trim();
  context.fillStyle = "rgb(0 0 0)";
  context.fillStyle = value;
  return context.fillStyle;
}

function SceneGeometry({ palette, onReady }: { palette: Palette; onReady: () => void }) {
  const group = useRef<Group>(null);
  const reportedReady = useRef(false);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = state.pointer.y * 0.12;
      group.current.rotation.z = -state.pointer.x * 0.08;
    }
    if (!reportedReady.current) {
      reportedReady.current = true;
      onReady();
    }
  });

  return (
    <group ref={group}>
      <mesh rotation={[0.2, 0.3, 0.1]}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color={palette.electric}
          emissive={palette.electric}
          emissiveIntensity={0.14}
          roughness={0.42}
          metalness={0.18}
          wireframe
        />
      </mesh>
      <mesh rotation={[0.8, 0.25, 0.4]}>
        <torusGeometry args={[1.48, 0.012, 8, 120]} />
        <meshBasicMaterial color={palette.violet} transparent opacity={0.78} />
      </mesh>
      <mesh rotation={[-0.45, 0.7, 0.2]}>
        <torusGeometry args={[1.68, 0.007, 6, 120]} />
        <meshBasicMaterial color={palette.mint} transparent opacity={0.56} />
      </mesh>
      <mesh rotation={[0.1, 0.4, 0]}>
        <octahedronGeometry args={[0.43, 0]} />
        <meshStandardMaterial
          color={palette.mint}
          emissive={palette.mint}
          emissiveIntensity={0.2}
          roughness={0.35}
          metalness={0.32}
        />
      </mesh>
      <Sparkles count={54} size={1.4} scale={4.1} speed={0.12} opacity={0.58} color={palette.electric} />
    </group>
  );
}

export function PortfolioScene() {
  const [enabled, setEnabled] = useState(false);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".portfolio-shell");
    const surface = document.createElement("canvas");
    const context = surface.getContext("2d");
    if (root && context) {
      setPalette({
        electric: readThemeColor(root, "--portfolio-electric", context),
        violet: readThemeColor(root, "--portfolio-violet", context),
        mint: readThemeColor(root, "--portfolio-mint", context),
      });
    }

    const compact = window.matchMedia("(max-width: 700px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!compact && !reducedMotion);
  }, []);

  return (
    <div className="portfolio-scene" data-scene-ready={ready} aria-label="Abstract interactive 3D portfolio artwork">
      {enabled && palette ? (
        <Canvas
          dpr={[1, 1.35]}
          camera={{ position: [0, 0, 4.8], fov: 44 }}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <ambientLight intensity={0.85} />
          <pointLight color={palette.electric} intensity={2.2} position={[3, 2, 3]} />
          <pointLight color={palette.violet} intensity={1.6} position={[-3, -1, 2]} />
          <SceneGeometry palette={palette} onReady={() => setReady(true)} />
        </Canvas>
      ) : (
        <div className="portfolio-scene-fallback" aria-hidden="true">
          <div className="portfolio-scene-fallback-ring portfolio-scene-fallback-ring-a" />
          <div className="portfolio-scene-fallback-ring portfolio-scene-fallback-ring-b" />
          <div className="portfolio-scene-fallback-core">VJ</div>
        </div>
      )}
      <span className="portfolio-scene-caption">SOFTWARE · SYSTEMS · IDEAS</span>
    </div>
  );
}
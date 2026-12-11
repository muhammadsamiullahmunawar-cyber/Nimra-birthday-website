import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { Group } from "three";
import gsap from "gsap";

function Bubble({
  entering,
  paused,
  onEntered,
}: {
  entering: boolean;
  paused: boolean;
  onEntered: () => void;
}) {
  const ring = useRef<Group>(null);
  const { camera } = useThree();
  useEffect(() => {
    if (!entering) return;
    const tween = gsap.to(camera.position, {
      z: 0.15,
      duration: paused ? 0.05 : 1.8,
      ease: "power2.inOut",
      onComplete: onEntered,
    });
    return () => {
      tween.kill();
    };
  }, [entering, camera, paused, onEntered]);
  useFrame((state, delta) => {
    if (ring.current && !paused) {
      ring.current.rotation.y += Math.min(delta, 0.05) * 0.16;
      ring.current.rotation.z = -0.32 + Math.sin(state.clock.elapsedTime * 0.3) * 0.09;
    }
  });
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 4, 4]} intensity={35} color="#ffd5df" />
      <pointLight position={[-3, -1, 2]} intensity={20} color="#c53b67" />
      <Environment resolution={128}>
        <Lightformer intensity={5} position={[0, 4, 3]} scale={[6, 0.3, 1]} />
        <Lightformer intensity={3} position={[-4, 0, 2]} scale={[0.5, 5, 1]} color="#ffd0df" />
        <Lightformer intensity={2} position={[4, -2, 1]} scale={[5, 0.2, 1]} />
      </Environment>
      <mesh>
        <sphereGeometry args={[1.48, 64, 64]} />
        <meshPhysicalMaterial
          color="#d76a94"
          metalness={0.12}
          roughness={0.075}
          transmission={0.95}
          thickness={0.7}
          ior={1.3}
          transparent
          opacity={0.9}
          clearcoat={1}
          iridescence={0.6}
        />
      </mesh>
      <mesh scale={0.98}>
        <sphereGeometry args={[1.48, 40, 40]} />
        <meshPhysicalMaterial
          color="#8e315a"
          roughness={0.2}
          metalness={0.7}
          transparent
          opacity={0.1}
          side={2}
        />
      </mesh>
      <group ref={ring} rotation={[0.9, 0.1, -0.32]}>
        <mesh>
          <torusGeometry args={[1.95, 0.016, 12, 160]} />
          <meshStandardMaterial color="#ffe6ec" emissive="#ff92b8" emissiveIntensity={3} />
        </mesh>
        <mesh rotation={[0.015, 0, 0]}>
          <torusGeometry args={[2.02, 0.006, 8, 160]} />
          <meshBasicMaterial color="#d96689" transparent opacity={0.65} />
        </mesh>
      </group>
      {Array.from({ length: 45 }, (_, i) => (
        <mesh
          key={i}
          position={[Math.sin(i * 7.3) * 3.9, Math.cos(i * 3.7) * 2.5, Math.sin(i * 2.2) * 2 - 1]}
        >
          <sphereGeometry args={[i % 4 === 0 ? 0.018 : 0.009, 6, 6]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#ffd3ab" : "#d47090"} />
        </mesh>
      ))}
    </>
  );
}
export default function BubbleScene(props: {
  entering: boolean;
  paused: boolean;
  onEntered: () => void;
}) {
  return (
    <div
      className="bubble-stage"
      data-testid="bubble-scene"
      aria-label="A luminous pink glass sphere with an orbiting ring"
    >
      <Canvas
        camera={{ position: [0, 0, 6.3], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Bubble {...props} />
      </Canvas>
    </div>
  );
}

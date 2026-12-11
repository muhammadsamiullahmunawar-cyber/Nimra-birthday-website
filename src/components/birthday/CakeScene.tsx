import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef } from "react";
import { Group } from "three";
import gsap from "gsap";
const cream = "#fff0d7";
function Rose({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.1, 0.2, 14]} />
        <meshStandardMaterial color="#c8102e" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.08, 0.02, 0.03, 8]} />
        <meshStandardMaterial color="#2f7a2a" />
      </mesh>
    </group>
  );
}
function Drips({
  r,
  y,
  h,
  step,
  paused,
}: {
  r: number;
  y: number;
  h: number;
  step: number;
  paused: boolean;
}) {
  const group = useRef<Group>(null);
  useEffect(() => {
    if (!group.current) return;
    const kids = group.current.children;
    const tweens = kids.map((c, i) =>
      gsap.fromTo(
        c.scale,
        { y: step >= 1 ? 0.25 : 1 },
        {
          y: step >= 1 ? 1.6 + (i % 3) * 0.4 : 1,
          duration: paused ? 0 : 1.8,
          delay: paused ? 0 : 0.6 + i * 0.03,
          ease: "power1.in",
        },
      ),
    );
    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [step, paused]);
  return (
    <group ref={group}>
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.sin(a) * (r + 0.01), y + h / 2 - 0.08, Math.cos(a) * (r + 0.01)]}
          >
            <capsuleGeometry args={[0.035, 0.12, 4, 8]} />
            <meshStandardMaterial color="#3b1a0c" roughness={0.18} metalness={0.15} />
          </mesh>
        );
      })}
    </group>
  );
}
function FallingBerries({ step, paused }: { step: number; paused: boolean }) {
  const group = useRef<Group>(null);
  useEffect(() => {
    if (!group.current || step < 1) return;
    const tweens = group.current.children.map((c, i) =>
      gsap.fromTo(
        c.position,
        { y: 2.05 - (i % 3) * 0.6 },
        {
          y: 0.05,
          x: c.position.x * 1.6,
          duration: paused ? 0 : 1.1,
          delay: paused ? 0 : 0.9 + i * 0.12,
          ease: "bounce.out",
        },
      ),
    );
    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [step, paused]);
  if (step < 1) return null;
  return (
    <group ref={group}>
      {[-0.5, 0.45, -0.25, 0.3, 0.6, -0.65].map((x, i) => (
        <Rose key={i} position={[x, 2, 1.35]} scale={1.1} />
      ))}
    </group>
  );
}
function Cake({ step, paused }: { step: number; paused: boolean }) {
  const left = useRef<Group>(null),
    right = useRef<Group>(null),
    knife = useRef<Group>(null);
  useEffect(() => {
    if (step >= 1 && knife.current) {
      const tween = gsap.fromTo(
        knife.current.position,
        { y: 3.8 },
        { y: 0.3, duration: paused ? 0 : 1.3, ease: "power2.inOut" },
      );
      return () => {
        tween.kill();
      };
    }
    return undefined;
  }, [step, paused]);
  useEffect(() => {
    if (!left.current || !right.current || step < 1) return;
    const distance = step === 2 ? 2.15 : 1.25;
    const timeline = gsap.timeline();
    timeline.to(
      left.current.position,
      {
        x: -distance,
        z: 1.1,
        duration: paused ? 0 : 1.2,
        delay: step === 1 ? 0.8 : 0,
        ease: "power2.inOut",
      },
      0,
    );
    timeline.to(
      right.current.position,
      {
        x: distance,
        z: 1.1,
        duration: paused ? 0 : 1.2,
        delay: step === 1 ? 0.8 : 0,
        ease: "power2.inOut",
      },
      0,
    );
    return () => {
      timeline.kill();
    };
  }, [step, paused]);
  return (
    <group position={[0, -1.1, 0]}>
      <mesh position={[0, -0.09, 0]}>
        <cylinderGeometry args={[1.65, 1.65, 0.13, 64]} />
        <meshStandardMaterial color="#e0b88b" metalness={0.7} roughness={0.3} />
      </mesh>
      {[
        { r: 1.25, y: 0.43, h: 0.86 },
        { r: 0.96, y: 1.18, h: 0.64 },
        { r: 0.68, y: 1.77, h: 0.55 },
      ].map(({ r, y, h }, layer) => (
        <group key={layer}>
          <mesh position={[0, y, 0]}>
            <cylinderGeometry
              args={[
                r,
                r,
                h,
                64,
                1,
                false,
                step ? 0.65 : 0,
                step ? Math.PI * 2 - 1.3 : Math.PI * 2,
              ]}
            />
            <meshStandardMaterial color={layer === 1 ? "#f7e6c4" : "#4a2312"} roughness={0.55} />
          </mesh>
          {Array.from({ length: 38 }, (_, i) => {
            const a = (i / 38) * Math.PI * 2;
            if (step && (a < 0.65 || a > Math.PI * 2 - 0.65)) return null;
            return (
              <mesh key={i} position={[Math.sin(a) * r, y + h / 2 - 0.035, Math.cos(a) * r]}>
                <sphereGeometry args={[0.047, 8, 8]} />
                <meshStandardMaterial color={layer === 1 ? "#5a2c14" : "#fff3d6"} roughness={0.6} />
              </mesh>
            );
          })}
          <Drips r={r} y={y} h={h} step={step} paused={paused} />
          {Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2 + 0.9;
            return (
              <Rose
                key={i}
                position={[Math.sin(a) * r * 0.85, y + h / 2 + 0.035, Math.cos(a) * r * 0.85]}
                scale={layer === 0 ? 1.3 : 1}
              />
            );
          })}
        </group>
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} position={[(i - 2) * 0.22, 2.05, 0]}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.023, 0.023, 0.43, 10]} />
            <meshStandardMaterial color="#b78152" metalness={0.6} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.47, 0]} scale={[0.7, 1.5, 0.7]}>
            <sphereGeometry args={[0.04, 10, 10]} />
            <meshBasicMaterial color="#ffcb68" />
          </mesh>
        </group>
      ))}
      <FallingBerries step={step} paused={paused} />
      {step > 0 && (
        <>
          {[left, right].map((ref, i) => (
            <group ref={ref} key={i} position={[0, 0, 0]} rotation={[0, i === 0 ? -0.3 : 0.3, 0]}>
              <mesh position={[0, 0.43, 0]}>
                <cylinderGeometry
                  args={[1.25, 1.25, 0.86, 20, 1, false, i === 0 ? -0.65 : 0, 0.65]}
                />
                <meshStandardMaterial color="#4a2312" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.43, 0.6]}>
                <boxGeometry args={[0.03, 0.8, 1.15]} />
                <meshStandardMaterial color="#f3dfb6" roughness={0.9} />
              </mesh>
              <Rose position={[i === 0 ? -0.2 : 0.2, 0.9, 0.7]} />
              <mesh position={[0, -0.01, 0.6]}>
                <cylinderGeometry args={[0.75, 0.75, 0.04, 40]} />
                <meshStandardMaterial color={cream} metalness={0.1} roughness={0.4} />
              </mesh>
            </group>
          ))}
          {step === 1 && (
            <group ref={knife} position={[0, 3.8, 0.7]} rotation={[0.15, 0, -0.15]}>
              <mesh>
                <boxGeometry args={[0.04, 0.26, 1.55]} />
                <meshStandardMaterial color="#d5c6c0" metalness={1} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, 1.05]}>
                <boxGeometry args={[0.1, 0.18, 0.65]} />
                <meshStandardMaterial color="#751d32" />
              </mesh>
            </group>
          )}
        </>
      )}
    </group>
  );
}
export default function CakeScene({ step, paused }: { step: number; paused: boolean }) {
  return (
    <div
      className="cake-stage"
      data-testid="cake-scene"
      aria-label={
        step === 0
          ? "A three-tier chocolate vanilla cake with strawberries"
          : "Two separate cake slices, one for Nimra and one for Hashir"
      }
    >
      <Canvas camera={{ position: [0, 2.4, 7.6], fov: 38 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[3, 6, 4]} intensity={3} />
        <Environment resolution={64}>
          <Lightformer intensity={2} position={[0, 5, 0]} scale={10} />
        </Environment>
        <Cake step={step} paused={paused} />
      </Canvas>
      {step > 0 && (
        <div className="slice-labels">
          <span>Nimra’s slice</span>
          <span>Hashir’s slice</span>
        </div>
      )}
    </div>
  );
}

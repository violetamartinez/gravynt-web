import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function Particles({ count = 1800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // distribute in a hollow shell with light noise
      const r = 2.2 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.08;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.018}
        sizeAttenuation
        color="#7dd3fc"
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Core({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const ico = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (ico.current) {
      ico.current.rotation.x += dt * 0.15;
      ico.current.rotation.y += dt * 0.2;
      const tx = pointer.current.x * 0.4;
      const ty = pointer.current.y * 0.3;
      ico.current.position.x += (tx - ico.current.position.x) * 0.05;
      ico.current.position.y += (-ty - ico.current.position.y) * 0.05;
      const s = 1 + Math.sin(t * 1.5) * 0.04;
      ico.current.scale.set(s, s, s);
    }
    if (ring.current) ring.current.rotation.z = t * 0.3;
    if (ring2.current) ring2.current.rotation.z = -t * 0.2;
  });

  return (
    <group>
      <mesh ref={ico}>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color="#a5f3fc" wireframe transparent opacity={0.7} />
      </mesh>
      <mesh ref={ico} scale={1.02}>
        <icosahedronGeometry args={[0.85, 0]} />
        <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={0.25} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.6, 0.005, 8, 128]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.8, Math.PI / 6, 0]}>
        <torusGeometry args={[1.95, 0.003, 8, 128]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export function GRV01() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <Core pointer={pointer} />
        <Particles />
      </Suspense>
    </Canvas>
  );
}

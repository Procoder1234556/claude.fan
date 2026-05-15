import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, OrbitControls, Float } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";

function Particles({ count = 5000 }) {
  const points = useRef<THREE.Points>(null!);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    points.current.rotation.y = time * 0.05;
    points.current.rotation.x = time * 0.02;
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#B8FF3B"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[10, 5, -10]}>
          <octahedronGeometry args={[2, 0]} />
          <meshStandardMaterial color="#5B7CFF" wireframe />
        </mesh>
      </Float>
      <Float speed={3} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[-15, -10, -5]}>
          <torusGeometry args={[3, 0.5, 16, 100]} />
          <meshStandardMaterial color="#8D7CFF" wireframe />
        </mesh>
      </Float>
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="fixed inset-0 -z-10 bg-primary-black overflow-hidden">
      <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
        <fog attach="fog" args={["#050505", 10, 50]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#B8FF3B" />
        <pointLight position={[-10, -10, -10]} intensity={2} color="#5B7CFF" />
        <Particles />
        <FloatingShapes />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-primary-black/20 via-transparent to-primary-black/80 pointer-events-none" />
    </div>
  );
}

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  RoundedBox,
  Float,
} from "@react-three/drei";
import type { Mesh } from "three";

function ShowcaseModel({ color, autoRotate }: { color: string; autoRotate: boolean }) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (autoRotate && ref.current) {
      ref.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <RoundedBox
        ref={ref}
        args={[1.6, 1.6, 1.6]}
        radius={0.18}
        smoothness={6}
        castShadow
      >
        <meshStandardMaterial color={color} metalness={0.35} roughness={0.25} />
      </RoundedBox>
    </Float>
  );
}

export default function ProductScene({
  color,
  autoRotate,
}: {
  color: string;
  autoRotate: boolean;
}) {
  return (
    <Canvas shadows camera={{ position: [3, 2, 4], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={["#0b0b14"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={1.2} castShadow />
      <Suspense fallback={null}>
        <ShowcaseModel color={color} autoRotate={autoRotate} />
        <ContactShadows position={[0, -1.2, 0]} opacity={0.5} scale={8} blur={2.5} far={3} />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={2.5}
        maxDistance={8}
        autoRotate={false}
      />
    </Canvas>
  );
}

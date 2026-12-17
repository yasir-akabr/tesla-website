
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Billboard,
  ContactShadows,
  Environment,
  Float,
  RoundedBox,
  Sparkles,
  Text,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

/* =========================================
   FLOATING INFORMATION PANELS
========================================= */

function InfoPanel({
  title,
  subtitle,
  color,
  position,
}: {
  title: string;
  subtitle: string;
  color: string;
  position: [number, number, number];
}) {
  return (
    <Float
      speed={1.9}
      rotationIntensity={0.025}
      floatIntensity={0.24}
    >
      <group position={position}>
        {/* Keeps panel text facing the camera */}
        <Billboard>
          {/* Main glass card */}
          <RoundedBox
            args={[1.65, 0.88, 0.075]}
            radius={0.13}
            smoothness={8}
            castShadow
          >
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.19}
              metalness={0.08}
              transmission={0.08}
              thickness={0.5}
              clearcoat={1}
              clearcoatRoughness={0.12}
              transparent
              opacity={0.97}
            />
          </RoundedBox>

          {/* Coloured indicator */}
          <mesh position={[-0.59, 0.15, 0.06]}>
            <circleGeometry args={[0.17, 48]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.35}
            />
          </mesh>

          {/* Indicator symbol */}
          <Text
            position={[-0.59, 0.15, 0.085]}
            fontSize={0.15}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            fontWeight="bold"
          >
            +
          </Text>

          {/* Title */}
          <Text
            position={[0.13, 0.18, 0.06]}
            fontSize={0.108}
            maxWidth={1.15}
            color="#16365e"
            anchorX="center"
            anchorY="middle"
            textAlign="center"
            fontWeight="bold"
          >
            {title}
          </Text>

          {/* Subtitle */}
          <Text
            position={[0.13, -0.10, 0.06]}
            fontSize={0.073}
            maxWidth={1.2}
            color="#64748b"
            anchorX="center"
            anchorY="middle"
            textAlign="center"
          >
            {subtitle}
          </Text>

          {/* Bottom accent line */}
          <mesh position={[0, -0.375, 0.055]}>
            <boxGeometry args={[1.08, 0.012, 0.01]} />
            <meshBasicMaterial color={color} />
          </mesh>
        </Billboard>
      </group>
    </Float>
  );
}

/* =========================================
   3D BOOK MODEL
========================================= */

function Book({
  position,
  rotation = 0,
  color,
  width = 1.8,
}: {
  position: [number, number, number];
  rotation?: number;
  color: string;
  width?: number;
}) {
  return (
    <group position={position} rotation={[0, 0, rotation]}>
      {/* Cover */}
      <RoundedBox
        args={[width, 0.16, 1.05]}
        radius={0.04}
        smoothness={7}
        castShadow
      >
        <meshPhysicalMaterial
          color={color}
          roughness={0.28}
          metalness={0.1}
          clearcoat={0.85}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* Pages */}
      <RoundedBox
        args={[width - 0.12, 0.115, 0.96]}
        radius={0.025}
        smoothness={6}
        position={[0, 0.105, 0]}
      >
        <meshStandardMaterial
          color="#fffaf0"
          roughness={0.78}
        />
      </RoundedBox>

      {/* Gold book spine */}
      <mesh position={[-width / 2 + 0.09, 0.01, 0]}>
        <boxGeometry args={[0.035, 0.17, 0.88]} />
        <meshStandardMaterial
          color="#d7ad54"
          metalness={0.85}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}

/* =========================================
   OPEN BOOK
========================================= */

function OpenBook() {
  return (
    <group position={[0, -0.12, 0.12]}>
      <RoundedBox
        args={[0.88, 0.055, 0.72]}
        radius={0.025}
        smoothness={5}
        position={[-0.43, 0, 0]}
        rotation={[0, 0, -0.13]}
      >
        <meshStandardMaterial color="#fffdf7" roughness={0.65} />
      </RoundedBox>

      <RoundedBox
        args={[0.88, 0.055, 0.72]}
        radius={0.025}
        smoothness={5}
        position={[0.43, 0, 0]}
        rotation={[0, 0, 0.13]}
      >
        <meshStandardMaterial color="#fffdf7" roughness={0.65} />
      </RoundedBox>

      {/* Book centre */}
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[0.025, 0.07, 0.72]} />
        <meshStandardMaterial color="#d5ad66" />
      </mesh>

      {/* Printed page details */}
      {[-0.68, -0.5, -0.32, 0.32, 0.5, 0.68].map(
        (x, index) => (
          <mesh key={index} position={[x, 0.032, -0.1]}>
            <boxGeometry args={[0.22, 0.003, 0.008]} />
            <meshBasicMaterial color="#cbd5e1" />
          </mesh>
        )
      )}
    </group>
  );
}

/* =========================================
   CENTRAL LEARNING OBJECT
========================================= */

function LearningCore() {
  const coreRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.13;

      coreRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.025;
    }
  });

  return (
    <group ref={coreRef}>
      {/* Floating book stack */}
      <Float
        speed={1.4}
        rotationIntensity={0.035}
        floatIntensity={0.14}
      >
        <Book
          position={[0, -0.76, 0]}
          color="#173f78"
          rotation={-0.025}
          width={2.05}
        />

        <Book
          position={[0, -0.56, 0]}
          color="#edf2f8"
          rotation={0.025}
          width={1.9}
        />

        <Book
          position={[0, -0.36, 0]}
          color="#b8d2ed"
          rotation={-0.015}
          width={1.75}
        />

        <OpenBook />
      </Float>

      {/* Glass knowledge sphere */}
      <Float
        speed={2}
        rotationIntensity={0.18}
        floatIntensity={0.2}
      >
        <mesh position={[0, 0.88, 0.12]} castShadow>
          <sphereGeometry args={[0.43, 64, 64]} />
          <meshPhysicalMaterial
            color="#a7d8ff"
            roughness={0.055}
            metalness={0.12}
            transmission={0.88}
            thickness={1.6}
            ior={1.35}
            clearcoat={1}
            clearcoatRoughness={0.05}
            emissive="#347bd5"
            emissiveIntensity={0.12}
          />
        </mesh>

        {/* Inner glow */}
        <mesh position={[0, 0.88, 0.12]}>
          <sphereGeometry args={[0.19, 48, 48]} />
          <meshBasicMaterial
            color="#e8f7ff"
            transparent
            opacity={0.65}
          />
        </mesh>
      </Float>

      {/* Gold orbit */}
      <mesh
        position={[0, 0.72, 0]}
        rotation={[Math.PI / 2.7, 0.2, 0]}
      >
        <torusGeometry args={[0.72, 0.014, 16, 140]} />
        <meshStandardMaterial
          color="#d8ad56"
          metalness={0.9}
          roughness={0.2}
          emissive="#b88936"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Extra orbit ring */}
      <mesh
        position={[0, 0.78, 0]}
        rotation={[0.3, 0.6, 0.85]}
      >
        <torusGeometry args={[0.94, 0.006, 12, 120]} />
        <meshBasicMaterial
          color="#8fc5ff"
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}

/* =========================================
   ORBITING EDUCATION PANELS
========================================= */

function EducationOrbit() {
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y =
        state.clock.elapsedTime * 0.085;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Outer orbital ring */}
      <mesh rotation={[0.95, 0.15, 0.2]}>
        <torusGeometry args={[2.25, 0.008, 12, 180]} />
        <meshBasicMaterial
          color="#a8c9e9"
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* LEFT SIDE */}
      <InfoPanel
        title="JEE PREPARATION"
        subtitle="Engineering pathway"
        color="#367fe0"
        position={[-2.25, 0.95, 0.25]}
      />

      <InfoPanel
        title="SCHOLARSHIPS"
        subtitle="Merit opportunities"
        color="#dba746"
        position={[-2.35, -0.85, -0.15]}
      />

      <InfoPanel
        title="ADMISSIONS"
        subtitle="Begin your journey"
        color="#df7c9c"
        position={[-0.95, 1.95, -0.45]}
      />

      {/* RIGHT SIDE */}
      <InfoPanel
        title="NEET PREPARATION"
        subtitle="Medical pathway"
        color="#36ae91"
        position={[2.25, 1.05, -0.2]}
      />

      <InfoPanel
        title="EXAMINATION"
        subtitle="Test your potential"
        color="#9667db"
        position={[2.35, -0.75, 0.2]}
      />

      <InfoPanel
        title="RESULTS"
        subtitle="Celebrate success"
        color="#39a6b5"
        position={[0.95, -1.9, -0.4]}
      />
    </group>
  );
}

/* =========================================
   COMPLETE LEARNING ENVIRONMENT
========================================= */

function LearningUniverse() {
  const worldRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (worldRef.current) {
      worldRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.22) * 0.035;
    }
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.85} />

      <hemisphereLight
        args={["#ffffff", "#d9e8f7", 1.1]}
      />

      <directionalLight
        position={[4, 7, 5]}
        intensity={2.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <pointLight
        position={[-3, 2, 3]}
        intensity={1.8}
        color="#75b9ff"
      />

      <pointLight
        position={[3, 1, -2]}
        intensity={1.5}
        color="#f1d5a0"
      />

      <group ref={worldRef}>
        <LearningCore />
        <EducationOrbit />
      </group>

      {/* Ambient particles */}
      <Sparkles
        count={50}
        scale={[5.5, 4.5, 3.5]}
        size={2}
        speed={0.65}
        color="#d9b86a"
      />

      {/* Ground shadows */}
      <ContactShadows
        position={[0, -1.8, 0]}
        opacity={0.28}
        scale={6}
        blur={2.6}
        far={4}
      />

      <Environment preset="studio" />
    </>
  );
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function FloatingScholarshipScene() {
  return (
    <div className="h-full min-h-[430px] w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{
          position: [0, 0.3, 8.2],
          fov: 38,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <LearningUniverse />
        </Suspense>
      </Canvas>
    </div>
  );
}

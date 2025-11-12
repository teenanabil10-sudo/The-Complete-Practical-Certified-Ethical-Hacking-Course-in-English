import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../data/projects';

interface ProjectPanelProps {
  project: Project;
  position: [number, number, number];
  onClick?: (project: Project) => void;
}

export function ProjectPanel({ project, position, onClick }: ProjectPanelProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });

  return (
    <group position={position}>
      <RoundedBox
        ref={meshRef}
        args={[3, 2, 0.1]}
        radius={0.1}
        smoothness={4}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => onClick?.(project)}
      >
        <meshPhysicalMaterial
          color={project.color}
          transparent
          opacity={hovered ? 0.9 : 0.7}
          roughness={0.1}
          metalness={0.1}
          transmission={0.5}
          thickness={0.5}
          envMapIntensity={1}
        />
      </RoundedBox>

      {/* Title */}
      <Text
        position={[0, 0.5, 0.1]}
        fontSize={0.25}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
      >
        {project.title}
      </Text>

      {/* Description */}
      <Text
        position={[0, -0.2, 0.1]}
        fontSize={0.15}
        color="#e2e8f0"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.5}
        lineHeight={1.2}
      >
        {project.description}
      </Text>

      {/* Glow effect when hovered */}
      {hovered && (
        <pointLight
          position={[0, 0, 1]}
          intensity={2}
          distance={5}
          color={project.color}
        />
      )}
    </group>
  );
}

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Hexagons = () => {
  const baseMeshRef = useRef<THREE.InstancedMesh>(null);
  const topMeshRef = useRef<THREE.InstancedMesh>(null);
  
  const pinkLightRef = useRef<THREE.PointLight>(null);
  const blueLightRef = useRef<THREE.PointLight>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const gridColumns = 16; 
  const gridRows = 12; 
  const count = gridColumns * gridRows;
  
  const baseRadius = 3.4; 
  const topRadius = 2.6;  
  const gap = 1.05;       

  const hexWidth = Math.sqrt(3) * baseRadius * gap;
  const hexHeight = 2 * baseRadius * (3 / 4) * gap;

  const randomData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        phase: Math.random() * Math.PI * 2, 
        speed: 0.25 + Math.random() * 0.35,    
        amplitude: 1.0 + Math.random() * 1.5 
      });
    }
    return data;
  }, [count]);

  const positions = useMemo(() => {
    const pos = [];
    for (let row = 0; row < gridRows; row++) {
      for (let col = 0; col < gridColumns; col++) {
        const isOddRow = row % 2 === 1;
        const xOffset = isOddRow ? hexWidth / 2 : 0;
        const x = (col * hexWidth) + xOffset - ((gridColumns * hexWidth) / 2);
        const y = (row * hexHeight) - ((gridRows * hexHeight) / 2);
        pos.push({ x, y });
      }
    }
    return pos;
  }, [gridColumns, gridRows, hexWidth, hexHeight]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (baseMeshRef.current && topMeshRef.current) {
      positions.forEach((pos, i) => {
        const { phase, speed, amplitude } = randomData[i];
        const z = Math.sin(time * speed + phase) * amplitude;

        dummy.position.set(pos.x, pos.y, z);
        dummy.rotation.x = Math.PI / 2; 
        dummy.updateMatrix();
        
        baseMeshRef.current!.setMatrixAt(i, dummy.matrix);
        topMeshRef.current!.setMatrixAt(i, dummy.matrix);
      });

      baseMeshRef.current.instanceMatrix.needsUpdate = true;
      topMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pinkLightRef.current) {
      pinkLightRef.current.position.x = Math.sin(time * 0.8) * 25;
      pinkLightRef.current.position.y = Math.cos(time * 0.5) * 18;
    }
    if (blueLightRef.current) {
      blueLightRef.current.position.x = Math.cos(time * 0.7) * 30;
      blueLightRef.current.position.y = Math.sin(time * 0.4) * 15;
    }
  });

  return (
    <group>
      <instancedMesh ref={baseMeshRef} args={[undefined, undefined, count]}>
        <cylinderGeometry args={[baseRadius, baseRadius, 10, 6]} />
        <meshStandardMaterial color="#1e2b45" roughness={0.8} metalness={0.2} />
      </instancedMesh>

      <instancedMesh ref={topMeshRef} args={[undefined, undefined, count]}>
        <cylinderGeometry args={[topRadius, topRadius, 10.2, 6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.8} />
      </instancedMesh>

      <pointLight ref={pinkLightRef} color="#FF00FF" intensity={1000} distance={80} position={[0, 0, -1]} />
      <pointLight ref={blueLightRef} color="#00FFFF" intensity={1000} distance={80} position={[0, 0, -1]} />
    </group>
  );
};

export default function HexagonGrid() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, backgroundColor: '#020205', overflow: 'hidden' }}>
      <Canvas 
        dpr={[1, 1.5]} 
        gl={{ 
          antialias: false, 
          alpha: false, 
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }} 
        camera={{ position: [0, -5, 40], fov: 45 }}
      >
        <color attach="background" args={['#020205']} />
        
        <ambientLight intensity={3.5} />
        <directionalLight position={[0, 20, 10]} intensity={1.5} color="#a1b4d4" />

        <directionalLight position={[20, -20, -5]} color="#FF00FF" intensity={6} />
        <directionalLight position={[-20, 20, -5]} color="#00FFFF" intensity={6} />

        <group rotation={[-0.25, 0, 0]}>
          <Hexagons />
        </group>
        
      </Canvas>
    </div>
  );
}
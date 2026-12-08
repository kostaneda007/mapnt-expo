import { useMemo } from 'react';
import * as THREE from 'three';
import { RigidBody } from '@react-three/rapier';
import { concrete } from '../../engine/materials/pbr';

export const Pavilion = () => {
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e0e0e0', roughness: 0.7 }), []);
  const metalMat = useMemo(() => new THREE.MeshStandardMaterial({ 
    color: '#555', roughness: 0.3, metalness: 0.8 
  }), []);
  const ceilingMat = useMemo(() => new THREE.MeshStandardMaterial({ 
    color: '#1a1a1a', roughness: 0.9 
  }), []);

  return (
    <group>
      {/* Пол — полированный бетон с отражениями */}
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} material={concrete}>
          <planeGeometry args={[40, 30]} />
        </mesh>
      </RigidBody>

      {/* Стены */}
      <RigidBody type="fixed" colliders="cuboid" position={[0, 4, -15]}>
        <mesh material={wallMat}><boxGeometry args={[40, 8, 0.5]} /></mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[0, 4, 15]}>
        <mesh material={wallMat}><boxGeometry args={[40, 8, 0.5]} /></mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[-20, 4, 0]}>
        <mesh material={wallMat}><boxGeometry args={[0.5, 8, 30]} /></mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[20, 4, 0]}>
        <mesh material={wallMat}><boxGeometry args={[0.5, 8, 30]} /></mesh>
      </RigidBody>

      {/* Потолок */}
      <mesh position={[0, 8, 0]} material={ceilingMat}>
        <boxGeometry args={[40, 0.5, 30]} />
      </mesh>

      {/* Металлические колонны */}
      {[-15, -5, 5, 15].map(x => 
        [-10, 0, 10].map(z => (
          <mesh key={`${x}-${z}`} position={[x, 4, z]} material={metalMat} castShadow>
            <boxGeometry args={[0.4, 8, 0.4]} />
          </mesh>
        ))
      )}
    </group>
  );
};

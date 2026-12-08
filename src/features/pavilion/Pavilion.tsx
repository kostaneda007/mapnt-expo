import { useMemo } from 'react';
import * as THREE from 'three';
import { RigidBody } from '@react-three/rapier';
export const Pavilion = () => {
  const floorMat = useMemo(() => new THREE.MeshStandardMaterial({ color:'#2a2a2a', roughness:0.2, metalness:0.1 }), []);
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({ color:'#e0e0e0', roughness:0.8 }), []);
  const metalMat = useMemo(() => new THREE.MeshStandardMaterial({ color:'#555', roughness:0.3, metalness:0.8 }), []);
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow rotation={[-Math.PI/2,0,0]} material={floorMat}><planeGeometry args={[40,30]}/></mesh>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[0,4,-15]}><mesh material={wallMat}><boxGeometry args={[40,8,0.5]}/></mesh></RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[0,4,15]}><mesh material={wallMat}><boxGeometry args={[40,8,0.5]}/></mesh></RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[-20,4,0]}><mesh material={wallMat}><boxGeometry args={[0.5,8,30]}/></mesh></RigidBody>
      <RigidBody type="fixed" colliders="cuboid" position={[20,4,0]}><mesh material={wallMat}><boxGeometry args={[0.5,8,30]}/></mesh></RigidBody>
      <mesh position={[0,8,0]}><boxGeometry args={[40,0.5,30]}/><meshStandardMaterial color="#1a1a1a"/></mesh>
      {[-15,-5,5,15].map(x => [-10,0,10].map(z => (
        <mesh key={`${x}-${z}`} position={[x,4,z]} material={metalMat} castShadow><boxGeometry args={[0.4,8,0.4]}/></mesh>
      )))}
    </group>
  );
};

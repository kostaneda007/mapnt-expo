import { useMemo } from 'react';
import * as THREE from 'three';
import { RigidBody } from '@react-three/rapier';
import { Html } from '@react-three/drei';
import { useExpoStore } from '../../stores/useExpoStore';
import { ExhibitionStand } from '../../types';
export const Stand = ({ data }: { data: ExhibitionStand }) => {
  const selectStand = useExpoStore(s => s.selectStand);
  const playerPos = useExpoStore(s => s.playerPosition);
  const dist = Math.hypot(playerPos[0]-data.position[0], playerPos[2]-data.position[2]);
  const showHint = dist < 4 && dist > 1.5;
  const baseMat = useMemo(() => new THREE.MeshStandardMaterial({ color:data.color, roughness:0.4 }), [data.color]);
  return (
    <group position={data.position}>
      <RigidBody type="fixed" colliders="cuboid" position={[0,data.size.height/2,0]}>
        <mesh visible={false}><boxGeometry args={[data.size.width,data.size.height,data.size.depth]}/></mesh>
      </RigidBody>
      <mesh position={[0,0.1,0]} material={baseMat} receiveShadow castShadow><boxGeometry args={[data.size.width,0.2,data.size.depth]}/></mesh>
      <mesh position={[0,data.size.height/2,-data.size.depth/2+0.1]} material={baseMat} castShadow><boxGeometry args={[data.size.width,data.size.height,0.2]}/></mesh>
      <mesh position={[0,1,data.size.depth/4]} castShadow><boxGeometry args={[data.size.width*0.6,0.1,0.8]}/><meshStandardMaterial color="#ffffff"/></mesh>
      <Html position={[0,data.size.height-0.5,-data.size.depth/2+0.2]} center transform occlude>
        <div className="bg-expo-panel border border-expo-border px-4 py-2 text-expo-ivory text-sm font-bold whitespace-nowrap">{data.company}</div>
      </Html>
      {showHint && (
        <Html position={[0,2.5,0]} center>
          <div className="bg-black/80 text-expo-ivory px-3 py-1 rounded text-xs border border-expo-silver/30">E — Подробнее</div>
        </Html>
      )}
      <mesh position={[0,1.5,0]} onClick={(e) => { e.stopPropagation(); selectStand(data); }}
            onPointerOver={() => { document.body.style.cursor='pointer'; }} onPointerOut={() => { document.body.style.cursor='default'; }}>
        <boxGeometry args={[data.size.width,3,data.size.depth]}/><meshBasicMaterial transparent opacity={0}/>
      </mesh>
    </group>
  );
};

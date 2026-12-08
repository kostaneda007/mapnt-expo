import { RigidBody } from '@react-three/rapier';
import { Html } from '@react-three/drei';
import { useExpoStore } from '../../stores/useExpoStore';
import { ExhibitionStand } from '../../types';

export const Stand = ({ data }: { data: ExhibitionStand }) => {
  const selectStand = useExpoStore(s => s.selectStand);
  const playerPos = useExpoStore(s => s.playerPosition);
  const dist = Math.hypot(playerPos[0] - data.position[0], playerPos[2] - data.position[2]);
  const showHint = dist < 4 && dist > 1.5;

  return (
    <group position={data.position}>
      <RigidBody type="fixed" colliders="cuboid" position={[0, data.size.height / 2, 0]}>
        <mesh visible={false}><boxGeometry args={[data.size.width, data.size.height, data.size.depth]} /></mesh>
      </RigidBody>

      <Html position={[0, data.size.height + 0.4, 0]} center transform occlude>
        <div className="bg-expo-panel border border-expo-border px-4 py-2 text-expo-ivory text-sm font-bold whitespace-nowrap">
          {data.number} · {data.company}
        </div>
      </Html>

      {showHint && (
        <Html position={[0, 2.6, data.size.depth / 2 + 0.4]} center>
          <div className="bg-black/80 text-expo-ivory px-3 py-1 rounded text-xs border border-expo-silver/30">E — Подробнее</div>
        </Html>
      )}

      <mesh position={[0, 1.5, 0]}
        onClick={(e) => { e.stopPropagation(); selectStand(data); }}
        onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { document.body.style.cursor = 'default'; }}>
        <boxGeometry args={[data.size.width, 3.2, data.size.depth]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </group>
  );
};

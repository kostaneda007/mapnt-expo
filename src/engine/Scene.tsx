import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { PointerLockControls } from '@react-three/drei';
import { Suspense } from 'react';
import { Pavilion } from '../features/pavilion/Pavilion';
import { Stand } from '../features/stands/Stand';
import { BoothLayer } from '../features/stands/BoothLayer';
import { ThemedExhibits } from '../features/exhibits/ThemedExhibits';
import { PlayerController } from './controls/PlayerController';
import { standsData } from '../data/stands';
import { useExpoStore } from '../stores/useExpoStore';

export const Scene = () => {
  const cameraMode = useExpoStore(s => s.cameraMode);
  const selectedStand = useExpoStore(s => s.selectedStand);
  return (
    <Canvas shadows camera={{ fov: 75, near: 0.1, far: 1000, position: [0, 1.7, 20] }}
      gl={{ antialias: true, alpha: false }} dpr={[1, 1.5]}>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 25, 70]} />
      <ambientLight intensity={0.45} />
      <hemisphereLight args={['#cfd8e3', '#2a2418', 0.5]} />
      <directionalLight position={[10, 20, 10]} intensity={1.4} castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-far={60} shadow-camera-left={-25} shadow-camera-right={25} shadow-camera-top={25} shadow-camera-bottom={-25} />
      <Suspense fallback={null}>
        <Physics gravity={[0, -9.81, 0]}>
          <Pavilion />
          {standsData.map(stand => <Stand key={stand.id} data={stand} />)}
          <PlayerController />
        </Physics>
        <BoothLayer />
        <ThemedExhibits />
      </Suspense>
      {cameraMode === 'fps' && !selectedStand && <PointerLockControls />}
    </Canvas>
  );
};

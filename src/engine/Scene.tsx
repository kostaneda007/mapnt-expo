import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { PointerLockControls, ContactShadows } from '@react-three/drei';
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
    <Canvas shadows camera={{ fov: 60, near: 0.1, far: 1000, position: [0, 1.7, 20] }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} dpr={[1, 1.5]}>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 30, 80]} />
      
      {/* Основное освещение */}
      <ambientLight intensity={0.3} />
      <hemisphereLight args={['#cfd8e3', '#2a2418', 0.4]} />
      
      {/* Направленный свет с мягкими тенями */}
      <directionalLight 
        position={[15, 25, 10]} 
        intensity={1.2} 
        castShadow 
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      
      {/* Контактные тени под стендами */}
      <ContactShadows 
        position={[0, 0.01, 0]} 
        opacity={0.6} 
        scale={50} 
        blur={2.5} 
        far={10} 
      />
      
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

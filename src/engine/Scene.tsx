import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { PointerLockControls } from '@react-three/drei';
import { Suspense } from 'react';
import { Pavilion } from '../features/pavilion/Pavilion';
import { Stand } from '../features/stands/Stand';
import { PlayerController } from './controls/PlayerController';
import { standsData } from '../data/stands';
import { useExpoStore } from '../stores/useExpoStore';
export const Scene = () => {
  const cameraMode = useExpoStore(s => s.cameraMode);
  const selectedStand = useExpoStore(s => s.selectedStand);
  return (
    <Canvas shadows camera={{ fov:75, near:0.1, far:1000, position:[0,1.7,20] }} gl={{ antialias:true, alpha:false }} dpr={[1,1.5]}>
      <color attach="background" args={['#0a0a0a']}/>
      <fog attach="fog" args={['#0a0a0a',20,60]}/>
      <ambientLight intensity={0.4}/>
      <directionalLight position={[10,20,10]} intensity={1.5} castShadow shadow-mapSize={[1024,1024]}/>
      {standsData.map(s => (
        <spotLight key={s.id} position={[s.position[0],7.5,s.position[2]]} angle={0.5} penumbra={0.5} intensity={2} castShadow={false}/>
      ))}
      <Suspense fallback={null}>
        <Physics gravity={[0,-9.81,0]}>
          <Pavilion/>
          {standsData.map(stand => <Stand key={stand.id} data={stand}/>)}
          <PlayerController/>
        </Physics>
      </Suspense>
      {cameraMode==='fps' && !selectedStand && <PointerLockControls/>}
    </Canvas>
  );
};

import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, CapsuleCollider } from '@react-three/rapier';
import * as THREE from 'three';
import { useExpoStore } from '../../stores/useExpoStore';
export const PlayerController = () => {
  const rigidBody = useRef<any>(null);
  const { camera } = useThree();
  const updatePlayer = useExpoStore(s => s.updatePlayer);
  const cameraMode = useExpoStore(s => s.cameraMode);
  const selectedStand = useExpoStore(s => s.selectedStand);
  const [keys, setKeys] = useState({ w:false, a:false, s:false, d:false, shift:false });
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code==='KeyW') setKeys(k=>({...k,w:true}));
      if (e.code==='KeyS') setKeys(k=>({...k,s:true}));
      if (e.code==='KeyA') setKeys(k=>({...k,a:true}));
      if (e.code==='KeyD') setKeys(k=>({...k,d:true}));
      if (e.code==='ShiftLeft') setKeys(k=>({...k,shift:true}));
    };
    const up = (e: KeyboardEvent) => {
      if (e.code==='KeyW') setKeys(k=>({...k,w:false}));
      if (e.code==='KeyS') setKeys(k=>({...k,s:false}));
      if (e.code==='KeyA') setKeys(k=>({...k,a:false}));
      if (e.code==='KeyD') setKeys(k=>({...k,d:false}));
      if (e.code==='ShiftLeft') setKeys(k=>({...k,shift:false}));
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);
  useFrame((_, delta) => {
    if (!rigidBody.current || cameraMode!=='fps' || selectedStand) return;
    const speed = keys.shift ? 4.5 : 2.5;
    direction.current.set(0,0,0);
    if (keys.w) direction.current.z -= 1;
    if (keys.s) direction.current.z += 1;
    if (keys.a) direction.current.x -= 1;
    if (keys.d) direction.current.x += 1;
    if (direction.current.length() > 0) {
      direction.current.normalize();
      direction.current.applyEuler(new THREE.Euler(0, camera.rotation.y, 0, 'YXZ'));
      velocity.current.x = direction.current.x * speed;
      velocity.current.z = direction.current.z * speed;
    } else {
      velocity.current.x = 0;
      velocity.current.z = 0;
    }
    const pos = rigidBody.current.translation();
    rigidBody.current.setNextKinematicTranslation({
      x: pos.x + velocity.current.x*delta,
      y: pos.y,
      z: pos.z + velocity.current.z*delta
    });
    camera.position.set(pos.x, 1.7, pos.z);
    updatePlayer([pos.x, 1.7, pos.z], camera.rotation.y);
  });
  return (
    <RigidBody ref={rigidBody} type="kinematicPosition" colliders={false} enabledRotations={[false,true,false]} ccd>
      <CapsuleCollider args={[0.8,0.3]} position={[0,0.8,0]}/>
    </RigidBody>
  );
};

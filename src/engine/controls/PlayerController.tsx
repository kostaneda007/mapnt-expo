import { useRef, useEffect } from 'react';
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

  const keys = useRef({ w: false, a: false, s: false, d: false, shift: false });
  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const move = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3(0, 1, 0));

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code === 'KeyW') keys.current.w = true;
      if (e.code === 'KeyS') keys.current.s = true;
      if (e.code === 'KeyA') keys.current.a = true;
      if (e.code === 'KeyD') keys.current.d = true;
      if (e.code === 'ShiftLeft') keys.current.shift = true;
    };
    const up_ = (e: KeyboardEvent) => {
      if (e.code === 'KeyW') keys.current.w = false;
      if (e.code === 'KeyS') keys.current.s = false;
      if (e.code === 'KeyA') keys.current.a = false;
      if (e.code === 'KeyD') keys.current.d = false;
      if (e.code === 'ShiftLeft') keys.current.shift = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up_);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up_);
    };
  }, []);

  useFrame((_, delta) => {
    if (!rigidBody.current || cameraMode !== 'fps' || selectedStand) return;
    const speed = keys.current.shift ? 4.5 : 2.5;

    // Направление взгляда камеры — это «вперёд»
    camera.getWorldDirection(forward.current);
    forward.current.y = 0;
    forward.current.normalize();

    // «Право» = forward × up
    right.current.crossVectors(forward.current, up.current).normalize();

    move.current.set(0, 0, 0);
    if (keys.current.w) move.current.add(forward.current);
    if (keys.current.s) move.current.sub(forward.current);
    if (keys.current.d) move.current.add(right.current);
    if (keys.current.a) move.current.sub(right.current);
    if (move.current.lengthSq() > 0) move.current.normalize().multiplyScalar(speed);

    const pos = rigidBody.current.translation();
    rigidBody.current.setNextKinematicTranslation({
      x: pos.x + move.current.x * delta,
      y: pos.y,
      z: pos.z + move.current.z * delta,
    });

    camera.position.set(pos.x, 1.7, pos.z);
    updatePlayer([pos.x, 1.7, pos.z], camera.rotation.y);
  });

  return (
    <RigidBody ref={rigidBody} type="kinematicPosition" colliders={false} enabledRotations={[false, true, false]} ccd>
      <CapsuleCollider args={[0.8, 0.3]} position={[0, 0.8, 0]} />
    </RigidBody>
  );
};

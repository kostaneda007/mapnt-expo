import * as THREE from 'three';
import { concreteDiffuse, concreteNormal, woodDiffuse, woodNormal, metalNormal, tileDiffuse, tileNormal } from '../textures/procedural';

export const boxGeo = new THREE.BoxGeometry(1, 1, 1);
export const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 14);
export const leafGeo = new THREE.IcosahedronGeometry(0.5, 0);

export const concrete = new THREE.MeshStandardMaterial({
  map: concreteDiffuse, normalMap: concreteNormal, normalScale: new THREE.Vector2(0.8, 0.8),
  roughness: 0.85, metalness: 0.05
});

export const woodLight = new THREE.MeshStandardMaterial({
  map: woodDiffuse, normalMap: woodNormal, normalScale: new THREE.Vector2(1.2, 1.2),
  roughness: 0.6, metalness: 0.0
});

export const woodDark = new THREE.MeshStandardMaterial({
  map: woodDiffuse, normalMap: woodNormal, normalScale: new THREE.Vector2(1.0, 1.0),
  roughness: 0.7, metalness: 0.0, color: '#8a6a42'
});

export const metalDark = new THREE.MeshStandardMaterial({
  color: '#3a3a3a', normalMap: metalNormal, normalScale: new THREE.Vector2(0.5, 0.5),
  roughness: 0.35, metalness: 0.85
});

export const tileMat = new THREE.MeshStandardMaterial({
  map: tileDiffuse, normalMap: tileNormal, normalScale: new THREE.Vector2(0.6, 0.6),
  roughness: 0.25, metalness: 0.05
});

export const greenWall = new THREE.MeshStandardMaterial({ color: '#2f5a2c', roughness: 0.95 });
export const foliage = new THREE.MeshStandardMaterial({ color: '#4f8a44', roughness: 0.9 });
export const ledMat = new THREE.MeshStandardMaterial({
  color: '#fff3d6', emissive: '#ffcf9e', emissiveIntensity: 2.5, toneMapped: true
});
export const screenMat = new THREE.MeshStandardMaterial({ color: '#050505', roughness: 0.15, metalness: 0.4 });
export const counterMat = new THREE.MeshStandardMaterial({ color: '#f2ede4', roughness: 0.35 });
export const glowMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffe2b0', emissiveIntensity: 1.8 });
export const glassMat = new THREE.MeshPhysicalMaterial({
  color: '#bcd4e6', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22
});
export const whitePlastic = new THREE.MeshStandardMaterial({ color: '#e8e8e8', roughness: 0.4 });
export const roofMat = new THREE.MeshStandardMaterial({ color: '#8b2f2f', roughness: 0.5, metalness: 0.3 });
export const doorMat = new THREE.MeshStandardMaterial({ color: '#6b4a2f', roughness: 0.6 });
export const facadeMat = new THREE.MeshStandardMaterial({ color: '#7d8a94', roughness: 0.7 });
export const rollMat = new THREE.MeshStandardMaterial({ color: '#e8d87a', roughness: 0.95 });
export const bagMat = new THREE.MeshStandardMaterial({ color: '#b5b0a8', roughness: 1 });
export const pipeMat = new THREE.MeshStandardMaterial({ color: '#c8c8c8', roughness: 0.3, metalness: 0.6 });
export const paintMat = new THREE.MeshStandardMaterial({ color: '#5c50f0', roughness: 0.4 });

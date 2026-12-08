import * as THREE from 'three';

// --- Geometries (shared) ---
export const boxGeo = new THREE.BoxGeometry(1, 1, 1);
export const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 14);
export const leafGeo = new THREE.IcosahedronGeometry(0.5, 0);

// --- Materials (shared, reused across all booths) ---
export const woodLight = new THREE.MeshStandardMaterial({ color: '#c9a06a', roughness: 0.65 });
export const woodDark = new THREE.MeshStandardMaterial({ color: '#8a6a42', roughness: 0.7 });
export const greenWall = new THREE.MeshStandardMaterial({ color: '#2f5a2c', roughness: 0.95 });
export const foliage = new THREE.MeshStandardMaterial({ color: '#4f8a44', roughness: 0.9 });
export const ledMat = new THREE.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffcf9e', emissiveIntensity: 2.2, toneMapped: true });
export const screenMat = new THREE.MeshStandardMaterial({ color: '#050505', roughness: 0.15, metalness: 0.4 });
export const counterMat = new THREE.MeshStandardMaterial({ color: '#f2ede4', roughness: 0.35 });
export const metalDark = new THREE.MeshStandardMaterial({ color: '#3a3a3a', roughness: 0.4, metalness: 0.7 });
export const glowMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffe2b0', emissiveIntensity: 1.6 });
export const glassMat = new THREE.MeshPhysicalMaterial({ color: '#bcd4e6', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22 });
export const whitePlastic = new THREE.MeshStandardMaterial({ color: '#e8e8e8', roughness: 0.4 });
export const concrete = new THREE.MeshStandardMaterial({ color: '#9a9a9a', roughness: 0.9 });

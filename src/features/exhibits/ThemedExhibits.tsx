import { standsData } from '../../data/stands';
import { boxGeo, cylGeo, woodLight, woodDark, glassMat, whitePlastic, metalDark, concrete, ledMat } from '../../engine/materials/pbr';
import * as THREE from 'three';

const tileMat = new THREE.MeshStandardMaterial({ color: '#d8d2c4', roughness: 0.25, metalness: 0.05 });
const rollMat = new THREE.MeshStandardMaterial({ color: '#e8d87a', roughness: 0.95 });
const bagMat = new THREE.MeshStandardMaterial({ color: '#b5b0a8', roughness: 1 });
const pipeMat = new THREE.MeshStandardMaterial({ color: '#c8c8c8', roughness: 0.3, metalness: 0.6 });
const paintMat = new THREE.MeshStandardMaterial({ color: '#5c50f0', roughness: 0.4 });
const roofMat = new THREE.MeshStandardMaterial({ color: '#8b2f2f', roughness: 0.5, metalness: 0.3 });
const doorMat = new THREE.MeshStandardMaterial({ color: '#6b4a2f', roughness: 0.6 });
const facadeMat = new THREE.MeshStandardMaterial({ color: '#7d8a94', roughness: 0.7 });

const B = (p: [number, number, number], s: [number, number, number], m: THREE.Material, r?: [number, number, number]) => (
  <mesh material={m} position={p} scale={s} rotation={r} castShadow />
);

const Exhibit = ({ b }: { b: (typeof standsData)[number] }) => {
  const [x, , z] = b.position;
  const w = b.size.width, d = b.size.depth;
  const fx = x, fz = z + d / 2 - 0.7; // зона экспозиции у края

  switch (b.id) {
    case 'A01': // окна: рамы + стекло
      return (<group>
        {B([fx - 1, 1.1, fz], [1.4, 1.6, 0.1], whitePlastic)}
        {B([fx - 1, 1.1, fz + 0.02], [1.2, 1.4, 0.02], glassMat)}
        {B([fx + 0.8, 1.1, fz], [1.4, 1.6, 0.1], whitePlastic)}
        {B([fx + 0.8, 1.1, fz + 0.02], [1.2, 1.4, 0.02], glassMat)}
      </group>);
    case 'A02': // двери
      return (<group>
        {B([fx - 0.7, 1.15, fz], [0.9, 2.3, 0.08], doorMat)}
        {B([fx - 0.32, 1.15, fz + 0.08], [0.05, 0.3, 0.05], metalDark)}
        {B([fx + 0.7, 1.15, fz], [0.9, 2.3, 0.08], woodLight)}
      </group>);
    case 'A03': // плитка: стеллаж
      return (<group>
        {B([fx, 1.0, fz], [0.1, 2.0, 0.5], woodDark)}
        {B([fx, 1.4, fz], [0.9, 0.05, 0.5], woodLight)}
        {B([fx, 0.8, fz], [0.9, 0.05, 0.5], woodLight)}
        {B([fx - 0.2, 1.55, fz], [0.35, 0.35, 0.03], tileMat, [0, 0.3, 0])}
        {B([fx + 0.2, 0.95, fz], [0.35, 0.35, 0.03], tileMat, [0, -0.3, 0])}
      </group>);
    case 'A04': // полы: образцы досок
      return (<group>
        {B([fx - 0.4, 0.25, fz], [0.5, 0.06, 1.2], woodLight, [0, 0.15, 0])}
        {B([fx, 0.25, fz], [0.5, 0.06, 1.2], woodDark, [0, -0.1, 0])}
        {B([fx + 0.4, 0.25, fz], [0.5, 0.06, 1.2], concrete)}
      </group>);
    case 'A05': // кровля: скаты
      return (<group>
        {B([fx, 1.0, fz], [1.6, 0.06, 1.2], roofMat, [0.5, 0, 0])}
        {B([fx + 0.9, 1.0, fz], [1.6, 0.06, 1.2], roofMat, [0.5, 0, 0])}
      </group>);
    case 'A06': // инструмент: дрель на подставке
      return (<group>
        {B([fx, 0.9, fz], [0.5, 0.06, 0.3], whitePlastic)}
        {B([fx, 1.05, fz], [0.45, 0.18, 0.14], new THREE.MeshStandardMaterial({ color: '#ff8c00', roughness: 0.4 }))}
        {B([fx + 0.3, 1.05, fz], [0.25, 0.07, 0.07], metalDark)}
        {B([fx - 0.1, 0.95, fz], [0.12, 0.25, 0.14], new THREE.MeshStandardMaterial({ color: '#ff8c00', roughness: 0.4 }))}
      </group>);
    case 'A07': // фасад: панели
      return (<group>
        {B([fx - 0.5, 1.2, fz], [0.9, 2.2, 0.06], facadeMat, [0, 0.2, 0])}
        {B([fx + 0.5, 1.2, fz], [0.9, 2.2, 0.06], woodLight, [0, -0.2, 0])}
      </group>);
    case 'A08': // смеси: мешки
      return (<group>
        {B([fx - 0.4, 0.35, fz], [0.55, 0.6, 0.35], bagMat)}
        {B([fx + 0.2, 0.35, fz], [0.55, 0.6, 0.35], bagMat)}
        {B([fx - 0.1, 0.95, fz], [0.55, 0.6, 0.35], bagMat)}
      </group>);
    case 'A09': // изоляция: рулоны
      return (<group>
        {B([fx - 0.5, 0.3, fz], [0.3, 0.3, 1.2], rollMat, [Math.PI / 2, 0, 0])}
        {B([fx + 0.3, 0.3, fz], [0.3, 0.3, 1.2], rollMat, [Math.PI / 2, 0, 0])}
        <mesh material={rollMat} position={[fx, 0.6, fz]} castShadow><cylinderGeometry args={[0.15, 0.15, 1.2, 12]} /></mesh>
      </group>);
    case 'A10': // инженерия: трубы
      return (<group>
        <mesh material={pipeMat} position={[fx - 0.4, 1.0, fz]} castShadow><cylinderGeometry args={[0.08, 0.08, 2, 12]} /></mesh>
        <mesh material={pipeMat} position={[fx, 1.0, fz]} castShadow><cylinderGeometry args={[0.12, 0.12, 2, 12]} /></mesh>
        {B([fx + 0.4, 0.6, fz], [0.2, 1.2, 0.2], pipeMat)}
      </group>);
    case 'A11': // сантехника: смеситель + раковина
      return (<group>
        {B([fx, 1.05, fz], [0.06, 0.4, 0.06], new THREE.MeshStandardMaterial({ color: '#cfd4d8', metalness: 0.9, roughness: 0.1 }))}
        {B([fx + 0.15, 1.22, fz], [0.3, 0.05, 0.05], new THREE.MeshStandardMaterial({ color: '#cfd4d8', metalness: 0.9, roughness: 0.1 }))}
        <mesh material={whitePlastic} position={[fx - 0.6, 0.85, fz]} castShadow><sphereGeometry args={[0.35, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      </group>);
    case 'A12': // освещение: трековые светильники
      return (<group>
        {B([fx - 0.8, 2.6, fz], [1.6, 0.06, 0.06], metalDark)}
        {[-0.5, 0, 0.5].map((o, i) => (
          <mesh key={i} material={ledMat} position={[fx + o, 2.45, fz]} scale={[0.12, 0.25, 0.12]} />
        ))}
      </group>);
    case 'A13': // ЛКМ: ведра
      return (<group>
        <mesh material={paintMat} position={[fx - 0.4, 0.25, fz]} castShadow><cylinderGeometry args={[0.2, 0.16, 0.5, 14]} /></mesh>
        <mesh material={new THREE.MeshStandardMaterial({ color: '#d4af37', roughness: 0.4 })} position={[fx + 0.2, 0.25, fz]} castShadow><cylinderGeometry args={[0.2, 0.16, 0.5, 14]} /></mesh>
      </group>);
    case 'A14': // дерево: брус
      return (<group>
        {B([fx - 0.5, 0.2, fz], [0.2, 0.2, 1.6], woodLight)}
        {B([fx - 0.5, 0.42, fz], [0.2, 0.2, 1.6], woodLight)}
        {B([fx + 0.4, 0.2, fz], [0.15, 0.15, 1.4], woodDark)}
      </group>);
    case 'A15': // оборудование: бетономешалка
      return (<group>
        <mesh material={new THREE.MeshStandardMaterial({ color: '#ff4500', roughness: 0.5 })} position={[fx, 0.9, fz]} rotation={[0.4, 0, 0]} castShadow><cylinderGeometry args={[0.4, 0.3, 0.6, 16]} /></mesh>
        {B([fx, 0.3, fz], [0.5, 0.5, 0.5], metalDark)}
      </group>);
    default: // A16 свободная — только зелень
      return (<group>
        {B([fx, 0.4, fz], [0.4, 0.5, 0.4], woodDark)}
        <mesh material={new THREE.MeshStandardMaterial({ color: '#4f8a44', roughness: 0.9 })} position={[fx, 0.9, fz]} scale={0.6} castShadow><icosahedronGeometry args={[0.5, 0]} /></mesh>
      </group>);
  }
};

export const ThemedExhibits = () => (
  <group>
    {standsData.map(b => <Exhibit key={b.id} b={b} />)}
  </group>
);

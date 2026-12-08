import * as THREE from 'three';

const size = 512;

// --- Concrete ---
export const concreteDiffuse = (() => {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8a8a8a'; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 8000; i++) {
    const v = 120 + Math.random() * 40;
    ctx.fillStyle = `rgba(${v},${v},${v},0.3)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4);
  return t;
})();

export const concreteNormal = (() => {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3000; i++) {
    const v = 128 + (Math.random() - 0.5) * 30;
    ctx.fillStyle = `rgb(${v},${v},255)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 3, 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4);
  return t;
})();

// --- Wood ---
export const woodDiffuse = (() => {
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#c9a06a'); grad.addColorStop(0.5, '#b8905a'); grad.addColorStop(1, '#c9a06a');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 80; i++) {
    ctx.strokeStyle = `rgba(139,106,66,${0.1 + Math.random() * 0.2})`;
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    const y = Math.random() * size;
    ctx.moveTo(0, y);
    for (let x = 0; x < size; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.01) * 3);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  return t;
})();

export const woodNormal = (() => {
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = `rgba(${128 + (Math.random() - 0.5) * 40},${128 + (Math.random() - 0.5) * 40},255,0.4)`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const y = Math.random() * size;
    ctx.moveTo(0, y);
    for (let x = 0; x < size; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.01) * 3);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  return t;
})();

// --- Metal ---
export const metalNormal = (() => {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 500; i++) {
    const v = 128 + (Math.random() - 0.5) * 20;
    ctx.fillStyle = `rgb(${v},${v},255)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 4, 4);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  return t;
})();

// --- Tile ---
export const tileDiffuse = (() => {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#d8d2c4'; ctx.fillRect(0, 0, size, size);
  const ts = size / 4;
  for (let x = 0; x < 4; x++) {
    for (let y = 0; y < 4; y++) {
      const v = 200 + Math.random() * 20;
      ctx.fillStyle = `rgb(${v},${v - 10},${v - 20})`;
      ctx.fillRect(x * ts + 2, y * ts + 2, ts - 4, ts - 4);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  return t;
})();

export const tileNormal = (() => {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#8080ff'; ctx.fillRect(0, 0, size, size);
  const ts = size / 4;
  for (let x = 0; x < 4; x++) {
    for (let y = 0; y < 4; y++) {
      ctx.fillStyle = '#6060ff';
      ctx.fillRect(x * ts, y * ts, ts, 3);
      ctx.fillRect(x * ts, y * ts, 3, ts);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  return t;
})();

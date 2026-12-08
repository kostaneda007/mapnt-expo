import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { standsData } from '../../data/stands';
import { boxGeo, cylGeo, leafGeo, woodLight, woodDark, greenWall, foliage, ledMat, screenMat, counterMat, glowMat } from '../../engine/materials/pbr';

type Item = { p: [number, number, number]; s?: [number, number, number]; r?: [number, number, number]; c?: string };

const rnd = (i: number) => Math.abs((Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1);

const Inst = ({ geo, mat, items, shadow = false }: { geo: THREE.BufferGeometry; mat: THREE.Material; items: Item[]; shadow?: boolean }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const d = new THREE.Object3D();
    items.forEach((it, i) => {
      d.position.set(it.p[0], it.p[1], it.p[2]);
      d.rotation.set(it.r?.[0] ?? 0, it.r?.[1] ?? 0, it.r?.[2] ?? 0);
      d.scale.set(it.s?.[0] ?? 1, it.s?.[1] ?? 1, it.s?.[2] ?? 1);
      d.updateMatrix();
      ref.current!.setMatrixAt(i, d.matrix);
      if (it.c) ref.current!.setColorAt(i, new THREE.Color(it.c));
    });
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, [items]);
  return <instancedMesh ref={ref} args={[geo, mat, items.length]} castShadow={shadow} receiveShadow={shadow} frustumCulled={false} />;
};

export const BoothLayer = () => {
  const data = useMemo(() => {
    const platform: Item[] = [], post: Item[] = [], beam: Item[] = [], led: Item[] = [],
      green: Item[] = [], leaf: Item[] = [], slatBg: Item[] = [], slat: Item[] = [],
      tv: Item[] = [], lightbox: Item[] = [], glow: Item[] = [], counter: Item[] = [],
      top: Item[] = [], seat: Item[] = [], leg: Item[] = [], pot: Item[] = [], plant: Item[] = [];

    standsData.forEach((b, bi) => {
      const [bx, , bz] = b.position;
      const w = b.size.width, d = b.size.depth;
      const H = 3.4;
      platform.push({ p: [bx, 0.09, bz], s: [w, 0.18, d] });

      const px = w / 2 - 0.16, pz = d / 2 - 0.16;
      [[-px, -pz], [px, -pz], [-px, pz], [px, pz]].forEach(([x, z]) =>
        post.push({ p: [bx + x, H / 2, bz + z], s: [0.18, H, 0.18] }));

      beam.push({ p: [bx, H + 0.1, bz - pz], s: [w, 0.16, 0.16] });
      beam.push({ p: [bx, H + 0.1, bz + pz], s: [w, 0.16, 0.16] });
      beam.push({ p: [bx - px, H + 0.1, bz], s: [0.16, 0.16, d] });
      beam.push({ p: [bx + px, H + 0.1, bz], s: [0.16, 0.16, d] });

      led.push({ p: [bx, H - 0.02, bz - pz + 0.16], s: [w - 0.5, 0.04, 0.06] });
      led.push({ p: [bx, H - 0.02, bz + pz - 0.16], s: [w - 0.5, 0.04, 0.06] });
      led.push({ p: [bx - px + 0.16, H - 0.02, bz], s: [0.06, 0.04, d - 0.5] });
      led.push({ p: [bx + px - 0.16, H - 0.02, bz], s: [0.06, 0.04, d - 0.5] });

      // живая стена сзади
      green.push({ p: [bx, 1.6, bz - d / 2 + 0.12], s: [w - 0.4, 3.0, 0.06] });
      for (let i = 0; i < 24; i++) {
        const lx = bx - (w - 0.6) / 2 + rnd(bi * 100 + i) * (w - 0.6);
        const ly = 0.35 + rnd(bi * 200 + i) * 2.5;
        const s = 0.14 + rnd(bi * 300 + i) * 0.16;
        leaf.push({ p: [lx, ly, bz - d / 2 + 0.2], s: [s, s * 0.7, s], c: rnd(bi * 400 + i) > 0.5 ? '#4f8a44' : '#3c6e36' });
      }

      // ламельная панель + TV
      const pw = w * 0.52;
      slatBg.push({ p: [bx - w * 0.1, 1.55, bz - d / 2 + 0.2], s: [pw, 2.7, 0.05] });
      const n = 9;
      for (let i = 0; i < n; i++)
        slat.push({ p: [bx - w * 0.1 - pw / 2 + 0.08 + (i * pw) / (n - 1) - 0.04, 1.55, bz - d / 2 + 0.26], s: [0.06, 2.7, 0.04] });
      tv.push({ p: [bx - w * 0.1, 2.0, bz - d / 2 + 0.3], s: [1.7, 1.0, 0.06] });

      // лайтбокс справа с подсветкой
      lightbox.push({ p: [bx + w / 2 - 1.0, 1.6, bz - d / 2 + 0.34], s: [1.7, 1.3, 0.08], c: b.color });
      glow.push({ p: [bx + w / 2 - 1.0, 1.6, bz - d / 2 + 0.28], s: [1.85, 1.45, 0.04] });

      // стойка + табуреты
      counter.push({ p: [bx - w * 0.18, 0.55, bz + d * 0.05], s: [1.6, 0.9, 0.6] });
      top.push({ p: [bx - w * 0.18, 1.03, bz + d * 0.05], s: [1.7, 0.06, 0.7] });
      [[-0.55, 0.75], [-0.05, 0.85]].forEach(([ox, oz], si) => {
        seat.push({ p: [bx - w * 0.18 + ox, 0.72, bz + d * 0.05 + oz], s: [0.38, 0.05, 0.38] });
        leg.push({ p: [bx - w * 0.18 + ox, 0.36, bz + d * 0.05 + oz], s: [0.06, 0.72, 0.06] });
        void si;
      });

      // растения: горшки + кусты + подвесные
      [[bx + w * 0.22, bz + d * 0.28], [bx + w / 2 - 0.5, bz + d * 0.1]].forEach(([x, z]) => {
        pot.push({ p: [x, 0.28, z], s: [0.34, 0.38, 0.34] });
        plant.push({ p: [x, 0.62, z], s: [0.5, 0.55, 0.5] });
      });
      for (let i = 0; i < 3; i++)
        plant.push({ p: [bx - w * 0.3 + rnd(bi * 50 + i) * w * 0.6, 3.05, bz - d * 0.3 + rnd(bi * 60 + i) * d * 0.6], s: [0.3, 0.4, 0.3] });
    });

    return { platform, post, beam, led, green, leaf, slatBg, slat, tv, lightbox, glow, counter, top, seat, leg, pot, plant };
  }, []);

  return (
    <group>
      <Inst geo={boxGeo} mat={woodLight} items={data.platform} shadow />
      <Inst geo={boxGeo} mat={woodLight} items={data.post} shadow />
      <Inst geo={boxGeo} mat={woodLight} items={data.beam} shadow />
      <Inst geo={boxGeo} mat={ledMat} items={data.led} />
      <Inst geo={boxGeo} mat={greenWall} items={data.green} />
      <Inst geo={leafGeo} mat={foliage} items={data.leaf} />
      <Inst geo={boxGeo} mat={woodLight} items={data.slatBg} />
      <Inst geo={boxGeo} mat={woodDark} items={data.slat} />
      <Inst geo={boxGeo} mat={screenMat} items={data.tv} />
      <Inst geo={boxGeo} mat={counterMat} items={data.lightbox} />
      <Inst geo={boxGeo} mat={glowMat} items={data.glow} />
      <Inst geo={boxGeo} mat={counterMat} items={data.counter} shadow />
      <Inst geo={boxGeo} mat={woodLight} items={data.top} />
      <Inst geo={boxGeo} mat={woodLight} items={data.seat} />
      <Inst geo={boxGeo} mat={woodLight} items={data.leg} />
      <Inst geo={cylGeo} mat={woodDark} items={data.pot} />
      <Inst geo={leafGeo} mat={foliage} items={data.plant} />
    </group>
  );
};

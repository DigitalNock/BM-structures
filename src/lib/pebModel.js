/**
 * Procedural 3D pre-engineered building.
 * createPebModel(THREE, options) → { group, update(P), dispose() }
 *
 * P (0 → 1) is the construction progress, 10 equal stages:
 *   0.0 blueprint    plan lines drawn on the slab
 *   0.1 engineering  wireframe model of the whole building
 *   0.2 foundation   footings & anchor bolts
 *   0.3 columns
 *   0.4 portal frames (rafters lifted)
 *   0.5 secondary    purlins, girts, bracing, crane runway
 *   0.6 roof sheeting
 *   0.7 wall cladding
 *   0.8 finishing    gutters, downpipes, ridge vents, shutter, crane
 *   0.9 complete
 *
 * options
 *   roofCover  0–1 share of the roof that gets sheeted (from the far end)
 *   wallCover  0–1 share of the long wall that gets clad
 *   bothWalls  clad both long walls + rear gable (otherwise one wall)
 *   crane      crane runway + gantry
 */
export const PEB = { SPAN: 24, BAYS: 8, BAY: 6, EAVE: 8, RISE: 1.6 };

const S = { blueprint: 0, engineering: 0.1, foundation: 0.2, columns: 0.3, frames: 0.4, secondary: 0.5, roof: 0.6, walls: 0.7, finishing: 0.8, complete: 0.9 };

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const stage = (P, start, dur) => ease(clamp01((P - start) / dur));

export function createPebModel(THREE, { roofCover = 0.55, wallCover = 0.6, bothWalls = false, crane = true } = {}) {
  const { SPAN, BAYS, BAY, EAVE, RISE } = PEB;
  const LEN = BAYS * BAY;
  const HALF = SPAN / 2;

  const M = {
    frame: new THREE.MeshStandardMaterial({ color: 0x6b7787, metalness: 0.55, roughness: 0.36 }),
    purlin: new THREE.MeshStandardMaterial({ color: 0xc4cbd4, metalness: 0.7, roughness: 0.32 }),
    brace: new THREE.MeshStandardMaterial({ color: 0x949fad, metalness: 0.6, roughness: 0.4 }),
    footing: new THREE.MeshStandardMaterial({ color: 0x8b97a6, roughness: 0.9 }),
    sheet: new THREE.MeshStandardMaterial({ color: 0xeceff3, metalness: 0.45, roughness: 0.42, side: THREE.DoubleSide }),
    wall: new THREE.MeshStandardMaterial({ color: 0xe3e7ec, metalness: 0.3, roughness: 0.5, emissive: 0x8a96a6, emissiveIntensity: 0.55, side: THREE.DoubleSide }),
    accent: new THREE.MeshStandardMaterial({ color: 0x7e8a9a, metalness: 0.3, roughness: 0.6 }),
    crane: new THREE.MeshStandardMaterial({ color: 0xf2b705, metalness: 0.4, roughness: 0.45 }),
    trim: new THREE.MeshStandardMaterial({ color: 0xa4aebb, metalness: 0.6, roughness: 0.35 }),
    slab: new THREE.MeshStandardMaterial({ color: 0x323943, roughness: 0.95 }),
    plan: new THREE.LineBasicMaterial({ color: 0xa9b3c0, transparent: true, opacity: 0 }),
    planDash: new THREE.LineDashedMaterial({ color: 0xa9b3c0, transparent: true, opacity: 0, dashSize: 0.8, gapSize: 0.5 }),
    wire: new THREE.LineBasicMaterial({ color: 0xc9d0d9, transparent: true, opacity: 0 }),
  };

  const group = new THREE.Group();
  const anim = [];
  const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  const zAt = (i) => -LEN / 2 + i * BAY;
  const roofY = (x) => EAVE + RISE * (1 - Math.abs(x) / HALF);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const line = (pts, mat, dashed) => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
    if (dashed) l.computeLineDistances();
    group.add(l);
    return l;
  };

  // slab + site grid
  const slab = box(SPAN + 8, 0.3, LEN + 8, M.slab);
  slab.position.y = -0.15;
  group.add(slab);
  const grid = new THREE.GridHelper(200, 100, 0x8a96a6, 0x3d4551);
  grid.position.y = -0.31;
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  group.add(grid);

  /* ---------- 1 · blueprint: column grid drawn on the slab ---------- */
  const y0 = 0.03;
  for (let i = 0; i <= BAYS; i++) line([V(-HALF - 3, y0, zAt(i)), V(HALF + 3, y0, zAt(i))], M.planDash, true);
  [-HALF, HALF].forEach((x) => line([V(x, y0, -LEN / 2 - 3), V(x, y0, LEN / 2 + 3)], M.planDash, true));
  line([V(-HALF, y0, -LEN / 2), V(HALF, y0, -LEN / 2), V(HALF, y0, LEN / 2), V(-HALF, y0, LEN / 2), V(-HALF, y0, -LEN / 2)], M.plan);
  // column markers + grid bubbles
  for (let i = 0; i <= BAYS; i++)
    [-HALF, HALF].forEach((x) => {
      const z = zAt(i),
        s = 0.8;
      line([V(x - s, y0, z - s), V(x + s, y0, z - s), V(x + s, y0, z + s), V(x - s, y0, z + s), V(x - s, y0, z - s)], M.plan);
    });
  const bubble = (x, z) => {
    const c = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 24 }, (_, k) => V(x + Math.cos((k / 24) * Math.PI * 2) * 0.9, y0, z + Math.sin((k / 24) * Math.PI * 2) * 0.9))), M.plan);
    group.add(c);
  };
  for (let i = 0; i <= BAYS; i++) bubble(HALF + 4.2, zAt(i));
  bubble(-HALF, -LEN / 2 - 4.2);
  bubble(HALF, -LEN / 2 - 4.2);
  // span dimension line
  line([V(-HALF, y0, LEN / 2 + 5), V(HALF, y0, LEN / 2 + 5)], M.plan);
  [-HALF, HALF].forEach((x) => line([V(x, y0, LEN / 2 + 4.2), V(x, y0, LEN / 2 + 5.8)], M.plan));
  anim.push({ fn: (P) => (M.plan.opacity = M.planDash.opacity = 0.95 * stage(P, S.blueprint, 0.07) - 0.55 * stage(P, S.foundation, 0.12)) });

  /* ---------- 2 · engineering: wireframe of the finished building ---------- */
  const shape = new THREE.Shape();
  shape.moveTo(-HALF, 0);
  shape.lineTo(HALF, 0);
  shape.lineTo(HALF, EAVE);
  shape.lineTo(0, EAVE + RISE);
  shape.lineTo(-HALF, EAVE);
  shape.closePath();
  const shell = new THREE.ExtrudeGeometry(shape, { depth: LEN, bevelEnabled: false });
  shell.translate(0, 0.6, -LEN / 2);
  const wire = new THREE.LineSegments(new THREE.EdgesGeometry(shell), M.wire);
  group.add(wire);
  for (let i = 1; i < BAYS; i++) {
    const z = zAt(i);
    line([V(-HALF, 0.6, z), V(-HALF, EAVE + 0.6, z), V(0, EAVE + RISE + 0.6, z), V(HALF, EAVE + 0.6, z), V(HALF, 0.6, z)], M.wire);
  }
  shell.dispose();
  anim.push({ fn: (P) => (M.wire.opacity = 0.9 * stage(P, S.engineering, 0.06) - 0.9 * stage(P, S.columns, 0.12)) });

  /* ---------- 3–5 · footings, columns, portal frames ---------- */
  for (let i = 0; i <= BAYS; i++) {
    const z = zAt(i);
    const t0 = (i / BAYS) * 0.04;
    [-HALF, HALF].forEach((x) => {
      const f = box(1.4, 0.6, 1.4, M.footing);
      f.position.set(x, 0.3, z);
      group.add(f);
      anim.push({ obj: f, kind: "scaleY", start: S.foundation + t0, dur: 0.05 });

      const cg = new THREE.BoxGeometry(0.5, EAVE, 0.36);
      cg.translate(0, EAVE / 2, 0);
      const c = new THREE.Mesh(cg, M.frame);
      c.position.set(x, 0.6, z);
      group.add(c);
      anim.push({ obj: c, kind: "scaleY", start: S.columns + t0, dur: 0.06 });

      const h = box(0.62, 0.45, 0.48, M.accent);
      h.position.set(x, EAVE + 0.4, z);
      group.add(h);
      anim.push({ obj: h, kind: "scaleY", start: S.frames + t0, dur: 0.03 });
    });
    [-1, 1].forEach((side) => {
      const len = Math.hypot(HALF, RISE);
      const r = box(len, 0.48, 0.32, M.frame);
      r.rotation.z = side * -Math.atan2(RISE, HALF);
      const fy = EAVE + 0.6 + RISE / 2;
      r.position.set((side * SPAN) / 4, fy, z);
      group.add(r);
      anim.push({ obj: r, kind: "drop", start: S.frames + t0, dur: 0.06, from: fy + 14, to: fy });
    });
  }

  /* ---------- 6 · purlins, girts, bracing, crane runway ---------- */
  const xs = [];
  for (let k = 1; k <= 6; k++) xs.push(HALF * (k / 6.4), -HALF * (k / 6.4));
  xs.push(0.15);
  xs.forEach((x, n) => {
    const g = new THREE.BoxGeometry(0.16, 0.22, LEN);
    g.translate(0, 0, LEN / 2);
    const m = new THREE.Mesh(g, M.purlin);
    m.position.set(x, roofY(x) + 0.95, -LEN / 2);
    group.add(m);
    anim.push({ obj: m, kind: "scaleZ", start: S.secondary + n * 0.003, dur: 0.05 });
  });
  [-HALF, HALF].forEach((x) =>
    [2.6, 5.2].forEach((y, n) => {
      const g = new THREE.BoxGeometry(0.14, 0.2, LEN);
      g.translate(0, 0, LEN / 2);
      const m = new THREE.Mesh(g, M.purlin);
      m.position.set(x + Math.sign(x) * 0.32, y, -LEN / 2);
      group.add(m);
      anim.push({ obj: m, kind: "scaleZ", start: S.secondary + 0.02 + n * 0.01, dur: 0.05 });
    }),
  );
  [1, BAYS - 2].forEach((b) => {
    const za = zAt(b),
      zb = zAt(b + 1);
    [-1, 1].forEach((side) => {
      const xa = side * 0.6,
        xb = side * (HALF - 0.8);
      [
        [V(xa, roofY(xa) + 1.05, za), V(xb, roofY(xb) + 1.05, zb)],
        [V(xb, roofY(xb) + 1.05, za), V(xa, roofY(xa) + 1.05, zb)],
      ].forEach(([p1, p2]) => {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, p1.distanceTo(p2), 6), M.brace);
        rod.position.copy(p1).add(p2).multiplyScalar(0.5);
        rod.quaternion.setFromUnitVectors(V(0, 1, 0), p2.clone().sub(p1).normalize());
        group.add(rod);
        anim.push({ obj: rod, kind: "show", start: S.secondary + 0.06, dur: 0.02 });
      });
    });
  });
  if (crane) {
    const cy = EAVE * 0.72;
    [-1, 1].forEach((s) => {
      const g = new THREE.BoxGeometry(0.35, 0.5, LEN);
      g.translate(0, 0, LEN / 2);
      const beam = new THREE.Mesh(g, M.frame);
      beam.position.set(s * (HALF - 0.7), cy, -LEN / 2);
      group.add(beam);
      anim.push({ obj: beam, kind: "scaleZ", start: S.secondary + 0.05, dur: 0.04 });
    });
  }

  /* ---------- 7 · roof sheeting (slides on from the far end) ---------- */
  const sheetLen = LEN * roofCover;
  [-1, 1].forEach((side) => {
    const w = Math.hypot(HALF, RISE) + 0.4;
    const g = new THREE.BoxGeometry(w, 0.06, sheetLen);
    g.translate(0, 0, -sheetLen / 2);
    const s = new THREE.Mesh(g, M.sheet);
    s.rotation.z = side * -Math.atan2(RISE, HALF);
    s.position.set((side * SPAN) / 4, EAVE + 1.2 + RISE / 2, LEN / 2);
    group.add(s);
    anim.push({ obj: s, kind: "scaleZ", start: S.roof + 0.01, dur: 0.08 });
    for (let k = 0; k < 9; k++) {
      const rg = new THREE.BoxGeometry(0.06, 0.1, sheetLen);
      rg.translate(0, 0, -sheetLen / 2);
      const rib = new THREE.Mesh(rg, M.purlin);
      rib.position.set((k / 8 - 0.5) * (w - 0.6), 0.07, 0);
      s.add(rib);
    }
  });

  /* ---------- 8 · wall cladding ---------- */
  const wallLen = LEN * wallCover;
  (bothWalls ? [-1, 1] : [-1]).forEach((s, n) => {
    const wg = new THREE.BoxGeometry(0.08, EAVE, wallLen);
    wg.translate(0, EAVE / 2, -wallLen / 2);
    const wall = new THREE.Mesh(wg, M.wall);
    wall.position.set(s * (HALF + 0.45), 0.6, LEN / 2);
    group.add(wall);
    anim.push({ obj: wall, kind: "scaleZ", start: S.walls + 0.01 + n * 0.02, dur: 0.07 });
  });
  if (bothWalls) {
    const gm = new THREE.Mesh(new THREE.ShapeGeometry(shape), M.wall);
    gm.position.set(0, 0.6, -LEN / 2 - 0.45);
    group.add(gm);
    anim.push({ obj: gm, kind: "scaleY", start: S.walls + 0.05, dur: 0.04 });
  }

  /* ---------- 9 · finishing: gutters, downpipes, vents, shutter, crane ---------- */
  [-1, 1].forEach((s) => {
    const g = new THREE.BoxGeometry(0.5, 0.4, LEN + 1);
    g.translate(0, 0, (LEN + 1) / 2);
    const gut = new THREE.Mesh(g, M.trim);
    gut.position.set(s * (HALF + 0.9), EAVE + 0.9, -(LEN + 1) / 2);
    group.add(gut);
    anim.push({ obj: gut, kind: "scaleZ", start: S.finishing, dur: 0.04 });
    [-LEN / 2 + 0.6, 0, LEN / 2 - 0.6].forEach((z, k) => {
      const dg = new THREE.BoxGeometry(0.22, EAVE + 0.3, 0.22);
      dg.translate(0, -(EAVE + 0.3) / 2, 0);
      const dp = new THREE.Mesh(dg, M.trim);
      dp.position.set(s * (HALF + 1.0), EAVE + 0.9, z);
      group.add(dp);
      anim.push({ obj: dp, kind: "scaleY", start: S.finishing + 0.02 + k * 0.006, dur: 0.03 });
    });
  });
  for (let k = 0; k < 5; k++) {
    const v = box(1.1, 0.8, 2.2, M.trim);
    v.position.set(0, roofY(0) + 1.7, -LEN / 2 + 5 + k * ((LEN - 10) / 4));
    group.add(v);
    anim.push({ obj: v, kind: "scaleY", start: S.finishing + 0.03 + k * 0.005, dur: 0.02 });
  }
  const sh = new THREE.BoxGeometry(6, 5.6, 0.16);
  sh.translate(0, -2.8, 0);
  const shutter = new THREE.Mesh(sh, M.trim);
  shutter.position.set(0, 6.2, LEN / 2 + 0.25);
  group.add(shutter);
  anim.push({ obj: shutter, kind: "scaleY", start: S.finishing + 0.05, dur: 0.04 });
  if (crane) {
    const cy = EAVE * 0.72;
    const gantry = box(SPAN - 1.6, 0.7, 0.9, M.crane);
    gantry.position.set(0, cy + 0.6, 4);
    group.add(gantry);
    anim.push({ obj: gantry, kind: "show", start: S.finishing + 0.06, dur: 0.02 });
    const hook = box(0.12, 3, 0.12, M.brace);
    hook.position.set(-3, cy - 1, 4);
    group.add(hook);
    anim.push({ obj: hook, kind: "show", start: S.finishing + 0.06, dur: 0.02 });
  }

  const update = (P) => {
    for (const a of anim) {
      if (a.fn) {
        a.fn(P);
        continue;
      }
      const k = stage(P, a.start, a.dur);
      if (a.kind === "scaleY" || a.kind === "scaleZ") {
        a.obj.visible = k > 0.002; // hidden until its stage starts
        if (a.kind === "scaleY") a.obj.scale.y = Math.max(0.0001, k);
        else a.obj.scale.z = Math.max(0.0001, k);
      }
      else if (a.kind === "drop") {
        a.obj.position.y = a.from + (a.to - a.from) * k;
        a.obj.visible = P >= a.start;
      } else if (a.kind === "show") a.obj.visible = k > 0.05;
    }
    M.plan.visible = M.planDash.visible = M.plan.opacity > 0.01;
    M.wire.visible = M.wire.opacity > 0.01;
  };

  const dispose = () => {
    group.traverse((o) => o.geometry && o.geometry.dispose());
    Object.values(M).forEach((m) => m.dispose());
    grid.material.dispose();
  };

  return { group, update, dispose };
}

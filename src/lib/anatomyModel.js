/**
 * 3D PEB split into its 7 systems for the "Anatomy" section.
 * createAnatomyModel(THREE) → { group, systems, setExplode(e), setFocus(key), anchors, dispose }
 *  - every mesh stores its own "explode" direction, so walls slide outwards,
 *    the roof lifts, accessories float highest, etc.
 *  - setFocus(key) glows one system and ghosts the rest (null = all solid).
 */
const SPAN = 24,
  BAYS = 6,
  BAY = 6,
  EAVE = 8,
  RISE = 1.6;
const LEN = BAYS * BAY;

export const SYSTEM_KEYS = ["foundation", "primary", "secondary", "bracing", "roof", "wall", "accessories"];

export function createAnatomyModel(THREE) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const base = {
    foundation: { color: 0x8b97a6, metalness: 0.05, roughness: 0.9 },
    primary: { color: 0x6b7787, metalness: 0.55, roughness: 0.36 },
    secondary: { color: 0xc9d0d9, metalness: 0.7, roughness: 0.32 },
    bracing: { color: 0x7e8a9a, metalness: 0.4, roughness: 0.5 },
    roof: { color: 0xeceff3, metalness: 0.45, roughness: 0.42 },
    wall: { color: 0xdde2e8, metalness: 0.3, roughness: 0.5 },
    accessories: { color: 0xa4aebb, metalness: 0.6, roughness: 0.35 },
  };
  const M = {};
  SYSTEM_KEYS.forEach((k) => {
    M[k] = new THREE.MeshStandardMaterial({ ...base[k], side: THREE.DoubleSide, transparent: true, opacity: 1 });
  });

  const group = new THREE.Group();
  const systems = {};
  SYSTEM_KEYS.forEach((k) => {
    systems[k] = new THREE.Group();
    systems[k].name = k;
    group.add(systems[k]);
  });

  /** add a mesh to a system; ex = where it travels when fully exploded */
  const add = (key, mesh, ex = V(0, 0, 0)) => {
    mesh.userData.base = mesh.position.clone();
    mesh.userData.ex = ex;
    systems[key].add(mesh);
    return mesh;
  };
  const box = (w, h, d, key) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M[key]);
  const zAt = (i) => -LEN / 2 + i * BAY;
  const roofY = (x) => EAVE + RISE * (1 - Math.abs(x) / (SPAN / 2));
  const slope = Math.atan2(RISE, SPAN / 2);

  // site slab (not a system, never moves)
  const slab = new THREE.Mesh(new THREE.BoxGeometry(SPAN + 8, 0.3, LEN + 8), new THREE.MeshStandardMaterial({ color: 0x323943, roughness: 0.95 }));
  slab.position.y = -0.15;
  group.add(slab);
  const grid = new THREE.GridHelper(160, 80, 0x8a96a6, 0x3d4551);
  grid.position.y = -0.31;
  grid.material.transparent = true;
  grid.material.opacity = 0.3;
  group.add(grid);

  for (let i = 0; i <= BAYS; i++) {
    const z = zAt(i);
    [-1, 1].forEach((s) => {
      const x = (s * SPAN) / 2;
      // footing + base plate + bolts
      const f = box(1.6, 0.7, 1.6, "foundation");
      f.position.set(x, 0.35, z);
      add("foundation", f, V(0, -1.5, 0));
      const bp = box(0.9, 0.08, 0.7, "foundation");
      bp.position.set(x, 0.74, z);
      add("foundation", bp, V(0, -1.5, 0));
      // tapered column
      const cg = new THREE.CylinderGeometry(0.3, 0.22, EAVE, 4, 1);
      cg.rotateY(Math.PI / 4);
      const c = new THREE.Mesh(cg, M.primary);
      c.scale.set(1.2, 1, 0.8);
      c.position.set(x, 0.8 + EAVE / 2, z);
      add("primary", c, V(s * 1.5, 2.5, 0));
      // rafter half
      const len = Math.hypot(SPAN / 2, RISE);
      const r = box(len, 0.5, 0.3, "primary");
      r.rotation.z = -s * slope;
      r.position.set((s * SPAN) / 4, EAVE + 0.8 + RISE / 2, z);
      add("primary", r, V(s * 1.5, 2.5, 0));
      // girts (secondary, on long walls)
      if (i === 0)
        [2.6, 5.4].forEach((y) => {
          const g = box(0.14, 0.22, LEN, "secondary");
          g.position.set(x + s * 0.35, y, 0);
          add("secondary", g, V(s * 5, 3, 0));
        });
    });
  }

  // purlins
  for (let k = 1; k <= 6; k++)
    [-1, 1].forEach((s) => {
      const x = s * (SPAN / 2) * (k / 6.5);
      const p = box(0.16, 0.24, LEN + 0.6, "secondary");
      p.position.set(x, roofY(x) + 1.15, 0);
      add("secondary", p, V(0, 6, 0));
    });
  const ridgeP = box(0.18, 0.24, LEN + 0.6, "secondary");
  ridgeP.position.set(0, roofY(0) + 1.15, 0);
  add("secondary", ridgeP, V(0, 6, 0));

  // bracing: roof X in end bays + wall X
  const rod = (a, b, key, ex) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, a.distanceTo(b), 6), M[key]);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
    add(key, m, ex);
  };
  [0, BAYS - 1].forEach((bay) => {
    const za = zAt(bay),
      zb = zAt(bay + 1);
    [-1, 1].forEach((s) => {
      const xa = s * 0.6,
        xb = s * (SPAN / 2 - 0.8);
      rod(V(xa, roofY(xa) + 1.35, za), V(xb, roofY(xb) + 1.35, zb), "bracing", V(0, 9.5, 0));
      rod(V(xb, roofY(xb) + 1.35, za), V(xa, roofY(xa) + 1.35, zb), "bracing", V(0, 9.5, 0));
      const x = (s * SPAN) / 2 + s * 0.2;
      rod(V(x, 1, za), V(x, EAVE, zb), "bracing", V(s * 3.5, 1, 0));
      rod(V(x, EAVE, za), V(x, 1, zb), "bracing", V(s * 3.5, 1, 0));
    });
  });

  // roof sheeting: both slopes, with ribs
  [-1, 1].forEach((s) => {
    const w = Math.hypot(SPAN / 2, RISE) + 0.6;
    const sheet = box(w, 0.07, LEN + 1, "roof");
    sheet.rotation.z = -s * slope;
    sheet.position.set((s * SPAN) / 4, EAVE + 1.45 + RISE / 2, 0);
    add("roof", sheet, V(0, 13, 0));
    for (let k = 0; k < 14; k++) {
      const rib = box(0.07, 0.12, LEN + 1, "roof");
      rib.position.set((k / 13 - 0.5) * (w - 0.6), 0.08, 0);
      sheet.add(rib);
    }
  });

  // wall cladding: both long walls (lower 3/4) + rear gable
  [-1, 1].forEach((s) => {
    const wall = box(0.08, EAVE - 0.2, LEN, "wall");
    wall.position.set(s * (SPAN / 2 + 0.6), EAVE / 2 + 0.6, 0);
    add("wall", wall, V(s * 9, 0, 0));
    for (let k = 0; k < 24; k++) {
      const rib = box(0.1, EAVE - 0.2, 0.08, "wall");
      rib.position.set(s * 0.06, 0, (k / 23 - 0.5) * (LEN - 0.4));
      wall.add(rib);
    }
  });
  const gable = new THREE.Shape();
  gable.moveTo(-SPAN / 2, 0);
  gable.lineTo(SPAN / 2, 0);
  gable.lineTo(SPAN / 2, EAVE);
  gable.lineTo(0, EAVE + RISE);
  gable.lineTo(-SPAN / 2, EAVE);
  gable.closePath();
  const gm = new THREE.Mesh(new THREE.ShapeGeometry(gable), M.wall);
  gm.position.set(0, 0.6, -LEN / 2 - 0.6);
  add("wall", gm, V(0, 0, -8));

  // accessories: ridge vents, gutters, downpipes, front rolling shutter, skylights
  for (let k = 0; k < 4; k++) {
    const v = box(1.2, 0.8, 2.4, "accessories");
    v.position.set(0, roofY(0) + 1.9, -LEN / 2 + 4.5 + k * 9);
    add("accessories", v, V(0, 18, 0));
  }
  [-1, 1].forEach((s) => {
    const g = box(0.5, 0.4, LEN + 1, "accessories");
    g.position.set(s * (SPAN / 2 + 0.9), EAVE + 0.9, 0);
    add("accessories", g, V(s * 4, 12, 0));
    [-LEN / 2 + 0.5, LEN / 2 - 0.5].forEach((z) => {
      const dp = box(0.22, EAVE + 0.4, 0.22, "accessories");
      dp.position.set(s * (SPAN / 2 + 1.0), (EAVE + 0.4) / 2 + 0.5, z);
      add("accessories", dp, V(s * 12, 0, 0));
    });
  });
  const shutter = box(5, 5.5, 0.15, "accessories");
  shutter.position.set(0, 3.4, LEN / 2 + 0.3);
  add("accessories", shutter, V(0, 0, 9));
  for (let k = 0; k < 10; k++) {
    const slat = box(5, 0.06, 0.2, "accessories");
    slat.position.set(0, -2.6 + k * 0.55, 0.05);
    shutter.add(slat);
  }

  // label anchors (centre of each system, in assembled position) + their explode dir
  const anchors = {
    foundation: { p: V(SPAN / 2, 0.6, LEN / 2), ex: V(0, -1.5, 0) },
    primary: { p: V(-SPAN / 2, EAVE * 0.6, LEN / 2), ex: V(-1.5, 2.5, 0) },
    secondary: { p: V(SPAN / 4, roofY(SPAN / 4) + 1.2, LEN / 2), ex: V(0, 6, 0) },
    bracing: { p: V(-SPAN / 4, roofY(SPAN / 4) + 1.3, zAt(BAYS - 1) + BAY / 2), ex: V(0, 9.5, 0) },
    roof: { p: V(-SPAN / 4, roofY(SPAN / 4) + 1.5, 0), ex: V(0, 13, 0) },
    wall: { p: V(SPAN / 2 + 0.6, EAVE * 0.45, 4), ex: V(9, 0, 0) },
    accessories: { p: V(0, roofY(0) + 2.4, -LEN / 2 + 13.5), ex: V(0, 18, 0) },
  };

  const setExplode = (e) => {
    SYSTEM_KEYS.forEach((k) =>
      systems[k].children.forEach((m) => {
        m.position.copy(m.userData.base).addScaledVector(m.userData.ex, e);
      }),
    );
  };

  const glow = new THREE.Color(0x8a96a6);
  const black = new THREE.Color(0x000000);
  const setFocus = (key) => {
    SYSTEM_KEYS.forEach((k) => {
      const m = M[k];
      const on = !key || key === k;
      m.opacity = on ? 1 : 0.12;
      m.depthWrite = on;
      m.emissive.copy(key === k ? glow : black);
      m.emissiveIntensity = key === k ? 0.55 : 0;
      m.needsUpdate = true;
    });
  };

  const dispose = () => {
    group.traverse((o) => o.geometry && o.geometry.dispose());
    Object.values(M).forEach((m) => m.dispose());
    slab.material.dispose();
    grid.material.dispose();
  };

  return { group, systems, setExplode, setFocus, anchors, dispose, size: { SPAN, LEN, EAVE } };
}

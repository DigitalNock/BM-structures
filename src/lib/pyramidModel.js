/**
 * Procedural 3D pyramid structure (like the silver meditation pyramids BMSES builds).
 * createPyramidModel(THREE) → { group, update(P), dispose() }
 *
 * P (0 → 1) is the build progress:
 *   0.00 – 0.20  blueprint: base plan and grid drawn on the plinth
 *   0.12 – 0.45  steel frame: hip members + rafters rise to the apex (blueprint lines)
 *   0.40 – 0.62  purlins: horizontal rings climb the faces
 *   0.60 – 0.92  roof sheeting: silver corrugated sheets fill each face bottom → top
 *   0.82 – 1.00  finishing: entrance portal, steps, ridge trims; blueprint lines fade back
 * A bright "scan" ring marks the level being built.
 */
export const PYRAMID = { BASE: 44, HEIGHT: 28, PLINTH: 0.8 };

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const stage = (P, start, dur) => ease(clamp01((P - start) / dur));

/* corrugated sheet texture: vertical ribs */
function sheetTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 8;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 64, 0);
  grad.addColorStop(0, "#dfe3e8");
  grad.addColorStop(1, "#d3d8de");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 8);
  for (let x = 0; x < 64; x += 8) {
    g.fillStyle = "#9aa3ae";
    g.fillRect(x, 0, 1.4, 8);
    g.fillStyle = "#f6f8fa";
    g.fillRect(x + 1.6, 0, 1, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function createPyramidModel(THREE) {
  const { BASE, HEIGHT, PLINTH } = PYRAMID;
  const H = BASE / 2;
  const y0 = PLINTH;
  const TOP = y0 + HEIGHT;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const apex = V(0, TOP, 0);
  const corners = [V(-H, y0, H), V(H, y0, H), V(H, y0, -H), V(-H, y0, -H)]; // front-left, front-right, back-right, back-left

  // clipping planes: everything below the plane's height is shown
  const frameClip = new THREE.Plane(new THREE.Vector3(0, -1, 0), y0);
  const purlinClip = new THREE.Plane(new THREE.Vector3(0, -1, 0), y0);
  const sheetClip = new THREE.Plane(new THREE.Vector3(0, -1, 0), y0);

  const tex = sheetTexture(THREE);
  tex.repeat.set(12, 1);

  const M = {
    plinth: new THREE.MeshStandardMaterial({ color: 0x5c6470, roughness: 0.92 }),
    slab: new THREE.MeshStandardMaterial({ color: 0x323943, roughness: 0.95 }),
    sheet: new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, metalness: 0.5, roughness: 0.34, side: THREE.DoubleSide, clippingPlanes: [sheetClip] }),
    trim: new THREE.MeshStandardMaterial({ color: 0xf1f3f6, metalness: 0.6, roughness: 0.3, clippingPlanes: [sheetClip] }),
    stone: new THREE.MeshStandardMaterial({ color: 0x8c7358, roughness: 0.85 }),
    door: new THREE.MeshStandardMaterial({ color: 0x14171b, roughness: 0.9 }),
    step: new THREE.MeshStandardMaterial({ color: 0x9aa2ad, roughness: 0.9 }),
    plan: new THREE.LineBasicMaterial({ color: 0xa9b3c0, transparent: true, opacity: 0 }),
    frame: new THREE.LineBasicMaterial({ color: 0xe4e8ed, transparent: true, opacity: 0.95, clippingPlanes: [frameClip] }),
    purlin: new THREE.LineBasicMaterial({ color: 0xc9d0d9, transparent: true, opacity: 0.75, clippingPlanes: [purlinClip] }),
    scan: new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }),
  };

  const group = new THREE.Group();
  const segs = (pairs, mat) => {
    const pts = [];
    pairs.forEach(([a, b]) => pts.push(a, b));
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), mat);
    group.add(l);
    return l;
  };

  // site: ground slab, grid and plinth
  const slab = new THREE.Mesh(new THREE.BoxGeometry(BASE + 30, 0.3, BASE + 40), M.slab);
  slab.position.set(0, -0.15, 6);
  group.add(slab);
  const grid = new THREE.GridHelper(220, 110, 0x8a96a6, 0x3d4551);
  grid.position.y = -0.31;
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  group.add(grid);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(BASE + 3, PLINTH, BASE + 3), M.plinth);
  plinth.position.y = PLINTH / 2;
  group.add(plinth);

  /* ---------- 1 · blueprint plan on the plinth (drawn progressively) ---------- */
  const yP = y0 + 0.03;
  const planPairs = [];
  for (let i = 0; i < 4; i++) planPairs.push([V(corners[i].x, yP, corners[i].z), V(corners[(i + 1) % 4].x, yP, corners[(i + 1) % 4].z)]);
  planPairs.push([V(-H, yP, H), V(H, yP, -H)], [V(H, yP, H), V(-H, yP, -H)]);
  for (let k = 1; k < 6; k++) {
    const s = H * (k / 6);
    planPairs.push([V(-s, yP, s), V(s, yP, s)], [V(s, yP, s), V(s, yP, -s)], [V(s, yP, -s), V(-s, yP, -s)], [V(-s, yP, -s), V(-s, yP, s)]);
  }
  const plan = segs(planPairs, M.plan);
  const planCount = planPairs.length * 2;

  /* ---------- 2 · steel frame: hips + rafters (blueprint lines, rise to apex) ---------- */
  const framePairs = [];
  corners.forEach((c) => framePairs.push([c, apex]));
  const RAFTERS = 9;
  for (let i = 0; i < 4; i++) {
    const a = corners[i],
      b = corners[(i + 1) % 4];
    for (let r = 1; r < RAFTERS; r++) {
      const t = r / RAFTERS;
      framePairs.push([V(a.x + (b.x - a.x) * t, y0, a.z + (b.z - a.z) * t), apex]);
    }
  }
  segs(framePairs, M.frame);

  /* ---------- 3 · purlins: horizontal rings up the faces ---------- */
  const purlinPairs = [];
  const RINGS = 12;
  for (let k = 1; k < RINGS; k++) {
    const y = y0 + (HEIGHT * k) / RINGS;
    const s = H * (1 - k / RINGS);
    const r = [V(-s, y, s), V(s, y, s), V(s, y, -s), V(-s, y, -s)];
    for (let i = 0; i < 4; i++) purlinPairs.push([r[i], r[(i + 1) % 4]]);
  }
  segs(purlinPairs, M.purlin);

  /* ---------- 4 · roof sheets: one textured triangle per face ---------- */
  for (let i = 0; i < 4; i++) {
    const a = corners[i],
      b = corners[(i + 1) % 4];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([a.x, a.y, a.z, b.x, b.y, b.z, apex.x, apex.y, apex.z], 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
    g.computeVertexNormals();
    group.add(new THREE.Mesh(g, M.sheet));
  }
  // ridge / hip trims
  corners.forEach((c) => {
    const len = c.distanceTo(apex);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 6), M.trim);
    m.position.copy(c).add(apex).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), apex.clone().sub(c).normalize());
    group.add(m);
  });
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.4, 4), M.trim);
  cap.position.set(0, TOP + 0.4, 0);
  cap.rotation.y = Math.PI / 4;
  group.add(cap);

  /* ---------- 5 · finishing: entrance portal + steps on the front face ---------- */
  const fin = new THREE.Group();
  const portal = new THREE.Mesh(new THREE.BoxGeometry(8, 5.6, 6), M.stone);
  portal.position.set(0, y0 + 2.8, H - 0.8);
  const door = new THREE.Mesh(new THREE.BoxGeometry(5, 4.4, 0.2), M.door);
  door.position.set(0, y0 + 2.2, H + 2.25);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.6, 6.4), M.stone);
  lintel.position.set(0, y0 + 5.9, H - 0.8);
  fin.add(portal, door, lintel);
  for (let s = 0; s < 3; s++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(9 - s * 0.6, 0.27, 1.6), M.step);
    st.position.set(0, (PLINTH * (3 - s)) / 3 - 0.135, H + 2.2 + (2 - s) * 1.5 + 1.5);
    fin.add(st);
  }
  // low vents at the base of each face
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    [-14, 14].forEach((x) => {
      const v = new THREE.Mesh(new THREE.BoxGeometry(3, 0.9, 0.3), M.door);
      v.position.set(Math.cos(ang) * x + Math.sin(ang) * (H - 0.4), y0 + 0.5, -Math.sin(ang) * x + Math.cos(ang) * (H - 0.4));
      v.rotation.y = ang;
      fin.add(v);
    });
  }
  group.add(fin);

  /* scan ring that follows the level being built */
  const scan = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([V(-1, 0, 1), V(1, 0, 1), V(1, 0, -1), V(-1, 0, -1)]), M.scan);
  group.add(scan);
  const placeScan = (y) => {
    const s = Math.max(0.01, H * (1 - (y - y0) / HEIGHT)) + 0.25;
    scan.position.y = y;
    scan.scale.set(s, 1, s);
  };

  /* ---------- progress ---------- */
  const update = (P) => {
    const p1 = stage(P, 0, 0.2);
    const p2 = stage(P, 0.12, 0.33);
    const p3 = stage(P, 0.4, 0.22);
    const p4 = stage(P, 0.6, 0.32);
    const p5 = stage(P, 0.82, 0.18);

    plan.geometry.setDrawRange(0, Math.floor(planCount * p1 / 2) * 2);
    M.plan.opacity = 0.9 * p1 * (1 - 0.65 * p5);

    frameClip.constant = y0 + (HEIGHT + 1) * p2;
    purlinClip.constant = y0 + (HEIGHT + 1) * p3;
    sheetClip.constant = p4 <= 0 ? -10 : y0 + (HEIGHT + 2) * p4;

    // blueprint lines fade back once the sheets are on
    M.frame.opacity = 0.95 * (1 - 0.8 * p5);
    M.purlin.opacity = 0.75 * (1 - 0.85 * p5);

    // scan ring: follows the frame, then the sheeting
    const building = P > 0.12 && P < 0.93;
    const yScan = P < 0.6 ? Math.max(frameClip.constant, purlinClip.constant) : sheetClip.constant;
    M.scan.opacity = building ? 0.9 : 0;
    placeScan(Math.min(TOP, Math.max(y0 + 0.05, yScan)));

    fin.visible = p5 > 0.001;
    fin.scale.set(1, Math.max(0.001, p5), 1);
    cap.visible = p4 > 0.98;
  };

  const dispose = () => {
    group.traverse((o) => o.geometry && o.geometry.dispose());
    Object.values(M).forEach((m) => m.dispose());
    grid.material.dispose();
    tex.dispose();
  };

  update(0);
  return { group, update, dispose };
}

import React, { useMemo } from "react";

/**
 * PebSketch: a parametric engineering-style line drawing of a PEB.
 * Used by Solutions, Anatomy, Estimator and Projects, so every
 * illustration on the site shares one visual language.
 *
 * props
 *  spans      number of gables side by side (1 = clear span)
 *  bays       number of bays along the length
 *  eave       eave height as a fraction of one span (0.4 – 0.8)
 *  crane      draw crane runway + girder
 *  canopy     side canopy over the dock
 *  insulated  PUF panel cladding
 *  glazed     glass front
 *  openSides  no wall cladding (canopy / shed)
 *  highlight  one of: primary | secondary | roof | wall | bracing | foundation | accessories
 *  dims       show span / eave dimension lines
 *  tone       "dark" (on navy) or "light" (on white)
 */
const PROJ = { dx: 0.62, dy: 0.36 };
const p = (x, y, z) => [x + z * PROJ.dx, -y - z * PROJ.dy];
const r1 = (n) => Math.round(n * 10) / 10;

function build({ spans, bays, eave, crane, canopy, insulated, glazed, openSides }) {
  const w = 100;
  const W = spans * w;
  const H = w * eave;
  const R = w * 0.16; // ridge rise (exaggerated for readability)
  const L = 34 * bays;
  const zs = Array.from({ length: bays + 1 }, (_, i) => (i * L) / bays);
  const G = { foundation: [], primary: [], secondary: [], roof: [], wall: [], bracing: [], accessories: [], crane: [], fills: [] };
  const seg = (g, a, b, extra) => G[g].push({ a, b, ...extra });

  const roofY = (x) => {
    const k = Math.min(spans - 1, Math.floor(x / w));
    const t = (x - k * w) / w;
    return H + R * (1 - Math.abs(t - 0.5) * 2);
  };

  zs.forEach((z, i) => {
    const front = i === 0;
    // columns (outer + internal)
    for (let k = 0; k <= spans; k++) {
      const x = k * w;
      seg("primary", p(x, 0, z), p(x, H, z), { w: front ? 2.2 : 1.3 });
      // footings
      const [fx, fy] = p(x, 0, z);
      G.foundation.push({ rect: [fx - 4, fy - 1, 8, 5] });
    }
    // rafters
    for (let k = 0; k < spans; k++) {
      const x0 = k * w;
      seg("primary", p(x0, H, z), p(x0 + w / 2, H + R, z), { w: front ? 2.2 : 1.3 });
      seg("primary", p(x0 + w / 2, H + R, z), p(x0 + w, H, z), { w: front ? 2.2 : 1.3 });
    }
  });

  // ground + eave + ridge lines along the length
  seg("foundation", p(0, 0, 0), p(0, 0, L));
  seg("foundation", p(W, 0, 0), p(W, 0, L));
  seg("primary", p(0, H, 0), p(0, H, L), { w: 1.1 });
  seg("primary", p(W, H, 0), p(W, H, L), { w: 1.1 });
  for (let k = 0; k < spans; k++) seg("primary", p(k * w + w / 2, H + R, 0), p(k * w + w / 2, H + R, L), { w: 1.1 });
  for (let k = 1; k < spans; k++) seg("primary", p(k * w, H, 0), p(k * w, H, L), { w: 0.9 });

  // purlins on every roof slope
  for (let k = 0; k < spans; k++) {
    [0.2, 0.4, 0.6, 0.8].forEach((t) => {
      [k * w + (w / 2) * t, k * w + w / 2 + (w / 2) * t].forEach((x) => {
        seg("secondary", p(x, roofY(x), 0), p(x, roofY(x), L), { w: 0.7 });
      });
    });
  }
  // girts on the visible (right) wall
  [0.33, 0.66].forEach((t) => seg("secondary", p(W, H * t, 0), p(W, H * t, L), { w: 0.7 }));

  // roof sheeting on the rear part
  const z0 = L * 0.48;
  for (let k = 0; k < spans; k++) {
    const a = k * w,
      m = a + w / 2,
      b = a + w;
    [[a, m], [m, b]].forEach(([x1, x2]) => {
      G.fills.push({ g: "roof", pts: [p(x1, roofY(x1), z0), p(x2, roofY(x2), z0), p(x2, roofY(x2), L), p(x1, roofY(x1), L)] });
      for (let s = 0; s <= 8; s++) {
        const x = x1 + ((x2 - x1) * s) / 8;
        seg("roof", p(x, roofY(x), z0), p(x, roofY(x), L), { w: 0.5 });
      }
    });
  }

  // wall cladding on the right wall
  if (!openSides) {
    const cz = L * (glazed ? 0.55 : 0.34);
    G.fills.push({ g: "wall", pts: [p(W, 0, cz), p(W, H, cz), p(W, H, L), p(W, 0, L)] });
    const n = 14;
    for (let s = 0; s <= n; s++) {
      const z = cz + ((L - cz) * s) / n;
      seg("wall", p(W, 0, z), p(W, H, z), { w: 0.5 });
    }
    if (insulated) [0.25, 0.5, 0.75].forEach((t) => seg("wall", p(W, H * t, cz), p(W, H * t, L), { w: 0.9 }));
    // rolling shutter on the front gable
    const sx = W * 0.5 - 14;
    G.accessories.push({ poly: [p(sx, 0, 0), p(sx, H * 0.55, 0), p(sx + 28, H * 0.55, 0), p(sx + 28, 0, 0)] });
    for (let s = 1; s < 6; s++) seg("accessories", p(sx, (H * 0.55 * s) / 6, 0), p(sx + 28, (H * 0.55 * s) / 6, 0), { w: 0.5 });
  }

  // glazed frontage
  if (glazed) {
    G.fills.push({ g: "wall", pts: [p(0, 0, 0), p(0, H * 0.8, 0), p(W, H * 0.8, 0), p(W, 0, 0)], glass: true });
    for (let s = 1; s < 6; s++) seg("wall", p((W * s) / 6, 0, 0), p((W * s) / 6, H * 0.8, 0), { w: 0.6 });
    seg("wall", p(0, H * 0.4, 0), p(W, H * 0.4, 0), { w: 0.6 });
  }

  // X-bracing in the second bay: roof + wall
  if (bays > 2) {
    const za = zs[1],
      zb = zs[2];
    const xa = w * 0.06,
      xb = w * 0.44;
    seg("bracing", p(xa, roofY(xa), za), p(xb, roofY(xb), zb), { w: 0.9 });
    seg("bracing", p(xb, roofY(xb), za), p(xa, roofY(xa), zb), { w: 0.9 });
    seg("bracing", p(W, 0, za), p(W, H, zb), { w: 0.9 });
    seg("bracing", p(W, H, za), p(W, 0, zb), { w: 0.9 });
  }

  // ridge ventilators + gutter
  for (let k = 0; k < spans; k++) {
    [0.3, 0.6, 0.85].forEach((t) => {
      const [vx, vy] = p(k * w + w / 2, H + R, L * t);
      G.accessories.push({ rect: [vx - 4, vy - 7, 8, 7] });
    });
  }
  seg("accessories", p(W + 2, H - 1, 0), p(W + 2, H - 1, L), { w: 1.2 });

  // crane runway + girder
  if (crane) {
    const cy = H * 0.72;
    seg("crane", p(6, cy, 0), p(6, cy, L), { w: 1.4 });
    seg("crane", p(W - 6, cy, 0), p(W - 6, cy, L), { w: 1.4 });
    const zc = L * 0.42;
    seg("crane", p(6, cy + 3, zc), p(W - 6, cy + 3, zc), { w: 2.4 });
    seg("crane", p(W * 0.45, cy + 3, zc), p(W * 0.45, cy - 22, zc), { w: 0.8 });
    const [hx, hy] = p(W * 0.45, cy - 22, zc);
    G.crane.push({ rect: [hx - 3, hy, 6, 5] });
  }

  // dock canopy on the right wall
  if (canopy) {
    const cy = H * 0.58,
      za = L * 0.18,
      zb = L * 0.82,
      out = 22;
    G.fills.push({ g: "accessories", pts: [p(W, cy, za), p(W + out, cy - 5, za), p(W + out, cy - 5, zb), p(W, cy, zb)] });
    seg("accessories", p(W, cy, za), p(W + out, cy - 5, za), { w: 1 });
    seg("accessories", p(W, cy, zb), p(W + out, cy - 5, zb), { w: 1 });
    seg("accessories", p(W + out, cy - 5, za), p(W + out, cy - 5, zb), { w: 1 });
  }

  const dims = {
    span: [p(0, -14, 0), p(W, -14, 0)],
    eave: [p(-14, 0, 0), p(-14, H, 0)],
  };
  return { G, dims, spans };
}

const ORDER = ["fills", "foundation", "wall", "roof", "secondary", "bracing", "crane", "primary", "accessories"];

export default function PebSketch({
  spans = 1,
  bays = 6,
  eave = 0.6,
  crane = false,
  canopy = false,
  insulated = false,
  glazed = false,
  openSides = false,
  highlight = null,
  dims = false,
  spanLabel,
  eaveLabel,
  tone = "light",
  className = "",
  title = "Pre-engineered building drawing",
}) {
  const { G, dims: D } = useMemo(
    () => build({ spans, bays, eave, crane, canopy, insulated, glazed, openSides }),
    [spans, bays, eave, crane, canopy, insulated, glazed, openSides],
  );

  // bounds
  const all = [];
  Object.values(G).forEach((arr) =>
    arr.forEach((s) => {
      if (s.a) all.push(s.a, s.b);
      if (s.pts) all.push(...s.pts);
      if (s.poly) all.push(...s.poly);
      if (s.rect) all.push([s.rect[0], s.rect[1]], [s.rect[0] + s.rect[2], s.rect[1] + s.rect[3]]);
    }),
  );
  if (dims) all.push(...D.span, ...D.eave);
  const xs = all.map((q) => q[0]),
    ys = all.map((q) => q[1]);
  const pad = dims ? 26 : 12;
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2].map(r1);

  const C =
    tone === "dark"
      ? { line: "#c9d0d9", faint: "#a9b3c0", fill: "rgba(169,179,192,.10)", glass: "rgba(169,179,192,.22)", hi: "#ffffff", dim: "#a9b3c0" }
      : { line: "#282e36", faint: "#6b7787", fill: "rgba(126,138,154,.07)", glass: "rgba(126,138,154,.16)", hi: "#3653a3", dim: "#7e8a9a" };

  const groupStyle = (g) => {
    const key = g === "crane" ? "primary" : g;
    const isHi = highlight && key === highlight;
    const faded = highlight && !isHi;
    return {
      stroke: isHi ? C.hi : g === "secondary" || g === "roof" || g === "wall" ? C.faint : C.line,
      opacity: faded ? 0.18 : 1,
      transition: "opacity .35s ease, stroke .35s ease",
      mult: isHi ? 1.9 : 1,
    };
  };

  return (
    <svg viewBox={vb.join(" ")} className={className} role="img" aria-label={title} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {ORDER.map((g) => {
        if (g === "fills") {
          return (
            <g key="fills">
              {G.fills.map((f, i) => {
                const st = groupStyle(f.g);
                const hi = highlight && f.g === highlight;
                return (
                  <polygon
                    key={i}
                    data-g={f.g}
                    points={f.pts.map((q) => q.map(r1).join(",")).join(" ")}
                    fill={hi ? (tone === "dark" ? "rgba(255,255,255,.16)" : "rgba(126,138,154,.18)") : f.glass ? C.glass : C.fill}
                    stroke="none"
                    style={{ opacity: st.opacity, transition: "opacity .35s, fill .35s" }}
                  />
                );
              })}
            </g>
          );
        }
        const st = groupStyle(g);
        return (
          <g key={g} data-g={g} stroke={st.stroke} style={{ opacity: st.opacity, transition: st.transition }}>
            {G[g].map((s, i) => {
              if (s.rect)
                return <rect key={i} className="sk-line" pathLength="1" x={r1(s.rect[0])} y={r1(s.rect[1])} width={s.rect[2]} height={s.rect[3]} strokeWidth={0.9 * st.mult} fill={g === "foundation" ? C.fill : "none"} />;
              if (s.poly)
                return <polygon key={i} className="sk-line" pathLength="1" points={s.poly.map((q) => q.map(r1).join(",")).join(" ")} strokeWidth={0.9 * st.mult} />;
              return (
                <path
                  key={i}
                  className="sk-line"
                  pathLength="1"
                  d={`M${r1(s.a[0])} ${r1(s.a[1])}L${r1(s.b[0])} ${r1(s.b[1])}`}
                  strokeWidth={(s.w || 1) * st.mult}
                />
              );
            })}
          </g>
        );
      })}

      {dims && (
        <g stroke={C.dim} fill={C.dim} style={{ opacity: highlight ? 0.4 : 1 }}>
          {[D.span, D.eave].map((d, i) => (
            <g key={i}>
              <path d={`M${r1(d[0][0])} ${r1(d[0][1])}L${r1(d[1][0])} ${r1(d[1][1])}`} strokeWidth="0.7" strokeDasharray="3 2" />
              {d.map((q, j) => (
                <circle key={j} cx={r1(q[0])} cy={r1(q[1])} r="1.6" stroke="none" />
              ))}
            </g>
          ))}
          <text x={r1((D.span[0][0] + D.span[1][0]) / 2)} y={r1(D.span[0][1] + 11)} fontSize="8" textAnchor="middle" stroke="none" fontFamily="JetBrains Mono, monospace" letterSpacing=".08em">
            {spanLabel || "SPAN"}
          </text>
          <text
            x={r1(D.eave[0][0] - 6)}
            y={r1((D.eave[0][1] + D.eave[1][1]) / 2)}
            fontSize="8"
            textAnchor="middle"
            stroke="none"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing=".08em"
            transform={`rotate(-90 ${r1(D.eave[0][0] - 6)} ${r1((D.eave[0][1] + D.eave[1][1]) / 2)})`}
          >
            {eaveLabel || "EAVE"}
          </text>
        </g>
      )}
    </svg>
  );
}

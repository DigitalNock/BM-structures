import React, { useEffect, useRef, useState } from "react";
import PebSketch from "./PebSketch";

/**
 * three.js view for the Anatomy section.
 * Reads view.current every frame: { explode, orbit, height, radius, targetY }
 * focus      system key to highlight (null = whole building)
 * onSelect   called with a system key when a part is clicked
 * pins       ref object { [key]: HTMLElement } → hotspot badges that are
 *            moved to follow their part on screen
 */
export default function AnatomyScene({ view, focus, onSelect, pins, className = "" }) {
  const mount = useRef(null);
  const api = useRef(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api.current && api.current.setFocus(focus);
  }, [focus, ready]);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const el = mount.current;

    Promise.all([import("three"), import("../../lib/anatomyModel")])
      .then(([THREE, { createAnatomyModel, SYSTEM_KEYS }]) => {
        if (disposed || !el) return;
        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x1f242b, 110, 220);
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 500);
        scene.add(new THREE.HemisphereLight(0xe4e8ed, 0x1f242b, 1.3));
        const sun = new THREE.DirectionalLight(0xffffff, 2.2);
        sun.position.set(30, 45, 25);
        scene.add(sun);
        const rim = new THREE.DirectionalLight(0xa9b3c0, 1.2);
        rim.position.set(-35, 15, -30);
        scene.add(rim);

        const model = createAnatomyModel(THREE);
        scene.add(model.group);
        api.current = model;
        model.setFocus(focus);

        let W = 1,
          H = 1;
        const resize = () => {
          W = el.clientWidth || 1;
          H = el.clientHeight || 1;
          renderer.setSize(W, H, false);
          camera.aspect = W / H;
          camera.fov = W < 640 ? 42 : 32;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        // drag to orbit (with inertia) + click to pick a system
        let drag = 0,
          vel = 0,
          down = false,
          lastX = 0,
          startX = 0,
          startY = 0;
        const onDown = (e) => {
          down = true;
          lastX = startX = e.clientX;
          startY = e.clientY;
          el.style.cursor = "grabbing";
        };
        const onMove = (e) => {
          if (!down) return;
          const dx = e.clientX - lastX;
          lastX = e.clientX;
          vel = dx * 0.006;
          drag -= vel;
        };
        const ray = new THREE.Raycaster();
        const ndc = new THREE.Vector2();
        const onUp = (e) => {
          if (!down) return;
          down = false;
          el.style.cursor = "grab";
          if (Math.hypot(e.clientX - startX, e.clientY - startY) > 5) return; // it was a drag
          const r = el.getBoundingClientRect();
          ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
          ray.setFromCamera(ndc, camera);
          const hit = ray.intersectObjects(SYSTEM_KEYS.map((k) => model.systems[k]), true)[0];
          if (hit) {
            let o = hit.object;
            while (o && !SYSTEM_KEYS.includes(o.name)) o = o.parent;
            if (o) selectRef.current && selectRef.current(o.name);
          }
        };
        el.style.cursor = "grab";
        el.addEventListener("pointerdown", onDown);
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", () => (down = false));

        let visible = false;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(el);

        const target = new THREE.Vector3();
        const tmp = new THREE.Vector3();
        let lastE = -1,
          raf;
        const tick = () => {
          raf = requestAnimationFrame(tick);
          if (!visible) return;
          const v = view.current;
          if (!down && Math.abs(vel) > 0.0001) {
            drag -= vel;
            vel *= 0.94;
          }
          if (v.explode !== lastE) {
            model.setExplode(v.explode);
            lastE = v.explode;
          }
          const orbit = v.orbit + drag;
          const radius = W < 640 ? v.radius * 1.25 : v.radius;
          camera.position.set(Math.sin(orbit) * radius, v.height + v.explode * 4, Math.cos(orbit) * radius);
          target.set(0, (v.targetY ?? 4) + v.explode * 4, 0);
          camera.lookAt(target);
          renderer.render(scene, camera);

          // move hotspot badges onto their parts
          if (pins && pins.current) {
            SYSTEM_KEYS.forEach((k) => {
              const pin = pins.current[k];
              if (!pin) return;
              const a = model.anchors[k];
              tmp.copy(a.p).addScaledVector(a.ex, v.explode).project(camera);
              const x = (tmp.x * 0.5 + 0.5) * W,
                y = (-tmp.y * 0.5 + 0.5) * H;
              const off = tmp.z > 1 || x < 0 || x > W || y < 0 || y > H;
              pin.style.transform = `translate(${x}px, ${y}px)`;
              pin.style.opacity = off ? "0" : "";
            });
          }
        };
        raf = requestAnimationFrame(tick);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          el.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          model.dispose();
          renderer.dispose();
          renderer.domElement.remove();
          api.current = null;
        };
      })
      .catch(() => {});

    return () => {
      disposed = true;
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={className}>
      {!ready && (
        <div className="absolute inset-0 grid place-items-center p-8">
          <PebSketch spans={1} bays={7} eave={0.62} highlight={focus} tone="dark" className="w-full max-w-xl" />
        </div>
      )}
      <div ref={mount} className="absolute inset-0" />
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
import PebSketch from "./PebSketch";

/**
 * Renders the 3D PEB. Everything it shows is read every frame from
 * `view.current`, so GSAP can animate the camera and build progress:
 *
 *   view.current = { P, orbit, radius, height, targetX, targetY, targetZ, fov, offsetX }
 *
 * draggable → visitors can spin the building with mouse / finger.
 * onFrame(view) → called every frame (for HUD counters).
 * modelType → "peb" (default) or "pyramid" (lib/pyramidModel.js).
 * view.current.paused = true → stops drawing (used when the canvas is hidden).
 */
export default function PebCanvas({ view, draggable = false, className = "", onFrame, modelOptions, fallbackLabel = "24.0 M", modelType = "peb" }) {
  const mount = useRef(null);
  const [ready, setReady] = useState(false);
  const frameCb = useRef(onFrame);
  frameCb.current = onFrame;

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const el = mount.current;

    const loadModel = modelType === "pyramid" ? import("../../lib/pyramidModel") : import("../../lib/pebModel");
    Promise.all([import("three"), loadModel])
      .then(([THREE, mod]) => {
        const createModel = modelType === "pyramid" ? mod.createPyramidModel : mod.createPebModel;
        if (disposed || !el) return;
        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        } catch {
          return;
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.localClippingEnabled = true; // pyramid build uses clipping planes
        renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x1f242b, 140, 280);
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 500);
        const target = new THREE.Vector3();

        scene.add(new THREE.HemisphereLight(0xe4e8ed, 0x1f242b, 1.25));
        const sun = new THREE.DirectionalLight(0xffffff, 2.3);
        sun.position.set(30, 40, 22);
        scene.add(sun);
        const rim = new THREE.DirectionalLight(0xa9b3c0, 1.1);
        rim.position.set(-30, 12, -30);
        scene.add(rim);

        const model = createModel(THREE, modelOptions);
        scene.add(model.group);

        let W = 1,
          H = 1;
        const resize = () => {
          W = el.clientWidth || 1;
          H = el.clientHeight || 1;
          renderer.setSize(W, H, false);
          camera.aspect = W / H;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        // pointer: parallax + optional drag-to-rotate with inertia
        const ptr = { x: 0, y: 0 };
        let drag = 0,
          vel = 0,
          down = false,
          lastX = 0;
        const onMove = (e) => {
          ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
          ptr.y = (e.clientY / window.innerHeight) * 2 - 1;
          if (down) {
            const dx = e.clientX - lastX;
            lastX = e.clientX;
            vel = dx * 0.006;
            drag -= vel;
          }
        };
        const onDown = (e) => {
          down = true;
          lastX = e.clientX;
          el.style.cursor = "grabbing";
        };
        const onUp = () => {
          down = false;
          el.style.cursor = draggable ? "grab" : "";
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        if (draggable) {
          el.style.cursor = "grab";
          el.addEventListener("pointerdown", onDown);
          window.addEventListener("pointerup", onUp);
          window.addEventListener("pointercancel", onUp);
        }

        let visible = false;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 });
        io.observe(el);

        let lastP = -1,
          raf;
        const tick = () => {
          raf = requestAnimationFrame(tick);
          const v = view.current;
          if (!visible || v.paused) return;
          if (!down && Math.abs(vel) > 0.0001) {
            drag -= vel;
            vel *= 0.94;
          }
          if (v.P !== lastP) {
            model.update(v.P);
            lastP = v.P;
          }
          const fov = W < 640 ? (v.fovMobile ?? 40) : (v.fov ?? 30);
          if (camera.fov !== fov) {
            camera.fov = fov;
            camera.updateProjectionMatrix();
          }
          const orbit = v.orbit + drag;
          const radius = W < 640 ? (v.radiusMobile ?? v.radius) : v.radius;
          // optional pan: targetX / targetZ move the point the camera looks at
          const tx = v.targetX ?? 0,
            tz = v.targetZ ?? 0;
          camera.position.set(tx + Math.sin(orbit) * radius + ptr.x * 2.5, v.height - ptr.y * 2, tz + Math.cos(orbit) * radius);
          target.set(tx, v.targetY ?? 0, tz);
          camera.lookAt(target);
          const ox = W < 640 ? 0 : (v.offsetX ?? 0) * W;
          camera.setViewOffset(W, H, ox, 0, W, H);
          renderer.render(scene, camera);
          frameCb.current && frameCb.current(v);
        };
        raf = requestAnimationFrame(tick);
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          window.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          model.dispose();
          renderer.dispose();
          renderer.domElement.remove();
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
      {!ready && modelType === "peb" && (
        <div className="absolute inset-0 grid place-items-center p-6">
          <PebSketch spans={1} bays={7} eave={0.58} dims tone="dark" className="w-full max-w-xl" spanLabel={fallbackLabel} eaveLabel="8.0 M" />
        </div>
      )}
      <div ref={mount} className="absolute inset-0" aria-hidden="true" />
    </div>
  );
}

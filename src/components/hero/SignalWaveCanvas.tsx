"use client";

/* SignalWaveCanvas — lightweight GLSL signal-wave mesh for the hero.
 * A low-segment plane is displaced by layered sine waves in the vertex
 * shader; the fragment shader mixes broadcast vermilion into phosphor
 * along the wave crests. Cursor velocity feeds a uniform for a reactive
 * swell. DPR capped at 1.5, full teardown, static fallback when
 * WebGL is unavailable or the user prefers reduced motion.
 */
import { useEffect, useRef, useState } from "react";

const VERT = /* glsl */ `
uniform float uTime;
uniform float uVelocity;
varying vec3 vPos;
varying float vCrest;

float wave(vec2 p, float t) {
  float w = 0.0;
  w += sin(p.x * 1.35 + t * 0.9) * 0.55;
  w += sin(p.y * 1.05 - t * 0.6) * 0.38;
  w += sin((p.x + p.y) * 0.75 + t * 0.35) * 0.30;
  w += sin(distance(p, vec2(0.0)) * 1.6 - t * 1.2) * 0.18;
  return w;
}

void main() {
  vec3 pos = position;
  float t = uTime;
  float w = wave(pos.xy, t);
  // cursor velocity injects a sharper swell
  w += uVelocity * sin(pos.x * 2.2 + t * 2.0) * 0.35;
  pos.z += w * 0.55;
  vCrest = w;
  vPos = pos;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;
uniform float uOpacity;
varying vec3 vPos;
varying float vCrest;

void main() {
  // base: anodized graphite lines on warm carbon
  vec3 carbon = vec3(0.047, 0.047, 0.043);
  vec3 vermilion = vec3(1.0, 0.302, 0.0);
  vec3 phosphor = vec3(0.784, 1.0, 0.0);

  float crest = smoothstep(-0.6, 1.1, vCrest);
  // crests sweep from vermilion toward phosphor
  vec3 line = mix(vermilion, phosphor, smoothstep(0.55, 1.0, crest));
  float alpha = (0.10 + crest * 0.55) * uOpacity;

  vec3 col = mix(carbon, line, alpha);
  gl_FragColor = vec4(col, alpha);
}
`;

export function SignalWaveCanvas({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedRef.current) return; // static fallback markup renders below

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        const width = host.clientWidth || 1;
        const height = host.clientHeight || 1;
        renderer.setSize(width, height);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 60);
        camera.position.set(0, -2.6, 7.2);
        camera.lookAt(0, 0.4, 0);

        const uniforms = {
          uTime: { value: 0 },
          uVelocity: { value: 0 },
          uOpacity: { value: 1 },
        };

        const geometry = new THREE.PlaneGeometry(22, 12, 96, 56);
        const material = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          uniforms,
          transparent: true,
          depthWrite: false,
          wireframe: true,
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = -0.15;
        scene.add(mesh);

        // pointer velocity tracking
        let lastX = 0;
        let lastY = 0;
        let lastT = performance.now();
        let velocity = 0;
        const onPointer = (e: PointerEvent) => {
          const now = performance.now();
          const dt = Math.max(now - lastT, 1);
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          const v = Math.min(Math.sqrt(dx * dx + dy * dy) / dt, 4);
          velocity = velocity * 0.9 + v * 0.1;
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = now;
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

        const onResize = () => {
          if (!host) return;
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        window.addEventListener("resize", onResize);

        let raf = 0;
        const start = performance.now();
        const tick = () => {
          uniforms.uTime.value = (performance.now() - start) / 1000;
          uniforms.uVelocity.value = velocity;
          renderer.render(scene, camera);
          raf = requestAnimationFrame(tick);
        };
        tick();

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("pointermove", onPointer);
          window.removeEventListener("resize", onResize);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          if (renderer.domElement.parentElement === host) {
            host.removeChild(renderer.domElement);
          }
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  if (failed) {
    // Static fallback: layered CSS radial signal field on carbon.
    return (
      <div
        className={className}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "repeating-linear-gradient(0deg, rgba(255,77,0,0.05) 0px, rgba(255,77,0,0.05) 1px, transparent 1px, transparent 42px), radial-gradient(60% 50% at 50% 62%, rgba(255,77,0,0.16), rgba(12,12,11,0) 70%), radial-gradient(40% 35% at 70% 40%, rgba(200,255,0,0.07), rgba(12,12,11,0) 70%)",
        }}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      className={className}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden" }}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Golden dust driven by Three.js. The particles follow the rising wave of the
 * reference, with ambient dust for depth. Rendering is capped, paused offscreen
 * and reduced to a single static frame when prefers-reduced-motion is on.
 */
export function GoldParticles({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let cleanupScene: (() => void) | null = null;

    void (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.className = "block h-full w-full";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      const count =
        window.innerWidth < 640 ? 800 : window.innerWidth < 1024 ? 1300 : 2200;

      const uniforms = {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          uniform float uTime;
          uniform float uPixelRatio;
          attribute float aPhase;
          attribute float aSpeed;
          attribute float aAmp;
          attribute float aSize;
          attribute float aTint;
          attribute float aAlpha;
          varying float vAlpha;
          varying float vTint;

          void main() {
            vec3 p = position;
            float t = uTime;
            p.x += sin(t * aSpeed + aPhase) * aAmp;
            p.y += cos(t * aSpeed * 0.82 + aPhase * 1.3) * aAmp * 0.6;
            p.z += sin(t * aSpeed * 0.55 + aPhase * 0.7) * aAmp * 0.4;

            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = aSize * uPixelRatio * (12.0 / -mv.z);

            vAlpha = aAlpha * (0.62 + 0.38 * sin(t * 0.62 + aPhase));
            vTint = aTint;
          }
        `,
        fragmentShader: `
          varying float vAlpha;
          varying float vTint;

          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            float core = smoothstep(0.5, 0.03, d);
            float halo = smoothstep(0.5, 0.14, d);

            vec3 gold = vec3(0.80, 0.60, 0.31);
            vec3 cream = vec3(1.0, 0.93, 0.78);
            vec3 col = mix(gold, cream, vTint * 0.65 + core * 0.35);

            gl_FragColor = vec4(col, (core * 0.95 + halo * 0.32) * vAlpha);
          }
        `,
      });

      let geometry = new THREE.BufferGeometry();
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);

      // Deterministic layout so the composition stays consistent per load.
      let seed = 7331;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      const build = () => {
        const vFov = (camera.fov * Math.PI) / 180;
        const worldHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
        const worldWidth = worldHeight * camera.aspect;

        const positions = new Float32Array(count * 3);
        const phases = new Float32Array(count);
        const speeds = new Float32Array(count);
        const amps = new Float32Array(count);
        const sizes = new Float32Array(count);
        const tints = new Float32Array(count);
        const alphas = new Float32Array(count);

        for (let i = 0; i < count; i += 1) {
          const wave = random() < 0.8;
          let x: number;
          let y: number;

          if (wave) {
            const t = random();
            x = (t - 0.47) * worldWidth * 1.04;
            y =
              worldHeight *
                (-0.11 + t * 0.4 + Math.sin(t * Math.PI) * 0.05) +
              (random() - 0.5) * worldHeight * 0.04;
          } else {
            x = (random() - 0.5) * worldWidth * 0.94;
            y = (random() - 0.5) * worldHeight * 0.88;
          }

          const z = (random() - 0.5) * (wave ? 2.0 : 3.0);

          positions[i * 3] = x;
          positions[i * 3 + 1] = y;
          positions[i * 3 + 2] = z;
          phases[i] = random() * Math.PI * 2;
          speeds[i] = 0.16 + random() * 0.34;
          amps[i] = 0.025 + random() * 0.06;
          sizes[i] = (wave ? 1.7 : 0.9) + random() * (wave ? 3.1 : 1.8);
          tints[i] = random();
          alphas[i] = (wave ? 0.7 : 0.2) + random() * (wave ? 0.3 : 0.35);
        }

        geometry.dispose();
        geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
        geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
        geometry.setAttribute("aAmp", new THREE.BufferAttribute(amps, 1));
        geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
        geometry.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));
        geometry.setAttribute("aAlpha", new THREE.BufferAttribute(alphas, 1));
        points.geometry = geometry;
      };

      const reduceMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
      let reduced = reduceMedia.matches;

      const resize = () => {
        const width = Math.max(1, container.clientWidth);
        const height = Math.max(1, container.clientHeight);
        renderer.setSize(width, height, false);
        uniforms.uPixelRatio.value = Math.min(
          window.devicePixelRatio || 1,
          1.75,
        );
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        build();
        if (reduced) renderer.render(scene, camera);
      };

      let visible = true;
      let time = 0;
      let last = performance.now();
      let raf = 0;

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
        pointer.y = -((event.clientY / window.innerHeight - 0.5) * 2);
      };

      const renderFrame = (delta: number) => {
        time += delta;
        uniforms.uTime.value = time;

        const targetX = pointer.x * 0.42;
        const targetY = pointer.y * 0.22;
        camera.position.x += (targetX - camera.position.x) * 0.035;
        camera.position.y += (targetY - camera.position.y) * 0.035;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      const loop = (now: number) => {
        if (disposed) return;
        raf = requestAnimationFrame(loop);
        if (!visible || document.hidden) {
          last = now;
          return;
        }
        const delta = Math.min((now - last) / 1000, 0.05);
        last = now;
        renderFrame(delta);
      };

      const onReducedChange = (event: MediaQueryListEvent) => {
        reduced = event.matches;
        if (reduced) {
          cancelAnimationFrame(raf);
          raf = 0;
          renderer.render(scene, camera);
        } else if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      };

      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
        },
        { rootMargin: "200px 0px" },
      );
      observer.observe(container);

      const resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(container);

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      reduceMedia.addEventListener("change", onReducedChange);

      resize();
      renderer.render(scene, camera);

      if (!reduced) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }

      cleanupScene = () => {
        cancelAnimationFrame(raf);
        observer.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        reduceMedia.removeEventListener("change", onReducedChange);
        points.geometry.dispose();
        material.dispose();
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      };

      if (disposed) {
        cleanupScene();
      }
    })();

    return () => {
      disposed = true;
      cleanupScene?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 z-10", className)}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";

type Palette = {
  emerald: number;
  cyan: number;
  blue: number;
  opacity: number;
  haloOpacity: number;
  twinkle: number;
  additive: boolean;
};

const PALETTES: Record<"dark" | "light", Palette> = {
  dark: {
    emerald: 0x34d399,
    cyan: 0x22d3ee,
    blue: 0x2563eb,
    opacity: 0.9,
    haloOpacity: 0.18,
    twinkle: 0.2,
    additive: true,
  },
  light: {
    emerald: 0x34d399,
    cyan: 0x22d3ee,
    blue: 0x60a5fa,
    opacity: 0.3,
    haloOpacity: 0.05,
    twinkle: 0.02,
    additive: false,
  },
};

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uWaveHeight;

  attribute float aScale;
  attribute float aSeed;

  varying float vMix;
  varying float vFade;
  varying float vSeed;

  void main() {
    vec3 p = position;
    float t = uTime;

    float waveA = sin(p.x * 0.52 + t * 0.55 + p.z * 0.3);
    float waveB = sin(p.x * 0.23 - t * 0.34 + p.z * 0.82);
    float waveC = sin(p.x * 1.08 + t * 0.92 + p.z * 0.17);
    float wave = waveA + waveB * 0.72 + waveC * 0.26;

    p.y += wave * uWaveHeight;
    p.z += sin(p.x * 0.26 + t * 0.2 + aSeed * 6.2831) * 0.5;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    gl_PointSize = uSize * aScale * uPixelRatio * (12.0 / max(2.0, -mvPosition.z));
    gl_PointSize = clamp(gl_PointSize, 1.0 * uPixelRatio, 40.0 * uPixelRatio);

    float depthFade = smoothstep(-15.0, -6.0, mvPosition.z);
    float edgeFade = 1.0 - smoothstep(12.0, 17.0, abs(p.x));

    vFade = depthFade * edgeFade;
    vMix = clamp(0.55 + p.y * 0.2 + (aSeed - 0.5) * 0.5, 0.0, 1.0);
    vSeed = aSeed;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uEmerald;
  uniform vec3 uCyan;
  uniform vec3 uBlue;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uTwinkle;
  uniform float uStretch;

  varying float vMix;
  varying float vFade;
  varying float vSeed;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    centered.x *= uStretch;

    float dist = length(centered);

    if (dist > 0.5) discard;

    float core = smoothstep(0.5, 0.02, dist);
    float glow = pow(core, 2.6);

    vec3 color = mix(uBlue, uCyan, smoothstep(0.0, 0.5, vMix));
    color = mix(color, uEmerald, smoothstep(0.32, 1.0, vMix));

    float twinkle = 1.0 - uTwinkle + uTwinkle * (0.5 + 0.5 * sin(vSeed * 28.0 + uTime * 1.6));

    gl_FragColor = vec4(color, glow * vFade * uOpacity * twinkle);
  }
`;

function seededRandom(seed: number) {
  let value = seed >>> 0;

  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function EmeraldParticleFlow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = useReducedMotion() === true;
  const { resolvedTheme } = useTheme();
  const themeKey: "dark" | "light" = resolvedTheme === "light" ? "light" : "dark";
  const themeRef = useRef(themeKey);
  themeRef.current = themeKey;

  const materialsRef = useRef<
    Array<{
      material: import("three").ShaderMaterial;
      kind: "core" | "halo";
    }> | null
  >(null);
  const threeRef = useRef<typeof import("three") | null>(null);
  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let cleanup: (() => void) | null = null;

    const boot = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
      camera.position.set(0, 0.85, 9.2);
      camera.lookAt(0, 0.05, 0);

      const compact = window.innerWidth < 768;
      const isLight = themeRef.current === "light";
      const count = isLight
        ? compact
          ? 1100
          : 2800
        : compact
          ? 2200
          : 5200;
      const layerCount = 5;
      const random = seededRandom(0x9e3779b9);

      const positions = new Float32Array(count * 3);
      const scales = new Float32Array(count);
      const seeds = new Float32Array(count);

      for (let index = 0; index < count; index += 1) {
        const layer = index % layerCount;

        positions[index * 3] = (random() - 0.5) * 32;
        positions[index * 3 + 1] =
          (layer - (layerCount - 1) / 2) * 1.05 + (random() - 0.5) * 0.4;
        positions[index * 3 + 2] = (random() - 0.5) * 10.5;

        scales[index] = 0.55 + random() * 1.45;
        seeds[index] = random();
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

      const palette = PALETTES[themeRef.current];

      const makeMaterial = (kind: "core" | "halo") =>
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uPixelRatio: {
              value: Math.min(window.devicePixelRatio || 1, 1.75),
            },
            uSize: { value: kind === "core" ? 3.3 : 9.4 },
            uWaveHeight: { value: 1.25 },
            uStretch: { value: kind === "core" ? 0.4 : 1 },
            uOpacity: {
              value: kind === "core" ? palette.opacity : palette.haloOpacity,
            },
            uTwinkle: { value: palette.twinkle },
            uEmerald: { value: new THREE.Color(palette.emerald) },
            uCyan: { value: new THREE.Color(palette.cyan) },
            uBlue: { value: new THREE.Color(palette.blue) },
          },
          vertexShader,
          fragmentShader,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          blending: palette.additive
            ? THREE.AdditiveBlending
            : THREE.NormalBlending,
        });

      const coreMaterial = makeMaterial("core");
      const haloMaterial = makeMaterial("halo");
      const core = new THREE.Points(geometry, coreMaterial);
      const halo = new THREE.Points(geometry, haloMaterial);
      core.frustumCulled = false;
      halo.frustumCulled = false;
      scene.add(core, halo);

      threeRef.current = THREE;
      materialsRef.current = [
        { material: coreMaterial, kind: "core" },
        { material: haloMaterial, kind: "halo" },
      ];

      const resize = () => {
        const width = Math.max(1, canvas.clientWidth);
        const height = Math.max(1, canvas.clientHeight);
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);

        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        for (const item of [coreMaterial, haloMaterial]) {
          item.uniforms.uPixelRatio.value = pixelRatio;
        }

        if (reduceMotion) renderer.render(scene, camera);
      };

      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      resize();

      const renderOnce = () => renderer.render(scene, camera);
      renderOnceRef.current = renderOnce;

      let elapsed = 0;
      let last = performance.now();
      let frameId = 0;

      const render = (now: number) => {
        if (disposed || document.hidden) return;

        const delta = Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        elapsed += delta;

        coreMaterial.uniforms.uTime.value = elapsed;
        haloMaterial.uniforms.uTime.value = elapsed;
        renderer.render(scene, camera);

        frameId = window.requestAnimationFrame(render);
      };

      if (reduceMotion) {
        renderOnce();
      } else {
        frameId = window.requestAnimationFrame(render);
      }

      const onVisibilityChange = () => {
        if (document.hidden) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        } else if (!reduceMotion && !frameId) {
          last = performance.now();
          frameId = window.requestAnimationFrame(render);
        }
      };

      document.addEventListener("visibilitychange", onVisibilityChange);

      cleanup = () => {
        window.cancelAnimationFrame(frameId);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        observer.disconnect();
        scene.remove(core, halo);
        geometry.dispose();
        coreMaterial.dispose();
        haloMaterial.dispose();
        renderer.dispose();

        renderOnceRef.current = null;
        materialsRef.current = null;
        threeRef.current = null;
      };
    };

    void boot();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [reduceMotion]);

  useEffect(() => {
    const materials = materialsRef.current;
    const THREE = threeRef.current;
    if (!materials || !THREE) return;

    const palette = PALETTES[themeKey];

    for (const { material, kind } of materials) {
      material.uniforms.uEmerald.value.setHex(palette.emerald);
      material.uniforms.uCyan.value.setHex(palette.cyan);
      material.uniforms.uBlue.value.setHex(palette.blue);
      material.uniforms.uOpacity.value =
        kind === "core" ? palette.opacity : palette.haloOpacity;
      material.uniforms.uTwinkle.value = palette.twinkle;
      material.blending = palette.additive
        ? THREE.AdditiveBlending
        : THREE.NormalBlending;
      material.needsUpdate = true;
    }

    if (reduceMotion) renderOnceRef.current?.();
  }, [reduceMotion, themeKey]);

  return (
    <div className="pf-particle-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="pf-particle-canvas" />
    </div>
  );
}

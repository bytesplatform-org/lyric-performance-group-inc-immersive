"use client";

/**
 * Photos sit in black and white. Under the pointer, colour seeps back in
 * through a soft, uneven pool that grows while you stay and drains when you
 * leave. With several photos, switching between them pulls the old one apart
 * along a noise field while the new one settles in from a slight zoom.
 */
import { bindTexture, createProgram, draw, imageTexture, runScene, trackPointer, whenLoaded } from "./core";

const FRAG = /* glsl */ `
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform vec2 uRes;
uniform float uProgress;
uniform float uTime;
uniform vec2 uPoint;
uniform float uPool;
uniform float uShift;
uniform float uColor;
varying vec2 vUv;

vec3 grade(vec3 c, float colour) {
  float l = luma(c);
  // black and white, with shadows leaning toward the page navy
  vec3 mono = mix(vec3(0.035, 0.06, 0.13), vec3(0.97, 0.97, 0.96), smoothstep(0.04, 0.92, l));
  // the colour that seeps in is a little richer than the original
  vec3 vivid = clamp((mix(vec3(l), c, 1.18) - 0.5) * 1.06 + 0.5, 0.0, 1.0);
  return mix(mono, vivid, colour);
}

void main() {
  vec2 uv = vUv;
  uv.y += uShift * 0.06;
  float p = uProgress;
  float n = fbm(uv * 3.2 + uTime * 0.05);
  float swirl = sin(p * 3.14159);

  vec2 dir = vec2(n - 0.5, fbm(uv * 3.2 + 5.0) - 0.5);
  vec2 uvA = cover(uv + dir * swirl * 0.22 * p, uRes, uFromSize);
  vec2 uvB = cover(uv - dir * swirl * 0.22 * (1.0 - p), uRes, uToSize);
  uvB = (uvB - 0.5) / (1.0 + (1.0 - p) * 0.14) + 0.5;
  uvA = (uvA - 0.5) / (1.0 + p * 0.06) + 0.5;
  uvA = (uvA - 0.5) * 0.94 + 0.5;
  uvB = (uvB - 0.5) * 0.94 + 0.5;

  float edge = smoothstep(p * 1.3 - 0.3, p * 1.3, n * 0.5 + vUv.x * 0.5);
  vec3 a = texture2D(uFrom, uvA).rgb;
  vec3 b = texture2D(uTo, uvB).rgb;
  vec3 c = mix(b, a, edge);

  // colour pool under the pointer
  float aspect = uRes.x / uRes.y;
  vec2 d = vUv - uPoint;
  d.x *= aspect;
  float wob = fbm(vUv * 5.0 + uTime * 0.25) * 0.18;
  float pool = 1.0 - smoothstep(uPool * 0.55, uPool * 0.55 + 0.12, length(d) + wob);
  float colour = max(pool * step(0.001, uPool), uColor);

  vec3 outCol = grade(c, colour);
  // a thin gold rim where colour meets mono
  float rim = smoothstep(0.0, 0.5, pool) * (1.0 - smoothstep(0.5, 1.0, pool));
  outCol += vec3(0.97, 0.75, 0.27) * rim * 0.35 * (1.0 - uColor);
  outCol += (hash(vUv * uRes + fract(uTime) * 37.0) - 0.5) * 0.04;
  gl_FragColor = vec4(outCol, 1.0);
}`;

export type PhotoControls = {
  from: number;
  to: number;
  progress: number;
  /** 0..1 parallax shift from scroll */
  shift: number;
  /** 1 shows the whole photo in colour */
  color: number;
};

export function startPhoto(
  canvas: HTMLCanvasElement,
  imgs: HTMLImageElement[],
  controls: PhotoControls,
  callbacks: { onReady?: () => void; onFail?: () => void } = {},
) {
  const pointer = trackPointer(canvas);

  const stop = runScene(
    canvas,
    async (gl) => {
      await Promise.all(imgs.map(whenLoaded));
      const prog = createProgram(gl, FRAG);
      const textures = imgs.map((img) => imageTexture(gl, img));
      const p = { x: 0.5, y: 0.5, pool: 0 };

      return {
        frame(time, delta, w, h) {
          const inside = pointer.state.inside;
          const ease = 1 - Math.pow(0.0005, delta);
          if (inside) {
            p.x += (pointer.state.x - p.x) * ease;
            p.y += (pointer.state.y - p.y) * ease;
          }
          const goal = inside ? 1 : 0;
          p.pool += (goal - p.pool) * (inside ? delta * 1.6 : delta * 2.4);
          p.pool = Math.max(0, Math.min(1, p.pool));

          const from = textures[controls.from] ?? textures[0];
          const to = textures[controls.to] ?? textures[0];
          prog.use();
          bindTexture(gl, 0, from.tex);
          bindTexture(gl, 1, to.tex);
          gl.uniform1i(prog.u("uFrom"), 0);
          gl.uniform1i(prog.u("uTo"), 1);
          gl.uniform2f(prog.u("uFromSize"), from.w, from.h);
          gl.uniform2f(prog.u("uToSize"), to.w, to.h);
          gl.uniform2f(prog.u("uRes"), w, h);
          gl.uniform1f(prog.u("uProgress"), controls.progress);
          gl.uniform1f(prog.u("uTime"), time);
          gl.uniform2f(prog.u("uPoint"), p.x, p.y);
          gl.uniform1f(prog.u("uPool"), p.pool);
          gl.uniform1f(prog.u("uShift"), controls.shift);
          gl.uniform1f(prog.u("uColor"), controls.color);
          draw(gl);
        },
        dispose() {
          textures.forEach((t) => gl.deleteTexture(t.tex));
        },
      };
    },
    callbacks,
  );

  return () => {
    stop();
    pointer.stop();
  };
}

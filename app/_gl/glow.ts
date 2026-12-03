"use client";

/**
 * Satin: slow folds of light drifting across a panel, built from warped
 * noise with a narrow specular band running through it. The folds lean
 * toward the pointer and a soft highlight follows it. Used behind the
 * programs panel (ink), and as the navy call-to-action card with its gold sheen.
 */
import { createProgram, draw, runScene, trackPointer } from "./core";

const FRAG = /* glsl */ `
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPoint;
uniform float uHover;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;
uniform float uSheen;
varying vec2 vUv;

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = vUv;
  p.x *= aspect;
  vec2 m = uPoint;
  m.x *= aspect;
  float dm = length(p - m);
  p += (m - p) * 0.22 * exp(-dm * dm * 3.0) * uHover;

  float t = uTime * 0.09;
  vec2 q = vec2(fbm(p * 1.3 + vec2(t, -t)), fbm(p * 1.3 + vec2(-t, t) + 3.7));
  vec2 r = vec2(fbm(p * 1.1 + q * 2.0 + vec2(1.7, 9.2) + t * 0.7),
                fbm(p * 1.1 + q * 2.0 + vec2(8.3, 2.8) - t * 0.5));
  float f = fbm(p * 0.9 + r * 1.8);

  float band = sin((p.x * 0.9 - p.y * 1.3 + f * 3.6) * 3.6 + uTime * 0.3);
  float sheen = pow(0.5 + 0.5 * band, 9.0);
  float fold = smoothstep(0.2, 0.9, f);

  vec3 col = mix(uA, uB, fold);
  col = mix(col, uC, sheen * uSheen * (0.4 + fold));
  col += uC * 0.22 * exp(-dm * dm * 5.0) * uHover;
  col += (hash(vUv * uRes + fract(uTime) * 61.0) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}`;

const hex = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};

export const palettes = {
  ink: { a: "#0f3672", b: "#1d56ac", c: "#f4c457", sheen: 0.5 },
  navy: { a: "#0b2d66", b: "#1c55aa", c: "#f6c75c", sheen: 0.42 },
} as const;

export function startGlow(
  canvas: HTMLCanvasElement,
  palette: keyof typeof palettes,
  callbacks: { onReady?: () => void; onFail?: () => void } = {},
) {
  const pointer = trackPointer(canvas);
  const colours = palettes[palette];

  const stop = runScene(
    canvas,
    (gl) => {
      const prog = createProgram(gl, FRAG);
      const p = { x: 0.7, y: 0.6, hover: 0 };
      return {
        frame(time, delta, w, h) {
          const inside = pointer.state.inside;
          const ease = 1 - Math.pow(0.001, delta);
          if (inside) {
            p.x += (pointer.state.x - p.x) * ease * 0.6;
            p.y += (pointer.state.y - p.y) * ease * 0.6;
          }
          p.hover += ((inside ? 1 : 0) - p.hover) * ease * 0.4;
          prog.use();
          gl.uniform2f(prog.u("uRes"), w, h);
          gl.uniform1f(prog.u("uTime"), time);
          gl.uniform2f(prog.u("uPoint"), p.x, p.y);
          gl.uniform1f(prog.u("uHover"), p.hover);
          gl.uniform3fv(prog.u("uA"), hex(colours.a));
          gl.uniform3fv(prog.u("uB"), hex(colours.b));
          gl.uniform3fv(prog.u("uC"), hex(colours.c));
          gl.uniform1f(prog.u("uSheen"), colours.sheen);
          draw(gl);
        },
      };
    },
    { maxDpr: 1, ...callbacks },
  );

  return () => {
    stop();
    pointer.stop();
  };
}

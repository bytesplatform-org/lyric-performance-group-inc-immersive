"use client";

/**
 * The pointer trail from bytesplatform.com ("pearl trail"), ported from
 * three.js to plain WebGL 2. A small fluid simulation (velocity, pressure,
 * density) follows the pointer; the density is read as the height of a thin
 * liquid sheet and drawn as a glassy film with pale crests. It is drawn on a
 * transparent canvas fixed over the page, so it runs across every section.
 *
 * The original also refracts the WebGL scene behind it; this page is DOM, so
 * only the film itself is drawn.
 */

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const head = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
#define gl_FragColor outColor
#define texture2D texture
`;

const ADVECT = `${head}
uniform sampler2D uSource, uVelocity; uniform float uDecay, uDt;
void main(){vec2 v=texture2D(uVelocity,vUv).xy;gl_FragColor=texture2D(uSource,clamp(vUv-v*uDt,0.001,0.999))*uDecay;}`;

const SPLAT = `${head}
uniform sampler2D uSource; uniform vec2 uPoint,uDelta; uniform float uAspect,uDensity,uAmount;
void main(){vec2 p=vUv-uPoint;p.x*=uAspect;
  float g=exp(-dot(p,p)/0.00065);
  vec4 base=texture2D(uSource,vUv);
  if(uDensity>.5){base.r=min(base.r+g*uAmount,1.2);}
  else {base.xy+=uDelta*g*30.;}
  gl_FragColor=base;}`;

const NEIGHBORS = `${head}
uniform sampler2D uSource; const vec2 e=vec2(1./192.,0.);
vec4 L(){return texture2D(uSource,vUv-e.xy);} vec4 R(){return texture2D(uSource,vUv+e.xy);}
vec4 B(){return texture2D(uSource,vUv-e.yx);} vec4 T(){return texture2D(uSource,vUv+e.yx);}`;

const DIV = `${NEIGHBORS}
void main(){gl_FragColor=vec4((R().x-L().x+T().y-B().y)*.5,0.,0.,1.);}`;

const SOLVE = `${NEIGHBORS}
uniform sampler2D uDiv; void main(){gl_FragColor=vec4((L().x+R().x+B().x+T().x-texture2D(uDiv,vUv).x)*.25,0.,0.,1.);}`;

const PROJECT = `${NEIGHBORS}
uniform sampler2D uVelocity; void main(){vec2 v=texture2D(uVelocity,vUv).xy-.5*vec2(R().x-L().x,T().x-B().x);gl_FragColor=vec4(v,0.,1.);}`;

const DISPLAY = `${head}
uniform sampler2D uDensity;
float heightAt(vec2 p){return texture2D(uDensity,p).r;}
void main(){
  float h=heightAt(vUv);
  float wet=smoothstep(.025,.10,h);
  if(wet<.001){gl_FragColor=vec4(0.);return;}
  vec2 e=vec2(1./768.,0.);
  vec2 slope=vec2(heightAt(vUv+e.xy)-heightAt(vUv-e.xy),heightAt(vUv+e.yx)-heightAt(vUv-e.yx));
  // Density is the height of the liquid sheet; its folds drive the reflections.
  vec3 n=normalize(vec3(-slope*60.,1.));
  float bend=1.-n.z;
  float light=dot(n,normalize(vec3(-.4,.6,1.)));
  float spec=pow(max(light,0.),14.);
  float band=n.x*.7+n.y*.5;
  vec3 film=mix(vec3(.64,.79,.98),vec3(.76,.87,1.),smoothstep(-.3,.65,band));
  film=mix(film,vec3(.70,.81,.98),smoothstep(.1,.7,-n.y)*.5);
  float crest=pow(max(0.,1.-abs(light-.78)*8.),3.);
  film=mix(film,vec3(.80,.90,1.),clamp(spec*.5+crest*.55,0.,.65));
  // Mostly clear between folds, with restrained blue-tinted crests.
  float reflection=clamp(.015+bend*.28+crest*.36+spec*.10,0.,.46)*wet;
  gl_FragColor=vec4(film,reflection);
}`;

type Prog = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null };
type Target = { fb: WebGLFramebuffer; tex: WebGLTexture };

export function startTrail(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true });
  if (!gl) return () => {};
  // Half-float targets must be renderable, as in the original.
  if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) return () => {};

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "compile");
    return s;
  };
  const vert = compile(gl.VERTEX_SHADER, VERT);
  const programs: WebGLProgram[] = [];
  const prog = (frag: string): Prog => {
    const p = gl.createProgram()!;
    gl.attachShader(p, vert);
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, frag));
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
    programs.push(p);
    const cache = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n) => (cache.has(n) ? cache.get(n)! : (cache.set(n, gl.getUniformLocation(p, n)), cache.get(n)!)) };
  };

  let advect: Prog, splat: Prog, div: Prog, solve: Prog, project: Prog, display: Prog;
  try {
    advect = prog(ADVECT);
    splat = prog(SPLAT);
    div = prog(DIV);
    solve = prog(SOLVE);
    project = prog(PROJECT);
    display = prog(DISPLAY);
  } catch (err) {
    console.warn("[trail]", err);
    return () => {};
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const targets: Target[] = [];
  const sizes = new Map<Target, number>();
  const target = (size: number): Target => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, size, size, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fb = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const t = { fb, tex };
    targets.push(t);
    sizes.set(t, size);
    return t;
  };
  const pair = (size: number) => {
    const o = {
      read: target(size),
      write: target(size),
      swap() {
        [o.read, o.write] = [o.write, o.read];
      },
    };
    return o;
  };
  const velocity = pair(192);
  const density = pair(768);
  const pressure = pair(192);
  const divergence = target(192);

  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    console.warn("[trail] half-float targets are not renderable here");
    return () => {};
  }

  const bindTex = (unit: number, tex: WebGLTexture, p: Prog, name: string) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(p.u(name), unit);
  };
  const pass = (p: Prog, t: Target) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
    const s = sizes.get(t)!;
    gl.viewport(0, 0, s, s);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const clearAll = () => {
    gl.clearColor(0, 0, 0, 0);
    for (const t of targets) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  };
  clearAll();

  // canvas size
  let width = 1;
  let height = 1;
  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };
  resize();
  window.addEventListener("resize", resize);

  // pointer
  const pointer = { x: 0, y: 0, has: false };
  const loading = () => document.documentElement.hasAttribute("data-loading");
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch" || loading()) {
      pointer.has = false;
      return;
    }
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.has = true;
  };
  const onLeave = () => {
    pointer.has = false;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  let lastX = -1;
  let lastY = -1;
  let accumulator = 0;
  let idle = 10;
  let drawn = false;

  const update = (dt: number) => {
    gl.disable(gl.BLEND);
    if (!pointer.has) {
      if (idle < 1.8) clearAll();
      idle = 10;
      lastX = lastY = -1;
      return;
    }
    const x = pointer.x / width;
    const y = 1 - pointer.y / height;
    if (lastX >= 0) {
      const dx = x - lastX;
      const dy = y - lastY;
      const distance = Math.hypot(dx * width, dy * height);
      if (distance > 0.5) {
        idle = 0;
        const steps = Math.min(12, Math.max(1, Math.ceil(distance / 18)));
        gl.useProgram(splat.p);
        gl.uniform1f(splat.u("uAspect"), width / height);
        // Divide the dose across interpolated splats so fast motion cannot flood the field.
        gl.uniform1f(splat.u("uAmount"), Math.min(0.26, distance * 0.017) / steps);
        const clamp = (v: number) => Math.max(-0.08, Math.min(0.08, v));
        gl.uniform2f(splat.u("uDelta"), clamp(dx) / steps, clamp(dy) / steps);
        for (let i = 1; i <= steps; i++) {
          gl.uniform2f(splat.u("uPoint"), lastX + (dx * i) / steps, lastY + (dy * i) / steps);
          bindTex(0, velocity.read.tex, splat, "uSource");
          gl.uniform1f(splat.u("uDensity"), 0);
          pass(splat, velocity.write);
          velocity.swap();
          bindTex(0, density.read.tex, splat, "uSource");
          gl.uniform1f(splat.u("uDensity"), 1);
          pass(splat, density.write);
          density.swap();
        }
      }
    }
    lastX = x;
    lastY = y;
    idle += dt;
    if (idle < 1.8) {
      accumulator += Math.min(dt, 0.05);
      while (accumulator >= 1 / 60) {
        gl.useProgram(advect.p);
        gl.uniform1f(advect.u("uDt"), 1.45 / 60);
        bindTex(0, velocity.read.tex, advect, "uSource");
        bindTex(1, velocity.read.tex, advect, "uVelocity");
        gl.uniform1f(advect.u("uDecay"), 0.95);
        pass(advect, velocity.write);
        velocity.swap();

        gl.useProgram(div.p);
        bindTex(0, velocity.read.tex, div, "uSource");
        pass(div, divergence);

        gl.useProgram(solve.p);
        bindTex(1, divergence.tex, solve, "uDiv");
        for (let i = 0; i < 12; i++) {
          bindTex(0, pressure.read.tex, solve, "uSource");
          pass(solve, pressure.write);
          pressure.swap();
        }

        gl.useProgram(project.p);
        bindTex(0, pressure.read.tex, project, "uSource");
        bindTex(1, velocity.read.tex, project, "uVelocity");
        pass(project, velocity.write);
        velocity.swap();

        gl.useProgram(advect.p);
        bindTex(0, density.read.tex, advect, "uSource");
        bindTex(1, velocity.read.tex, advect, "uVelocity");
        gl.uniform1f(advect.u("uDecay"), 0.9);
        pass(advect, density.write);
        density.swap();

        accumulator -= 1 / 60;
      }
    }
  };

  const render = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (idle < 1.8) {
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(display.p);
      bindTex(0, density.read.tex, display, "uDensity");
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      drawn = true;
    } else {
      drawn = false;
    }
  };

  let raf = 0;
  let last = 0;
  let lost = false;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (lost) return;
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / 60;
    last = now;
    update(dt);
    // nothing on screen and nothing moving: skip the draw
    if (idle < 1.8 || drawn) render();
  };
  raf = requestAnimationFrame(frame);

  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
  };
  canvas.addEventListener("webglcontextlost", onLost);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointer);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("webglcontextlost", onLost);
    targets.forEach((t) => {
      gl.deleteFramebuffer(t.fb);
      gl.deleteTexture(t.tex);
    });
    programs.forEach((p) => gl.deleteProgram(p));
    gl.deleteBuffer(buffer);
  };
}

"use client";

import { useEffect, useRef } from "react";

/** How many recent pointer positions keep glowing behind the pointer. */
const TRAIL = 10;
/** Largest canvas drawn, in device pixels, so big screens stay smooth. */
const MAX_PIXELS = 4_000_000;

/** Colors at each end, matching the sections above and below. Keep in step with .glow in globals.css. */
const variants = {
  /** Behind a page's heading: navy, then blue, then white. */
  page: { dark: [5, 12, 36], light: [255, 255, 255], flip: false },
  /** After the home video: starts black. */
  home: { dark: [20, 20, 20], light: [255, 255, 255], flip: false },
  /** Before the black footer: starts pale blue and ends black. */
  closing: { dark: [20, 20, 20], light: [230, 240, 255], flip: true },
};

type Variant = keyof typeof variants;

const vertexSource = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`;

const fragmentSource = `
precision highp float;

uniform vec2 size;       // in CSS pixels
uniform float scale;     // device pixels per CSS pixel
uniform float fade;      // height of the bright part, in CSS pixels
uniform vec3 darkColor;  // meets the section at the dark end
uniform vec3 lightColor; // meets the section at the bright end
uniform float flip;      // 1 puts the bright part at the top
uniform float time;
uniform vec2 pointer;
uniform float reach;     // 0 when the pointer is away, 1 when it is over the section
uniform vec3 trail[${TRAIL}]; // x, y, strength

const float CELL = 22.0;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float clouds(vec2 p) {
  return noise(p) * 0.65 + noise(p * 2.1 + 7.0) * 0.35;
}

float segment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
}

// Navy, then blue behind the text, then ice blue easing to the light color. up = distance from the bright end.
vec3 sky(float up) {
  vec3 color = mix(lightColor, vec3(0.80, 0.94, 1.0), smoothstep(0.0, 0.2, up / fade));
  color = mix(color, vec3(0.45, 0.70, 1.0), smoothstep(0.12, 0.5, up / fade));
  color = mix(color, vec3(0.13, 0.36, 0.84), smoothstep(0.38, 0.85, up / fade));
  color = mix(color, vec3(0.05, 0.18, 0.50), smoothstep(0.75, 1.3, up / fade));
  float rest = (up - fade) / max(size.y - fade, 1.0);
  color = mix(color, vec3(0.02, 0.07, 0.22), smoothstep(0.1, 0.65, rest));
  return mix(color, darkColor, smoothstep(0.6, 1.0, rest));
}

void main() {
  vec2 at = gl_FragCoord.xy / scale;
  float up = mix(at.y, size.y - at.y, flip);

  // The light swells and sinks in slow waves, and patches brighten and dim.
  float wave = clouds(vec2(at.x / 420.0 - time * 0.07, time * 0.09)) - 0.5;
  float patches = clouds(at / 330.0 + vec2(time * 0.06, -time * 0.08)) - 0.5;
  float upper = smoothstep(0.0, fade * 0.45, up);
  float darkEdge = smoothstep(0.0, 120.0, size.y - up);
  vec3 color = sky(up + wave * fade * 0.55 * upper);
  float pale = smoothstep(0.3, 0.8, dot(color, vec3(0.299, 0.587, 0.114)));
  color *= 1.0 + patches * mix(0.8, 0.15, pale) * upper * darkEdge;

  // One arrow per grid cell.
  vec2 cell = floor(at / CELL);
  vec2 middle = (cell + 0.5) * CELL;
  float drift = clouds(middle / vec2(300.0, 380.0) + vec2(-time * 0.09, -time * 0.12));
  float band = 1.0 - smoothstep(0.0, 0.11, abs(drift - 0.5));
  float twinkle = 0.5 + 0.5 * sin(time * (0.7 + hash(cell) * 1.3) + hash(cell + 3.0) * 6.283);
  float glow = 0.07 + band * (0.25 + 0.55 * twinkle);

  // Quieter behind the text on the left, and near the dark edge.
  float middleUp = mix(middle.y, size.y - middle.y, flip);
  float wide = smoothstep(700.0, 1100.0, size.x);
  float open = max(mix(0.0, smoothstep(0.42, 0.72, middle.x / size.x), wide), 1.0 - smoothstep(fade * 0.7, fade * 1.05, middleUp));
  glow *= mix(0.3, 1.0, open) * darkEdge;

  // Arrows near the pointer light up, grow and turn toward it, and its path keeps glowing.
  float near = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 gap = (middle - trail[i].xy) / 120.0;
    near = max(near, trail[i].z * exp(-dot(gap, gap)));
  }
  vec2 toward = pointer - middle;
  float turn = reach * exp(-dot(toward, toward) / 32000.0);
  vec2 heading = normalize(mix(vec2(0.7071), toward / max(length(toward), 1.0), turn) + 0.0001);
  glow = clamp(glow + near * 0.75, 0.0, 1.0);

  vec2 p = at - middle;
  p = vec2(dot(p, heading), dot(p, vec2(-heading.y, heading.x)));
  float arm = CELL * (0.2 + 0.05 * band + 0.13 * near);
  vec2 tip = vec2(arm, 0.0);
  float shape = segment(p, -tip, tip);
  shape = min(shape, segment(p, tip, tip + vec2(-arm, arm) * 0.8));
  shape = min(shape, segment(p, tip, tip + vec2(-arm, -arm) * 0.8));
  float soft = 0.75 / scale;
  float ink = 1.0 - smoothstep(0.75 - soft, 0.75 + soft, shape);

  // Pale arrows on the dark part, blue ones on the bright part.
  float light = dot(color, vec3(0.299, 0.587, 0.114));
  vec3 arrowColor = mix(vec3(0.72, 0.89, 1.0), vec3(0.10, 0.36, 0.88), smoothstep(0.5, 0.66, light));
  color += near * vec3(0.03, 0.07, 0.14) * (1.0 - light);
  color = mix(color, arrowColor, ink * glow);

  // Fine grain hides banding in the gradient.
  color += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
  gl_FragColor = vec4(color, 1.0);
}
`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Runs the background on a canvas and returns a function that stops it. */
function start(canvas: HTMLCanvasElement, variant: Variant) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  const program = gl && createProgram(gl);
  if (!gl || !program) return;

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    time: uniform("time"),
    pointer: uniform("pointer"),
    reach: uniform("reach"),
    trail: uniform("trail"),
  };

  gl.useProgram(program);
  const corners = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, corners);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const { dark, light, flip } = variants[variant];
  gl.uniform3fv(uniform("darkColor"), dark.map((part) => part / 255));
  gl.uniform3fv(uniform("lightColor"), light.map((part) => part / 255));
  gl.uniform1f(uniform("flip"), flip ? 1 : 0);

  let quality = 1;
  let frame = 0;
  let visible = false;
  let clock = 20;
  let last = 0;
  let slowFrames = 0;
  let pointer: { x: number; y: number } | null = null;
  let reach = 0;
  const eased = { x: 0, y: 0 };
  const trail = new Float32Array(TRAIL * 3);
  let nextTrail = 0;
  let sinceTrail = 0;

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const wanted = Math.min(window.devicePixelRatio || 1, 2) * quality;
    const scale = Math.min(wanted, Math.sqrt(MAX_PIXELS / (width * height)));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("size"), width, height);
    gl.uniform1f(uniform("scale"), scale);
    const style = getComputedStyle(canvas.closest(".glow") ?? canvas);
    const bright = parseFloat(flip ? style.paddingTop : style.paddingBottom);
    gl.uniform1f(uniform("fade"), Math.max(bright, 1));
    draw();
  };

  const draw = () => {
    gl.uniform1f(uniforms.time, clock);
    gl.uniform2f(uniforms.pointer, eased.x, eased.y);
    gl.uniform1f(uniforms.reach, reach);
    gl.uniform3fv(uniforms.trail, trail);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const followPointer = (seconds: number) => {
    const box = canvas.getBoundingClientRect();
    const x = pointer ? pointer.x - box.left : 0;
    const y = pointer ? box.bottom - pointer.y : 0;
    const inside = pointer !== null && x >= 0 && x <= box.width && y >= 0 && y <= box.height;
    if (inside) {
      // Jump to where the pointer came in, then glide after it.
      const glide = reach < 0.02 ? 1 : 1 - Math.exp(-seconds * 14);
      eased.x += (x - eased.x) * glide;
      eased.y += (y - eased.y) * glide;
    }
    reach += ((inside ? 1 : 0) - reach) * (1 - Math.exp(-seconds * 5));
    for (let i = 2; i < trail.length; i += 3) trail[i] *= Math.exp(-seconds * 2.2);
    sinceTrail += seconds;
    if (inside && sinceTrail > 0.07) {
      sinceTrail = 0;
      nextTrail = (nextTrail + 1) % TRAIL;
    }
    if (inside) trail.set([eased.x, eased.y, reach], nextTrail * 3);
  };

  const tick = (now: number) => {
    const elapsed = last ? (now - last) / 1000 : 0;
    const seconds = Math.min(elapsed, 0.1);
    last = now;
    clock += seconds;
    followPointer(seconds);
    draw();
    // On slow devices, draw fewer pixels instead of dropping frames.
    slowFrames = elapsed > 0.03 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 40 && quality > 0.5) {
      quality *= 0.75;
      slowFrames = 0;
      resize();
    }
    frame = requestAnimationFrame(tick);
  };

  const run = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !still && !document.hidden) frame = requestAnimationFrame(tick);
  };

  const onPointer = (event: PointerEvent) => {
    pointer = { x: event.clientX, y: event.clientY };
  };
  const onLeave = () => {
    pointer = null;
  };
  // A finger that lifts or starts scrolling is no longer pointing at anything.
  const onRelease = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") pointer = null;
  };
  const onLost = () => {
    cancelAnimationFrame(frame);
    views.disconnect();
    canvas.style.visibility = "hidden";
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  views.observe(canvas);
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", onLost);
  if (!still) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("pointerup", onRelease, { passive: true });
    window.addEventListener("pointercancel", onRelease, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
  }

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    views.disconnect();
    document.removeEventListener("visibilitychange", run);
    canvas.removeEventListener("webglcontextlost", onLost);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("pointerdown", onPointer);
    window.removeEventListener("pointerup", onRelease);
    window.removeEventListener("pointercancel", onRelease);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    // Browsers allow only a few of these at once, so give it back right away.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

/**
 * Moving blue gradient with small arrows that react to the pointer.
 * Fills the .glow element around it, whose padding sets the height of the bright part.
 * It stays still for reduced motion, and the element's own gradient shows if WebGL is missing.
 */
export function ArrowGlow({ variant = "page" }: { variant?: Variant }) {
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    // A new canvas each time, because one that gave up its drawing context can't get it back.
    const canvas = document.createElement("canvas");
    holder.append(canvas);
    const stop = start(canvas, variant);
    if (!stop) canvas.remove();
    return () => {
      stop?.();
      canvas.remove();
    };
  }, [variant]);

  return <div ref={holderRef} className="arrow-glow" aria-hidden="true" />;
}

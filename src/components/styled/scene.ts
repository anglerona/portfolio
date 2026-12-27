/**
 * The animated underwater scene behind the Styled home menu (WebGL2, no libraries).
 *
 * All character positions are in "art" pixels: the 3405 x 5000 canvas the layers were drawn on,
 * the right way up. The vertex shader turns the figure around so she hangs upside down, facing left.
 *
 * - Masking: dark hair and earbud cords aren't painted, their shapes are windows onto the water.
 *   Cords show exactly what's behind them, so they look see-through and vanish over the water.
 *   Hair shows a deeper slice of it, so it keeps its shape near the top of the screen.
 * - Sway: each layer is a grid that bends more the further it is from its root.
 */

import { artImage, type StyledArt } from "@/data/styled-art";

/** How a layer bends: from `root` along `dir`, reaching full strength after `len`. */
type Sway = {
  root: [number, number];
  dir: [number, number];
  len: number;
  amp: number; // art px of sideways movement at the tip
  speed: number; // radians per second
  phase: number;
  loose?: number; // extra movement for the free end of the headphone cord
};

const HAIR_DEPTH = 0.62;

type Layer = {
  file: StyledArt;
  box: [number, number, number, number]; // x0, y0, x1, y1 on the art canvas
  water?: number; // dark pixels become a window onto the water: 0 = exactly what's behind, 1 = deepest
  sway?: Sway;
};

const HAIR_BACK: Sway = { root: [2250, 1450], dir: [0.1, 0.995], len: 2650, amp: 120, speed: 0.95, phase: 0 };
const HAIR_RIGHT: Sway = { root: [2350, 480], dir: [0.5, 0.866], len: 1500, amp: 75, speed: 1.15, phase: 1.1 };

// Back to front.
const LAYERS: Layer[] = [
  // The dark copy trails slightly behind the light one, so the rim around the hair breathes.
  { file: "hair-back-dark", box: [1490, 892, 3296, 4109], water: HAIR_DEPTH, sway: { ...HAIR_BACK, phase: -0.22 } },
  { file: "hair-back-light", box: [1440, 892, 3246, 4109], sway: HAIR_BACK },
  { file: "cord-back", box: [1344, 1446, 2136, 2193], water: 0 },
  { file: "hair-right-dark", box: [2202, 128, 3092, 1785], water: HAIR_DEPTH, sway: { ...HAIR_RIGHT, phase: 0.9 } },
  { file: "hair-right-light", box: [2174, 142, 3064, 1799], sway: HAIR_RIGHT },
  { file: "person", box: [0, 66, 2496, 5000] },
  { file: "ribbon-tails", box: [1242, 2336, 1891, 3881], sway: { root: [1500, 2420], dir: [0.1, 0.995], len: 1450, amp: 70, speed: 1.35, phase: 2.2 } },
  { file: "ribbon-loops", box: [1420, 2206, 2603, 3449], sway: { root: [1500, 2380], dir: [0.7, 0.714], len: 1350, amp: 60, speed: 1.2, phase: 0.6 } },
  // Timed so the curl by her far eye swings with the hair right behind it.
  { file: "hair-bangs", box: [1225, 0, 2790, 1060], water: HAIR_DEPTH, sway: { root: [2000, 250], dir: [0.1, 0.995], len: 800, amp: 34, speed: 1.15, phase: 2.35 } },
  { file: "hair-left", box: [1008, 0, 1946, 1896], water: HAIR_DEPTH, sway: { root: [1200, 800], dir: [0.35, 0.937], len: 1250, amp: 48, speed: 1.05, phase: 3.0 } },
  { file: "cord-front", box: [456, 1186, 1439, 5000], water: 0, sway: { root: [1290, 1330], dir: [-0.15, 0.989], len: 1700, amp: 42, speed: 0.85, phase: 1.7, loose: 70 } },
];

const EYES_BOX = [1530, 756, 2476, 1196];

// Where the white side of the page ends, hidden behind her body. The outlined side of the art (face
// and hair) sits on white; her back, which has no outline, is cut out by the water behind it.
// [x, y] in art px, from the top of the screen down.
const PANEL_EDGE: [number, number][] = [
  [100, 5900], [350, 5000], [600, 4600], [800, 4200], [1000, 3800], [1150, 3400], [1200, 3000],
  [1250, 2600], [1250, 2200], [1150, 2000], [1350, 1800], [1500, 1400], [1600, 1000], [1600, 80],
];
const PANEL_END_WIDE: [number, number] = [1650, -900]; // carries on off the bottom
const PANEL_END_TALL: [number, number] = [7400, -1050]; // slants away, leaving water for the menu

const GRID_X = 24;
const GRID_Y = 48;

const FIGURE_VS = `#version 300 es
precision highp float;
in vec2 a_pos;
uniform vec4 u_box;
uniform vec2 u_res;
uniform vec4 u_view;   // left (px), art y at the top of the screen, px per art px, body rotation
uniform vec2 u_drift;
uniform float u_time;
uniform vec4 u_sway;   // root, dir
uniform vec4 u_sway2;  // len, amp, speed, phase
uniform float u_loose;
out vec2 v_uv;
void main() {
  v_uv = a_pos;
  vec2 p = mix(u_box.xy, u_box.zw, a_pos);
  if (u_sway2.y > 0.0) {
    float d = max(dot(p - u_sway.xy, u_sway.zw) / u_sway2.x, 0.0);
    float w = pow(min(d, 1.0), 1.6);
    float a = u_time * u_sway2.z + u_sway2.w - d * 2.4 + p.x * 0.0009;
    vec2 side = vec2(-u_sway.w, u_sway.z);
    p += side * u_sway2.y * w * (sin(a) + 0.35 * sin(a * 1.7 + 1.3));
    p += u_sway.zw * u_sway2.y * 0.3 * w * sin(a * 0.8 + 0.7);
    float free = clamp((1080.0 - p.x) / 620.0, 0.0, 1.0) * smoothstep(2250.0, 1950.0, p.y);
    p += vec2(0.45, -1.0) * u_loose * free * free * sin(u_time * 1.3 - free * 1.5);
  }
  // The whole body drifts and turns a little around the point where it leaves the screen.
  vec2 pivot = vec2(1000.0, 4000.0);
  float c = cos(u_view.w), s = sin(u_view.w);
  p = mat2(c, s, -s, c) * (p - pivot) + pivot + u_drift;
  vec2 px = vec2(u_view.x + (3405.0 - p.x) * u_view.z, (u_view.y - p.y) * u_view.z);
  gl_Position = vec4(px / u_res * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`;

const SCREEN_VS = `#version 300 es
in vec2 a_pos;
void main() { gl_Position = vec4(a_pos * 2.0 - 1.0, 0.0, 1.0); }`;

// Shared by the background and the hair, so both show the same water.
const WATER_GLSL = `
uniform sampler2D u_water;
uniform vec2 u_res;
uniform float u_dpr;
uniform float u_deep;  // how far down the screen the water reaches its deepest colour
vec2 screen() { return vec2(gl_FragCoord.x / u_dpr, u_res.y - gl_FragCoord.y / u_dpr); }
vec3 water(vec2 p, float deeper) {
  vec2 uv = p / u_res;
  uv.y = min(uv.y / u_deep, 1.0);
  uv.y = mix(clamp(uv.y, 0.0, 1.0), 1.0, deeper);
  return texture(u_water, uv).rgb;
}`;

const BACKGROUND_FS = `#version 300 es
precision highp float;
${WATER_GLSL}
out vec4 o;
void main() { o = vec4(water(screen(), 0.0), 1.0); }`;

const FIGURE_FS = `#version 300 es
precision highp float;
${WATER_GLSL}
in vec2 v_uv;
uniform sampler2D u_tex;
uniform sampler2D u_eyes;
uniform int u_kind;       // 0 as drawn, 1 water window, 2 solid white, 3 person
uniform float u_depth;    // for water windows, see Layer.water
uniform int u_blink;      // 0 open, 1 half, 2 shut
uniform vec4 u_eyesUv;    // eye area inside the person layer
out vec4 o;
void main() {
  if (u_kind == 2) { o = vec4(1.0, 0.992, 1.0, 1.0); return; }
  vec4 c = texture(u_tex, v_uv); // premultiplied
  if (u_kind == 3 && u_blink > 0) {
    vec2 e = (v_uv - u_eyesUv.xy) / (u_eyesUv.zw - u_eyesUv.xy);
    vec4 lids = textureLod(u_eyes, vec2(e.x, (clamp(e.y, 0.003, 0.997) + float(u_blink - 1)) * 0.5), 0.0);
    if (e.x > 0.0 && e.x < 1.0 && e.y > 0.0 && e.y < 1.0) c = lids;
  }
  if (u_kind == 1 && c.a > 0.0) {
    float dark = 1.0 - smoothstep(0.15, 0.6, c.g / c.a);
    c.rgb = mix(c.rgb, water(screen(), u_depth) * c.a, dark);
  }
  o = c;
}`;

function compile(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost())
      throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed to compile");
  }
  gl.bindAttribLocation(program, 0, "a_pos");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(program) ?? "Program failed to link");
  const cache = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
    return cache.get(name)!;
  };
  return { program, at };
}

async function loadTexture(gl: WebGL2RenderingContext, file: StyledArt, mipmaps: boolean) {
  const img = artImage(file);
  await img.decode();
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  if (mipmaps) gl.generateMipmap(gl.TEXTURE_2D);
  return tex;
}

function layout(W: number, H: number) {
  // Matches the max-aspect-ratio rule in styled.module.css.
  const tall = W / H <= 0.9;
  if (tall) {
    // Same unit as the CSS: one Figma px on the 375 x 812 mobile frame.
    const u = Math.min(W / 375, H / 812);
    const scale = 0.0995 * u;
    return {
      tall,
      left: W / 2 - 170 * u,
      top: 3850,
      scale,
      deep: (370 * u) / H,
    };
  }
  // Crop in on her. The long torso and the crown carry on off screen (about 1000 and 130 art px),
  // which is the slack that lets her float without showing a cut end.
  const scale = H / 3830;
  return {
    tall,
    left: W * 0.42 - 2620 * scale,
    top: 3960,
    scale,
    deep: 1,
  };
}

export type Scene = { setPlaying: (playing: boolean) => void; destroy: () => void };

export async function createScene(canvas: HTMLCanvasElement, signal: AbortSignal): Promise<Scene> {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
  if (!gl) throw new Error("WebGL2 is not available");

  const background = compile(gl, SCREEN_VS, BACKGROUND_FS);
  const figure = compile(gl, FIGURE_VS, FIGURE_FS);

  const [water, eyes, ...layers] = await Promise.all([
    loadTexture(gl, "water", false),
    loadTexture(gl, "eyes", false),
    ...LAYERS.map((l) => loadTexture(gl, l.file, true)),
  ]);
  signal.throwIfAborted();

  const mesh = (points: number[], indices?: number[]) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    if (indices) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    }
    return { vao, count: indices ? indices.length : points.length / 2 };
  };

  const points: number[] = [];
  const indices: number[] = [];
  for (let y = 0; y <= GRID_Y; y++)
    for (let x = 0; x <= GRID_X; x++) {
      points.push(x / GRID_X, y / GRID_Y);
      if (x < GRID_X && y < GRID_Y) {
        const i = y * (GRID_X + 1) + x;
        const below = i + GRID_X + 1;
        indices.push(i, i + 1, below, i + 1, below + 1, below);
      }
    }
  const grid = mesh(points, indices);
  const screen = mesh([0, 0, 1, 0, 0, 1, 1, 1]);
  const panel = (end: [number, number]) =>
    mesh([...PANEL_EDGE, end].flatMap(([x, y]) => [12000, y, x, y]));
  const panelWide = panel(PANEL_END_WIDE);
  const panelTall = panel(PANEL_END_TALL);

  let time = 0;
  let last = 0;
  let frame = 0;
  let playing = false;
  let nextBlink = 2.5;

  const blinkFrame = () => {
    const t = time - nextBlink;
    if (t < 0) return 0;
    if (t < 0.06) return 1;
    if (t < 0.16) return 2;
    if (t < 0.24) return 1;
    nextBlink = time + (Math.random() < 0.2 ? 0.2 : 2.5 + Math.random() * 3.5);
    return 0;
  };

  const draw = () => {
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H || gl.isContextLost()) return;
    // Up to 2x sharpness, but never more than about a 1440p screen's worth of pixels.
    const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.max(1, Math.sqrt(3.7e6 / (W * H))));
    const bw = Math.round(W * dpr);
    const bh = Math.round(H * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    const view = layout(W, H);
    gl.viewport(0, 0, bw, bh);

    const bind = (unit: number, tex: WebGLTexture) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
    };
    const shared = ({ program, at }: typeof figure) => {
      gl.useProgram(program);
      gl.uniform1i(at("u_water"), 0);
      gl.uniform2f(at("u_res"), W, H);
      gl.uniform1f(at("u_dpr"), bh / H);
      gl.uniform1f(at("u_deep"), view.deep);
    };

    // Water
    bind(0, water);
    gl.disable(gl.BLEND);
    shared(background);
    gl.bindVertexArray(screen.vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, screen.count);

    // White side, then the figure
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const { at } = figure;
    shared(figure);
    gl.uniform1f(at("u_time"), time);
    bind(1, eyes);
    gl.uniform1i(at("u_eyes"), 1);
    gl.uniform1i(at("u_tex"), 2);
    const rotation = 0.014 * Math.sin(time * 0.42);
    gl.uniform4f(at("u_view"), view.left, view.top, view.scale, rotation);
    gl.uniform2f(at("u_drift"), 30 * Math.sin(time * 0.37 + 1), 55 * Math.sin(time * 0.6));
    gl.uniform4f(at("u_box"), 0, 0, 1, 1);
    gl.uniform4f(at("u_sway2"), 1, 0, 0, 0);
    gl.uniform1i(at("u_kind"), 2);
    bind(2, layers[0]);
    const side = view.tall ? panelTall : panelWide;
    gl.bindVertexArray(side.vao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, side.count);

    gl.uniform1i(at("u_blink"), blinkFrame());
    gl.bindVertexArray(grid.vao);
    LAYERS.forEach(({ file, box, water, sway }, i) => {
      bind(2, layers[i]);
      const isPerson = file === "person";
      gl.uniform1i(at("u_kind"), isPerson ? 3 : water !== undefined ? 1 : 0);
      gl.uniform1f(at("u_depth"), water ?? 0);
      gl.uniform4fv(at("u_box"), box);
      if (isPerson) {
        const [x0, y0, x1, y1] = box;
        const [a, b, c, d] = EYES_BOX;
        const w = x1 - x0;
        const h = y1 - y0;
        gl.uniform4f(at("u_eyesUv"), (a - x0) / w, (b - y0) / h, (c - x0) / w, (d - y0) / h);
      }
      if (sway) gl.uniform4f(at("u_sway"), ...sway.root, ...sway.dir);
      gl.uniform4f(at("u_sway2"), sway?.len ?? 1, sway?.amp ?? 0, sway?.speed ?? 0, sway?.phase ?? 0);
      gl.uniform1f(at("u_loose"), sway?.loose ?? 0);
      gl.drawElements(gl.TRIANGLES, grid.count, gl.UNSIGNED_SHORT, 0);
    });
  };

  const tick = (now: number) => {
    // Cap the step so nothing jumps after the tab has been in the background.
    time += Math.min((now - last) / 1000, 0.05);
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const observer = new ResizeObserver(draw);
  observer.observe(canvas);
  draw();

  return {
    setPlaying(next) {
      if (next === playing) return;
      playing = next;
      cancelAnimationFrame(frame);
      if (playing) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      [water, eyes, ...layers].forEach((t) => gl.deleteTexture(t));
      gl.deleteProgram(background.program);
      gl.deleteProgram(figure.program);
    },
  };
}

export type GrainShape = "clock" | "drives" | "lock";

const shapes: Record<GrainShape, number> = { drives: 0, lock: 1, clock: 2 };

const vertexSource =
  "attribute vec2 corner; void main() { gl_Position = vec4(corner, 0., 1.); }";

const fragmentSource = `
precision highp float;
uniform float size, detail, isLight;
uniform int shape;
float tone;

float box(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r;
}

float disk(float side, float height, vec2 b, float r) {
  vec2 q = vec2(side, abs(height)) - b + r;
  return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r;
}

float line(vec2 p, vec2 b) {
  return length(p - b * clamp(dot(p, b) / dot(b, b), 0., 1.));
}

vec3 turn(vec3 p, float yaw, float pitch) {
  float c = cos(yaw), s = sin(yaw);
  p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
  c = cos(pitch);
  s = sin(pitch);
  return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
}

float drives(vec3 p) {
  vec3 q = turn(turn(p, 0., -.36), -.5, 0.) + vec3(0., .02, 0.);
  float d = 9.;
  for (int i = 0; i < 4; i++) {
    float level = float(i);
    if (level > detail - .5) break;
    vec3 u = q - vec3(0., -.86 + .53 * level, 0.);
    float drive = disk(length(u.xz), u.y, vec2(1.04, .22), .09);
    if (drive < d) {
      d = drive;
      tone = .62;
      float angle = atan(u.x, u.z);
      if (abs(u.y) < .06 && angle > -.35 && angle < .45) tone = .03;
      if (length(vec2(angle - .75, u.y)) < .075) tone = .03;
      if (u.y > .2 && abs(length(u.xz) - .72) < .035) tone = .2;
    }
  }
  return d;
}

float lock(vec3 p) {
  vec3 q = turn(p, -.52, .2);
  float y = q.y + .42;
  float body = box(vec3(q.x, y, q.z), vec3(.88, .72, .36), .2);
  float slot = max(abs(q.x) - .065 - (.1 - y) * .09, abs(y + .12) - .24);
  float keyhole = min(length(vec2(q.x, y - .1)) - .15, slot);
  if (detail > .5) keyhole = 9.;
  body = max(body, -max(keyhole, .2 - q.z));
  vec3 r = vec3(q.x, q.y - .62, q.z);
  float shackle = r.y > 0.
    ? length(vec2(length(r.xy) - .5, r.z)) - .155
    : max(length(vec2(abs(r.x) - .5, r.z)) - .155, -r.y - .5);
  tone = body < shackle ? (q.z > .15 && keyhole < .02 ? .05 : .62) : 1.;
  float d = min(body, shackle);
  if (detail > .5) {
    vec3 k = turn(p - vec3(1.22, .92, .2), -.35, .1);
    float key = length(vec2(length(k.xy - vec2(0., .27)) - .19, k.z)) - .068;
    key = min(key, box(k - vec3(0., -.2, 0.), vec3(.055, .3, .055), .03));
    key = min(key, box(k - vec3(.12, -.42, 0.), vec3(.12, .05, .045), .02));
    key = min(key, box(k - vec3(.1, -.25, 0.), vec3(.1, .05, .045), .02));
    if (key < d) {
      d = key;
      tone = .5;
    }
  }
  return d;
}

float clock(vec3 p) {
  vec3 q = turn(p, -.5, .16);
  float r = length(q.xy);
  float d = max(disk(r, q.z, vec2(1.14, .27), .12), -max(r - .93, .12 - q.z));
  tone = r < .95 && q.z > 0. && q.z < .2 ? 1. : .55;
  float rim = length(vec2(r - 1.02, q.z - .25)) - .075;
  if (rim < d) {
    d = rim;
    tone = .75;
  }
  float angle = atan(q.x, q.y);
  float hour = floor(angle / .5235988 + .5);
  angle -= hour * .5235988;
  float isQuarter = mod(hour, 3.) < .5 ? 1. : 0.;
  vec3 at = vec3(r * sin(angle), r * cos(angle) - mix(.8, .76, isQuarter), q.z - .13);
  vec3 mark = vec3(mix(.024, .04, isQuarter), mix(.055, .1, isQuarter), .035);
  float turned = detail * 6.2831853;
  vec2 hours = .45 * vec2(sin(turned / 12.), cos(turned / 12.));
  vec2 minutes = .7 * vec2(sin(turned), cos(turned));
  float black = box(at, mark, .01);
  black = min(black, max(line(q.xy, hours) - .055, abs(q.z - .18) - .03));
  black = min(black, max(line(q.xy, minutes) - .038, abs(q.z - .235) - .025));
  black = min(black, disk(r, q.z - .2, vec2(.09), .02));
  if (black < d) {
    d = black;
    tone = .02;
  }
  return d;
}

float scene(vec3 p) {
  if (shape == 0) return drives(p);
  if (shape == 1) return lock(p);
  return clock(p);
}

float shade(vec2 at) {
  vec2 uv = (at / size - .5) * 3.5;
  vec3 p = vec3(uv, 2.2);
  vec3 sun = normalize(vec3(-.3, .6, .75));
  bool isHit = false;
  for (int i = 0; i < 110; i++) {
    float d = scene(p);
    if (d < .003) {
      isHit = true;
      break;
    }
    p.z -= d * .75;
    if (p.z < -2.2) break;
  }
  if (!isHit) {
    vec2 s = vec2(uv.x + sun.x * .35, uv.y + 1.42);
    float shadow = .62 * exp(-(s.x * s.x + s.y * s.y / .018));
    return isLight > .5 ? 0. : min(1., (1. - shadow) * 1.14);
  }
  scene(p);
  float base = tone;
  vec2 e = vec2(.004, -.004);
  vec3 n = normalize(
    e.xyy * scene(p + e.xyy) + e.yyx * scene(p + e.yyx) +
    e.yxy * scene(p + e.yxy) + e.xxx * scene(p + e.xxx)
  );
  float crease = 0., weight = .5;
  for (int i = 1; i <= 4; i++) {
    float h = float(i) * .08;
    crease += (h - scene(p + n * h)) * weight;
    weight *= .5;
  }
  float open = clamp(1. - 3. * crease, 0., 1.);
  float lit = max(0., dot(n, sun));
  float shine = pow(max(0., 2. * lit * n.z - sun.z), 22.) * .5;
  float surface = min(.97, base * (.1 + 1.05 * lit) * open + shine);
  return clamp(surface * (.35 + .65 * min(1., n.z * 1.7)), 0., 1.);
}

float noise(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float grain(vec2 cell) {
  float around = 0.;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) around += noise(cell + vec2(float(x), float(y)));
  }
  return 1. / (1. + exp(-5.6 * (noise(cell) * 1.125 - around * .125)));
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float light = (shade(cell + vec2(.25, .3)) + shade(cell + vec2(.75, .7))) * .5;
  bool isBright = light > grain(cell);
  gl_FragColor = vec4(isBright == (isLight > .5) ? 1. : 0.);
}
`;

const createShader = (
  gl: WebGLRenderingContext,
  type: number,
  source: string
) => {
  const shader = gl.createShader(type);
  if (!shader) {
    throw new Error("Could not create a shader");
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

const createProgram = (gl: WebGLRenderingContext) => {
  const program = gl.createProgram();
  gl.attachShader(program, createShader(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(
    program,
    createShader(gl, gl.FRAGMENT_SHADER, fragmentSource)
  );
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  gl.useProgram.call(gl, program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  return program;
};

const createRenderer = () => {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) {
    return null;
  }
  const program = createProgram(gl);
  return {
    canvas,
    gl,
    size: gl.getUniformLocation(program, "size"),
    detail: gl.getUniformLocation(program, "detail"),
    shape: gl.getUniformLocation(program, "shape"),
    isLight: gl.getUniformLocation(program, "isLight"),
  };
};

let renderer: ReturnType<typeof createRenderer> = null;

const isLightInk = ([red, green, blue]: Uint8ClampedArray) =>
  red * 0.3 + green * 0.59 + blue * 0.11 > 127;

const getRenderer = () => {
  if (!renderer || renderer.gl.isContextLost()) {
    renderer = createRenderer();
  }
  return renderer;
};

export const canDrawGrain = () => getRenderer() !== null;

export const readGrain = (
  shape: GrainShape,
  detail: number,
  size: number,
  ink: Uint8ClampedArray
): Uint8Array => {
  const grains = new Uint8Array(size * size);
  const current = getRenderer();
  if (!current) {
    return grains;
  }
  const { canvas, gl } = current;
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
  }
  gl.viewport(0, 0, size, size);
  gl.uniform1f(current.size, size);
  gl.uniform1f(current.detail, detail);
  gl.uniform1i(current.shape, shapes[shape]);
  gl.uniform1f(current.isLight, isLightInk(ink) ? 1 : 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  const pixels = new Uint8Array(size * size * 4);
  gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const source = ((size - 1 - row) * size + column) * 4;
      grains[row * size + column] = pixels[source] > 0 ? 1 : 0;
    }
  }
  return grains;
};

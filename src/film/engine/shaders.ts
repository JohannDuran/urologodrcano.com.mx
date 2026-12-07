/** Sombreadores propios: baratos (sin texturas) y con el brillo "vidrio" de la marca. */

/** Ruido de gradiente 3D con derivadas (valor en .x, gradiente en .yzw). */
export const noiseGLSL = /* glsl */ `
  vec3 hash33(vec3 p) {
    p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }
  vec4 noised(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec3 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
    vec3 ga = hash33(i + vec3(0.0, 0.0, 0.0));
    vec3 gb = hash33(i + vec3(1.0, 0.0, 0.0));
    vec3 gc = hash33(i + vec3(0.0, 1.0, 0.0));
    vec3 gd = hash33(i + vec3(1.0, 1.0, 0.0));
    vec3 ge = hash33(i + vec3(0.0, 0.0, 1.0));
    vec3 gf = hash33(i + vec3(1.0, 0.0, 1.0));
    vec3 gg = hash33(i + vec3(0.0, 1.0, 1.0));
    vec3 gh = hash33(i + vec3(1.0, 1.0, 1.0));
    float va = dot(ga, f - vec3(0.0, 0.0, 0.0));
    float vb = dot(gb, f - vec3(1.0, 0.0, 0.0));
    float vc = dot(gc, f - vec3(0.0, 1.0, 0.0));
    float vd = dot(gd, f - vec3(1.0, 1.0, 0.0));
    float ve = dot(ge, f - vec3(0.0, 0.0, 1.0));
    float vf = dot(gf, f - vec3(1.0, 0.0, 1.0));
    float vg = dot(gg, f - vec3(0.0, 1.0, 1.0));
    float vh = dot(gh, f - vec3(1.0, 1.0, 1.0));
    return vec4(
      va + u.x * (vb - va) + u.y * (vc - va) + u.z * (ve - va) + u.x * u.y * (va - vb - vc + vd) + u.y * u.z * (va - vc - ve + vg) + u.z * u.x * (va - vb - ve + vf) + (-va + vb + vc - vd + ve - vf - vg + vh) * u.x * u.y * u.z,
      ga + u.x * (gb - ga) + u.y * (gc - ga) + u.z * (ge - ga) + u.x * u.y * (ga - gb - gc + gd) + u.y * u.z * (ga - gc - ge + gg) + u.z * u.x * (ga - gb - ge + gf) + (-ga + gb + gc - gd + ge - gf - gg + gh) * u.x * u.y * u.z +
      du * (vec3(vb - va, vc - va, ve - va) + vec3(u.y, u.z, u.x) * vec3(va - vb - vc + vd, va - vc - ve + vg, va - vb - ve + vf) + vec3(u.z, u.x, u.y) * vec3(va - vb - ve + vf, va - vb - vc + vd, va - vc - ve + vg) + vec3(u.y * u.z, u.z * u.x, u.x * u.y) * (-va + vb + vc - vd + ve - vf - vg + vh))
    );
  }
  vec4 fbmd(vec3 p) {
    float a = 0.5;
    vec4 r = vec4(0.0);
    for (int i = 0; i < OCT; i++) {
      vec4 n = noised(p);
      r += vec4(n.x, n.yzw * 1.0) * a;
      p = p * 2.03 + vec3(1.7, 9.2, 3.1);
      a *= 0.5;
    }
    return r;
  }
`

/** Vista endoscópica del interior del riñón: mucosa húmeda iluminada por la luz del endoscopio. */
export const tunnelVert = /* glsl */ `
  uniform float uTime;
  varying vec3 vW;
  varying vec3 vLocal;
  void main() {
    vec3 p = position;
    float fold = sin(p.z * 1.7 + atan(p.y, p.x) * 3.0) * 0.10 + sin(p.z * 0.6 - uTime * 0.35) * 0.08;
    p.xy *= 1.0 + fold;
    vLocal = p;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vW = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

export const tunnelFrag = /* glsl */ `
  uniform float uTime;
  uniform float uRelief;
  varying vec3 vW;
  varying vec3 vLocal;
  #define OCT 3
  ${noiseGLSL}
  void main() {
    vec3 toCam = cameraPosition - vW;
    float dist = length(toCam);
    vec3 V = toCam / dist;
    vec3 base = normalize(vec3(-vW.x, -vW.y, 0.0));

    // Relieve: pliegues anchos y rugosidad fina
    vec4 big = fbmd(vec3(vW.xy * 0.9, vW.z * 0.55));
    vec4 fine = fbmd(vW * 5.0 + 7.0);
    vec3 g = big.yzw * 0.55 + fine.yzw * 0.16;
    vec3 N = normalize(base - (g - dot(g, base) * base));

    // Luz de endoscopio en la cámara
    vec3 L = V;
    float ndl = max(dot(N, L), 0.0);
    float atten = 1.0 / (1.0 + dist * dist * 0.075);
    vec3 H = normalize(L + V);

    // Vasos finos (ruido en crestas) sobre mucosa rosada
    float vn = fbmd(vec3(vLocal.x * 1.7, vLocal.y * 1.7, vLocal.z * 0.9) * 2.4).x;
    float vessel = smoothstep(0.075, 0.0, abs(vn));
    float vn2 = fbmd(vec3(vLocal.x * 3.6, vLocal.y * 3.6, vLocal.z * 1.8) * 2.4 + 11.0).x;
    float vessel2 = smoothstep(0.05, 0.0, abs(vn2)) * 0.6;

    float tone = clamp(big.x * 1.4 + 0.5, 0.0, 1.0);
    vec3 mucosa = mix(vec3(0.46, 0.10, 0.085), vec3(0.88, 0.40, 0.30), tone);
    mucosa = mix(mucosa, vec3(0.93, 0.58, 0.50), uRelief * 0.55);
    mucosa = mix(mucosa, vec3(0.45, 0.04, 0.05), clamp(vessel + vessel2, 0.0, 1.0) * 0.8);

    // Brillo húmedo: pequeños reflejos que cambian con el micro-relieve
    float wet = pow(max(dot(N, H), 0.0), 70.0) * (0.55 + 0.45 * smoothstep(-0.1, 0.5, fine.x));
    float sheen = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    vec3 col = mucosa * (0.14 + 1.55 * ndl * atten);
    col += vec3(1.0, 0.86, 0.78) * wet * atten * 2.4;
    col += vec3(0.8, 0.22, 0.16) * sheen * 0.18 * atten;
    // Profundidad: se oscurece hacia el fondo, con tono rojizo
    col = mix(vec3(0.03, 0.005, 0.01), col, exp(-dist * 0.07));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`

export const laserVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const laserFrag = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  varying vec2 vUv;
  void main() {
    float across = abs(vUv.x - 0.5) * 2.0;
    float core = smoothstep(0.55, 0.0, across);
    float glow = smoothstep(1.0, 0.0, across);
    float flow = 0.75 + 0.25 * sin(vUv.y * 40.0 - uTime * 28.0);
    float flick = 0.88 + 0.12 * sin(uTime * 60.0);
    vec3 col = mix(vec3(1.0, 0.5, 0.16), vec3(1.0, 0.97, 0.88), core);
    float a = (core * 0.95 + glow * glow * 0.55) * flow * flick * uPower;
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`

export const dustVert = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uSpeed;
  uniform float uRange;
  attribute float aSeed;
  varying float vA;
  void main() {
    vec3 p = position;
    p.z = mod(p.z + uTime * uSpeed * (0.4 + aSeed), uRange) - uRange * 0.5;
    p.x += sin(uTime * 0.3 + aSeed * 40.0) * 0.12;
    p.y += cos(uTime * 0.27 + aSeed * 31.0) * 0.12;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.5 + aSeed) * (14.0 / max(-mv.z, 0.5));
    vA = (0.25 + aSeed * 0.75) * smoothstep(0.0, 1.5, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

export const dustFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d) * vA * uOpacity;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`

export const glowVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const glowFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(smoothstep(1.0, 0.0, d), 2.2) * uPower;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`

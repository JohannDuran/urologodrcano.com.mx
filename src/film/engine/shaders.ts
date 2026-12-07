/** Sombreadores propios: baratos (sin texturas) y con el brillo "vidrio" de la marca. */

export const organVert = /* glsl */ `
  uniform float uTime;
  uniform float uBreath;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  void main() {
    vec3 p = position;
    p += normal * sin(uTime * 1.25 + position.y * 2.2 + position.x * 1.6) * 0.014 * uBreath;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    vP = position;
    gl_Position = projectionMatrix * mv;
  }
`

export const organFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uRim;
  uniform vec3 uHot;
  uniform float uGlow;
  uniform float uAlpha;
  uniform float uDim;
  uniform float uTime;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vP;
  void main() {
    vec3 n = normalize(vN);
    float fres = pow(1.0 - max(dot(n, normalize(vV)), 0.0), 2.3);
    float light = 0.5 + 0.5 * dot(n, normalize(vec3(0.45, 0.8, 0.6)));
    float bands = 0.5 + 0.5 * sin(vP.y * 13.0 + sin(vP.x * 5.0 + uTime * 0.5) * 1.6);
    vec3 col = uColor * (0.22 + 0.62 * light) + uRim * fres * 1.15 + uRim * bands * 0.045;
    col += uHot * uGlow * (0.30 + fres * 1.3);
    col *= mix(1.0, 0.32, uDim);
    float a = (0.20 + fres * 0.72 + uGlow * 0.38) * uAlpha;
    a = mix(a, a * 0.30, uDim);
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`

export const tunnelVert = /* glsl */ `
  uniform float uTime;
  varying vec3 vP;
  varying float vDepth;
  void main() {
    vec3 p = position;
    float fold = sin(p.z * 1.7 + atan(p.y, p.x) * 3.0) * 0.10 + sin(p.z * 0.6 - uTime * 0.35) * 0.08;
    p.xy *= 1.0 + fold;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vP = p;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

export const tunnelFrag = /* glsl */ `
  uniform float uTime;
  uniform float uRelief;
  varying vec3 vP;
  varying float vDepth;
  void main() {
    float ang = atan(vP.y, vP.x);
    float vein = smoothstep(0.5, 0.0, abs(sin(ang * 5.0 + sin(vP.z * 0.9) * 1.8) * sin(vP.z * 1.4 + uTime * 0.15)));
    float wave = smoothstep(0.82, 1.0, sin(vP.z * 1.15 - uTime * 1.9));
    vec3 deep = mix(vec3(0.13, 0.015, 0.17), vec3(0.34, 0.05, 0.36), 0.5 + 0.5 * sin(vP.z * 0.6 - uTime * 0.4));
    vec3 calm = vec3(0.20, 0.10, 0.46);
    vec3 col = mix(deep, calm, uRelief);
    col += vein * mix(vec3(0.95, 0.22, 0.70), vec3(0.62, 0.45, 1.0), uRelief) * 0.34;
    col += wave * vec3(0.55, 0.20, 0.70) * 0.30;
    col *= exp(-vDepth * 0.085);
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
    vec3 col = mix(vec3(1.0, 0.25, 0.82), vec3(1.0, 0.96, 0.9), core);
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

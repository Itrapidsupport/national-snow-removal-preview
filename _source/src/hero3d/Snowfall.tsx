import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/** Headlights in the hero photo (hero-night, 4:3), normalized image coords measured from the photo. */
const LIGHTS: [number, number][] = [[0.605, 0.705], [0.81, 0.725]]
const IMG_RATIO = 4 / 3

const vert = /* glsl */ `
  uniform float uTime; uniform float uWind; uniform float uH; uniform vec2 uL0; uniform vec2 uL1; uniform float uAspect;
  attribute float aSeed; attribute float aSize;
  varying float vGlow; varying float vAlpha;
  void main() {
    vec3 p = position;
    float fall = 0.35 + aSeed * 0.55;
    p.y = mod(p.y - uTime * fall + 20.0, 8.0) - 4.0;
    p.x += sin(uTime * (0.6 + aSeed) + aSeed * 40.0) * 0.12 + uWind * (0.6 + p.z * 0.1);
    p.x = mod(p.x + 6.0, 12.0) - 6.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vec2 ndc = gl_Position.xy / gl_Position.w;
    vec2 uv = vec2(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
    vec2 d0 = (uv - uL0) * vec2(uAspect, 1.0); vec2 d1 = (uv - uL1) * vec2(uAspect, 1.0);
    // headlight cones: bright near the lamps, falling off with distance, stronger below/in front
    vGlow = exp(-dot(d0, d0) * 7.0) + exp(-dot(d1, d1) * 7.0);
    vAlpha = (0.3 + 0.7 * smoothstep(-9.0, -3.0, mv.z)) * (1.0 - 0.55 * smoothstep(-3.0, -1.5, mv.z)) * (0.35 + 0.65 * aSeed);
    gl_PointSize = aSize * uH * (1.0 / -mv.z) * 0.004;
  }`
const frag = /* glsl */ `
  varying float vGlow; varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float r = dot(c, c);
    if (r > 0.25) discard;
    float soft = smoothstep(0.25, 0.0, r); soft *= soft;
    vec3 col = mix(vec3(0.80, 0.86, 0.92), vec3(1.0, 0.98, 0.93), clamp(vGlow, 0.0, 1.0));
    float a = soft * vAlpha * (0.28 + 1.6 * vGlow);
    gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
  }`

/** Map image-normalized points to canvas UV under object-fit: cover with the given object-position. */
function coverUv(pt: [number, number], w: number, h: number, pos: [number, number]): THREE.Vector2 {
  const s = Math.max(w / (IMG_RATIO * 100), h / 100)
  const iw = IMG_RATIO * 100 * s, ih = 100 * s
  const ox = (w - iw) * pos[0], oy = (h - ih) * pos[1]
  return new THREE.Vector2((ox + pt[0] * iw) / w, (oy + pt[1] * ih) / h)
}

function Flakes({ count, pos, pointer }: { count: number; pos: [number, number]; pointer: { current: number } }) {
  const { size } = useThree()
  const mat = useRef<THREE.ShaderMaterial>(null)
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const p = new Float32Array(count * 3), seed = new Float32Array(count), sz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 12
      p[i * 3 + 1] = (Math.random() - 0.5) * 8
      p[i * 3 + 2] = -1.5 - Math.random() * 7
      seed[i] = Math.random()
      sz[i] = 5 + Math.random() * 11
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    g.setAttribute('aSize', new THREE.BufferAttribute(sz, 1))
    return g
  }, [count])
  const uniforms = useMemo(() => ({
    uTime: { value: 0 }, uWind: { value: 0 }, uH: { value: 800 }, uAspect: { value: 1 },
    uL0: { value: new THREE.Vector2() }, uL1: { value: new THREE.Vector2() },
  }), [])
  useFrame((_, dt) => {
    const u = mat.current?.uniforms; if (!u) return
    u.uTime.value += Math.min(dt, 0.05)
    u.uWind.value += ((pointer.current - 0.5) * 0.9 - u.uWind.value) * 0.03
    u.uH.value = size.height
    u.uAspect.value = size.width / size.height
    u.uL0.value.copy(coverUv(LIGHTS[0], size.width, size.height, pos))
    u.uL1.value.copy(coverUv(LIGHTS[1], size.width, size.height, pos))
  })
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

export default function Snowfall({ pos, lite, onReady }: { pos: [number, number]; lite: boolean; onReady: () => void }) {
  const pointer = useRef(0.5)
  return (
    <div className="absolute inset-0" onPointerMove={(e) => { pointer.current = e.clientX / window.innerWidth }}>
      <Canvas dpr={lite ? [1, 1.25] : [1, 1.75]} gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        camera={{ position: [0, 0, 0], fov: 55, near: 0.1, far: 20 }} onCreated={() => requestAnimationFrame(onReady)} aria-hidden="true">
        <Flakes count={lite ? 900 : 2200} pos={pos} pointer={pointer} />
      </Canvas>
    </div>
  )
}

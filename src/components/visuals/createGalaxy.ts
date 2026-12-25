import * as THREE from 'three';

const desktopStars = 26_000;
const phoneStars = 10_000;
const maxRadius = 2.92;
// Streamlines in the dust shader and point cloud share a logarithmic spiral.
const winding = 4.45;
const curvature = 3.1;
const haloVertexShader = `
  varying vec2 vUV;
  void main() {
    vUV = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export function createGalaxy() {
  const root = new THREE.Group();
  const disc = new THREE.Group();
  root.add(disc);

  const positions = new Float32Array(desktopStars * 3);
  const radii = new Float32Array(desktopStars);
  const sizes = new Float32Array(desktopStars);
  const phases = new Float32Array(desktopStars);
  let seed = 2181;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const dust = (spread: number) => (random() < 0.5 ? -1 : 1) * Math.pow(random(), 2.6) * spread;
  for (let index = 0; index < desktopStars; index++) {
    const radius = Math.pow(random(), 1.28);
    // Two long arms carry most of the light. Shorter spurs break their symmetry.
    const primary = index % 7 < 6;
    const arm = (index % 2) * Math.PI;
    const r = radius * (primary ? 1 : 0.78);
    const bend = winding * Math.log1p(curvature * r);
    const angle = arm + bend + (primary ? 0 : 1.16 + 0.36 * r) + dust(0.21);
    const armRadius = maxRadius * r;
    const spread = (0.066 + r * 0.21) * maxRadius;
    positions[index * 3] = Math.cos(angle) * armRadius + dust(spread);
    positions[index * 3 + 1] = Math.sin(angle) * armRadius + dust(spread);
    positions[index * 3 + 2] = dust(0.32 * Math.exp(-radius * 4) + 0.045);
    radii[index] = r;
    const isBright = random() > 0.99;
    sizes[index] = isBright ? 2.6 + random() : 0.52 + Math.pow(random(), 2.4) * 1.32;
    phases[index] = random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  const daylight = { value: false };
  const stars = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uDaylight: daylight,
      uPixelRatio: { value: 1 },
      uTurn: { value: 0 },
      uCore: { value: new THREE.Color() },
      uGold: { value: new THREE.Color() },
      uArm: { value: new THREE.Color() },
      uDust: { value: new THREE.Color() },
      uRim: { value: new THREE.Color() },
      uOpacity: { value: 1 },
    },
    vertexShader: `
      attribute float aRadius;
      attribute float aSize;
      attribute float aPhase;
      uniform bool uDaylight;
      uniform float uPixelRatio;
      uniform float uTurn;
      varying float vRadius;
      varying float vTwinkle;
      varying float vGlint;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(aSize * uPixelRatio * 20.0 / -view.z, 1.35, 9.0);
        vRadius = aRadius;
        vTwinkle = 0.86 + 0.14 * sin(aPhase + uTurn * 16.0);
        vGlint = step(2.5, aSize) * pow(0.5 + 0.5 * sin(aPhase + uTurn * 28.0), 4.0);
        vTwinkle *= 1.0 - smoothstep(0.75, 1.04, aRadius);
        if (uDaylight) {
          // Keep the densest stars along the arms and fade scattered outer dust.
          float r = length(position.xy) / ${maxRadius};
          float phase = atan(position.y, position.x) - ${winding} * log(1.0 + ${curvature} * r);
          float lane = smoothstep(-0.2, 0.95, cos(2.0 * phase));
          float focus = mix(1.0, lane, smoothstep(0.08, 0.32, r));
          vTwinkle *= (0.18 + 0.82 * focus) * (1.0 - smoothstep(0.72, 1.03, r));
          gl_PointSize *= 1.0 + 0.45 * focus;
        }
      }
    `,
    fragmentShader: `
      uniform vec3 uCore;
      uniform vec3 uGold;
      uniform vec3 uArm;
      uniform vec3 uDust;
      uniform vec3 uRim;
      uniform float uOpacity;
      varying float vRadius;
      varying float vTwinkle;
      varying float vGlint;
      void main() {
        float radial = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0);
        float glow = pow(radial, 1.4);
        float spark = pow(radial, 6.0);
        vec3 color = mix(uCore, uGold, smoothstep(0.02, 0.2, vRadius));
        color = mix(color, uArm, smoothstep(0.17, 0.52, vRadius));
        color = mix(color, uDust, smoothstep(0.45, 0.82, vRadius));
        color = mix(color, uRim, smoothstep(0.74, 1.0, vRadius));
        color = mix(color, uCore, vGlint);
        gl_FragColor = vec4(color, (glow + spark * 0.37) * (vTwinkle + vGlint * 0.45) * uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const starField = new THREE.Points(geometry, stars);
  starField.renderOrder = 2;
  disc.add(starField);

  const halo = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uDaylight: daylight,
      uInk: { value: new THREE.Color('#202342') },
      uCopper: { value: new THREE.Color('#c54b15') },
      uTint: { value: new THREE.Color('#ff8439') },
    },
    vertexShader: haloVertexShader,
    fragmentShader: `
      varying vec2 vUV;
      uniform bool uDaylight;
      uniform vec3 uInk;
      uniform vec3 uCopper;
      uniform vec3 uTint;

      float hash(vec2 p) {
        vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }

      float noise2d(vec2 p) {
        vec2 cell = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(cell), hash(cell + vec2(1, 0)), f.x),
          mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1)), f.x), f.y
        );
      }

      // Paint the disc itself on light backgrounds so gaps between stars
      // still carry the spiral silhouette at small screen sizes.
      vec4 daylightDisc(vec2 p, float r, float wave) {
        float clouds = 0.54 * noise2d(p * 12.0) + 0.30 * noise2d(p * 38.0)
                     + 0.16 * noise2d(p * 103.0);
        float phase = wave + 0.51 * (clouds - 0.5);
        float gap = 1.0 - cos(2.0 * phase);
        float ridge = exp(-5.0 * gap);
        float mist = exp(-1.25 * gap);
        float taper = 1.0 - smoothstep(0.48, 1.0, r);
        float streak = exp(-18.0 * (1.0 - cos(2.0 * phase + 0.77)));
        float density = (0.54 * ridge + 0.43 * mist + 0.24 * streak) * (0.48 + clouds);
        float bulge = exp(-18.0 * r * r);
        float opacity = taper * (density + 0.86 * bulge + 0.09 * clouds);
        float inner = 1.0 - smoothstep(0.11, 0.44, r);
        vec3 tint = mix(uInk, uCopper, inner * inner);
        float glow = exp(-100.0 * r * r);
        tint = mix(tint, uTint, glow);
        tint = mix(tint, vec3(1.0, 0.96, 0.78), exp(-530.0 * r * r));
        return vec4(tint, min(1.0, opacity));
      }

      void main() {
        vec2 p = (vUV - 0.5) * 2.0;
        float r = length(p);
        if (r >= 1.0) discard;
        float theta = atan(p.y, p.x + 0.00001);
        float bend = ${winding} * log(1.0 + ${curvature} * r);
        float wave = theta - bend + 0.055 * sin(13.0 * r + theta);
        if (uDaylight) {
          gl_FragColor = daylightDisc(p, r, wave);
        } else {
          float knots = noise2d(p * 16.0) * 0.67 + noise2d(p * 57.0) * 0.33;
          float arm = exp(-3.8 * (1.0 - cos(2.0 * wave + 0.50 * (knots - 0.5))));
          float dust = arm * (0.28 + knots) * (1.0 - smoothstep(0.52, 0.98, r));
          float nucleus = exp(-150.0 * r * r);
          float haze = 0.55 * exp(-21.0 * r * r) + 0.38 * dust;
          vec3 tint = mix(uTint, vec3(1.0, 0.94, 0.78), nucleus);
          gl_FragColor = vec4(tint, min(1.0, nucleus + haze) * 0.87);
        }
        #include <colorspace_fragment>
      }
    `,
  });
  const core = new THREE.Mesh(new THREE.PlaneGeometry(2 * maxRadius, 2 * maxRadius), halo);
  core.renderOrder = 1;
  disc.add(core);

  let angle = 0;
  return {
    root,
    resize(width: number, pixelRatio: number) {
      const count = THREE.MathUtils.clamp(Math.round(width * 31), phoneStars, desktopStars);
      geometry.setDrawRange(0, count);
      stars.uniforms.uPixelRatio.value = pixelRatio * THREE.MathUtils.clamp(width / 730, 0.62, 1.16);
    },
    setTheme(dark: boolean) {
      daylight.value = !dark;
      const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      stars.blending = blending;
      halo.blending = blending;
      stars.uniforms.uCore.value.set(dark ? '#fff7e6' : '#fffae5');
      stars.uniforms.uGold.value.set(dark ? '#ffaa6d' : '#ffb635');
      stars.uniforms.uArm.value.set(dark ? '#ff7a27' : '#ff823b');
      stars.uniforms.uDust.value.set(dark ? '#ee7324' : '#959eda');
      stars.uniforms.uRim.value.set(dark ? '#bd571e' : '#424973');
      stars.uniforms.uOpacity.value = dark ? 0.64 : 0.95;
    },
    draw(delta: number, pointer: THREE.Vector2) {
      angle += delta * 0.082;
      root.rotation.set(-pointer.y * 0.07, pointer.x * 0.13, 0.19);
      disc.rotation.set(0.97, 0, -4.88 + angle);
      stars.uniforms.uTurn.value = angle;
    },
    dispose() {
      geometry.dispose();
      stars.dispose();
      core.geometry.dispose();
      halo.dispose();
    },
  };
}

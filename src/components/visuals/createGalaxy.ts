import * as THREE from 'three';

const desktopStars = 18_000;
const phoneStars = 8_500;
const maxRadius = 2.92;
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
    const radius = Math.pow(random(), 1.62);
    // Two long arms carry most of the light. Shorter spurs break their symmetry.
    const primary = index % 7 < 5;
    const arm = (index % 2) * Math.PI;
    const r = radius * (primary ? 1 : 0.78);
    const bend = 3.7 * Math.log1p(3.1 * r);
    const angle = arm + bend + (primary ? 0 : 1.16 + 0.36 * r) + dust(0.28);
    const armRadius = maxRadius * r;
    const spread = (0.044 + r * 0.21) * maxRadius;
    positions[index * 3] = Math.cos(angle) * armRadius + dust(spread);
    positions[index * 3 + 1] = Math.sin(angle) * armRadius + dust(spread);
    positions[index * 3 + 2] = dust(0.24 * Math.exp(-radius * 4) + 0.045);
    radii[index] = r;
    const isBright = random() > 0.995;
    sizes[index] = isBright ? 2.4 + random() : 0.46 + Math.pow(random(), 2.4) * 1.43;
    phases[index] = random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  const stars = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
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
      uniform float uPixelRatio;
      uniform float uTurn;
      varying float vRadius;
      varying float vTwinkle;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(aSize * uPixelRatio * 18.0 / -view.z, 1.35, 6.5);
        vRadius = aRadius;
        vTwinkle = 0.88 + 0.12 * sin(aPhase + uTurn * 12.0);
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
      void main() {
        float radial = max(0.0, 1.0 - length(gl_PointCoord - 0.5) * 2.0);
        float glow = pow(radial, 1.65);
        float spark = pow(radial, 6.0);
        vec3 color = mix(uCore, uGold, smoothstep(0.02, 0.2, vRadius));
        color = mix(color, uArm, smoothstep(0.17, 0.52, vRadius));
        color = mix(color, uDust, smoothstep(0.45, 0.82, vRadius));
        color = mix(color, uRim, smoothstep(0.74, 1.0, vRadius));
        gl_FragColor = vec4(color, (glow + spark * 0.37) * vTwinkle * uOpacity);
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
    uniforms: { uTint: { value: new THREE.Color() }, uOpacity: { value: 1 } },
    vertexShader: haloVertexShader,
    fragmentShader: `
      varying vec2 vUV;
      uniform vec3 uTint;
      uniform float uOpacity;
      void main() {
        vec2 p = (vUV - 0.5) * 2.0;
        float r = length(p);
        float theta = atan(p.y, p.x + 0.00001);
        float bend = 3.7 * log(1.0 + 3.1 * r);
        float wave = theta - bend + 0.055 * sin(13.0 * r + theta);
        float arm = exp(-5.5 * (1.0 - cos(2.0 * wave)));
        float knots = 0.74 + 0.26 * sin(26.0 * r - 3.0 * theta);
        float dust = arm * knots * smoothstep(0.05, 0.22, r) * (1.0 - smoothstep(0.48, 0.98, r));
        float nucleus = exp(-240.0 * r * r);
        float haze = 0.55 * exp(-25.0 * r * r) + 0.38 * dust;
        vec3 tint = mix(uTint, vec3(1.0, 0.94, 0.78), nucleus);
        gl_FragColor = vec4(tint, min(1.0, nucleus + haze) * uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const core = new THREE.Mesh(new THREE.PlaneGeometry(2 * maxRadius, 2 * maxRadius), halo);
  core.renderOrder = 1;
  disc.add(core);

  let angle = 0;
  let viewportScale = 1;
  return {
    root,
    resize(width: number, pixelRatio: number) {
      geometry.setDrawRange(0, width < 600 ? phoneStars : desktopStars);
      stars.uniforms.uPixelRatio.value = pixelRatio;
      viewportScale = width < 600 ? 1.27 : 1;
    },
    setTheme(dark: boolean) {
      const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      stars.blending = blending;
      halo.blending = blending;
      stars.uniforms.uCore.value.set(dark ? '#fff7e6' : '#ba6d30');
      stars.uniforms.uGold.value.set(dark ? '#f5b06c' : '#a95832');
      stars.uniforms.uArm.value.set(dark ? '#ff7034' : '#9d452d');
      stars.uniforms.uDust.value.set(dark ? '#a56b4e' : '#724b46');
      stars.uniforms.uRim.value.set(dark ? '#655f91' : '#665578');
      stars.uniforms.uOpacity.value = dark ? 0.89 : 0.71;
      halo.uniforms.uTint.value.set(dark ? '#ffac53' : '#e7a169');
      halo.uniforms.uOpacity.value = dark ? 0.76 : 0.37;
    },
    draw(delta: number, pointer: THREE.Vector2) {
      angle += delta * 0.082;
      root.rotation.set(-pointer.y * 0.07, pointer.x * 0.13, -0.57);
      root.scale.setScalar(viewportScale);
      disc.rotation.set(0.96, 0, 0.42 + angle);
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

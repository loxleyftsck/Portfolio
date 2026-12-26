import { useEffect, useRef } from 'react';
import { createGalaxy, starFragment } from './createCinematicGalaxy';
import * as THREE from 'three';

/** Owns its WebGL resources and animation loop, independently of UI motion. */
export default function HeroScene({ paused }: { paused: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const syncRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      // Stars use their own radial falloff. The transparent halo needs no MSAA.
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      // The sibling artwork remains visible when WebGL is unavailable.
      return;
    }
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 9.6);
    const galaxy = createGalaxy();
    scene.add(galaxy.root);

    // Deterministic particles: identical composition across reloads.
    const particlePositions = new Float32Array(980 * 3);
    for (let i = 0; i < particlePositions.length / 3; i++) {
      const angle = i * 2.399963;
      const radius = .78 + (i * .41421356237 % 1) * 3.53;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = Math.sin(angle) * radius * 0.8;
      particlePositions[i * 3 + 2] = Math.sin(i * 0.81) * 1.6 - 1;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { clock: { value: 0 }, scale: { value: 1 }, daylight: { value: false } },
      vertexShader: `
        uniform float clock, scale;
        varying float sparkle, brightness, distanceOut;
        void main() {
          vec4 eye = modelViewMatrix*vec4(position,1.);
          gl_Position = projectionMatrix*eye;
          float seed = float(gl_VertexID);
          sparkle = .98*step(.979,fract(seed*.26139));
          float edge = max(abs(gl_Position.x),abs(gl_Position.y))/gl_Position.w;
          brightness = (1.-smoothstep(.78,1.,edge)) * (.58+.30*sin(clock*.72+seed)) * (.8+sparkle);
          distanceOut = .67;
          gl_PointSize = scale*(2.4 + 18.*sparkle)*9.6/-eye.z;
        }`,
      fragmentShader: starFragment,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    particles.renderOrder = 4;
    scene.add(particles);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = new THREE.Vector2();
    const pointerTarget = new THREE.Vector2();
    const applyTheme = () => {
      const dark = document.documentElement.classList.contains('dark');
      renderer.toneMappingExposure = dark ? 1.35 : 0.95;
      galaxy.setTheme(dark);
      particleMaterial.uniforms.daylight.value = !dark;
      particleMaterial.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    };
    applyTheme();
    let visible = true;
    let contextLost = false;
    let frame = 0;
    let time = 0;
    let lastFrame = 0;
    const draw = (delta = 0) => {
      galaxy.draw(delta, pointer);
      particleMaterial.uniforms.clock.value = time;
      particles.position.set(-pointer.x * .19, pointer.y * .12, 0);
      particles.rotation.z = time * 0.015;
      renderer.render(scene, camera);
      if (!host.dataset.ready) host.dataset.ready = 'true';
    };
    const canAnimate = () => visible && !document.hidden && !pausedRef.current && !reducedMotion.matches && !contextLost;
    const tick = (timestamp: number) => {
      frame = 0;
      if (!canAnimate()) return;
      // Cap updates at 30fps; no work is scheduled offscreen or while paused.
      const elapsed = timestamp - lastFrame;
      if (elapsed >= 1000 / 30 - 0.5) {
        const delta = Math.min(elapsed / 1000, 0.1);
        time += delta;
        pointer.lerp(pointerTarget, 1 - Math.exp(-delta * 5));
        lastFrame = timestamp;
        draw(delta);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reducedMotion.matches) {
        pointer.set(0, 0);
        pointerTarget.set(0, 0);
      }
      if (!contextLost && visible && !document.hidden) draw();
      if (canAnimate()) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    syncRef.current = sync;
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      const pixelRatio = Math.min(window.devicePixelRatio, width < 600 ? 1.25 : 1.5);
      renderer.setDrawingBufferSize(width, height, pixelRatio);
      galaxy.resize(width, pixelRatio);
      particleMaterial.uniforms.scale.value = pixelRatio * THREE.MathUtils.clamp(width / 750, .64, 1.1);
      camera.aspect = width / height;
      // Keep the disc sized to the width of the art, even on a shallow hero.
      camera.zoom = Math.min(camera.aspect, 1.55);
      camera.updateProjectionMatrix();
      sync();
    };
    const hero = host.closest<HTMLElement>('#hero') ?? host;
    const onPointerMove = (event: PointerEvent) => {
      if (!canAnimate() || event.pointerType === 'touch') return;
      const bounds = hero.getBoundingClientRect();
      pointerTarget.set((event.clientX - bounds.left) / bounds.width * 2 - 1,
        (event.clientY - bounds.top) / bounds.height * 2 - 1);
    };
    const onPointerLeave = () => pointerTarget.set(0, 0);
    const onContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frame);
      delete host.dataset.ready;
    };
    const onContextRestored = () => { contextLost = false; resize(); };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(host);
    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    const themeObserver = new MutationObserver(() => { applyTheme(); sync(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    resize();

    return () => {
      themeObserver.disconnect();
      cancelAnimationFrame(frame);
      syncRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      galaxy.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      delete host.dataset.ready;
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    syncRef.current?.();
  }, [paused]);

  return (
    <div className="scene-container" aria-hidden="true">
      <div className="scene-host" ref={hostRef} />
      <div className="scene-fallback" />
    </div>
  );
}

/* Three.js glass-card fan for the hero (v36, directive 5 + Human fix).
   Lazy-loaded after the hero text; real app icon/image textures shown
   WHOLE (contain + padding, never cropped); big rounded glass cards
   fanned with depth, bright edge highlight and a soft sheen; camera
   fitted to the host so the fan fills its half of the hero on desktop
   and the full width on mobile. Pixel ratio capped at 2; drawing
   pauses off-screen; static fallback stays without WebGL / reduced
   motion. */
import * as THREE from '/vendor/three.module.min.js';

const host = document.getElementById('hero-3d');
if (host && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  try { init(); } catch (e) { /* static fallback stays */ }
}

const CARD = 2.15;          /* card width/height in scene units */
const FAN_W = 5.35;         /* fitted fan width  */
const FAN_H = 3.0;         /* fitted fan height */

function roundedRectPath(x, px, py, w, h, r) {
  x.beginPath();
  x.moveTo(px + r, py);
  x.arcTo(px + w, py, px + w, py + h, r);
  x.arcTo(px + w, py + h, px, py + h, r);
  x.arcTo(px, py + h, px, py, r);
  x.arcTo(px, py, px + w, py, r);
  x.closePath();
}

function textureFor(item) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const S = 512;
      const c = document.createElement('canvas');
      c.width = c.height = S;
      const x = c.getContext('2d');
      /* clean glass-white card face so icon colours read true */
      const bg = x.createLinearGradient(0, 0, 0, S);
      bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, '#edf3ee');
      x.fillStyle = bg; x.fillRect(0, 0, S, S);
      /* whole icon, contained with padding — never cropped */
      const pad = 46, box = S - pad * 2;
      const s = Math.min(box / img.width, box / img.height);
      const w = img.width * s, h = img.height * s;
      x.save();
      roundedRectPath(x, pad, pad, box, box, 92);
      x.clip();
      x.fillStyle = '#f4f7f4'; x.fillRect(pad, pad, box, box);
      try { x.filter = 'saturate(1.95) contrast(1.18)'; } catch (e) { /* older canvas */ }
      x.drawImage(img, (S - w) / 2, (S - h) / 2, w, h);
      x.restore();
      /* icon tile edge + glass sheen baked lightly into the face */
      roundedRectPath(x, pad, pad, box, box, 92);
      x.strokeStyle = 'rgba(24,48,36,.16)'; x.lineWidth = 3; x.stroke();
      const sheen = x.createLinearGradient(0, 0, S * 0.85, S);
      sheen.addColorStop(0, 'rgba(255,255,255,.55)');
      sheen.addColorStop(0.30, 'rgba(255,255,255,.10)');
      sheen.addColorStop(0.62, 'rgba(255,255,255,0)');
      x.fillStyle = sheen; x.fillRect(0, 0, S, S);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      /* extrude-cap UVs are shape coords (-CARD/2..CARD/2) */
      t.repeat.set(1 / (CARD + 0.07), 1 / (CARD + 0.07));
      t.offset.set(0.5, 0.5);
      resolve(t);
    };
    img.onerror = () => resolve(null);
    img.src = item.image
      ? item.image
      : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent((item.svg || '').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" '));
  });
}

function roundedShape(size, r) {
  const s = new THREE.Shape(), a = -size / 2, b = size / 2;
  s.moveTo(a + r, a);
  s.lineTo(b - r, a); s.quadraticCurveTo(b, a, b, a + r);
  s.lineTo(b, b - r); s.quadraticCurveTo(b, b, b - r, b);
  s.lineTo(a + r, b); s.quadraticCurveTo(a, b, a, b - r);
  s.lineTo(a, a + r); s.quadraticCurveTo(a, a, a + r, a);
  return s;
}

async function init() {
  const items = JSON.parse(decodeURIComponent(host.dataset.icons || '[]')).slice(0, 3); /* three big cards: every icon whole, none half-hidden */
  if (!items.length) return;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 60);
  camera.position.set(0, 0.15, 10);
  scene.add(new THREE.AmbientLight(0xffffff, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(4, 6, 7); scene.add(key);
  const rim = new THREE.DirectionalLight(0xcdf0da, 1.6);
  rim.position.set(-6, 3, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffffff, 0.55);
  fill.position.set(-4, -2, 6); scene.add(fill);

  const group = new THREE.Group();
  scene.add(group);

  /* soft grounding shadow under the fan (fake, no shadow map cost) */
  (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 64, 8, 128, 64, 124);
    g.addColorStop(0, 'rgba(20,52,36,.30)'); g.addColorStop(1, 'rgba(20,52,36,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 128);
    const tex = new THREE.CanvasTexture(c);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 1.1),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.position.set(0, -1.52, -0.9);
    group.add(m);
  })();

  const textures = await Promise.all(items.map(textureFor));
  const shape = roundedShape(CARD, 0.36);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.13, bevelEnabled: true, bevelThickness: 0.035,
    bevelSize: 0.035, bevelSegments: 3, curveSegments: 24,
  });
  geo.translate(0, 0, -0.065);
  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: 0x93d3ae, roughness: 0.08, metalness: 0, clearcoat: 1,
    clearcoatRoughness: 0.08, transparent: true, opacity: 0.94,
  });
  const outlinePts = shape.getPoints(48).map((p) => new THREE.Vector3(p.x, p.y, 0.105));
  const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);

  const n = items.length;
  items.forEach((item, i) => {
    const t = (n === 1 ? 0 : i / (n - 1) - 0.5); /* -0.5..0.5 fan */
    const face = new THREE.MeshPhysicalMaterial({
      ...(textures[i] ? { map: textures[i] } : {}), color: 0xffffff,
      roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12,
    });
    const card = new THREE.Mesh(geo, [face, edgeMat]);
    /* bright glass edge highlight around the face */
    const outline = new THREE.LineLoop(outlineGeo,
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }));
    card.add(outline);
    const pivot = new THREE.Group();
    const centre = 1 - Math.abs(t) * 2; /* 1 centre -> 0 edges */
    card.scale.setScalar(0.94 + centre * 0.18);
    pivot.add(card);
    pivot.position.set(t * 3.25, -Math.abs(t) * 0.50 + centre * 0.16, -Math.abs(t) * 1.05);
    pivot.rotation.set(0.03, t * 0.46, -t * 0.42); /* fanned, depth behind centre */
    group.add(pivot);
  });
  group.rotation.x = -0.03;

  const resize = () => {
    const w = host.clientWidth || 320, h = host.clientHeight || 260;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    /* fit the whole fan inside the host, whichever axis binds */
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const dist = Math.max((FAN_H / 2) / tan, (FAN_W / 2) / (tan * camera.aspect)) * 1.04;
    camera.position.z = dist;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });
  host.appendChild(renderer.domElement);
  host.classList.add('is-3d');
  window.__hero3d = { renderer, frames: 0, startedAt: performance.now() };

  let visible = true, raf = 0;
  const clock = new THREE.Clock();
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const t = clock.getElapsedTime();
    group.rotation.y = Math.sin(t * 0.45) * 0.055; /* calm sway shows glass depth */
    group.position.y = Math.sin(t * 0.8) * 0.035;
    renderer.render(scene, camera);
    window.__hero3d.frames++;
  };
  new IntersectionObserver((es) => {
    const now = es[0].isIntersecting;
    if (now && !visible) { visible = true; clock.start(); loop(); }
    if (!now && visible) { visible = false; cancelAnimationFrame(raf); }
  }, { threshold: 0.05 }).observe(host);
  loop();
}

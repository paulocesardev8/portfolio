// WebGL laptop, ported from the Sintonia site. Loaded with import() only on desktops with WebGL2.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Dictionary } from '@/i18n/get-dictionary';
import { CODE_LINES } from './screenCode';
import { BULB_PATHS } from './Laptop';

/** Live state written by the Hero scroll scene and read every frame here. */
export type HeroState = {
  mode: 'wave' | 'photo' | 'code' | 'build';
  on: boolean;
  build: number;
  buildLines: string[];
  damp: number;
  mx: number;
  my: number;
  hasMouse: boolean;
  p: number;
  intro: boolean;
  reduceMotion: boolean;
};

type Assets = { photo: string; hero: Dictionary['hero'] };

const AMB = '#FF8A3D', HI = '#FFD9BF', PINK = '#FF4F8B', BG = '#120904';
const COLORS: Record<string, string> = { c: 'rgba(255,138,61,.55)', k: PINK, s: HI, '': AMB };
const MONO = '"JetBrains Mono", ui-monospace, monospace';

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const seg = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

/** Mounts the WebGL laptop inside `rig` (the CSS laptop's container). Returns a cleanup function. */
export function mountLaptop(rig: HTMLElement, ss: HeroState, assets: Assets): () => void {
  const enter = rig.querySelector<HTMLElement>('.rig-enter')!;
  const lidEl = rig.querySelector<HTMLElement>('.lid')!;
  const scrEl = rig.querySelector<HTMLElement>('.screen')!;
  const tiltEl = rig.querySelector<HTMLElement>('.tilt')!;
  const canvas = document.createElement('canvas');
  canvas.className = 'gl-laptop';
  canvas.setAttribute('aria-hidden', 'true');
  enter.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 5, 4);
  scene.add(key);
  const warm = new THREE.PointLight(0xff6208, 9, 12, 1.6);
  warm.position.set(-2.5, 0.5, 2.5);
  scene.add(warm);
  const rim = new THREE.PointLight(0xc30147, 6, 12, 1.6);
  rim.position.set(3, 1.5, -2.5);
  scene.add(rim);

  // materials
  const body = new THREE.MeshStandardMaterial({ color: 0x222428, metalness: 0.8, roughness: 0.34 });
  const bodyDark = new THREE.MeshStandardMaterial({ color: 0x17181b, metalness: 0.6, roughness: 0.45 });
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x0c0d0e, metalness: 0.2, roughness: 0.7 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.3, roughness: 0.15 });

  // live screen (2D canvas texture)
  const SW = 1024, SH = 640;
  const sc = document.createElement('canvas');
  sc.width = SW;
  sc.height = SH;
  const sx = sc.getContext('2d')!;
  const screenTex = new THREE.CanvasTexture(sc);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = 8;
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false });

  // lid logo: a "PC" monogram in the brand gradient
  const lc = document.createElement('canvas');
  lc.width = lc.height = 512;
  const lx = lc.getContext('2d')!;
  const lg = lx.createLinearGradient(0, 0, 512, 512);
  lg.addColorStop(0, '#C30147');
  lg.addColorStop(0.55, '#E8621A');
  lg.addColorStop(1, '#FF6208');
  lx.fillStyle = lg;
  lx.font = `700 230px ${MONO}`;
  lx.textAlign = 'center';
  lx.textBaseline = 'middle';
  lx.fillText('PC', 256, 270);
  const logoTex = new THREE.CanvasTexture(lc);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  const logoMat = new THREE.MeshBasicMaterial({ map: logoTex, transparent: true, toneMapped: false });

  // geometry (units: width 3.4)
  const W = 3.4, D = 2.3, BT = 0.12, LT = 0.07, LH = 2.2;
  const pivot = new THREE.Group();
  scene.add(pivot);
  const front = new THREE.Group();
  pivot.add(front);
  const inner = new THREE.Group();
  front.add(inner);

  const base = new THREE.Mesh(new RoundedBoxGeometry(W, BT, D, 4, 0.05), body);
  base.position.y = BT / 2;
  inner.add(base);
  const well = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.01, D * 0.42), bodyDark);
  well.position.set(0, BT + 0.001, -D * 0.17);
  inner.add(well);
  const cols = 14, rows = 5, kw = (W * 0.84) / cols, kd = (D * 0.4) / rows;
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(kw * 0.82, 0.03, kd * 0.78, 2, 0.008), keyMat, cols * rows);
  const m4 = new THREE.Matrix4();
  let k = 0;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      m4.makeTranslation(-W * 0.42 + kw * (c + 0.5), BT + 0.012, -D * 0.37 + kd * (r + 0.5));
      keys.setMatrixAt(k++, m4);
    }
  inner.add(keys);
  const pad = new THREE.Mesh(
    new RoundedBoxGeometry(W * 0.3, 0.008, D * 0.26, 2, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x22242a, metalness: 0.7, roughness: 0.25 }),
  );
  pad.position.set(0, BT + 0.002, D * 0.27);
  inner.add(pad);
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, W * 0.8, 20), bodyDark);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, BT + 0.02, -D / 2 + 0.05);
  inner.add(hinge);
  const shc = document.createElement('canvas');
  shc.width = shc.height = 256;
  const shx = shc.getContext('2d')!;
  const rg = shx.createRadialGradient(128, 128, 10, 128, 128, 128);
  rg.addColorStop(0, 'rgba(0,0,0,.65)');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  shx.fillStyle = rg;
  shx.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 1.5, D * 1.6),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shc), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.005;
  inner.add(shadow);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, BT, -D / 2 + 0.04);
  inner.add(lidPivot);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(W, LH, LT, 4, 0.05), body);
  lid.position.set(0, LH / 2, 0);
  lidPivot.add(lid);
  const bezel = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.08, LH - 0.08), bezelMat);
  bezel.position.set(0, LH / 2, LT / 2 + 0.001);
  lidPivot.add(bezel);
  const SWW = W - 0.22, SHH = SWW / 1.6;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(SWW, SHH), screenMat);
  scr.position.set(0, LH / 2 + 0.06, LT / 2 + 0.003);
  lidPivot.add(scr);
  const camDot = new THREE.Mesh(new THREE.CircleGeometry(0.018, 16), new THREE.MeshBasicMaterial({ color: 0x111111 }));
  camDot.position.set(0, LH - 0.07, LT / 2 + 0.003);
  lidPivot.add(camDot);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), logoMat);
  logo.position.set(0, LH / 2, -LT / 2 - 0.002);
  logo.rotation.y = Math.PI;
  lidPivot.add(logo);

  const OPEN = -0.2, CLOSED = Math.PI / 2 - 0.035;
  front.rotation.x = -OPEN;
  lidPivot.rotation.x = OPEN;
  inner.updateMatrixWorld(true);
  front.updateMatrixWorld(true);
  const c0 = front.worldToLocal(scr.getWorldPosition(new THREE.Vector3()));
  inner.position.sub(c0);

  // size and framing matched to the CSS laptop
  function layout() {
    const rw = rig.offsetWidth;
    const sw = scrEl.offsetWidth || 1;
    const cx = lidEl.offsetLeft + scrEl.offsetLeft + scrEl.offsetWidth / 2;
    const cy = lidEl.offsetTop + scrEl.offsetTop + scrEl.offsetHeight / 2;
    const cw = Math.round(rw * 1.9), ch = Math.round(rw * 1.45);
    Object.assign(canvas.style, { width: `${cw}px`, height: `${ch}px`, left: `${Math.round(cx - cw / 2)}px`, top: `${Math.round(cy - ch / 2)}px` });
    renderer.setSize(cw, ch, false);
    camera.aspect = cw / ch;
    const visW = (SWW * cw) / sw;
    const dist = visW / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  layout();
  addEventListener('resize', layout);
  document.fonts?.ready.then(layout);

  // screen drawing
  const photo = new Image();
  photo.src = assets.photo;
  const h = assets.hero;
  function label(tl: string, tr: string, y: number, cl?: string, cr?: string) {
    sx.font = `500 22px ${MONO}`;
    sx.textBaseline = 'middle';
    sx.fillStyle = cl || HI;
    sx.textAlign = 'left';
    sx.fillText(tl, 52, y);
    sx.fillStyle = cr || AMB;
    sx.textAlign = 'right';
    sx.fillText(tr, SW - 52, y);
    sx.textAlign = 'left';
  }
  function glow(on: boolean) {
    sx.shadowColor = on ? 'rgba(255,138,61,.6)' : 'transparent';
    sx.shadowBlur = on ? 10 : 0;
  }
  let powerT = -1, lastMode = '', glitchT = 0, bulbDone = false;
  const BULB = BULB_PATHS.map((d) => new Path2D(d));

  function drawBulb(e: number) {
    const flick = [0, 1, 0, 1, 1, 0, 1];
    let lit = 0;
    if (e > 1350) lit = 1;
    else if (e > 900) lit = flick[Math.floor((e - 900) / 65) % flick.length];
    const fade = 1 - Math.min(1, Math.max(0, (e - 2150) / 450));
    sx.save();
    sx.globalAlpha = fade;
    if (lit) {
      const g = sx.createRadialGradient(SW / 2, SH / 2, 10, SW / 2, SH / 2, SH * 0.6);
      g.addColorStop(0, 'rgba(255,170,90,.35)');
      g.addColorStop(1, 'rgba(255,98,8,0)');
      sx.fillStyle = g;
      sx.fillRect(0, 0, SW, SH);
    }
    sx.translate(SW / 2 - 32 * 6, SH / 2 - 30 * 6 - 20);
    sx.scale(6, 6);
    sx.lineWidth = 2.6;
    sx.lineCap = sx.lineJoin = 'round';
    sx.strokeStyle = lit ? AMB : 'rgba(255,138,61,.28)';
    sx.shadowColor = 'rgba(255,138,61,.9)';
    sx.shadowBlur = lit ? 30 : 0;
    BULB.forEach((p2, i) => {
      if (i === 0 && !lit) return;
      if (i === 2) sx.strokeStyle = lit ? '#FFF1E2' : 'rgba(255,217,191,.3)';
      sx.stroke(p2);
      if (i === 2) sx.strokeStyle = lit ? AMB : 'rgba(255,138,61,.28)';
    });
    if (lit) {
      sx.fillStyle = 'rgba(255,196,140,.22)';
      sx.fill(BULB[1]);
    }
    sx.restore();
    return fade;
  }

  function drawScreen(t: number) {
    sx.setTransform(1, 0, 0, 1, 0, 0);
    sx.fillStyle = '#000';
    sx.fillRect(0, 0, SW, SH);
    if (!ss.on) {
      powerT = -1;
      screenTex.needsUpdate = true;
      return;
    }
    if (powerT < 0) powerT = t;
    const pw = Math.min(1, (t - powerT) / 900);
    const mode = ss.mode;
    if (mode !== lastMode) {
      lastMode = mode;
      glitchT = t;
    }
    const gl = t - glitchT < 140;
    sx.save();
    const sy = pw < 0.45 ? 0.006 : (pw - 0.45) / 0.55;
    const sxx = pw < 0.45 ? pw / 0.45 : 1;
    sx.translate(SW / 2, SH / 2);
    sx.scale(sxx, Math.max(0.006, sy));
    if (gl) sx.transform(1, 0, -0.04, 1, 0, 0);
    sx.translate(-SW / 2, -SH / 2);
    sx.fillStyle = BG;
    sx.fillRect(0, 0, SW, SH);
    const be = t - powerT;
    const showBulb = !bulbDone && mode === 'wave' && be < 2600;
    if (!showBulb && be >= 2600) bulbDone = true;
    if (mode !== 'wave') bulbDone = true;
    if (showBulb) sx.globalAlpha = 1 - drawBulb(be);
    if (showBulb && be < 2150) {
      /* bulb only */
    } else if (mode === 'wave') {
      sx.strokeStyle = 'rgba(255,138,61,.14)';
      sx.lineWidth = 1.5;
      for (let i = 0; i <= 10; i++) {
        const x = 70 + (i * (SW - 140)) / 10;
        sx.beginPath(); sx.moveTo(x, 70); sx.lineTo(x, SH - 70); sx.stroke();
      }
      for (let i = 0; i <= 8; i++) {
        const y = 70 + (i * (SH - 140)) / 8;
        sx.beginPath(); sx.moveTo(70, y); sx.lineTo(SW - 70, y); sx.stroke();
      }
      const pts: [number, number][] = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60;
        pts.push([70 + u * (SW - 140), SH - 150 - u * 300 + Math.sin(u * 9 + t / 600) * 28 + Math.sin(u * 3.1 + t / 900) * 18]);
      }
      const gr = sx.createLinearGradient(0, 120, 0, SH - 70);
      gr.addColorStop(0, 'rgba(255,138,61,.35)');
      gr.addColorStop(1, 'rgba(255,138,61,0)');
      sx.beginPath();
      pts.forEach((p, i) => (i ? sx.lineTo(p[0], p[1]) : sx.moveTo(p[0], p[1])));
      sx.lineTo(SW - 70, SH - 70);
      sx.lineTo(70, SH - 70);
      sx.closePath();
      sx.fillStyle = gr;
      sx.fill();
      glow(true);
      sx.strokeStyle = AMB;
      sx.lineWidth = 5;
      sx.beginPath();
      pts.forEach((p, i) => (i ? sx.lineTo(p[0], p[1]) : sx.moveTo(p[0], p[1])));
      sx.stroke();
      const e = pts[pts.length - 1];
      sx.fillStyle = HI;
      sx.beginPath();
      sx.arc(e[0], e[1], 8 + Math.sin(t / 200) * 2, 0, 7);
      sx.fill();
      glow(false);
      label(h.waveTop, 'LCP 0.9 s', 36);
      label(h.waveBottomLeft, h.waveBottomRight, SH - 36, AMB, AMB);
      sx.globalAlpha = 1;
    } else if (mode === 'photo') {
      if (photo.complete && photo.naturalWidth) {
        const s = Math.max(SW / photo.naturalWidth, SH / photo.naturalHeight);
        const w = photo.naturalWidth * s, hh = photo.naturalHeight * s;
        sx.filter = 'grayscale(1) contrast(1.15)';
        sx.drawImage(photo, (SW - w) / 2, (SH - hh) * 0.25, w, hh);
        sx.filter = 'none';
        sx.globalCompositeOperation = 'multiply';
        sx.fillStyle = AMB;
        sx.fillRect(0, 0, SW, SH);
        sx.globalCompositeOperation = 'source-over';
      }
      label((Math.floor(t / 500) % 2 ? '● ' : '  ') + 'REC', 'paulo.cam', 36, '#FF3B5C', AMB);
      label(h.photoBottomLeft, h.photoBottomRight, SH - 36, AMB, AMB);
    } else {
      glow(true);
      sx.font = `500 30px ${MONO}`;
      sx.textBaseline = 'top';
      const lh = 42;
      let y = 50;
      if (mode === 'code') {
        CODE_LINES.forEach((ln) => {
          let x = 62;
          ln.forEach(([txt, c]) => {
            sx.fillStyle = COLORS[c];
            sx.fillText(txt, x, y);
            x += sx.measureText(txt).width;
          });
          y += lh;
        });
      } else {
        const lines = ss.buildLines.slice(0, Math.max(0, ss.build));
        lines.forEach((ln) => {
          const ok = ln.includes('class="ok"');
          const txt = ln.replace(/<[^>]+>/g, '');
          if (ok) {
            sx.fillStyle = HI;
            sx.fillText(txt.charAt(0), 62, y);
            sx.fillStyle = AMB;
            sx.fillText(txt.slice(1), 62 + sx.measureText(txt.charAt(0)).width, y);
          } else {
            sx.fillStyle = AMB;
            sx.fillText(txt, 62, y);
          }
          y += lh * 0.86;
        });
        if (Math.floor(t / 500) % 2) {
          const last = lines.length ? lines[lines.length - 1].replace(/<[^>]+>/g, '') : '';
          sx.fillStyle = AMB;
          sx.fillRect(62 + sx.measureText(last).width + 4, y - lh * 0.86 + 4, 17, 30);
        }
      }
      glow(false);
    }
    sx.restore();
    // scanlines, vignette and glare
    sx.fillStyle = 'rgba(0,0,0,.2)';
    for (let y = 0; y < SH; y += 4) sx.fillRect(0, y, SW, 2);
    const vg = sx.createRadialGradient(SW / 2, SH / 2, SH * 0.35, SW / 2, SH / 2, SW * 0.62);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.55)');
    sx.fillStyle = vg;
    sx.fillRect(0, 0, SW, SH);
    const gg = sx.createLinearGradient(0, 0, SW * 0.6, SH * 0.8);
    gg.addColorStop(0, 'rgba(255,255,255,.08)');
    gg.addColorStop(0.5, 'rgba(255,255,255,0)');
    sx.fillStyle = gg;
    sx.fillRect(0, 0, SW, SH);
    if (gl) {
      sx.fillStyle = 'rgba(255,217,191,.12)';
      sx.fillRect(0, 0, SW, SH);
    }
    screenTex.needsUpdate = true;
  }

  let introT = -1, ready = false, raf = 0;
  function frame(t: number) {
    raf = requestAnimationFrame(frame);
    const p = ss.p;
    const r = rig.getBoundingClientRect();
    if (p >= 0.999 || r.bottom < -200 || r.top > innerHeight + 200) return;

    if (ss.intro && introT < 0) introT = t;
    const it = introT < 0 ? 0 : (t - introT) / 1000;
    const flip = easeIO(seg(it, 0.1, 1.5));
    const open = easeOut(seg(it, 0.55, 1.45));
    lidPivot.rotation.x = CLOSED + (OPEN - CLOSED) * open;
    logo.visible = open < 0.9;

    const damp = ss.damp;
    let ry: number, rx: number;
    if (ss.hasMouse) {
      ry = ss.mx * 0.42;
      rx = 0.06 + ss.my * 0.16;
    } else {
      ry = Math.sin(t / 1900) * 0.2;
      rx = 0.06 + Math.sin(t / 2600) * 0.06;
    }
    pivot.rotation.x = (1 - flip) * 1.05 + flip * rx * damp;
    pivot.rotation.y = (1 - flip) * -0.75 + flip * ry * damp;
    pivot.rotation.z = (1 - flip) * 0.12;

    // near the zoom, hand over to the CSS laptop (it does the sharp dive into the screen)
    const hand = seg(p, 0.78, 0.8);
    canvas.style.opacity = ready ? String(1 - hand) : '';
    tiltEl.style.opacity = ready ? String(hand) : '';
    if (hand >= 1) return;

    drawScreen(t);
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      rig.classList.add('three');
    }
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', layout);
    rig.classList.remove('three');
    tiltEl.style.opacity = '';
    renderer.dispose();
    pmrem.dispose();
    canvas.remove();
  };
}

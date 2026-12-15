// DGM villa designer. Parametric villa generator.
import * as THREE from 'three';
import { RoomEnvironment } from './js/RoomEnvironment.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rnd = (a, b) => a + Math.random() * (b - a);
// ---------------- options ----------------
const STYLES = { modern: 'Contemporary', classic: 'Classic' };
const FLOORS = { g1: ['G+1', 2], g1r: ['G+1+R', 2.35], bg1r: ['B+G+1+R', 3.2] };
const WALLS = { limestone: 'White limestone', travertine: 'Travertine', basalt: 'Dark basalt', render: 'White render' };
const ACC = { walnut: 'Walnut slats', bronzep: 'Bronze panels', travertine: 'Travertine', basalt: 'Basalt' };
const S = {
  style: 'modern', sqft: 17000, floors: 'bg1r', wall: 'limestone', acc: 'walnut', glaze: .75,
  pool: true, palms: true, majlis: true, terrace: true, bwall: false,
  mode: 'materials', time: 'dusk', spin: true, roof: 'flat', fin: 'deck', frame: 'alu', gdoor: 'sliding',
};
const pitched = () => false;
const TEX = {};
function canvas(n = 512) { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; }
function paint(key) {
  if (TEX[key]) return TEX[key];
  const [c, g] = canvas(512); const N = 512;
  const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;
  const noise = (n, a, col) => { for (let i = 0; i < n; i++) { g.fillStyle = col ? col() : `rgba(0,0,0,${rnd(0, a)})`; g.fillRect(rnd(0, N), rnd(0, N), rnd(1, 3), rnd(1, 3)); } };
  switch (key) {
    case 'brick': {
      g.fillStyle = '#cdbfa8'; g.fillRect(0, 0, N, N);
      for (let r = 0; r < 32; r++) { const off = (r % 2) * 24; for (let x = -48; x < N + 48; x += 48) {
        g.fillStyle = hsl(rnd(8, 22), rnd(38, 55), rnd(36, 50)); g.fillRect(x + off + 1, r * 16 + 1, 46, 14);
        g.fillStyle = `rgba(255,220,190,${rnd(0, .08)})`; g.fillRect(x + off + 1, r * 16 + 1, 46, 4); } }
      noise(4000, .12); break; }
    case 'stone': {
      g.fillStyle = '#8f8574'; g.fillRect(0, 0, N, N); let y = 0;
      while (y < N) { const h = Math.round(rnd(9, 22)); let x = -rnd(0, 60);
        while (x < N) { const w = rnd(34, 120); const l = rnd(52, 72); g.fillStyle = hsl(rnd(30, 45), rnd(10, 22), l); g.fillRect(x + 1, y + 1, w - 2, h - 2); x += w; } y += h; }
      noise(5000, .14); break; }
    case 'limestone': { g.fillStyle = '#ece7dc'; g.fillRect(0, 0, N, N);
      for (let y = 0; y < N; y += 64) for (let x = 0; x < N; x += 128) { g.fillStyle = hsl(rnd(38, 46), rnd(14, 22), rnd(86, 91)); g.fillRect(x + ((y / 64) % 2) * 64 - 64 + 1, y + 1, 126, 62); g.fillRect(x + ((y / 64) % 2) * 64 + 64 + 1, y + 1, 126, 62); }
      noise(5000, .03); break; }
    case 'travertine': { g.fillStyle = '#d9c7a8'; g.fillRect(0, 0, N, N);
      for (let k = 0; k < 150; k++) { g.strokeStyle = `rgba(${k % 3 ? '150,120,80' : '255,245,225'},${rnd(.05, .2)})`; g.lineWidth = rnd(.6, 3.5); g.beginPath(); const y = rnd(0, N); g.moveTo(0, y); g.bezierCurveTo(170, y + rnd(-5, 5), 340, y + rnd(-5, 5), N, y); g.stroke(); }
      for (let y = 0; y < N; y += 128) { g.fillStyle = 'rgba(90,70,40,.22)'; g.fillRect(0, y, N, 1.5); } noise(2500, .06); break; }
    case 'basalt': { g.fillStyle = '#2f3134'; g.fillRect(0, 0, N, N);
      for (let y = 0; y < N; y += 64) for (let x = 0; x < N; x += 170.67) { g.fillStyle = hsl(215, rnd(3, 8), rnd(17, 24)); g.fillRect(x + 1, y + 1, 168.6, 62); } noise(7000, .12); break; }
    case 'walnut': { for (let x = 0; x < N; x += 16) { g.fillStyle = hsl(24 + rnd(-3, 3), 38 + rnd(-6, 6), 27 + rnd(-5, 6)); g.fillRect(x, 0, 12, N); g.fillStyle = '#17100b'; g.fillRect(x + 12, 0, 4, N); } noise(3000, .1); break; }
    case 'bronzep': { g.fillStyle = '#4a3d2f'; g.fillRect(0, 0, N, N); for (let x = 0; x < N; x += 128) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, 0, 2, N); g.fillStyle = 'rgba(255,220,170,.08)'; g.fillRect(x + 2, 0, 2, N); } noise(3000, .06); break; }
    case 'sand': g.fillStyle = '#d8c5a2'; g.fillRect(0, 0, N, N); noise(26000, 0, () => hsl(rnd(32, 42), rnd(25, 40), rnd(62, 82), .5)); break;
    case 'deck': { g.fillStyle = '#d9cdb8'; g.fillRect(0, 0, N, N); for (let y = 0; y < N; y += 128) for (let x = 0; x < N; x += 256) { g.fillStyle = hsl(38, rnd(14, 20), rnd(78, 84)); g.fillRect(x + 2, y + 2, 252, 124); } noise(3000, .04); break; }
    case 'screen': { g.clearRect(0, 0, N, N); g.strokeStyle = '#c9a25b'; g.lineWidth = 7; const s = 64;
      for (let y = 0; y <= N; y += s) for (let x = 0; x <= N; x += s) { g.beginPath(); g.moveTo(x, y + s / 2); g.lineTo(x + s / 2, y); g.lineTo(x + s, y + s / 2); g.lineTo(x + s / 2, y + s); g.closePath(); g.stroke(); g.strokeRect(x + s * .3, y + s * .3, s * .4, s * .4); } break; }
    case 'render': g.fillStyle = '#ece6da'; g.fillRect(0, 0, N, N); noise(9000, .035); break;
    case 'cedar': case 'larch': case 'charred': {
      const base = key === 'cedar' ? [28, 45, 48] : key === 'larch' ? [38, 6, 63] : [30, 6, 13];
      for (let x = 0; x < N; x += 32) { g.fillStyle = hsl(base[0] + rnd(-4, 4), base[1] + rnd(-6, 6), base[2] + rnd(-6, 6)); g.fillRect(x, 0, 31, N);
        for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(0,0,0,${rnd(.04, .12)})`; g.beginPath(); const xx = x + rnd(3, 28); g.moveTo(xx, 0); g.bezierCurveTo(xx + rnd(-4, 4), 170, xx + rnd(-4, 4), 340, xx, N); g.stroke(); }
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 31, 0, 1, N); }
      if (key === 'charred') noise(6000, .2, () => `rgba(255,255,255,${rnd(0, .05)})`); break; }
    case 'clay': {
      g.fillStyle = '#5a2c1e'; g.fillRect(0, 0, N, N);
      for (let r = 0; r < 24; r++) { const off = (r % 2) * 18; for (let x = -36; x < N + 36; x += 36) {
        g.fillStyle = hsl(rnd(10, 20), rnd(45, 60), rnd(30, 44)); g.fillRect(x + off + 1, r * 21.33, 34, 20);
        g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + off + 1, r * 21.33 + 17, 34, 3); } }
      noise(3000, .15); break; }
    case 'slate': {
      g.fillStyle = '#25282c'; g.fillRect(0, 0, N, N);
      for (let r = 0; r < 22; r++) { const off = (r % 2) * 21; for (let x = -42; x < N + 42; x += 42) {
        const l = rnd(22, 32); g.fillStyle = hsl(215, rnd(6, 12), l); g.fillRect(x + off + 1, r * 23.3, 40, 22);
        g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + off + 1, r * 23.3 + 20, 40, 2); } } break; }
    case 'seam': g.fillStyle = '#4a4f54'; g.fillRect(0, 0, N, N); for (let x = 0; x < N; x += 102) { g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x, 0, 3, N); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 3, 0, 3, N); } noise(2000, .05); break;
    case 'sedum': g.fillStyle = '#6d7a45'; g.fillRect(0, 0, N, N);
      for (let i = 0; i < 16000; i++) { const v = Math.random(); g.fillStyle = v < .55 ? hsl(rnd(70, 95), rnd(28, 45), rnd(28, 42)) : v < .82 ? hsl(rnd(10, 25), rnd(35, 55), rnd(35, 48)) : hsl(rnd(40, 52), rnd(40, 60), rnd(50, 60)); g.beginPath(); g.arc(rnd(0, N), rnd(0, N), rnd(1, 3.2), 0, 7); g.fill(); } break;
    case 'membrane': g.fillStyle = '#5b5f62'; g.fillRect(0, 0, N, N); noise(5000, .06); break;
    case 'grass': g.fillStyle = '#6b7a46'; g.fillRect(0, 0, N, N);
      for (let i = 0; i < 26000; i++) { g.strokeStyle = hsl(rnd(68, 95), rnd(25, 45), rnd(26, 46), .6); g.beginPath(); const x = rnd(0, N), y = rnd(0, N); g.moveTo(x, y); g.lineTo(x + rnd(-1.5, 1.5), y - rnd(2, 6)); g.stroke(); } break;
    case 'gravel': g.fillStyle = '#b8a98d'; g.fillRect(0, 0, N, N); noise(22000, 0, () => hsl(rnd(30, 45), rnd(10, 25), rnd(45, 80), .8)); break;
    case 'paving': g.fillStyle = '#b9b3a7'; g.fillRect(0, 0, N, N);
      for (let y = 0; y < N; y += 128) for (let x = 0; x < N; x += 192) { g.fillStyle = hsl(40, 6, rnd(66, 74)); g.fillRect(x + 2, y + 2, 188, 124); } noise(4000, .05); break;
    case 'oak': g.fillStyle = '#b4874f'; g.fillRect(0, 0, N, N);
      for (let k = 0; k < 90; k++) { g.strokeStyle = `rgba(80,45,15,${rnd(.05, .18)})`; g.lineWidth = rnd(.5, 2); g.beginPath(); const y = rnd(0, N); g.moveTo(0, y); g.bezierCurveTo(170, y + rnd(-10, 10), 340, y + rnd(-10, 10), N, y); g.stroke(); } break;
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  TEX[key] = t; return t;
}
export function swatchURL(key) { paint(key); return TEX[key].image.toDataURL('image/jpeg', .7); }

// ---------------- materials ----------------
const MC = {};
const std = (o) => new THREE.MeshStandardMaterial(o);
function mat(key) {
  const id = S.mode + ':' + key; if (MC[id]) return MC[id];
  let m;
  if (S.mode === 'card') {
    if (key === 'glass') m = std({ color: 0xc9cdcb, roughness: .35 });
    else if (key === 'ground') m = std({ color: 0xe6e1d5, roughness: 1 });
    else if (key === 'paving' || key === 'gravel' || key === 'court' || key === 'courtIn') m = std({ color: 0xdcd6c9, roughness: 1 });
    else if (key === 'water') m = std({ color: 0xcfd6d6, roughness: .3 });
    else if (key === 'net') m = std({ color: 0xbdb7aa, roughness: 1, transparent: true, opacity: .55, side: THREE.DoubleSide });
    else if (/leaf|hedge/.test(key)) m = std({ color: 0xeeebe3, roughness: 1 });
    else m = std({ color: key === 'existing' || key === 'existingRoof' ? 0xe2ddd2 : 0xf6f3ec, roughness: .92, side: THREE.DoubleSide });
  } else {
    const T = k => paint(k);
    switch (key) {
      case 'existing': m = std({ map: T('render'), color: 0xf0ece4, roughness: .95 }); break;
      case 'existingRoof': m = std({ map: T('slate'), roughness: .8, side: THREE.DoubleSide }); break;
      case 'ground': m = std({ map: T('sand'), roughness: 1 }); break;
      case 'lawn': m = std({ map: T('grass'), color: 0xc4cfa6, roughness: 1 }); break;
      case 'slab': m = std({ color: 0xf2efe8, roughness: .7 }); break;
      case 'deck': m = std({ map: T('deck'), roughness: .85 }); break;
      case 'led': m = std({ color: 0xffe2b0, emissive: 0xffc983, emissiveIntensity: 0, roughness: .5 }); break;
      case 'ptrunk': m = std({ color: 0x7a6650, roughness: 1 }); break;
      case 'pleaf': m = std({ color: 0x4f6a3a, roughness: .9, side: THREE.DoubleSide }); break;
      case 'screen': m = std({ map: T('screen'), transparent: true, alphaTest: .4, metalness: .8, roughness: .35, side: THREE.DoubleSide }); break;
      case 'gravel': case 'paving': m = std({ map: T(key), roughness: .95 }); break;
      case 'glass': m = new THREE.MeshPhysicalMaterial({ color: 0x8ea1a6, roughness: .06, metalness: .05, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.4 }); break;
      case 'alu': m = std({ color: 0x232527, roughness: .45, metalness: .5 }); break;
      case 'timber': m = std({ color: 0xf1ede3, roughness: .6 }); break;
      case 'oak': m = std({ map: T('oak'), roughness: .7 }); break;
      case 'fascia': m = std({ color: 0x2b2d2e, roughness: .5, metalness: .4 }); break;
      case 'soffit': m = std({ color: 0xe9e3d6, roughness: .8 }); break;
      case 'sill': m = std({ color: 0xd8d0bf, roughness: .8 }); break;
      case 'plinth': m = std({ color: 0x4f4a44, roughness: .9 }); break;
      case 'sage': m = std({ color: 0x5c6b55, roughness: .55 }); break;
      case 'bronze': m = std({ color: 0x3a342d, roughness: .4, metalness: .6 }); break;
      case 'brass': m = std({ color: 0xc9a25b, roughness: .3, metalness: 1 }); break;
      case 'trunk': m = std({ color: 0x5a4a39, roughness: 1 }); break;
      case 'hedge': m = std({ color: 0x34472b, roughness: 1 }); break;
      case 'leaf1': m = std({ color: 0x5b6e3c, roughness: 1 }); break;
      case 'leaf2': m = std({ color: 0x4c6136, roughness: 1 }); break;
      case 'leaf3': m = std({ color: 0x6d7d44, roughness: 1 }); break;
      case 'pot': m = std({ color: 0x9c6b4c, roughness: 1 }); break;
      case 'water': m = new THREE.MeshPhysicalMaterial({ color: 0x4fa3b5, roughness: .08, metalness: 0, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.5 }); break;
      case 'poolTile': m = std({ color: 0x8fc7d1, roughness: .4 }); break;
      case 'court': m = std({ color: 0x3d6a4a, roughness: .95 }); break;
      case 'courtIn': m = std({ color: 0x55895f, roughness: .95 }); break;
      case 'line': m = std({ color: 0xf4f2ec, roughness: .9 }); break;
      case 'net': m = std({ color: 0x1f2322, roughness: 1, transparent: true, opacity: .5, side: THREE.DoubleSide }); break;
      case 'linen': m = std({ color: 0xece6d8, roughness: .95 }); break;
      default:
        if (key.startsWith('wall:') || key.startsWith('feature:')) { const k = key.slice(key.indexOf(':') + 1); m = std({ map: T(k), roughness: k === 'bronzep' ? .45 : .9, metalness: k === 'bronzep' ? .6 : 0 }); }
        else if (key.startsWith('roof:')) { const k = key.slice(5); m = std({ map: T(k), roughness: k === 'seam' ? .45 : .85, metalness: k === 'seam' ? .45 : 0, side: THREE.DoubleSide }); }
        else m = std({ color: 0xff00ff });
    }
  }
  MC[id] = m; return m;
}
const wallM = () => mat('wall:' + S.wall);
const roofM = () => mat('roof:' + S.fin);
const frameM = () => mat(S.frame);

// ---------------- geometry helpers ----------------
let G; // current build group
function worldUV(geo, w, h, d, tile = 2.4) {
  const uv = geo.attributes.uv; const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); }
  uv.needsUpdate = true;
}
function box(w, h, d, m, x, y, z, parent = G, o = {}) {
  const g = new THREE.BoxGeometry(w, h, d); worldUV(g, w, h, d, o.tile || 2.4);
  const me = new THREE.Mesh(g, m); me.position.set(x, y + h / 2, z); me.castShadow = o.cs !== false; me.receiveShadow = true; parent.add(me); return me;
}
// planar polygon (3 or 4 pts), outward-facing relative to `inside` point, world-scale UVs
function poly(pts, m, inside, parent = G, tile = 2.4) {
  let p = pts.slice(); const n = new THREE.Vector3().subVectors(p[1], p[0]).cross(new THREE.Vector3().subVectors(p[2], p[0])).normalize();
  const c = p.reduce((a, b) => a.clone().add(b)).multiplyScalar(1 / p.length);
  if (n.dot(c.clone().sub(inside)) < 0) { p.reverse(); n.negate(); }
  const u = new THREE.Vector3().subVectors(p[1], p[0]).normalize(); const v = new THREE.Vector3().crossVectors(n, u);
  const tri = p.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
  const pos = [], uvs = [];
  tri.forEach(i => { pos.push(p[i].x, p[i].y, p[i].z); const q = p[i].clone().sub(p[0]); uvs.push(q.dot(u) / tile, q.dot(v) / tile); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); g.computeVertexNormals();
  const me = new THREE.Mesh(g, m); me.castShadow = true; me.receiveShadow = true; parent.add(me); return me;
}

// a building body: walls + plinth. returns descriptor for openings & roofs
function body(w, d, h, x, z, m = wallM()) {
  box(w, h, d, m, x, 0, z);
  box(w + .04, .28, d + .04, mat('plinth'), x, 0, z, G, { cs: false });
  return { w, d, h, x, z };
}

// ---------------- roofs (local group, ridge along local x) ----------------
const OH = .38;
function roofGroup(b, alongX) {
  const g = new THREE.Group(); g.position.set(b.x, b.h, b.z); if (!alongX) g.rotation.y = Math.PI / 2; G.add(g);
  const L = alongX ? b.w : b.d, Sp = alongX ? b.d : b.w; return { g, L, Sp };
}
function soffitAndFascia(g, W, Dd, y0) {
  box(W, .06, Dd, mat('soffit'), 0, y0 - .06, 0, g, { cs: false });
  const fm = mat('fascia');
  box(W, .2, .05, fm, 0, y0 - .2, Dd / 2, g); box(W, .2, .05, fm, 0, y0 - .2, -Dd / 2, g);
  box(.05, .2, Dd, fm, W / 2, y0 - .2, 0, g); box(.05, .2, Dd, fm, -W / 2, y0 - .2, 0, g);
}
function hipRoof(b, pitch, t, rm, topM, opts = {}) {
  const alongX = b.w >= b.d; const { g, L, Sp } = roofGroup(b, alongX);
  const W = L + 2 * OH, Dd = Sp + 2 * OH, tp = Math.tan(pitch), y0 = -OH * tp, rise = tp * Dd / 2, yt = y0 + t * rise;
  const hx = Math.max(.02, W / 2 - t * Dd / 2), hz = Math.max(0, Dd / 2 - t * Dd / 2);
  const A = V(-W / 2, y0, Dd / 2), B = V(W / 2, y0, Dd / 2), C = V(W / 2, y0, -Dd / 2), D = V(-W / 2, y0, -Dd / 2);
  const a = V(-hx, yt, hz), bb = V(hx, yt, hz), c = V(hx, yt, -hz), d = V(-hx, yt, -hz);
  const inside = V(0, y0 - 1, 0);
  if (hz > .01) { poly([A, B, bb, a], rm, inside, g); poly([C, D, d, c], rm, inside, g); poly([B, C, c, bb], rm, inside, g); poly([D, A, a, d], rm, inside, g); }
  else { poly([A, B, bb, a], rm, inside, g); poly([C, D, a, bb], rm, inside, g); poly([B, C, bb], rm, inside, g); poly([D, A, a], rm, inside, g); }
  soffitAndFascia(g, W, Dd, y0);
  if (hz > .01) { // crown: flat top with upstand
    box(hx * 2, .06, hz * 2, topM, 0, yt - .02, 0, g); const fm = mat('fascia');
    box(hx * 2 + .06, .1, .06, fm, 0, yt - .02, hz, g); box(hx * 2 + .06, .1, .06, fm, 0, yt - .02, -hz, g);
    box(.06, .1, hz * 2, fm, hx, yt - .02, 0, g); box(.06, .1, hz * 2, fm, -hx, yt - .02, 0, g);
    if (opts.lantern) lantern(g, Math.min(hx * 2 * .55, 4), Math.min(hz * 2 * .6, 2.4), yt + .04);
  }
  else { box(Math.max(.05, hx * 2), .1, .14, rm, 0, yt - .05, 0, g); }
  return b.h + yt;
}
function gableRoof(b, pitch, rm, opts = {}) {
  const alongX = opts.alongX ?? (b.w >= b.d); const { g, L, Sp } = roofGroup(b, alongX);
  const tp = Math.tan(pitch), rise = tp * Sp / 2, oG = .28, yE = -OH * tp, zE = Sp / 2 + OH;
  const inside = V(0, -1, 0);
  for (const s of [1, -1]) poly([V(-L / 2 - oG, yE, s * zE), V(L / 2 + oG, yE, s * zE), V(L / 2 + oG, rise, 0), V(-L / 2 - oG, rise, 0)], rm, inside, g);
  // underside of slopes (so it reads solid from below)
  for (const s of [1, -1]) { const m2 = poly([V(-L / 2 - oG, yE - .12, s * zE), V(L / 2 + oG, yE - .12, s * zE), V(L / 2 + oG, rise - .12, 0), V(-L / 2 - oG, rise - .12, 0)], mat('soffit'), V(0, rise + 5, 0), g); m2.castShadow = false; }
  // gable ends
  const wm = opts.wallMat || wallM();
  for (const s of [1, -1]) {
    const glazed = opts.glazedGable && s === 1;
    const tri = [V(s * L / 2, 0, Sp / 2), V(s * L / 2, 0, -Sp / 2), V(s * L / 2, rise, 0)];
    if (glazed) {
      poly(tri.map(p => p.clone().add(V(s * .01, 0, 0))), mat('glass'), V(0, rise / 2, 0), g).userData.glass = true;
      const om = mat('oak'), ft = .12; // oak frame
      const edge = (p, q) => { const len = p.distanceTo(q), mid = p.clone().add(q).multiplyScalar(.5); const m = new THREE.Mesh(new THREE.BoxGeometry(ft, ft, len), om); m.position.copy(mid).add(V(s * .05, 0, 0)); m.lookAt(q.clone().add(V(s * .05, 0, 0))); m.castShadow = true; g.add(m); };
      edge(tri[0], tri[2]); edge(tri[1], tri[2]); edge(tri[0], tri[1]); edge(V(s * L / 2, 0, 0), tri[2]);
      edge(V(s * L / 2, rise * .45, Sp / 2 * .55), V(s * L / 2, rise * .45, -Sp / 2 * .55));
    } else poly(tri, wm, V(0, rise / 3, 0), g);
  }
  // eave fascia + ridge
  const fm = mat('fascia');
  for (const s of [1, -1]) box(L + 2 * oG, .18, .05, fm, 0, yE - .18, s * zE, g);
  box(L + 2 * oG, .12, .2, rm, 0, rise - .06, 0, g);
  // bargeboards
  for (const sx of [1, -1]) for (const s of [1, -1]) {
    const p = V(sx * (L / 2 + oG), yE, s * zE), q = V(sx * (L / 2 + oG), rise, 0); const len = p.distanceTo(q);
    const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .2, len), fm); m.position.copy(p.clone().add(q).multiplyScalar(.5)).add(V(0, -.08, 0)); m.lookAt(q.clone().add(V(0, -.08, 0))); m.castShadow = true; g.add(m);
  }
  return b.h + rise;
}
function flatRoof(b, finKey, opts = {}) {
  const W = b.w + .3, Dd = b.d + .3, fm = mat('fascia'), top = mat('roof:' + finKey);
  const g = new THREE.BoxGeometry(W, .34, Dd); worldUV(g, W, .34, Dd);
  const me = new THREE.Mesh(g, [fm, fm, top, mat('soffit'), fm, fm]); me.position.set(b.x, b.h + .17, b.z); me.castShadow = me.receiveShadow = true; G.add(me);
  if (opts.lantern) { const lg = new THREE.Group(); lg.position.set(b.x + (opts.lx || 0), b.h, b.z + (opts.lz || 0)); G.add(lg); lantern(lg, Math.min(b.w * .45, 4.2), Math.min(b.d * .4, 2.4), .34); }
  return b.h + .34;
}
function lantern(g, lw, ld, y) {
  if (lw < 1 || ld < .8) return;
  box(lw + .2, .22, ld + .2, mat('fascia'), 0, y, 0, g);
  const yb = y + .22, h = Math.min(lw, ld) * .32, gm = mat('glass');
  const A = V(-lw / 2, yb, ld / 2), B = V(lw / 2, yb, ld / 2), C = V(lw / 2, yb, -ld / 2), D = V(-lw / 2, yb, -ld / 2);
  const rx = Math.max(.05, lw / 2 - ld / 2 * .9); const a = V(-rx, yb + h, 0), b = V(rx, yb + h, 0);
  const inside = V(0, yb - 1, 0);
  [[A, B, b, a], [C, D, a, b], [B, C, b], [D, A, a]].forEach(p => { poly(p, gm, inside, g).userData.glass = true; });
  const fm = mat('fascia'); const bar = (p, q) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, p.distanceTo(q)), fm); m.position.copy(p.clone().add(q).multiplyScalar(.5)); m.lookAt(q); g.add(m); };
  bar(a, b); bar(A, a); bar(B, b); bar(C, b); bar(D, a);
  const n = Math.max(2, Math.round(lw / .7)); for (let i = 1; i < n; i++) { const x = -lw / 2 + lw * i / n; const top = Math.min(Math.abs(x), rx) * Math.sign(x); bar(V(x, yb, ld / 2), V(Math.abs(x) <= rx ? x : top, yb + h, 0)); bar(V(x, yb, -ld / 2), V(Math.abs(x) <= rx ? x : top, yb + h, 0)); }
}
function roofFor(b, opts = {}) {
  const r = opts.roof || S.roof; const rm = opts.roofMat || roofM();
  if (r === 'flat') return flatRoof(b, opts.fin || S.fin, { lantern: opts.lantern, lx: opts.lx, lz: opts.lz });
  if (r === 'gable') return gableRoof(b, opts.pitch || .72, rm, opts);
  if (r === 'hip') return hipRoof(b, opts.pitch || .68, 1, rm, null);
  return hipRoof(b, opts.pitch || .62, .55, rm, mat('roof:membrane'), { lantern: opts.lantern });
}

// ---------------- openings ----------------
function faceInfo(b, f) {
  if (f === 'f') return { o: V(b.x, 0, b.z + b.d / 2), t: V(1, 0, 0), n: V(0, 0, 1), len: b.w };
  if (f === 'b') return { o: V(b.x, 0, b.z - b.d / 2), t: V(-1, 0, 0), n: V(0, 0, -1), len: b.w };
  if (f === 'r') return { o: V(b.x + b.w / 2, 0, b.z), t: V(0, 0, -1), n: V(1, 0, 0), len: b.d };
  return { o: V(b.x - b.w / 2, 0, b.z), t: V(0, 0, 1), n: V(-1, 0, 0), len: b.d };
}
function at(b, f, u, y) { const fi = faceInfo(b, f); const g = new THREE.Group(); g.position.copy(fi.o.clone().add(fi.t.clone().multiplyScalar(u))).setY(y); g.rotation.y = Math.atan2(fi.n.x, fi.n.z); G.add(g); return g; }
function glassPane(g, w, h, x = 0, y = 0, z = .012) { const m = box(w, h, .02, mat('glass'), x, y, z, g, { cs: false }); m.userData.glass = true; return m; }
function frameRect(g, w, h, ft, fm, x = 0, y = 0, dz = .07) {
  box(w, ft, dz, fm, x, y, dz / 2, g); box(w, ft, dz, fm, x, y + h - ft, dz / 2, g);
  box(ft, h, dz, fm, x - w / 2 + ft / 2, y, dz / 2, g); box(ft, h, dz, fm, x + w / 2 - ft / 2, y, dz / 2, g);
}
function windowAt(b, f, u, y, w, h, opts = {}) {
  const g = at(b, f, u, y); const style = opts.style || S.frame; const fm = mat(style), ft = style === 'alu' ? .055 : style === 'timber' ? .08 : .11;
  box(w + .02, h + .02, .03, mat('plinth'), 0, -.01, -.01, g, { cs: false });
  glassPane(g, w - .02, h - .02, 0, .01);
  frameRect(g, w, h, ft, fm);
  const n = Math.max(1, Math.round(w / (style === 'timber' ? .7 : 1.15)));
  for (let i = 1; i < n; i++) box(ft * .8, h, .06, fm, -w / 2 + w * i / n, 0, .03, g);
  if (style === 'timber' && h > 1) box(w, ft * .7, .06, fm, 0, h * .62, .03, g);
  if (!opts.nosill) box(w + .14, .05, .14, mat('sill'), 0, -.05, .07, g);
  return g;
}
function frontDoor(b, f, u) {
  const t = S.door;
  if (t === 'oak') {
    const g = at(b, f, u, 0); const w = 1.05, h = 2.3;
    box(w + .2, h + .1, .03, mat('plinth'), 0, 0, -.01, g, { cs: false });
    box(w, h, .06, mat('oak'), 0, 0, .03, g);
    for (let i = 1; i < 6; i++) box(.012, h - .1, .07, mat('trunk'), -w / 2 + w * i / 6, .05, .035, g, { cs: false });
    glassPane(g, .12, 1.5, w / 2 - .22, .45, .065);
    box(.03, .7, .04, mat('alu'), -w / 2 + .14, .8, .1, g);
    frameRect(g, w + .2, h + .1, .1, mat('oak'), 0, 0, .1);
    porch(g, 'oak');
  } else if (t === 'panel') {
    const g = at(b, f, u, 0); const w = 1.0, h = 2.15;
    box(w + .2, h + .5, .03, mat('plinth'), 0, 0, -.01, g, { cs: false });
    box(w, h, .06, mat('sage'), 0, 0, .03, g);
    for (const yy of [.2, 1.2]) for (const xx of [-.22, .22]) box(.34, .78, .03, mat('sage'), xx, yy, .07, g);
    glassPane(g, w, .32, 0, h + .06, .03); box(.06, .06, .05, mat('brass'), w / 2 - .14, 1.05, .1, g);
    frameRect(g, w + .2, h + .5, .09, mat('timber'), 0, 0, .1);
    box(w + .9, .16, .5, mat('sill'), 0, 0, .25, g);
    porch(g, 'canopy', 2.95);
  } else {
    const g = at(b, f, u, 0); const w = 1.4, h = 2.6;
    box(w + .9, h + .1, .03, mat('plinth'), .3, 0, -.01, g, { cs: false });
    box(w, h, .07, mat('bronze'), -.25, 0, .035, g);
    box(.05, 1.9, .05, mat('brass'), -.25 + w / 2 - .18, .35, .11, g);
    glassPane(g, .62, h, .25 + w / 2 - .05 + .02, 0, .02);
    frameRect(g, w + .9, h + .1, .06, mat('alu'), .3, 0, .09);
    box(3.2, .2, 1.5, mat('fascia'), .3, h + .15, .75, g);
  }
}
function porch(g, kind, hTop = 2.75) {
  if (kind === 'oak') {
    const om = mat('oak'), px = 1.05, pz = 1.35;
    for (const s of [1, -1]) { box(.18, hTop, .18, om, s * px, 0, pz, g); box(.12, .12, pz, om, s * px, hTop - .12, pz / 2, g); }
    box(2 * px + .18, .16, .16, om, 0, hTop - .16, pz, g);
    const sub = { w: 2 * px + .2, d: pz + .1, h: hTop, x: 0, z: pz / 2 };
    const G0 = G; G = g; const rm = S.roof === 'flat' ? mat('roof:clay') : roofM();
    gableRoof(sub, .8, rm, { alongX: false, wallMat: mat('oak') }); G = G0;
  } else box(1.8, .14, .7, mat('fascia'), 0, hTop, .35, g);
}
function gardenDoors(b, f, u, w, h) {
  const g = at(b, f, u, 0); const t = S.gdoor, fm = mat(S.frame === 'oak' ? 'oak' : 'alu');
  box(w + .06, h + .06, .03, mat('plinth'), 0, 0, -.01, g, { cs: false });
  box(w + .1, .05, .25, fm, 0, 0, .1, g);
  if (t === 'bifold') { const n = Math.max(3, Math.round(w / .95)); const pw = w / n;
    for (let i = 0; i < n; i++) { const x = -w / 2 + pw * (i + .5); glassPane(g, pw - .06, h - .1, x, .05); frameRect(g, pw, h, .06, fm, x, 0, .07); } }
  else if (t === 'sliding') { const n = Math.max(2, Math.round(w / 2.4)); const pw = w / n;
    for (let i = 0; i < n; i++) { const x = -w / 2 + pw * (i + .5), dz = i % 2 ? .07 : 0; glassPane(g, pw - .04, h - .06, x, .03, .012 + dz); frameRect(g, pw, h, .045, fm, x, 0, .06 + dz); } }
  else { const n = Math.max(2, Math.round(w / .9)); const pw = w / n; const cm = mat('alu');
    for (let i = 0; i < n; i++) { const x = -w / 2 + pw * (i + .5); glassPane(g, pw - .04, h - .04, x, .02); frameRect(g, pw, h, .05, cm, x, 0, .06);
      box(.025, h, .05, cm, x, 0, .03, g); for (let k = 1; k < 4; k++) box(pw, .025, .05, cm, x, h * k / 4, .03, g); } }
  return g;
}
function windowsRow(b, f, n, w, h, y, skip = null) {
  const fi = faceInfo(b, f); const len = fi.len;
  for (let i = 0; i < n; i++) { const u = -len / 2 + len * (i + .5) / n; if (skip && Math.abs(u - skip[0]) < skip[1]) continue; windowAt(b, f, u, y, Math.min(w, len / n - .5), h); }
}

// ---------------- pool + tennis court ----------------
function pool(x, z) {
  const L = 10, W = 4.5, st = mat('sill');
  box(L + 4.4, .1, W + 3.6, mat('paving'), x, 0, z, G, { cs: false, tile: 3 });
  box(L + 1.1, .16, W + 1.1, st, x, 0, z, G, { cs: false });
  box(L, .05, W, mat('poolTile'), x, .13, z, G, { cs: false });
  box(L - .08, .03, W - .08, mat('water'), x, .16, z, G, { cs: false });
  for (let k = 0; k < 3; k++) box(1.6, .02, .34, mat('poolTile'), x - L / 2 + .95, .19, z - .55 + k * .55 - .02, G, { cs: false });
  for (const sx of [-1.6, 1.6]) { // sun loungers
    const lx = x + L / 2 - 2.4 + sx * .62, lz = z + W / 2 + 1.25;
    box(.7, .3, 1.95, mat('oak'), lx, 0, lz); box(.62, .09, 1.35, mat('linen'), lx, .3, lz + .28);
    const hb = box(.62, .09, .62, mat('linen'), lx, .42, lz - .62); hb.rotation.x = .5;
  }
}
function tennis(x, z) {
  const TL = 32, TW = 16.5, L = 23.77, W = 10.97, SW = 8.23, ln = mat('line'), y = .075;
  box(TL, .06, TW, mat('court'), x, 0, z, G, { cs: false });
  box(L, .012, W, mat('courtIn'), x, .06, z, G, { cs: false });
  const lx = (cx, cz, w, d) => box(w, .012, d, ln, cx, y, cz, G, { cs: false });
  for (const s of [-1, 1]) { lx(x + s * L / 2, z, .1, W + .1); lx(x, z + s * W / 2, L + .1, .07); lx(x, z + s * SW / 2, L, .06); lx(x + s * 6.4, z, .06, SW); lx(x + s * (L / 2 - .16), z, .3, .06); }
  lx(x, z, 12.8, .06);
  const pm = mat('alu');
  for (const s of [-1, 1]) box(.09, 1.07, .09, pm, x, 0, z + s * (W / 2 + .91));
  box(.02, .86, W + 1.8, mat('net'), x, .06, z, G, { cs: false }); box(.05, .07, W + 1.8, ln, x, .9, z, G, { cs: false });
  // low enclosure posts and top rail at both ends
  for (const s of [-1, 1]) { for (let k = 0; k <= 6; k++) box(.06, 2.7, .06, pm, x + s * (TL / 2 - .1), 0, z - TW / 2 + .1 + k * (TW - .2) / 6); box(.04, .04, TW - .2, pm, x + s * (TL / 2 - .1), 2.68, z, G, { cs: false });
    box(.012, 2.6, TW - .2, mat('net'), x + s * (TL / 2 - .1), .06, z, G, { cs: false }); }
}

// ---------------- georgian ----------------
function sashAt(b, f, u, y, w, h) {
  const g = at(b, f, u, y); const fm = mat('timber'), st = mat('sill');
  box(w + .04, h + .04, .03, mat('plinth'), 0, -.02, -.01, g, { cs: false });
  glassPane(g, w - .04, h - .04, 0, .02);
  frameRect(g, w, h, .07, fm);
  box(w, .06, .07, fm, 0, h / 2 - .03, .04, g);
  for (const k of [1, 2]) box(.028, h - .1, .05, fm, -w / 2 + w * k / 3, .05, .03, g);
  for (const k of [1, 3]) box(w - .1, .028, .05, fm, 0, h * k / 4, .03, g);
  box(w + .2, .07, .16, st, 0, -.07, .08, g);
  box(w + .3, .26, .05, st, 0, h + .02, .025, g);
  box(.16, .3, .07, st, 0, h + .02, .035, g);
  return g;
}
function georgianDoor(b, f, u) {
  const g = at(b, f, u, 0); const w = 1.1, h = 2.25, st = mat('sill'), dm = mat('sage');
  box(w + .9, h + 1.1, .03, mat('plinth'), 0, 0, -.01, g, { cs: false });
  box(w, h, .06, dm, 0, 0, .03, g);
  for (const yy of [.18, .86, 1.52]) for (const xx of [-.25, .25]) box(.36, yy > 1.4 ? .52 : .56, .03, dm, xx, yy, .07, g);
  box(.06, .06, .06, mat('brass'), w / 2 - .14, 1.08, .1, g);
  const fan = new THREE.Mesh(new THREE.CircleGeometry(w / 2, 28, 0, Math.PI), mat('glass')); fan.position.set(0, h + .08, .04); fan.userData.glass = true; g.add(fan);
  for (let k = 1; k < 6; k++) { const a = Math.PI * k / 6; const bar = box(.025, w / 2, .04, mat('timber'), 0, 0, 0, g, { cs: false }); bar.position.set(Math.cos(a) * w / 4, h + .08 + Math.sin(a) * w / 4, .06); bar.rotation.z = a - Math.PI / 2; }
  box(w + .1, .08, .08, mat('timber'), 0, h, .05, g);
  for (const s of [1, -1]) { box(.24, h + .75, .16, st, s * (w / 2 + .26), 0, .08, g); box(.32, .12, .22, st, s * (w / 2 + .26), h + .75, .11, g); }
  box(w + 1.1, .22, .42, st, 0, h + .87, .21, g);
  box(w + 1.3, .1, .52, st, 0, h + 1.09, .26, g);
  box(w + 1.2, .16, .9, st, 0, 0, .45, g); box(w + 1.7, .08, 1.25, st, 0, 0, .62, g);
}

// ---------------- landscape ----------------
function tree(x, z, s) {
  const tm = mat('trunk'); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.16 * s, .26 * s, 3 * s, 8), tm); tr.position.set(x, 1.5 * s, z); tr.castShadow = true; G.add(tr);
  const n = 3 + Math.floor(Math.random() * 3);
  for (let i = 0; i < n; i++) { const r = rnd(1.4, 2.2) * s; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 2), mat('leaf' + (1 + i % 3)));
    m.position.set(x + rnd(-1.2, 1.2) * s, (3.4 + rnd(-.3, 1.4)) * s, z + rnd(-1.2, 1.2) * s); m.scale.y = rnd(.85, 1.05); m.castShadow = true; m.receiveShadow = true; G.add(m); }
}
function hedge(x, z, w, d, h = .9) { const m = box(w, h, d, mat('hedge'), x, 0, z); m.geometry.dispose(); m.geometry = new THREE.BoxGeometry(w, h, d, 1, 1, 1); }
function pergola(x, z, w, d, h = 2.7) {
  const om = mat('oak');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.16, h, .16, om, x + sx * (w / 2 - .08), 0, z + sz * (d / 2 - .08));
  for (const sz of [-1, 1]) box(w + .3, .22, .14, om, x, h - .22, z + sz * (d / 2 - .08));
  const n = Math.max(3, Math.round(w / .45)); for (let i = 0; i <= n; i++) box(.08, .18, d + .4, om, x - w / 2 + w * i / n, h, z);
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(rnd(.25, .45), 1), mat('leaf' + (1 + i % 3))); m.position.set(x - w / 2 + rnd(0, w), h + .25, z + rnd(-d / 2, d / 2)); m.castShadow = true; G.add(m); }
}
function chimney(x, z, top) { box(.9, top + .9, .62, mat('wall:brick'), x, 0, z); const p = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, .4, 12), mat('pot')); p.position.set(x, top + 1.1, z); p.castShadow = true; G.add(p); }

// ---------------- labels ----------------
let LS = 1;
function label(text, x, y, z) { return;
  const c = document.createElement('canvas'); c.width = 320; c.height = 88; const g = c.getContext('2d');
  g.fillStyle = 'rgba(10,18,48,.9)'; g.beginPath(); g.roundRect(6, 10, 308, 68, 34); g.fill();
  g.fillStyle = '#F7F3EB'; g.font = '500 34px Albert Sans, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 160, 45);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); sp.scale.set(2.9 * LS, .8 * LS, 1); sp.position.set(x, y, z); sp.renderOrder = 10; G.add(sp);
}
function dim(a, b) { return;
  const m = new THREE.LineDashedMaterial({ color: S.mode === 'card' ? 0x5a5a52 : 0xffffff, dashSize: .3 * LS, gapSize: .18 * LS, depthTest: false, transparent: true, opacity: .9 });
  const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), m); l.computeLineDistances(); l.renderOrder = 9; G.add(l);
}

// ---------------- model ----------------

// ---------------- villa helpers ----------------
function vol(w, d, h, x, y, z, m = wallM()) { box(w, h, d, m, x, y, z); return { w, d, h, x, y, z }; }
function slab(w, d, x, y, z, t = .38, led = true) {
  box(w, t, d, mat('slab'), x, y, z);
  if (led) { box(w - .8, .03, .07, mat('led'), x, y - .03, z - d / 2 + .3, G, { cs: false }); box(w - .8, .03, .07, mat('led'), x, y - .03, z + d / 2 - .3, G, { cs: false }); }
  return y + t;
}
function glazing(b, f, u, y, w, h) {
  const g = at(b, f, u, y); const fm = mat('alu');
  box(w, h, .04, mat('plinth'), 0, 0, -.015, g, { cs: false });
  const n = Math.max(1, Math.round(w / 1.9)), pw = w / n;
  for (let i = 0; i < n; i++) glassPane(g, pw - .05, h - .08, -w / 2 + pw * (i + .5), .04, .02);
  frameRect(g, w, h, .06, fm, 0, 0, .08);
  for (let i = 1; i < n; i++) box(.05, h, .07, fm, -w / 2 + pw * i, 0, .04, g);
  return g;
}
function rail(cx, cz, len, alongX, y) {
  const m = box(alongX ? len : .03, 1.05, alongX ? .03 : len, mat('glass'), cx, y, cz, G, { cs: false }); m.userData.glass = true;
  box(alongX ? len : .05, .04, alongX ? .05 : len, mat('alu'), cx, y + 1.05, cz, G, { cs: false });
}
function raised(y, fn) { const G0 = G; const g = new THREE.Group(); g.position.y = y; G.add(g); G = g; fn(); G = G0; }
function palm(x, z, h) {
  const tm = mat('ptrunk'), lm = mat('pleaf'); let px = x, pz = z; const lx = rnd(-.07, .07), lz = rnd(-.07, .07), n = 7, sh = h / n;
  for (let i = 0; i < n; i++) { const r = .2 - .012 * i; const c = new THREE.Mesh(new THREE.CylinderGeometry(r - .012, r, sh + .04, 8), tm); c.position.set(px, sh * (i + .5), pz); c.castShadow = true; G.add(c); px += lx * i * .3; pz += lz * i * .3; }
  const k = new THREE.Mesh(new THREE.IcosahedronGeometry(.32, 1), tm); k.position.set(px, h, pz); G.add(k);
  const nf = 13;
  for (let i = 0; i < nf; i++) {
    const f = new THREE.Group(); f.position.set(px, h, pz); f.rotation.y = i * Math.PI * 2 / nf + rnd(-.15, .15); let par = f; const up = i % 2 ? rnd(.55, .9) : rnd(.05, .4);
    for (let s = 0; s < 4; s++) { const sg = new THREE.Group(); sg.position.x = s ? 1.02 : 0; sg.rotation.z = s ? -.36 : up; par.add(sg);
      const m = new THREE.Mesh(new THREE.BoxGeometry(1.08, .025, .6 - .14 * s), lm); m.position.x = .54; m.castShadow = true; sg.add(m); par = sg; }
    G.add(f);
  }
}
function villaPool(x, z, L, W) {
  const st = mat('sill');
  box(L + 1.0, .16, W + 1.0, st, x, 0, z, G, { cs: false });
  box(L, .05, W, mat('poolTile'), x, .13, z, G, { cs: false });
  box(L - .08, .03, W - .08, mat('water'), x, .16, z, G, { cs: false });
  for (let k = 0; k < 3; k++) box(1.8, .02, .36, mat('poolTile'), x - L / 2 + 1.05, .19, z + W / 2 - .5 - k * .5, G, { cs: false });
  const n = Math.max(2, Math.min(5, Math.round(L / 4)));
  for (let i = 0; i < n; i++) { const lx = x - (n - 1) * .75 + i * 1.5, lz = z + W / 2 + 1.7;
    box(.72, .28, 1.95, mat('oak'), lx, .06, lz); box(.64, .09, 1.35, mat('linen'), lx, .34, lz - .28);
    const hb = box(.64, .09, .62, mat('linen'), lx, .46, lz + .62); hb.rotation.x = -.5; }
}

// ---------------- model ----------------
function calc() {
  const m2 = S.sqft * .092903, fp = m2 / FLOORS[S.floors][1];
  const ratio = S.style === 'classic' ? 1.6 : 1.9; const mfp = S.majlis ? fp * .82 : fp;
  const w = Math.sqrt(mfp * ratio), d = mfp / w;
  return { w, d, m2, fp, h: 8.5 };
}
const hasR = () => S.floors !== 'g1';

function modern(dm) {
  const w = dm.w, dp = dm.d, gh = 4.0, uh = 3.7, gl = S.glaze, am = mat('feature:' + S.acc);
  const g0 = vol(w, dp, gh, 0, 0, 0);
  box(w + .04, .25, dp + .04, mat('plinth'), 0, 0, 0, G, { cs: false });
  // entrance portal, double height
  const ew = Math.min(6.5, Math.max(4.2, w * .2)), ex = -w * .2;
  const eb = vol(ew, 1.3, gh + uh + .9, ex, 0, dp / 2 + .6, am);
  const dg = at(eb, 'f', 0, 0);
  box(2.1, 3.5, .08, mat('bronze'), -.35, .1, .04, dg); box(.06, 2.3, .07, mat('brass'), .45, .7, .1, dg);
  glassPane(dg, .9, 3.5, 1.25, .1, .03); frameRect(dg, 3.2, 3.6, .07, mat('alu'), .15, .05, .1);
  box(ew + 2.4, .28, 3.6, mat('slab'), ex, 3.75, dp / 2 + 2.6); box(ew + 1.6, .03, .07, mat('led'), ex, 3.72, dp / 2 + 4.1, G, { cs: false });
  box(ew + 1.4, .12, 3.4, mat('deck'), ex, 0, dp / 2 + 2.6, G, { cs: false });
  // first floor slab with rear cantilever
  const s1 = slab(w + 1.8, dp + 3.6, 0, gh, -1.4);
  const uw = w * .84, ud = dp * .86, ux = w * .08, uz = -dp * .02;
  const u1 = vol(uw, ud, uh, ux, s1, uz);
  let top = slab(uw + 2.2, ud + 3.4, ux, s1 + uh, uz - 1.0);
  // rear glass
  glazing(g0, 'b', 0, .14, w * (.42 + .5 * gl), gh - .5);
  glazing(u1, 'b', 0, s1 + .1, uw * (.38 + .54 * gl), uh - .45);
  // accent fins on the upper rear corners
  const fw = uw * (1 - (.38 + .54 * gl)) / 2;
  if (fw > .9) for (const sx of [-1, 1]) { const n = Math.floor(fw / .32); for (let i = 1; i < n; i++) box(.07, uh - .3, .28, am, ux + sx * (uw / 2 - i * .32), s1 + .1, uz - ud / 2 - .15); }
  // balcony rail
  const rz = -dp / 2 - 3.2 + .12;
  rail(0, rz, w + 1.6, true, s1); for (const sx of [-1, 1]) rail(sx * ((w + 1.8) / 2 - .1), rz + 1.5, 3, false, s1);
  for (const sx of [-1, 1]) box(.28, gh, .28, mat('slab'), sx * (w / 2 + .4), 0, -dp / 2 - 2.7);
  // front
  glazing(g0, 'f', w * .1, .9, Math.max(2, w * .2 * (.6 + gl * .5)), 2.3);
  const gw = Math.min(6.4, w * .22); const gg = at(g0, 'f', w * .37, 0); box(gw, 2.7, .08, am, 0, 0, .04, gg); for (let k = 1; k < 5; k++) box(gw, .03, .1, mat('fascia'), 0, k * .54, .05, gg);
  glazing(u1, 'f', -uw * .05 + (ux > 0 ? uw * .16 : 0), s1 + .5, uw * .34, uh - 1.1);
  const sg = at(u1, 'f', uw * .3, s1 + .25); const sm = box(uw * .3, uh - .5, .05, mat('screen'), 0, 0, .35, sg, { cs: false, tile: 1.4 }); frameRect(sg, uw * .3, uh - .5, .07, mat('brass'), 0, 0, .38);
  // sides
  for (const f of ['l', 'r']) { glazing(g0, f, -dp * .12, .9, dp * .3 * (.6 + gl * .5), 2.3); glazing(u1, f, ud * .1, s1 + .7, ud * .32 * (.6 + gl * .5), uh - 1.4); }
  // roof level
  if (hasR()) {
    const pv = vol(uw * .36, ud * .5, 3.0, ux + uw * .22, top, uz + ud * .12, am);
    glazing(pv, 'b', 0, top + .1, pv.w * .82, 2.5); glazing(pv, 'l', 0, top + .1, pv.d * .6, 2.5);
    const pt = slab(pv.w + 1.8, pv.d + 2.6, pv.x, top + 3, pv.z - .7, .3);
    rail(ux, uz - ud / 2 - 2.6, uw + 2, true, top);
    if (S.terrace) raised(top, () => pergola(ux - uw * .24, uz - ud * .2, Math.min(7, uw * .3), Math.min(5, ud * .45), 2.8));
    top = pt;
  } else if (S.terrace) { rail(ux, uz - ud / 2 - 2.6, uw + 2, true, top); raised(top, () => pergola(ux, uz - ud * .15, Math.min(7, uw * .34), Math.min(5, ud * .45), 2.8)); top += 2.9; }
  let left = -w / 2 - .9;
  if (S.majlis) {
    const mw = Math.max(7, w * .36), md = dp * .64, mh = 4.5;
    const mb = vol(mw, md, mh, -w / 2 - mw / 2 + .02, 0, -(dp - md) / 2);
    glazing(mb, 'b', 0, .14, mw * (.5 + .4 * gl), mh - .6); glazing(mb, 'f', 0, .9, mw * .4, 2.4);
    slab(mw + 1.6, md + 3, mb.x - .2, mh, mb.z - 1.1, .34);
    box(.14, mh, md * .7, am, mb.x - mw / 2 - .08, 0, mb.z);
    label('Majlis', mb.x, mh + 1.6, mb.z);
    left = mb.x - mw / 2 - 1;
  }
  return { top, left, right: w / 2 + .9 };
}

function classic(dm) {
  const w = dm.w, dp = dm.d, h = 8.4, gl = S.glaze, st = mat('slab');
  const b = vol(w, dp, h, 0, 0, 0);
  box(w + .24, .55, dp + .24, st, 0, 0, 0, G, { cs: false }); box(w + .18, .22, dp + .18, st, 0, 4.15, 0, G, { cs: false });
  box(w + .8, .42, dp + .8, st, 0, h, 0); box(w + .5, .2, dp + .5, st, 0, h - .2, 0, G, { cs: false });
  for (const [bw, bd, bx, bz] of [[w + .3, .18, 0, dp / 2 + .05], [w + .3, .18, 0, -dp / 2 - .05], [.18, dp + .3, w / 2 + .05, 0], [.18, dp + .3, -w / 2 - .05, 0]]) box(bw, .85, bd, st, bx, h + .42, bz);
  let top = h + 1.27;
  // portico
  const pw = Math.min(10, Math.max(6, w * .3)), pz = dp / 2 + 3;
  box(pw + 1.2, .25, 3.6, mat('deck'), 0, 0, dp / 2 + 1.7, G, { cs: false }); box(pw + 2.2, .12, 4.4, mat('deck'), 0, 0, dp / 2 + 2.1, G, { cs: false });
  for (let i = 0; i < 4; i++) { const cx = -pw / 2 + pw * i / 3; const c = new THREE.Mesh(new THREE.CylinderGeometry(.3, .36, h - 1.5, 24), st); c.position.set(cx, .25 + (h - 1.5) / 2, pz); c.castShadow = true; G.add(c); box(.95, .22, .95, st, cx, .25, pz); box(.9, .24, .9, st, cx, h - 1.3, pz); }
  box(pw + 1.2, 1.0, 3.9, st, 0, h - 1.06, dp / 2 + 1.75); box(pw + 1.7, .3, 4.3, st, 0, h - .06, dp / 2 + 1.8);
  box(pw + .4, .03, .07, mat('led'), 0, h - 1.09, dp / 2 + 3.3, G, { cs: false });
  const dr = at(b, 'f', 0, .25); box(2.6, 3.7, .1, mat('bronze'), 0, 0, .05, dr); box(.04, 3.7, .12, mat('brass'), 0, 0, .06, dr); glassPane(dr, 2.6, .9, 0, 3.75, .03); frameRect(dr, 3.0, 4.8, .16, st, 0, -.05, .14);
  glazing(b, 'f', 0, 5.1, Math.min(pw * .5, 4), 2.4);
  // domed lantern
  const r = Math.min(3.2, pw * .26); const drum = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .9, 32), st); drum.position.set(0, top + .2, 0); drum.castShadow = true; G.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r * .98, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('feature:bronzep')); dome.position.set(0, top + .65, 0); dome.castShadow = true; G.add(dome);
  // bays
  const bays = Math.max(5, Math.round(w / 3.8) | 1), mid = (bays - 1) / 2, ww = 1.5 + gl * .9;
  const win = (f, u, big) => { for (const [y, hh] of [[.9, 2.9], [4.9, 2.6]]) { const g = glazing(b, f, u, y, big ? ww * 1.5 : ww, hh); frameRect(g, (big ? ww * 1.5 : ww) + .3, hh + .3, .15, st, 0, -.15, .16); } };
  for (let i = 0; i < bays; i++) { const u = -w / 2 + w * (i + .5) / bays; if (Math.abs(u) > pw / 2 + .4) win('f', u); if (Math.abs(i - mid) > 1) win('b', u); }
  glazing(b, 'b', 0, .3, Math.min(w * 3 / bays - 1, 5 + gl * 5), 3.5); glazing(b, 'b', 0, 4.9, Math.min(w * 3 / bays - 1.4, 4 + gl * 4), 2.6);
  for (const f of ['l', 'r']) for (const u of [-dp * .22, dp * .22]) win(f, u);
  // rear terrace
  box(w * .7, .3, 4.4, mat('deck'), 0, 0, -dp / 2 - 2.2, G, { cs: false });
  if (hasR()) { const pv = vol(w * .42, dp * .5, 3.1, 0, h + .42, 0); box(pv.w + .6, .36, pv.d + .6, st, 0, h + 3.52, 0); glazing(pv, 'b', 0, h + .55, pv.w * .7, 2.5); glazing(pv, 'f', 0, h + .55, pv.w * .5, 2.5); top = h + 3.9;
    dome.position.y = top + .45; drum.position.y = top; top += 1 + r; if (S.terrace) raised(h + .42, () => pergola(-w * .34, -dp * .1, Math.min(6, w * .2), Math.min(5, dp * .4), 2.7)); }
  else { top += .65 + r; if (S.terrace) raised(h + .42, () => pergola(w * .3, -dp * .1, Math.min(6, w * .2), Math.min(5, dp * .4), 2.7)); }
  let left = -w / 2 - .6;
  if (S.majlis) {
    const mw = Math.max(7, w * .34), md = dp * .6, mh = 4.8;
    const mb = vol(mw, md, mh, -w / 2 - mw / 2 + .02, 0, 0);
    box(mw + .6, .36, md + .6, st, mb.x, mh, 0); box(mw + .2, .5, md + .2, st, mb.x, 0, 0, G, { cs: false });
    for (const f of ['f', 'b']) for (const u of [-mw * .26, mw * .26]) { const g = glazing(mb, f, f === 'f' ? u - 0 : u, .9, 1.6 + gl, 3); frameRect(g, 1.9 + gl, 3.3, .15, st, 0, -.15, .16); }
    glazing(mb, 'l', 0, .9, md * .4, 3);
    label('Majlis', mb.x, mh + 1.6, 0); left = mb.x - mw / 2 - .6;
  }
  return { top, left, right: w / 2 + .6 };
}

let renderer, scene, camera, envRT, sun, hemi, ground, sky;
let theta = Math.PI + .55, phi = 1.24, dist = 60, cd = 60, tgt = V(0, 3, 0), tgtS = V(0, 3, 0), minD = 12, maxD = 200, lastUser = 0;

function rebuild() {
  if (!scene) return;
  if (G) { G.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map && o.isSprite) { o.material.map.dispose(); o.material.dispose(); } }); scene.remove(G); }
  G = new THREE.Group(); scene.add(G);
  const dm = calc(); ground.material = mat('ground');
  const e = S.style === 'classic' ? classic(dm) : modern(dm);
  const w = dm.w, dp = dm.d, cx = (e.left + e.right) / 2, tw = e.right - e.left;
  // rear garden: deck, lawn, pool
  const rear0 = -dp / 2 - (S.style === 'classic' ? 4.4 : 3.4);
  let far = 0, rearEnd = rear0 - 8;
  box(tw + 3, .1, 4.6, mat('deck'), cx, 0, rear0 - 1.8, G, { cs: false, tile: 3 });
  if (S.pool) {
    const L = Math.min(26, Math.max(10, w * .62)), W = Math.min(7, Math.max(4.2, dp * .3)); const pz = rear0 - 4.4 - W / 2 - 3.2;
    box(L + 5, .1, W + 5.6, mat('deck'), cx + tw * .08, 0, pz + .9, G, { cs: false, tile: 3 });
    villaPool(cx + tw * .08, pz, L, W); rearEnd = pz - W / 2 - 4; far = -rearEnd;
  }
  const plotW = tw + 16, frontEnd = dp / 2 + 15, plotD = frontEnd - rearEnd + 2, plotZ = (frontEnd + rearEnd - 2) / 2;
  box(plotW - 1, .05, plotD - 1, mat('lawn'), cx, 0, plotZ, G, { cs: false, tile: 4 });
  // drive
  const dx = S.style === 'classic' ? 0 : -w * .2;
  box(6, .08, frontEnd - dp / 2 - .5, mat('paving'), dx, 0, (frontEnd + dp / 2) / 2, G, { cs: false, tile: 3 });
  if (S.style !== 'classic') box(Math.min(7, w * .24) + 1.5, .08, 9, mat('paving'), w * .37, 0, dp / 2 + 4.5, G, { cs: false, tile: 3 });
  hedge(dx - 3.5, (frontEnd + dp / 2) / 2 + 2.5, .8, frontEnd - dp / 2 - 6, .8); hedge(dx + 3.5, (frontEnd + dp / 2) / 2 + 2.5, .8, frontEnd - dp / 2 - 6, .8);
  if (S.bwall) {
    const wm = mat('wall:' + S.wall), hh = 2.6, x0 = cx - plotW / 2, x1 = cx + plotW / 2, z0 = rearEnd - 2, z1 = frontEnd;
    box(plotW, hh, .3, wm, cx, 0, z0); box(.3, hh, plotD, wm, x0, 0, plotZ); box(.3, hh, plotD, wm, x1, 0, plotZ);
    const gl0 = dx - 3.2, gr0 = dx + 3.2; box(gl0 - x0, hh, .3, wm, (x0 + gl0) / 2, 0, z1); box(x1 - gr0, hh, .3, wm, (x1 + gr0) / 2, 0, z1);
    box(6.4, 2.2, .08, mat('feature:' + (S.acc === 'travertine' ? 'bronzep' : S.acc)), dx, 0, z1);
    for (const gx of [gl0, gr0]) box(.5, hh + .4, .5, mat('slab'), gx, 0, z1);
  }
  if (S.palms) {
    const ph = 7 + Math.min(4, w / 10);
    const spots = [[e.left - 2.5, dp / 2 + 3], [e.right + 2.5, dp / 2 + 2], [dx - 5.5, frontEnd - 3], [dx + 5.5, frontEnd - 3], [e.left - 3, rear0 - 3], [e.right + 3, rear0 - 2.5], [cx - tw * .42, rearEnd + 1.5], [cx + tw * .46, rearEnd + 2.5], [cx, rearEnd + .5]];
    spots.forEach(([x, z], i) => palm(x, z, ph * rnd(.82, 1.12)));
    hedge(cx, rearEnd - .4, tw + 6, .9, 1.1);
  }
  dim(V(e.left, .2, dp / 2 + 7), V(e.right, .2, dp / 2 + 7)); label(tw.toFixed(1) + ' m', cx, 1.4, dp / 2 + 7.8);
  dim(V(e.right + 2.4, .2, -dp / 2), V(e.right + 2.4, .2, dp / 2)); label(dp.toFixed(1) + ' m', e.right + 3.6, 1.4, 0);
  const span = Math.max(tw, dp), cspan = Math.max(span, plotD * .6);
  LS = Math.max(1, span / 11); G.traverse(o => { if (o.isSprite) o.scale.set(2.9 * LS, .8 * LS, 1); });
  const cz = (dp / 2 + rearEnd) / 2 * .55;
  tgtS.set(cx, Math.min(5, e.top * .4), cz);
  const asp = camera.aspect; dist = cspan * (asp < 1.25 ? 2.3 : 1.7) + 10; minD = span * .7 + 4; maxD = cspan * 5 + 30;
  const sc = sun.shadow.camera; const ext = cspan * 1.5 + 8; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.far = 600; sc.updateProjectionMatrix();
  setTime(); brief(dm, tw);
}

// ---------------- scene ----------------
function skyTex(day) {
  const [c, g] = canvas(256); const gr = g.createLinearGradient(0, 0, 0, 256);
  if (day) { gr.addColorStop(0, '#8fb3d6'); gr.addColorStop(.6, '#d6e2ea'); gr.addColorStop(1, '#f1e6cf'); }
  else { gr.addColorStop(0, '#141b3d'); gr.addColorStop(.5, '#58476f'); gr.addColorStop(.82, '#d98a62'); gr.addColorStop(1, '#f2b77c'); }
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function setTime() {
  const day = S.time === 'day';
  if (scene.background) scene.background.dispose(); scene.background = skyTex(day);
  scene.fog.color.set(day ? 0xe9e2cf : 0x8a6068);
  hemi.color.set(day ? 0xf2f4f0 : 0x8794c4); hemi.groundColor.set(day ? 0x8a7a5c : 0x3a2c30); hemi.intensity = day ? .8 : .7;
  sun.color.set(day ? 0xfff1dc : 0xff9a5c); sun.intensity = day ? 2.7 : 1.7;
  const sp = Math.max(40, dist); sun.position.set(day ? -sp * .5 : sp * .8, day ? sp * .85 : sp * .2, day ? -sp * .55 : -sp * .45);
  scene.environmentIntensity = day ? .4 : .28;
  const gm = MC['materials:glass']; if (gm) { gm.emissive.set(day ? 0x000000 : 0xffb066); gm.emissiveIntensity = day ? 0 : 1.05; }
  const lm = MC['materials:led']; if (lm) lm.emissiveIntensity = day ? 0 : 2.4;
  const wm = MC['materials:water']; if (wm) { wm.emissive.set(0x1f8ea6); wm.emissiveIntensity = day ? 0 : .55; }
  renderer.toneMappingExposure = day ? 1.0 : 1.08;
}
function resize() {
  if (!renderer) return; const cvs = renderer.domElement; const w = cvs.clientWidth, h = cvs.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
function setup() {
  const cvs = $('#cv');
  try { renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { $('#view').classList.add('nogl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 860 ? 1.5 : 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xe3e1cf, 140, 420);
  const pm = new THREE.PMREMGenerator(renderer); envRT = pm.fromScene(new RoomEnvironment(), .04); scene.environment = envRT.texture;
  camera = new THREE.PerspectiveCamera(30, 1, .5, 1200);
  hemi = new THREE.HemisphereLight(0xeef1e6, 0x6b6a52, .75); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xffffff, 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0003; sun.shadow.normalBias = .04; sun.shadow.radius = 4; scene.add(sun, sun.target);
  const gg = new THREE.CircleGeometry(320, 72); const uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 640 / 6, uv.getY(i) * 640 / 6);
  ground = new THREE.Mesh(gg, mat('ground')); ground.rotation.x = -Math.PI / 2; ground.position.y = -.02; ground.receiveShadow = true; scene.add(ground);
  let drag = false, px = 0, py = 0, pinch = 0;
  const user = () => { lastUser = performance.now(); };
  cvs.addEventListener('pointerdown', e => { drag = true; px = e.clientX; py = e.clientY; if (e.pointerType === 'mouse') cvs.setPointerCapture(e.pointerId); user(); });
  cvs.addEventListener('pointermove', e => { if (!drag) return; theta -= (e.clientX - px) * .007; phi = Math.min(1.4, Math.max(.28, phi - (e.clientY - py) * .005)); px = e.clientX; py = e.clientY; user(); });
  const up = () => drag = false; cvs.addEventListener('pointerup', up); cvs.addEventListener('pointercancel', up);
  cvs.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); dist = Math.min(maxD, Math.max(minD, dist * (1 + e.deltaY * .0011))); user(); }, { passive: false });
  cvs.addEventListener('touchmove', e => { if (e.touches.length === 2) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinch) dist = Math.min(maxD, Math.max(minD, dist * pinch / d)); pinch = d; e.preventDefault(); } }, { passive: false });
  cvs.addEventListener('touchend', () => pinch = 0);
  new ResizeObserver(() => { resize(); }).observe(cvs); resize();
  rebuild(); cd = dist * 1.5; loop();
  $('#view').classList.add('ready');
}
function view(v) {
  if (v === 'front') { theta = .62; phi = 1.22; } else if (v === 'rear') { theta = Math.PI + .55; phi = 1.24; } else if (v === 'side') { theta = Math.PI * 1.5 + .2; phi = 1.2; } else { phi = .42; }
  lastUser = performance.now();
}
let visible = true;
function loop() {
  requestAnimationFrame(loop);
  if (!visible) return;
  if (S.spin && performance.now() - lastUser > 4000) theta += .0014;
  cd += (dist - cd) * .07; tgt.lerp(tgtS, .08);
  camera.position.set(tgt.x + cd * Math.sin(phi) * Math.sin(theta), tgt.y + cd * Math.cos(phi), tgt.z + cd * Math.sin(phi) * Math.cos(theta));
  if (camera.position.y < 1.4) camera.position.y = 1.4;
  camera.lookAt(tgt); renderer.render(scene, camera);
}

// ---------------- UI ----------------
const PORT = [['Fairways Villa 91', 'Dubai Hills', 17000, 'AED 50M'], ['Emerald Hills Villa 66', 'Emerald Hills', 24000, 'AED 15M'], ['Emerald Hills Villa 61', 'Emerald Hills', 26000, 'AED 20M']];
const fmt = n => Math.round(n).toLocaleString('en-GB');
function brief(dm, tw) {
  $('#bA').textContent = fmt(S.sqft) + ' sq ft'; $('#bM').textContent = fmt(dm.m2) + ' m²';
  $('#bS').textContent = FLOORS[S.floors][0]; $('#bF').textContent = (tw || dm.w).toFixed(0) + ' × ' + dm.d.toFixed(0) + ' m';
  $('#bW').textContent = WALLS[S.wall];
  const p = PORT.slice().sort((a, b) => Math.abs(a[2] - S.sqft) - Math.abs(b[2] - S.sqft))[0];
  $('#bP').innerHTML = `<b>${p[0]}</b><span>${p[1]} · ${fmt(p[2])} sq ft · ${p[3]}</span>`;
  $('#dims').textContent = `${STYLES[S.style]} villa · ${FLOORS[S.floors][0]} · ${fmt(S.sqft)} sq ft`;
}
function swatches(el, set, key, pre) {
  el.innerHTML = Object.entries(set).map(([k, n]) => `<button type="button" data-sw="${key}" data-v="${k}"><i style="background-image:url(${swatchURL(k)})"></i><span>${n}</span></button>`).join('');
}
function sync() {
  $$('[data-k]').forEach(b => b.classList.toggle('on', String(S[b.dataset.k]) === b.dataset.v));
  $$('[data-sw]').forEach(b => b.classList.toggle('on', S[b.dataset.sw] === b.dataset.v));
  $$('[data-tg]').forEach(b => b.classList.toggle('on', !!S[b.dataset.tg]));
  const a = $('#area'); a.value = S.sqft; a.style.setProperty('--v', ((S.sqft - 6000) / 34000 * 100) + '%'); $('#aTxt').textContent = fmt(S.sqft) + ' sq ft';
  const gz = $('#glaze'); gz.value = S.glaze * 100; gz.style.setProperty('--v', (S.glaze * 100) + '%');
  $('#gTxt').textContent = S.glaze < .3 ? 'Private' : S.glaze < .6 ? 'Balanced' : S.glaze < .85 ? 'Generous' : 'Floor to ceiling';
  $('#sTxt').textContent = STYLES[S.style]; $('#flTxt').textContent = FLOORS[S.floors][0]; $('#wTxt').textContent = WALLS[S.wall]; $('#acTxt').textContent = ACC[S.acc];
  $('#accStep').classList.toggle('dim', S.style === 'classic');
}
let rbT; function change(now = true) { sync(); if (!scene) { brief(calc()); return; } clearTimeout(rbT); rbT = setTimeout(rebuild, now ? 0 : 70); }

function initUI() {
  swatches($('#walls'), WALLS, 'wall'); swatches($('#accs'), ACC, 'acc');
  $$('[data-k]').forEach(b => b.addEventListener('click', () => { S[b.dataset.k] = b.dataset.v; change(); if (b.dataset.k === 'style' && scene) view(S.style === 'classic' ? 'front' : 'rear'); }));
  document.addEventListener('click', e => { const b = e.target.closest('[data-sw]'); if (!b) return; S[b.dataset.sw] = b.dataset.v; change(); });
  $$('[data-tg]').forEach(b => b.addEventListener('click', () => { S[b.dataset.tg] = !S[b.dataset.tg]; change(); }));
  $('#area').addEventListener('input', e => { S.sqft = +e.target.value; change(false); });
  $('#glaze').addEventListener('input', e => { S.glaze = e.target.value / 100; change(false); });
  $$('[data-view]').forEach(b => b.addEventListener('click', () => view(b.dataset.view)));
  $$('[data-time]').forEach(b => b.addEventListener('click', () => { S.time = b.dataset.time; $$('[data-time]').forEach(x => x.classList.toggle('on', x === b)); if (scene) setTime(); }));
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => { dist = Math.min(maxD, Math.max(minD, dist * (b.dataset.zoom > 0 ? 1.25 : .8))); lastUser = performance.now(); }));
  $('#spin').addEventListener('click', () => { S.spin = !S.spin; $('#spin').classList.toggle('on', S.spin); });
  $('#bForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target; if (!f.reportValidity()) return;
    const brief = { style: STYLES[S.style], sqft: S.sqft, floors: FLOORS[S.floors][0], facade: WALLS[S.wall], accent: ACC[S.acc], glazing: $('#gTxt').textContent,
      extras: ['pool', 'palms', 'majlis', 'terrace', 'bwall'].filter(k => S[k]), finishes: window.DGM_FIN || null };
    /* TODO: post { ...Object.fromEntries(new FormData(f)), brief } to the CRM webhook */
    window.DGM_BRIEF = brief; f.hidden = true; $('#bDone').hidden = false;
  });
  sync(); brief(calc());
  const v = $('#view'); let started = false;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(v);
  const so = new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; so.disconnect(); requestAnimationFrame(() => requestAnimationFrame(setup)); } }, { threshold: .45 }); so.observe(v);
}
initUI();

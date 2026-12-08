// ZJS — design your own room (kitchen / bathroom)
import * as THREE from 'three';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

const OPT = {
  room: { kitchen: 'Kitchen', bathroom: 'Bathroom' },
  klay: { run: 'Single run', l: 'L-shape', island: 'With island' },
  blay: { bath: 'Freestanding bath', shower: 'Walk-in shower', both: 'Bath + shower' },
  cab: { sage: ['Sage', '#8C9A84'], navy: ['Navy', '#27364A'], forest: ['Forest', '#24382D'], white: ['Chalk', '#EDEAE2'], charcoal: ['Charcoal', '#34373A'], oak: ['Oak', '#B98A55'] },
  top: { marble: ['Marble', '#ECEAE6'], oak: ['Oak', '#B88C5A'], stone: ['Dark stone', '#3B3D3F'], concrete: ['Concrete', '#A9A8A2'] },
  floor: { oak: ['Oak boards', '#B48A5C'], lime: ['Limestone', '#D3CCBD'], slate: ['Slate', '#55585A'], terra: ['Terracotta', '#B5694A'] },
  wall: { chalk: ['Chalk', '#EEEAE0'], stone: ['Stone', '#D9D2C3'], sage: ['Soft sage', '#C5CFBE'], clay: ['Clay', '#D8BFA8'], ink: ['Ink', '#3A4750'] },
  tile: { white: ['White', '#F2F1EC'], green: ['Green', '#5F7F6B'], blue: ['Blue', '#506D84'], sand: ['Sand', '#D6C7AC'], black: ['Black', '#2C2E30'] },
  metal: { brass: ['Brass', '#C9A35A'], chrome: ['Chrome', '#C9CDD1'], black: ['Black', '#1E1F20'] },
};
const S = { room: 'kitchen', klay: 'island', blay: 'both', cab: 'sage', top: 'marble', floor: 'oak', wall: 'chalk', tile: 'green', metal: 'brass' };
const W = 5.2, D = 4.2, H = 2.6;

let renderer, scene, camera, G, started = false, need = true;
let theta = .62, phi = 1.05, dist = 9.2, tT = .62, tP = 1.05, tD = 9.2;
const tgt = new THREE.Vector3(0, .95, 0);

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .7, ...o });
function tex(kind, c1) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.fillStyle = c1; x.fillRect(0, 0, 256, 256);
  if (kind === 'boards') { for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(0,0,0,${.03 + (i * 37 % 5) * .012})`; x.fillRect(i * 32, 0, 31, 256); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(i * 32 + 31, 0, 1, 256); x.fillRect(i * 32, (i * 71) % 256, 32, 1); } }
  else if (kind === 'tile') { x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); } }
  else if (kind === 'slab') { x.strokeStyle = 'rgba(0,0,0,.16)'; x.lineWidth = 2; x.strokeRect(0, 0, 256, 256); x.beginPath(); x.moveTo(128, 0); x.lineTo(128, 256); x.stroke(); }
  else if (kind === 'marble') { x.strokeStyle = 'rgba(120,120,125,.25)'; x.lineWidth = 1.2; for (let i = 0; i < 9; i++) { x.beginPath(); let px = (i * 53) % 256, py = 0; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += ((i * 17 + k * 29) % 60) - 22; py += 48; x.lineTo(px, py); } x.stroke(); } }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function box(w, h, d, m, x, y, z, o = {}) { const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); g.position.set(x, y + h / 2, z); g.castShadow = o.cs !== false; g.receiveShadow = true; G.add(g); return g; }
function cyl(r, h, m, x, y, z, r2 = r) { const g = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, 28), m); g.position.set(x, y + h / 2, z); g.castShadow = true; g.receiveShadow = true; G.add(g); return g; }

function shell() {
  const fc = OPT.floor[S.floor][1]; const ft = tex(S.floor === 'oak' ? 'boards' : 'slab', fc); ft.repeat.set(S.floor === 'oak' ? 3 : 6, S.floor === 'oak' ? 3 : 5);
  box(W, .12, D, M('#fff', { map: ft, roughness: .8 }), 0, -.12, 0, { cs: false });
  const wm = M(OPT.wall[S.wall][1], { roughness: .95 });
  box(W, H, .14, wm, 0, 0, -D / 2 - .07, { cs: false }); box(.14, H, D, wm, -W / 2 - .07, 0, 0, { cs: false });
  box(W, .1, .02, M('#F4F2EC'), 0, 0, -D / 2 + .01, { cs: false }); box(.02, .1, D, M('#F4F2EC'), -W / 2 + .01, 0, 0, { cs: false });
}
function windowBack(x, y, w, h) {
  box(w + .16, h + .16, .05, M('#F4F2EC'), x, y - .08, -D / 2 + .02, { cs: false });
  box(w, h, .03, new THREE.MeshStandardMaterial({ color: '#CFE2EC', emissive: '#BFD8E6', emissiveIntensity: .55, roughness: .2 }), x, y, -D / 2 + .045, { cs: false });
  box(.04, h, .05, M('#F4F2EC'), x, y, -D / 2 + .06, { cs: false }); box(w, .04, .05, M('#F4F2EC'), x, y + h / 2 - .02, -D / 2 + .06, { cs: false });
  box(w + .3, .04, .18, M('#F4F2EC'), x, y - .12, -D / 2 + .09, { cs: false });
}
function baseRun(x0, x1, z, cm, tm, mm, facing = 1) { // along x, against back wall
  const w = x1 - x0, cx = (x0 + x1) / 2;
  box(w, .1, .5, M('#2a2c2c'), cx, 0, z - facing * .03); box(w, .78, .58, cm, cx, .1, z);
  box(w + .03, .04, .64, tm, cx, .88, z + facing * .02);
  const n = Math.max(1, Math.round(w / .6)), dw = w / n;
  for (let i = 0; i < n; i++) { const dx = x0 + dw * (i + .5); box(dw - .02, .72, .02, cm, dx, .13, z + facing * .3); box(.16, .018, .03, mm, dx, .76, z + facing * .32); }
}
function baseRunZ(z0, z1, x, cm, tm, mm) { // along z, against left wall
  const d = z1 - z0, cz = (z0 + z1) / 2;
  box(.5, .1, d, M('#2a2c2c'), x - .03, 0, cz); box(.58, .78, d, cm, x, .1, cz); box(.64, .04, d + .03, tm, x + .02, .88, cz);
  const n = Math.max(1, Math.round(d / .6)), dw = d / n;
  for (let i = 0; i < n; i++) { const dz = z0 + dw * (i + .5); box(.02, .72, dw - .02, cm, x + .3, .13, dz); box(.03, .018, .16, mm, x + .32, .76, dz); }
}
function kitchen() {
  const cm = M(OPT.cab[S.cab][1], { roughness: .55 }), mm = M(OPT.metal[S.metal][1], { metalness: .45, roughness: .35 });
  const tt = S.top === 'marble' ? tex('marble', OPT.top.marble[1]) : null; const tm = M(tt ? '#fff' : OPT.top[S.top][1], { map: tt, roughness: S.top === 'oak' ? .6 : .25 });
  const zb = -D / 2 + .3, xl = -W / 2;
  const x0 = S.klay === 'l' ? xl + .6 : xl + .7;
  // tall housing with ovens on the right
  box(.62, 2.2, .6, cm, W / 2 - .45, 0, zb); box(.5, .46, .03, M('#1d1f20', { roughness: .25, metalness: .4 }), W / 2 - .45, .95, zb + .3); box(.5, .46, .03, M('#1d1f20', { roughness: .25, metalness: .4 }), W / 2 - .45, 1.46, zb + .3);
  box(.4, .02, .03, mm, W / 2 - .45, 1.4, zb + .33); box(.4, .02, .03, mm, W / 2 - .45, 1.91, zb + .33);
  baseRun(x0, W / 2 - .76, zb, cm, tm, mm);
  // hob + hood
  box(.72, .012, .46, M('#141516', { roughness: .15 }), .9, .92, zb + .02);
  for (const [a, b] of [[-.17, -.1], [.17, -.1], [-.17, .12], [.17, .12]]) cyl(.075, .004, M('#2c2e30'), .9 + a, .932, zb + .02 + b);
  box(.9, .1, .46, M('#3a3c3e', { metalness: .6, roughness: .35 }), .9, 1.62, zb - .02); box(.34, .88, .3, M('#3a3c3e', { metalness: .6, roughness: .35 }), .9, 1.72, zb - .1);
  // sink + tap under the window
  box(.78, .02, .44, M('#C7CACD', { metalness: .4, roughness: .3 }), -.95, .915, zb + .02); box(.66, .012, .34, M('#8f9396', { metalness: .4, roughness: .3 }), -.95, .93, zb + .02);
  cyl(.018, .32, mm, -.95, .92, zb - .2); const sp = box(.03, .03, .2, mm, -.95, 1.22, zb - .11);
  windowBack(-.95, 1.2, 1.5, 1.0);
  // wall cabinets either side of the hood
  for (const [a, b] of [[1.45, W / 2 - .78]]) { const w = b - a; box(w, .72, .34, cm, (a + b) / 2, 1.5, zb - .12); }
  box(.9, .72, .34, cm, -.05, 1.5, zb - .12);
  // open shelf
  box(1.1, .04, .24, tm, -2.05 + (S.klay === 'l' ? .35 : 0), 1.55, zb - .16);
  // splashback
  box(W / 2 - .76 - x0, .5, .02, M('#fff', { map: (() => { const t = tex('tile', OPT.tile[S.tile][1]); t.repeat.set(8, 1.2); return t; })(), roughness: .3 }), (x0 + W / 2 - .76) / 2, .92, -D / 2 + .012, { cs: false });
  if (S.klay === 'l') baseRunZ(-D / 2 + .6, D / 2 - .7, xl + .3, cm, tm, mm);
  if (S.klay === 'island') {
    const iz = .55; box(2.3, .1, .8, M('#2a2c2c'), .2, 0, iz); box(2.3, .78, .9, cm, .2, .1, iz); box(2.5, .05, 1.1, tm, .2, .88, iz + .08);
    for (let i = 0; i < 3; i++) { const sx = -.5 + i * .7; cyl(.17, .04, M('#B98A55', { roughness: .6 }), sx, .64, iz + .95); cyl(.014, .64, mm, sx, 0, iz + .95); cyl(.16, .015, mm, sx, 0, iz + .95); }
    for (const px of [-.4, .8]) { cyl(.012, .9, mm, px, 1.7, iz); const sh = new THREE.Mesh(new THREE.SphereGeometry(.14, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: OPT.metal[S.metal][1], metalness: .45, roughness: .35, side: THREE.DoubleSide })); sh.position.set(px, 1.56, iz); sh.castShadow = true; G.add(sh); const bulb = new THREE.Mesh(new THREE.SphereGeometry(.04, 12, 12), new THREE.MeshBasicMaterial({ color: '#FFE9C2' })); bulb.position.set(px, 1.57, iz); G.add(bulb); }
  } else if (S.klay === 'run') {
    // dining table
    box(1.7, .05, .9, M('#B98A55', { roughness: .55 }), .2, .72, .75); for (const [a, b] of [[-.75, -.35], [.75, -.35], [-.75, .35], [.75, .35]]) box(.06, .72, .06, M('#8f6a40'), .2 + a, 0, .75 + b);
    for (const [a, b] of [[-.4, -.75], [.4, -.75], [-.4, .75], [.4, .75]]) { box(.4, .04, .4, M('#3a3c3e'), .2 + a, .44, .75 + b); box(.4, .45, .04, M('#3a3c3e'), .2 + a, .48, .75 + b + Math.sign(b) * .18); for (const [c, d] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) box(.03, .44, .03, M('#2a2c2c'), .2 + a + c, 0, .75 + b + d); }
  }
  // fridge-freezer on the left wall end for single run and island
  if (S.klay !== 'l') { box(.62, 2.2, .6, cm, xl + .36, 0, zb); box(.02, 1.2, .03, mm, xl + .6, .7, zb + .31); }
}
function bathroom() {
  const tc = OPT.tile[S.tile][1], mm = M(OPT.metal[S.metal][1], { metalness: .45, roughness: .35 }), wh = M('#F6F5F1', { roughness: .25 }), cm = M(OPT.cab[S.cab][1], { roughness: .55 });
  const tt = tex('tile', tc); tt.repeat.set(10, 3); const tl = tex('tile', tc); tl.repeat.set(8, 3);
  box(W, 1.5, .02, M('#fff', { map: tt, roughness: .3 }), 0, 0, -D / 2 + .012, { cs: false }); box(.02, 1.5, D, M('#fff', { map: tl, roughness: .3 }), -W / 2 + .012, 0, 0, { cs: false });
  const zb = -D / 2;
  windowBack(.2, 1.55, .9, .8);
  // vanity + basin + mirror on back wall, right
  const tm = M(S.top === 'marble' ? '#fff' : OPT.top[S.top][1], { map: S.top === 'marble' ? tex('marble', OPT.top.marble[1]) : null, roughness: .3 });
  box(1.3, .5, .5, cm, 1.7, .35, zb + .26); box(1.34, .04, .54, tm, 1.7, .85, zb + .27);
  for (const dx of [-.33, .33]) { box(.6, .42, .02, cm, 1.7 + dx, .39, zb + .52); box(.14, .016, .03, mm, 1.7 + dx, .74, zb + .54); }
  cyl(.2, .12, wh, 1.7, .89, zb + .3, .23); cyl(.016, .26, mm, 1.7, .89, zb + .08); box(.03, .03, .16, mm, 1.7, 1.13, zb + .15);
  const mir = new THREE.Mesh(new THREE.CircleGeometry(.42, 48), new THREE.MeshStandardMaterial({ color: '#D6E2E6', metalness: .1, roughness: .12, emissive: '#9FB2B8', emissiveIntensity: .25 })); mir.position.set(1.7, 1.65, zb + .03); G.add(mir);
  const mr = new THREE.Mesh(new THREE.TorusGeometry(.43, .015, 12, 64), mm); mr.position.set(1.7, 1.65, zb + .03); G.add(mr);
  // toilet on the back wall, middle-left of vanity
  box(.4, .42, .2, wh, .55, .75, zb + .12); cyl(.2, .4, wh, .55, 0, zb + .42, .22); box(.38, .04, .46, wh, .55, .4, zb + .42); box(.14, .02, .03, mm, .55, 1.0, zb + .23);
  // towel rail on left wall
  for (let i = 0; i < 6; i++) box(.03, .02, .5, mm, -W / 2 + .06, .7 + i * .16, 1.2); for (const dz of [-.25, .25]) box(.03, .95, .02, mm, -W / 2 + .06, .62, 1.2 + dz);
  box(.04, .5, .44, M('#EDEAE2', { roughness: .9 }), -W / 2 + .1, 1.02, 1.2);
  if (S.blay !== 'shower') {
    const bx = S.blay === 'both' ? .9 : -.3, bz = .7;
    const outer = new THREE.Mesh(new THREE.CapsuleGeometry(.38, .95, 10, 28), wh); outer.rotation.z = Math.PI / 2; outer.scale.set(1.25, 1, 1); outer.position.set(bx, .34, bz); outer.castShadow = true; outer.receiveShadow = true; G.add(outer);
    const inner = new THREE.Mesh(new THREE.CapsuleGeometry(.31, .9, 10, 28), M('#DDE7EA', { roughness: .15 })); inner.rotation.z = Math.PI / 2; inner.scale.set(.6, 1, 1); inner.position.set(bx, .62, bz); G.add(inner);
    cyl(.018, .95, mm, bx + .98, 0, bz); box(.22, .03, .03, mm, bx + .88, .93, bz);
    box(.9, .02, .6, M('#EDEAE2', { roughness: 1 }), bx, 0, bz + .85, { cs: false });
  }
  if (S.blay !== 'bath') {
    const sx = -W / 2 + .75, sz = zb + .75;
    box(1.4, .04, 1.4, M('#E9E8E3', { roughness: .4 }), sx, 0, sz, { cs: false });
    const gm = new THREE.MeshPhysicalMaterial({ color: '#DDEBEE', transparent: true, opacity: .22, roughness: .05, metalness: 0, side: THREE.DoubleSide });
    const g1 = box(.015, 2.0, 1.4, gm, sx + .7, .04, sz, { cs: false }); const g2 = box(.75, 2.0, .015, gm, sx + .32, .04, sz + .7, { cs: false });
    box(.03, 2.02, .03, mm, sx + .7, .04, sz + .7); box(.03, .03, 1.4, mm, sx + .7, 2.03, sz);
    cyl(.014, 1.1, mm, sx - .55, 1.0, zb + .08); box(.03, .03, .34, mm, sx - .55, 2.1, zb + .22); cyl(.13, .02, mm, sx - .55, 2.06, zb + .4); cyl(.04, .05, mm, sx - .55, 1.05, zb + .06);
  }
}
function build() {
  if (G) { G.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); scene.remove(G); }
  G = new THREE.Group(); scene.add(G); shell(); S.room === 'kitchen' ? kitchen() : bathroom(); need = true;
}
function resize() { const v = $('#rview'); if (!renderer || !v.clientWidth) return; renderer.setSize(v.clientWidth, v.clientHeight, false); camera.aspect = v.clientWidth / v.clientHeight; camera.updateProjectionMatrix(); tD = camera.aspect < 1 ? 12.5 : 9.2; need = true; }
function setup() {
  const cv = $('#rcv'); renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  scene = new THREE.Scene(); scene.background = new THREE.Color('#D9D6C9');
  camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
  scene.add(new THREE.HemisphereLight('#FFF6E6', '#8C8A80', 1.25));
  const sun = new THREE.DirectionalLight('#FFF1DA', 2.2); sun.position.set(4.5, 7, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 22 }); sun.shadow.bias = -.0004; sun.shadow.radius = 5; scene.add(sun);
  const fill = new THREE.DirectionalLight('#DDE8F0', .55); fill.position.set(-3, 4, 7); scene.add(fill);
  let drag = false, lx = 0, ly = 0, pd = 0; const pts = new Map();
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); drag = true; lx = e.clientX; ly = e.clientY; pd = 0; });
  cv.addEventListener('pointermove', e => { if (!drag) return; pts.set(e.pointerId, e);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pd) tD = Math.min(15, Math.max(5.5, tD * pd / d)); pd = d; return; }
    tT = Math.min(1.35, Math.max(.12, tT - (e.clientX - lx) * .006)); tP = Math.min(1.4, Math.max(.45, tP - (e.clientY - ly) * .005)); lx = e.clientX; ly = e.clientY; });
  const up = e => { pts.delete(e.pointerId); if (!pts.size) drag = false; pd = 0; }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); tD = Math.min(15, Math.max(5.5, tD * (1 + e.deltaY * .001))); }, { passive: false });
  addEventListener('resize', resize); resize(); build();
  let vis = true; new IntersectionObserver(e => vis = e[0].isIntersecting).observe($('#rview'));
  (function loop() { requestAnimationFrame(loop); if (!vis) return;
    const mv = Math.abs(tT - theta) + Math.abs(tP - phi) + Math.abs(tD - dist) > .0005; if (!mv && !need) return; need = false;
    theta += (tT - theta) * .14; phi += (tP - phi) * .14; dist += (tD - dist) * .14;
    camera.position.set(tgt.x + dist * Math.sin(phi) * Math.sin(theta), tgt.y + dist * Math.cos(phi), tgt.z + dist * Math.sin(phi) * Math.cos(theta)); camera.lookAt(tgt); renderer.render(scene, camera); })();
}
const seg = (k, set, cls = '') => `<div class="seg ${cls}">${Object.entries(set).map(([v, n]) => `<button type="button" class="opt" data-rk="${k}" data-v="${v}">${n}</button>`).join('')}</div>`;
const sw = (k) => `<div class="rsw">${Object.entries(OPT[k]).map(([v, n]) => `<button type="button" data-rk="${k}" data-v="${v}" title="${n[0]}" aria-label="${n[0]}" style="background:${n[1]}"></button>`).join('')}</div>`;
const step = (t, k, inner, id = '') => `<div class="step" ${id}><div class="t"><b>${t}</b><span data-rt="${k}"></span></div>${inner}</div>`;
function ui() {
  const k = S.room === 'kitchen';
  $('#rpanel').innerHTML = step('Room', 'room', seg('room', OPT.room)) +
    (k ? step('Layout', 'klay', seg('klay', OPT.klay, 'c3')) : step('Layout', 'blay', seg('blay', OPT.blay, 'c3'))) +
    step(k ? 'Cabinets' : 'Vanity unit', 'cab', sw('cab')) + step(k ? 'Worktop' : 'Vanity top', 'top', sw('top')) +
    step(k ? 'Splashback tile' : 'Wall tile', 'tile', sw('tile')) + step('Floor', 'floor', sw('floor')) + step('Walls', 'wall', sw('wall')) + step(k ? 'Handles & taps' : 'Taps & fittings', 'metal', sw('metal'));
  $$('[data-rk]').forEach(b => { b.classList.toggle('on', S[b.dataset.rk] === b.dataset.v); b.onclick = () => { S[b.dataset.rk] = b.dataset.v; ui(); if (scene) build(); }; });
  const name = (key) => { const v = OPT[key][S[key]]; return Array.isArray(v) ? v[0] : v; };
  $$('[data-rt]').forEach(s => s.textContent = name(s.dataset.rt));
  $('#rSum').innerHTML = sum().map(x => `<li>${x}</li>`).join('');
}
const sum = () => { const k = S.room === 'kitchen'; const n = key => { const v = OPT[key][S[key]]; return Array.isArray(v) ? v[0] : v; };
  return [`${n('room')}: ${n(k ? 'klay' : 'blay').toLowerCase()}`, `${k ? 'Cabinets' : 'Vanity unit'}: ${n('cab')}`, `${k ? 'Worktop' : 'Vanity top'}: ${n('top')}`, `${k ? 'Splashback' : 'Wall tile'}: ${n('tile')}`, `Floor: ${n('floor')}`, `Walls: ${n('wall')}`, `Fittings: ${n('metal')}`]; };
ui();
$('#rForm').addEventListener('submit', e => { e.preventDefault(); const f = new FormData(e.target);
  const body = `Design your own room\n\n${sum().join('\n')}\n\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}`;
  location.href = 'mailto:zjsarchitecturaldesign@gmail.com?subject=' + encodeURIComponent('Room design: ' + OPT.room[S.room]) + '&body=' + encodeURIComponent(body); });
window.ZJSROOM = { show() { if (!started) { started = true; setup(); } else resize(); } };
window.dispatchEvent(new Event('zjsroom-ready'));

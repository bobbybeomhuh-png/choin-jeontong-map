/* 하늘 무이 극장 시험판 (2026-12-29)
   전국 지도 하늘에 금 간 달항아리를 달처럼 띄운다. 지도 어디서든 보이고, 어디서든 단추 하나로 들어간다.
   달 아래 땅에는 빛기둥과 입구 자리가 있어 걸어가서 들어갈 수도 있다.
   늘 켜짐(12/29 공개). 끄려면 ?sky=0
   모양은 _무이극장_웹/index.html 의 항아리 PROF 그대로. 흐림·안개·방사형 햇살 쓰지 않음. */
import * as THREE from 'three';

export const SKY = {x: 0, z: -40, y: 118, S: 2.3};

function theaterURL() {
  let p = location.pathname;
  try { p = decodeURIComponent(p) } catch (e) {}
  /* 로컬 시험(C:\ClaudeWork 전체를 띄운 서버)에서는 극장 폴더로, 실서버에서는 theater/ 로 */
  return p.includes('/전통스토리지도/') ? '../../_무이극장_웹/?in=1&from=worldmap' : '../theater/?in=1&from=worldmap';
}

function glazeTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const q = c.getContext('2d');
  q.fillStyle = '#f6f1e4'; q.fillRect(0, 0, 512, 256);
  /* 백자 유약의 아주 옅은 얼룩과 빙렬 */
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512, y = Math.random() * 256, r = 8 + Math.random() * 40;
    q.fillStyle = `rgba(${215 + Math.random() * 20},${205 + Math.random() * 20},${185 + Math.random() * 20},.10)`;
    q.beginPath(); q.ellipse(x, y, r, r * .6, Math.random() * 3, 0, 7); q.fill();
  }
  q.strokeStyle = 'rgba(150,140,120,.18)'; q.lineWidth = .8;
  for (let i = 0; i < 60; i++) {
    let x = Math.random() * 512, y = Math.random() * 256; q.beginPath(); q.moveTo(x, y);
    for (let k = 0; k < 4; k++) { x += (Math.random() - .5) * 40; y += (Math.random() - .5) * 30; q.lineTo(x, y) }
    q.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}

export function addSkyTheater(G, spots, opts = {}) {
  const TOP = opts.TOP || .85, {x, z, y, S} = SKY;
  const R = new THREE.Group(); R.name = 'skyTheater'; R.userData.noBatch = true;
  R.position.set(x, y, z);

  /* 항아리 몸: 극장과 같은 옆선 */
  const PROF = new THREE.CatmullRomCurve3([[3.4, -4], [5.6, -2], [7.0, 0], [8.1, 2], [8.8, 4], [9.2, 6], [9.3, 8], [9.0, 10], [8.3, 12], [7.2, 14], [6.0, 16], [5.3, 17.5], [5.15, 18.5], [5.45, 19.1], [5.6, 19.35]].map(([r, h]) => new THREE.Vector3(r, h, 0)));
  const pts = []; for (let j = 0; j <= 80; j++) { const p = PROF.getPoint(j / 80); pts.push(new THREE.Vector2(p.x, p.y)) }
  pts.unshift(new THREE.Vector2(0, -4));
  /* 달처럼 스스로 빛나는 백자: 밤에도 낮에도 또렷하게 보이도록 빛을 받지 않는 재질에 은은한 음영만 */
  const tx = glazeTex();
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), new THREE.MeshPhongMaterial({color: 0xffffff, map: tx, shininess: 70, specular: 0x666666, emissive: 0x6a6c74, emissiveIntensity: .6, fog: false}));
  const jar = new THREE.Group(); jar.add(body);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(5.56, .16, 10, 72), body.material); lip.rotation.x = Math.PI / 2; lip.position.y = 19.33; jar.add(lip);

  /* 금으로 이은 금: 극장 입구처럼 한쪽에 세로로 크게, 위로 가지를 친다 */
  const rAt = h => { let best = 0, bd = 1e9; for (let j = 0; j <= 80; j++) { const p = PROF.getPoint(j / 80), d = Math.abs(p.y - h); if (d < bd) { bd = d; best = p.x } } return best };
  const gold = new THREE.MeshBasicMaterial({color: 0xffc35a, toneMapped: false, fog: false});
  const crack = (list, rad) => { const c = new THREE.CatmullRomCurve3(list.map(([f, h]) => { const s = rAt(h) * 1.004; return new THREE.Vector3(s * Math.sin(f), h, s * Math.cos(f)) })); jar.add(new THREE.Mesh(new THREE.TubeGeometry(c, list.length * 6, rad, 6, false), gold)) };
  const main = []; for (let h = -2.6; h <= 18.6; h += .7) main.push([.05 * Math.sin(h * 1.7) + (h > 9 ? (h - 9) * .012 : 0), h]);
  crack(main, .3);
  crack([[.12, 9.4], [.3, 10.6], [.42, 12.2], [.6, 13.4]], .2);
  crack([[0, 5.2], [-.22, 6.4], [-.36, 7.9]], .18);
  crack([[.06, 14.6], [-.15, 15.8], [-.3, 17.2]], .18);
  /* 금 틈 사이로 새어 나오는 안쪽 빛: 얇은 세로 띠(번짐 없음) */
  const slit = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 12), new THREE.MeshBasicMaterial({color: 0xffd98a, toneMapped: false, fog: false, side: THREE.DoubleSide}));
  slit.position.set(0, 3.2, rAt(3.2) * 1.01); jar.add(slit);
  jar.position.y = -7.7; /* 항아리 한가운데가 R 위치 */
  R.add(jar); R.scale.setScalar(S);

  /* 하늘 언덕: 항아리가 앉은 떠 있는 땅(윗면 풀밭, 아랫면 바위). 풍선처럼 보이지 않게 땅에 뿌리를 둔다 */
  const isl = new THREE.Group();
  const top = new THREE.Mesh(new THREE.CylinderGeometry(13, 12.4, 1.2, 48), new THREE.MeshLambertMaterial({color: 0x7aa85a, fog: false}));
  top.position.y = -12.3; isl.add(top);
  /* 아랫면 바위: 매끈한 팽이가 아니라 울퉁불퉁 처진 바위 덩어리. 층마다 반지름을 흔들고 점마다 결을 준다 */
  const rp = []; for (let j = 0; j <= 22; j++) { const t = j / 22; rp.push(new THREE.Vector2(12.6 * Math.pow(1 - t, .55) * (1 + .05 * Math.sin(j * 1.9)) + .01, -12.9 - t * 13 - t * t * 5)) }
  const rg = new THREE.LatheGeometry(rp, 40), pa = rg.attributes.position, vv = new THREE.Vector3();
  for (let i = 0; i < pa.count; i++) { vv.fromBufferAttribute(pa, i); const an = Math.atan2(vv.x, vv.z), r0 = Math.hypot(vv.x, vv.z);
    const dk = Math.min(1, Math.max(0, (-vv.y - 12.9) / 4)), k = 1 + dk * (.16 * Math.sin(an * 5 + vv.y * .35) + .09 * Math.sin(an * 11 - vv.y * .8) + .05 * Math.sin(an * 23 + vv.y * 1.7)) - .04 * dk;
    pa.setXYZ(i, vv.x * k, vv.y + .5 * dk * Math.sin(an * 7) * (r0 > 1 ? 1 : 0), vv.z * k) }
  rg.computeVertexNormals();
  const rc = []; for (let i = 0; i < pa.count; i++) { const yy = pa.getY(i), sh = .78 + .22 * Math.sin(yy * 1.3 + pa.getX(i) * .4); const dark = Math.min(1, Math.max(0, (-yy - 13) / 18)); rc.push((.62 - .2 * dark) * sh, (.56 - .2 * dark) * sh, (.5 - .18 * dark) * sh) }
  rg.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
  const rock = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({vertexColors: true, fog: false}));
  /* 언덕 가장자리 흙 띠: 풀밭과 바위 사이 */
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.7, 1.1, 40, 1, true), new THREE.MeshLambertMaterial({color: 0x6b5238, fog: false, side: THREE.DoubleSide}));
  soil.position.y = -13.1; isl.add(soil);
  isl.add(rock);
  /* 언덕 위 소나무 몇 그루와 돌 */
  const pine = new THREE.MeshLambertMaterial({color: 0x2f5a35, fog: false}), trunk = new THREE.MeshLambertMaterial({color: 0x6a4a30, fog: false});
  for (const [a, d, h] of [[2.2, 11, 4.2], [2.6, 10.2, 3.2], [4.1, 10.8, 3.8], [5.3, 11.2, 2.8]]) {
    const tg = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.18, .28, h * .5, 6), trunk); tr.position.y = h * .25; tg.add(tr);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(h * (.42 - k * .1), h * .42, 7), pine); c.position.y = h * (.5 + k * .2); tg.add(c) }
    tg.position.set(Math.sin(a) * d, -11.7, Math.cos(a) * d); isl.add(tg);
  }
  R.add(isl);

  /* 달빛 계단: 땅 입구에서 언덕까지 빙 돌아 오르는 떠 있는 돌판, 가장자리는 금빛 */
  const TOPY = y + (-11.7) * S, rs = 34, N = 64, turns = 2.25;
  const stoneM = new THREE.MeshStandardMaterial({color: 0xe9e2d2, roughness: .6, fog: false});
  const stepG = new THREE.BoxGeometry(5.2, .5, 2.6), edgeG = new THREE.BoxGeometry(5.3, .12, .14);
  const steps = new THREE.InstancedMesh(stepG, stoneM, N), edges = new THREE.InstancedMesh(edgeG, gold, N);
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler();
  const a0 = Math.PI * .5;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1), ang = a0 + t * turns * Math.PI * 2, sy = TOP + 1 + t * (TOPY - TOP - 1.5);
    const px = x + Math.sin(ang) * rs, pz = z + Math.cos(ang) * rs;
    q4.setFromEuler(e4.set(0, ang, 0));
    m4.compose(new THREE.Vector3(px, sy, pz), q4, new THREE.Vector3(1, 1, 1)); steps.setMatrixAt(i, m4);
    m4.compose(new THREE.Vector3(px + Math.sin(ang) * 1.3, sy + .3, pz + Math.cos(ang) * 1.3), q4, new THREE.Vector3(1, 1, 1)); edges.setMatrixAt(i, m4);
  }
  steps.userData.noBatch = edges.userData.noBatch = true;
  const sx = x + Math.sin(a0) * rs, sz = z + Math.cos(a0) * rs;
  /* 계단 시작 자리: 금빛 고리 두 겹 */
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.8, 64), gold); ring.rotation.x = -Math.PI / 2; ring.position.set(sx, TOP + .06, sz); ring.userData.noBatch = true;
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(3.5, 3.7, 64), gold); ring2.rotation.x = -Math.PI / 2; ring2.position.set(sx, TOP + .06, sz); ring2.userData.noBatch = true;
  G.add(R, steps, edges, ring, ring2);
  /* 멀리 있는 물체 숨기기(farCull)에서 빼기: 하늘 달은 어디서든 보여야 함 */
  for (const o of [R, steps, edges, ring, ring2]) o.traverse(m => { m.userData.noCull = true; m.layers.enable(0) });
  const URL0 = theaterURL();
  spots.push({x: sx, y: TOP, z: sz, r: 3.4, t: '하늘 무이 극장 들어가기', go: URL0});

  /* 어디서든 들어가는 단추 */
  if (!document.getElementById('bSkyTh')) {
    const b = document.createElement('button'); b.id = 'bSkyTh'; b.type = 'button'; b.textContent = '달 극장 가기';
    b.style.cssText = 'position:fixed;left:10px;top:calc(env(safe-area-inset-top) + 116px);z-index:7;font:16px "Do Hyeon",sans-serif;padding:8px 14px;border-radius:12px;background:#1d2a55;color:#f2d27a;border:2px solid #f2d27a;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35)';
    b.onclick = () => { const l = document.getElementById('load'); if (l) { l.hidden = false; l.style.opacity = 1; const t = document.getElementById('lt'); if (t) t.textContent = '달빛을 타고 극장으로 올라가는 중…' } setTimeout(() => location.href = URL0, 450) };
    document.body.append(b);
    /* 왼쪽 위 상자들(지도 이름, 맡은 의뢰) 바로 아래에 붙인다: 화면 크기마다 상자 높이가 달라서 재서 맞춤 */
    const place = () => { let y = 60; for (const e of document.body.children) { if (e === b || e.hidden) continue; const cs = getComputedStyle(e); if (cs.position !== 'fixed' && cs.position !== 'absolute') continue; if (cs.display === 'none' || cs.visibility === 'hidden') continue; const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.height > 200 || r.left > 60 || r.top > 220) continue; y = Math.max(y, r.bottom) } b.style.top = (y + 8) + 'px' };
    place(); setInterval(place, 1500);
  }

  /* 천천히 돌고 아주 조금 떠오르내림 */
  const t0 = performance.now();
  const loop = () => { const t = (performance.now() - t0) / 1000; jar.rotation.y = t * .05; requestAnimationFrame(loop) };
  requestAnimationFrame(loop);
  window.__SKYTH = {R, steps, URL: URL0, start: [sx, sz]};
  return R;
}

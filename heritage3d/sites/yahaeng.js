/* 청주 야행 마당(2026-12-26 새로 지음, 허범 승인): 2027 청주 국가유산 야행이 열리는 중앙공원과 철당간 일대.
   기본 골조: 목표는 청주에서 사용. 옛 모습이되 알아볼 수 있게, 예쁘게, 청주 VR·AR과 합칠 품질.
   바탕=옛 모습(병영 터·망선루·영문·압각수·철당간 큰길), 그 위에 지금의 야행 부스·무대·빛이 자연스럽게 함께 있음(과거와 현대의 공존).
   배치: 1210 청주 야행/청주_2027_야행_무이_배치안_2026-12-13.png(카카오맵 항공사진 따라 그림, 어림값, 현장 실측 필요). 단위 1=1m, 위(-z)가 북쪽.
   좌표: 공원 가운데 (0,0), 남사로가 남쪽(+z 66). 철당간은 공원 동쪽 큰길(거리 추정). */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {getModel,placeHanok,hanokWall} from './hanokkit.js';
import {plantBroad} from './treekit.js';
import {buildApgaksu} from './apgaksu.js';
import {buildMarket} from './market.js';
import {stonePagoda,stoneLantern} from './stonekit.js';
import {curvedRoof} from './hallkit.js';
import {fortWall,archGate} from './seongkit.js';
import {buildNamseok} from './namseok.js';
export function buildYahaeng(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2027);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const tl=new THREE.TextureLoader();
 const ph=(f,rx,ry)=>{const t=tl.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.repeat.set(rx,ry);return t};
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const box=(w,h,d,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.castShadow=b.receiveShadow=true;return b};
 const S=(x0,x1,y0,y1,z0,z1)=>solids.push({x0,x1,y0,y1,z0,z1});
 const flat=(w,d,x,z,m,y=.02)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);p.rotation.x=-Math.PI/2;p.position.set(x,y,z);p.receiveShadow=true;G.add(p);return p};
 const place=(p,{x,y=0,z,h=null,ry=0})=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;G.add(g);if(mini)return g;getModel(p).then(src=>{if(!src)return;const o=src.clone();const b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3());const sc=h?h/s.y:1;o.scale.setScalar(sc);o.updateMatrixWorld(true);const b2=new THREE.Box3().setFromObject(o);o.position.set(-(b2.min.x+b2.max.x)/2,-b2.min.y,-(b2.min.z+b2.max.z)/2);g.add(o)});return g};

 /* ---------- 땅: 공원 잔디(옛 병영 터), 흙길, 남사로·큰길 ---------- */
 const PX0=-105,PX1=105,PZ0=-62,PZ1=62;
 flat(420,320,20,0,M(0x6e8048,{map:ph('grass.jpg',60,46)}),0);flat(420,60,20,-190,M(0x6e8048,{map:ph('grass.jpg',60,9)}),0);
 const DIRT=M(0xb8a888,{map:ph('yard.jpg',10,10)}),ROAD=M(0xa89878,{map:ph('yard2.jpg',30,3)}),BR=M(0xc4b4a2,{map:ph('gidan.jpg',11,12)})/* 12/26 붉은 벽돌 사진 → 회갈색 보도블록 결(항공사진 광장 색) */;
 flat(300,10,20,67,ROAD,.03);/* 남사로(옛 큰길) */
 flat(12,316,146,-14,M(0xa89878,{map:ph('yard2.jpg',2,52)}),.031);/* 철당간 큰길(지금 성안길 쪽, 남북) */
 flat(40,43,-37,-23.5,BR,.04);/* 벽돌 광장 */
 flat(7,62,-53.5,31,DIRT,.035);/* 서쪽 남북 길 */
 flat(62,7,14,-14.5,DIRT,.035);/* 동서 길 */
 flat(45,68,67.5,24,DIRT,.036);/* 압각수 앞마당 */
 flat(26,24,63,-34,DIRT,.035);/* 망선루 동쪽 마당 */
 {const LW=M(0x7e9450,{map:ph('grass2.jpg',8,7)});flat(33,28,21.5,-48,LW,.045)}/* 망선루 잔디마당 */
 /* 잔디마당 디딤돌(현장 사진: 잔디 위 판석 디딤돌) */{const st=M(0x8e8a80,{map:ph('gidan.jpg',.3,.3),roughness:.95});for(let i=0;i<26;i++){const t=i/25;const x=21.5+(r()-.5)*3+Math.sin(t*5)*2,z=-36-t*8;const g=new THREE.Mesh(new THREE.CylinderGeometry(.35+r()*.2,.4+r()*.2,.06,7),st);g.position.set(x,.06,z);g.rotation.y=r()*3;g.receiveShadow=true;G.add(g)}}

 /* ---------- 망선루: 정면 5칸 측면 3칸 2층 팔작지붕(1461 이백상 중수·한명회 이름, 1923 시민이 제일교회로 옮김, 2000 이곳 복원) ----------
    현장 사진(2026-12-23): 단청 없는 짙은 나무색, 아래층 나무 기둥, 위층 계자난간, 옆 나무 계단, 낮은 돌 기단 */
 const MX=21.5,MZ=-55;
 const MSL=buildHall({x:MX,z:MZ,W:14.4,D:7.2,nx:5,nz:3,FY:.45,PH:2.7,loft:{h:2.7,stone:false},roof:'hip',name:'望仙樓',pillar:0x4a3424,bare:true,bae:false,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',inner:true,mini,solids,light:false}).group;G.add(MSL);
 /* 12/26 망선루 현판: 현장 사진처럼 검은 밤색 나무판에 흰 글씨, 테두리 얇게, 크기 줄임 */{const PT=tex(384,120,(q,w,h)=>{q.fillStyle='#241810';q.fillRect(0,0,w,h);q.strokeStyle='#5a4030';q.lineWidth=8;q.strokeRect(4,4,w-8,h-8);q.fillStyle='#efe8da';q.font='bold 78px "Batang","Malgun Gothic",serif';q.textAlign='center';q.textBaseline='middle';q.fillText('望仙樓',w/2,h/2+4)});const pm=new THREE.MeshStandardMaterial({map:PT,roughness:.8,emissive:0xffffff,emissiveMap:PT,emissiveIntensity:.12});const pq=new THREE.Mesh(new THREE.BoxGeometry(2.2,.68,.06),[M(0x241810),M(0x241810),M(0x241810),M(0x241810),pm,M(0x241810)]);pq.position.set(MX,6.4,MZ+4.22);pq.userData.myPlq=1;pq.userData.noBatch=true;G.add(pq)}
 /* 현장 사진 대조: 망선루 나무는 오래 기름 먹인 짙은 고동색(거의 흑갈색) → 나무 재질만 복제해 어둡게(공용 재질은 그대로) */
 const OUTM=new WeakSet();const DARK=()=>{const hs={},done=DARK.done||(DARK.done=new Map());MSL.traverse(o=>{if(!o.isMesh)return;o.userData.noBatch=true;if(o.geometry&&o.geometry.type==='PlaneGeometry'&&o.material&&o.material.map&&!o.userData.myPlq){const pr=o.geometry.parameters;if(pr&&pr.width>2.4&&pr.height<1.2){o.visible=false;return}}/* 12/26 기본 현판(회색 판에 금 글씨) 숨김 → 아래 현장 사진 현판 */const f=m=>{if(!m||!m.color||OUTM.has(m))return m;if(done.has(m))return done.get(m);m.color.getHSL(hs);let n=m;if(hs.h>.02&&hs.h<.13&&hs.s>.18){n=m.clone();n.color.multiplyScalar(.5);n.color.offsetHSL(0,-.12,0)}else if(m.map&&m.emissive&&m.emissiveIntensity>0){/* 서까래·개판(그림 재질+자체광) */n=m.clone();n.color.multiplyScalar(.36);n.emissiveIntensity*=.2}else if(m.isMeshBasicMaterial&&hs.l>.5){n=m.clone();n.color.multiplyScalar(.4)}else if(hs.l>.42&&hs.s<.25){/* 흰 용마루·밝은 기단 → 현장처럼 짙은 회색 */n=m.clone();n.color.multiplyScalar(m.map?.6:.42)}done.set(m,n);OUTM.add(n);return n};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material);/* 지붕 위 밝은 용마루·마루(현장: 짙은 회색) */const m=o.material;if(!Array.isArray(m)&&m.color&&!m.map&&!m.userData.rdg){m.color.getHSL(hs);if(hs.s<.2&&hs.l>.24){const wp=new THREE.Vector3();o.getWorldPosition(wp);if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const yb=o.geometry.boundingBox.min.y+wp.y;if(yb>6.4){const n=m.clone();n.color.set(0x3c3d40);n.userData.rdg=1;OUTM.add(n);o.material=n}}}})};DARK();
 /* 옆 나무 계단(동쪽, 앞에서 뒤로 오름) */if(!mini){const wm=M(0x4e3826,{roughness:.85});const n=14,H=3.15;for(let i=0;i<n;i++){const s=box(1.3,.06,.34,wm);s.position.set(MX+7.2+1.1,.45+H*(i+1)/n,MZ+4.4-i*.3);G.add(s)}for(const dx of[-.68,.68]){const L=Math.hypot(n*.3,H);const sb=box(.1,.3,L,wm);sb.position.set(MX+8.3+dx,.45+H/2,MZ+4.4-n*.15);sb.rotation.x=Math.atan2(H,n*.3);G.add(sb)}}
 spots.push({x:MX,y:0,z:MZ+6.2,r:2.8,t:'망선루',g:'자료',gs:'정면 5칸·측면 3칸 2층 팔작지붕(국가유산 기록). 치수는 현장 사진 어림',h:'옛 이름은 취경루, 청주 객사 동쪽에 있던 누각이에요. 1923년 헐릴 뻔했을 때 청주 시민들이 제일교회로 옮겨 지켰고, 2000년에 이 자리로 옮겨 다시 세웠어요. 2027 야행 「위대한 사수」의 주인공이에요.'});

 /* ---------- 충청도병마절도사영 영문: 병영 정문, 2층 누문(1988년까지 청녕각으로 잘못 알려짐) ---------- */
 const YX=61,YZ=46;
 G.add(buildHall({x:YX,z:YZ,W:9.6,D:5.4,nx:3,nz:2,FY:.3,PH:2.5,loft:{h:3.2,stone:false},roof:'hip',name:'正鵠樓',pillar:0x8e3a2a,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',mini,solids,light:false}).group);
 /* 기록(국가유산 해설): 정면 3칸·측면 2칸 이익공 팔작, 네모진 높은 주춧돌 위 2층 누문, 아래층 가운데 칸에 문, 위층 우물마루·계자난간 */
 {let PLG=null;const SM=M(0xc8c0b0,{map:ph("gidan.jpg",.5,.7),roughness:.95});for(let i=0;i<=3;i++)for(let j=0;j<=2;j++){if(j===1&&i>0&&i<3)continue;const x=YX-4.8+i*3.2,z=YZ-2.7+j*2.7;/* 12/26 네모 상자 → 위로 살짝 좁아지는 다듬은 장대석 주춧돌+아래 받침돌, 모서리 깎음 */const pg=PLG||(PLG=(()=>{const g=new THREE.CylinderGeometry(.27*1.414,.33*1.414,.95,4,1);g.rotateY(Math.PI/4);return g})());const p=new THREE.Mesh(pg,SM);p.position.set(x,.3+.475,z);p.castShadow=true;p.receiveShadow=true;G.add(p);const bs=box(.86,.12,.86,SM);bs.position.set(x,.3+.06,z);G.add(bs);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.3*1.414,.27*1.414,.05,4,1).rotateY(Math.PI/4),SM);ch.position.set(x,.3+.97,z);G.add(ch)}
  /* 가운데 칸 판문 두 짝(붉은 널문, 띠장·문고리), 반쯤 열림 */const PM=M(0x7a2e22,{roughness:.8}),IR=M(0x2a2420,{metalness:.5,roughness:.5});const dw=1.45,dh=2.6;
  for(const sx of[-1,1]){const lf=new THREE.Group();lf.position.set(YX+sx*1.6,.3,YZ+2.7);lf.rotation.y=sx*-.55;const pl=box(dw,dh,.09,PM);pl.position.set(-sx*dw/2,dh/2+.05,0);lf.add(pl);for(const y of[.5,1.35,2.2]){const t=box(dw*.96,.1,.05,M(0x5e2218));t.position.set(-sx*dw/2,y,.07);lf.add(t)}const rg=new THREE.Mesh(new THREE.TorusGeometry(.08,.015,6,12),IR);rg.position.set(-sx*(dw-.18),1.3,.1);lf.add(rg);G.add(lf)}
  const lin=box(3.3,.22,.25,M(0x8e3a2a));lin.position.set(YX,3.0,YZ+2.7);G.add(lin);const th=box(3.1,.14,.3,M(0x8a8478));th.position.set(YX,.37,YZ+2.7);G.add(th)}
 spots.push({x:YX,y:0,z:YZ+4.6,r:2.6,t:'병마절도사 영문',g:'자료',gs:'정면 3칸·측면 2칸 2층 누문, 아래층 가운데 문, 위층 계자난간은 기록. 현판 正鵠樓는 기사 이름, 치수는 어림(추정)',h:'충청도 병마절도사가 있던 병영의 정문이에요. 지금 중앙공원 자리 전체가 옛 병영이었어요. 오래도록 청녕각으로 잘못 알려졌다가 1988년에 제 이름을 찾았어요.'});

 /* ---------- 압각수: 기존 부품(높이 23.5m) ---------- */
 buildApgaksu(G,solids,spots,{AX:67,AZ:10,TOUCH,mini});

 /* ---------- 청주읍성 서벽(2013 시민이 찾은 성돌로 복원 35m, 공원 서쪽) ---------- */
 {const FT=ph('fortwall.jpg',7,1);const fw=box(1.2,3.6,35,M(0xb0a898,{map:FT}));fw.position.set(PX0+3,1.8,4);/* 12/26 읍성 서벽이 같은 선을 지나 옛 판 성벽은 뺌 */
  const cap=box(1.5,.25,35.2,M(0x9a9284));cap.position.set(PX0+3,3.72,4);G.add(cap);
  spots.push({x:PX0+6,y:0,z:4,r:2.6,t:'읍성 성돌',g:'자료',gs:'2013년 시민 성돌 찾기, 중앙공원 서쪽 35m 복원(당시 기사)',h:'1911년 읍성이 헐리며 성돌은 하수구와 집 담장으로 흩어졌어요. 2013년 청주 시민들이 집집마다 성돌을 찾아 와 이 성벽을 다시 쌓았어요. 성 안 곳곳에 빛나는 성돌 여덟 개를 찾아 이 성벽 빈자리를 채워 봐요.'})}

 /* ---------- 용두사지 철당간(실측 스캔, kyoroki CC BY): 공원 동쪽 큰길 ---------- */
 const SEONG={st:[],slots:[],fill:[],got:0,done:false,warm:null,ht:0};const CDG={t:[],k:0,run:false,done:false,acc:0};/* 12/26 부스용 바로 가기: 화면 아래 가운데 작은 단추(멀리 떨어진 곳을 한 번에) */if(!(opts&&opts.mini)&&typeof document!=='undefined'){setTimeout(()=>{if(document.getElementById('yhGo'))return;const bar=document.createElement('div');bar.id='yhGo';bar.style.cssText='position:fixed;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:6px;z-index:30;pointer-events:auto;font-family:"Malgun Gothic",sans-serif';
  /* cy=카메라 방향(0 북쪽을 봄, PI/2 서쪽, PI 남쪽) */for(const[t,x,z,cy]of[['망선루',21.5,-26,0],['성돌',-94,8,Math.PI/2],['성안길',146,30,0],['철당간',147,-30,-.32],['망선루 옛 자리',126,-98,0],['남문',146,128,Math.PI]]){const b=document.createElement('button');b.textContent=t;b.style.cssText='padding:7px 11px;border-radius:8px;border:1px solid #c8a050;background:rgba(30,22,14,.78);color:#f6e8c8;font-size:13px;cursor:pointer';b.onclick=e=>{e.stopPropagation();try{window.__H3.tp(x,z);window.__H3.face(cy-Math.PI);window.__H3.cam(cy,.14,6.5)}catch(_){}};b.onpointerdown=e=>e.stopPropagation();bar.appendChild(b)}document.body.appendChild(bar)},1500)}window.__SEONG=SEONG;const DX=152,DZ=-45;/* 12/26 실제 좌표(오픈스트리트맵) 0.75배: 공원 가운데에서 동 201m·북 60m → (151,-45) */
 {const base=box(4.6,.5,4.6,M(0x9a9284,{map:ph('gidan.jpg',1,1)}));base.position.set(DX,.25,DZ);G.add(base);S(DX-2.3,DX+2.3,-9,.5,DZ-2.3,DZ+2.3);
  place('cheongju/cheoldanggan',{x:DX,y:.5,z:DZ,h:13.3});solids.push({cx:DX,cz:DZ,r:1.4,y0:0,y1:16});
  flat(14,14,DX,DZ,M(0xa8a090,{map:ph('gidan.jpg',3.5,3.5)}),.04);
  spots.push({x:DX-4.6,y:0,z:DZ+3.4,r:2.6,t:'철당간',g:'실측',gs:'철당간 모양은 실측 스캔. 공원에서 떨어진 거리는 추정',h:'고려 광종 13년(962)에 세운 쇠 당간이에요(국보). 처음엔 쇠통 서른 단이었고 지금은 스무 단이 남았어요. 가까이 가면 사라진 열 단이 다시 차올라요.'})}

 /* ---------- 철당간 큰길(지금 성안길 자리, 옛 성안 남북 큰길): 길 양쪽 가게 줄(시전 행랑·차일·좌판) ----------
    옛 상권은 성 밖이 컸지만 성안 큰길에도 가게가 섰음. 가게 모양은 조선 시장 거리 부품(본떠 지은 연출, 추정) */
 buildMarket(G,solids,[],[{x:138.5,z0:-70,z1:-32,face:1,k:3},{x:138.5,z0:-26,z1:22,face:1,k:3},{x:138.5,z0:28,z1:72,face:1,k:3},{x:153.5,z0:-100,z1:-66,face:-1,k:3},{x:153.5,z0:-26,z1:22,face:-1,k:3},{x:153.5,z0:28,z1:72,face:-1,k:3}],{seed:962,mini});
 spots.push({x:146,y:0,z:0,r:3,t:'성안 큰길',g:'추정',gs:'남문과 북문을 잇던 큰길(지금 성안길)은 기록(디지털청주문화대전). 조선 때 길가는 관아·객사·민가였고 장은 남문 밖에서 섰음. 양쪽 장터 가게 줄·간판은 야행 거리로 상상해 지은 것(추정)',h:'읍성 남문과 북문을 잇던 큰길이에요. 조선 때는 관아와 집들이 늘어선 길이었고, 장은 남문 밖에서 섰어요. 성을 헌 1910년대에 본정통이 되며 가게 거리가 되었고, 1994년부터 성안길이라 불러요. 여기 장터 거리는 야행 밤거리를 상상해 꾸민 거예요.'});
 /* ================= 지금의 야행(2027.6.4~6) — 옛 공간 안에서 현대식으로 진행되는 모습 =================
    원칙: 옛 건물은 손대지 않고, 빛·화면·가가(차일 가게)·소품으로만 얹음. 배치는 12/22~23 재단 협의(망선루 2층 디제잉·1층 기둥 사이 LED 다섯 칸·앞 잔디 무대) */
 const YH={led:[],lan:[]};const _gv=new THREE.Vector3();const ANIM=[];
 if(!mini){
  const glow=(c,i=1.6)=>new THREE.MeshStandardMaterial({color:0x111111,emissive:c,emissiveIntensity:i,roughness:.6});
  /* 1) 망선루 1층 기둥 사이 LED 다섯 칸(정면): 기둥을 가리지 않게 칸 안쪽에 얇게. 화면은 움직이는 그림(밤 하늘·옛 청주·무이) */
  /* 12/26 LED 화면 내용: 다섯 칸이 한 화면(1280x224)을 나눠 보여 줌. 무이들이 되찾는 세 장면 24초 되풀이: 망선루 세우기 → 성돌 쌓기 → 철당간 서른 단 */
  const LC=document.createElement('canvas');LC.width=1280;LC.height=224;const LQ=LC.getContext('2d');
  const muui=(q,x,y,s,ph,load)=>{const b=Math.abs(Math.sin(ph))*4*s;q.fillStyle='#fbf8f0';q.beginPath();q.ellipse(x,y-18*s-b,15*s,18*s,0,0,7);q.fill();q.beginPath();q.arc(x-8*s,y-34*s-b,5*s,0,7);q.arc(x+8*s,y-34*s-b,5*s,0,7);q.fill();q.fillStyle='#222';q.beginPath();q.arc(x-5*s,y-22*s-b,1.8*s,0,7);q.arc(x+5*s,y-22*s-b,1.8*s,0,7);q.fill();q.fillStyle='#f0a0a0';q.beginPath();q.arc(x-9*s,y-17*s-b,2.4*s,0,7);q.arc(x+9*s,y-17*s-b,2.4*s,0,7);q.fill();
   if(load==='beam'){q.fillStyle='#8a5a34';q.fillRect(x-26*s,y-44*s-b,52*s,6*s)}else if(load==='stone'){q.fillStyle='#b8b0a0';q.fillRect(x-9*s,y-50*s-b,18*s,12*s)}};
  const drawLED=T=>{const q=LQ,w=1280,h=224;const sc=Math.floor(T/8)%3,u=(T%8)/8;const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,['#0b1640','#140c34','#0a1c34'][sc]);g.addColorStop(1,'#04060e');q.fillStyle=g;q.fillRect(0,0,w,h);
   for(let k=0;k<120;k++){q.fillStyle=`rgba(255,240,200,${.25+.6*((k*37%11)/11)*(.6+.4*Math.sin(T*2+k))})`;q.fillRect((k*97)%w,(k*53)%(h*.55),2,2)}
   q.fillStyle='rgba(255,220,140,.95)';q.beginPath();q.arc(1120,46,22,0,7);q.fill();const gy=h-26;q.fillStyle='#0c1018';q.fillRect(0,gy,w,26);
   q.fillStyle='rgba(255,230,180,.95)';q.font='bold 26px "Malgun Gothic",sans-serif';q.fillText(['망선루를 다시 세워요','흩어진 성돌을 모아요','철당간 서른 단을 깨워요'][sc],40,44);
   if(sc===0){const bx=420,cols=Math.min(6,Math.floor(u*9));q.strokeStyle='#c89060';q.lineWidth=8;for(let i=0;i<cols;i++){q.beginPath();q.moveTo(bx+i*80,gy);q.lineTo(bx+i*80,gy-110);q.stroke()}if(cols>=4){q.fillStyle='#c89060';q.fillRect(bx-10,gy-70,420,10)}if(u>.7){q.fillStyle=`rgba(60,64,72,${Math.min(1,(u-.7)*4)})`;q.beginPath();q.moveTo(bx-80,gy-110);q.quadraticCurveTo(bx+200,gy-150,bx+480,gy-110);q.lineTo(bx+500,gy-98);q.lineTo(bx-100,gy-98);q.fill();q.fillStyle=`rgba(255,210,120,${(u-.7)*2})`;for(let i=0;i<5;i++)q.fillRect(bx+12+i*80,gy-64,56,40)}
    for(let i=0;i<4;i++){const x=((T*90+i*300)%1400)-60;muui(q,x,gy,1.3,T*7+i,'beam')}}
   else if(sc===1){const n=Math.floor(u*48);for(let i=0;i<n;i++){const r0=Math.floor(i/12),c0=i%12;const x=360+c0*46+(r0%2)*23,y=gy-22-r0*22;q.fillStyle=['#a8a294','#9a9488','#b4ae9e'][i%3];q.fillRect(x,y,44,20);q.strokeStyle='#5a5448';q.lineWidth=1.5;q.strokeRect(x,y,44,20)}
    if(n<48){const r0=Math.floor(n/12),c0=n%12,tx=360+c0*46+(r0%2)*23,ty=gy-22-r0*22,k=(u*48)%1;q.fillStyle='#d8d2c0';q.fillRect(tx+(1-k)*-300,ty-(1-k)*(1-k)*140,44,20)}
    for(let i=0;i<4;i++){const x=((T*80+i*330)%1400)-60;muui(q,x,gy,1.3,T*7+i,'stone')}}
   else{const cx=640,n=20+Math.floor(u*11);for(let i=0;i<30;i++){const y=gy-i*6.2;if(i<n){q.fillStyle=i<20?'#4a3a2e':`rgba(255,${190+i*2},110,1)`;q.fillRect(cx-12,y-6,24,5.4)}}q.fillStyle='#8e8a80';q.fillRect(cx-40,gy-60,10,60);q.fillRect(cx+30,gy-60,10,60);if(n>20){q.fillStyle=`rgba(255,200,120,${.15+.1*Math.sin(T*4)})`;q.beginPath();q.arc(cx,gy-150,90,0,7);q.fill()}
    q.fillStyle='rgba(255,230,180,.95)';q.font='bold 30px "Malgun Gothic",sans-serif';q.fillText(n+'단',cx+60,gy-120);for(let i=0;i<3;i++){const x=cx-260+i*60+Math.sin(T*2+i)*6;muui(q,x,gy,1.3,T*6+i,null);muui(q,cx+180+i*60,gy,1.3,T*6+i+2,null)}}
   q.strokeStyle='rgba(255,200,120,.5)';q.lineWidth=2;for(let i=1;i<5;i++){q.beginPath();q.moveTo(i*256,0);q.lineTo(i*256,h);q.stroke()}};
  drawLED(0);const LEDT=[0,1,2,3,4].map(i=>{const t=new THREE.CanvasTexture(LC);t.colorSpace=THREE.SRGBColorSpace;t.repeat.set(.2,1);t.offset.set(i*.2,0);return t});
  ANIM.push({acc:0,draw:(q,w,h,T)=>drawLED(T),q:null,w:0,h:0,t:{set needsUpdate(v){for(const t of LEDT)t.needsUpdate=true}}});
  for(let i=0;i<5;i++){const bw=14.4/5;const x=MX-7.2+bw*(i+.5);const L=new THREE.Mesh(new THREE.PlaneGeometry(bw-.5,2.2),new THREE.MeshStandardMaterial({map:LEDT[i],emissive:0xffffff,emissiveMap:LEDT[i],emissiveIntensity:1.3,roughness:.4}));L.position.set(x,.45+.25+1.1,MZ+3.45);G.add(L);const fr=box(bw-.42,.08,.12,M(0x1a1a1a));fr.position.set(x,.45+.25+2.24,MZ+3.42);G.add(fr);const ft=box(.08,2.3,.12,M(0x1a1a1a));ft.position.set(x-(bw-.5)/2,.45+.25+1.1,MZ+3.42);G.add(ft);YH.led.push(LEDT[i])}
  /* 2) 망선루 2층 디제잉 자리: 가운데 칸 앞쪽에 낮은 탁자, 판 두 개·믹서 불빛, 뒤 작은 스피커 */
  {const FL=.45+2.7;const t=box(2.4,.95,.8,M(0x1c1c1e,{roughness:.5}));t.position.set(MX,FL+.48,MZ+1.6);G.add(t);
   for(const dx of[-.7,.7]){const d=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.03,24),glow(0x3a8cff,1.2));d.position.set(MX+dx,FL+.97,MZ+1.6);G.add(d)}
   const mx=box(.5,.04,.4,glow(0xff4a8a,1.4));mx.position.set(MX,FL+.97,MZ+1.6);G.add(mx);
   for(const dx of[-2.2,2.2]){const sp=box(.5,1.1,.5,M(0x151515));sp.position.set(MX+dx,FL+.55,MZ+1.2);G.add(sp);const cn=new THREE.Mesh(new THREE.CircleGeometry(.16,16),M(0x2a2a2a));cn.position.set(MX+dx,FL+.7,MZ+1.46);G.add(cn)}}
  /* 3) 앞 잔디 공연 무대(크게): 나무 무대+차일 지붕(옛 잔치 차일 모양)·조명 기둥 */
  {const SX=MX,SZ=-39.5,SW=12,SD=6;const dk=box(SW,.8,SD,M(0x3a3634,{roughness:.7}));dk.position.set(SX,.4,SZ);G.add(dk);S(SX-SW/2,SX+SW/2,-9,.8,SZ-SD/2,SZ+SD/2);
   const skirt=box(SW+.05,.62,.05,M(0x1d2a4a));skirt.position.set(SX,.38,SZ+SD/2+.03);G.add(skirt);
   for(let i=0;i<4;i++){const st=box(2,.2,.4,M(0x5a3e28));st.position.set(SX,.1+i*.2,SZ+SD/2+.3+(3-i)*.35);if(i<4){st.scale.y=1;}G.add(st)}
   const pm=M(0x2a2a2c,{metalness:.6,roughness:.4});for(const[px,pz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const pl=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,5,8),pm);pl.position.set(SX+px*(SW/2-.2),.8+2.5,SZ+pz*(SD/2-.2));G.add(pl);solids.push({cx:SX+px*(SW/2-.2),cz:SZ+pz*(SD/2-.2),r:.15,y0:0,y1:6})}
   const CT=tex(256,128,(q,w,h)=>{q.fillStyle='#f3ead6';q.fillRect(0,0,w,h);q.fillStyle='#c84a3a';for(let x=0;x<w;x+=32)q.fillRect(x,0,16,10);q.fillStyle='#2e5a8a';for(let x=16;x<w;x+=32)q.fillRect(x,0,16,10)});
   const cg=new THREE.PlaneGeometry(SW+.6,SD+.6,12,6);{const P=cg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i)/(SW/2),y=P.getY(i)/(SD/2);P.setZ(i,-.35*(1-x*x)*(1-y*y))}cg.computeVertexNormals()}
   const ca=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({map:CT,side:THREE.DoubleSide,roughness:.9}));/* 차일 지붕은 망선루를 가려서 뺌(무대 뒤 배경이 망선루) → 위 트러스 가로대만 */const tr=M(0x2a2a2c,{metalness:.6,roughness:.4});for(const pz of[-1,1]){const b=box(SW-.2,.25,.25,tr);b.position.set(SX,5.75,SZ+pz*(SD/2-.2));G.add(b)}for(const px of[-1,1]){const b=box(.25,.25,SD-.2,tr);b.position.set(SX+px*(SW/2-.2),5.75,SZ);G.add(b)}
   for(let i=0;i<6;i++){const sl=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,.3,10),glow(0xfff2d0,2));sl.rotation.x=Math.PI/2.6;sl.position.set(SX-SW/2+1+i*(SW-2)/5,5.5,SZ+SD/2-.2);G.add(sl)}
   spots.push({x:SX,y:0,z:SZ+SD/2+2.4,r:2.6,t:'야행 무대',g:'추정',gs:'망선루 앞 잔디 무대 자리는 2026-12-23 재단 협의. 무대 모양은 상상(추정)',h:'2027 청주 야행 공연 무대예요. 6월 4일부터 6일까지 저녁 6시부터 밤 11시까지 열려요.'})}
  /* 4) 벽돌 광장 야행 부스: 옛 장터 가가(나무 틀+차일) 모양, 안은 지금의 야행(굿즈·야식·체험) */
  {const NAMES=['무이 굿즈','청주 야식','성돌 쌓기','유물 복원','도장 찍기','소원 등불','반찬등속','전통 매듭','무이 사진','야행 안내','달빛 차','금속활자'];
   const wood=M(0x6e4e32,{roughness:.85}),cloth=[0xf1e6cc,0xe8d8b8,0xf4ecd8].map(c=>new THREE.MeshStandardMaterial({color:c,side:THREE.DoubleSide,roughness:.95}));
   /* 부스별 물건 */const GM={w:M(0xfbf8f0,{roughness:.6}),k:M(0x222222),cer:M(0x5a4a3a,{roughness:.5}),cel:M(0x9ab8a8,{roughness:.35}),st:M(0x9a948a,{roughness:.95}),pap:M(0xf2ead8),red:M(0xc83a2a),gold:M(0xc8a050,{metalness:.6,roughness:.4}),brn:M(0x8a4a24),grn:M(0x5a8a3a),ylw:M(0xe8b840),met:M(0x6a6a70,{metalness:.7,roughness:.4})};
   const lth=(pts,m,seg=12)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg),m);const Y0=.95,Z0=1.0;
   const GOODS=nm=>{const g=new THREE.Group();const SC=1.45;g.position.set(0,Y0,Z0);g.scale.setScalar(SC);const at=(o,x,y=0,z=0)=>{o.position.set(x/SC,y,z/SC);g.add(o);return o};
    const xs=[-1.15,-.6,0,.6,1.15];
    if(nm==='무이 굿즈'||nm==='무이 사진'){for(const x of xs){const b=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),GM.w);b.scale.set(1,1.15,1);at(b,x,.1);for(const e of[-1,1]){const ea=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),GM.w);at(ea,x+e*.05,.21)}const ey=new THREE.Mesh(new THREE.SphereGeometry(.012,6,4),GM.k);at(ey,x-.03,.13,.08);at(ey.clone(),x+.03,.13,.08)}
     if(nm==='무이 사진'){const fr=box(.5,.4,.03,GM.brn);at(fr,0,.45,-.2);const ph=new THREE.Mesh(new THREE.PlaneGeometry(.42,.32),M(0xd8c8a0,{emissive:0x3a2a10,emissiveIntensity:.3}));at(ph,0,.45,-.18)}}
    else if(nm==='청주 야식'||nm==='반찬등속'){for(const x of xs){const bw=lth([[0,0],[.06,0],[.13,.07],[.14,.08],[0,.02]],GM.cer);at(bw,x,0);const fd=new THREE.Mesh(new THREE.CircleGeometry(.12,12),[GM.brn,GM.grn,GM.red,GM.ylw][(Math.abs(x*10)|0)%4]);fd.rotation.x=-Math.PI/2;at(fd,x,.065)}
     if(nm==='청주 야식')for(let k=0;k<6;k++){const sk=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.34,4),GM.brn);sk.rotation.z=Math.PI/2;at(sk,-.3+k*.03,.02+k*.015,-.18);for(let j=0;j<3;j++){const m=box(.05,.05,.05,GM.brn);at(m,-.38+j*.08+k*.03,.02+k*.015,-.18)}}}
    else if(nm==='성돌 쌓기'){for(let rw=0;rw<3;rw++)for(let k=0;k<6-rw;k++){const b=box(.15,.08,.1,GM.st);at(b,-.45+k*.16+rw*.08,.04+rw*.085,0)}}
    else if(nm==='유물 복원'){for(const x of[-1,-.35,.35,1]){const j=lth([[0,0],[.08,0],[.13,.1],[.12,.2],[.06,.27],[.07,.31],[0,.31]],x>0?GM.cel:GM.cer);at(j,x,0)}const br=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.2,5),GM.brn);br.rotation.z=1.3;at(br,0,.02)}
    else if(nm==='도장 찍기'){for(const x of[-.9,-.3,.3,.9]){const pp=new THREE.Mesh(new THREE.PlaneGeometry(.3,.4),GM.pap);pp.rotation.x=-Math.PI/2;at(pp,x,.005);const sc=new THREE.Mesh(new THREE.CircleGeometry(.05,12),GM.red);sc.rotation.x=-Math.PI/2;at(sc,x+.06,.008,-.08);const stp=box(.07,.12,.07,GM.brn);at(stp,x-.08,.06,.1)}}
    else if(nm==='소원 등불'){for(const x of xs){const l=new THREE.Mesh(new THREE.CylinderGeometry(.08,.09,.18,8),glow([0xffc070,0xff9a70,0xfff0b0][(Math.abs(x*7)|0)%3],1.3));at(l,x,.09)}}
    else if(nm==='전통 매듭'){const rod=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,2.6,4),GM.brn);rod.rotation.z=Math.PI/2;at(rod,0,1.05,.1);for(let k=0;k<9;k++){const x=-1.15+k*.29,c=[GM.red,GM.ylw,M(0x3a6ab8),GM.grn,M(0xd85a9a)][k%5];const kn=new THREE.Mesh(new THREE.OctahedronGeometry(.05),c);at(kn,x,.95,.1);const ts=new THREE.Mesh(new THREE.ConeGeometry(.035,.3,6),c);ts.rotation.x=Math.PI;at(ts,x,.76,.1)}}
    else if(nm==='달빛 차'){const tp=lth([[0,0],[.09,0],[.12,.08],[.09,.15],[.03,.17],[0,.17]],GM.cel);at(tp,-.5,0);const sp=new THREE.Mesh(new THREE.CylinderGeometry(.012,.02,.12,6),GM.cel);sp.rotation.z=-.9;at(sp,-.38,.1);for(const x of[0,.3,.6,.9]){const c=lth([[0,0],[.03,0],[.045,.05],[0,.045]],GM.cel);at(c,x,0)}}
    else if(nm==='금속활자'){const tr=box(.9,.03,.5,GM.brn);at(tr,0,.015);for(let i=0;i<10;i++)for(let j=0;j<5;j++){const t=box(.06,.05,.06,GM.met);at(t,-.38+i*.085,.055,-.17+j*.085)}const bk=box(.4,.06,.3,GM.pap);at(bk,.8,.03)}
    else{for(let k=0;k<6;k++){const lf=new THREE.Mesh(new THREE.PlaneGeometry(.2,.28),GM.pap);lf.rotation.x=-Math.PI/2+.2;at(lf,-1+k*.4,.01+k*.004)}const mp=box(.9,.6,.03,M(0xe8dcc0));at(mp,0,.4,-.2)}
    g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g};
   /* 12/26 장터처럼 촘촘히: 마주 보는 두 줄씩 네 줄(가운데 통로 둘), 한 줄 일곱 칸 */let n=0;const RZ=[[-41.5,0],[-29.5,Math.PI],[-18.5,0],[-5.5,Math.PI]];for(let row=0;row<4;row++)for(let col=0;col<7;col++){const ry=RZ[row][1];const B=new THREE.Group();B.position.set(-53.6+col*5.25,0,RZ[row][0]);B.rotation.y=ry;G.add(B);
    for(const[px,pz]of[[-1.6,-1.2],[1.6,-1.2],[-1.6,1.2],[1.6,1.2]]){const pl=box(.12,2.5+(pz<0?.3:0),.12,wood);pl.position.set(px,(2.5+(pz<0?.3:0))/2,pz);B.add(pl)}
    const rf=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.8,6,4),cloth[n%3]);{const P=rf.geometry.attributes.position;for(let i=0;i<P.count;i++){P.setZ(i,-.12*Math.cos(P.getX(i)*1.7)-.05*Math.sin(P.getY(i)*2))}rf.geometry.computeVertexNormals()}rf.rotation.x=-Math.PI/2+.11;rf.position.set(0,2.68,0);rf.castShadow=true;B.add(rf);
    const ct=box(3,.9,.6,wood);ct.position.set(0,.45,1.0);B.add(ct);const top=box(3.1,.05,.7,M(0x8a6a48));top.position.set(0,.92,1.0);B.add(top);
    const nm=NAMES[n%NAMES.length];const ST=tex(256,72,(q,w,h)=>{q.fillStyle='#2b1d14';q.fillRect(0,0,w,h);q.strokeStyle='#d8b060';q.lineWidth=4;q.strokeRect(4,4,w-8,h-8);q.fillStyle='#f6e6c0';q.font='bold 34px "Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(nm,w/2,h/2+2)});
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.48),new THREE.MeshStandardMaterial({map:ST,emissive:0xffffff,emissiveMap:ST,emissiveIntensity:.35}));sg.position.set(0,2.25,1.27);B.add(sg);
    /* 12/26 판매대 위 물건: 색 상자 → 부스 이름에 맞는 실물 모양 */B.add(GOODS(nm))
    const lp=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),glow(0xffc070,1.8));lp.position.set(0,2.35,0);B.add(lp);
    const wx=B.position.x,wz=B.position.z;S(wx-1.7,wx+1.7,-9,1,wz-1.3,wz+1.3);n++}
   spots.push({x:-37,y:0,z:-23.5,r:3,t:'야행 부스',g:'추정',gs:'벽돌 광장에 부스가 선 것은 2025 사진과 지도로 본 추정. 부스 모양은 옛 장터 가가를 본떠 지음',h:'옛 장터 가가 모양 부스에서 무이 굿즈, 청주 야식, 성돌 쌓기와 유물 복원 체험을 해요.'})}
  /* 5) 청사초롱 줄: 길을 따라 기둥 사이에 줄을 걸고 초롱(위 파랑, 아래 빨강) */
  {const lanM=[glow(0x2a5ad8,1.6),glow(0xd83a2a,1.8)],pole=M(0x4a3a2a);const line=(x0,z0,x1,z1,step=7)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/step));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;const pl=box(.1,3.2,.1,pole);pl.position.set(x,1.6,z);G.add(pl);if(i<n){const xm=x+(x1-x0)/n/2,zm=z+(z1-z0)/n/2;const c=new THREE.Group();c.position.set(xm,2.55,zm);const tp=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,.22,10),lanM[0]);tp.position.y=.12;const bt=new THREE.Mesh(new THREE.CylinderGeometry(.19,.16,.26,10),lanM[1]);bt.position.y=-.12;c.add(tp,bt);G.add(c);YH.lan.push(c);const cb=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,Math.hypot(x1-x0,z1-z0)/n,3),pole);cb.position.set(xm,3.1,zm);cb.rotation.z=Math.PI/2;cb.rotation.y=-Math.atan2(z1-z0,x1-x0);G.add(cb)}}};
   line(-50.5,60,-50.5,0);line(-56.5,60,-56.5,0);line(-16,-11,44,-11);line(-16,-18,44,-18);line(48,58,48,-8);line(87,58,87,-8);line(141,-66,141,66,8);line(151,-66,151,24,8)}
 }
 /* ================= 12/26 성안 큰길 가게 밤 불빛: 가게 안 벽에 따뜻한 등잔빛, 처마 밑 종이등(밤에만 켜짐) ================= */
 const SHOPL=[];
 if(!mini){const GT=tex(256,128,(q,w,h)=>{q.clearRect(0,0,w,h);for(const cx of[64,192]){const g=q.createRadialGradient(cx,h*.55,4,cx,h*.55,70);g.addColorStop(0,'rgba(255,190,110,.95)');g.addColorStop(.45,'rgba(255,150,70,.45)');g.addColorStop(1,'rgba(255,120,40,0)');q.fillStyle=g;q.fillRect(0,0,w,h)}});const wm=new THREE.MeshBasicMaterial({map:GT,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});wm.emissiveIntensity=0;SHOPL.push(wm);
  const lm=new THREE.MeshStandardMaterial({color:0x6a5040,emissive:0xffc070,emissiveIntensity:0,roughness:.8});SHOPL.push(lm);
  for(const[xw,face,xl]of[[136.46,1,140.3],[155.64,-1,151.7]]){for(let z=-64;z<=64;z+=8){if(face<0&&z>=DZ-18&&z<=DZ+16)continue;const gw=new THREE.Mesh(new THREE.PlaneGeometry(7.4,2.4),wm);gw.position.set(xw,1.5,z);gw.rotation.y=face>0?Math.PI/2:-Math.PI/2;gw.userData.noBatch=true;G.add(gw);
    for(const dz of[-2,2]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.32,8),lm);l.position.set(xl,2.35,z+dz);l.userData.noBatch=true;G.add(l);const st=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.3,3),M(0x222222));st.position.set(xl,2.66,z+dz);G.add(st)}}}}
 /* ================= 12/26 중앙공원 길가: 나무 벤치·옛 모양 초롱 가로등(밤에 종이창 빛), 등 밑 빛 웅덩이 ================= */
 if(!mini){const wd=M(0x6a4a30,{roughness:.85}),ir=M(0x2a2622,{metalness:.5,roughness:.5}),pap=new THREE.MeshStandardMaterial({color:0xe8dcc0,emissive:0xffb060,emissiveIntensity:0,roughness:.9});SHOPL.push(pap);
  const pool=new THREE.MeshBasicMaterial({map:tex(128,128,(q,w,h)=>{const g=q.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(255,190,110,.55)');g.addColorStop(1,'rgba(255,150,60,0)');q.fillStyle=g;q.fillRect(0,0,w,h)}),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});SHOPL.push(pool);
  const seg=[[[-53.5,60],[-53.5,-2]],[[-17,-14.5],[44,-14.5]],[[44,-14.5],[67,-4]],[[-53.5,-2],[-17,-14.5]]];let k=0;
  for(const[[x0,z0],[x1,z1]]of seg){const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L,nx=-uz,nz=ux;for(let d=5;d<L-3;d+=11){const side=(k%2?1:-1),px=x0+ux*d+nx*side*2.6,pz=z0+uz*d+nz*side*2.6;const ang=Math.atan2(ux,uz);
    if(k%2===0){/* 초롱 가로등 */const po=box(.14,2.7,.14,wd);po.position.set(px,1.35,pz);G.add(po);const arm=box(.6,.08,.08,wd);arm.position.set(px+nx*-side*.25,2.62,pz+nz*-side*.25);arm.rotation.y=ang+Math.PI/2;G.add(arm);
     const lx=px+nx*-side*.5,lz=pz+nz*-side*.5;const lt=new THREE.Mesh(new THREE.BoxGeometry(.32,.42,.32),pap);lt.position.set(lx,2.28,lz);G.add(lt);const tp=new THREE.Mesh(new THREE.ConeGeometry(.3,.16,4),ir);tp.rotation.y=Math.PI/4;tp.position.set(lx,2.56,lz);G.add(tp);
     const pl=new THREE.Mesh(new THREE.PlaneGeometry(5,5),pool);pl.rotation.x=-Math.PI/2;pl.position.set(lx,.06,lz);pl.userData.noBatch=true;G.add(pl)}
    else{/* 나무 벤치 */const B=new THREE.Group();B.position.set(px,0,pz);B.rotation.y=ang+(side>0?Math.PI/2:-Math.PI/2);for(let i=0;i<3;i++){const sl=box(1.6,.04,.12,wd);sl.position.set(0,.44,-.14+i*.14);B.add(sl)}const bk=box(1.6,.3,.04,wd);bk.position.set(0,.68,-.24);B.add(bk);for(const sx of[-.7,.7]){const lg=box(.06,.44,.4,ir);lg.position.set(sx,.22,0);B.add(lg)}G.add(B);S(px-.8,px+.8,-9,.5,pz-.8,pz+.8)}
    k++}}}
 /* ================= 12/26 성안길 야행 거리: 길 위를 가로지르는 청사초롱 줄(등 터널), 가게마다 다른 세로 간판 ================= */
 if(!mini){const lanB=new THREE.MeshStandardMaterial({color:0x111111,emissive:0x2a5ad8,emissiveIntensity:1.5}),lanR=new THREE.MeshStandardMaterial({color:0x111111,emissive:0xd83a2a,emissiveIntensity:1.7}),cord=M(0x2a2218);
  const lg1=new THREE.CylinderGeometry(.16,.18,.2,10),lg2=new THREE.CylinderGeometry(.18,.15,.24,10);
  for(let z=-62;z<=62;z+=5){const cb=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,10.6,3),cord);cb.rotation.z=Math.PI/2;cb.position.set(146,3.55,z);G.add(cb);
   for(let k=0;k<4;k++){const x=142.2+k*2.55,sag=.28*Math.sin((k+.5)/4*Math.PI);const c=new THREE.Group();c.position.set(x,3.3-sag,z);const t1=new THREE.Mesh(lg1,lanB);t1.position.y=.11;const t2=new THREE.Mesh(lg2,lanR);t2.position.y=-.11;c.add(t1,t2);c.userData.noBatch=true;G.add(c);YH.lan.push(c)}}
  const SN=['포목전','유기전','약재','떡집','짚신','주막','지전','어물전','미곡','잡화','갓방','소반'];let si=0;
  for(const[x,face]of[[140.15,1],[151.85,-1]])for(let z=-60;z<=60;z+=8){if(face<0&&z>=DZ-18&&z<=DZ+16)continue;const nm=SN[si++%SN.length];
   const T=tex(64,256,(q,w,h)=>{q.fillStyle='#e8dcc0';q.fillRect(0,0,w,h);q.strokeStyle='#5a3a20';q.lineWidth=6;q.strokeRect(3,3,w-6,h-6);q.fillStyle='#2a1a10';q.font='bold 44px "Batang","Malgun Gothic",serif';q.textAlign='center';q.textBaseline='middle';const ch=[...nm];ch.forEach((c,i)=>q.fillText(c,w/2,h/2+(i-(ch.length-1)/2)*58))});
   const sg=new THREE.Mesh(new THREE.BoxGeometry(.05,1.2,.32),[M(0x5a3a20),M(0x5a3a20),M(0x5a3a20),M(0x5a3a20),new THREE.MeshStandardMaterial({map:T,roughness:.9,emissive:0xffffff,emissiveMap:T,emissiveIntensity:.08}),new THREE.MeshStandardMaterial({map:T,roughness:.9})]);sg.rotation.y=face>0?Math.PI/2:-Math.PI/2;sg.position.set(x,2.25,z+2.4);G.add(sg)}}
 /* ================= 12/26 중앙공원 바닥 결: 한 색 잔디 → 나무 밑 닳은 흙·짙은 풀·마른 풀 얼룩(큰 무늬), 흙길 가장자리 풀 무더기 ================= */
 if(!mini){let sd7=7771;const rr=()=>{sd7=(sd7*16807)%2147483647;return sd7/2147483647};const PT=tex(1024,640,(q,w,h)=>{q.clearRect(0,0,w,h);const blot=(n,cols,rmin,rmax,al)=>{for(let i=0;i<n;i++){const x=rr()*w,y=rr()*h,rad=rmin+rr()*(rmax-rmin);const g=q.createRadialGradient(x,y,0,x,y,rad);const c=cols[(rr()*cols.length)|0];g.addColorStop(0,`rgba(${c},${al})`);g.addColorStop(1,`rgba(${c},0)`);q.fillStyle=g;q.beginPath();q.ellipse(x,y,rad,rad*(.5+rr()*.6),rr()*3,0,7);q.fill()}};
   blot(90,['92,104,52','70,88,40'],30,90,.45);blot(70,['150,140,90','138,128,80'],20,70,.35);blot(60,['110,90,60','96,80,52'],14,40,.5)});
  const pm=new THREE.MeshStandardMaterial({map:PT,transparent:true,depthWrite:false,roughness:1});const pp=new THREE.Mesh(new THREE.PlaneGeometry(214,134),pm);pp.rotation.x=-Math.PI/2;pp.position.set(0,.012,0);pp.visible=false;/* 12/26 얼룩 판은 잔디 결을 덮어 밋밋해져 끔 */
  const BT=tex(64,64,(q,w,h)=>{q.clearRect(0,0,w,h);for(let i=0;i<22;i++){const x=6+rr()*52,hh=24+rr()*38;q.strokeStyle=['#5a7a32','#6a8a3a','#7a8a40','#4a6a2a'][i%4];q.lineWidth=2+rr()*2;q.beginPath();q.moveTo(x,64);q.quadraticCurveTo(x+(rr()-.5)*10,64-hh*.6,x+(rr()-.5)*16,64-hh);q.stroke()}});
  const bm=new THREE.MeshStandardMaterial({map:BT,transparent:true,alphaTest:.4,side:THREE.DoubleSide,roughness:1});const bg=new THREE.PlaneGeometry(.7,.45);bg.translate(0,.22,0);
  const segs=[[[-53.5,62],[-53.5,-2]],[[-53.5,-2],[-17,-14.5]],[[-17,-14.5],[44,-14.5]],[[44,-14.5],[67,-4]],[[5,-35],[38,-35]]];const pts=[];
  for(const[[x0,z0],[x1,z1]]of segs){const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;for(let d=0;d<L;d+=.9){if(rr()<.35)continue;const sd=rr()<.5?-1:1,o=2.35+rr()*.6;pts.push([x0+ux*d-uz*sd*o,z0+uz*d+ux*sd*o])}}
  const IM=new THREE.InstancedMesh(bg,bm,pts.length*2);const m4=new THREE.Matrix4(),q4=new THREE.Quaternion(),e=new THREE.Euler(),sc=new THREE.Vector3();let n=0;
  for(const[x,z]of pts){const a0=rr()*3,s0=.7+rr()*.7;for(const da of[0,Math.PI/2]){e.set(0,a0+da,0);q4.setFromEuler(e);sc.set(s0,s0*(.8+rr()*.5),s0);m4.compose(new THREE.Vector3(x,0,z),q4,sc);IM.setMatrixAt(n++,m4)}}IM.userData.noBatch=true;G.add(IM)}
 /* ================= 12/26 청주읍성: 남벽(z92)과 서벽(x-105, 2013 복원 성돌 자리와 같은 선), 성안길 끝에 청남문(홍예 석문+문루).
   근거: 청주읍성도·1913 지적원도의 남북으로 긴 네모꼴, 높이 4~5m, 남문은 성안 큰길 남쪽 끝. 동벽·북벽은 마당 밖이라 짓지 않음. 문 모양은 다른 읍성 남문 참고(추정) ================= */
 if(!mini){const WZ=142,NZ=-170,EX=212,GX=146,WH=4.6,GW=12;/* 12/26 실제 읍성 네모(남북으로 긴 꼴) 0.75배 */
  const WGZ=-50,EGZ=-14;/* 12/26 서문 청추문·동문 벽인문(자리 추정: 성안 동서 길과 만나는 곳) */fortWall(G,solids,[[PX0,NZ,0],[PX0,WGZ-GW/2+.3,0]],{H:WH,T:4,batter:.3,par:true,out:1});fortWall(G,solids,[[PX0,WGZ+GW/2-.3,0],[PX0,WZ,0]],{H:WH,T:4,batter:.3,par:true,out:1});fortWall(G,solids,[[EX,NZ,0],[EX,EGZ-GW/2+.3,0]],{H:WH,T:4,batter:.3,par:true,out:-1});fortWall(G,solids,[[EX,EGZ+GW/2-.3,0],[EX,WZ,0]],{H:WH,T:4,batter:.3,par:true,out:-1});for(const[gx,gz,nm,kn,hh]of[[PX0,WGZ,'淸秋門','청추문','청주읍성의 서문, 청추문이에요. 무심천 쪽으로 나가는 문이었어요.'],[EX,EGZ,'碧仁門','벽인문','청주읍성의 동문, 벽인문이에요. 우암산 쪽으로 나가는 문이었어요.']]){const ag3=archGate(G,solids,gx,gz,Math.PI/2,{W:GW,H:WH+.6,T:6,aw:3.8,ah:4.2,par:false,door:true});ag3.group.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});const m1=solids.length;const h3=buildHall({mini,solids,light:false,x:gx,z:gz,ry:Math.PI/2,W:10.2,D:5.4,nx:3,nz:2,FY:.3,PH:3,roof:'hip',name:nm,pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',roofScale:1});h3.group.position.y+=ag3.top;G.add(h3.group);for(let i=m1;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=ag3.top;o.y1+=ag3.top}}spots.push({x:gx+(gx<0?8:-8),y:0,z:gz,r:3,t:kn,g:'추정',gs:'네 문 이름(동 벽인문·서 청추문·남 청남문·북 현무문)은 기록. 문 자리와 모양은 추정',h:hh})}fortWall(G,solids,[[PX0,NZ,0],[GX-GW/2+.3,NZ,0]],{H:WH,T:4,batter:.3,par:true,out:1});fortWall(G,solids,[[GX+GW/2-.3,NZ,0],[EX,NZ,0]],{H:WH,T:4,batter:.3,par:true,out:1});{const ag2=archGate(G,solids,GX,NZ,0,{W:GW,H:WH+.6,T:6,aw:3.8,ah:4.2,par:false,door:true});ag2.group.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});const m0=solids.length;const h2=buildHall({mini,solids,light:false,x:GX,z:NZ,ry:Math.PI,W:10.2,D:5.4,nx:3,nz:2,FY:.3,PH:3,roof:'hip',name:'玄武門',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',roofScale:1});h2.group.position.y+=ag2.top;G.add(h2.group);for(let i=m0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=ag2.top;o.y1+=ag2.top}}spots.push({x:GX,y:0,z:NZ+7,r:3.2,t:'현무문',g:'추정',gs:'읍성 북문 자리(성안 큰길 북쪽 끝)는 기록, 모양은 남문과 같이 추정',h:'청주읍성의 북문, 현무문이에요. 성안 큰길이 남문 청남문에서 이 문까지 곧게 이어졌어요.'})}
  fortWall(G,solids,[[PX0,WZ,0],[GX-GW/2+.3,WZ,0]],{H:WH,T:4,batter:.3,par:true,out:-1});
  fortWall(G,solids,[[GX+GW/2-.3,WZ,0],[214,WZ,0]],{H:WH,T:4,batter:.3,par:true,out:-1});
  const ag=archGate(G,solids,GX,WZ,0,{W:GW,H:WH+.6,T:6,aw:3.8,ah:4.2,par:false,door:true});ag.group.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});
  const n0=solids.length;const h=buildHall({mini,solids,light:false,x:GX,z:WZ,ry:0,W:10.2,D:5.4,nx:3,nz:2,FY:.3,PH:3,roof:'hip',name:'淸南門',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',roofScale:1});h.group.position.y+=ag.top;G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=ag.top;o.y1+=ag.top}}
  /* 문 밖 길은 남석교 둑으로 바로 이어짐 */
  spots.push({x:GX,y:0,z:WZ-7,r:3.2,t:'청남문',g:'추정',gs:'읍성 남문 자리(성안 큰길 남쪽 끝)와 성 높이 4~5m는 기록(청주읍성도·1913 지적원도). 문루·홍예 모양은 다른 읍성 남문을 참고해 지음',h:'청주읍성의 남문, 청남문이에요. 문을 나서면 장이 서던 남문 밖 장터와 남석교로 이어졌어요. 1911년 무렵 성벽과 함께 헐렸어요.'});
  spots.push({x:PX0+8,y:0,z:50,r:3,t:'읍성 서벽',g:'추정',gs:'성벽 선은 1913 지적원도의 긴 네모꼴과 2013 복원 구간 자리를 따름. 돌 쌓은 결은 다른 읍성 참고',h:'청주읍성 서쪽 성벽이에요. 둘레 약 1.7km 성벽이 지금 성안길 일대를 둘러쌌어요.'})}
 /* ================= 12/26 성 안 관아와 민가: 청주목 동헌 청녕각(지금도 남은 건물, 정면 6칸·측면 4칸 팔작지붕)을 담장·대문과 함께 성안길 동북쪽에, 큰길 뒤편에 기와·초가 민가.
   청녕각 자리는 어림(실제는 옛 시청 자리 부근), 민가 배치는 추정 ================= */
 if(!mini){const CX=66,CZ=-128;YH.gx=CX;YH.gz=CZ+20;/* 12/26 실제: 철당간 북서쪽(상당로69번길), 성안길 서쪽 */
  const h=buildHall({mini,solids,light:false,x:CX,z:CZ,ry:0,W:17.4,D:9.6,nx:6,nz:4,FY:.6,PH:3.1,roof:'hip',name:'淸寧閣',pillar:0x6a4a32,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});
  flat(34,32,CX,CZ+4,M(0xb09a7a,{map:ph('yard.jpg',4,4)}),.035);
  const x0=CX-17,x1=CX+17,z0=CZ-12,z1=CZ+20,gh=5.9;
  hanokWall(G,solids,x0,z0,x1,z0,{TOUCH});hanokWall(G,solids,x0,z0,x0,z1,{TOUCH});hanokWall(G,solids,x1,z0,x1,z1,{TOUCH});
  hanokWall(G,solids,x0,z1,CX-gh,z1,{TOUCH,extB:0});hanokWall(G,solids,CX+gh,z1,x1,z1,{TOUCH,extA:0});
  placeHanok(G,solids,'gate',CX,z1,0,{hole:true,TOUCH,doors:false});
  const sl=stoneLantern(2.4);sl.position.set(CX-6,0,CZ+10);G.add(sl);const sl2=stoneLantern(2.4);sl2.position.set(CX+6,0,CZ+10);G.add(sl2);
  spots.push({x:CX,y:0,z:CZ+14,r:3.4,t:'청녕각',g:'추정',gs:'청주목 동헌 청녕각은 지금도 남은 건물(정면 6칸·측면 4칸 팔작지붕). 마당 안 자리는 어림, 담장·대문은 다른 관아 참고',h:'청주 목사가 일을 보던 동헌, 청녕각이에요. 성 안 관아 건물 가운데 지금까지 남은 귀한 건물이에요.'});
  for(const[k2,x,z,ry]of[['nongga',112,-62,0],['choga2',112,-40,0],['nongga',128,-50,Math.PI/2],['choga2',178,10,0],['sarang',180,36,0],['nongga',178,62,0],['choga1',112,-82,0],['choga2',30,-110,0]])placeHanok(G,solids,k2,x,z,ry,{TOUCH,s:.85});
  spots.push({x:120,y:0,z:-30,r:3,t:'성 안 민가',g:'추정',gs:'조선 때 성 안에 관아와 함께 민가가 있었다는 것은 기록, 집 모양과 자리는 추정',h:'성 안에는 관아 둘레로 기와집과 초가가 모여 있었어요. 장은 성 밖에서 섰고요.'});
  /* 12/26 객사(자리 추정: 구 청주경찰서 부지로 비정) + 망선루 원래 자리(객사 동쪽, 옛 이름 취경루)에 반투명 누각 + 지금 망선루까지 땅 위 빛 줄 */
  {const KX=100,KZ=-116;const kh=buildHall({mini,solids,light:false,x:KX,z:KZ,ry:0,W:9.6,D:7.2,nx:3,nz:2,FY:.6,PH:3.3,roof:'hip',name:'客舍',pillar:0x7a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});G.add(kh.group);
   for(const sx of[-1,1]){const w2=buildHall({mini,solids,light:false,x:KX+sx*10.6,z:KZ+.4,ry:0,W:11.4,D:6.4,nx:4,nz:2,FY:.5,PH:2.8,roof:'hip',pillar:0x6a4a32,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});G.add(w2.group)}
   flat(36,18,KX,KZ+8,M(0xb09a7a,{map:ph('yard.jpg',4,2)}),.034);
   spots.push({x:KX,y:0,z:KZ+9,r:3.2,t:'객사',g:'추정',gs:'청주 객사가 성 안에 있었고 일제 때 헐렸다는 것은 기록. 자리(구 청주경찰서 부지로 비정)와 모양(가운데 정청+양쪽 익헌)은 다른 고을 객사를 본뜬 추정',h:'임금을 상징하는 전패를 모시고 손님 관리를 재우던 객사예요. 망선루는 원래 이 객사 동쪽에 있던 누각이었어요.'});
   const QX=KX+26,QZ=KZ+2;const qh=buildHall({x:QX,z:QZ,W:14.4,D:7.2,nx:5,nz:3,FY:.45,PH:2.7,loft:{h:2.7,stone:false},roof:'hip',name:'聚景樓',pillar:0x4a3424,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',mini,solids:[],light:false}).group;
   const GQ=new THREE.MeshStandardMaterial({color:0xfff0d0,emissive:0xffc070,emissiveIntensity:.35,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});qh.traverse(o=>{if(o.isMesh){o.material=GQ;o.castShadow=false;o.userData.noBatch=true}});G.add(qh);YH.gq=GQ;
   spots.push({x:QX,y:0,z:QZ+6,r:3.2,t:'망선루 원래 자리',g:'추정',gs:'망선루(옛 이름 취경루)가 객사 동쪽에 있었다는 것은 기록. 정확한 자리는 자료마다 조금 다르고 여기 자리는 추정',h:'여기가 망선루가 처음 서 있던 자리예요. 1921~22년 헐릴 뻔했을 때 김태희와 시민들이 나서 1923년 제일교회로 옮겨 지켰고, 2000년에 지금 중앙공원으로 왔어요. 땅 위 빛 줄을 따라가면 지금의 망선루가 나와요.'});
   const LM=new THREE.MeshStandardMaterial({color:0x221a10,emissive:0xffc060,emissiveIntensity:.8});YH.lm=LM;const ax=QX,az=QZ+5,bx=MX+4,bz=MZ+8,L=Math.hypot(bx-ax,bz-az),ang=Math.atan2(bx-ax,bz-az);const lg=new THREE.PlaneGeometry(.35,1.4);lg.rotateX(-Math.PI/2);
   const NL=Math.floor(L/3.2),lim=new THREE.InstancedMesh(lg,LM,NL),q=new THREE.Object3D();for(let i=0;i<NL;i++){const t=(i+.5)/NL;q.position.set(ax+(bx-ax)*t,.06,az+(bz-az)*t);q.rotation.set(0,ang,0);q.updateMatrix();lim.setMatrixAt(i,q.matrix)}lim.userData.noBatch=true;G.add(lim)}}
 /* ================= 12/26 남문 밖: 옛 장이 서던 길(초가 장옥·멍석 좌판)과 무심천 옛 물줄기를 건너던 남석교(기록 수치 그대로 만든 namseok 부품을 청남문 밖으로 옮김) ================= */
 let NS=null;{const OX=146,OZ=109;const NSG=new THREE.Group();NSG.position.set(OX,0,OZ);G.add(NSG);const nS=[],nSp=[];NS=buildNamseok(NSG,nS,nSp,{TOUCH,mini,ox:OX,oz:OZ,gate:false});
  for(const o of nS){if(o.x0!=null){o.x0+=OX;o.x1+=OX;o.z0+=OZ;o.z1+=OZ}if(o.cx!=null){o.cx+=OX;o.cz+=OZ}solids.push(o)}for(const sp of nSp){sp.x+=OX;sp.z+=OZ;spots.push(sp)}
  flat(420,180,20,250,M(0x6e8048,{map:ph('grass.jpg',60,18)}),0);
  if(!mini)buildMarket(G,solids,[],[{x:138.5,z0:240,z1:264,face:1,k:3},{x:153.5,z0:240,z1:264,face:-1,k:3}],{seed:1530,mini});
  spots.push({x:146,y:0,z:246,r:3,t:'남문 밖 장터',g:'추정',gs:'청주 장이 남문 밖에서 서서 남석교가 중요한 길목이었다는 것은 역사지리 연구(장터 자리는 남문 밖·서문 밖 기록이 엇갈림). 장옥 모양·줄은 추정',h:'조선 때 청주 장은 성 안이 아니라 남문 밖에서 섰어요. 장 보러 온 사람들이 남석교를 건너 드나들었어요.'})}
 /* ================= 12/26 2013 시민 복원 성벽(서벽 35m)을 진짜 돌 사진 결로 구분 + 성돌 찾기 놀이(핵심 유산 「성돌」, 1911 헐림 → 2013 시민이 되찾음) ================= */
 if(!mini){const RX=PX0+2.25,RZ0=-13.5,RZ1=21.5,RL=RZ1-RZ0,RC=(RZ0+RZ1)/2;
  const rm=new THREE.MeshStandardMaterial({map:ph('fortwall.jpg',RL/3.2,1.4),color:0xe8dcc8,roughness:.95,emissive:0xffb060,emissiveIntensity:0});SEONG.warm=rm;
  const slab=new THREE.Mesh(new THREE.BoxGeometry(.3,4.3,RL),rm);slab.position.set(RX,2.15,RC);slab.castShadow=slab.receiveShadow=true;G.add(slab);
  const pl=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,RL),new THREE.MeshStandardMaterial({color:0x222222,emissive:0xffb060,emissiveIntensity:.6}));pl.position.set(RX+.4,.05,RC);G.add(pl);/* 복원 구간을 땅 위 빛 줄로 */
  const gap=new THREE.MeshStandardMaterial({color:0x1a1612,roughness:1}),sm=new THREE.MeshStandardMaterial({map:ph('fortwall.jpg',.35,.25),color:0xd8ccb4,roughness:.9,emissive:0xffc070,emissiveIntensity:0});
  for(let i=0;i<8;i++){const z=RZ0+4+i*(RL-8)/7;const g0=new THREE.Mesh(new THREE.BoxGeometry(.06,.36,.6),gap);g0.position.set(RX+.16,1.25,z);G.add(g0);SEONG.slots.push(g0);const f=new THREE.Mesh(new THREE.BoxGeometry(.36,.34,.58),sm);f.position.set(RX+.3,1.25,z);f.visible=false;G.add(f);SEONG.fill.push(f)}
  const gt=tex(64,64,(q,w,h)=>{const g=q.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(255,220,150,1)');g.addColorStop(.4,'rgba(255,180,90,.45)');g.addColorStop(1,'rgba(255,150,60,0)');q.fillStyle=g;q.fillRect(0,0,w,h)});
  for(const[x,z]of[[112,-54],[124,-38],[176,22],[183,48],[34,-102],[58,-116],[-30,38],[-80,-22]]){const g=new THREE.Group();g.position.set(x,0,z);const st=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.38),sm.clone());st.material.emissiveIntensity=.35;st.position.y=.17;st.rotation.y=r()*3;g.add(st);
   const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.set(1.6,1.6,1);sp.position.y=.5;g.add(sp);g.userData.noBatch=true;g.traverse(o=>o.userData.noBatch=true);G.add(g);SEONG.st.push({g,sp,x,z,got:false})}}
 /* ================= 압각수 소원 줄·영문 앞 달 포토존 (지금의 야행) =================
    2026 야행 반응 좋았던 「은행잎에 소원 쓰기」를 압각수 동쪽 줄에, 영문 비켜선 자리에 둥근 달 문 포토존(유산을 가리지 않게) */
 const WISH=[];
 if(!mini){const rope=M(0x8a6a40),post=M(0x5a4030);const leafT=tex(64,64,(q,w,h)=>{q.clearRect(0,0,w,h);q.fillStyle='#f2c63a';q.beginPath();q.moveTo(32,60);q.lineTo(30,40);q.bezierCurveTo(4,36,2,10,12,6);q.quadraticCurveTo(32,16,52,6);q.bezierCurveTo(62,10,60,36,34,40);q.lineTo(32,60);q.fill();q.strokeStyle='rgba(150,100,20,.6)';q.lineWidth=1;for(let k=-3;k<=3;k++){q.beginPath();q.moveTo(32,40);q.lineTo(32+k*6,12);q.stroke()}});
  const lm=new THREE.MeshStandardMaterial({map:leafT,transparent:true,alphaTest:.3,side:THREE.DoubleSide,emissive:0xf2b830,emissiveMap:leafT,emissiveIntensity:.35,roughness:.8});
  for(const[x0,z0,x1,z1]of[[84,-4,84,24],[50,28,62,28]]){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/4);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;const p=box(.12,1.5,.12,post);p.position.set(x,.75,z);G.add(p)}
   const rp=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,L,4),rope);rp.position.set((x0+x1)/2,1.35,(z0+z1)/2);rp.rotation.z=Math.PI/2;rp.rotation.y=-Math.atan2(z1-z0,x1-x0);G.add(rp);
   for(let k=0;k<L*5;k++){const t=r(),lf=new THREE.Mesh(new THREE.PlaneGeometry(.2,.2),lm);lf.geometry.translate(0,-.1,0);lf.position.set(x0+(x1-x0)*t,1.33,z0+(z1-z0)*t);lf.rotation.y=r()*6;lf.userData.noBatch=true;G.add(lf);WISH.push(lf)}}
  spots.push({x:81,y:0,z:10,r:2.4,t:'은행잎 소원',g:'자료',gs:'2026 야행 은행잎 소원 쓰기 반응은 기사. 줄 자리는 추정',h:'압각수 은행잎 모양 종이에 소원을 써서 줄에 걸어요. 2026 야행에서 사람들이 가장 많이 머문 곳이에요.'});
  /* 달 문 포토존: 둥근 나무 틀 + 따뜻한 빛 알 */const MGX=43.5,MGZ=57;const ring=new THREE.Mesh(new THREE.TorusGeometry(1.35,.12,10,48),M(0x6a4a30,{roughness:.7}));ring.position.set(MGX,1.6,MGZ);G.add(ring);
  for(let k=0;k<24;k++){const a2=k/24*6.283;const b2=new THREE.Mesh(new THREE.SphereGeometry(.05,6,5),new THREE.MeshStandardMaterial({color:0x111111,emissive:0xffd89a,emissiveIntensity:2}));b2.position.set(MGX+Math.cos(a2)*1.48,1.6+Math.sin(a2)*1.48,MGZ+.05);G.add(b2)}
  const ft=box(3.2,.25,.6,M(0x5a4030));ft.position.set(MGX,.12,MGZ);G.add(ft);S(MGX-1.6,MGX+1.6,-9,.3,MGZ-.3,MGZ+.3);
  const MT2=tex(256,64,(q,w,h)=>{q.fillStyle='#2b1d14';q.fillRect(0,0,w,h);q.fillStyle='#f6e6c0';q.font='bold 30px "Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('청주 야행 2027',w/2,h/2+2)});const mp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.4),new THREE.MeshStandardMaterial({map:MT2,emissive:0xffffff,emissiveMap:MT2,emissiveIntensity:.4}));mp.position.set(MGX,3.25,MGZ);G.add(mp);
  spots.push({x:MGX,y:0,z:MGZ+2.4,r:2,t:'달 문 사진',g:'추정',gs:'포토존 자리와 모양은 상상(영문을 가리지 않게 비켜 둠)',h:'달 문 안에 서서 영문을 배경으로 사진을 찍어요.'})}
 /* ================= 움직이는 그림(해리포터식): 옛 공간 곳곳의 족자·병풍·깃발 속 그림이 살아 움직임, 성벽 너머 지금 청주가 안개처럼 비침 =================
    버튼으로 바꾸지 않고 한 화면에 과거와 지금이 함께 있음(허범 12/26). 그림은 먹선 수묵풍, 내용은 기록 있는 이야기만 */

 if(!mini){
  const panel=(w,h,pw,ph2,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.45,roughness:.9,side:THREE.DoubleSide});const me=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph2),m);me.userData.noBatch=true;const A={t,q,w,h,draw,acc:0,k:0};ANIM.push(A);draw(q,w,h,0);t.needsUpdate=true;return me};
  const paper=(q,w,h)=>{q.fillStyle='#ece0c4';q.fillRect(0,0,w,h);q.fillStyle='rgba(120,90,50,.06)';for(let i=0;i<30;i++)q.fillRect((i*53)%w,(i*97)%h,40,3);
   /* 수묵 먼 산 두 겹 */for(const[a,yb,amp]of[[.12,.42,40],[.22,.55,30]]){q.fillStyle=`rgba(40,36,30,${a})`;q.beginPath();q.moveTo(0,h);for(let x=0;x<=w;x+=6)q.lineTo(x,h*yb-amp*(.5+.5*Math.sin(x*.021+yb*9))-12*Math.sin(x*.07));q.lineTo(w,h);q.fill()}};
  const ink=a=>`rgba(28,22,16,${a})`;
  /* 걷는 사람(먹선): x,y 발 위치, s 크기, ph 걸음, load 짐 종류 */
  const walker=(q,x,y,s,ph,load)=>{const sw=Math.sin(ph)*.35;q.strokeStyle=ink(.9);q.fillStyle=ink(.85);q.lineWidth=2.2*s;q.lineCap='round';
   q.beginPath();q.moveTo(x,y-14*s);q.lineTo(x+sw*10*s,y);q.moveTo(x,y-14*s);q.lineTo(x-sw*10*s,y);q.stroke();
   q.beginPath();q.moveTo(x,y-14*s);q.lineTo(x+1*s,y-30*s);q.stroke();q.beginPath();q.arc(x+1.5*s,y-35*s,4.2*s,0,7);q.fill();
   q.beginPath();q.moveTo(x-4*s,y-38*s);q.lineTo(x+7*s,y-38*s);q.stroke();/* 갓/모자 챙 */
   if(load==='beam'){q.fillStyle='#6a4a2a';q.fillRect(x-22*s,y-34*s,44*s,4*s)}else if(load==='stone'){q.fillStyle='#8a8478';q.fillRect(x-6*s,y-46*s,12*s,8*s);q.strokeStyle=ink(.6);q.lineWidth=1;q.strokeRect(x-6*s,y-46*s,12*s,8*s)}else if(load==='lamp'){q.fillStyle='#d84a30';q.beginPath();q.ellipse(x+9*s,y-26*s,4*s,5*s,0,0,7);q.fill();q.fillStyle='#3a6ad8';q.fillRect(x+5*s,y-32*s,8*s,3*s)}};
  /* (가) 1923 망선루 옮기기: 시민들이 기둥·보를 메고 줄지어 감, 끝에 누각이 한 칸씩 섬 */
  const drA=(q,w,h,T)=>{paper(q,w,h);q.fillStyle=ink(.8);q.font='bold 17px "Malgun Gothic",serif';q.fillText('1923 시민이',14,28);q.fillText('망선루를 옮기다',14,50);
   const prog=(T*.08)%1;/* 누각 서는 정도 */const bx=w*.25,by=h*.5;q.strokeStyle=ink(.85);q.lineWidth=3;const cols=Math.min(6,Math.floor(prog*8));const sp=(w*.5)/5;for(let i=0;i<cols;i++){q.beginPath();q.moveTo(bx+i*sp,by);q.lineTo(bx+i*sp,by-60);q.stroke()}if(cols>=3){q.beginPath();q.moveTo(bx-6,by-32);q.lineTo(bx+(cols-1)*sp+6,by-32);q.stroke()}if(prog>.75){q.fillStyle=ink(.85);q.beginPath();q.moveTo(bx-30,by-60);q.quadraticCurveTo(bx+w*.25,by-82,bx+w*.5+30,by-60);q.lineTo(bx+w*.5+40,by-52);q.lineTo(bx-40,by-52);q.fill()}
   for(let i=0;i<3;i++){const x=((T*22+i*w/3)%(w+60))-30;walker(q,x,h-40,2.3,T*5+i*2,'beam')}
   q.strokeStyle=ink(.3);q.lineWidth=1;q.beginPath();q.moveTo(0,h-34);q.lineTo(w,h-34);q.stroke()};
  /* (나) 2013 성돌 찾기: 집집에서 성돌을 들고 와 성벽이 한 단씩 쌓임 */
  const drB=(q,w,h,T)=>{paper(q,w,h);q.fillStyle=ink(.8);q.font='bold 17px "Malgun Gothic",serif';q.fillText('2013 흩어진 성돌을',14,28);q.fillText('시민이 찾아오다',14,50);
   const n=Math.floor((T*1.5)%36);for(let i=0;i<n;i++){const r0=Math.floor(i/6),c0=i%6;q.fillStyle=['#9a9488','#8a8478','#a8a294'][i%3];q.fillRect(w*.12+c0*(w*.13)+(r0%2)*w*.06,h*.62-r0*26,w*.12,22);q.strokeStyle=ink(.4);q.lineWidth=1;q.strokeRect(w*.12+c0*(w*.13)+(r0%2)*w*.06,h*.62-r0*26,w*.12,22)}
   for(let i=0;i<3;i++){const x=((T*20+i*w/3)%(w+60))-30;walker(q,x,h-40,2.3,T*5+i*1.7,'stone')}
   q.strokeStyle=ink(.3);q.lineWidth=1;q.beginPath();q.moveTo(0,h-34);q.lineTo(w,h-34);q.stroke()};
  /* (다) 야행 밤: 초롱 든 사람들, 하늘로 오르는 소원 등불 */
  const drC=(q,w,h,T)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2240');g.addColorStop(1,'#3a3040');q.fillStyle=g;q.fillRect(0,0,w,h);
   for(let i=0;i<14;i++){const y=h-((T*18+i*37)%(h+40));const x=(i*71)%w+Math.sin(T+i)*8;q.fillStyle=`rgba(255,190,90,${.5+.4*Math.sin(T*3+i)})`;q.beginPath();q.ellipse(x,y,5,7,0,0,7);q.fill()}
   q.fillStyle='rgba(255,230,190,.9)';q.font='bold 18px "Malgun Gothic",serif';q.fillText('청주 야행 · 밤의 소원',14,26);
   q.fillStyle='rgba(30,26,40,.9)';q.beginPath();q.moveTo(w*.1,h*.72);q.lineTo(w*.5,h*.62);q.lineTo(w*.9,h*.72);q.lineTo(w*.9,h*.74);q.lineTo(w*.1,h*.74);q.fill();for(let i=0;i<4;i++){const x=((T*18+i*w/4)%(w+60))-30;q.save();walker(q,x,h-30,2,T*5+i,'lamp');q.restore()}};
  /* (라) 철당간: 남은 스무 단 위로 빛의 열 단이 차례로 올라감 */
  const drD=(q,w,h,T)=>{q.fillStyle='#8a2a20';q.fillRect(0,0,w,h);q.strokeStyle='#e8b84a';q.lineWidth=6;q.strokeRect(6,6,w-12,h-12);
   const n=20+Math.floor((T*1.2)%11);for(let i=0;i<n;i++){const y=h-30-i*((h-80)/30);q.fillStyle=i<20?'#3a2a20':`rgba(255,${200+i},120,${.9})`;q.fillRect(w/2-14,y-((h-80)/30)+2,28,(h-80)/30-2)}
   q.fillStyle='#f6e6c0';q.font='bold 22px "Malgun Gothic",serif';q.textAlign='center';q.fillText(n+'단',w/2,40);q.textAlign='left'};
  /* 족자(세로 두루마리): 비단 테두리 + 위아래 축, 나무 걸이대에 매닮. 그림이 테두리 안에서 움직임 */
  const framed=draw=>(q,w,h,T)=>{q.fillStyle='#2f5a5a';q.fillRect(0,0,w,h);q.fillStyle='rgba(220,200,140,.35)';for(let y=6;y<h;y+=14)for(let x=(y/14%2)*7;x<w;x+=14)q.fillRect(x,y,3,3);const bx=20,by=46,iw=w-40,ih=h-92;q.save();q.translate(bx,by);q.beginPath();q.rect(0,0,iw,ih);q.clip();draw(q,iw,ih,T);q.restore();q.strokeStyle='#c8a860';q.lineWidth=2;q.strokeRect(bx-2,by-2,iw+4,ih+4)};
  const stand=(x,z,ry,pw,ph2,draw,cw=300,chh=520)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;const wd=M(0x4a3424,{roughness:.8});const H2=ph2+1.2;
   for(const sx of[-1,1]){const p=box(.1,H2,.1,wd);p.position.set(sx*(pw/2+.25),H2/2,-.12);g.add(p);const ft=box(.5,.08,.5,wd);ft.position.set(sx*(pw/2+.25),.04,-.12);g.add(ft)}const tb=box(pw+.7,.1,.1,wd);tb.position.set(0,H2-.05,-.12);g.add(tb);
   const pn=panel(cw,chh,pw,ph2,framed(draw));pn.position.set(0,H2-.25-ph2/2,0);g.add(pn);const R=M(0x2a1a10);for(const yy of[H2-.22,H2-.28-ph2]){const rod=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,pw+.18,8),R);rod.rotation.z=Math.PI/2;rod.position.set(0,yy,.02);g.add(rod)}
   G.add(g);solids.push({cx:x,cz:z,r:pw/2,y0:0,y1:3});return g};
  stand(8,-38,.6,1.5,2.6,drA);stand(10.6,-36.5,.6,1.5,2.6,drC);/* 망선루 잔디마당 들머리: 옛 이야기와 지금 야행이 나란히 */
  stand(-97,1,Math.PI/2,1.5,2.6,drB);stand(-97,7,Math.PI/2,1.5,2.6,drA);/* 성돌 서벽 앞 */
  stand(-38.8,-24,0,1.5,2.6,drC);stand(-35.2,-24,0,1.5,2.6,drB);/* 부스 광장 가운데 */
  {const bn=panel(128,512,1.1,5.6,drD);bn.position.set(DX+.95,20.25-2.8,DZ);bn.rotation.y=Math.PI/2;G.add(bn);YH.bn=bn;const bar=box(1.8,.08,.08,M(0x3b2a1c,{metalness:.4}));bar.position.set(DX+.8,20.35,DZ);G.add(bar)}/* 12/26 서른 단 꼭대기 용머리에서 늘어뜨림 *//* 철당간 깃발 */
  const drE=(q,w,h,T)=>{paper(q,w,h);q.fillStyle=ink(.8);q.font='bold 17px "Malgun Gothic",serif';q.fillText('962 김예종이',14,28);q.fillText('쇠통 서른 단을 붓다',14,50);
   const n=Math.floor((T*1.4)%31);const cx=w*.66;for(let i=0;i<Math.min(n,30);i++){q.fillStyle=i<20?'#3a2e26':'#a07040';q.fillRect(cx-9,h-40-i*((h-120)/30),18,(h-120)/30-1.5)}
   q.fillStyle='#4a3a30';q.beginPath();q.moveTo(w*.12,h-40);q.lineTo(w*.2,h-110);q.lineTo(w*.32,h-110);q.lineTo(w*.4,h-40);q.fill();q.fillStyle=`rgba(255,${120+60*Math.sin(T*6)|0},40,.9)`;q.beginPath();q.arc(w*.26,h-112,8+3*Math.sin(T*5),0,7);q.fill();
   walker(q,w*.45+Math.sin(T)*6,h-40,2,T*4,null)};
  stand(DX-4.5,DZ+6.5,-Math.PI/2,1.5,2.6,drE);
  spots.push({x:8+1.2,y:0,z:-38+2,r:2,t:'움직이는 족자',g:'자료',gs:'1923 시민 이건, 2013 성돌 찾기는 기록. 그림은 수묵풍 상상',h:'족자 속 사람들이 움직여요. 1923년 망선루를 옮겨 지킨 시민, 2013년 성돌을 찾아온 시민, 지금 야행을 걷는 사람들이 한 공원에 함께 있어요.'});
  /* 성벽·숲 너머 지금 청주(안개처럼 비침): 건물 윤곽과 창 불빛, 숨 쉬듯 옅어졌다 짙어짐 */
  const CITY=tex(1024,256,(q,w,h)=>{q.clearRect(0,0,w,h);let x=0;while(x<w){const bw=30+Math.random()*70,bh=60+Math.random()*170;q.fillStyle='rgba(150,170,200,.95)';q.fillRect(x,h-bh,bw-4,bh);q.fillStyle='rgba(255,236,180,.95)';for(let yy=h-bh+8;yy<h-6;yy+=12)for(let xx=x+5;xx<x+bw-10;xx+=9)if(Math.random()<.45)q.fillRect(xx,yy,4,6);x+=bw}});
  const cm=new THREE.MeshBasicMaterial({map:CITY,transparent:true,opacity:.3,depthWrite:false,fog:true});const CM=[];
  for(const[x,z,ry,w2]of[[-135,40,Math.PI/2,460],[50,-200,0,380],[240,40,-Math.PI/2,460],[50,300,Math.PI,380]]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(w2,38),cm);pl.position.set(x,17,z);pl.rotation.y=ry;pl.renderOrder=-1;pl.userData.noBatch=true;G.add(pl)}
  ANIM.city=cm}
 /* ================= 고려 용두사(962, 상상 복원): 철당간이 원래 서 있던 절. 허범 12/26 「과거 기준으로 만들어 놓을 것」(현대 전환은 나중에) =================
    허범 12/26 「이 안으로 지어」. 배치는 고려 절의 흔한 짜임(당간→중문→석탑→금당, 회랑)을 따른 추정. 용두사는 거란·몽골 침입 무렵 없어진 것으로 봄. 철당간만 실측 */
 const GH={mats:[],k:-1};
 if(!mini){const T=new THREE.Group();G.add(T);const gmap=new Map();const lathe=(pts,m,seg=14)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg),m);
  const ghost=root=>root.traverse(o=>{if(!o.isMesh)return;o.userData.noBatch=true;o.castShadow=false;o.receiveShadow=false;const f=m=>{if(gmap.has(m))return gmap.get(m);const n=m.clone();n.transparent=true;n.opacity=.1;n.depthWrite=false;if(n.emissive){n.emissive.set(0xb8c8ff);n.emissiveIntensity=.18}gmap.set(m,n);GH.mats.push(n);return n};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material);o.renderOrder=2});
  const AX=DX+6;/* 절 축: 철당간 동쪽으로 */
  const jm=buildHall({x:AX+6,z:DZ,ry:-Math.PI/2,W:9,D:5,nx:3,nz:2,FY:.6,PH:3.2,roof:'hip',name:null,pillar:0x8e3a2a,bracket:'jusim',front:'open',back:'open',left:'wall',right:'wall',stairs:'front',solids,light:false,mini}).group;T.add(jm);/* 중문 */
  /* 절 마당: 회랑 안은 흙 마당, 당간→중문→탑→금당 돌길 */{const yd=new THREE.Mesh(new THREE.PlaneGeometry(27.5,24),DIRT);yd.rotation.x=-Math.PI/2;yd.position.set(AX+24.25,.03,DZ);yd.receiveShadow=true;T.add(yd);const sp=new THREE.Mesh(new THREE.PlaneGeometry(26,2.2),M(0xb8b0a0,{map:ph('gidan.jpg',8,1)}));sp.rotation.x=-Math.PI/2;sp.position.set(AX+13,.05,DZ);T.add(sp)}
  const tp=stonePagoda(7.5,5);tp.position.set(AX+18,0,DZ);T.add(tp);/* 고려 오층석탑 */
  const gd=buildHall({x:AX+31,z:DZ,ry:-Math.PI/2,W:15,D:10,nx:5,nz:3,FY:1.1,PH:4.6,roof:'hip',name:'龍頭寺',pillar:0x8e3a2a,bracket:'dapo',front:'door',back:'wall',left:'window',right:'window',stairs:'front',solids,light:false,mini}).group;T.add(gd);/* 금당 */
  /* 회랑: 중문 양옆에서 금당까지 ㅁ자 */const RM=M(0x8e3a2a),RW=M(0xe8dcc0);const gal=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.round(L/3.2));const ang=Math.atan2(z1-z0,x1-x0);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,2.8,8),RM);c.position.set(x,1.4+.3,z);T.add(c)}const bs=box(L,.3,3.2,M(0xb0a898));bs.position.set((x0+x1)/2,.15,(z0+z1)/2);bs.rotation.y=-ang;T.add(bs);const rr=curvedRoof(T,(x0+x1)/2,3.1,(z0+z1)/2,L+1.2,4.2,1.1,{ry:-ang});};
  gal(AX+10.5,DZ-12,AX+10.5,DZ-4.5);gal(AX+10.5,DZ+4.5,AX+10.5,DZ+12);gal(AX+10.5,DZ-12,AX+31,DZ-12);gal(AX+10.5,DZ+12,AX+31,DZ+12);gal(AX+31,DZ-12,AX+31,DZ-7.6);gal(AX+31,DZ+7.6,AX+31,DZ+12);
  /* 12/26 회랑 모서리: 꺾이는 곳마다 네모 지붕을 한 단 높여 덮어 이음(칸마다 끊겨 보이던 것), 금당 옆구리로 이어 붙임 */for(const[cx,cz]of[[AX+10.5,DZ-12],[AX+10.5,DZ+12],[AX+31,DZ-12],[AX+31,DZ+12]]){curvedRoof(T,cx,3.25,cz,4.6,4.6,1.2);const bs=box(3.4,.3,3.4,M(0xb0a898));bs.position.set(cx,.15,cz);T.add(bs)}
  /* 12/26 금당 안 불단·금빛 부처·촛불, 마당 위 연등 줄(밤에 빛남) */{const GX=AX+33.2,FY=1.1;const bd=box(2.6,.9,5,M(0x7a2e22));bd.position.set(GX,FY+.45,DZ);T.add(bd);const gold=M(0xd8a840,{metalness:.8,roughness:.3,emissive:0x3a2a08,emissiveIntensity:.4});
   /* 앉은 부처: 연화대 → 결가부좌 다리 → 몸 → 어깨 → 머리·육계, 뒤에 광배 */const BU=new THREE.Group();BU.position.set(GX,FY+.9,DZ);BU.rotation.y=-Math.PI/2;T.add(BU);
   const lot=lathe([[0,0],[.8,0],[.95,.18],[.75,.3],[.9,.38],[0,.4]],gold,20);BU.add(lot);
   const leg=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),gold);leg.scale.set(.78,.26,.5);leg.position.set(0,.62,.05);BU.add(leg);
   const tor=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),gold);tor.scale.set(.42,.62,.3);tor.position.set(0,1.25,0);BU.add(tor);
   for(const sx of[-1,1]){const sh=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),gold);sh.position.set(sx*.36,1.62,0);BU.add(sh);const ar=new THREE.Mesh(new THREE.CylinderGeometry(.11,.09,.6,10),gold);ar.position.set(sx*.42,1.32,.06);ar.rotation.z=sx*.18;BU.add(ar);const fa=new THREE.Mesh(new THREE.CylinderGeometry(.085,.075,.42,10),gold);fa.position.set(sx*.22,.92,.24);fa.rotation.z=sx*1.25;BU.add(fa)}
   const hn=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),gold);hn.scale.set(1.4,.6,1);hn.position.set(0,.86,.3);BU.add(hn);
   const nk=new THREE.Mesh(new THREE.CylinderGeometry(.1,.12,.16,10),gold);nk.position.y=1.86;BU.add(nk);
   const hd=new THREE.Mesh(new THREE.SphereGeometry(.24,18,14),gold);hd.scale.set(1,1.15,1);hd.position.y=2.12;BU.add(hd);const us=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),gold);us.position.y=2.42;BU.add(us);
   for(const sx of[-1,1]){const er=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.3,6),gold);er.position.set(sx*.24,2.02,0);BU.add(er)}
   const ha=new THREE.Mesh(new THREE.CircleGeometry(1,40),M(0xb88a30,{metalness:.7,roughness:.4,side:THREE.DoubleSide,emissive:0x4a3008,emissiveIntensity:.5}));ha.scale.set(.85,1.25,1);ha.position.set(0,1.75,-.4);BU.add(ha);const hr=new THREE.Mesh(new THREE.TorusGeometry(.5,.04,6,32),gold);hr.position.set(0,2.12,-.36);BU.add(hr);
   for(const dz of[-1.8,1.8]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.25,6),M(0xf0e8d0));c.position.set(GX-1,FY+1.03,DZ+dz);T.add(c);const fl=new THREE.Mesh(new THREE.SphereGeometry(.05,6,5),new THREE.MeshStandardMaterial({color:0x111111,emissive:0xffb040,emissiveIntensity:3}));fl.position.set(GX-1,FY+1.2,DZ+dz);T.add(fl)}
   const YC=[0xd84a3a,0xe8b040,0xd86a8a,0x6aa05a,0xe89a60,0xf0e8d0];for(let rw=0;rw<4;rw++){const z=DZ-9+rw*6;const rp=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,26,3),M(0x3a2a1a));rp.rotation.z=Math.PI/2;rp.position.set(AX+24,3.4,z);T.add(rp);
    for(let k=0;k<22;k++){const m=new THREE.MeshStandardMaterial({color:0x111111,emissive:YC[(k+rw)%6],emissiveIntensity:.85,roughness:.8});const yd=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),m);yd.scale.set(1,.72,1);yd.position.set(AX+12+k*1.15,3.1,z);yd.userData.noBatch=true;T.add(yd);const tl=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.3,3),M(0xf0e0b0));tl.position.set(AX+12+k*1.15,2.8,z);T.add(tl)}}}
  /* 12/26 탑과 금당 사이 석등(밤에 불창이 빛남) */{const sl=stoneLantern(2.6);sl.position.set(AX+25,0,DZ);T.add(sl);const fi=new THREE.Mesh(new THREE.BoxGeometry(.34,.3,.34),new THREE.MeshStandardMaterial({color:0x111111,emissive:0xffa040,emissiveIntensity:1.6}));fi.position.set(AX+25,1.75,DZ);T.add(fi)}
  /* 철당간 남은 스무 단 위로 사라진 열 단 + 용머리 */const IM=M(0x5a4a3e,{metalness:.5,roughness:.5});/* 12/26 서른 단 쌓기: 처음엔 옅은 빛 윤곽, 철당간 앞에 서면 열 단이 하나씩 차올라 쇠통이 됨 */const GHM=new THREE.MeshStandardMaterial({color:0xffd890,emissive:0xffb050,emissiveIntensity:.5,transparent:true,opacity:.16,depthWrite:false});CDG.ghm=GHM;CDG.im=IM;for(let i=0;i<10;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.21,.22,.62,14),GHM);c.position.set(DX,13.8+i*.64,DZ);c.userData.noBatch=true;T.add(c);const bd=new THREE.Mesh(new THREE.TorusGeometry(.225,.03,4,14),GHM);bd.rotation.x=Math.PI/2;bd.position.set(DX,13.5+i*.64,DZ);bd.userData.noBatch=true;T.add(bd);CDG.t.push([c,bd])}/* 명문 있는 셋째 쇠통: 금빛 띠 두 줄 */{const BM=new THREE.MeshStandardMaterial({color:0x6a5030,emissive:0xffc060,emissiveIntensity:.9,metalness:.5,roughness:.4});CDG.bm=BM;for(const y of[2.55,3.2]){const r2=new THREE.Mesh(new THREE.TorusGeometry(.37,.035,6,24),BM);r2.rotation.x=Math.PI/2;r2.position.set(DX,y,DZ);r2.userData.noBatch=true;T.add(r2)}}
  {const hd=new THREE.Group();hd.position.set(DX,20.4,DZ);const gm2=M(0xc8a040,{metalness:.7,roughness:.35});const nk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.2,.8,10),gm2);nk.rotation.z=-.5;nk.position.set(.18,.3,0);hd.add(nk);const hh=new THREE.Mesh(new THREE.SphereGeometry(.26,12,10),gm2);hh.scale.set(1.5,.9,.9);hh.position.set(.55,.62,0);hd.add(hh);const ho=new THREE.Mesh(new THREE.ConeGeometry(.06,.3,6),gm2);ho.position.set(.5,.95,0);ho.rotation.z=-.4;hd.add(ho);const ar=box(1.6,.05,.05,gm2);ar.position.set(.6,.2,0);hd.add(ar);T.add(hd)}
  spots.push({x:AX+3,y:0,z:DZ+6,r:3,t:'용두사',g:'추정',gs:'962년 철당간을 세운 절 용두사가 있었다는 것은 명문 기록. 절 배치·건물 모양은 고려 절을 본떠 상상한 것(추정)',h:'철당간은 원래 용두사라는 절 앞에 선 깃대였어요. 962년 용두사 모습을 상상해 다시 세웠어요. 지금은 절이 사라지고 철당간만 천 년을 남았어요.'})}
 /* ================= 사람: 옛 차림(흰 도포·갓, 치마저고리)과 지금 관람객(점퍼·청바지, 손에 휴대폰·초롱)이 같은 길을 걸음 ================= */
 const PEO=[],STAND=[],FUNG=[];
 if(!mini){const lam=new THREE.MeshStandardMaterial({color:0x111111,emissive:0xffd28a,emissiveIntensity:1.6});const ph1=new THREE.MeshStandardMaterial({color:0x111111,emissive:0xbfe0ff,emissiveIntensity:1.8});
  const skin=M(0xe0b896,{roughness:.8}),blk=M(0x18161a,{roughness:.7});
  /* 12/26 사람 다듬기: 원뿔 도포·막대 다리 → 선반 깎기(Lathe) 도포·치마, 넓은 소매, 갓 챙·모자, 팔 흔듦, 관람객은 몸통·팔·다리·신발·머리칼 */
  const lathe=(pts,m,seg=14)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg),m);
  const arm=(len,rad,m)=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad*.8,len,12),m);a.position.y=-len/2;g.add(a);const sh=new THREE.Mesh(new THREE.SphereGeometry(rad*1.08,12,8),m);g.add(sh);/* 12/26 어깨 둥글게(각진 원통 끝 가림) */return g};
  const EYEG=new THREE.SphereGeometry(.013,6,5),BROWG=new THREE.BoxGeometry(.034,.007,.006);
  const mk=(old,i)=>{const g=new THREE.Group();const H=1.58+r()*.16;const arms=[];let legs=null;
   if(old){const female=i%3===0;
    if(!female){const robe=M([0xd8d2c2,0xcfc8b6,0xb8c4c8,0xc8c0ae][i%4],{roughness:.95,side:THREE.DoubleSide});
     const rb=lathe([[0,H*.02],[.27,H*.02],[.25,H*.2],[.2,H*.45],[.17,H*.62],[.19,H*.72],[.12,H*.76],[0,H*.77]],robe);g.add(rb);
     const bt=new THREE.Mesh(new THREE.TorusGeometry(.18,.012,4,16),M(0x8a2a2a));bt.rotation.x=Math.PI/2;bt.position.y=H*.55;g.add(bt);/* 세조대 */
     for(const sx of[-1,1]){const A=arm(H*.34,.075,robe);A.position.set(sx*.2,H*.72,0);const cf=lathe([[.06,.1],[.1,.02],[.125,-.1],[.118,-.13]],robe,14);cf.position.y=-H*.27;/* 12/26 도포 소매: 통 상자 → 아래로 넓게 퍼지는 소매 */A.add(cf);const hn=new THREE.Mesh(new THREE.SphereGeometry(.042,8,6),skin);hn.position.y=-H*.42;A.add(hn);g.add(A);arms.push(A)}
     const hd=new THREE.Mesh(new THREE.SphereGeometry(.1,14,12),skin);hd.scale.set(1,1.12,1);hd.position.y=H*.84;g.add(hd);
     const gm=new THREE.MeshStandardMaterial({color:0x0e0c10,roughness:.5,transparent:true,opacity:.82});const br=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.008,24),gm);br.position.y=H*.9;g.add(br);const cr=lathe([[0,0],[.075,0],[.07,.13],[.05,.16],[0,.165]],gm,12);cr.position.y=H*.9;g.add(cr);
     const bd=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.2,3),blk);bd.position.set(.07,H*.82,.04);g.add(bd)/* 갓끈 */}
    else{const sk=M([0x2e4a7a,0x7a2a3a,0x5a3a6a,0x3a5a4a][i%4],{roughness:.9,side:THREE.DoubleSide}),jg=M([0xf0e6d0,0xe8c8a8,0xf2d8d8,0xd8e4e8][i%4],{roughness:.9});
     g.add(lathe([[0,0],[.34,0],[.33,H*.1],[.28,H*.3],[.2,H*.5],[.15,H*.6],[0,H*.61]],sk));
     const top=lathe([[0,H*.58],[.17,H*.58],[.16,H*.66],[.14,H*.72],[0,H*.73]],jg);g.add(top);const go=new THREE.Mesh(new THREE.BoxGeometry(.05,.18,.01),M(0xc83a3a));go.position.set(.03,H*.6,.16);g.add(go);/* 옷고름 */
     for(const sx of[-1,1]){const A=arm(H*.3,.055,jg);A.position.set(sx*.16,H*.71,0);const hn=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),skin);hn.position.y=-H*.32;A.add(hn);g.add(A);arms.push(A)}
     const hd=new THREE.Mesh(new THREE.SphereGeometry(.098,14,12),skin);hd.scale.set(1,1.1,1);hd.position.y=H*.81;g.add(hd);const hr=new THREE.Mesh(new THREE.SphereGeometry(.105,14,10,0,7,0,1.75),blk);hr.position.y=H*.82;g.add(hr);const bun=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),blk);bun.position.set(0,H*.79,-.1);g.add(bun)}}
   else{const jk=M([0x2a4a7a,0x7a2a2a,0x3a6a4a,0xd8c8a8,0x2a2a2e,0xe0a030][i%6],{roughness:.8}),jn=M([0x34465e,0x2a2a30,0x6a5a48][i%3],{roughness:.85}),sh=M(0xeeeeee,{roughness:.6});
    g.add(lathe([[0,H*.5],[.15,H*.5],[.18,H*.6],[.19,H*.72],[.16,H*.79],[.07,H*.81],[0,H*.81]],jk));
    legs=[];for(const sx of[-1,1]){const L=new THREE.Group();L.position.set(sx*.085,H*.5,0);const lg=new THREE.Mesh(new THREE.CylinderGeometry(.075,.06,H*.46,8),jn);lg.position.y=-H*.23;L.add(lg);const sho=new THREE.Mesh(new THREE.BoxGeometry(.1,.07,.24),sh);sho.position.set(0,-H*.48,.04);L.add(sho);g.add(L);legs.push(L)}
    for(const sx of[-1,1]){const A=arm(H*.34,.055,jk);A.position.set(sx*.2,H*.78,0);const hn=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),skin);hn.position.y=-H*.35;A.add(hn);g.add(A);arms.push(A)}
    const nk=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.08,8),skin);nk.position.y=H*.83;g.add(nk);
    const hd=new THREE.Mesh(new THREE.SphereGeometry(.1,14,12),skin);hd.scale.set(1,1.12,1);hd.position.y=H*.91;g.add(hd);const hr=new THREE.Mesh(new THREE.SphereGeometry(.107,14,10,0,7,0,1.5),M([0x1a1410,0x3a2a1a,0x0e0e10][i%3]));hr.position.y=H*.93;g.add(hr);
    if(i%5===1){const bp=new THREE.Mesh(new THREE.BoxGeometry(.28,.34,.14),M(0x3a3a3e));bp.position.set(0,H*.66,-.2);g.add(bp)}
    if(i%2){const p2=new THREE.Mesh(new THREE.BoxGeometry(.07,.13,.015),ph1);p2.position.set(0,-H*.33,.06);arms[1].add(p2);arms[1].userData.hold=1}}
   if(old&&i%2===0||!old&&i%4===0){const ln=new THREE.Group();const t1=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.12,8),new THREE.MeshStandardMaterial({color:0x111111,emissive:0x2a5ad8,emissiveIntensity:1.4}));t1.position.y=.06;const t2=new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.14,8),new THREE.MeshStandardMaterial({color:0x111111,emissive:0xd83a2a,emissiveIntensity:1.6}));t2.position.y=-.07;ln.add(t1,t2);const st=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.3,3),blk);st.position.y=.27;ln.add(st);ln.position.set(0,-H*.33-.35,.05);arms[0].add(ln);arms[0].userData.hold=1}
   /* 12/26 얼굴: 눈·눈썹 */g.traverse(o=>{if(o.isMesh&&o.material===skin&&o.geometry.parameters&&o.geometry.parameters.radius>=.095&&!o.userData.face){o.userData.face=1;for(const sx of[-1,1]){const e=new THREE.Mesh(EYEG,blk);e.position.set(sx*.034,.012,.088);o.add(e);const b=new THREE.Mesh(BROWG,blk);b.position.set(sx*.036,.045,.086);b.rotation.z=-sx*.12;o.add(b)}}});
   g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.userData.noBatch=true}});G.add(g);return{g,legs,arms,old}};
  /* 12/26 서서 구경하는 무리: 부스 앞(물건 보는 사람)·무대 앞(공연 보는 사람), 살짝 몸을 흔듦 */
  {let i=100;const put=(x,z,ry)=>{const P=mk(i%3===0,i);P.g.position.set(x,0,z);P.g.rotation.y=ry;P.ph=r()*6;P.legs&&(P.legs[0].rotation.x=P.legs[1].rotation.x=0);STAND.push(P);i++};
   for(const[bx,bz,ry]of[[-53.6,-39.2,Math.PI],[-43.1,-39.2,Math.PI],[-32.6,-39.2,Math.PI],[-48.35,-31.8,0],[-37.85,-31.8,0],[-27.35,-31.8,0],[-53.6,-16.2,Math.PI],[-37.85,-16.2,Math.PI],[-43.1,-7.8,0],[-27.35,-7.8,0]]){const n=1+((bx*7|0)&1);for(let k=0;k<n;k++)put(bx-.5+k*.9+(r()-.5)*.3,bz+(r()-.5)*.4,ry+(r()-.5)*.5)}
   for(let k=0;k<12;k++)put(MX-6+(k%6)*2.2+(r()-.5)*.8,-33.6+Math.floor(k/6)*1.4+(r()-.5)*.5,Math.PI+(r()-.5)*.4)}
  /* 12/26 성안길 풍물패: 흰 옷·고깔, 북·장구·꽹과리를 들고 둥글게 돌며 들썩임, 둘레에 구경꾼 */
  {const FX=146,FZ=-4,RR=3.2;const red=M(0xc83a2a),blu=M(0x2a5ab8),ylw=M(0xe8c040),drumS=M(0xe8dcc0),drumB=M(0x8a2a20);
   for(let k=0;k<8;k++){const P=mk(true,3*k+1);const g=P.g;const hy=(g.children.find(o=>o.geometry&&o.geometry.type==='SphereGeometry'&&o.position.y>1.1)||{position:{y:1.36}}).position.y;const gk=new THREE.Mesh(new THREE.ConeGeometry(.115,.3,16,1,true),M(0xf4f0e6,{side:THREE.DoubleSide,roughness:.95}));gk.position.y=hy+.2;g.add(gk);for(let f=0;f<7;f++){const a=f/7*6.283,fl=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),[red,blu,ylw,M(0xe86aa0)][f%4]);fl.scale.y=.7;fl.position.set(Math.cos(a)*.1,hy+.08+(f%2)*.05,Math.sin(a)*.1);g.add(fl)}/* 12/26 고깔: 머리 위 흰 고깔+종이꽃(떠 있던 큰 원뿔 고침) */
    for(const c of[red,ylw,blu]){}const sash=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,4,12),[blu,red,ylw][k%3]);sash.rotation.x=Math.PI/2;sash.rotation.y=.6;sash.position.y=1.0;g.add(sash);
    let ins;if(k%4===0){ins=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.32,14),[drumS,drumB,drumS]);ins.rotation.x=Math.PI/2}else if(k%4===1){ins=new THREE.Group();for(const sx of[-1,1]){const h=new THREE.Mesh(new THREE.CylinderGeometry(.17,.12,.22,12),drumB);h.rotation.z=Math.PI/2;h.position.x=sx*.18;ins.add(h)}}else{ins=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.03,14),M(0xc8a050,{metalness:.8,roughness:.3}));ins.rotation.x=Math.PI/2}
    ins.position.set(0,.95,.25);g.add(ins);g.traverse(o=>{if(o.isMesh)o.userData.noBatch=true});FUNG.push({P,a:k/8*6.283,FX,FZ,RR})}
   for(let k=0;k<14;k++){const a2=k/14*6.283+.2,rr=RR+2.2+r()*.8;const P=mk(k%2===0,200+k);P.g.position.set(FX+Math.cos(a2)*rr,0,FZ+Math.sin(a2)*rr);P.g.rotation.y=Math.atan2(-Math.cos(a2),-Math.sin(a2));P.legs&&(P.legs[0].rotation.x=P.legs[1].rotation.x=0);P.ph=r()*6;STAND.push(P)}}
  const PATHS=[[[-53.5,62],[-53.5,-2],[-17,-14.5],[44,-14.5],[67,-4],[86,10],[67,26],[48,10],[44,-14.5],[-17,-14.5],[-53.5,-2]],[[5,-35],[38,-35],[38,-30],[5,-30]],[[146,-66],[146,66]],[[-20,66],[140,66]],[[-55,-35.5],[-19,-35.5],[-19,-12],[-55,-12]],[[DX-2,DZ+4],[DX+18,DZ+4],[DX+30,DZ+2.5],[DX+30,DZ-2.5],[DX+18,DZ-4],[DX-2,DZ-4]]];
  const plen=pp=>{let L=0;for(let i=1;i<pp.length;i++)L+=Math.hypot(pp[i][0]-pp[i-1][0],pp[i][1]-pp[i-1][1]);return L};
  let i=0;for(const[pi,cnt]of[[0,12],[1,5],[2,12],[3,6],[4,6],[5,7]]){const pp=PATHS[pi],L=plen(pp);for(let k=0;k<cnt;k++){const P=mk(i%2===0,i);P.path=pp;P.L=L;P.u=r()*L;P.v=(.9+r()*.5)*(r()<.5?1:-1);P.off=(r()-.5)*2.4;P.ph=r()*6;PEO.push(P);i++}}}
  const idleS=(d)=>{for(const P of STAND){P.ph+=d*1.2;P.g.rotation.z=Math.sin(P.ph)*.02;if(P.arms)for(const A of P.arms)if(!A.userData.hold)A.rotation.x=Math.sin(P.ph*.7)*.05}};
 const walkP=(P,d)=>{P.u=((P.u+P.v*d)%P.L+P.L)%P.L;let u=P.u,pp=P.path;for(let k=1;k<pp.length;k++){const dx=pp[k][0]-pp[k-1][0],dz=pp[k][1]-pp[k-1][1],l=Math.hypot(dx,dz);if(u<=l||k===pp.length-1){const t=Math.min(1,u/l),nx=-dz/l,nz=dx/l;P.g.position.set(pp[k-1][0]+dx*t+nx*P.off,0,pp[k-1][1]+dz*t+nz*P.off);P.g.rotation.y=Math.atan2(dx*Math.sign(P.v),dz*Math.sign(P.v));break}u-=l}P.ph+=d*Math.abs(P.v)*5;const sw=Math.sin(P.ph);if(P.legs){P.legs[0].rotation.x=sw*.45;P.legs[1].rotation.x=-sw*.45}else P.g.rotation.z=sw*.025;for(let k=0;k<P.arms.length;k++){const A=P.arms[k];A.rotation.x=A.userData.hold?-.5:(k?sw:-sw)*(P.old?.25:.4)}P.g.position.y=Math.abs(Math.sin(P.ph))*.03};
 /* ================= 밤(야행 18~23시가 기본): 빛이 실제로 비추게 몇 곳에 등(성능 위해 8개) ================= */
 let NL=null;const nightOn=()=>{if(NL||mini)return;NL=[];for(const[x,y,z,c,i,dd]of[[MX,2,MZ+5,0x8aa8ff,26,16],[MX,5.4,-39.5,0xfff0d0,40,18],[-37,4,-23,0xffc880,30,30],[67,6,10,0xffd890,26,26],[YX,4,YZ+5,0xffb070,18,14],[146,4,-30,0xffc070,22,34],[146,4,30,0xffc070,22,34],[DX,8,DZ+2,0xffe0b0,18,16],[DX+30,3.2,DZ,0xffc070,16,18],[DX+39,3.5,DZ,0xffb050,10,9],[146,3.2,136,0xffb060,22,16],[146,8.5,145,0xffd0a0,14,14],[146,3,149,0xffb060,14,14],[146,3.2,-164,0xffb060,18,14]]){const L=new THREE.PointLight(c,i,dd,1.6);L.position.set(x,y,z);G.add(L);NL.push(L)}};
 /* ---------- 나무: 공원 둘레 숲(항공사진 「나무 많음」 자리), 길과 마당은 비움 ---------- */
 if(!mini){const free=(x,z)=>!(x>-58&&x<-16&&z>-46&&z<-1)&&!(Math.abs(x+53.5)<5&&z>-2)&&!(z>-19&&z<-10&&x>-18&&x<46)&&!(x>44&&x<91&&z>-11&&z<59)&&!(x>3&&x<40&&z>-63&&z<-33)&&!(x>49&&x<77&&z>-47&&z<-21)&&!(Math.abs(x-PX0-3)<4&&z>-15&&z<23);
  const TL=[];for(let i=0;i<600&&TL.length<150;i++){const x=PX0+4+r()*(PX1-PX0-8),z=PZ0+4+r()*(PZ1-PZ0-8);if(!free(x,z))continue;if(TL.some(t=>Math.hypot(t[0]-x,t[2]-z)<6.5))continue;TL.push([x,0,z,1.1+r()*.6,2.6+r()*.8,[0x5e7a34,0x6e8a3a,0x55703a][i%3]])}
  plantBroad(G,TL,{solids})}

 let tt=0;const tick=(P,dt)=>{const d=dt||.016;tt+=d;if(NS&&NS.tick&&P)try{NS.tick(d,{x:P.x-146,y:P.y,z:P.z-109})}catch(e){}if(tt<10)DARK();/* LED 화면 천천히 흐름, 초롱 살랑 */for(let i=0;i<YH.lan.length;i++)YH.lan[i].rotation.z=Math.sin(tt*1.3+i*.7)*.06;
  /* 움직이는 그림: 1초에 열 번 다시 그림 */for(const A of ANIM){A.acc+=d;if(A.acc>.1){A.acc=0;A.draw(A.q,A.w,A.h,tt);A.t.needsUpdate=true}}if(!YH.gOpen&&tt>1){let n=0;G.traverse(o=>{if(o.isMesh&&/Oedaemun_Mat_Gate(01|Handle01)/.test(o.name)){o.getWorldPosition(_gv);if(Math.abs(_gv.x-YH.gx)<8&&Math.abs(_gv.z-YH.gz)<6){o.visible=false;n++}}});if(n)YH.gOpen=1}/* 12/26 청녕각 대문 문짝 열어 둠 */if(YH.bn)YH.bn.rotation.z=Math.sin(tt*1.3)*.05;if(YH.gq)YH.gq.opacity=.18+.06*Math.sin(tt*.9);if(YH.lm)YH.lm.emissiveIntensity=.6+.35*Math.sin(tt*2.4);if(ANIM.city){const nt=window.__WX&&window.__WX.night;ANIM.city.opacity=nt?.03+.02*Math.sin(tt*.35):.12+.05*Math.sin(tt*.35)}for(const P of PEO)walkP(P,d);idleS(d);if(CDG.t.length&&P){const dd=(P.x-DX)**2+(P.z-DZ)**2;if(!CDG.run&&!CDG.done&&dd<64){CDG.run=true;CDG.acc=-3.5;window.__HINT&&window.__HINT('셋째 쇠통(금빛 띠)에 글 393자가 새겨져 있어요. 962년 청주 사람 김예종이 돌림병을 물리치려 사촌형 희일과 함께 쇠통 서른 단, 높이 60자의 당간을 부어 세웠대요.',7000)}if(CDG.run){CDG.acc+=d;while(CDG.acc>.45&&CDG.k<10){CDG.acc-=.45;const[c,bd]=CDG.t[CDG.k++];c.material=CDG.im;bd.material=CDG.im;c.scale.setScalar(1.25);CDG.lt=tt}if(CDG.k>=10&&!CDG.done){CDG.done=true;CDG.run=false;window.__HINT&&window.__HINT('스무 단 위로 사라진 열 단이 다시 섰어요. 서른 단, 처음 세웠을 때의 철당간이에요.',6000)}}for(const[c]of CDG.t)if(c.scale.x>1)c.scale.setScalar(Math.max(1,c.scale.x-d*.8));if(CDG.bm)CDG.bm.emissiveIntensity=.7+.4*Math.sin(tt*2.2);if(CDG.done&&dd>1600){CDG.done=false;CDG.k=0;for(const[c,bd]of CDG.t){c.material=CDG.ghm;bd.material=CDG.ghm}}}if(SEONG.st.length&&P){SEONG.ht-=d;for(const S0 of SEONG.st){if(S0.got)continue;S0.sp.scale.setScalar(1.3+.35*Math.sin(tt*3+S0.x));if((P.x-S0.x)**2+(P.z-S0.z)**2<4.8){S0.got=true;S0.g.visible=false;SEONG.got++;window.__HINT&&window.__HINT(SEONG.got<8?`성돌을 찾았어요 (${SEONG.got}/8). 헐린 성돌은 하수구와 담장으로 흩어졌어요. 서쪽 성벽으로 가져가요.`:'성돌 여덟 개를 다 모았어요! 공원 서쪽, 빛 줄이 깔린 성벽으로 가 봐요.',5500)}}const dw=(P.x-(PX0+2.25))**2+(P.z-4)**2;if(!SEONG.done&&dw<100){if(SEONG.got>=8){SEONG.done=true;SEONG.fill.forEach((f,i)=>setTimeout(()=>{f.visible=true;SEONG.slots[i].visible=false},i*350));SEONG.t0=tt;window.__HINT&&window.__HINT('성벽이 다시 이어졌어요. 2013년 청주 시민들도 이렇게 성돌을 찾아 와 이 성벽을 쌓았어요.',7000)}else if(SEONG.ht<=0){SEONG.ht=12;window.__HINT&&window.__HINT(`성벽 빈자리가 여덟 개예요. 지금 성돌 ${SEONG.got}개, 성 안 곳곳 빛나는 돌을 더 찾아봐요.`,5000)}}if(SEONG.done&&SEONG.warm){const k=Math.min(1,(tt-SEONG.t0)/3);SEONG.warm.emissiveIntensity=k*(.25+.1*Math.sin(tt*2));SEONG.fill.forEach(f=>f.material.emissiveIntensity=k*.5)}}for(const F of FUNG){F.a+=d*.35;const g=F.P.g;g.position.set(F.FX+Math.cos(F.a)*F.RR,Math.abs(Math.sin(tt*6+F.a*3))*.12,F.FZ+Math.sin(F.a)*F.RR);g.rotation.y=Math.atan2(-Math.sin(F.a),Math.cos(F.a));if(F.P.arms)for(const A of F.P.arms)A.rotation.x=-.6+Math.sin(tt*8+F.a)*.35}for(let k=0;k<WISH.length;k+=1)WISH[k].rotation.z=Math.sin(tt*1.6+k)*.18;if(window.__WX&&window.__WX.night){nightOn();if(SHOPL.length&&SHOPL[0].emissiveIntensity===0){SHOPL[0].emissiveIntensity=1;SHOPL[0].opacity=.75;SHOPL[1].emissiveIntensity=1.5;if(SHOPL[2]){SHOPL[2].emissiveIntensity=1.4;SHOPL[3].opacity=1}}}};/* 늦게 붙는 지붕 부품도 어둡게 */
 const meta={quest:{t:'청주 야행 둘러보기',d:'망선루에서 남문까지, 시민이 지켜 낸 유산.',steps:[['망선루','망선루'],['읍성 성돌','성돌'],['성안 큰길','성안길'],['철당간','철당간'],['망선루 원래 자리','원래 자리'],['청남문','남문']]},
  title:'청주 야행',hint:'망선루, 압각수, 영문, 철당간을 둘러봐요.',
  nightLights:true,ibl:true,env:{noHills:true,plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:-50,z:60,lines:['청주 야행','중앙공원과 철당간']}},
  npc:[['science',[[14,-30],[30,-30],[30,-24],[14,-24]]],['painter',[[-46,-12],[-28,-12],[-28,-4],[-46,-4]]],['carpenter',[[140,10],[140,-10]]]],bounds:[-120,222,-178,272],level:()=>'청주 야행',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  mini:{S:1,ox:-25,oz:0,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#b8a888';g.fillRect(X(-120),Z(62),290*S,10*S);g.fillRect(X(140),Z(-75),12*S,150*S);g.fillStyle='#c0a890';g.fillRect(X(-57),Z(-45),40*S,43*S);g.fillStyle='#5a3a26';g.fillRect(X(MX-7),Z(MZ-4),14*S,8*S);g.fillRect(X(YX-5),Z(YZ-3),10*S,6*S);g.fillStyle='#d8b830';g.beginPath();g.arc(X(67),Z(10),6,0,7);g.fill();g.fillStyle='#333';g.fillRect(X(DX-2),Z(DZ-2),4,4)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:21.5,z:-24,yaw:Math.PI},size:{}},meta)}

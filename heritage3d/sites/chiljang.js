/* 안성 칠장사(2026-12-10 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   칠현산 기슭 절. 일곱 도둑이 혜소국사의 가르침으로 깨달아 나한이 되었다는 이야기에서 이름이 왔어요.
   어사 박문수가 과거 보러 가다 여기서 기도하고 급제했다는 이야기로 시험 보는 사람들이 많이 찾아요.
   들머리 철당간(쇠 깃대, 높이 약 11.5m) → 천왕문 → 돌 축대 위 대웅전 · 옆 나한전, 소나무 숲.
   놀이(새 방식): 일곱 나한 찾기 — 절 마당 곳곳에 숨은 작은 돌 나한 일곱을 직접 걸어가 찾아요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
export function buildChiljang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(636);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const TY=1.8;/* 축대 높이 */
 const H=(x,z)=>{const e=Math.max(0,-(z+22))+Math.max(0,Math.abs(x)-40)*.7;return e<=0?0:Math.min(50,e*e*.006+e*.3)+Math.sin(x*.06)*Math.sin(z*.05)*2.5*Math.min(1,e/30)};
 /* 땅 */{const g=new THREE.PlaneGeometry(380,340,120,110);g.rotateX(-Math.PI/2);g.translate(0,0,-20);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=p.getY(k);if(Math.abs(x)<26&&z>-22&&z<20)c.set(r()<.5?'#c4b89c':'#b8ac90');else if(Math.abs(x)<1.8&&z>=20&&z<70)c.set(r()<.5?'#bcae90':'#b2a486');else if(y<.3)c.set(r()<.5?'#5e7a3c':'#56723a');else{const f=Math.sin(x*.19)*Math.sin(z*.21);c.set(f>.3?'#34482a':'#3e5230')}c.offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 철당간: 돌 지주 두 개 + 쇠 통 마디 */{const ST=M(0x9a968a,{roughness:.95}),IR=M(0x4a3e36,{metalness:.5,roughness:.6});const X=-5,Z=46;for(const sx of[-.45,.45]){const p=new THREE.Mesh(new THREE.BoxGeometry(.4,3.2,.9),ST);p.position.set(X+sx,1.6,Z);G.add(p)}const bs=new THREE.Mesh(new THREE.BoxGeometry(1.6,.4,1.6),ST);bs.position.set(X,.2,Z);G.add(bs);for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.21,.22,.78,12),IR);c.position.set(X,.5+i*.8+.39,Z);G.add(c);const rg=new THREE.Mesh(new THREE.TorusGeometry(.22,.03,6,14),IR);rg.rotation.x=Math.PI/2;rg.position.set(X,.5+i*.8,Z);G.add(rg)}solids.push({cx:X,cz:Z,r:.9,y0:0,y1:12});cam.push(bs)}
 /* 천왕문 */G.add(buildHall({x:0,z:20,ry:0,W:9,D:4.6,nx:3,nz:1,FY:.5,PH:3.4,roof:'gable',name:'天王門',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'wall',right:'wall',solids,light:false,roofScale:1}).group);
 /* 축대 + 돌계단 */{const ST=M(0x9a948a,{roughness:.95});const t=new THREE.Mesh(new THREE.BoxGeometry(40,TY,16),ST);t.position.set(0,TY/2,-14);G.add(t);const n=5;for(let i=0;i<n;i++){const h=TY/n*(i+1);const s=new THREE.Mesh(new THREE.BoxGeometry(4,h,.5),M(0xaaa49a));s.position.set(0,h/2,-3.75-i*.5);G.add(s)}}
 /* 대웅전 · 나한전 */G.add(buildHall({x:0,z:-15,ry:0,W:13.2,D:8.4,nx:3,nz:2,FY:TY+.9,PH:4.2,roof:'gable',name:'大雄殿',pillar:0x9a3a26,bracket:'dapo',front:'door',solids,light:false,roofScale:1}).group);
 G.add(buildHall({x:15.5,z:-12,ry:-Math.PI/2*.2,W:6.4,D:4.4,nx:3,nz:1,FY:TY+.6,PH:3,roof:'gable',name:'羅漢殿',pillar:0x9a3a26,bracket:'ik',front:'door',solids,light:false,roofScale:1}).group);
 /* 요사채(아래 마당 왼쪽) */G.add(buildHall({x:-17,z:6,ry:Math.PI/2,W:10,D:5,nx:4,nz:1,FY:.6,PH:3,roof:'gable',name:'',pillar:0x7a4a2e,bracket:'ik',front:'door',solids,light:false,roofScale:1}).group);
 /* 숨은 돌 나한 일곱 */const RH=[[-22,14],[21,9],[-9,-4.2],[18,-20],[-14,-19],[8,30],[-24,-2]];const RHM=[],GL=[];let found=new Set();{const ST=M(0x9a9688,{roughness:.9});const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const gr=q.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,240,180,1)');gr.addColorStop(1,'rgba(255,220,140,0)');q.fillStyle=gr;q.fillRect(0,0,64,64);const gt=new THREE.CanvasTexture(c);
  RH.forEach(([x,z],i)=>{const y=(Math.abs(x)<20&&z<-6&&z>-22)?TY:0;const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.4),ST);b.position.y=.06;g.add(b);const bd=new THREE.Mesh(new THREE.LatheGeometry([[.001,0],[.24,0],[.25,.12],[.2,.36],[.13,.5],[.001,.52]].map(([a,h])=>new THREE.Vector2(a,h)),12),ST);bd.position.y=.12;g.add(bd);const hd=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),ST);hd.position.y=.72;g.add(hd);g.position.set(x,y,z);g.rotation.y=r()*6;G.add(g);RHM.push(g);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0}));s.position.set(x,y+1.2,z);s.scale.setScalar(.9);G.add(s);GL.push(s)})}
 /* 소나무 숲 */if(!mini){const N=1500;const TRK=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.45,1,5),M(0x5a3e2c),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<N;i++){const x=-170+r()*340,z=-190+r()*300;if(Math.abs(x)<30&&z>-26&&z<26)continue;if(Math.abs(x)<9&&z>=26)continue;const y=H(x,z);const h=5+r()*4,s=3.6+r()*2.2;o.position.set(x,y+h/2-.6,z);o.rotation.set(0,0,0);o.scale.set(1,h,1);o.updateMatrix();TRK.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.1,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.25,s*.9,s*1.2);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set(r()<.6?'#2f4826':'#3a5430');c.offsetHSL(0,0,(r()-.5)*.06);FO.setColorAt(n,c);n++}TRK.count=FO.count=n;G.add(TRK,FO)}
 let run=false,T0=0;
 window.__CJSFIND=()=>{run=true;found=new Set();T0=performance.now();RHM.forEach(g=>g.scale.setScalar(1));try{window.__H3.ctx().say('절 마당 곳곳에 돌 나한 일곱이 숨어 있어요. 빛나는 곳으로 걸어가 찾아요!',3)}catch(e){}};
 const tick=(P,dt)=>{const t=performance.now()/1000;GL.forEach((s,i)=>{s.material.opacity=run&&!found.has(i)?.55+.35*Math.sin(t*3+i):0});if(!run||!P)return;
  RH.forEach(([x,z],i)=>{if(found.has(i))return;if(Math.hypot(P.x-x,P.z-z)<1.8){found.add(i);RHM[i].scale.setScalar(1.15);try{window.__H3.ctx().say(found.size<7?`나한을 찾았어요! (${found.size}/7)`:'일곱 나한을 다 찾았어요!',1.8)}catch(e){}}});
  if(found.size>=7){run=false;try{window.__H3.ctx().say('일곱 도둑이 깨달아 나한이 되었다고 해서 칠장사예요!',5);window.__H3.ctx().done('chiljang_find',100,'일곱 나한 찾기')}catch(e){}}};
 window.__CJSPOS=RH;
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(3.4,30,2.6,'칠장사','일곱 도둑이 나한이 되었다는 이야기가 깃든 절이에요.');
 sp(-3,42,2.2,'일곱 나한 찾기','절 마당에 숨은 돌 나한 일곱을 찾아 봐요.');
 sp(-1.6,46,2,'철당간','쇠 통을 이어 세운 높은 깃대예요.');
 sp(12,38,2.2,'발굴 탐지 자리','절 들머리 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'쇠 당간 고리',h:'당간 쇠 통을 묶던 고리 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.04,.01,6,14),M(0x4a3e36,{metalness:.5})))})},
  {n:'기와 조각',h:'절 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.08,10,1,true,0,Math.PI),M(0x4a4a4e,{side:THREE.DoubleSide})))})},
  {n:'붓 대롱',h:'과거 보러 가던 선비의 붓대 같아요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.12,8),M(0x9a8a5a));m.rotation.z=Math.PI/2;g.add(m)})},
  {n:'염주 알',h:'스님이 돌리던 나무 염주 알이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.012,10,8),M(0x6a4a2a)))})}];
 window.__CJSDIG=()=>{const X=12,Z=38;window.__DETECT&&window.__DETECT({key:'chiljang_dig',title:'절 들머리 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+.5],[X-1,Z+1],[X+1,Z-.5],[X+3,Z+1],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'어사 박문수도 이 절에서 기도하고 과거에 붙었대요.'})};
 const meta={quest:{t:'일곱 나한',d:'절, 나한, 철당간.',steps:[['칠장사','칠장사'],['일곱 나한 찾기','일곱 나한 찾기'],['철당간','철당간']]},
  title:'안성 칠장사',hint:'빛나는 곳으로 걸어가 돌 나한을 찾아요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:5,z:56,lines:['칠장사','안성']}},
  npc:[['science',[[6,34],[7,34],[7,35],[6,35]]]],bounds:[-28,28,-24,62],level:()=>'칠장사',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(Math.abs(x)<20&&z<-6&&z>-22)return TY;if(Math.abs(x)<2&&z>=-6&&z<-3.5)return TY*(1-(z+6)/2.5);return Math.max(.02,H(x,z))},
  mini:{S:3,ox:0,oz:18,draw(g,X,Z,S){g.fillStyle='#56723a';g.fillRect(0,0,300,300);g.fillStyle='#c4b89c';g.fillRect(X(-26),Z(-22),52*S,42*S);g.fillStyle='#bcae90';g.fillRect(X(-1.8),Z(20),3.6*S,50*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:58,yaw:Math.PI},size:{}},meta)}

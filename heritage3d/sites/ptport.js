/* 평택항 자동차 부두·서해대교(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   평택항은 우리나라에서 자동차를 가장 많이 실어 내보내는 항구예요. 넓은 부두에 수출 차가 줄지어 서 있고,
   빌딩만 한 자동차 운반선이 뒤 문을 내려 차를 실어요. 건너편엔 평택과 당진을 잇는 사장교 서해대교(길이 7.3km, 주탑 182m)가 보여요.
   크기는 화면에 맞게 줄였어요(배 길이 약 120m, 주탑 약 80m).
   놀이(새 방식): 수출 자동차 싣기 — 부두의 새 차들이 경사로를 타고 운반선 안으로 줄지어 들어가요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildPtport(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1986);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const WY=-2,QZ=-40;/* 부두 끝 z */
 const H=(x,z)=>{if(z>QZ)return 0;let y=WY-4;if(z<-360)y=Math.min(30,WY-4+(-360-z)*.4+Math.sin(x*.02)*6);return y};
 {const g=new THREE.PlaneGeometry(900,700,120,120);g.rotateX(-Math.PI/2);g.translate(0,0,-250);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const y=p.getY(k);c.set(y>-.1?'#8a8a86':(y>WY?'#4a5a3a':'#3a5a2e')).offsetHSL(0,0,(r()-.5)*.03);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(585,96),M(0x3a5e6a,{roughness:.08,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,WY,0);G.add(w)}
 /* 부두 선 표시 */for(let x=-140;x<=140;x+=6){const l=new THREE.Mesh(new THREE.PlaneGeometry(.2,5),M(0xe8e4dc));l.rotation.x=-Math.PI/2;l.position.set(x,.02,-10);G.add(l);const l2=l.clone();l2.position.z=-22;G.add(l2)}
 const CARC=[0xe8e8e4,0x2a2a2e,0x9a9ea4,0xb8302a,0x2a4a8a,0xd8d4cc,0x5a5e62];
 const carGeo=(()=>{const s=new THREE.Shape();s.moveTo(-2.3,0);s.lineTo(2.3,0);s.lineTo(2.3,.7);s.lineTo(1.4,.8);s.lineTo(.8,1.4);s.lineTo(-1.1,1.4);s.lineTo(-1.9,.85);s.lineTo(-2.3,.8);s.lineTo(-2.3,0);const g=new THREE.ExtrudeGeometry(s,{depth:1.8,bevelEnabled:false});g.translate(0,.25,-.9);return g})();
 /* 줄지어 선 수출 차 */{const N=mini?0:420;const C=new THREE.InstancedMesh(carGeo,M(0xffffff,{roughness:.3,metalness:.5}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let row=0;row<6&&n<N;row++)for(let i=0;i<70&&n<N;i++){const x=-140+i*4;if(x>-50&&x<40&&row<2)continue;if(x>-52&&x<-36)continue;o.position.set(x+(row%2)*1,0,-6-row*5.2-(row>=3?6:0));o.rotation.y=Math.PI/2;o.updateMatrix();C.setMatrixAt(n,o.matrix);c.set(CARC[Math.floor(r()*CARC.length)]);C.setColorAt(n++,c)}C.count=n;G.add(C)}
 /* 자동차 운반선: 상자 모양 높은 선체(Extrude) */const SX=10,SZ=QZ-14,SL=120,SH=30,SW=24;{const s=new THREE.Shape();s.moveTo(-SL/2,-SW/2);s.lineTo(SL/2-12,-SW/2);s.quadraticCurveTo(SL/2,-SW/2,SL/2+2,0);s.quadraticCurveTo(SL/2,SW/2,SL/2-12,SW/2);s.lineTo(-SL/2,SW/2);s.lineTo(-SL/2,-SW/2);const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:SH,bevelEnabled:false}),M(0xc4d0d8,{roughness:.35,metalness:.25}));hull.rotation.x=-Math.PI/2;hull.position.set(SX,WY-6,SZ);G.add(hull);const bot=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:7,bevelEnabled:false}),M(0x2a3a6a,{roughness:.5}));bot.rotation.x=-Math.PI/2;bot.scale.set(1.003,1.003,1);bot.position.set(SX,WY-6.2,SZ);G.add(bot);const red=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:3,bevelEnabled:false}),M(0xa8342a));red.rotation.x=-Math.PI/2;red.scale.set(1.006,1.006,1);red.position.set(SX,WY-6.4,SZ);G.add(red);
  const c=document.createElement('canvas');c.width=1024;c.height=128;const q=c.getContext('2d');q.fillStyle='#e4e2dc';q.fillRect(0,0,1024,128);q.fillStyle='#2a3a6a';q.font='bold 86px sans-serif';q.textAlign='center';q.fillText('PYEONGTAEK  CAR  CARRIER',512,96);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const nm=new THREE.Mesh(new THREE.PlaneGeometry(80,7),new THREE.MeshBasicMaterial({map:t}));nm.position.set(SX,WY+16,SZ+SW/2+.05);G.add(nm);
  const br=new THREE.Mesh(new THREE.BoxGeometry(8,4,SW+2),M(0x3a4a6a,{roughness:.3,metalness:.4}));br.position.set(SX+SL/2-16,WY+SH-4,SZ);G.add(br);const fn=new THREE.Mesh(new THREE.BoxGeometry(5,6,4),M(0x2a3a6a));fn.position.set(SX-SL/2+10,WY+SH-3,SZ);G.add(fn)}
 /* 뒤 문 경사로: 배 꽁무니(좌) → 부두 */const RAMP_TOP=new THREE.Vector3(SX-SL/2+6,WY+4,SZ+SW/2),RAMP_BOT=new THREE.Vector3(SX-SL/2+6,0,QZ+14);{const L=RAMP_TOP.distanceTo(RAMP_BOT);const rp=new THREE.Mesh(new THREE.BoxGeometry(9,.5,L),M(0x5a5e62,{metalness:.5,roughness:.5}));rp.position.copy(RAMP_TOP).add(RAMP_BOT).multiplyScalar(.5);rp.lookAt(RAMP_BOT);G.add(rp);const dr=new THREE.Mesh(new THREE.PlaneGeometry(9,7),M(0x1a1a1e));dr.position.set(RAMP_TOP.x,RAMP_TOP.y+3.5,SZ+SW/2+.06);G.add(dr)}
 /* 서해대교: 멀리 z=BZ, 사장교 H형 주탑 둘 + 부채꼴 줄 */const BZ=-300,DK=24,TT=80;{const GR=M(0xc8ccd0,{roughness:.5});const dk=new THREE.Mesh(new THREE.BoxGeometry(1000,2.2,12),M(0x7a7e84));dk.position.set(0,DK,BZ);G.add(dk);for(const tx of[-110,110]){for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(1.6,2.2,TT-WY,4),GR);l.rotation.y=Math.PI/4;l.position.set(tx,(TT+WY)/2,BZ+s*8);G.add(l)}for(const y of[DK-3,TT-6]){const b=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,16,4),GR);b.rotation.set(Math.PI/2,Math.PI/4,0);b.position.set(tx,y,BZ);G.add(b)}
   const cab=M(0xe8e4dc,{metalness:.4,roughness:.4});for(const s of[-1,1])for(let k=1;k<=11;k++)for(const dir of[-1,1]){const a=new THREE.Vector3(tx,TT-8-k*1.6+8,BZ+s*7);const b=new THREE.Vector3(tx+dir*k*9.5,DK+1,BZ+s*6);const L=a.distanceTo(b);const c=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,L,4),cab);c.position.copy(a).add(b).multiplyScalar(.5);c.lookAt(b);c.rotateX(Math.PI/2);G.add(c)}}
  for(let x=-480;x<=480;x+=60){if(Math.abs(Math.abs(x)-110)<30)continue;const p=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2.2,DK-WY,6),GR);p.position.set(x,(DK+WY)/2,BZ);G.add(p)}}
 /* 놀이: 차 여섯 대가 줄지어 경사로로 */const PC=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(carGeo,M([0xb8302a,0x2a4a8a,0xe8e8e4,0x2a2a2e,0x9a9ea4,0xd8a020][i],{roughness:.3,metalness:.5}));m.userData.p0=new THREE.Vector3(-10+i*6,0,-12);m.position.copy(m.userData.p0);m.rotation.y=Math.PI/2;G.add(m);PC.push(m)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=15;
 const route=(i,u)=>{/* 제자리 → 경사로 아래 → 꼭대기(배 안) */const a=PC[i].userData.p0,b=RAMP_BOT.clone(),c=RAMP_TOP.clone().add(new THREE.Vector3(0,0,-8));if(u<.45){const k=u/.45;const p=a.clone().lerp(new THREE.Vector3(b.x,0,a.z),k);return p}if(u<.6){const k=(u-.45)/.15;return new THREE.Vector3(b.x,0,a.z+(b.z-a.z)*k)}const k=(u-.6)/.4;return b.clone().lerp(c,k)};
 window.__PTPLOAD=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;PC.forEach(m=>{m.visible=true;m.position.copy(m.userData.p0);m.rotation.y=Math.PI/2});try{window.__H3.ctx().say('새 차들이 배에 탈 차례예요. 한 대씩 출발!',2.2)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);PC.forEach((m,i)=>{const u=(st-.6-i*1.5)/4;if(u<0)return;if(u>=1){m.visible=false;return}const p=route(i,u),q=route(i,Math.min(1,u+.01));m.position.copy(p);const d=q.clone().sub(p);if(d.lengthSq()>1e-6){m.rotation.y=Math.atan2(d.x,d.z)-Math.PI/2;m.rotation.z=u>.6?Math.atan2(d.y,Math.hypot(d.x,d.z)):0}});
  if(st>5&&said<1){said=1;try{window.__H3.ctx().say('이 배 한 척에 차가 6,000대도 넘게 들어가요!',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('다 실었어요! 평택항은 우리나라에서 자동차를 가장 많이 내보내는 항구예요.',5);window.__H3.ctx().done('ptport_load',100,'수출 자동차 싣기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-6,4,2.6,'평택항','자동차를 가장 많이 내보내는 항구예요.');
 sp(6,4,2.6,'수출 자동차 싣기','새 차를 운반선에 실어요.');
 sp(-20,2,2.4,'서해대교','평택과 당진을 잇는 바다 위 다리예요.');
 sp(20,6,2.2,'발굴 탐지 자리','부두 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개 껍데기',h:'옛 갯벌 사람들이 먹던 조개 껍데기예요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0xc8b8a0));m.scale.set(1,.3,.8);g.add(m)})},
  {n:'그물추',h:'고기잡이 그물에 달던 흙 그물추예요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.06,10),M(0x8a6a4a));g.add(m)})},
  {n:'백자 조각',h:'옛 포구로 오가던 백자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.04,12,1,true,0,2),M(0xe8e4d8,{side:THREE.DoubleSide,roughness:.3})))})},
  {n:'엽전',h:'포구 장터에서 쓰던 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})}];
 window.__PTPDIG=()=>{const X=20,Z=6;window.__DETECT&&window.__DETECT({key:'ptport_dig',title:'부두 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'평택 바닷가는 옛날 아산만 포구로 배가 드나들던 곳이에요.'})};
 const meta={quest:{t:'차 싣는 항구',d:'항구, 대교, 운반선.',steps:[['평택항','평택항'],['서해대교','서해대교'],['수출 자동차 싣기','수출 자동차 싣기']]},
  title:'평택항 자동차 부두·서해대교',hint:'부두 앞에서 차를 배에 실어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-8,sign:{x:-28,z:8,lines:['평택항','평택']}},
  npc:[['science',[[3,6],[4,6],[4,7],[3,7]]]],bounds:[-30,30,0,14],level:()=>'평택항',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:.35,ox:0,oz:-120,draw(g,X,Z,S){g.fillStyle='#3a5e6a';g.fillRect(0,0,300,300);g.fillStyle='#8a8a86';g.fillRect(0,Z(QZ),300,300);g.fillStyle='#e4e2dc';g.fillRect(X(SX-SL/2),Z(SZ+SW/2),SL*S,SW*S);g.strokeStyle='#c8ccd0';g.lineWidth=3;g.beginPath();g.moveTo(0,Z(BZ));g.lineTo(300,Z(BZ));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:10,yaw:Math.PI},size:{}},meta)}

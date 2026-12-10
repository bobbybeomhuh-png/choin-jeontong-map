/* 포항 스페이스워크(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   환호공원 언덕 위, 롤러코스터처럼 휘감긴 은빛 철제 계단 조형물. 길이 333m, 계단 717개를 직접 걸어 올라요.
   가장 높은 곳은 땅에서 약 25m이고, 한가운데 한 바퀴 도는 고리(걸을 수 없음)가 있어요. 언덕 아래로 영일만 바다가 보여요.
   크기는 실제와 비슷하게(가로 약 60m, 세로 약 57m, 높이 약 25m).
   놀이(새 방식): 스페이스워크 걷기 — 휘감긴 계단을 따라 하늘로 걸어 올라가요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildSpacewalk(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2021);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const SEA=-62;const CZ=-42;
 const H=(x,z)=>{const d=Math.hypot(x*.9,z-CZ+6);let y=0;if(d>48){const e=d-48;y=-Math.min(-SEA+4,Math.pow(e,1.2)*.55)}if(z>30)y=Math.max(y,(z-30)*.3);/* 12/10: 언덕 꼭대기가 z 0에서 끝나 입구 길·안내판·시작 자리(z 0~8)가 비탈 아래로 꺼짐 → 길 폭만큼 z 8까지 평평, 그 뒤 완만히 */if(Math.abs(x)<14&&z<20){const k=Math.min(1,(14-Math.abs(x))/4),t=-Math.max(0,z-8)*.6;y+=(Math.max(y,t)-y)*k}return y+Math.sin(x*.06+z*.05)*.4*Math.min(1,Math.max(0,d-48)/10)};
 {const g=new THREE.PlaneGeometry(900,900,200,200);g.rotateX(-Math.PI/2);g.translate(0,0,-250);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const y=p.getY(k);c.set(y>-.5?(r()<.5?'#6a8a40':'#5e8038'):(y<SEA+2?'#b8aa88':(r()<.5?'#4a6a30':'#3e5e2a'))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(584,96),M(0x3a6a82,{roughness:.07,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,SEA,0);G.add(w)}
 /* 산책로(조형물 둘레 고리 길) */{const rd=new THREE.Mesh(new THREE.RingGeometry(34,37,64),M(0xb0a68e,{roughness:1}));rd.rotation.x=-Math.PI/2;rd.position.set(0,.03,CZ);G.add(rd);const p2=new THREE.Mesh(new THREE.PlaneGeometry(3,18),M(0xb0a68e,{roughness:1}));p2.rotation.x=-Math.PI/2;p2.position.set(0,.03,CZ+41);G.add(p2)}
 /* 트랙 곡선(가로 60·세로 57·높이 25) */const P=[[-30,0,26],[-24,2.5,28],[-12,5.5,28],[0,8,26],[13,10.5,22],[24,13,13],[29,15.5,0],[25,17.5,-14],[14,19.5,-24],[0,21,-27],[-14,22,-23],[-24,22.5,-12],[-26,22,2],[-18,21,12],[-6,20.5,14],[4,20,10],
  [9,19.5,4],[12,22,1],[13.5,26,0],[12,30,-1],[8,31.5,-1.5],[4,30,-2],[2.5,26,-2.5],[4,22,-3],[9,19.5,-4],[16,20,-8],[22,23,-14],[24,25,-20]].map(([x,y,z])=>new THREE.Vector3(x,y+1.2,z+CZ));
 const CUR=new THREE.CatmullRomCurve3(P,false,'catmullrom',.4);const LOOP0=16/27,LOOP1=24/27;
 const STEEL=M(0x9aa4ae,{metalness:.75,roughness:.3});
 {const N=mini?120:720;const step=new THREE.InstancedMesh(new THREE.BoxGeometry(1.4,.06,.26),STEEL,N);const o=new THREE.Object3D();const up=new THREE.Vector3(0,1,0);const side=new THREE.Vector3();const tmp=new THREE.Matrix4();for(let i=0;i<N;i++){const u=i/(N-1);const p=CUR.getPointAt(u),t=CUR.getTangentAt(u);side.crossVectors(t,up).normalize();if(side.lengthSq()<.1)side.set(1,0,0);const nrm=new THREE.Vector3().crossVectors(side,t).normalize();tmp.makeBasis(side,nrm,t.clone().negate());o.quaternion.setFromRotationMatrix(tmp);o.position.copy(p);o.scale.set(1,1,1);o.updateMatrix();step.setMatrixAt(i,o.matrix)}G.add(step);
  /* 양옆 난간·옆판(관) */const off=(sgn,dy,rad)=>{const pts=[];for(let i=0;i<=260;i++){const u=i/260;const p=CUR.getPointAt(u),t=CUR.getTangentAt(u);side.crossVectors(t,up).normalize();if(side.lengthSq()<.1)side.set(1,0,0);const nrm=new THREE.Vector3().crossVectors(side,t).normalize();pts.push(p.clone().addScaledVector(side,sgn*.72).addScaledVector(nrm,dy))}return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),520,rad,6),STEEL)};for(const s of[-1,1]){G.add(off(s,-.12,.16));G.add(off(s,1.05,.045));G.add(off(s,.55,.025))}}
 /* 기둥: 몇 군데만(실제처럼 기둥이 적음) */for(const u of[.08,.2,.33,.47,.63,.86,.97]){const p=CUR.getPointAt(u);const h=p.y-.2;const c=new THREE.Mesh(new THREE.CylinderGeometry(.32,.4,h,10),STEEL);c.position.set(p.x,h/2,p.z);G.add(c);solids.push({cx:p.x,cz:p.z,r:.5,y0:0,y1:h})}
 /* 공원 나무 */{const N=mini?0:1400;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.24,1,6),M(0x5a4636),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<30000&&n<N;i++){const x=-260+r()*520,z=-300+r()*360;const d=Math.hypot(x,z-CZ);if(d<40||Math.abs(x)<6&&z>CZ&&z<14)continue;if(z<CZ+12&&d<78)continue;if(Math.hypot(x,z)<14)continue;const y=H(x,z);if(y<SEA+3)continue;const h=2.5+r()*2.5,s=2+r()*1.4;o.position.set(x,y+h/2,z);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.6,z);o.scale.set(s*1.1,s,s*1.1);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x3a6a2c,0x4a7a34,0x6a7a30][Math.floor(r()*3)]);FO.setColorAt(n++,c)}TR.count=FO.count=n;G.add(TR,FO)}
 /* 바다 쪽 언덕 끝 낮은 덤불(전망은 트이게) */if(!mini){const N=900;const FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<N;i++){const x=-120+r()*240,z=CZ+12-r()*120;const d=Math.hypot(x,z-CZ);if(d<42||d>80)continue;if(Math.hypot(x,z)<14)continue;const y=H(x,z);if(y<SEA+3)continue;const s=1.6+r()*1.2;o.position.set(x,y+s*.3,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.5,s*.6,s*1.3);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set(r()<.6?'#3e5a2c':'#56602e');c.offsetHSL(0,0,(r()-.5)*.06);FO.setColorAt(n,c);n++}FO.count=n;G.add(FO)}/* 멀리 바닷가 도시(낮은 건물 줄) */{const N=mini?0:160;const B=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:.8}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<N;i++){const a=-.9+r()*1.8,d=140+r()*70;const x=Math.sin(a)*d,z=CZ-Math.cos(a)*d*.9;const y=H(x,z);if(y<SEA+.5||y>-20)continue;const w=6+r()*8,h=6+r()*30;o.position.set(x,y+h/2,z);o.scale.set(w,h,w*.8);o.updateMatrix();B.setMatrixAt(n,o.matrix);c.set([0xb8bcc0,0xa8a49c,0xc0b8a8,0x9aa4ac][Math.floor(r()*4)]);B.setColorAt(n++,c)}B.count=n;G.add(B)}
 /* 놀이: 걷는 사람 */const WK=new THREE.Group();{const b=new THREE.Mesh(new THREE.CapsuleGeometry(.2,.6,4,8),M(0xd8543a));b.position.y=.75;WK.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),M(0xf0d0b0));h.position.y=1.35;WK.add(h);for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.4,4,6),M(0x2a3a5a));l.position.set(s*.1,.28,0);WK.add(l);WK.userData['l'+s]=l}WK.visible=false;G.add(WK)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=18;
 window.__SPWWALK=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;WK.visible=true;try{window.__H3.ctx().say('계단 717개, 하늘 길을 걸어 볼까요? 출발!',2.4)}catch(e){}};
 const tick=(P2,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(LOOP0-.01,st/15*(LOOP0-.01));const p=CUR.getPointAt(u),q=CUR.getPointAt(Math.min(1,u+.003));WK.position.set(p.x,p.y+.03,p.z);WK.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);const sw=Math.sin(st*9)*.4;WK.userData['l-1'].rotation.x=sw;WK.userData['l1'].rotation.x=-sw;
  if(st>6&&said<1){said=1;try{window.__H3.ctx().say('꽤 높아요! 발아래로 영일만 바다가 보여요.',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;WK.visible=false;try{window.__H3.ctx().say('꼭대기 고리 앞까지 왔어요! 고리는 걸을 수 없는 구간이라 여기서 내려가요.',5);window.__H3.ctx().done('spacewalk_walk',100,'스페이스워크 걷기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-4,0,2.6,'스페이스워크','롤러코스터처럼 생긴 걷는 계단이에요.');
 sp(5,0,2.4,'스페이스워크 걷기','휘감긴 계단을 따라 걸어 올라가요.');
 sp(-14,-6,2.4,'영일만','언덕 아래 포항 바다예요.');
 sp(12,-6,2.2,'발굴 탐지 자리','언덕 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'쇠못',h:'옛 대장간에서 만든 쇠못이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.006,.002,.1,6),M(0x5a4a3a,{metalness:.6})))})},
  {n:'토기 조각',h:'영일만 옛 마을의 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.05,12,1,true,0,2),M(0x6a5a4a,{side:THREE.DoubleSide})))})},
  {n:'조개 껍데기',h:'바닷가 사람들이 먹던 조개 껍데기예요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0xc8b8a0));m.scale.set(1,.3,.8);g.add(m)})},
  {n:'엽전',h:'포구 장터에서 쓰던 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})}];
 window.__SPWDIG=()=>{const X=12,Z=-6;window.__DETECT&&window.__DETECT({key:'spacewalk_dig',title:'언덕 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'포항 영일만은 해와 달 이야기 연오랑 세오녀가 떠난 바다예요.'})};
 const meta={quest:{t:'하늘 계단',d:'조형물, 바다, 걷기.',steps:[['스페이스워크','스페이스워크'],['영일만','영일만'],['스페이스워크 걷기','스페이스워크 걷기']]},
  title:'포항 스페이스워크',hint:'은빛 계단 아래로 가까이 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-70,sign:{x:-8,z:4,lines:['스페이스워크','포항']}},
  npc:[['science',[[2,2],[3,2],[3,3],[2,3]]]],bounds:[-30,30,-75,8],level:()=>'스페이스워크',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:2,ox:0,oz:-35,draw(g,X,Z,S){g.fillStyle='#5e8038';g.fillRect(0,0,300,300);g.strokeStyle='#9aa4ae';g.lineWidth=3;g.beginPath();P.forEach((p,i)=>i?g.lineTo(X(p.x),Z(p.z)):g.moveTo(X(p.x),Z(p.z)));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:-7,yaw:Math.PI},startCam:{p:-.3,d:9},size:{}},meta)}

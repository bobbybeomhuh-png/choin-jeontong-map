/* 거창 우두산 Y자형 출렁다리(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   우두산 세 봉우리를 하나로 잇는 우리나라 첫 Y자 모양 출렁다리(세 갈래 길이 합쳐 약 109m, 계곡 바닥에서 약 60m 높이).
   가운데 기둥 없이 세 갈래가 공중 한가운데에서 만나요. 둘레는 바위 봉우리와 소나무 숲, 아래엔 계곡이 흘러요.
   크기는 실제와 비슷하게(갈래마다 약 38m, 높이 약 60m).
   놀이(새 방식): 세 갈래 다리 건너기 — 한 봉우리에서 출발해 가운데서 길을 골라 다른 봉우리로 건너가요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildGcybridge(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2020);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const C=new THREE.Vector3(0,0,-40);const ARM=38,DEEP=60;
 const DIRS=[Math.PI/2,Math.PI/2+Math.PI*2/3,Math.PI/2-Math.PI*2/3].map(a=>new THREE.Vector2(Math.cos(a),Math.sin(a)));/* 0번 갈래 = 출발(+z쪽) */
 const nz=(x,z)=>Math.sin(x*.07+z*.05)*3+Math.sin(x*.15-z*.11)*1.5;
 const H=(x,z)=>{const dx=x-C.x,dz=z-C.z;const d=Math.hypot(dx,dz);let ridge=0;for(const v of DIRS){const al=(dx*v.x+dz*v.y)/Math.max(d,.001);ridge=Math.max(ridge,Math.pow(Math.max(0,al),6))}const rim=ARM+4;let y;if(d<rim){const u=Math.max(0,d-8)/(rim-8);y=-DEEP*(1-Math.pow(u,1.6)*(.25+.75*ridge))}else y=-DEEP*(1-(.25+.75*ridge))*Math.max(0,1-(d-rim)/30);y+=nz(x,z)*(d<rim?1:.6);if(d>rim+30)y=Math.max(y,(d-rim-30)*.3+nz(x,z));if(Math.hypot(x,z+40-ARM-4)<10)y=Math.max(y,0);return Math.min(y,40)};
 {const g=new THREE.PlaneGeometry(420,420,200,200);g.rotateX(-Math.PI/2);g.translate(0,0,-40);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const n=g.attributes.normal,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const y=p.getY(k),ny=n.getY(k);c.set(ny<.62?(r()<.5?'#8a8478':'#7a756a'):(y<-DEEP+4?'#6a7a5a':(r()<.5?'#3e5e2c':'#4a6a32'))).offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 계곡 물 */{const w=new THREE.Mesh(new THREE.CircleGeometry(9,32),M(0x5a8a8a,{roughness:.05,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(C.x,-DEEP+.6,C.z);w.scale.set(1,2.4,1);w.rotation.z=.6;G.add(w)}
 /* 소나무 숲(둥근 갓) */{const N=mini?0:4200;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.24,1,6),M(0x6a4a34),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<40000&&n<N;i++){const x=-200+r()*400,z=-240+r()*400;const y=H(x,z);if(Math.hypot(x,z-4)<14)continue;/* 12/10: 카메라 뒤 숲 갓이 첫 화면 위를 덮음 → 시작 자리 뒤 카메라 길 비움 */if(Math.abs(x)<9&&z>4&&z<34)continue;const d=Math.hypot(x-C.x,z-C.z);let near=false;for(const v of DIRS){const t=(x-C.x)*v.x+(z-C.z)*v.y;if(t>0&&t<ARM+8&&Math.abs((x-C.x)*v.y-(z-C.z)*v.x)<5)near=true}if(near)continue;const h=1.6+r()*1.6,s=2.6+r()*1.6;o.position.set(x,y+h/2,z);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.5,z);o.scale.set(s*1.15,s*.9,s*1.15);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x2e4e26,0x3a5a2a,0x46602e][Math.floor(r()*3)]);FO.setColorAt(n++,c)}TR.count=FO.count=n;G.add(TR,FO)}
 /* Y자 다리 */const HUB=new THREE.Vector3(C.x,-1.2,C.z);const END=v=>new THREE.Vector3(C.x+v.x*(ARM+2),0,C.z+v.y*(ARM+2));
 const armPt=(v,t)=>{const a=END(v);const p=a.clone().lerp(HUB,t);p.y-=Math.sin(t*Math.PI)*1.4;return p};
 {const deckM=M(0x6a6e72,{roughness:.6,metalness:.4}),railM=M(0xd8dcde,{metalness:.5,roughness:.4}),netM=new THREE.MeshStandardMaterial({color:0xb8bcc0,transparent:true,opacity:.35,side:THREE.DoubleSide,metalness:.4});
  for(const v of DIRS){const N=24;for(let i=0;i<N;i++){const a=armPt(v,i/N),b=armPt(v,(i+1)/N);const mid=a.clone().add(b).multiplyScalar(.5);const L=a.distanceTo(b);const dk=new THREE.Mesh(new THREE.BoxGeometry(1.6,.15,L+.05),deckM);dk.position.copy(mid);dk.lookAt(b);G.add(dk);for(const s of[-1,1]){const side=new THREE.Vector3(-v.y,0,v.x).multiplyScalar(s*.85);const rl=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,L+.05,5),railM);rl.position.copy(mid).add(side);rl.position.y+=1.1;rl.lookAt(b.clone().add(side).setY(b.y+1.1));rl.rotateX(Math.PI/2);G.add(rl);const nt=new THREE.Mesh(new THREE.PlaneGeometry(L+.05,1.05),netM);nt.position.copy(mid).add(side);nt.position.y+=.55;nt.rotation.y=Math.atan2(-(b.z-a.z),b.x-a.x);G.add(nt);if(i%3===0){const po=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.15,5),railM);po.position.copy(a).add(side);po.position.y+=.55;G.add(po)}}}
   /* 위 주케이블: 봉우리 기둥 → 가운데 */const pyl=END(v).clone().add(new THREE.Vector3(v.x*3,0,v.y*3));for(const s of[-1,1]){const side=new THREE.Vector3(-v.y,0,v.x).multiplyScalar(s*1.6);const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,4.2,8),M(0x5a5e62,{metalness:.5}));pole.position.copy(pyl).add(side);pole.position.y=2.1;G.add(pole);const pts=[];for(let k=0;k<=20;k++){const t=k/20;const p=pyl.clone().add(side).lerp(HUB.clone().add(side.clone().multiplyScalar(.5)),t);p.y=4.2*(1-t)+(HUB.y+2.2)*t-Math.sin(t*Math.PI)*1.6;pts.push(p)}G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.06,5),railM))}
   /* 아래 앵커 줄(봉우리 비탈로) */const an=END(v).clone().lerp(HUB,.5);const bot=new THREE.Vector3(an.x+v.x*6,H(an.x+v.x*30,an.z+v.y*30),an.z+v.y*6);const rope=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([an.clone().setY(an.y-1),new THREE.Vector3(an.x+v.x*30,H(an.x+v.x*30,an.z+v.y*30)+1,an.z+v.y*30)]),10,.05,4),railM);G.add(rope);void bot}
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.3,6),deckM);hub.position.copy(HUB);G.add(hub);const hr=new THREE.Mesh(new THREE.TorusGeometry(2.4,.05,5,6),railM);hr.rotation.x=Math.PI/2;hr.position.copy(HUB);hr.position.y+=1.1;G.add(hr)}
 /* 출발 쪽 데크 전망대 */{const dk=new THREE.Mesh(new THREE.BoxGeometry(12,.4,8),M(0x8a6a4a));dk.position.set(C.x,-.15,C.z+ARM+8);G.add(dk)}
 /* 놀이: 세 갈래 다리 건너기 — 출발(0) → 가운데 → 1번 갈래 끝 */const ME=new THREE.Group();{const b=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.8,4,10),M(0xd8402a));b.position.y=.9;ME.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),M(0xf0d0b0));h.position.y=1.7;ME.add(h);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.12,12),M(0x2a5ac8));cap.position.y=1.9;ME.add(cap);ME.visible=false;G.add(ME)}
 const path=u=>u<.5?armPt(DIRS[0],u/.5):armPt(DIRS[1],1-(u-.5)/.5);
 let st=0,T0=0,HOLD=0,said=0;const DUR=16;
 window.__GCYCROSS=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;ME.visible=true;try{window.__H3.ctx().say('발아래가 60m 낭떠러지예요. 천천히 건너요!',2.4)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,st/14);const p=path(u),q=path(Math.min(1,u+.01));const now=performance.now()/1000;ME.position.copy(p);ME.position.y+=Math.abs(Math.sin(now*6))*.08;ME.position.x+=Math.sin(now*2.2)*.08;ME.rotation.y=Math.atan2(q.x-p.x,q.z-p.z);
  if(st>6&&said<1){said=1;try{window.__H3.ctx().say('가운데 섰어요! 세 갈래 길이 여기서 만나요. 왼쪽 봉우리로 가 볼게요.',2.6)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;ME.visible=false;try{window.__H3.ctx().say('건너편 봉우리 도착! 가운데 기둥 없이 세 갈래가 공중에서 만나는 우리나라 첫 Y자 출렁다리예요.',5);window.__H3.ctx().done('gcybridge_cross',100,'세 갈래 다리 건너기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-4,8,2.6,'Y자 출렁다리','세 봉우리를 잇는 Y자 모양 다리예요.');
 sp(4,8,2.6,'세 갈래 다리 건너기','가운데서 길을 골라 건너가요.');
 sp(-8,1,2.4,'우두산','소머리를 닮았다는 거창의 바위산이에요.');
 sp(8,1,2.2,'발굴 탐지 자리','봉우리 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'돌화살촉',h:'산에서 사냥하던 옛 사람의 돌화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.025,.09,3),M(0x7a7a72)))})},
  {n:'기와 조각',h:'우두산 고견사 옛 절집의 기와예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,12,1,true,0,1.6),M(0x4a4a4a,{side:THREE.DoubleSide})))})},
  {n:'쇠 화살촉',h:'산성을 지키던 군사의 쇠 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.02,.1,3),M(0x5a4a3a,{metalness:.5})))})},
  {n:'토기 조각',h:'가야 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a6a64,{side:THREE.DoubleSide})))})}];
 window.__GCYDIG=()=>{const X=8,Z=1;window.__DETECT&&window.__DETECT({key:'gcybridge_dig',title:'봉우리 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'우두산 기슭 고견사는 신라 때 지었다고 전하는 오래된 절이에요.'})};
 const meta={quest:{t:'세 봉우리 잇기',d:'다리, 우두산, 건너기.',steps:[['Y자 출렁다리','Y자 출렁다리'],['우두산','우두산'],['세 갈래 다리 건너기','세 갈래 다리 건너기']]},
  title:'거창 우두산 Y자 출렁다리',hint:'다리 앞 전망대에서 건너 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-66,sign:{x:-12,z:10,lines:['Y자 출렁다리','거창']}},
  npc:[['science',[[3,10],[4,10],[4,11],[3,11]]]],bounds:[-12,12,-6,14],level:()=>'우두산',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1.2,ox:0,oz:-30,draw(g,X,Z,S){g.fillStyle='#4a6a32';g.fillRect(0,0,300,300);g.strokeStyle='#d8dcde';g.lineWidth=3;for(const v of DIRS){g.beginPath();g.moveTo(X(C.x),Z(C.z));g.lineTo(X(C.x+v.x*(ARM+2)),Z(C.z+v.y*(ARM+2)));g.stroke()}}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:12,yaw:Math.PI},size:{}},meta)}

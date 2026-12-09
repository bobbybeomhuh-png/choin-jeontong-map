/* 성남 율동공원(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   분당 저수지를 둘러싼 호수 공원. 호숫가에 우리나라 첫 번지점프대(높이 45m)가 서 있고, 호수 둘레로 산책길과 분수, 잔디 광장이 있어요.
   크기는 실제와 비슷하게(호수 약 250×140m, 점프대 45m).
   놀이(새 방식): 번지점프 — 점프대 꼭대기에서 줄을 매고 호수 쪽으로 뛰어내려 출렁출렁 튀어 올라요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildYuldong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1989);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const LC=new THREE.Vector2(-10,-95),LA=125,LB=70;const ld=(x,z)=>Math.hypot((x-LC.x)/LA,(z-LC.y)/LB);const WY=-.8;
 const nz=(x,z)=>Math.sin(x*.02+z*.017)*8+Math.sin(x*.045-z*.035)*4;
 const H=(x,z)=>{const d=ld(x,z);if(d<1)return WY-1.2;if(d<1.04)return WY-1.2+(d-1)/.04*1.2;let y=0;if(d>1.6)y=Math.min(45,(d-1.6)*40+nz(x,z)*Math.min(1,(d-1.6)*2));if(z>-6&&Math.abs(x)<40)y=Math.min(y,0);return y};
 {const g=new THREE.PlaneGeometry(700,600,200,170);g.rotateX(-Math.PI/2);g.translate(0,0,-100);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const d=ld(x,z);c.set(d<1.04?'#5a5a48':(d<1.11?'#c8b89a':(r()<.5?'#6a8e44':'#78984c'))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(1,96),M(0x4a6e7a,{roughness:.06,metalness:.3}));w.rotation.x=-Math.PI/2;w.scale.set(LA*1.02,LB*1.02,1);w.position.set(LC.x,WY,LC.y);G.add(w)}
 /* 번지점프대: 호숫가 남쪽(JX,JZ), 꼭대기 45m, 팔이 호수 쪽으로 */const JX=28,JZ=-22,JH=45;const STEEL=M(0x5a7a9a,{metalness:.5,roughness:.4}),YEL=M(0xe8b020,{roughness:.5});
 {const g=new THREE.Group();const S=3.2;for(const[dx,dz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.3,.38,JH,6),STEEL);l.position.set(dx*S,JH/2,dz*S);g.add(l)}for(let y=4;y<JH;y+=5){for(const[ax,az,rx,rz]of[[0,-S,1,0],[0,S,1,0],[-S,0,0,1],[S,0,0,1]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,S*2,5),STEEL);b.position.set(ax,y,az);b.rotation.set(rz?Math.PI/2:0,0,rx?Math.PI/2:0);g.add(b);const dg=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,Math.hypot(S*2,5),4),STEEL);dg.position.set(ax,y+2.5,az);dg.rotation.set(rz?Math.atan2(S*2,5):0,0,rx?-Math.atan2(S*2,5):0);g.add(dg)}}
  /* 계단(지그재그) */for(let y=1;y<JH-2;y+=2.5){const st=new THREE.Mesh(new THREE.BoxGeometry(2.4,.15,1.2),YEL);st.position.set(((y/2.5)|0)%2?1.4:-1.4,y,S+.8);g.add(st)}
  const tp=new THREE.Mesh(new THREE.BoxGeometry(S*2+2,.5,S*2+2),YEL);tp.position.y=JH;g.add(tp);const rf=new THREE.Mesh(new THREE.BoxGeometry(S*2+2,.3,S*2+2),M(0x3a5a7a));rf.position.y=JH+3.2;g.add(rf);for(const[dx,dz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,3.2,6),STEEL);p.position.set(dx*(S+.9),JH+1.6,dz*(S+.9));g.add(p)}
  const arm=new THREE.Mesh(new THREE.BoxGeometry(1.4,.4,7),YEL);arm.position.set(0,JH,-S-4);g.add(arm);const ar=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.1,.1),STEEL);ar.position.set(0,JH+.75,-S-7.5);g.add(ar);
  const c=document.createElement('canvas');c.width=512;c.height=96;const q=c.getContext('2d');q.fillStyle='#e8b020';q.fillRect(0,0,512,96);q.fillStyle='#1a2a4a';q.font='bold 60px sans-serif';q.textAlign='center';q.fillText('BUNGEE 45m',256,70);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sg=new THREE.Mesh(new THREE.PlaneGeometry(8,1.5),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));sg.position.set(0,JH-2,S+.05);g.add(sg);
  g.position.set(JX,0,JZ);G.add(g);solids.push({x:JX,z:JZ,w:7,d:7})}
 const JUMP=new THREE.Vector3(JX,JH+.3,JZ-3.2-7.4);
 /* 호수 분수 */const FTN=new THREE.Group();{const N=60;const g=new THREE.CylinderGeometry(.06,.12,1,5);const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xe8f4f8,transparent:true,opacity:.7,emissive:0x8aa8b8}),N);FTN.userData.m=m;FTN.add(m);FTN.position.set(LC.x-30,WY,LC.y);G.add(FTN)}
 /* 둘레 나무 */{const N=mini?0:4200;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.24,1,6),M(0x5a4636),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<40000&&n<N;i++){const x=-340+r()*680,z=-390+r()*400;const d=ld(x,z);if(d<1.15)continue;if(z>-8&&Math.abs(x)<44)continue;if(Math.hypot(x-JX,z-JZ)<12)continue;const y=H(x,z);const h=2.2+r()*2,s=2.2+r()*1.6;o.position.set(x,y+h/2,z);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.6,z);o.scale.set(s*1.1,s,s*1.1);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x3a6a2c,0x4a7a34,0x5a8a3a][Math.floor(r()*3)]);FO.setColorAt(n++,c)}TR.count=FO.count=n;G.add(TR,FO)}
 /* 멀리 분당 아파트 */{const N=mini?0:60;const B=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(0xd8d4cc,{roughness:.6}),N);const o=new THREE.Object3D();for(let i=0;i<N;i++){const x=-300+r()*600,z=-300-r()*60;const h=45+r()*35;o.position.set(x,H(x,z)-4+h/2,z);o.scale.set(14,h,10);o.rotation.y=(r()-.5)*.6;o.updateMatrix();B.setMatrixAt(i,o.matrix)}G.add(B)}
 /* 뛰는 사람 + 줄 */const ME=new THREE.Group();{const b=new THREE.Mesh(new THREE.CapsuleGeometry(.3,.8,4,10),M(0xd8402a));ME.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),M(0xf0d0b0));h.position.y=-.85;ME.add(h);const hm=new THREE.Mesh(new THREE.SphereGeometry(.27,12,8,0,Math.PI*2,0,Math.PI/2),M(0x2a5ac8));hm.rotation.x=Math.PI;hm.position.y=-.9;ME.add(hm);for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.6,4,6),M(0xd8402a));a.position.set(s*.42,-.2,0);a.rotation.z=s*.6;ME.add(a)}ME.visible=false;G.add(ME)}
 const CORD=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1,6),M(0x2a2a2a));CORD.visible=false;G.add(CORD);
 const dropY=t=>{/* 0~1.4초 자유낙하, 이후 감쇠 진동 */const L0=14,bottom=JUMP.y-36;if(t<1.4){const y=JUMP.y-.5*9.8*t*t*1.1;return Math.max(bottom,y)}const k=t-1.4;return bottom+ (JUMP.y-bottom-L0)*0+ (1-Math.exp(-k*.45)*Math.cos(k*3.1))*12};
 let st=0,T0=0,HOLD=0,said=0;const DUR=14;
 window.__YLDJUMP=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;ME.visible=CORD.visible=true;try{window.__H3.ctx().say('발목에 줄을 단단히 맸어요. 셋, 둘, 하나… 점프!',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;{const m=FTN.userData.m,o=new THREE.Object3D();for(let i=0;i<60;i++){const a=i/60*Math.PI*2;const R=i%3?3:1.2;const h=(i%3?6:12)*(.8+.2*Math.sin(now*2+i));o.position.set(Math.cos(a)*R,h/2,Math.sin(a)*R);o.scale.set(1,h,1);o.rotation.set(Math.sin(a)*(i%3?.25:.05),0,-Math.cos(a)*(i%3?.25:.05));o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.instanceMatrix.needsUpdate=true}
  if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const t=Math.max(0,st-1.2);let y=JUMP.y;if(st>1.2){y=t<1.4?JUMP.y-.5*9.8*t*t*1.1:(JUMP.y-36)+(1-Math.exp(-(t-1.4)*.45)*Math.cos((t-1.4)*3.1))*12;y=Math.max(JUMP.y-36,y)}ME.position.set(JUMP.x,y,JUMP.z-(st>1.2?Math.min(2,t*2):0));ME.rotation.z=0;ME.rotation.x=st>1.2?Math.PI:0;if(st<1.2){ME.rotation.x=0;ME.position.y=JUMP.y+1.1}
  const top=new THREE.Vector3(JUMP.x,JUMP.y,JUMP.z),feet=ME.position.clone().add(new THREE.Vector3(0,st>1.2?.6:-.6,0));const L=top.distanceTo(feet);CORD.position.copy(top).add(feet).multiplyScalar(.5);CORD.scale.set(1,Math.max(.01,L),1);CORD.lookAt(feet);CORD.rotateX(Math.PI/2);
  if(st>4&&said<1){said=1;try{window.__H3.ctx().say('으아아~ 호수가 코앞까지! 줄이 출렁출렁 튀어 올려요.',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;ME.visible=CORD.visible=false;try{window.__H3.ctx().say('성공! 율동공원 번지점프대는 1990년대에 생긴 우리나라 첫 번지점프대예요.',5);window.__H3.ctx().done('yuldong_jump',100,'번지점프')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-8,-4,2.6,'율동공원','분당 저수지를 둘러싼 호수 공원이에요.');
 sp(18,-14,2.6,'번지점프','45m 점프대에서 호수 쪽으로 뛰어요.');
 sp(-22,-8,2.4,'호수 분수','호수 한가운데서 물줄기가 솟아요.');
 sp(6,2,2.2,'발굴 탐지 자리','호숫가 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'백제 토기 조각',h:'한강 유역 백제 사람의 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a5a4a,{side:THREE.DoubleSide})))})},
  {n:'돌보습',h:'옛 농부가 밭을 갈던 돌보습이에요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),M(0x7a7a72));m.scale.set(.5,.2,1);g.add(m)})},
  {n:'엽전',h:'저수지 둑을 쌓던 사람이 흘린 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})},
  {n:'기와 조각',h:'옛 마을 집 지붕에 얹던 기와예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,12,1,true,0,1.6),M(0x4a4a4a,{side:THREE.DoubleSide})))})}];
 window.__YLDDIG=()=>{const X=6,Z=2;window.__DETECT&&window.__DETECT({key:'yuldong_dig',title:'호숫가 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'성남 이성산성 둘레에서는 삼국 시대 유물이 많이 나왔어요.'})};
 const meta={quest:{t:'호수 위 점프',d:'공원, 점프대, 분수.',steps:[['율동공원','율동공원'],['번지점프','번지점프'],['호수 분수','호수 분수']]},
  title:'성남 율동공원',hint:'점프대 앞에서 번지점프를 해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-6,sign:{x:-30,z:4,lines:['율동공원','성남']}},
  npc:[['science',[[3,4],[4,4],[4,5],[3,5]]]],bounds:[-34,34,-22,14],level:()=>'율동공원',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:.45,ox:0,oz:-60,draw(g,X,Z,S){g.fillStyle='#6a8e44';g.fillRect(0,0,300,300);g.fillStyle='#4a6e7a';g.beginPath();g.ellipse(X(LC.x),Z(LC.y),LA*S,LB*S,0,0,7);g.fill();g.fillStyle='#e8b020';g.fillRect(X(JX)-4,Z(JZ)-4,8,8)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:10,yaw:Math.PI},size:{}},meta)}

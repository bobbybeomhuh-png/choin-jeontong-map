/* 양양 하조대(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   동해로 튀어나온 바위 곶(명승). 소나무 숲 꼭대기 바위 위에 육각 정자(하조대 정자), 그 앞 바다 쪽 바위 끝에 홀로 선 소나무
   (애국가 화면에 나온 '애국가 소나무'), 곶 건너편 흰 등대. 화강암 바위와 푸른 동해.
   놀이(새 방식): 소나무 사진 찍기 — 정자 앞 전망대에서 애국가 소나무를 찍으면 엽서가 됨. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildHajodae(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1955);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const SEA=-3;const CZ=-14;/* 곶 중심 */
 const D=(x,z)=>Math.hypot(x/1.15,(z-CZ)/1.0);
 const HD=(x,z)=>{const top=16*Math.exp(-(x*x/700+(z-CZ+4)**2/500));const d=D(x,z);let h=top+(d>30&&d<40?1.2*Math.sin(x*.7)*Math.cos(z*.6):0);if(d>38){const t=Math.min(1,(d-38)/6);h=h*(1-t)+(SEA-3)*t}return h};
 const MAIN=z=>z>=32?0:z>16?(SEA-3)+(0-(SEA-3))*((z-16)/16):SEA-3;/* 뭍: 바다로 완만히 내려가는 모래 해변 */
 const H=(x,z)=>Math.max(HD(x,z),MAIN(z));
 
 /* 땅 */{const g=new THREE.PlaneGeometry(220,220,200,200);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),h=H(x,z);p.setY(k,h);const d=D(x,z);if(z<22&&d>33)c.set(r()<.5?'#a89a8c':'#9a8c80');else if(MAIN(z)>=HD(x,z)&&z<36)c.set(r()<.5?'#d8c8a4':'#cfbf9a');else c.set(r()<.5?'#5a6a3a':'#647040').offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 동해 */{const s=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200),M(0x1e5a86,{roughness:.1,metalness:.35}));s.rotation.x=-Math.PI/2;s.position.y=SEA;G.add(s)}
 /* 화강암 바위(곶 가장자리) */const RM=M(0xb0a498,{roughness:.85});const RM2=M(0x988a7e,{roughness:.9});for(let i=0;i<150;i++){const a=r()*Math.PI*2;const d=32+r()*10;const x=Math.cos(a)*d*1.15,z=CZ+Math.sin(a)*d;if(z>20)continue;const s=1.5+r()*3.5;const b=new THREE.Mesh(new THREE.DodecahedronGeometry(s,1),r()<.5?RM:RM2);const y=Math.max(SEA-1,H(x,z))-s*.3;b.position.set(x,y,z);b.scale.set(1,.7+r()*.4,1);b.rotation.set(r(),r(),r());b.castShadow=b.receiveShadow=true;G.add(b)}
 /* 애국가 소나무 바위: 곶 남동쪽 바다 끝에 솟은 바위 기둥 */const PX=18,PZ=-50;const ROCKH=9;{const g=new THREE.CylinderGeometry(3.2,5.5,ROCKH-SEA+2,9,4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1+.18*Math.sin(x*1.3+y*.8)*Math.cos(z*1.1);p.setXYZ(i,x*k,y,z*k)}g.computeVertexNormals();const rk=new THREE.Mesh(g,RM);rk.position.set(PX,(ROCKH+SEA-2)/2,PZ);rk.castShadow=rk.receiveShadow=true;G.add(rk);solids.push({cx:PX,cz:PZ,r:5,y0:-20,y1:ROCKH})}
 /* 하조대 정자(육각정): 꼭대기 바위 위 */const JX=0,JZ=CZ-4,JY=H(JX,JZ)+.6;{const T=new THREE.Group();T.position.set(JX,JY,JZ);G.add(T);const R=3.2;
  const base=new THREE.Mesh(new THREE.CylinderGeometry(R+.9,R+1.2,1.2,6),M(0xb8ac9e));base.position.y=-.2;base.castShadow=base.receiveShadow=true;T.add(base);
  const CM=M(0x8a3a24,{roughness:.7}),GM=M(0x3a7a5a,{roughness:.7});for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,3.2,10),CM);c.position.set(Math.cos(a)*R,2,Math.sin(a)*R);c.castShadow=true;T.add(c);
   const a2=(i+1)/6*Math.PI*2;const x1=Math.cos(a)*R,z1=Math.sin(a)*R,x2=Math.cos(a2)*R,z2=Math.sin(a2)*R;const L=Math.hypot(x2-x1,z2-z1);const bm=new THREE.Mesh(new THREE.BoxGeometry(L,.32,.24),GM);bm.position.set((x1+x2)/2,3.55,(z1+z2)/2);bm.rotation.y=-Math.atan2(z2-z1,x2-x1);T.add(bm);const rl=new THREE.Mesh(new THREE.BoxGeometry(L,.08,.08),CM);rl.position.set((x1+x2)/2,1,(z1+z2)/2);rl.rotation.y=bm.rotation.y;if(i!==1)T.add(rl)}
  /* 육모 지붕: 처마가 살짝 들린 기와 */const rg=new THREE.ConeGeometry(R+1.9,2.6,6,4,true);{const p=rg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const t=(1.3-y)/2.6;const rr=Math.hypot(x,z);p.setY(i,y+(t>.75?(t-.75)*1.6:0)-(rr>0?0:0))}rg.computeVertexNormals()}const roof=new THREE.Mesh(rg,M(0x4a4a4e,{roughness:.8,side:THREE.DoubleSide}));roof.position.y=4.95;roof.rotation.y=Math.PI/6;roof.castShadow=true;roof.userData.modern=1;T.add(roof);
  const ce=new THREE.Mesh(new THREE.CircleGeometry(R+.6,6),M(0x3a6a52,{side:THREE.DoubleSide}));ce.rotation.x=Math.PI/2;ce.position.y=3.75;T.add(ce);const fin=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),M(0x4a4a4e));fin.position.y=6.4;T.add(fin);
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.2,6),M(0x9a7a5a));fl.position.y=.45;T.add(fl);
  /* 현판 */{const c=document.createElement('canvas');c.width=256;c.height=96;const q=c.getContext('2d');q.fillStyle='#2a2a22';q.fillRect(0,0,256,96);q.fillStyle='#f0e6c8';q.font='bold 60px serif';q.textAlign='center';q.textBaseline='middle';q.fillText('河趙臺',128,50);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const hp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.6),new THREE.MeshStandardMaterial({map:t}));const a=Math.PI/2+Math.PI/6;hp.position.set(0,3.2,R*.86+.2);T.add(hp)}
  solids.push(...[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2;return{cx:JX+Math.cos(a)*R,cz:JZ+Math.sin(a)*R,r:.3,y0:JY-2,y1:JY+5}}))}
 /* 돌계단 길(주차장 → 정자) */{const SM=M(0xa89c8e);for(let z=34;z>JZ+5;z-=.55){const x=2*Math.sin(z*.12);const y=H(x,z);const s=new THREE.Mesh(new THREE.BoxGeometry(2.2,.25,.6),SM);s.position.set(x,y+.05,z);s.receiveShadow=true;G.add(s)}}
 /* 전망대(정자 앞 바다 쪽 나무 데크): 사진 찍는 자리 */const VX=8,VZ=CZ-18;{const y=H(VX,VZ)+.3;const dk=new THREE.Mesh(new THREE.BoxGeometry(5,.2,4),M(0x9a7a5a));dk.position.set(VX,y,VZ);G.add(dk);const RL=M(0x6a4a2e);for(const[dx,dz,w,d]of[[0,-2,5,.1],[2.5,0,.1,4],[-2.5,0,.1,4]]){const rl=new THREE.Mesh(new THREE.BoxGeometry(w,.1,d),RL);rl.position.set(VX+dx,y+1,VZ+dz);G.add(rl)}for(const[dx,dz]of[[-2.3,-1.8],[2.3,-1.8],[-2.3,1.8],[2.3,1.8]]){const gy=H(VX+dx,VZ+dz);const L=Math.max(.2,y-gy+.5);const po=new THREE.Mesh(new THREE.BoxGeometry(.2,L,.2),RL);po.position.set(VX+dx,y-L/2,VZ+dz);G.add(po)}solids.push({x0:VX-2.6,x1:VX+2.6,z0:VZ-2.2,z1:VZ-1.8,y0:-5,y1:y+1.2})}
 /* 등대(곶 건너편 바위 위 흰 등대) */{const LX=-46,LZ=-30;const ly=2;const t=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.7,10,16),M(0xf4f2ec));t.position.set(LX,ly+5,LZ);G.add(t);const top=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,1.6,12),M(0x2a3a44,{roughness:.2,metalness:.5}));top.position.set(LX,ly+10.8,LZ);G.add(top);const cap=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,8,0,6.28,0,1.6),M(0xc8302a));cap.position.set(LX,ly+11.5,LZ);G.add(cap);const bs=new THREE.Mesh(new THREE.DodecahedronGeometry(5,1),RM);bs.position.set(LX,-1,LZ);bs.scale.y=.6;G.add(bs)}
 /* 소나무 숲(곶 위) + 애국가 소나무 */if(!mini){new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=true;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());
   const put=(x,y,z,h,ry)=>{const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,y-.2-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=ry;G.add(o)};
   put(PX,ROCKH,PZ,8,1.2);/* 애국가 소나무 */
   for(let i=0;i<46;i++){const a=r()*Math.PI*2,d=8+r()*24;const x=Math.cos(a)*d*1.15,z=CZ+Math.sin(a)*d;if(Math.abs(x-2*Math.sin(z*.12))<3&&z>JZ)continue;if(Math.hypot(x-JX,z-JZ)<7||Math.hypot(x-VX,z-VZ)<5)continue;put(x,H(x,z),z,9+r()*6,r()*6)}},undefined,()=>{})}
 /* 곶 끝 막이(바다로 떨어지지 않게) */for(let i=0;i<72;i++){const a=i/72*Math.PI*2;const x=Math.cos(a)*35*1.15,z=CZ+Math.sin(a)*35;if(z>20)continue;solids.push({cx:x,cz:z,r:2,y0:-40,y1:60})}
 /* 사진 찍기 */window.__HJDPHOTO=()=>{let P;try{P=window.__H3.P}catch(e){}const ok=P&&Math.hypot(P.x-VX,P.z-VZ)<5;try{if(ok){window.__H3.ctx().say('찰칵! 바위 위 소나무와 동해가 한 장에 담겼어요.',4);window.__H3.ctx().done('hajodae_photo',100,'소나무 사진')}else window.__H3.ctx().say('정자 앞 전망대로 가서 찍어 봐요.',3)}catch(e){}return !!ok};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(JX,JZ+5.5,2.6,'하조대 정자','바다 위 바위 꼭대기의 육각 정자예요.');
 sp(VX,VZ+1,2.4,'애국가 소나무','바위 끝에 홀로 선 소나무가 애국가 화면에 나왔어요.');
 sp(-6,12,2.4,'소나무 숲','바닷바람을 견딘 소나무가 곶을 덮고 있어요.');
 sp(24,32,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'솔방울',h:'곶을 덮은 소나무의 솔방울이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.04,.09,8),M(0x6a4a2a)))})},
  {n:'그물추',h:'고기잡이 그물에 달던 돌 추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.05,.025,6,12),M(0x7a7064)))})},
  {n:'기와 조각',h:'옛 정자 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.03,10,1,true,0,2),M(0x4a4a4e,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__HJODIG=()=>{window.__DETECT&&window.__DETECT({key:'hajodae_dig',title:'하조대 발굴 탐지',emoji:'⛏️',bg:'#1e2a2a',count:4,TL:150,cand:[[24,32],[30,28],[18,36],[28,38],[20,26],[34,34]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'하조대는 조선 개국 공신 하륜과 조준이 머물던 곳이라는 이야기가 있어요.'})};
 const meta={quest:{t:'곶 끝까지',d:'돌계단을 올라 정자와 소나무까지.',steps:[['소나무 숲','소나무 숲'],['하조대 정자','하조대 정자'],['애국가 소나무','애국가 소나무']]},
  title:'양양 하조대',hint:'돌계단을 올라 정자 앞 전망대에서 소나무를 찍어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:5,z:40,lines:['양양 하조대','바다 위 바위 곶의 정자']}},
  npc:[['science',[[-3,40],[-1,40],[-1,44],[-3,44]]]],bounds:[-70,70,-70,60],level:()=>'하조대',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{const vy=H(VX,VZ)+.4;if(Math.abs(x-VX)<2.5&&Math.abs(z-VZ)<2)return vy;if(Math.hypot(x-JX,z-JZ)<4.1)return JY+.55;return Math.max(SEA,H(x,z))},
  mini:{S:2.2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#1e5a86';g.fillRect(0,0,300,300);g.fillStyle='#5a6a3a';g.beginPath();g.ellipse(X(0),Z(CZ),38*1.15*S,38*S,0,0,7);g.fill();g.fillRect(X(-80),Z(22),160*S,60*S);g.fillStyle='#8a3a24';g.beginPath();g.arc(X(JX),Z(JZ),3*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:42,yaw:Math.PI},size:{}},meta)}

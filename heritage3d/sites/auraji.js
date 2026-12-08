/* 정선 아우라지 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   송천(양수)과 골지천(음수)이 어우러져 조양강이 되는 곳. 정선아리랑 「아우라지 뱃사공아 배 좀 건너 주게」의 나루.
   물 건너 사는 처녀·총각이 만나지 못한 이야기, 물가 정자 여송정, 겨울에 놓는 섶다리, 줄을 당겨 건너는 줄배.
   놀이(새 방식): 줄배 타기 — 단추를 누르면 줄을 당겨 배가 건너편까지 감. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildAuraji(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2412);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 강: z∈[F0,F1]은 물(동서로 흐름), 북서쪽에서 송천이 합쳐짐 */const WY=-.9;
 /* 강줄기 굽이(직선 수로처럼 보이지 않게) */const CZ=x=>9*Math.sin(x*.045+.6)+3*Math.sin(x*.11),HW=x=>11+2.5*Math.sin(x*.05+1);const R0=x=>CZ(x)-HW(x),R1=x=>CZ(x)+HW(x);const TX=z=>-38+4*Math.sin(z*.06);const B0=R0(-22.5),B1=R1(-22.5),F0=R0(14),F1=R1(14);
 const inRiver=(x,z)=>(z>R0(x)&&z<R1(x))||(Math.abs(x-TX(z))<8&&z<R0(x)&&z>-90);
 const H=(x,z)=>{if(inRiver(x,z))return -1.8;const d=Math.min(Math.abs(z-R0(x)),Math.abs(z-R1(x)),z<R0(x)?Math.abs(Math.abs(x-TX(z))-8):99);if(d<6)return -1.8+1.8*d/6;return 0};
 {const g=new THREE.PlaneGeometry(200,200,200,200);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);if(y<-.05)c.set('#a8a092').offsetHSL(0,0,(r()-.5)*.06);else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 물 */const WM=M(0x4a7080,{roughness:.08,metalness:.35,transparent:true,opacity:.9});{const w=new THREE.Mesh(new THREE.PlaneGeometry(200,200),WM);w.rotation.x=-Math.PI/2;w.position.set(0,WY,0);G.add(w)}
 /* 물가 자갈 */for(let i=0;i<260;i++){const x=-95+r()*190,z=(r()<.5?R0(x)-.5-r()*5:R1(x)+.5+r()*5);if(inRiver(x,z))continue;const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.2+r()*.4,0),M(0xb8b2a6));s.position.set(x,H(x,z)+.05,z);s.scale.y=.5;G.add(s)}
 /* 물 막이(다리·배 말고는 못 건넘) */const SBX0=-24,SBX1=-21;for(let x=-98;x<=98;x+=1.6){if(x+.9>SBX0-.2&&x-.9<SBX1+.2)continue;if(Math.abs(x-TX(R0(x)))<9)continue;for(const z of[R0(x)-1.2,R1(x)+1.2])solids.push({x0:x-.9,x1:x+.9,z0:z-.6,z1:z+.6,y0:-5,y1:6})}for(let z=-3;z>-92;z-=1.6){if(z>R0(TX(z))+1)continue;for(const sx of[-1,1]){const x=TX(z)+sx*9.2;solids.push({x0:x-.6,x1:x+.6,z0:z-.9,z1:z+.9,y0:-5,y1:6})}}
 /* 섶다리: 통나무 Y자 다리발 + 솔가지 덮은 다리 바닥 */const SBX=(SBX0+SBX1)/2,DY=.5;{const LM=M(0x6a5236),BM=M(0x5a6a3a);const deck=new THREE.Mesh(new THREE.BoxGeometry(SBX1-SBX0,.3,B1-B0+8),BM);deck.position.set(SBX,DY,(B0+B1)/2);deck.castShadow=deck.receiveShadow=true;G.add(deck);cam.push(deck);
  for(let i=0;i<160;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.12,.5,4),M(0x4a5e30));t.position.set(SBX0+r()*(SBX1-SBX0),DY+.18,(B0+B1)/2-(B1-B0+8)/2+r()*(B1-B0+8));t.rotation.set(Math.PI/2*(r()<.5?1:-1),r()*3,0);G.add(t)}
  for(let z=B0+1;z<B1;z+=3.2)for(const x of[SBX0+.3,SBX1-.3]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,2.6,6),LM);l.position.set(x,DY-1.2,z);l.rotation.z=(x<SBX?1:-1)*.12;G.add(l)}
  solids.push({x0:SBX0-.6,x1:SBX0-.1,z0:B0-4,z1:B1+4,y0:-5,y1:DY+.9},{x0:SBX1+.1,x1:SBX1+.6,z0:B0-4,z1:B1+4,y0:-5,y1:DY+.9})}
 /* 줄배: 양쪽 기둥 사이 밧줄, 배가 줄 따라 오감 */const FX=14;const FZ0=F1+1.6,FZ1=F0-1.6;{const PM=M(0x5a4430);for(const z of[F1+3,F0-3]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.15,.18,3,8),PM);p.position.set(FX+2.2,1.5,z);G.add(p)}const rope=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,F1-F0+6,5),M(0xc8b080));rope.rotation.x=Math.PI/2;rope.position.set(FX+2.2,2.2,(F0+F1)/2);G.add(rope)}
 const boat=new THREE.Group();{const BM2=M(0x7a5a3a,{roughness:.8});const hull=new THREE.Mesh(new THREE.BoxGeometry(2.6,.5,5.4),BM2);hull.position.y=.0;boat.add(hull);for(const s of[-1,1]){const side=new THREE.Mesh(new THREE.BoxGeometry(.14,.5,5.4),BM2);side.position.set(s*1.3,.35,0);boat.add(side)}const fl=new THREE.Mesh(new THREE.BoxGeometry(2.4,.06,5),M(0x9a7a52));fl.position.y=.28;boat.add(fl)}boat.position.set(FX,WY+.15,FZ0-2.6);G.add(boat);
 /* 여송정(북쪽 물가 정자) */{const h=buildHall({x:-8,z:-30,ry:0,W:4.4,D:4.4,nx:1,nz:1,FY:.6,PH:2.6,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'front',roofScale:.85,mini,solids,light:false});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)})}
 /* 물가 버드나무·나무 */if(!mini){try{plantBroad(G,[[-14,0,22,1,4.4,0x7a9440],[36,0,32,1,4.2,0x6a8a3a],[24,0,-24,1,4.6,0x6a8a3a],[-20,0,-26,1,4,0x7a9440],[6,0,34,.9,4,0x56702e]],{solids})}catch(e){}}
 /* 둘레: 깊은 강원 산골 */ringHills(G,{cx:0,cz:0,ax:90,az:90,rise:.4,hmax:70,dir:{x:0,z:-1},dirAmp:1.4,seed:2412,trees:4600,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 줄배 타기 */let ride=0,rt=0,dir=-1;window.__AJFERRY=()=>{if(ride)return;let P;try{P=window.__H3.P}catch(e){}if(!P)return;const near=Math.abs(P.x-FX)<6&&(Math.abs(P.z-FZ0)<6||Math.abs(P.z-FZ1)<6);if(!near){try{window.__H3.ctx().say('나루터 줄배 옆으로 가요.',3)}catch(e){}return}dir=P.z>CZ(FX)?-1:1;ride=1;rt=0;try{window.__H3.ctx().say('영차! 줄을 당겨요.',3)}catch(e){}};
 const tick=(P,dt)=>{dt=dt||.016;boat.rotation.z=Math.sin(performance.now()*.0012)*.02;if(!ride)return;rt+=dt;const T=7;const t=Math.min(1,rt/T),s=t*t*(3-2*t);const z0=dir<0?FZ0-2.6:FZ1+2.6,z1=dir<0?FZ1+2.6:FZ0-2.6;boat.position.z=z0+(z1-z0)*s;try{const PP=window.__H3.P;PP.x=FX;PP.z=boat.position.z}catch(e){}
  if(t>=1){ride=0;try{const PP=window.__H3.P;PP.z=dir<0?F0-4:F1+4;window.__H3.ctx().say('건넜어요! 아우라지 뱃사공처럼요.',4);window.__H3.ctx().done('auraji_ferry',100,'줄배 타기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(FX-3,F1+4,2.6,'줄배 나루','줄을 당겨 강을 건너는 배예요.');
 sp(SBX-3.6,B1+5,2.4,'섶다리','통나무에 솔가지를 덮은 겨울 다리예요.');
 sp(-8,-24,2.4,'여송정','두 물이 만나는 걸 내려다보는 정자예요.');
 sp(30,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'노 조각',h:'옛 뱃사공이 쓰던 나무 노 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.16,.02,.05),M(0x7a5a3a)))})},
  {n:'떼돈 엽전',h:'뗏목 띄워 번 돈이라 떼돈이래요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'옹기 조각',h:'산골 부엌에서 쓰던 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'짚신 조각',h:'장 보러 가던 짚신 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.12,.02,.05),M(0xb8984e)))})}];
 window.__AJDIG=()=>{window.__DETECT&&window.__DETECT({key:'auraji_dig',title:'아우라지 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[30,34],[36,26],[22,40],[40,40],[-30,34],[-36,26]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'아우라지는 정선아리랑이 태어난 나루예요.'})};
 const meta={quest:{t:'아우라지 건너기',d:'줄배나 섶다리로 건너요.',steps:[['줄배 나루','줄배 나루'],['섶다리','섶다리'],['여송정','여송정']]},
  title:'정선 아우라지',hint:'나루에서 줄배를 타고 강을 건너 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-6,noGrass:true,sign:{x:8,z:44,lines:['정선 아우라지','정선아리랑의 나루']}},
  npc:[['science',[[-4,44],[-2,44],[-2,48],[-4,48]]]],bounds:[-70,70,-70,70],level:()=>'아우라지',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(x>SBX0&&x<SBX1&&z>B0-4&&z<B1+4)return DY+.15;if(ride&&Math.abs(x-FX)<2)return WY+.45;return Math.max(H(x,z),0)},
  mini:{S:2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#6e8a44';g.fillRect(0,0,300,300);g.fillStyle='#4a7080';g.fillRect(0,Z(-11),300,22*S);g.fillRect(X(-46),0,16*S,Z(-10));g.fillStyle='#5a6a3a';g.fillRect(X(SBX0),Z(B0-4),3*S,(B1-B0+8)*S);g.fillStyle='#7a5a3a';g.fillRect(X(FX-1.3),Z(boat.position.z-2.7),2.6*S,5.4*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:52,yaw:Math.PI},size:{}},meta)}

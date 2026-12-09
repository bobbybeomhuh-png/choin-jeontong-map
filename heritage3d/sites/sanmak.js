/* 괴산 산막이옛길(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   괴산호를 따라 산비탈에 난 옛 오솔길(약 4km)을 나무 데크로 이은 길. 물 위로 내민 데크, 소나무 숲 비탈, 호랑이굴, 연리지(두 나무 가지가 하나로 붙은 사랑나무), 호수의 유람선.
   놀이(새 방식): 연리지 키우기 — 두 어린 나무가 자라 가지가 맞닿아 하나로 붙어요. 발굴 탐지. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
const TOUCH=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
export function buildSanmak(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1957);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const PC=z=>-2+3*Math.sin(z*.05);/* 길 가운데 x */
 const H=(x,z)=>{const d=x-PC(z);if(d<-5)return -2.5;if(d<-1.4)return -2.5+(d+5)/3.6*3;if(d<1.6)return .5;const e=d-1.6;return .5+Math.min(38,e*e*.18+e*.9)+Math.sin(z*.2+e*.3)*Math.min(1.5,e*.12)};
 {const g=new THREE.PlaneGeometry(220,220,180,180);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const d=x-PC(z);let s;if(y<-1.5)s='#5a5a48';else if(d<1.6&&d>-1.4)s=r()<.5?'#9a8466':'#8e7a5c';else if(d>4&&r()<.12)s='#7a766a';else s=r()<.5?'#4a6a30':'#42622a';c.set(s).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(400,400),M(0x3a6a6a,{roughness:.06,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(-200,-.4,0);G.add(w)}
 /* 건너편 산 */for(const[x,z,s]of[[-70,-40,34],[-80,30,40],[-60,90,30]]){const m=new THREE.Mesh(new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),M(0x3e5e34,{roughness:1}));m.scale.set(s*.7,s*.6,s*1.3);m.position.set(x,-1,z);G.add(m)}
 /* 물 위 데크(z -36~-6) */const DK=M(0x8a6a48,{roughness:.8});{const NS=30;for(let i=0;i<NS;i++){const z=-36+i;const x=PC(z)-2.3;const d=new THREE.Mesh(new THREE.BoxGeometry(2.6,.12,1.02),DK);d.position.set(x,.55,z);d.rotation.y=Math.atan(PC(z+.5)-PC(z-.5));G.add(d);if(i%3===0)for(const dx of[-1.2,1.2]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,3.2,6),DK);p.position.set(x+dx,-1,z);G.add(p)}const rl=new THREE.Mesh(new THREE.BoxGeometry(.07,.07,1.02),DK);rl.position.set(x-1.25,1.5,z);G.add(rl);if(i%2===0){const b=new THREE.Mesh(new THREE.BoxGeometry(.07,.95,.07),DK);b.position.set(x-1.25,1.05,z);G.add(b)}}solids.push({x0:-12,x1:PC(-20)-3.5,y0:0,y1:2,z0:-36,z1:-6})}
 /* 길가 난간(물 쪽, 데크 밖) */{for(let z=-6;z<40;z+=2.2){const x=PC(z)-1.5;const p=new THREE.Mesh(new THREE.BoxGeometry(.1,.9,.1),DK);p.position.set(x,.95,z);G.add(p);const rl=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,2.2),DK);rl.position.set(x,1.35,z+1.1);rl.rotation.y=Math.atan((PC(z+2.2)-PC(z))/2.2);G.add(rl)}}
 /* 호랑이굴 */const TX=PC(22)+3.2,TZ=22;{const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(3.4,1),M(0x6a665e,{roughness:.95}));rk.scale.set(1,1.1,1.4);rk.position.set(TX+2.6,H(TX,TZ)+1.8,TZ);G.add(rk);const cv=new THREE.Mesh(new THREE.CircleGeometry(1.2,20,0,Math.PI),M(0x141210,{side:THREE.DoubleSide}));cv.rotation.y=-Math.PI/2;cv.position.set(TX-.38,H(TX,TZ)+.05,TZ);G.add(cv);const tg=new THREE.Group();const b=new THREE.Mesh(new THREE.CapsuleGeometry(.3,.9,4,8),M(0xd8882a));b.rotation.z=Math.PI/2;b.position.y=.45;tg.add(b);const hd=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),M(0xd8882a));hd.position.set(-.7,.7,0);tg.add(hd);for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.04,.5,.62),M(0x1a1410));s.position.set(-.2+i*.25,.45,0);tg.add(s)}tg.position.set(TX-1,H(TX,TZ),TZ-2.2);tg.rotation.y=.4;G.add(tg);solids.push({cx:TX+2.6,cz:TZ,r:3.2,y0:0,y1:8})}
 /* 소나무 숲 */const PN=[];for(let i=0;i<12000&&PN.length<(mini?20:170);i++){const x=-10+r()*80,z=-60+r()*120;const d=x-PC(z);if(d<2.4)continue;if(Math.hypot(x-TX-2.6,z-TZ)<5)continue;if(Math.hypot(x-(PC(4)+1.25),z-4)<4.5)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<3.2))continue;PN.push([x,z,7+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 /* 유람선 */const SHIP=new THREE.Group();{const h=new THREE.Mesh(new THREE.BoxGeometry(3,1,9),M(0xf0f0ea));h.position.y=.1;SHIP.add(h);const c=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.4,5),M(0x2a5a9a));c.position.y=1.3;SHIP.add(c);const t=new THREE.Mesh(new THREE.BoxGeometry(2.8,.12,5.4),M(0xf0f0ea));t.position.y=2.06;SHIP.add(t)}SHIP.position.set(-24,-.4,0);G.add(SHIP);
 /* 연리지 */const LX=PC(4)+1.25,LZ=4,LY=H(LX,LZ);solids.push({cx:LX,cz:LZ-1.3,r:.35,y0:0,y1:6},{cx:LX,cz:LZ+1.3,r:.35,y0:0,y1:6});const BK=M(0x5a4636,{roughness:1}),LFM=M(0x4a7a32,{roughness:.9});const TREE=[];for(const s of[-1,1]){const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.16,.28,1,8),BK);tr.position.y=.5;g.add(tr);const br=new THREE.Mesh(new THREE.CylinderGeometry(.08,.13,1,7),BK);g.add(br);const lf=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),LFM);g.add(lf);g.position.set(LX,LY,LZ+s*1.3);g.userData={tr,br,lf,s};G.add(g);TREE.push(g)}
 const JOIN=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),M(0x5a4636));G.add(JOIN);const GLOW=new THREE.Mesh(new THREE.SphereGeometry(.45,14,10),new THREE.MeshBasicMaterial({color:0xffd8e8,transparent:true,opacity:0,depthWrite:false}));G.add(GLOW);
 const grow=f=>{const th=1+f*4.6;TREE.forEach(g=>{const{tr,br,lf,s}=g.userData;tr.scale.set(.4+f*.6,th,.4+f*.6);tr.position.y=th/2;const reach=Math.min(1,f*1.15);const bl=.2+reach*1.55;br.scale.set(.5+f*.5,bl,.5+f*.5);br.position.set(0,th-.2+bl*.25,-s*bl*.45);br.rotation.x=s*-1.1;lf.scale.setScalar(.25+f*1.2);lf.position.set(0,th+.9+f*.9,s*(.3+f*.9))});const j=Math.max(0,(f-.75)/.25);JOIN.visible=j>0;JOIN.scale.setScalar(.4+j*.8);JOIN.position.set(LX,LY+1+f*4.6+.25,LZ)};grow(1);
 let st=0,T0=0,HOLD=0,said=0;const DUR=11;window.__SMGTREE=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;try{window.__H3.ctx().say('두 어린 나무를 나란히 심어요. 무럭무럭 자라라!',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;SHIP.position.z=Math.sin(now*.03)*40;SHIP.rotation.y=Math.cos(now*.03)>0?0:Math.PI;
  if(!st){GLOW.material.opacity=0;return}st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const f=Math.min(1,st/(DUR-2));grow(f);
  if(f>.5&&said<1){said=1;try{window.__H3.ctx().say('가지가 서로를 향해 뻗어요.',2)}catch(e){}}if(f>=1&&said<2){said=2;try{window.__H3.ctx().say('가지가 맞닿아 하나로 붙었어요!',2)}catch(e){}}
  const j=Math.max(0,(st-(DUR-2))/2);GLOW.position.copy(JOIN.position);GLOW.material.opacity=Math.sin(Math.min(1,j)*Math.PI)*.6;GLOW.scale.setScalar(1+j*1.5);
  if(st>DUR+.3&&!HOLD){st=0;grow(1);GLOW.material.opacity=0;try{window.__H3.ctx().say('연리지 완성! 두 나무가 하나로 붙은 나무를 연리지라고 해요. 산막이옛길에도 있어요.',5);window.__H3.ctx().done('sanmak_tree',100,'연리지 키우기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(PC(30),30,2.4,'산막이옛길','괴산호를 따라 산비탈에 난 옛 오솔길이에요.');
 sp(PC(8)-.3,8.5,2.2,'연리지 키우기','두 나무를 키워 하나로 붙여 봐요.');
 sp(PC(-18)-2.3,-18,2.2,'물 위 데크','호수 위로 내민 나무 길이에요.');
 sp(PC(14),14,2.2,'발굴 탐지 자리','옛길 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'짚신 조각',h:'옛길을 걷던 사람의 짚신 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.05,.015,.13),M(0xb8a060)))})},
  {n:'도토리',h:'옛길 참나무에서 떨어진 도토리예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),M(0x8a5a2a)))})},
  {n:'놋숟가락',h:'산막이 마을 사람이 쓰던 숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.02,.004,.14),M(0xb8962a,{metalness:.7})))})},
  {n:'토기 조각',h:'산골 마을 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x7a5a44,{side:THREE.DoubleSide})))})}];
 window.__SMGDIG=()=>{const c=[[PC(14),14],[PC(15),15.5],[PC(13),12.5],[PC(16),17],[PC(12),11],[PC(17),18.5]];window.__DETECT&&window.__DETECT({key:'sanmak_dig',title:'산막이옛길 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:c,items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'산막이는 산으로 막힌 마을이라는 뜻이에요.'})};
 const meta={quest:{t:'호숫가 옛길',d:'옛길, 연리지, 데크.',steps:[['산막이옛길','산막이옛길'],['연리지 키우기','연리지 키우기'],['물 위 데크','물 위 데크']]},
  title:'괴산 산막이옛길',hint:'옛길을 걸으며 연리지를 키워 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-4,sign:{x:PC(36)+2,z:36,lines:['괴산 산막이옛길','괴산호']}},
  npc:[['science',[[PC(34),34],[PC(34)+.6,34],[PC(35)+.6,35],[PC(35),35]]]],bounds:[-8,4,-36,40],level:()=>'산막이옛길',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>(z>-36.5&&z<-5.5&&x<PC(z)-1&&x>PC(z)-3.6)?.61:H(x,z),
  mini:{S:2.6,ox:-2,oz:0,draw(g,X,Z,S){g.fillStyle='#42622a';g.fillRect(0,0,300,300);g.fillStyle='#3a6a6a';g.beginPath();g.moveTo(0,0);for(let z=-60;z<=60;z+=4)g.lineTo(X(PC(z)-1.5),Z(z));g.lineTo(0,300);g.fill();g.strokeStyle='#9a8466';g.lineWidth=2.6*S;g.beginPath();for(let z=-40;z<=40;z+=2){z===-40?g.moveTo(X(PC(z)),Z(z)):g.lineTo(X(PC(z)),Z(z))}g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:PC(38),z:38,yaw:Math.PI},size:{}},meta)}

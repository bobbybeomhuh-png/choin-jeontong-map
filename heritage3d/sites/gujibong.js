/* 김해 구지봉(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   가락국 건국 이야기의 언덕(사적). 거북 머리처럼 생긴 낮은 봉우리, 소나무 숲, 꼭대기의 고인돌(덮개돌에 '龜旨峰石' 새김),
   언덕 아래 수로왕비릉 쪽으로 이어지는 숲길. 아홉 촌장(구간)과 사람들이 「구지가」를 부르자 하늘에서 자줏빛 줄에
   붉은 보자기에 싼 금 상자가 내려와 알 여섯이 들어 있었고, 첫째 알에서 수로왕이 났다는 이야기.
   놀이(새 방식): 구지가 부르기 — 노랫말을 부르면 하늘에서 금 상자가 내려와 열리고 금알 여섯. 발굴 탐지. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {ringHills} from './ridgekit.js';
const TOUCH=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
export function buildGujibong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(42);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 /* 언덕: 꼭대기 (0,-10) 높이 약 9m, 북쪽으로 길게(거북 몸) */const H=(x,z)=>{const d=Math.hypot(x/1.0,(z+10)/1.5);let y=9*Math.exp(-(d*d)/(2*16*16));const top=Math.hypot(x,z+10);if(top<7)y=Math.max(y,9-top*top*.02);return y+.15*Math.sin(x*.4+z*.3)};
 {const g=new THREE.PlaneGeometry(200,200,180,180);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const path=Math.abs(x-1.5*Math.sin(z*.12))<1.3&&z>-6&&z<30;const top=Math.hypot(x,z+10)<6;c.set(path||top?(r()<.5?'#a08a66':'#988060'):(r()<.5?'#5e7034':'#566a30')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 고인돌 */const DX=1.5,DZ=-10.5;{const y0=H(DX,DZ);const SM=M(0x8a8478,{roughness:.95});for(const[a,b]of[[-.9,-.5],[.9,-.4],[0,.7]]){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.45,0),SM);s.scale.set(1,.8,1);s.position.set(DX+a,y0+.3,DZ+b);G.add(s)}const cap=new THREE.Mesh(new THREE.DodecahedronGeometry(1.4,1),SM);cap.scale.set(1.5,.45,1.05);cap.position.set(DX,y0+.95,DZ);cap.castShadow=true;G.add(cap);const tx=(()=>{const c=document.createElement('canvas');c.width=256;c.height=96;const q=c.getContext('2d');q.fillStyle='rgba(0,0,0,0)';q.fillRect(0,0,256,96);q.fillStyle='rgba(40,36,30,.75)';q.font='bold 58px serif';q.textAlign='center';q.fillText('龜旨峰石',128,70);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();const lb=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.6),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));lb.rotation.x=-Math.PI/2+.25;lb.position.set(DX,y0+1.58,DZ+.15);G.add(lb);solids.push({cx:DX,cz:DZ,r:1.9,y0:y0-1,y1:y0+1.6})}
 /* 구지봉 표지석 */{const y0=H(-3,-6);const st=new THREE.Mesh(new THREE.BoxGeometry(.7,1.5,.3),M(0x6a6660,{roughness:.6}));st.position.set(-3,y0+.75,-6);G.add(st);const tx=(()=>{const c=document.createElement('canvas');c.width=64;c.height=160;const q=c.getContext('2d');q.fillStyle='#6a6660';q.fillRect(0,0,64,160);q.fillStyle='#e8e2d4';q.font='bold 36px sans-serif';q.textAlign='center';['구','지','봉'].forEach((t,i)=>q.fillText(t,32,46+i*44));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();const f=new THREE.Mesh(new THREE.PlaneGeometry(.6,1.4),new THREE.MeshBasicMaterial({map:tx}));f.position.set(-3,y0+.75,-5.84);G.add(f)}
 /* 소나무 숲 */const PN=[];for(let i=0;i<9000&&PN.length<(mini?20:150);i++){const x=-60+r()*120,z=-60+r()*100;if(Math.hypot(x,z+10)<6.5)continue;if(Math.abs(x-1.5*Math.sin(z*.12))<2.5&&z>-8&&z<34)continue;if(Math.abs(x)<8&&z>18)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<3.4))continue;PN.push([x,z,6+r()*5])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 ringHills(G,{cx:0,cz:-10,ax:110,az:110,rise:.35,hmax:50,dir:{x:0,z:-1},dirAmp:1.2,seed:42,trees:2600,treeCols:[0x2e4a28,0x34502a,0x3a5630],lo:0x566a30,block:false,solids});
 /* 놀이: 금 상자 */const BOX=new THREE.Group();G.add(BOX);BOX.visible=false;const LID=new THREE.Group();{const GOLD=M(0xd8a83a,{metalness:.85,roughness:.25});const b=new THREE.Mesh(new THREE.BoxGeometry(.9,.5,.7),GOLD);b.position.y=.25;BOX.add(b);const cl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.8),M(0xb8282a,{side:THREE.DoubleSide,roughness:.7}));cl.rotation.x=-Math.PI/2;cl.position.y=.01;BOX.add(cl);const lid=new THREE.Mesh(new THREE.BoxGeometry(.94,.12,.74),GOLD);lid.position.set(0,.06,.37);LID.add(lid);LID.position.set(0,.5,-.37);BOX.add(LID)}const EGGS=[];for(let i=0;i<6;i++){const e=new THREE.Mesh(new THREE.SphereGeometry(.09,14,10),new THREE.MeshStandardMaterial({color:0xf0c850,metalness:.7,roughness:.2,emissive:0x6a4a10,emissiveIntensity:.6}));e.scale.y=1.25;e.position.set(-.27+(i%3)*.27,.55,(i<3?-.13:.13));e.visible=false;BOX.add(e);EGGS.push(e)}
 const ROPE=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1,6),M(0x7a3a8a,{emissive:0x3a1a4a,emissiveIntensity:.6}));ROPE.visible=false;G.add(ROPE);const BEAM=new THREE.Mesh(new THREE.CylinderGeometry(1.2,2.2,60,20,1,true),new THREE.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));BEAM.visible=false;G.add(BEAM);
 const BX=-1.5,BZ=-13,BY0=H(BX,BZ);BEAM.position.set(BX,BY0+30,BZ);
 const LINES=['거북아 거북아,','머리를 내어라.','내어놓지 않으면','구워서 먹으리.'];let st=0,T0=0,HOLD=0,said=-1;
 window.__GJBSONG=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=-1;BOX.visible=false;EGGS.forEach(e=>e.visible=false);LID.rotation.x=0};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const li=Math.floor(st/1.6);if(li<4&&li!==said){said=li;try{window.__H3.ctx().say('🎵 '+LINES[li],1.6)}catch(e){}}
  const k=Math.max(0,st-6.4);BEAM.visible=st>5.5;BEAM.material.opacity=Math.min(.2,(st-5.5)*.3)*(st>13?Math.max(0,1-(st-13)):1);BOX.visible=st>6.4;const fall=Math.max(0,1-k/3.2);const by=BY0+.02+fall*fall*26;BOX.position.set(BX,by,BZ);ROPE.visible=BOX.visible&&fall>0;if(ROPE.visible){const L=60-(by-BY0);ROPE.scale.y=L;ROPE.position.set(BX,by+.5+L/2,BZ)}const op=Math.max(0,Math.min(1,(k-3.5)/1));LID.rotation.x=-op*1.9;EGGS.forEach((e,i)=>{e.visible=op>i/6})
  ;if(st>14&&!HOLD){st=0;BEAM.visible=false;try{window.__H3.ctx().say('금 상자에서 금알 여섯! 첫째 알에서 가락국의 수로왕이 태어났다고 전해요.',5);window.__H3.ctx().done('gujibong_song',100,'구지가 부르기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-2,-4,2.4,'구지봉','거북 머리처럼 생긴 가락국 이야기의 언덕이에요.');
 sp(-5,-11,2.2,'구지가 부르기','노래를 불러 하늘의 금 상자를 맞아 봐요.');
 sp(5,-7,2.2,'고인돌','덮개돌에 구지봉석이라 새겨져 있어요.');
 sp(6,22,2.2,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'가야 토기 조각',h:'가야 사람이 쓰던 회색 토기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a6a68,{side:THREE.DoubleSide})))})},
  {n:'덩이쇠',h:'가야에서 돈처럼 쓰던 쇠판이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.16,.01,.05),M(0x4a4a4e,{metalness:.6})))})},
  {n:'구슬',h:'가야 사람이 꿰어 차던 유리구슬이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),M(0x2a6aa8,{roughness:.2})))})},
  {n:'돌화살촉',h:'옛사람이 쓰던 돌 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.025,.08,3),M(0x5a5a5e)))})}];
 window.__GJBDIG=()=>{window.__DETECT&&window.__DETECT({key:'gujibong_dig',title:'구지봉 발굴 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[6,22],[8,24],[5,25],[9,21],[7,27],[4,23]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'김해는 쇠를 잘 다룬 금관가야의 서울이었어요.'})};
 const meta={quest:{t:'가락국 이야기 언덕',d:'구지봉, 구지가, 고인돌.',steps:[['구지봉','구지봉'],['구지가 부르기','구지가 부르기'],['고인돌','고인돌']]},
  title:'김해 구지봉',hint:'숲길로 언덕에 올라 구지가를 불러 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:-4,z:32,lines:['김해 구지봉','가락국 이야기']}},
  npc:[['science',[[4,30],[6,30],[6,32],[4,32]]]],bounds:[-20,20,-26,36],level:()=>'구지봉',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:4,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#566a30';g.fillRect(0,0,300,300);g.fillStyle='#6e8040';g.beginPath();g.ellipse(X(0),Z(-10),16*S,24*S,0,0,7);g.fill();g.fillStyle='#a08a66';g.beginPath();g.arc(X(0),Z(-10),6*S,0,7);g.fill();g.fillStyle='#8a8478';g.beginPath();g.arc(X(DX),Z(DZ),1.5*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:34,yaw:Math.PI},size:{}},meta)}

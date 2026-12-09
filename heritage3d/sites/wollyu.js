/* 영동 월류봉(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   '달도 머물다 간다'는 봉우리. 초강천이 휘돌아 흐르는 물가에 깎아지른 바위 봉우리 다섯이 솟고, 물가 바위 언덕 위에 정자 월류정.
   건너편 모래 물가에서 바라보는 경치. 놀이(새 방식): 달 띄우기 — 봉우리 위로 달이 떠올라 머묾. 발굴 탐지. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {buildHall} from './hallkit.js';
import {ringHills} from './ridgekit.js';
const TOUCH=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
export function buildWollyu(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(400);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const rock=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#7e786c';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=80+r()*90|0;q.fillStyle=`rgba(${v},${v-4},${v-10},.5)`;q.fillRect(r()*256,r()*256,1+r()*3,1+r()*2)}for(let i=0;i<24;i++){q.strokeStyle='rgba(40,36,30,.35)';q.lineWidth=1+r()*2;q.beginPath();const x=r()*256;q.moveTo(x,0);q.lineTo(x+(r()-.5)*30,256);q.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 const PK=[[-80,62],[-42,84],[-4,100],[34,90],[72,74]];const peakH=x=>{let h=34;for(const[px,ph]of PK)h=Math.max(h,ph*Math.exp(-(((x-px)/19)**2)));return h};
 const KX=14,KZ=-17;const H=(x,z)=>{if(z>16)return 1+Math.min(3,(z-16)*.05);if(z>-12){const t=(z+12)/28;return -1.6+2.6*Math.max(0,(t-.85)/.15)}const m=-12-z;const cl=peakH(x)*(1-Math.exp(-Math.max(0,m-5)/20))+3*Math.sin(x*.31+z*.17)+1.6*Math.sin(x*.9-z*.5);let y=Math.max(-1.6,cl-1.6);const d=Math.hypot(x-KX,z-KZ)/7.5;if(d<1.25)y=Math.max(y,13*Math.max(0,1-d*d*.66)-1.6+.8*Math.sin(x*1.7+z));return y};
 {const g=new THREE.PlaneGeometry(320,230,240,190);g.rotateX(-Math.PI/2);g.translate(0,0,-50);const p=g.attributes.position,uv=g.attributes.uv,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);uv.setXY(k,x/7,y/7+z/14);c.set(z>16?(r()<.5?'#c8b894':'#b8a888'):z>-12?'#8a8068':'#8a8478').offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
  /* 비탈이 완만한 곳은 초록 */const n=g.attributes.normal,ca=g.attributes.color;for(let k=0;k<p.count;k++){if(p.getZ(k)<-12&&n.getY(k)>.5){const t=new THREE.Color(r()<.5?'#4e6630':'#5a7034');ca.setXYZ(k,t.r,t.g,t.b)}}
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:rock,roughness:.9}));m.receiveShadow=true;m.castShadow=true;G.add(m)}
 /* 초강천 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(900,40),new THREE.MeshStandardMaterial({color:0x4a7a7a,roughness:.04,metalness:.3,transparent:true,opacity:.85}));w.rotation.x=-Math.PI/2;w.position.set(0,-.25,2);G.add(w)}
 /* 월류정 */{const y0=H(KX,KZ);const hi=buildHall({x:KX,z:KZ,ry:Math.PI,W:3.6,D:3.6,nx:1,nz:1,FY:.3,PH:2.4,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,roofScale:1.1,mini,solids:[],light:false});hi.group.position.y=y0-.2;G.add(hi.group)}
 /* 소나무: 정자 언덕·봉우리 마루 */const PN=[];for(let i=0;i<9000&&PN.length<340;i++){const x=-130+r()*260,z=-110+r()*95;const y=H(x,z);const knob=Math.hypot(x-KX,z-KZ)<9;if(!knob&&(z>-20||y<4))continue;if(Math.hypot(x-KX,z-KZ)<2.6)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.2))continue;PN.push([x,z,(knob?6:9)+r()*5])}
 for(let i=0;i<30;i++){const x=-80+r()*160,z=40+r()*30;if(Math.abs(x)<14)continue;PN.push([x,z,9+r()*5])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 ringHills(G,{cx:0,cz:-20,ax:170,az:150,rise:.4,hmax:80,dir:{x:0,z:-1},dirAmp:1.3,seed:400,trees:3600,treeCols:[0x2e4a28,0x34502a,0x3c5a2e],lo:0x5a7034,block:false,solids});
 /* 물가 바위·징검돌 */{const SM=M(0x8a8478,{map:rock});for(let i=0;i<9;i++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.5+r()*.2,1),SM);s.scale.set(1.2,.4,1);s.position.set(-20+i*1.4+(r()-.5)*.4,-.05,15-i*.4);G.add(s)}}
 /* 달 띄우기 */const MOON=new THREE.Mesh(new THREE.SphereGeometry(8,24,16),new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:0}));MOON.position.set(0,60,-160);G.add(MOON);const GLOW=new THREE.Mesh(new THREE.SphereGeometry(13,20,14),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:0,depthWrite:false}));MOON.add(GLOW);const REF=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));REF.rotation.x=-Math.PI/2;REF.scale.set(2.6,5,1);REF.position.set(-12,-.18,2);G.add(REF);
 let moon=0;window.__WLBMOON=()=>{try{window.__H3.ctx().say('봉우리 뒤로 달이 떠올라요…',3)}catch(e){}moon=.001};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!moon){if(MOON.material.opacity>0){MOON.material.opacity=Math.max(0,MOON.material.opacity-dt*.3);GLOW.material.opacity=MOON.material.opacity*.25;REF.material.opacity=MOON.material.opacity*.7}return}moon+=dt;const u=Math.min(1,moon/5);MOON.position.set(-110+u*8,22+u*42,-150);MOON.material.opacity=Math.min(1,moon/1.5);GLOW.material.opacity=MOON.material.opacity*.25;REF.material.opacity=MOON.material.opacity*.7*(.85+.15*Math.sin(moon*3));REF.scale.set(2.6+.2*Math.sin(moon*2),5,1);if(moon>7){moon=0;try{window.__H3.ctx().say('달이 봉우리에 걸려 쉬어 가요. 물에도 달이 비쳐요. 그래서 월류봉이래요.',5);window.__H3.ctx().done('wollyu_moon',100,'달 띄우기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(0,22,2.6,'월류봉','달도 머물다 간다는 다섯 봉우리예요.');
 sp(12,22,2.4,'월류정','물가 바위 언덕 위 작은 정자예요.');
 sp(-10,24,2.4,'달 띄우기','봉우리 위로 달을 띄워 봐요.');
 sp(-30,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'붓 대롱',h:'송시열 선생이 머물던 곳의 붓 대롱이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.16,8),M(0x8a6a3a)))})},
  {n:'백자 조각',h:'조선 백자 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.04,12,1,true,0,2),M(0xf0eee6,{side:THREE.DoubleSide,roughness:.3})))})},
  {n:'그물추',h:'강에서 고기 잡던 그물추예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x6a6a6a));s.scale.set(1.4,.7,1);g.add(s)})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__WLBDIG=()=>{window.__DETECT&&window.__DETECT({key:'wollyu_dig',title:'월류봉 발굴 탐지',emoji:'⛏️',bg:'#1e2420',count:4,TL:150,cand:[[-30,34],[-34,32],[-26,36],[-32,38],[-28,30],[-36,36]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'월류봉 둘레 길은 한천팔경이라 불려요.'})};
 const meta={quest:{t:'달 머무는 봉우리',d:'월류봉, 월류정, 달.',steps:[['월류봉','월류봉'],['월류정','월류정'],['달 띄우기','달 띄우기']]},
  title:'영동 월류봉',hint:'물가에서 봉우리를 바라보고 달을 띄워 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:4,z:30,lines:['영동 월류봉','달도 머물다 가는 봉우리']}},
  npc:[['science',[[-3,28],[-1,28],[-1,31],[-3,31]]]],bounds:[-45,45,12,60],level:()=>'월류봉',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.max(H(x,z),-.9),
  mini:{S:2,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#c8b894';g.fillRect(0,0,300,300);g.fillStyle='#4a7a7a';g.fillRect(0,Z(-12),300,28*S);g.fillStyle='#8a8478';g.fillRect(0,0,300,Z(-12))}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:40,yaw:Math.PI},size:{}},meta)}

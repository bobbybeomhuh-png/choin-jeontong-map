/* 구미 금오산 대혜폭포(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   금오산(976m) 골짜기 바위 절벽에서 떨어지는 대혜폭포(높이 약 27m), 폭포 아래 소(沼)와 흘러내리는 계곡,
   절벽 높은 곳의 작은 굴 도선굴, 골짜기 들머리 정자 채미정(길재를 기려 세움).
   놀이(새 방식): 무지개 띄우기 — 폭포 물보라 위로 무지개가 섬. 발굴 탐지. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mulb} from './sungnyemun.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {buildHall} from './hallkit.js';
import {ringHills} from './ridgekit.js';
const TOUCH=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
export function buildDaehye(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(976);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const rock=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#76716a';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=70+r()*90|0;q.fillStyle=`rgba(${v},${v-3},${v-8},.5)`;q.fillRect(r()*256,r()*256,1+r()*3,1+r()*2)}for(let i=0;i<30;i++){q.strokeStyle='rgba(30,28,24,.35)';q.lineWidth=1+r()*2;q.beginPath();const y=r()*256;q.moveTo(0,y);q.lineTo(256,y+(r()-.5)*30);q.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 const PX=0,PZ=-9,CZ=-17;const H=(x,z)=>{let y=Math.max(0,Math.abs(x)-11)*.9+.6*Math.sin(x*.4+z*.3);if(z<CZ)y=Math.max(y,Math.min(30,(CZ-z)*6)+(z<CZ-5?(CZ-5-z)*.7:0)+1.5*Math.sin(x*.7)+.8*Math.sin(x*1.9+z));const d=Math.hypot(x-PX,(z-PZ)*1.1);if(d<8)y=Math.min(y,-1.6+Math.max(0,d-6)*.8);else if(Math.abs(x+Math.sin(z*.15)*1.2)<2.2&&z>PZ)y=Math.min(y,-1.15);return y};
 {const g=new THREE.PlaneGeometry(200,200,200,200);g.rotateX(-Math.PI/2);g.translate(0,0,0);const p=g.attributes.position,uv=g.attributes.uv,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);uv.setXY(k,x/6,y/6+z/12);c.set(y<-.3?'#6a6458':'#8a8478').offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
  const n=g.attributes.normal,ca=g.attributes.color;for(let k=0;k<p.count;k++){if(p.getY(k)>-.3&&n.getY(k)>.62){const t=new THREE.Color(r()<.5?'#4a6230':'#56702f');ca.setXYZ(k,t.r,t.g,t.b)}}
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:rock,roughness:.9}));m.receiveShadow=true;m.castShadow=true;G.add(m)}
 /* 물: 소 + 계곡 */const WM=new THREE.MeshStandardMaterial({color:0x3e6a62,roughness:.05,metalness:.3,transparent:true,opacity:.85});{const w=new THREE.Mesh(new THREE.CircleGeometry(8.2,40),WM);w.rotation.x=-Math.PI/2;w.scale.set(1,1/1.1,1);w.position.set(PX,-.75,PZ);G.add(w);const s=new THREE.Mesh(new THREE.PlaneGeometry(5,70,1,40),WM);s.rotation.x=-Math.PI/2;s.position.set(0,-.78,PZ+38);const sp=s.geometry.attributes.position;for(let k=0;k<sp.count;k++){const z=PZ+38-sp.getY(k);sp.setX(k,sp.getX(k)-Math.sin(z*.15)*1.2)}G.add(s)}
 /* 폭포 */const FT=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');q.fillStyle='rgba(230,240,245,.55)';q.fillRect(0,0,64,256);for(let i=0;i<160;i++){q.fillStyle=`rgba(255,255,255,${.3+r()*.6})`;q.fillRect(r()*64,r()*256,1+r()*2,8+r()*30)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,3);return t})();
 const FALL=new THREE.Mesh(new THREE.PlaneGeometry(3.2,29,4,10),new THREE.MeshStandardMaterial({map:FT,transparent:true,opacity:.92,roughness:.3,emissive:0x8a9aa0,emissiveIntensity:.35,side:THREE.DoubleSide,depthWrite:false}));{const fp=FALL.geometry.attributes.position;for(let k=0;k<fp.count;k++){const y=fp.getY(k);fp.setX(k,fp.getX(k)*(1+(14.5-y)*.02))}FALL.position.set(PX,13.6,CZ-.35);FALL.rotation.x=-.06;G.add(FALL)}
 const MN=mini?0:300;const mg=new THREE.BufferGeometry();const ma=new Float32Array(MN*3);for(let i=0;i<MN;i++){ma[i*3]=PX+(r()-.5)*6;ma[i*3+1]=r()*4;ma[i*3+2]=CZ+1+r()*4}mg.setAttribute('position',new THREE.BufferAttribute(ma,3));const MIST=new THREE.Points(mg,new THREE.PointsMaterial({color:0xffffff,size:.35,transparent:true,opacity:.45,depthWrite:false}));MIST.frustumCulled=false;if(MN)G.add(MIST);
 /* 도선굴: 절벽 높은 곳의 굴 */{const cv=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),M(0x141210,{roughness:1}));cv.scale.set(2.2,1.6,1);const y=20;cv.position.set(-11,y,CZ-y/6+.6);G.add(cv)}
 /* 채미정 */{const hi=buildHall({x:11,z:24,ry:-Math.PI/2,W:6.4,D:4.6,nx:3,nz:2,FY:.6,PH:2.6,roof:'hip',name:'채미정',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,mini,solids,light:false});G.add(hi.group)}
 /* 나무 */const PN=[];for(let i=0;i<8000&&PN.length<220;i++){const x=-90+r()*180,z=-90+r()*150;const y=H(x,z);if(y<1)continue;if(z>CZ-4&&z<CZ+1&&Math.abs(x)<14)continue;if(Math.abs(x-11)<6&&Math.abs(z-24)<5)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4))continue;PN.push([x,z,7+r()*5])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 if(!mini){try{const T=[];for(let i=0;i<22;i++){const sx=r()<.5?-1:1,x=sx*(11+r()*7),z=PZ+8+r()*50;if(Math.abs(x-11)<6&&Math.abs(z-24)<5)continue;if(Math.abs(x)<4)continue;T.push([x,H(x,z),z,.55+r()*.3,3.2+r()*1.4,[0x4e6e30,0x5a7a34,0x8a6a2a][i%3]])}plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-10,ax:95,az:95,rise:.5,hmax:70,dir:{x:0,z:-1},dirAmp:1.4,seed:976,trees:3000,treeCols:[0x2e4a28,0x34502a,0x5a6a2e],lo:0x5a7034,block:false,solids});
 /* 무지개 띄우기 */const RB=new THREE.Group();RB.position.set(PX,-.7,PZ+1.5);G.add(RB);const RC=[0xe8403a,0xf08a30,0xf0d040,0x50b050,0x3a80e0,0x4a4ab0,0x8a50c0];const RBM=[];RC.forEach((c,i)=>{const m=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,depthWrite:false});RBM.push(m);const t=new THREE.Mesh(new THREE.TorusGeometry(8.6-i*.28,.15,6,60,Math.PI),m);RB.add(t)});
 let rain=0;window.__GMRBOW=()=>{try{window.__H3.ctx().say('물보라에 햇빛이 비쳐요…',3)}catch(e){}rain=.001};
 let tt=0;const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);tt+=dt;FT.offset.y=(FT.offset.y+dt*1.6)%1;if(MN){const a=mg.attributes.position.array;for(let i=0;i<MN;i++){a[i*3+1]+=dt*(.6+(i%5)*.2);a[i*3+2]+=dt*.4;if(a[i*3+1]>5){a[i*3+1]=0;a[i*3+2]=CZ+1+((i*37)%40)/10}}mg.attributes.position.needsUpdate=true}
  if(!rain){if(RBM[0].opacity>0)RBM.forEach(m=>m.opacity=Math.max(0,m.opacity-dt*.25));return}rain+=dt;const o=Math.min(.75,rain/3);RBM.forEach(m=>m.opacity=o);if(MN)MIST.material.opacity=.45+.25*Math.min(1,rain/2);if(rain>6){rain=0;MIST.material.opacity=.45;try{window.__H3.ctx().say('물보라 위에 일곱 빛깔 무지개가 떴어요!',4);window.__H3.ctx().done('daehye_rainbow',100,'무지개 띄우기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-5,4,2.4,'대혜폭포','금오산 절벽에서 떨어지는 높이 27m 폭포예요.');
 sp(5,4,2.2,'무지개 띄우기','물보라 위로 무지개를 띄워 봐요.');
 sp(-6,12,2.2,'도선굴','절벽 높은 곳에 작은 굴이 숨어 있어요.');
 sp(-9,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 spots.push({x:7,y:0,z:24,r:2.4,t:'채미정',h:'고려 선비 길재를 기려 세운 정자예요.'});
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'옛 절집 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.1,10,1,true,0,Math.PI),M(0x5a5a5e,{side:THREE.DoubleSide})))})},
  {n:'토기 조각',h:'옛사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x9a7a5a,{side:THREE.DoubleSide})))})},
  {n:'쇠못',h:'옛 건물에 박던 쇠못이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.008,.004,.12,6),M(0x5a4a3a,{metalness:.6})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__GMRDIG=()=>{window.__DETECT&&window.__DETECT({key:'daehye_dig',title:'금오산 발굴 탐지',emoji:'⛏️',bg:'#1e2420',count:4,TL:150,cand:[[-9,34],[-7,36],[-10,38],[-8,31],[-6,33],[-10,31]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'금오산은 경상북도 첫 도립공원이에요.'})};
 const meta={quest:{t:'폭포 골짜기 나들이',d:'대혜폭포, 무지개, 도선굴.',steps:[['대혜폭포','대혜폭포'],['무지개 띄우기','무지개 띄우기'],['도선굴','도선굴']]},
  title:'구미 금오산 대혜폭포',hint:'골짜기를 올라 폭포 앞에서 무지개를 띄워 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:-5,z:44,lines:['구미 금오산','대혜폭포']}},
  npc:[['science',[[3,40],[5,40],[5,43],[3,43]]]],bounds:[-16,16,-3,52],level:()=>'대혜폭포',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.max(H(x,z),-1),
  mini:{S:2.4,ox:0,oz:14,draw(g,X,Z,S){g.fillStyle='#56702f';g.fillRect(0,0,300,300);g.fillStyle='#76716a';g.fillRect(0,0,300,Z(CZ));g.fillStyle='#3e6a62';g.beginPath();g.arc(X(PX),Z(PZ),8*S,0,7);g.fill();g.fillRect(X(-2.5),Z(PZ),5*S,300)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:46,yaw:Math.PI},size:{}},meta)}

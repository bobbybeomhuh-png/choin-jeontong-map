/* 담양 면앙정 마당(2026-12-08 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   면앙정(전라남도 기념물): 송순(1493~1582)이 1533년 제월봉 언덕 위에 지은 정자. 정면 3칸·옆면 2칸 팔작지붕, 가운데 방 한 칸과 둘레 마루.
   언덕 위 늙은 참나무들 사이에서 너른 들판과 냇물을 내려다봄. 송순의 가사 「면앙정가」의 무대.
   놀이: 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildMyeonang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1533);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 북쪽에 둥근 언덕(높이 9m, 꼭대기 평평), 남쪽은 논 들판, 더 남쪽에 냇물 */
 const D=(x,z)=>Math.hypot(x/26,(z+8)/21);
 const H=(x,z)=>9*ss((1-D(x,z))/.62)+5*ss((-z-30)/40);
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[50,50]);
  const g=new THREE.PlaneGeometry(220,200,180,160);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));const path=Math.abs(x)<1.4&&z>-2&&z<40||Math.abs(z-30)<1.2;
   if(path)c.set('#bcab8a').offsetHSL(0,0,(r()-.5)*.04);else if(z>22&&z<70&&Math.abs(x)<90){const row=Math.floor((z-22)/7),bund=((z-22)%7)<.6||Math.abs((x+200)%14)<.5;c.set(bund?'#8a8a4a':row%2?'#c4ae62':'#b8a85a').offsetHSL(0,0,(r()-.5)*.03)}else c.set(z<-30?'#5e7036':'#7a944a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[110,100])}
 /* 냇물 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(220,7),M(0x4a6a72,{roughness:.08,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,.12,76);G.add(w);solids.push({x0:-110,x1:110,z0:72.5,z1:79.5,y0:-2,y1:2})}
 /* 언덕 오르는 돌계단 */{const ST=stoneMat();for(let z=20;z>-1;z-=.7){const y=H(0,z);const s=new THREE.Mesh(new THREE.BoxGeometry(2.4,.2,.75),ST);s.position.set(0,y+.02,z);s.receiveShadow=true;G.add(s)}}
 /* 면앙정: 정면 3칸·옆 2칸 팔작, 둘레 마루 */
 const TY=H(0,-8);{const n0=solids.length;const h=buildHall({mini,solids,light:false,x:0,z:-8,ry:0,W:7.4,D:5.2,nx:3,nz:2,FY:.75,PH:2.7,roof:'hip',name:'俛仰亭',pillar:0x7a5030,bracket:'ik',bare:true,front:'open',back:'open',left:'open',right:'open',stairs:'front',roofScale:1.05});h.group.position.y+=TY;G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=TY;o.y1+=TY}}}
 /* 가운데 방 한 칸(창호지 문) */{const PT=tex(128,128,(q,w,h)=>{q.fillStyle='#efe6cc';q.fillRect(0,0,w,h);q.strokeStyle='#6a4a2e';q.lineWidth=3;for(let i=0;i<=8;i++){q.beginPath();q.moveTo(i*16,0);q.lineTo(i*16,h);q.stroke();q.beginPath();q.moveTo(0,i*16);q.lineTo(w,i*16);q.stroke()}});const rm=new THREE.Mesh(new THREE.BoxGeometry(2.3,2.2,1.6),new THREE.MeshStandardMaterial({map:PT,roughness:.9}));rm.position.set(0,TY+.75+1.1,-8);G.add(rm);cam.push(rm)}
 /* 언덕 위 늙은 참나무 + 뒤 솔숲 */
 if(!mini){try{plantBroad(G,[[-10,H(-10,-13),-13,1.7,3.6,0x5e7a34],[10,H(10,-14),-14,1.6,3.4,0x6e8a3a],[-11,H(-11,-1),-1,1.5,3.2,0x7a9440],[11,H(11,0),0,1.5,3.2,0x5e7a34],[-17,H(-17,-7),-7,1.3,2.8,0x6e8a3a]],{solids})}catch(e){}}
 const PN=[];for(let i=0;i<1500&&PN.length<90;i++){const x=-95+r()*190,z=-85+r()*60;if(D(x,z)<1.05)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 ringHills(G,{cx:0,cz:10,ax:120,az:110,rise:.4,hmax:34,dir:{x:0,z:-1},dirAmp:1.4,seed:1533,trees:2000,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(3,-1.6,2.6,'면앙정','송순이 1533년 언덕 위에 지은 정자예요.');
 sp(-3.2,-12.4,2.2,'면앙정가','「굽어보면 땅, 우러르면 하늘」, 이 자리에서 가사를 지었대요.');
 sp(5,24,2.6,'들판','정자에서 내려다보던 너른 담양 들판이에요.');
 sp(-8,36,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'붓 뚜껑',h:'선비들이 시를 쓰던 붓의 뚜껑이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.16,8),M(0x6a4a2a)))})},
  {n:'백자 잔',h:'정자에서 벗과 나누던 흰 술잔 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.07,.05,.06,14,1,true),M(0xeae6da,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 때 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'기와 조각',h:'정자 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})}];
 window.__MAGDIG=()=>{window.__DETECT&&window.__DETECT({key:'myeonang_dig',title:'면앙정 발굴 탐지',emoji:'⛏️',bg:'#26221a',count:4,TL:150,cand:[[-8,36],[8,32],[-14,28],[14,40],[-4,46],[6,52]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'면앙정은 시와 노래가 모이던 정자예요.'})};
 const meta={quest:{t:'면앙정 오르기',d:'들판에서 정자까지.',steps:[['들판','들판'],['면앙정','면앙정'],['면앙정가','면앙정가']]},
  title:'담양 면앙정',hint:'돌계단을 올라 정자에서 들판을 내려다봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:4,z:44,lines:['담양 면앙정','송순의 정자 · 1533년']}},
  npc:[['painter',[[-3,42],[-1,42],[-1,46],[-3,46]]]],bounds:[-90,90,-80,72],level:()=>'면앙정',camCap:()=>Infinity,
  baseAt:(x,z)=>H(x,z),fillAvoid:(x,z)=>z>-30,
  mini:{S:1.6,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c4ae62';g.fillRect(0,Z(22),300,48*S);g.fillStyle='#4a6a72';g.fillRect(0,Z(72.5),300,7*S);g.fillStyle='#6a8a3a';g.beginPath();g.ellipse(X(0),Z(-8),26*S,21*S,0,0,7);g.fill();g.fillStyle='#bcab8a';g.fillRect(X(-1.2),Z(-2),2.4*S,42*S);g.fillStyle='#7a5030';g.fillRect(X(-3.7),Z(-10.6),7.4*S,5.2*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:50,yaw:Math.PI},size:{}},meta)}

/* 진도 신비의 바닷길 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   회동리와 모도 사이 약 2.8km 바다가 물때(사리)에 갈라져 너비 40m쯤 모래길이 드러남. 범에 쫓겨 모도로 간 마을 사람들을 그리던 뽕할머니의 기도에 바다가 열렸다는 이야기.
   놀이(새 방식): 물때 기다리기 — 단추를 누르면 바닷물이 빠지며 모래길이 드러나고, 물이 다시 차기 전에 모도까지 건너감. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildJindosea(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1975);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 땅: 남쪽 회동리 뭍(z>20), 북쪽 멀리 모도(z≈-110), 사이는 갯벌과 바다. 모래길은 x≈0 띠 */const SHORE=20,MZ=-110,PW=7;
 const H=(x,z)=>{if(z>SHORE+6)return 1.6;if(z>SHORE)return 1.6*(z-SHORE)/6;const dI=Math.hypot(x*.8,z-MZ);if(dI<22)return Math.max(-1.2,9*Math.exp(-dI*dI/180)-1.2+1.2*(dI<16?1:0));const onP=Math.abs(x-3*Math.sin(z*.03))<PW&&z>MZ;return onP?-.25:-1.4};
 {const g=new THREE.PlaneGeometry(260,240,180,170);g.rotateX(-Math.PI/2);g.translate(0,0,-40);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);if(y>1.2&&z>SHORE)c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);else if(y>.8)c.set('#5e7a3a');else if(y>-.5)c.set('#c8b48a').offsetHSL(0,0,(r()-.5)*.05);else c.set('#6a5a48');col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 바다(물높이가 물때 따라 오르내림) */let WL=.35;const sea=new THREE.Mesh(new THREE.PlaneGeometry(4000,4000),M(0x3a6a82,{roughness:.15,metalness:.25,transparent:true,opacity:.92}));sea.rotation.x=-Math.PI/2;sea.position.set(0,WL,-2000+SHORE);G.add(sea);
 /* 모도 솔숲 + 뭍 솔숲 */const PN=[];for(let i=0;i<3000&&PN.length<120;i++){const x=-110+r()*220,z=-140+r()*200;const onI=Math.hypot(x*.8,z-MZ)<13,onL=z>SHORE+8&&Math.abs(x)>8;if(!onI&&!onL)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<3.6))continue;PN.push([x,z,7+r()*5])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:-1,y1:12});
 /* 뽕할머니 비(뭍 가장자리 작은 돌비) */{const st=new THREE.Mesh(new THREE.BoxGeometry(1.2,2.2,.4),M(0x9a968c));st.position.set(-8,1.6+1.1,SHORE+9);st.castShadow=true;G.add(st);cam.push(st);solids.push({cx:-8,cz:SHORE+9,r:.8,y0:-1,y1:4})}
 /* 길 밖 바다는 못 감(물 빠졌을 때 드러난 길만) */const onPath=(x,z)=>Math.abs(x-3*Math.sin(z*.03))<PW-.6&&z<=SHORE&&z>MZ+14;const onIsle=(x,z)=>Math.hypot(x*.8,z-MZ)<16;
 for(let z=SHORE-1;z>MZ+14;z-=2.4)for(const sd of[-1,1]){const x=3*Math.sin(z*.03)+sd*(PW-.2);solids.push({x0:x-.6,x1:x+.6,z0:z-1.3,z1:z+1.3,y0:-5,y1:6})}
 for(let x=-110;x<=110;x+=2.4){if(Math.abs(x)<PW+1)continue;solids.push({x0:x-1.3,x1:x+1.3,z0:SHORE-.6,z1:SHORE+.6,y0:-5,y1:6})}
 /* 물높이가 길보다 높으면 길도 막힘(물때 놀이) */const gate=[];for(const z of[SHORE-3,MZ+15]){const s={x0:-PW-2,x1:PW+3,z0:z-.8,z1:z+.8,y0:-5,y1:6};solids.push(s);gate.push(s)}
 const setGate=open=>{for(const s of gate){s.y1=open?-9:6}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-5,SHORE+11,2.6,'뽕할머니 비','할머니의 기도에 바다가 열렸다고 전해요.');
 sp(3,SHORE+4,2.6,'바닷길 입구','물때가 되면 바닷물이 갈라져 길이 생겨요.');
 sp(2,MZ+12,2.4,'모도','바닷길 끝 작은 섬이에요.');
 sp(10,SHORE+16,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 /* 물때 기다리기 */let tide=0,tideT=0;const TDOWN=5,TOPEN=70,TUP=6;
 window.__JDTIDE=()=>{if(tide)return;tide=1;tideT=0;try{window.__H3.ctx().say('바닷물이 빠지고 있어요!',3)}catch(e){}};
 const tick=(P,dt)=>{dt=dt||.016;if(tide){tideT+=dt;let w;if(tideT<TDOWN)w=.35-(.35+.9)*tideT/TDOWN;else if(tideT<TDOWN+TOPEN)w=-.9;else if(tideT<TDOWN+TOPEN+TUP)w=-.9+(1.25)*(tideT-TDOWN-TOPEN)/TUP;else{w=.35;tide=0}WL=w;sea.position.y=WL;setGate(WL<-.5);
  if(tideT>TDOWN&&tideT<TDOWN+.05){try{window.__H3.ctx().say('길이 열렸어요! 모도까지 건너가 봐요.',4)}catch(e){}}
  if(tideT>TDOWN+TOPEN-10&&tideT<TDOWN+TOPEN-9.95){try{window.__H3.ctx().say('곧 물이 차요! 뭍이나 섬으로 가요.',4)}catch(e){}}
  if(P&&onIsle(P.x,P.z)&&!window.__JDQ){window.__JDQ=100;try{window.__H3.ctx().done('jindo_sea',100,'바닷길 건너기')}catch(e){}}}};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개껍데기',h:'갯벌에서 캐던 조개 껍데기예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.07,10,6,0,Math.PI*2,0,Math.PI/2),M(0xe8dcc8));c.scale.y=.4;g.add(c)})},
  {n:'그물추',h:'그물을 가라앉히던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.05,.03,6,12),M(0x8a7a6a)))})},
  {n:'옹기 조각',h:'젓갈을 담던 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'조선 때 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__JDDIG=()=>{window.__DETECT&&window.__DETECT({key:'jindosea_dig',title:'바닷길 발굴 탐지',emoji:'⛏️',bg:'#1e2630',count:4,TL:150,cand:[[10,SHORE+16],[20,SHORE+22],[-18,SHORE+18],[-26,SHORE+26],[28,SHORE+30],[-12,SHORE+32]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'진도 바닷길은 물때마다 바다가 열리는 곳이에요.'})};
 const meta={quest:{t:'바닷길 건너기',d:'물때를 기다려 모도까지.',steps:[['뽕할머니 비','뽕할머니 비'],['바닷길 입구','바닷길 입구'],['모도','모도']]},
  title:'진도 신비의 바닷길',hint:'바닷길 입구에서 물때를 기다려 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true,groundY:-6,sign:{x:8,z:SHORE+40,lines:['진도 신비의 바닷길','물때에 열리는 바닷길']}},
  npc:[['science',[[5,SHORE+42],[7,SHORE+42],[7,SHORE+46],[5,SHORE+46]]]],bounds:[-80,80,MZ-20,SHORE+60],level:()=>'바닷길',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(onIsle(x,z))return Math.max(H(x,z),0);if(onPath(x,z))return -.25;return Math.max(H(x,z),0)},
  mini:{S:1.4,ox:0,oz:-40,draw(g,X,Z,S){g.fillStyle='#3a6a82';g.fillRect(0,0,300,300);g.fillStyle='#6e8a44';g.fillRect(0,Z(SHORE),300,300);g.beginPath();g.arc(X(0),Z(MZ),14*S,0,7);g.fill();g.fillStyle='#c8b48a';g.fillRect(X(-PW),Z(MZ+14),PW*2*S,(SHORE-MZ-14)*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:2,z:SHORE+48,yaw:Math.PI},size:{}},meta)}

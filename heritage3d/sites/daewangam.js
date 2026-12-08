/* 울산 대왕암 공원 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   대왕암: 동해로 튀어나온 붉은 바위 곶. 문무대왕의 왕비가 죽어 호국룡이 되어 이 바위 밑에 잠겼다는 이야기. 곶 끝 바위섬까지 철 다리(대왕교)로 건넘.
   해송 숲길(약 1만 5천 그루), 울기등대(1906년 처음 불 밝힘). 바위 결: textures/photo/rock.jpg(Poly Haven CC0). 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export function buildDaewangam(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1906);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const TL=new THREE.TextureLoader();const ld=(f,rx,ry)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 /* 땅: 남쪽이 뭍(솔숲), 북쪽 끝 z≈-14에서 바위 벼랑으로 떨어져 바다 */const EDGE=x=>-14+4*Math.sin(x*.06+1)+2*Math.sin(x*.17);const LANDY=3;
 const H=(x,z)=>{const e=EDGE(x),d=z-e;if(d>4)return LANDY+.25*Math.sin(x*.08)*Math.cos(z*.07);if(d>-3)return LANDY*Math.max(0,(d+3)/7)-4*Math.max(0,1-(d+3)/7)+0;return -5};
 {const g=new THREE.PlaneGeometry(240,200,200,170);g.rotateX(-Math.PI/2);g.translate(0,0,30);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);const path=Math.abs(x-2*Math.sin(z*.05))<1.6&&z>-10;if(y<LANDY-.3)c.set('#8a6a52').offsetHSL(0,0,(r()-.5)*.08);else if(path)c.set('#c2ad86');else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[120,100])}
 /* 바다 */{const sea=new THREE.Mesh(new THREE.PlaneGeometry(4000,3000),M(0x2f5a78,{roughness:.12,metalness:.3}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.6,-1200);G.add(sea);/* 벼랑 끝 막이(다리 자리만 비움) */for(let x=-118;x<=118;x+=2.5){if(Math.abs(x)<2)continue;const e=EDGE(x);solids.push({x0:x-1.4,x1:x+1.4,z0:e-.4,z1:e+.6,y0:-9,y1:12})}}
 /* 붉은 바위(사진 결): 벼랑 아래 덩어리들 + 바위섬 */const RM=M(0xffd4ae,{map:ld('rock.jpg',3,3),roughness:.97,flatShading:false});
 const rock=(x,y,z,s,sy=1,seed=1)=>{let g=new THREE.IcosahedronGeometry(1,4);g.deleteAttribute('normal');g.deleteAttribute('uv');g=mergeVertices(g);/* 면이 따로 놀아 각져 보임 → 꼭짓점 합쳐 부드럽게 */const p=g.attributes.position;for(let i=0;i<p.count;i++){const vx=p.getX(i),vy=p.getY(i),vz=p.getZ(i);/* 12/08 실제 대조: 매끈한 덩이 → 켜켜이 갈라진 붉은 바위(층 결+잔 요철) */const n=1+.26*Math.sin(vx*3.1+seed)*Math.cos(vz*2.7-seed)+.12*Math.sin(vy*5.3+seed*2)+.06*Math.sin(vx*11+vz*9+seed)+.05*Math.abs(Math.sin(vy*14+seed));p.setXYZ(i,vx*n,vy*n*(vy>0?1:.6),vz*n)}{const uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)+p.getZ(i))*.7;uv[i*2+1]=p.getY(i)*.9}g.setAttribute('uv',new THREE.BufferAttribute(uv,2))}g.computeVertexNormals();const m=new THREE.Mesh(g,RM);m.scale.set(s,s*sy,s*(.8+r()*.4));m.position.set(x,y,z);m.rotation.y=r()*6;m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m);return m};
 for(let x=-90;x<=90;x+=5+r()*4){const e=EDGE(x);rock(x,-1.4,e-2-r()*2,2.4+r()*2.6,.9,x)}
 /* 바위섬(곶 끝): 봉우리 몇 개가 엉긴 덩어리, 위는 걸을 수 있는 너른 등 */const IX=0,IZ=-40,ITOP=6;/* 바위섬 둘레 막이(다리 들어오는 남쪽만 비움) */for(let a=0;a<Math.PI*2;a+=.18){const x=IX+Math.sin(a)*9,z=IZ+Math.cos(a)*9;if(Math.abs(x)<2&&z>IZ)continue;solids.push({cx:x,cz:z,r:.9,y0:-9,y1:20})}
 rock(IX,1.5,IZ,9,.62,3);rock(IX-7,0,IZ-4,6,.9,5);rock(IX+8,0,IZ+1,5.5,1.1,7);rock(IX+3,1,IZ-9,6.5,.95,9);rock(IX-4,4,IZ+2,4,1.2,11);
 /* 대왕교(철 아치 다리): 벼랑 끝에서 바위섬 등까지 */const BZ0=EDGE(0)+1,BZ1=IZ+6;{const SM=M(0x5a7a92,{metalness:.6,roughness:.4});const deck=new THREE.Mesh(new THREE.BoxGeometry(2.6,.25,BZ0-BZ1),M(0x8a8a86));deck.position.set(0,(LANDY+ITOP)/2,(BZ0+BZ1)/2);deck.rotation.x=Math.atan2(ITOP-LANDY,BZ0-BZ1);deck.castShadow=true;G.add(deck);cam.push(deck);
  for(const sx of[-1.4,1.4]){const pts=[];for(let i=0;i<=24;i++){const t=i/24;const z=BZ0+(BZ1-BZ0)*t;pts.push(new THREE.Vector3(sx,LANDY+(ITOP-LANDY)*t-2.2+Math.sin(t*Math.PI)*5,z))}const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.16,6),SM);tube.castShadow=true;G.add(tube);
   for(let i=1;i<24;i+=2){const t=i/24,z=BZ0+(BZ1-BZ0)*t,yd=LANDY+(ITOP-LANDY)*t,ya=yd-2.2+Math.sin(t*Math.PI)*5;if(ya>yd+.2){const h=ya-yd;const b=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,h,5),SM);b.position.set(sx,yd+h/2,z);G.add(b)}}
   const rail=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,BZ0-BZ1),SM);rail.position.set(sx*.92,(LANDY+ITOP)/2+1,(BZ0+BZ1)/2);rail.rotation.x=deck.rotation.x;G.add(rail)}
  solids.push({x0:-1.5,x1:-1.3,z0:BZ1,z1:BZ0,y0:-9,y1:20},{x0:1.3,x1:1.5,z0:BZ1,z1:BZ0,y0:-9,y1:20})}
 /* 울기등대: 흰 팔각 탑(뭍 동쪽 솔숲 끝) */const LX=22,LZ=-2;{const t=new THREE.Mesh(new THREE.CylinderGeometry(1.5,2.1,11,8),M(0xf2f0ea,{roughness:.6}));t.position.set(LX,LANDY+5.5,LZ);t.castShadow=true;G.add(t);cam.push(t);const lamp=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,1.6,8),M(0xfff4c0,{emissive:0xffe080,emissiveIntensity:.6,transparent:true,opacity:.85}));lamp.position.set(LX,LANDY+11.8,LZ);G.add(lamp);const cap=new THREE.Mesh(new THREE.ConeGeometry(1.7,1.4,8),M(0xa02a22));cap.position.set(LX,LANDY+13.3,LZ);G.add(cap);const bal=new THREE.Mesh(new THREE.CylinderGeometry(2,2,.25,8),M(0x3a3a3a));bal.position.set(LX,LANDY+11,LZ);G.add(bal);solids.push({cx:LX,cz:LZ,r:2.2,y0:-1,y1:20})}
 /* 해송 숲(길 양옆, 벼랑 끝은 비움) */const PN=[];for(let i=0;i<6000&&PN.length<300;i++){const x=-110+r()*220,z=-4+r()*110;if(z<EDGE(x)+7)continue;if(Math.abs(x-2*Math.sin(z*.05))<4)continue;if(Math.hypot(x-LX,z-LZ)<7)continue;if(Math.abs(x-8)<6&&z>44&&z<60)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<3.4))continue;PN.push([x,z,9+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:-1,y1:12});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(3,24,2.6,'해송 숲길','곧게 뻗은 해송 사이로 바다까지 걸어요.');
 sp(17,-1,2.4,'울기등대','1906년 처음 불을 밝힌 등대예요.');
 sp(2.4,BZ0-2,2.4,'대왕교','붉은 바위섬으로 건너가는 다리예요.');
 sp(-6,44,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개껍데기',h:'옛사람들이 먹고 버린 조개껍데기예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.07,10,6,0,Math.PI*2,0,Math.PI/2),M(0xe8dcc8));c.scale.y=.4;g.add(c)})},
  {n:'토기 조각',h:'옛 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x6a6660,{side:THREE.DoubleSide})))})},
  {n:'그물추',h:'그물을 가라앉히던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.05,.03,6,12),M(0x8a7a6a)))})},
  {n:'옛 등잔',h:'불을 밝히던 작은 등잔이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.07,.05,.04,12),M(0x5a4a3a)))})}];
 window.__DWDIG=()=>{window.__DETECT&&window.__DETECT({key:'daewangam_dig',title:'대왕암 발굴 탐지',emoji:'⛏️',bg:'#1e2630',count:4,TL:150,cand:[[-6,44],[-16,50],[-24,40],[18,48],[26,36],[-10,60]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'대왕암 아래엔 나라를 지키는 용이 잠들었다고 전해요.'})};
 const onDeck=(x,z)=>Math.abs(x)<1.3&&z<=BZ0&&z>=BZ1;
 const meta={quest:{t:'대왕암 둘러보기',d:'솔숲에서 바위섬까지.',steps:[['해송 숲길','해송 숲길'],['울기등대','울기등대'],['대왕교','대왕교']]},
  title:'울산 대왕암 공원',hint:'솔숲을 지나 다리를 건너 바위섬까지 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true,groundY:-6,sign:{x:8,z:56,lines:['울산 대왕암 공원','동해의 붉은 바위섬']}},
  npc:[['science',[[5,58],[7,58],[7,62],[5,62]]]],bounds:[-80,80,-56,80],level:()=>'대왕암',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{if(Math.abs(x)<1.6&&z>BZ0&&z<BZ0+7)return LANDY;if(onDeck(x,z))return LANDY+(ITOP-LANDY)*(BZ0-z)/(BZ0-BZ1);if(Math.hypot(x-IX,z-IZ)<8.5)return ITOP;return Math.max(H(x,z),-2)},
  mini:{S:1.3,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#2f5a78';g.fillRect(0,0,300,300);g.fillStyle='#6e8a44';g.beginPath();g.moveTo(X(-120),Z(130));for(let x=-120;x<=120;x+=6)g.lineTo(X(x),Z(EDGE(x)));g.lineTo(X(120),Z(130));g.fill();g.fillStyle='#b08868';g.beginPath();g.arc(X(IX),Z(IZ),9*S,0,7);g.fill();g.fillStyle='#8a8a86';g.fillRect(X(-1.3),Z(BZ1),2.6*S,(BZ0-BZ1)*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:2,z:62,yaw:Math.PI},size:{}},meta)}

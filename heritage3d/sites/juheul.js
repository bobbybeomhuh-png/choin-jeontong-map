/* 문경새재 제1관문 주흘관 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   문경새재(조령): 영남에서 한양 가던 고갯길. 임진왜란 뒤 1708년 세 관문을 쌓음. 제1관문 주흘관: 골짜기를 가로막은 돌 성벽 가운데 무지개 문(홍예), 위에 팔작지붕 문루.
   앞으로 흙길 옛길, 옆으로 조령천, 양쪽은 산. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {fortWall,archGate} from './seongkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildJuheul(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1708);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 골짜기 땅: 가운데 평평, 양옆(|x|>26) 오르막 */const H=(x,z)=>{const a=Math.max(0,Math.abs(x)-26);return a*a*.016};
 {const g=new THREE.PlaneGeometry(130,200,130,160);g.rotateX(-Math.PI/2);g.translate(0,0,0);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);const path=Math.abs(x-1.5*Math.sin(z*.04))<3.2;if(path)c.set('#c2ad86').offsetHSL(0,0,(r()-.5)*.04);else if(y>.5)c.set('#3e5a2a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 조령천(동쪽 개울) */const CX=18;{const w=new THREE.Mesh(new THREE.PlaneGeometry(4,200),M(0x4a6a72,{roughness:.15,metalness:.2}));w.rotation.x=-Math.PI/2;w.position.set(CX,.05,0);G.add(w);for(let z=-96;z<=96;z+=3)solids.push({x0:CX-2.2,x1:CX+2.2,z0:z-1.6,z1:z+1.6,y0:-5,y1:4});
  for(let i=0;i<60;i++){const z=-96+r()*192,x=CX+(r()<.5?-1:1)*(1.8+r()*.8);const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.3+r()*.5,0),M(0x8a867e));s.position.set(x,.1,z);s.scale.y=.6;G.add(s)}}
 /* 성벽: 골짜기를 가로질러 양쪽 산으로 */const WH=5.2;fortWall(G,solids,[[-46,0,H(-46,0)-1],[-30,0,H(-30,0)-.3],[-6.2,0,0]],{H:WH,T:3});fortWall(G,solids,[[6.2,0,0],[CX-2.6,0,0]],{H:WH,T:3});fortWall(G,solids,[[CX+2.6,0,0],[30,0,H(30,0)-.3],[46,0,H(46,0)-1]],{H:WH,T:3});
 /* 개울이 빠져나가는 수구문(낮은 무지개 구멍) */archGate(G,solids,CX,0,0,{W:5.6,H:WH+.4,T:3,aw:3.2,ah:1.8,par:true,door:false});
 /* 홍예문 + 문루(주흘관) */const t=archGate(G,solids,0,0,0,{W:12.4,H:WH+.4,T:6});{const h=buildHall({x:0,z:0,W:9.6,D:4.2,nx:3,nz:2,FY:t.top-.3,PH:2.7,roof:'hip',bracket:'ik',pillar:0x9a3a26,front:'open',back:'open',left:'open',right:'open',base:false,stairs:'none',rail:true,name:'主屹關',ry:0,mini,solids,light:false,roofScale:.95});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)})}
 /* 길가 나무(느티·단풍) */if(!mini){try{plantBroad(G,[[-16,0,30,1,4.6,0x5e7a34],[11,0,40,.9,4,0xb04a2a],[-17,0,48,.9,4,0xc8782a],[8,0,-20,1,4.6,0x5e7a34],[-10,0,-30,.9,4,0xb04a2a],[-16,0,12,.9,4.2,0x56702e]],{solids})}catch(e){}}
 /* 양쪽 산(주흘산·조령산) */ringHills(G,{cx:0,cz:0,ax:70,az:110,rise:.5,hmax:60,dir:{x:0,z:-1},dirAmp:1.6,seed:1708,trees:4200,treeCols:[0x34502a,0x3c5a2e,0x456232,0x8a5a2a],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(3.4,8,2.8,'주흘관','새재 첫째 관문이에요.');
 sp(2.6,40,2.4,'새재 옛길','과거 보러 한양 가던 고갯길이에요.');
 sp(CX-4,22,2.2,'조령천','관문 옆을 흐르는 맑은 개울이에요.');
 sp(-10,52,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'짚신 조각',h:'고개 넘던 길손의 짚신 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.12,.02,.05),M(0xb8984e)))})},
  {n:'붓대',h:'과거 보러 가던 선비의 붓대예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.18,6),M(0x8a6a3a));c.rotation.z=Math.PI/2;g.add(c)})},
  {n:'기와 조각',h:'문루 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__JHDIG=()=>{window.__DETECT&&window.__DETECT({key:'juheul_dig',title:'새재 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-10,52],[-6,60],[-14,38],[10,48],[-8,-30],[8,-40]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'문경새재는 영남 선비들이 과거 보러 넘던 고개예요.'})};
 const meta={quest:{t:'새재 넘기',d:'옛길 따라 관문을 지나요.',steps:[['새재 옛길','새재 옛길'],['주흘관','주흘관'],['조령천','조령천']]},
  title:'문경새재 주흘관',hint:'옛길을 따라 첫째 관문으로 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,sign:{x:6,z:66,lines:['문경새재 제1관문','주흘관']}},
  npc:[['science',[[-4,66],[-2,66],[-2,70],[-4,70]]]],bounds:[-40,40,-90,90],level:()=>'새재',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1.4,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#6e8a44';g.fillRect(0,0,300,300);g.fillStyle='#c2ad86';g.fillRect(X(-3),Z(-100),6*S,200*S);g.fillStyle='#4a6a72';g.fillRect(X(CX-2),Z(-100),4*S,200*S);g.fillStyle='#8a867e';g.fillRect(X(-46),Z(-1.5),92*S,3*S);g.fillStyle='#9a3a26';g.fillRect(X(-4.8),Z(-2.1),9.6*S,4.2*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:74,yaw:Math.PI},size:{}},meta)}

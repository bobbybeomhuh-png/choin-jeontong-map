/* 나주 금성관 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   금성관(보물): 나주목 객사. 가운데 정청(정면 5칸·측면 4칸 팔작지붕, 크고 높음)에 임금 전패를 모시고, 좌우로 낮은 동익헌·서익헌이 붙음.
   앞에 망화루(2층 누문) → 중삼문 → 너른 마당. 마당 뒤 은행나무 고목(수령 600년쯤). 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {hanokWall} from './hanokkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildGeumseong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1617);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 마당(흙) + 가운데 박석 길 */let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(56,80),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,8);yd.receiveShadow=true;G.add(yd)}
 {const p=new THREE.Mesh(new THREE.PlaneGeometry(3.2,40),M(0xa8a294));p.rotation.x=-Math.PI/2;p.position.set(0,.04,4);p.receiveShadow=true;G.add(p)}
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 정청: 크고 높은 팔작지붕, 높은 기단 */const HZ=-16;bh({x:0,z:HZ,ry:0,W:19,D:11.6,nx:5,nz:4,FY:1.1,PH:4.6,roof:'hip',name:'錦城館',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1.08});
 /* 동익헌·서익헌: 정청보다 낮은 맞배, 붙여 지음 */for(const sx of[-1,1])bh({x:sx*17.2,z:HZ+.6,ry:0,W:15,D:8.4,nx:5,nz:2,FY:.7,PH:3.2,roof:'gable',name:'',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:.92});
 /* 중삼문 + 담 */const ZG=10;bh({x:0,z:ZG,ry:0,W:9,D:3.4,nx:3,nz:1,FY:.3,PH:3.4,roof:'gable',name:'',pillar:0x8a3a26,bracket:'ik',front:['open','open','open'],back:['open','open','open'],left:'wall',right:'wall',stairs:'none',roofScale:.92});
 hanokWall(G,solids,-28,ZG,-4.6,ZG,{TOUCH,extB:0});hanokWall(G,solids,4.6,ZG,28,ZG,{TOUCH,extA:0});hanokWall(G,solids,-28,ZG,-28,-32,{TOUCH});hanokWall(G,solids,28,ZG,28,-32,{TOUCH});hanokWall(G,solids,-28,-32,28,-32,{TOUCH});
 /* 망화루(2층 누문) */const ZM=36;bh({x:0,z:ZM,ry:0,W:9.4,D:5.4,nx:3,nz:2,FY:.4,PH:2.8,loft:{h:2.8,stone:true},roof:'hip',name:'望華樓',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none'});
 /* 은행나무 고목(정청 뒤 좌우) + 바깥 나무 */if(!mini){try{plantBroad(G,[[-24,0,-27,1.9,8.5,0xc8b03a],[24,0,-26,1.8,8,0xbfa838],[-36,0,30,1,4.6,0x5e7a34],[36,0,26,1,4.4,0x56702e]],{solids})}catch(e){}}
 /* 둘레: 금성산 쪽 낮은 산(나주 들) */ringHills(G,{cx:0,cz:2,ax:92,az:92,rise:.5,hmax:22,dir:{x:0,z:-1},dirAmp:2,seed:1617,trees:3000,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(2.6,ZM+5,2.6,'망화루','객사로 들어가는 이층 누문이에요.');
 sp(3,HZ+10,3,'금성관','임금을 상징하는 전패를 모시던 객사예요.');
 sp(-19,-20,2.6,'은행나무','600년쯤 객사를 지켜 온 나무예요.');
 sp(-12,ZG+12,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'객사 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'백자 조각',h:'관아에서 쓰던 흰 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0xeeeae0,{side:THREE.DoubleSide})))})},
  {n:'배 씨앗',h:'나주는 예부터 배로 이름난 고을이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),M(0x3a2a1a));c.scale.set(.6,1,.5);g.add(c)})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__GSDIG=()=>{window.__DETECT&&window.__DETECT({key:'geumseong_dig',title:'금성관 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-12,ZG+12],[12,ZG+14],[-18,ZG+20],[18,ZG+20],[-8,ZG+30],[10,ZG+30]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'금성관은 나주목 객사의 중심 건물이에요.'})};
 const meta={quest:{t:'금성관 둘러보기',d:'망화루에서 은행나무까지.',steps:[['망화루','망화루'],['금성관','금성관'],['은행나무','은행나무']]},
  title:'나주 금성관',hint:'망화루를 지나 금성관 앞마당으로 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:8,z:56,lines:['나주 금성관','나주목 객사']}},
  npc:[['science',[[-4,56],[-2,56],[-2,60],[-4,60]]]],bounds:[-60,60,-60,72],level:()=>'금성관',camCap:()=>Infinity,fillAvoid:()=>true,
  mini:{S:1.9,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(-28),Z(-32),56*S,(ZG+32)*S);g.fillRect(X(-5),Z(ZG),10*S,(ZM-ZG+8)*S);g.fillStyle='#8a3a26';g.fillRect(X(-9.5),Z(HZ-5.8),19*S,11.6*S);g.fillRect(X(-24.7),Z(HZ-3.6),15*S,8.4*S);g.fillRect(X(9.7),Z(HZ-3.6),15*S,8.4*S);g.fillRect(X(-4.7),Z(ZM-2.7),9.4*S,5.4*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:64,yaw:Math.PI},size:{}},meta)}

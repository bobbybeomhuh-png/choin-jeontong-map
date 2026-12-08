/* 청송 송소고택 마당(2026-12-09 새로 지음, 심플하게): 공개 사진·배치도로 간추려 지음. 집은 한국문화정보원 실측 한옥 3D(CC BY, hanokkit).
   1880년 무렵 심호택이 지은 「아흔아홉 칸 집」(국가민속문화유산). 솟을대문을 들어서면 큰사랑채와 작은사랑채,
   작은사랑 앞 헛담(안채가 바로 보이지 않게 막은 낮은 담) 뒤로 ㅁ자 안채. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {placeHanok,hanokWall} from './hanokkit.js';
import {buildHall} from './hallkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildSongso(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1880);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const X0=-28,X1=28,ZF=16,ZB=-36;
 let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0,ZF-ZB),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,(ZF+ZB)/2);yd.receiveShadow=true;G.add(yd)}
 /* 바깥 담 + 솟을대문 */const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false,bare:true,pillar:0x7a5a3a,bracket:'ik',roof:'gable',name:'',stairs:'none',roofScale:.92},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 솟을대문 행랑채(단청 없는 나무, 가운데 칸 지붕만 높이 솟음) */bh({x:0,z:ZF,ry:0,W:22,D:3.2,nx:7,nz:1,FY:.3,PH:2.3,roofScale:.78,front:['wall','wall','wall','open','wall','wall','wall'],back:['wall','wall','wall','open','wall','wall','wall'],left:'wall',right:'wall'});bh({x:0,z:ZF,ry:0,W:3.4,D:3.6,nx:1,nz:1,FY:.3,PH:3.4,front:'open',back:'open',left:'open',right:'open',roofScale:.82});
 hanokWall(G,solids,X0,ZF,-11.2,ZF,{TOUCH,extB:0});hanokWall(G,solids,11.2,ZF,X1,ZF,{TOUCH,extA:0});hanokWall(G,solids,X0,ZF,X0,ZB,{TOUCH});hanokWall(G,solids,X1,ZF,X1,ZB,{TOUCH});hanokWall(G,solids,X0,ZB,X1,ZB,{TOUCH});
 /* 큰사랑채·작은사랑채 */placeHanok(G,solids,'sarang',-9,3,0,{TOUCH});placeHanok(G,solids,'nongga',13,4.6,0,{TOUCH,s:.8});
 /* 헛담(작은사랑 앞, 안채 들어가는 길을 가림) */hanokWall(G,solids,3,10.6,9.5,10.6,{TOUCH});
 /* 안채(ㅁ자): 몸채 + 양 날개 + 앞 담 */placeHanok(G,solids,'hall',0,-27,0,{TOUCH});placeHanok(G,solids,'nongga',-14.2,-14.2,Math.PI/2,{TOUCH,s:.92});placeHanok(G,solids,'nongga',14.2,-14.2,-Math.PI/2,{TOUCH,s:.92});
 hanokWall(G,solids,-17.6,-4,1.6,-4,{TOUCH});hanokWall(G,solids,6.4,-4,17.6,-4,{TOUCH});
 /* 장독대·우물 */{const OM=M(0x4a3020,{roughness:.45});for(let i=0;i<9;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(.42,14,10),OM);o.scale.set(1,1+r()*.5,1);o.position.set(21+(i%3)*1.15,.45,-28+Math.floor(i/3)*1.15);o.castShadow=true;G.add(o)}const b=new THREE.Mesh(new THREE.BoxGeometry(4,.3,4),M(0x9a948a));b.position.set(22.2,.15,-26.8);G.add(b);solids.push({x0:20,x1:24.4,z0:-29,z1:-24.6,y0:-1,y1:1.2})
  const w=new THREE.Mesh(new THREE.CylinderGeometry(.9,1,.8,16,1,true),M(0x8a847a,{side:THREE.DoubleSide}));w.position.set(-22,.4,-6);G.add(w);solids.push({cx:-22,cz:-6,r:1.1,y0:-1,y1:1.2})}
 /* 나무: 담 밖 소나무·느티, 안 배롱나무 */if(!mini){try{plantBroad(G,[[-36,0,24,1,4.6,0x56702e],[44,0,30,1,4.8,0x5e7a34],[-38,0,-20,1,5,0x56702e],[38,0,-14,1,4.6,0x5e7a34]],{solids})}catch(e){}}
 /* 둘레: 청송 산골 */ringHills(G,{cx:0,cz:-6,ax:88,az:86,rise:.5,hmax:46,dir:{x:0,z:-1},dirAmp:1.6,seed:1880,trees:3800,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,22,2.6,'솟을대문','가운데 지붕만 높이 솟은 대문채예요.');
 sp(-9,11,2.4,'큰사랑채','집주인이 손님을 맞던 바깥채예요.');
 sp(6,13.4,2.2,'헛담','안채가 바로 안 보이게 막은 낮은 담이에요.');
 sp(0,-12,2.6,'안채','ㅁ자로 둘러싼 살림채예요.');
 sp(30,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'백자 조각',h:'사랑채에서 쓰던 백자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.08,.05,12,1,true,0,2),M(0xe8e4d8,{side:THREE.DoubleSide})))})},
  {n:'놋숟가락',h:'안채 부엌의 놋숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.16,.012,.025),M(0xb8984a,{metalness:.7})))})},
  {n:'문고리',h:'방문에 달던 쇠 문고리예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.01,6,16),M(0x4a4440,{metalness:.6}));g.add(c)})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__SOSODIG=()=>{window.__DETECT&&window.__DETECT({key:'songso_dig',title:'송소고택 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[30,34],[38,28],[22,40],[42,40],[-30,34],[-38,30]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'송소고택은 아흔아홉 칸 큰 집이에요.'})};
 const meta={quest:{t:'아흔아홉 칸 집',d:'대문에서 안채까지.',steps:[['솟을대문','솟을대문'],['헛담','헛담'],['안채','안채']]},
  title:'청송 송소고택',hint:'솟을대문으로 들어가 헛담 뒤 안채까지 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:9,z:42,lines:['청송 송소고택','아흔아홉 칸 집']}},
  npc:[['science',[[-4,42],[-2,42],[-2,46],[-4,46]]]],bounds:[-60,60,-60,62],level:()=>'송소고택',camCap:()=>Infinity,fillAvoid:()=>true,
  mini:{S:2.4,ox:0,oz:-6,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(X0),Z(ZB),(X1-X0)*S,(ZF-ZB)*S);g.fillStyle='#5a5450';g.fillRect(X(-17),Z(-2),16*S,10*S);g.fillRect(X(6),Z(2.3),14*S,5.7*S);g.fillRect(X(-9.7),Z(-30.7),19.4*S,7.4*S);g.fillRect(X(-17.5),Z(-22),6.5*S,16*S);g.fillRect(X(11),Z(-22),6.5*S,16*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:50,yaw:Math.PI},size:{}},meta)}

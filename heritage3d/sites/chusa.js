/* 예산 추사 고택 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   추사 김정희(1786~1856)가 태어나 자란 사대부 집. 단청 없는 집: 대문간채 → ㄱ자 사랑채(앞에 해시계 돌기둥 「石年」) → 뒤 ㅁ자 안채 → 맨 뒤 높은 곳 사당.
   놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {hanokWall} from './hanokkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildChusa(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1786);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(44,66),YM);yd.rotation.x=-Math.PI/2;yd.position.set(2,.02,-10);yd.receiveShadow=true;G.add(yd)}
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false,bare:true,pillar:0x7a5a3a,bracket:'ik',roof:'gable',name:'',stairs:'front',roofScale:.92},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 대문간채(가운데 대문) */const ZD=18;bh({x:4,z:ZD,ry:0,W:13,D:3.8,nx:5,nz:1,FY:.3,PH:2.6,front:['wall','wall','open','wall','wall'],back:['wall','wall','open','wall','wall'],left:'wall',right:'wall',stairs:'none'});
 /* 사랑채(ㄱ자): 동서로 긴 채 + 서쪽 끝에서 앞으로 꺾인 채 */bh({x:-3,z:3,ry:0,W:11,D:5,nx:4,nz:2,FY:.8,PH:2.8,front:'door',back:'wall',left:'wall',right:'wall'});
 bh({x:-11,z:9,ry:Math.PI/2,W:7,D:5,nx:2,nz:2,FY:.8,PH:2.8,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none'});
 /* 해시계 돌기둥 「石年」(사랑채 앞) */{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');q.fillStyle='#a8a296';q.fillRect(0,0,64,256);for(let i=0;i<500;i++){const v=140+(r()*60|0);q.fillStyle=`rgba(${v},${v-3},${v-8},.5)`;q.fillRect(r()*64,r()*256,2,2)}q.fillStyle='#3e3a34';q.font='bold 40px serif';q.textAlign='center';q.fillText('石',32,70);q.fillText('年',32,120);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const SM=M(0xffffff,{map:t}),PM=M(0xa8a296);
  const p=new THREE.Mesh(new THREE.BoxGeometry(.34,1.3,.34),[PM,PM,PM,PM,SM,PM]);p.position.set(3,.65+.2,9.5);p.castShadow=true;G.add(p);cam.push(p);const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.2,.7),PM);b.position.set(3,.1,9.5);G.add(b);solids.push({cx:3,cz:9.5,r:.45,y0:-1,y1:2})}
 /* 안채(ㅁ자): 뒤채·앞채·좌우 날개, 가운데 안마당 */const AX=8;bh({x:AX,z:-20.5,ry:0,W:14,D:5,nx:6,nz:2,FY:.7,PH:2.7,front:'door',back:'wall',left:'wall',right:'wall'});
 bh({x:AX,z:-7.5,ry:Math.PI,W:14,D:4,nx:6,nz:1,FY:.5,PH:2.5,front:'door',back:['wall','wall','open','wall','wall','wall'],left:'wall',right:'wall',stairs:'none',entry:2});
 for(const sx of[-1,1])bh({x:AX+sx*5,z:-13.75,ry:sx*Math.PI/2*-1,W:8.5,D:4,nx:3,nz:1,FY:.5,PH:2.5,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none'});
 /* 사당(뒤 높은 곳, 돌계단) */const SY=1.6,SZ=-34;{const st=new THREE.Mesh(new THREE.BoxGeometry(12,SY,8),M(0xa8a296));st.position.set(AX,SY/2,SZ);st.castShadow=st.receiveShadow=true;G.add(st);cam.push(st);for(let i=0;i<4;i++){const h=SY*(i+1)/4;const s=new THREE.Mesh(new THREE.BoxGeometry(2.4,h,.45),M(0xb0aa9e));s.position.set(AX,h/2,SZ+4+.45*(4-i)-.225);s.castShadow=s.receiveShadow=true;G.add(s)}
  solids.push({x0:AX-6,x1:AX-1.2,z0:SZ+3.7,z1:SZ+4.2,y0:-1,y1:SY-.2},{x0:AX+1.2,x1:AX+6,z0:SZ+3.7,z1:SZ+4.2,y0:-1,y1:SY-.2});
  const n0=solids.length;bh({x:AX,z:SZ-.5,ry:0,W:5.4,D:4,nx:3,nz:1,FY:.4,PH:2.4,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none'});G.children[G.children.length-1].position.y+=SY;for(let i=n0;i<solids.length;i++){const s=solids[i];if(s.y0!=null){s.y0+=SY;s.y1+=SY}}}
 /* 담장(대문 자리 비움) */const WX0=-18,WX1=22,WZ0=-40,WZ1=ZD;hanokWall(G,solids,WX0,WZ1,-2.5,WZ1,{TOUCH,extB:0});hanokWall(G,solids,10.5,WZ1,WX1,WZ1,{TOUCH,extA:0});hanokWall(G,solids,WX0,WZ1,WX0,WZ0,{TOUCH});hanokWall(G,solids,WX1,WZ1,WX1,WZ0,{TOUCH});hanokWall(G,solids,WX0,WZ0,WX1,WZ0,{TOUCH});
 /* 나무: 담 밖 소나무·느티나무 */if(!mini){try{plantBroad(G,[[-28,0,14,1.1,5,0x4a6a30],[32,0,10,1.1,4.8,0x56702e],[-26,0,-30,1.2,5.4,0x4a6a30],[30,0,-34,1.1,5,0x56702e]],{solids})}catch(e){}}
 /* 둘레: 뒤(북) 오석산 솔숲 */ringHills(G,{cx:2,cz:-8,ax:84,az:86,rise:.5,hmax:30,dir:{x:0,z:-1},dirAmp:2.2,seed:1786,trees:3200,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-2,8.5,2.4,'사랑채','추사 김정희가 손님을 맞고 글을 쓰던 곳이에요.');
 sp(4.6,11.4,2,'석년','그림자로 시간을 재던 해시계 돌기둥이에요.');
 sp(AX+1.4,-4,2.4,'안채','집안 살림을 하던 ㅁ자 집이에요.');
 sp(-6,26,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'벼루 조각',h:'먹을 갈던 돌벼루 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.14,.03,.1),M(0x2e2c2a)))})},
  {n:'먹 조각',h:'글씨를 쓰던 먹 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.025,.03),M(0x1a1a1a,{roughness:.5})))})},
  {n:'백자 조각',h:'사대부 집에서 쓰던 흰 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0xeeeae0,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__CSDIG=()=>{window.__DETECT&&window.__DETECT({key:'chusa_dig',title:'추사 고택 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-6,26],[8,28],[-14,32],[16,30],[-2,38],[12,40]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'추사 김정희는 추사체를 만든 조선의 서예가예요.'})};
 const meta={quest:{t:'추사 고택 둘러보기',d:'사랑채에서 안채까지.',steps:[['사랑채','사랑채'],['석년','석년'],['안채','안채']]},
  title:'예산 추사 고택',hint:'대문을 지나 사랑채 앞 돌기둥을 찾아봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:14,z:34,lines:['예산 추사 고택','추사 김정희가 자란 집']}},
  npc:[['science',[[-4,36],[-2,36],[-2,40],[-4,40]]]],bounds:[-55,55,-60,60],level:()=>'추사 고택',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{if(Math.abs(x-AX)<6&&z<SZ+4&&z>SZ-4)return SY;if(Math.abs(x-AX)<1.2&&z>=SZ+4&&z<SZ+5.8)return SY*Math.min(1,(SZ+5.8-z)/1.8);return 0},
  mini:{S:2.2,ox:2,oz:-10,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(WX0),Z(WZ0),(WX1-WX0)*S,(WZ1-WZ0)*S);g.fillStyle='#7a5a3a';g.fillRect(X(-2.5),Z(ZD-1.9),13*S,3.8*S);g.fillRect(X(-8.5),Z(.5),11*S,5*S);g.fillRect(X(-13.5),Z(5.5),5*S,7*S);g.fillRect(X(AX-7),Z(-23),14*S,5*S);g.fillRect(X(AX-7),Z(-9.5),14*S,4*S);g.fillRect(X(AX-7),Z(-18),4*S,8.5*S);g.fillRect(X(AX+3),Z(-18),4*S,8.5*S);g.fillRect(X(AX-2.7),Z(SZ-2.5),5.4*S,4*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:4,z:42,yaw:Math.PI},size:{}},meta)}

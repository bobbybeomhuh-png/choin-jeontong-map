/* 통영 삼도수군통제영 세병관 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   세병관(국보): 1605년 지은 통제영 객사. 정면 9칸·측면 5칸 단층 팔작지붕, 벽 없이 기둥 50개만 선 넓은 마루, 높은 장대석 기단.
   남쪽 아래에서 망일루(2층 누문) → 지과문(삼문) → 기단 돌계단 → 세병관. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {hanokWall} from './hanokkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildTongjeyeong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1605);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 화강암 장대석 결 */const gTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#b4aea2';q.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=148+(r()*70|0);q.fillStyle=`rgba(${v},${v-4},${v-10},.5)`;q.fillRect(r()*256,r()*256,2,2)}q.strokeStyle='rgba(78,74,68,.5)';q.lineWidth=2;for(let y=0;y<256;y+=64){q.beginPath();q.moveTo(0,y);q.lineTo(256,y);q.stroke();for(let x=(y/64%2)*80;x<256;x+=160){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+64);q.stroke()}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();
 const GM=(rx,ry)=>{const t=gTex.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return M(0xd0cabe,{map:t})};
 const box=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b);return b};
 /* 마당(흙) */let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(64,92),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,4);yd.receiveShadow=true;G.add(yd)}
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 세병관 기단(장대석 두 단) + 가운데 넓은 돌계단 */const TOPY=1.5,HZ=-16,BW=36,BD=22,SW=9,SN=5,SD=.5;
 box(BW,TOPY,BD,0,TOPY/2,HZ,GM(7,.6));box(BW+.6,.12,BD+.6,0,TOPY+.06,HZ,M(0xbab4a8));
 {for(let i=0;i<SN;i++){const h=TOPY*(i+1)/SN;box(SW,h,SD,0,h/2,HZ+BD/2+SD*(SN-i)-SD/2,GM(2,.25))}}
 const BZ1=HZ+BD/2;solids.push({x0:-BW/2,x1:-SW/2,z0:BZ1-.6,z1:BZ1+.2,y0:-1,y1:TOPY-.2},{x0:SW/2,x1:BW/2,z0:BZ1-.6,z1:BZ1+.2,y0:-1,y1:TOPY-.2},{x0:-BW/2-.3,x1:-BW/2+.3,z0:HZ-BD/2,z1:BZ1,y0:-1,y1:TOPY-.2},{x0:BW/2-.3,x1:BW/2+.3,z0:HZ-BD/2,z1:BZ1,y0:-1,y1:TOPY-.2},{x0:-BW/2,x1:BW/2,z0:HZ-BD/2-.3,z1:HZ-BD/2+.3,y0:-1,y1:TOPY-.2});
 /* 세병관: 9×5칸, 사방 트인 마루 */const HW=29.6,HD=15.2,HFY=.7;const n0=solids.length;
 bh({x:0,z:HZ,ry:0,W:HW,D:HD,nx:9,nz:5,FY:HFY,PH:4.6,roof:'hip',name:'洗兵館',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',inner:true,floor:true,stairs:'front',roofScale:1.05});
 G.children[G.children.length-1].position.y+=TOPY;
 /* 기둥(동그란 것)만 남기고 높이 올림, 마루 위는 baseAt로 걸음 */{const keep=[];for(let i=n0;i<solids.length;i++){const s=solids[i];if(s.r!=null&&s.r<.6){s.y0=(s.y0??-1)+TOPY;s.y1=(s.y1??6)+TOPY;keep.push(s)}}solids.length=n0;solids.push(...keep)}
 /* 지과문(삼문) + 좌우 담 */const ZG=14;bh({x:0,z:ZG,ry:0,W:9,D:3.4,nx:3,nz:1,FY:.3,PH:3.4,roof:'gable',name:'止戈門',pillar:0x8a3a26,bracket:'ik',front:['open','open','open'],back:['open','open','open'],left:'wall',right:'wall',stairs:'none',roofScale:.92});
 hanokWall(G,solids,-26,ZG,-4.6,ZG,{TOUCH,extB:0});hanokWall(G,solids,4.6,ZG,26,ZG,{TOUCH,extA:0});hanokWall(G,solids,-26,ZG,-26,-32,{TOUCH});hanokWall(G,solids,26,ZG,26,-32,{TOUCH});hanokWall(G,solids,-26,-32,26,-32,{TOUCH});
 /* 망일루(2층 누문, 아래 가운데 통로) */const ZM=40;bh({x:0,z:ZM,ry:0,W:9.4,D:5.6,nx:3,nz:2,FY:.4,PH:2.8,loft:{h:2.8,stone:true},roof:'hip',name:'望日樓',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none'});
 /* 나무: 마당 가 느티나무·배롱나무 */if(!mini){try{plantBroad(G,[[12,0,50,.8,2.6,0x8a5a6a],[-32,0,-8,1.1,5,0x56702e],[32,0,-2,1.1,5,0x56702e]],{solids})}catch(e){}}
 /* 둘레: 여황산 솔숲(북쪽 높게, 남쪽 강구안 쪽 낮게) */ringHills(G,{cx:0,cz:4,ax:96,az:96,rise:.5,hmax:38,dir:{x:0,z:-1},dirAmp:2.4,seed:1605,trees:3600,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h,y=0)=>spots.push({x,y,z,r:rr,t,h});
 sp(2.6,ZM+5,2.6,'망일루','통제영으로 들어가는 이층 누문이에요.');
 sp(2.6,ZG+4,2.4,'지과문','창을 멈춘다는 뜻의 문이에요.');
 sp(3,HZ+4,3.2,'세병관','기둥 50개가 받치는 큰 마루예요.',TOPY+HFY);
 sp(-12,ZG+10,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'화살촉',h:'수군이 쓰던 쇠 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.14,4),M(0x5a4a3a,{metalness:.5})))})},
  {n:'자개 조각',h:'통영 나전칠기에 쓰던 조개 껍데기예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CircleGeometry(.07,7),M(0xdfe6ee,{metalness:.4,roughness:.25,side:THREE.DoubleSide}));c.rotation.x=-Math.PI/2;g.add(c)})},
  {n:'기와 조각',h:'관아 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__TJDIG=()=>{window.__DETECT&&window.__DETECT({key:'tongjeyeong_dig',title:'통제영 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-12,ZG+10],[12,ZG+12],[-18,ZG+20],[18,ZG+22],[-8,ZG+30],[10,ZG+32]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'세병관은 삼도수군통제영의 중심 건물이에요.'})};
 const onHall=(x,z)=>Math.abs(x)<HW/2+.3&&z>HZ-HD/2-.3&&z<HZ+HD/2+.3;
 const meta={quest:{t:'통제영 둘러보기',d:'망일루에서 세병관까지.',steps:[['망일루','망일루'],['지과문','지과문'],['세병관','세병관']]},
  title:'통영 세병관',hint:'망일루와 지과문을 지나 세병관 마루에 올라 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:8,z:58,lines:['통영 삼도수군통제영','세병관']}},
  npc:[['science',[[-4,58],[-2,58],[-2,62],[-4,62]]]],bounds:[-70,70,-70,80],level:()=>'세병관',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{if(onHall(x,z))return TOPY+HFY;if(Math.abs(x)<BW/2&&z<BZ1&&z>HZ-BD/2)return TOPY;if(Math.abs(x)<SW/2&&z>=BZ1&&z<BZ1+SN*SD)return TOPY*Math.min(1,(BZ1+SN*SD-z)/(SN*SD));return 0},
  mini:{S:1.8,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(-26),Z(-32),52*S,(ZG+32)*S);g.fillRect(X(-5),Z(ZG),10*S,(ZM-ZG+8)*S);g.fillStyle='#b8b2a6';g.fillRect(X(-BW/2),Z(HZ-BD/2),BW*S,BD*S);g.fillStyle='#8a3a26';g.fillRect(X(-HW/2),Z(HZ-HD/2),HW*S,HD*S);g.fillRect(X(-4.7),Z(ZM-2.8),9.4*S,5.6*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:66,yaw:Math.PI},size:{}},meta)}

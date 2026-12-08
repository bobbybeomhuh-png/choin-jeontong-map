/* 천안 독립기념관 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1987년 국민 성금으로 세움. 들어서면 하늘로 솟은 「겨레의 탑」(높이 51m, 두 날개가 비상하는 모양), 너른 겨레의 큰마당, 맨 끝에 기와 팔작지붕의 큰 「겨레의 집」.
   길가에 태극기 마당. 뒤로 흑성산. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildDongnip(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1987);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 큰마당(돌바닥) */{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#b0a898';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=150+(r()*60|0);q.fillStyle=`rgba(${v},${v-3},${v-8},.45)`;q.fillRect(r()*256,r()*256,2,2)}q.strokeStyle='rgba(90,86,80,.4)';q.lineWidth=2;for(let k=0;k<=256;k+=64){q.beginPath();q.moveTo(k,0);q.lineTo(k,256);q.stroke();q.beginPath();q.moveTo(0,k);q.lineTo(256,k);q.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(16,40);t.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(64,160),M(0xb8b2a8,{map:t}));pl.rotation.x=-Math.PI/2;pl.position.set(0,.03,-10);pl.receiveShadow=true;G.add(pl)}
 /* 겨레의 탑: 두 날개가 위로 솟아 끝이 서로 다가감 */const TZ=40,TH=51;{const WM=M(0xe8e4dc,{roughness:.6});for(const s of[-1,1]){const g=new THREE.BoxGeometry(1,TH,1,1,60,1);const p=g.attributes.position;for(let k=0;k<p.count;k++){const lx=p.getX(k),ly=p.getY(k),lz=p.getZ(k);const t=(ly+TH/2)/TH;const w=5.4*(1-t)+.8*t,d=2.2*(1-t)+.5*t;const cx=s*(2.2+5.5*Math.sin(Math.PI*t*.9)*(1-t*.55));p.setXYZ(k,cx+lx*w*(s>0?1:1),ly+TH/2,lz*d+(-2.5*Math.sin(Math.PI*t)))}g.computeVertexNormals();const m=new THREE.Mesh(g,WM);m.position.set(0,0,TZ);m.castShadow=true;G.add(m);cam.push(m)}
  const b=new THREE.Mesh(new THREE.CylinderGeometry(12,12.6,.8,40),M(0xa8a296));b.position.set(0,.4,TZ);b.receiveShadow=true;G.add(b);solids.push({cx:-4,cz:TZ,r:4.4,y0:-1,y1:60},{cx:4,cz:TZ,r:4.4,y0:-1,y1:60})}
 /* 태극기 마당: 길 양옆 깃대 줄 */{const c=document.createElement('canvas');c.width=96;c.height=64;const q=c.getContext('2d');q.fillStyle='#f6f4ee';q.fillRect(0,0,96,64);q.save();q.translate(48,32);q.rotate(-.59);q.fillStyle='#c8102e';q.beginPath();q.arc(0,0,16,Math.PI,0);q.fill();q.fillStyle='#003478';q.beginPath();q.arc(0,0,16,0,Math.PI);q.fill();q.fillStyle='#c8102e';q.beginPath();q.arc(-8,0,8,0,Math.PI*2);q.fill();q.fillStyle='#003478';q.beginPath();q.arc(8,0,8,0,Math.PI*2);q.fill();q.restore();q.fillStyle='#111';for(const[x,y,a]of[[16,12,.59],[80,12,-.59],[16,52,-.59],[80,52,.59]]){q.save();q.translate(x,y);q.rotate(a);for(let i=-1;i<=1;i++)q.fillRect(-7,i*4-1.2,14,2.4);q.restore()}
  const ft=new THREE.CanvasTexture(c);ft.colorSpace=THREE.SRGBColorSpace;const FM=M(0xffffff,{map:ft,side:THREE.DoubleSide,roughness:.8}),PM=M(0xd8d8d4,{metalness:.5,roughness:.4});
  const flags=[];for(const sx of[-1,1])for(let i=0;i<16;i++){const x=sx*(34+(i%2)*3),z=66-i*7;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,7,6),PM);pole.position.set(x,3.5,z);G.add(pole);const fg=new THREE.PlaneGeometry(1.8,1.2,6,1);const f=new THREE.Mesh(fg,FM);f.position.set(x+sx*-.95,6.3,z);G.add(f);flags.push([f,fg,i])}
  if(!mini){let tt=0;var tickF=(P,dt)=>{tt+=dt||.016;for(const[f,fg,i]of flags){const p=fg.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,Math.sin(tt*3+x*2.6+i)*.12*(x+.9))}p.needsUpdate=true}}}}
 /* 겨레의 집: 큰 기와 팔작지붕 */const HZ=-74;bh0:{const h=buildHall({x:0,z:HZ,ry:0,W:76,D:30,nx:9,nz:4,FY:2.4,PH:12,roof:'hip',name:'겨레의 집',pillar:0x8a3a26,bracket:'dapo',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1.6,mini,solids,light:false});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)})}
 /* 잔디 띠·나무 */if(!mini){try{plantBroad(G,[[-46,0,20,1.1,5,0x56702e],[46,0,24,1.1,5,0x5e7a34],[-48,0,-30,1.2,5.4,0x56702e],[48,0,-34,1.2,5.4,0x5e7a34],[-44,0,70,1,4.6,0x4a6a30],[44,0,72,1,4.6,0x56702e]],{solids})}catch(e){}}
 /* 둘레: 흑성산 */ringHills(G,{cx:0,cz:-10,ax:110,az:120,rise:.5,hmax:48,dir:{x:0,z:-1},dirAmp:2.2,seed:1987,trees:4200,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,TZ+16,3.2,'겨레의 탑','하늘로 날아오르는 겨레를 뜻하는 51m 탑이에요.');
 sp(30,40,2.6,'태극기 마당','길 따라 태극기가 펄럭여요.');
 sp(0,HZ+26,3.4,'겨레의 집','국민 성금으로 지은 큰 기와집이에요.');
 sp(-22,56,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'태극기 단추',h:'옛 독립운동가 옷에 달린 단추예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.01,16),M(0xc8b070,{metalness:.6}));g.add(c)})},
  {n:'편지 조각',h:'몰래 주고받던 독립운동 편지 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.12,.005,.08),M(0xe8dcc0)))})},
  {n:'백자 조각',h:'옛 집에서 쓰던 흰 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0xeeeae0,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__DNDIG=()=>{window.__DETECT&&window.__DETECT({key:'dongnip_dig',title:'독립기념관 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-22,56],[22,60],[-26,70],[24,74],[-18,80],[16,82]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'독립기념관은 나라를 되찾으려 애쓴 분들을 기리는 곳이에요.'})};
 const meta={quest:{t:'독립기념관 걷기',d:'겨레의 탑에서 겨레의 집까지.',steps:[['겨레의 탑','겨레의 탑'],['태극기 마당','태극기 마당'],['겨레의 집','겨레의 집']]},
  title:'천안 독립기념관',hint:'겨레의 탑을 지나 겨레의 집까지 걸어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:10,z:84,lines:['천안 독립기념관','겨레의 탑과 겨레의 집']}},
  npc:[['science',[[-6,84],[-4,84],[-4,88],[-6,88]]]],bounds:[-60,60,-100,96],level:()=>'독립기념관',camCap:()=>Infinity,fillAvoid:()=>true,tick:(P,dt)=>{if(typeof tickF==='function')tickF(P,dt)},
  mini:{S:1.3,ox:0,oz:-4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#b0a898';g.fillRect(X(-32),Z(-90),64*S,160*S);g.fillStyle='#e8e4dc';g.beginPath();g.arc(X(0),Z(TZ),8*S,0,7);g.fill();g.fillStyle='#8a3a26';g.fillRect(X(-38),Z(HZ-15),76*S,30*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:92,yaw:Math.PI},size:{}},meta)}

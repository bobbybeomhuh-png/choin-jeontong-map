/* 계룡 동학사(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   계룡산 동쪽 골짜기, 맑은 계곡 곁의 비구니 절. 돌 축대 위 대웅전(정면 3칸 팔작), 앞마당 삼층석탑, 양옆 요사채,
   계곡을 따라 오르는 숲길. 뒤로 계룡산 바위 봉우리. 초파일엔 마당 가득 연등.
   놀이(새 방식): 연등 밝히기 — 마당 위 줄마다 연등이 하나씩 켜짐. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildDonghaksa(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(724);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 const SX=-17;/* 계곡 */const TY=1.6;/* 대웅전 축대 높이 */
 const H=(x,z)=>{const dx=x-SX;if(Math.abs(dx)<3.2)return -1.2+Math.max(0,Math.abs(dx)-2)*.6+z*-.01;if(dx<0)return Math.min(30,(-dx-3.2)*1.2)+.3*Math.sin(z*.3);let y=0;if(x>14)y=(x-14)*.9;if(z<-34)y=Math.max(y,(-34-z)*1.1);return y+.15*Math.sin(x*.4+z*.3)};
 {const g=new THREE.PlaneGeometry(220,220,180,180);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const yard=x>-12&&x<12&&z>-30&&z<6;c.set(y<-.5?'#6a6658':yard?(r()<.5?'#b8ac94':'#aca088'):(r()<.5?'#56702f':'#4e682c')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(4.4,200),new THREE.MeshStandardMaterial({color:0x4a7a78,roughness:.05,metalness:.3,transparent:true,opacity:.8}));w.rotation.x=-Math.PI/2;w.position.set(SX,-.75,0);G.add(w);const RM=M(0x8a867a);for(let i=0;i<70;i++){const z=-60+r()*120,x=SX+(r()-.5)*5;const s=.3+r()*.7;const o=new THREE.Mesh(new THREE.DodecahedronGeometry(s,1),RM);o.scale.set(1.3,.55,1);o.position.set(x,H(x,z)-.1,z);o.rotation.set(r(),r(),r());G.add(o)}}
 /* 축대(장대석) + 계단 */const STM=M(0xa49c88,{roughness:.85});{const t=new THREE.Mesh(new THREE.BoxGeometry(24,TY,12),STM);t.position.set(0,TY/2,-35);t.receiveShadow=true;t.castShadow=true;G.add(t);solids.push({x0:-12,x1:12,y0:0,y1:TY,z0:-41,z1:-29.6});for(let k=0;k<4;k++){const st=new THREE.Mesh(new THREE.BoxGeometry(4,TY*(k+1)/4,.5),STM);st.position.set(0,TY*(k+1)/8,-28.8+(3-k)*.5-1.5);G.add(st)}for(let k=0;k<4;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(24.1,.04,.04),M(0x6a6458));l.position.set(0,TY*(k+1)/4.3,-28.98);G.add(l)}}
 /* 대웅전 */{const h=buildHall({x:0,z:-35,ry:0,W:11,D:7,nx:3,nz:2,FY:.8,PH:3.6,roof:'hip',name:'大雄殿',pillar:0x86372a,bracket:'dapo',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',mini,solids:[],light:false});h.group.position.y=TY;G.add(h.group);solids.push({x0:-5.8,x1:5.8,y0:TY,y1:TY+6,z0:-38.8,z1:-31.4})}
 /* 요사채 양옆 */for(const sx of[-1,1]){const h=buildHall({x:sx*9.5,z:-18,ry:-sx*Math.PI/2,W:9,D:4.6,nx:4,nz:2,FY:.6,PH:2.8,roof:'gable',name:'',pillar:0x6a4a30,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',mini,solids,light:false,bare:true});G.add(h.group)}
 /* 삼층석탑 */{const T=new THREE.Group();const SM=M(0x9a958a,{roughness:.88});const B=(w,h,y)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),SM);b.position.y=y+h/2;b.castShadow=true;T.add(b);return y+h};let y=B(2.6,.35,0);y=B(2.2,.7,y);y=B(2.4,.2,y);y=B(1.8,.55,y);y=B(2.0,.16,y);for(let k=0;k<3;k++){const bw=1.15-k*.18,bh=k?.42:.95;y=B(bw,bh,y);const rw=1.9-k*.28;const rf=new THREE.Mesh(new THREE.CylinderGeometry(rw*.5,rw*.72,.22,4,1),SM);rf.rotation.y=Math.PI/4;rf.position.y=y+.11;rf.castShadow=true;T.add(rf);y+=.22;const st=new THREE.Mesh(new THREE.BoxGeometry(rw*.6,.08,rw*.6),SM);st.position.y=y+.04;T.add(st);y+=.08}const fin=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,.9,8),M(0x6a6658));fin.position.y=y+.45;T.add(fin);T.position.set(0,0,-20);G.add(T);solids.push({x0:-1.3,x1:1.3,y0:0,y1:6,z0:-21.3,z1:-18.7})}
 /* 일주문 */{const h=buildHall({x:0,z:18,ry:0,W:4.4,D:1.6,nx:1,nz:1,FY:.15,PH:3.4,roof:'gable',name:'',pillar:0x86372a,bracket:'dapo',front:'open',back:'open',left:'open',right:'open',stairs:'none',mini,solids,light:false});G.add(h.group)}
 /* 나무 */if(!mini){try{const T=[];for(let i=0;i<40;i++){let x,z;if(i<18){x=-13.5+r()*2;z=-40+r()*50}else if(i<30){x=15+r()*10;z=-40+r()*50}else{x=(r()-.5)*30;z=-52-r()*14}T.push([x,H(x,z),z,.38+r()*.12,3+r()*1,[0x4e6e30,0x5a7a34,0x8a5a22,0xa8642a][i%4]])}plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-20,ax:95,az:95,rise:.5,hmax:95,dir:{x:0,z:-1},dirAmp:1.5,seed:724,trees:3000,treeCols:[0x2e4a28,0x34502a,0x8a6a2a,0x9a5a2a],lo:0x4e682c,block:false,solids});
 /* 연등 줄 */const LC=[0xe8507a,0xf0a030,0x60b048,0x4a90d8,0xe8d040];const LAN=[];{const CM=M(0x3a3a3a);for(const z of[-8,-12,-24,-27]){const pts=[];for(let i=0;i<=16;i++){const x=-8+i;pts.push(new THREE.Vector3(x,3.6-.35*Math.sin(Math.PI*i/16),z))}G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),30,.015,3),CM));for(let i=1;i<16;i++){const x=-8+i;const c=LC[(i+z)&3?((i*3+(z|0))%5+5)%5:0];const m=new THREE.MeshStandardMaterial({color:0xd8d0c0,roughness:.6,emissive:c,emissiveIntensity:0});const l=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),m);l.scale.y=1.15;l.position.set(x,3.6-.35*Math.sin(Math.PI*i/16)-.32,z);G.add(l);LAN.push({m,c})}}}
 let lt=0;window.__DHKLAN=()=>{try{window.__H3.ctx().say('연등을 하나씩 밝혀요…',3)}catch(e){}lt=.001;LAN.forEach(o=>{o.m.color.set(0xd8d0c0);o.m.emissiveIntensity=0})};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!lt)return;lt+=dt;const n=Math.floor(lt*12);LAN.forEach((o,i)=>{if(i<n&&!o.on){o.m.color.set(o.c);o.m.emissiveIntensity=.9}});if(n>=LAN.length+8){lt=0;try{window.__H3.ctx().say('마당 가득 연등이 켜졌어요! 연등 하나하나에 소원을 담아요.',4);window.__H3.ctx().done('donghaksa_lantern',100,'연등 밝히기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-3,-25,2.2,'대웅전','돌 축대 위에 선 동학사의 큰 법당이에요.');
 sp(3,-15,2.2,'연등 밝히기','마당 위 연등을 하나씩 밝혀 봐요.');
 sp(-13,4,2.2,'동학사 계곡','계룡산에서 내려오는 맑은 물이에요.');
 sp(6,10,2.2,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'옛 법당 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.1,10,1,true,0,Math.PI),M(0x5a5a5e,{side:THREE.DoubleSide})))})},
  {n:'작은 불상',h:'손바닥만 한 작은 불상이에요.',mk:mk(g=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0xb08a3a,{metalness:.6}));b.scale.y=1.5;g.add(b);const hd=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),M(0xb08a3a,{metalness:.6}));hd.position.y=.09;g.add(hd)})},
  {n:'풍경',h:'처마 끝에 달던 작은 종이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.03,.06,.09,10,1,true),M(0x4a6a5a,{metalness:.6,side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__DHKDIG=()=>{window.__DETECT&&window.__DETECT({key:'donghaksa_dig',title:'동학사 발굴 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[6,10],[8,12],[5,13],[9,9],[7,14],[4,11]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'동학사는 신라 때 처음 지었다고 전해져요.'})};
 const meta={quest:{t:'계룡산 절 마당',d:'대웅전, 연등, 계곡.',steps:[['대웅전','대웅전'],['연등 밝히기','연등 밝히기'],['동학사 계곡','동학사 계곡']]},
  title:'계룡 동학사',hint:'일주문을 지나 마당 위 연등을 밝혀 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-5,sign:{x:4,z:24,lines:['계룡 동학사','계룡산 골짜기 절']}},
  npc:[['science',[[-4,22],[-2,22],[-2,24],[-4,24]]]],bounds:[-14,13,-30,30],level:()=>'동학사',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:4,ox:0,oz:-6,draw(g,X,Z,S){g.fillStyle='#56702f';g.fillRect(0,0,300,300);g.fillStyle='#b8ac94';g.fillRect(X(-12),Z(-30),24*S,36*S);g.fillStyle='#4a7a78';g.fillRect(X(SX-2),0,4*S,300);g.fillStyle='#86372a';g.fillRect(X(-5.5),Z(-38.5),11*S,7*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:26,yaw:Math.PI},size:{}},meta)}

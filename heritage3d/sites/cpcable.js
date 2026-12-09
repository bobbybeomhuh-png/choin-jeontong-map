/* 제천 청풍호반 케이블카(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   청풍호(충주댐이 만든 큰 호수) 가 아래 정류장에서 비봉산(해발 531m) 꼭대기까지 약 2.3km를 오르는 케이블카. 꼭대기 전망대에서 굽이굽이 호수와 산이 내려다보여요.
   크기는 화면에 맞게 줄였어요(산 높이 약 120m, 줄 길이 약 330m).
   놀이(새 방식): 케이블카 타기 — 빨간 캐빈이 호수 위로 떠올라 꼭대기 전망대까지 올라가요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildCpcable(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2019);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const PK=new THREE.Vector3(70,0,-300);/* 비봉산 꼭대기 xz */const PH=120;
 const nz=(x,z)=>Math.sin(x*.031+z*.017)*6+Math.sin(x*.07-z*.05)*3+Math.sin(x*.013-z*.029)*10;
 const lakeD=(x,z)=>{/* 호수: 정류장 앞(-z쪽 좌우로 굽이짐) */const c=-38+Math.sin(z*.012)*50;return Math.abs(x-c)-55-Math.sin(z*.03)*15};
 const H=(x,z)=>{const dp=Math.hypot(x-PK.x,(z-PK.z)*.9);let h=Math.max(0,PH*(1-dp/230))**1.15*1.0;h+=Math.max(0,nz(x,z)+8)*Math.min(1,Math.max(0,(Math.hypot(x,z)-30)/60));const ld=lakeD(x,z)-(z>-60?Math.max(0,(z+60))*.9:0);const inL=z>-260&&z<-12&&Math.hypot(x-20,z+6)>16;if(inL&&ld<0)return -4;if(inL&&ld<8)h=Math.min(h,-4+ld*.8);if(z>-20&&Math.hypot(x,z)<26)h=Math.min(h,.5);return Math.max(-4,h)};
 {const g=new THREE.PlaneGeometry(800,800,200,200);g.rotateX(-Math.PI/2);g.translate(0,0,-200);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);c.set(y<-3?'#6a6250':(y<1.5&&Math.hypot(x,z)<26?'#a8a49c':(y>PH*.85?'#6a7a48':(r()<.5?'#3a5e2a':'#466a30')))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(585,96),M(0x3a6a6a,{roughness:.07,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,-2.2,0);G.add(w)}
 /* 숲 */{const N=mini?0:2600;const FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<40000&&n<N;i++){const x=-300+r()*600,z=-480+r()*480;const y=H(x,z);if(y<0||Math.hypot(x,z)<30)continue;if(Math.abs(x-PK.x)<10&&Math.abs(z-PK.z)<10)continue;const s=2.4+r()*2;o.position.set(x,y+s*.8,z);o.scale.set(s,s*1.25,s);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x2e5226,0x3a5e2c,0x4a6a30,0x5a6a34][Math.floor(r()*4)]);FO.setColorAt(n++,c)}FO.count=n;G.add(FO)}
 /* 아래 정류장 */const LS=new THREE.Vector3(20,0,-6);{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(18,7,14),M(0x9aa8b4,{roughness:.4,metalness:.3}));b.position.y=3.5;g.add(b);const gl=new THREE.Mesh(new THREE.BoxGeometry(18.1,3,14.1),M(0x2a3a4a,{roughness:.15,metalness:.5}));gl.position.y=4.5;g.add(gl);const rf=new THREE.Mesh(new THREE.BoxGeometry(20,.6,16),M(0xd8d8d4));rf.position.y=7.3;g.add(rf);const c=document.createElement('canvas');c.width=512;c.height=72;const q=c.getContext('2d');q.fillStyle='#1a5a8a';q.fillRect(0,0,512,72);q.fillStyle='#fff';q.font='bold 44px sans-serif';q.textAlign='center';q.fillText('청풍호반 케이블카',256,52);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sg=new THREE.Mesh(new THREE.PlaneGeometry(12,1.7),new THREE.MeshBasicMaterial({map:t}));sg.position.set(0,8.6,7.2);g.add(sg);const sgb=sg.clone();sgb.rotation.y=Math.PI;sgb.position.z=-7.2;g.add(sgb);g.position.copy(LS);G.add(g);solids.push({x:LS.x,z:LS.z,r:10})}
 /* 꼭대기 전망대 */const TOP=new THREE.Vector3(PK.x,H(PK.x,PK.z),PK.z);{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(16,6,12),M(0x9aa8b4,{roughness:.4,metalness:.3}));b.position.y=3;g.add(b);const dk=new THREE.Mesh(new THREE.CylinderGeometry(9,9,.5,24),M(0x8a7a64));dk.position.set(0,6.4,16);g.add(dk);for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,6,8),M(0x5a5a5a));p.position.set(-5+i*3.4,3.2,16);g.add(p)}g.position.copy(TOP);G.add(g)}
 /* 줄과 철탑 */const A=LS.clone().setY(8),B=TOP.clone().setY(TOP.y+6);const ROPE=(t)=>{const p=A.clone().lerp(B,t);p.y-=Math.sin(t*Math.PI)*14;return p};{for(const dx of[-2.4,2.4]){const pts=[];for(let i=0;i<=60;i++){const p=ROPE(i/60);p.x+=dx;pts.push(p)}G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.07,4),M(0x2a2a2a,{metalness:.6})))}for(const t of[.28,.56,.8]){const p=ROPE(t);const gy=H(p.x,p.z);const tw=new THREE.Mesh(new THREE.CylinderGeometry(.7,1.4,p.y-gy+1,8),M(0xd8d8d4,{metalness:.4}));tw.position.set(p.x,(p.y+gy)/2+.4,p.z);G.add(tw);const ar=new THREE.Mesh(new THREE.BoxGeometry(6.4,.6,.8),M(0xd8d8d4,{metalness:.4}));ar.position.set(p.x,p.y+.8,p.z);ar.rotation.y=Math.atan2(B.x-A.x,B.z-A.z)+Math.PI/2;G.add(ar)}}
 /* 캐빈 */const CAB=[];const mkCab=(col)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.2,2.2),M(col,{roughness:.35}));b.position.y=-2.6;g.add(b);const wn=new THREE.Mesh(new THREE.BoxGeometry(2.24,1,2.24),M(0x1a2a3a,{roughness:.1,metalness:.5}));wn.position.y=-2.3;g.add(wn);const hg=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1.6,6),M(0x2a2a2a));hg.position.y=-.8;g.add(hg);G.add(g);return g};
 for(let i=0;i<10;i++){const up=i%2===0;CAB.push({g:mkCab([0xf0f0ea,0x2a6ad8,0xf0c020][i%3]),t:i/10,dx:up?2.4:-2.4,dir:up?1:-1})}const RED=mkCab(0xd8302a);RED.visible=false;
 /* 놀이 */let st=0,T0=0,HOLD=0,said=0;const DUR=14;window.__CPCRIDE=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;RED.visible=true;try{window.__H3.ctx().say('빨간 캐빈에 타요! 출발~',2)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;CAB.forEach(c=>{let t=(c.t+now*.004*c.dir)%1;if(t<0)t+=1;const p=ROPE(t);p.x+=c.dx;c.g.position.copy(p)});if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,st/12);const e=u*u*(3-2*u);const p=ROPE(e*.98);p.x+=2.4;RED.position.copy(p);RED.rotation.z=Math.sin(now*1.3)*.03;
  if(st>4&&said<1){said=1;try{window.__H3.ctx().say('발아래가 호수예요! 굽이굽이 청풍호가 보여요.',2.4)}catch(e){}}
  if(st>9&&said<2){said=2;try{window.__H3.ctx().say('거의 다 왔어요. 비봉산 꼭대기예요!',2)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;RED.visible=false;try{window.__H3.ctx().say('도착! 청풍호반 케이블카는 2.3km를 올라 해발 531m 비봉산 꼭대기까지 가요.',5);window.__H3.ctx().done('cpcable_ride',100,'케이블카 타기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:.5,z,r:rr,t,h});
 sp(-8,8,2.6,'청풍호','충주댐이 만든 넓은 호수예요.');
 sp(6,8,2.6,'케이블카 타기','빨간 캐빈 타고 산꼭대기까지 올라요.');
 sp(0,16,2.2,'비봉산','케이블카가 닿는 531m 봉우리예요.');
 sp(14,14,2.2,'발굴 탐지 자리','호숫가 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'물에 잠긴 옛 청풍 고을 집의 기와예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,12,1,true,0,1.6),M(0x4a4a4a,{side:THREE.DoubleSide})))})},
  {n:'놋숟가락',h:'호수가 생기기 전 마을에서 쓰던 숟가락이에요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.012,.004,.12),M(0xb8962a,{metalness:.7}));g.add(m)})},
  {n:'백자 조각',h:'옛 마을 부엌의 하얀 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.04,12,1,true,0,2),M(0xeef0f0,{side:THREE.DoubleSide,roughness:.3})))})},
  {n:'맷돌 조각',h:'곡식을 갈던 돌 맷돌 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.03,14,1,false,0,2.4),M(0x8a8478)))})}];
 window.__CPCDIG=()=>{const X=14,Z=14;window.__DETECT&&window.__DETECT({key:'cpcable_dig',title:'청풍 호숫가 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'1985년 충주댐이 생기며 옛 청풍 고을이 물에 잠겼고, 한벽루 같은 문화재는 옮겨 세웠어요.'})};
 const meta={quest:{t:'호수 위 하늘길',d:'호수, 케이블카, 비봉산.',steps:[['청풍호','청풍호'],['케이블카 타기','케이블카 타기'],['비봉산','비봉산']]},
  title:'청풍호반 케이블카',hint:'정류장 앞에서 케이블카를 타 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true,noGrass:true,groundY:-6,sign:{x:-14,z:14,lines:['청풍호반 케이블카','제천']}},
  npc:[['science',[[4,18],[5,18],[5,19],[4,19]]]],bounds:[-22,22,4,24],level:()=>'청풍호',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.max(.5,H(x,z)),
  mini:{S:.5,ox:10,oz:-150,draw(g,X,Z,S){g.fillStyle='#466a30';g.fillRect(0,0,300,300);g.strokeStyle='#2a2a2a';g.lineWidth=2;g.beginPath();g.moveTo(X(A.x),Z(A.z));g.lineTo(X(B.x),Z(B.z));g.stroke();g.fillStyle='#d8302a';g.beginPath();g.arc(X(B.x),Z(B.z),4,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:20,yaw:Math.PI},size:{}},meta)}

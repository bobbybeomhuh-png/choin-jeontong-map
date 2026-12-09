/* 남해 독일마을 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1960~70년대 독일로 일하러 간 광부·간호사들이 돌아와 살도록 2001년부터 만든 마을. 물건리 바다를 내려다보는 비탈에
   흰 벽·주황 기와지붕의 독일식 집 약 40채. 아래 바닷가에는 바람과 파도를 막는 초승달 모양 숲 「물건리 방조어부림」(천연기념물).
   놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildDogil(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1963);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 /* 땅: 바다(-z)에서 북쪽(+z)으로 오르는 비탈 */const SZ=-78,SL=.2;const H=(x,z)=>{if(z<SZ)return -2;if(z<-60)return -2+2*(z-SZ)/18;return Math.max(0,(z+60)*SL+.6*Math.sin(x*.05)*Math.min(1,(z+60)/20))};
 {const g=new THREE.PlaneGeometry(320,300,200,200);g.rotateX(-Math.PI/2);g.translate(0,0,20);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);if(z<-58)c.set('#cfc2a0');else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 바다 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(1800,900),M(0x3e7088,{roughness:.1,metalness:.3,transparent:true,opacity:.93}));w.rotation.x=-Math.PI/2;w.position.set(0,-1.4,SZ-430);G.add(w)}
 /* 마을 길(지그재그로 오름) */const ROAD=[[0,-50],[0,-30],[40,-16],[-40,4],[30,22],[-30,40],[0,58]];{const RM=M(0x9a9690,{roughness:.95});for(let i=0;i<ROAD.length-1;i++){const[a,b]=ROAD[i],[c,d]=ROAD[i+1];const L=Math.hypot(c-a,d-b),n=Math.ceil(L/2);for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n;const x0=a+(c-a)*t0,z0=b+(d-b)*t0,x1=a+(c-a)*t1,z1=b+(d-b)*t1;const y0=H(x0,z0),y1=H(x1,z1);const s=new THREE.Mesh(new THREE.BoxGeometry(4,.12,Math.hypot(x1-x0,z1-z0)+.3),RM);s.position.set((x0+x1)/2,(y0+y1)/2+.05,(z0+z1)/2);s.rotation.order='YXZ';s.rotation.y=Math.atan2(x1-x0,z1-z0);s.rotation.x=-Math.atan2(y1-y0,Math.hypot(x1-x0,z1-z0));s.receiveShadow=true;G.add(s)}}}
 const nearRoad=(x,z,d)=>{for(let i=0;i<ROAD.length-1;i++){const[a,b]=ROAD[i],[c,e]=ROAD[i+1];const vx=c-a,vz=e-b,L2=vx*vx+vz*vz;let t=((x-a)*vx+(z-b)*vz)/L2;t=Math.max(0,Math.min(1,t));if(Math.hypot(x-a-vx*t,z-b-vz*t)<d)return true}return false};
 /* 독일식 집: 흰 벽, 가파른 주황 기와 박공지붕, 하얀 창틀, 굴뚝 */const WALL=[0xf2eee6,0xf4efe2,0xeae6dc,0xf0e6d4],ROOF=[0xc8562e,0xb84a28,0xd06438,0xa8442a],WIN=M(0x3a4650,{roughness:.2,metalness:.4}),FR=M(0xffffff);
 const house=(x,z,ry,w,d,fl)=>{const g=new THREE.Group();const y=H(x,z);const hh=fl*2.9;const wm=M(WALL[(r()*4)|0]),rm=M(ROOF[(r()*4)|0],{roughness:.7});
  const base=new THREE.Mesh(new THREE.BoxGeometry(w+.4,1.4,d+.4),M(0x8a847a));base.position.y=-.5;g.add(base);
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),wm);b.position.y=hh/2+.2;b.castShadow=b.receiveShadow=true;g.add(b);
  const rh=w*.62,sl=Math.hypot(w/2+.5,rh);const ang=Math.atan2(rh,w/2+.5);for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(sl,.22,d+1),rm);p.position.set(s*(w/4+.25),hh+.2+rh/2,0);p.rotation.z=-s*ang;p.castShadow=true;g.add(p)}
  const gab=new THREE.Shape();gab.moveTo(-w/2,0);gab.lineTo(w/2,0);gab.lineTo(0,rh*.98);gab.lineTo(-w/2,0);const gg=new THREE.ShapeGeometry(gab);for(const s of[-1,1]){const m=new THREE.Mesh(gg,wm);m.position.set(0,hh+.2,s*d/2);if(s<0)m.rotation.y=Math.PI;g.add(m)}
  const ch=new THREE.Mesh(new THREE.BoxGeometry(.7,1.6,.7),M(0x8a5a44));ch.position.set(w*.22,hh+rh*.75,-d*.15);g.add(ch);
  for(let f=0;f<fl+1;f++)for(let i=0;i<3;i++){const wy=f<fl?.2+f*2.9+1.6:hh+.2+rh*.32;if(f===fl&&i!==1)continue;const wx=(i-1)*w*.3;const fr=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.3,.1),FR);fr.position.set(wx,wy,d/2+.03);g.add(fr);const gl=new THREE.Mesh(new THREE.BoxGeometry(1,1.1,.1),WIN);gl.position.set(wx,wy,d/2+.07);g.add(gl);if(f<fl){const fb=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.3,.1),FR);fb.position.set(wx,wy,-d/2-.03);g.add(fb);const gb=new THREE.Mesh(new THREE.BoxGeometry(1,1.1,.1),WIN);gb.position.set(wx,wy,-d/2-.07);g.add(gb)}}
  if(fl>1&&r()<.7){const BM=M(0x7a5236);const bw=w*.55;const bl=new THREE.Mesh(new THREE.BoxGeometry(bw,.18,1.3),BM);bl.position.set(-w*.12,3.1,d/2+.65);g.add(bl);const rl=new THREE.Mesh(new THREE.BoxGeometry(bw,.9,.08),BM);rl.position.set(-w*.12,3.6,d/2+1.26);g.add(rl);for(const sx of[-1,1]){const sr=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,1.3),BM);sr.position.set(-w*.12+sx*bw/2,3.6,d/2+.65);g.add(sr)}if(r()<.6)for(let i=0;i<5;i++){const fl2=new THREE.Mesh(new THREE.SphereGeometry(.16,6,5),M([0xd84a5a,0xe8c040,0xd86a9a][i%3]));fl2.position.set(-w*.12-bw/2+.4+i*(bw-.8)/4,4.1,d/2+1.26);g.add(fl2)}}
  const dr=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.1,.12),M(0x6a4a34));dr.position.set(w*.32,1.25,d/2+.06);g.add(dr);
  g.position.set(x,y,z);g.rotation.y=ry;G.add(g);b.updateMatrixWorld();cam.push(b);
  const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry));const hx=(w*c+d*s)/2,hz=(w*s+d*c)/2;solids.push({x0:x-hx-.2,x1:x+hx+.2,z0:z-hz-.2,z1:z+hz+.2,y0:-5,y1:y+hh+rh})};
 const HS=[];for(let i=0;i<600&&HS.length<34;i++){const x=-90+r()*180,z=-40+r()*100;if(nearRoad(x,z,9))continue;if(HS.some(([a,b])=>Math.hypot(x-a,z-b)<15))continue;if(Math.abs(x)<10&&z<-24)continue;HS.push([x,z])}
 for(const[x,z]of HS)house(x,z,Math.PI+(r()-.5)*.3,9+r()*3,7.5+r()*2,r()<.6?2:1);
 /* 파독전시관(위쪽 큰 건물) */house(0,66,Math.PI,18,11,2);
 /* 마당 나무·꽃 */if(!mini){const T=[];for(const[x,z]of HS)if(r()<.5)T.push([x+(r()<.5?-7:7),H(x,z),z+(r()-.5)*4,.6+r()*.3,2.8+r(),[0x56702e,0x5e7a34,0x4e6a2c][(r()*3)|0]]);try{plantBroad(G,T,{solids})}catch(e){}}
 /* 방조어부림: 바닷가 초승달 숲(아래) */if(!mini){const T=[];for(let i=0;i<46;i++){const a=-1.2+2.4*i/45;const x=Math.sin(a)*90,z=-64+(1-Math.cos(a))*16+(r()-.5)*3;T.push([x,H(x,z),z,.95+r()*.3,4.2+r()*.8,[0x3e5a2a,0x4a6630,0x34502a][(r()*3)|0]])}try{plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:20,ax:120,az:110,rise:.4,hmax:60,dir:{x:0,z:1},dirAmp:1.6,seed:1963,trees:3400,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(0,-26,2.6,'독일마을','독일에서 일하던 분들이 돌아와 지은 마을이에요.');
 sp(0,56,2.6,'파독전시관','광부와 간호사의 이야기를 모은 곳이에요.');
 sp(10,-52,2.4,'방조어부림','바람과 파도를 막는 바닷가 숲이에요.');
 sp(-60,-34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'광부 등불',h:'탄광에서 쓰던 작은 등불이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.1,10),M(0x5a5a56,{metalness:.6})))})},
  {n:'간호사 배지',h:'간호사들이 달던 배지예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.01,16),M(0xd8d4c8,{metalness:.4}));g.add(c)})},
  {n:'우표',h:'고향으로 보낸 편지의 우표예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.06,.004,.07),M(0xc85a4a)))})},
  {n:'그물추',h:'물건리 바다에서 쓰던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.04,.02,6,12),M(0x7a7266)))})}];
 window.__DOGILDIG=()=>{window.__DETECT&&window.__DETECT({key:'dogil_dig',title:'독일마을 발굴 탐지',emoji:'⛏️',bg:'#26261e',count:4,TL:150,cand:[[-60,-34],[-70,-40],[-52,-44],[-74,-28],[60,-38],[70,-30]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'독일마을은 먼 나라에서 일한 분들의 고향이에요.'})};
 const meta={quest:{t:'독일마을 오르기',d:'바닷가 숲에서 전시관까지.',steps:[['방조어부림','방조어부림'],['독일마을','독일마을'],['파독전시관','파독전시관']]},
  title:'남해 독일마을',hint:'꼬불꼬불 길을 따라 언덕 위 전시관까지 올라가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-8,noGrass:true,sign:{x:5,z:-40,lines:['남해 독일마을','바다가 보이는 언덕 마을']}},
  npc:[['science',[[-4,-40],[-2,-40],[-2,-36],[-4,-36]]]],bounds:[-100,100,-72,90],level:()=>'독일마을',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1.2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#6e8a44';g.fillRect(0,0,300,300);g.fillStyle='#3e7088';g.fillRect(0,Z(-60),300,300);g.strokeStyle='#9a9690';g.lineWidth=4*S;g.beginPath();ROAD.forEach(([x,z],i)=>i?g.lineTo(X(x),Z(z)):g.moveTo(X(x),Z(z)));g.stroke();g.fillStyle='#c8562e';for(const[x,z]of HS)g.fillRect(X(x)-4,Z(z)-3,8,6)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:-46,yaw:0},size:{}},meta)}

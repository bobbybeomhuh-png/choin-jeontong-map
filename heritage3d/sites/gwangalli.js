/* 부산 광안리 해변과 광안대교(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   활처럼 굽은 모래사장(약 1.4km), 바다 건너 가로지르는 2층 현수교 광안대교(주탑 높이 약 116m, 주경간 500m), 해변 뒤 건물들.
   놀이(새 방식): 드론 쇼 — 바다 위 드론 수백 대가 떠올라 갈매기·하트·'부산' 글자를 그려요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildGwangalli(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2003);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const SH=x=>-4+x*x*.0012;/* 물가선 z (활처럼) */
 const H=(x,z)=>{const s=SH(x);if(z<s)return -1.2+Math.max(-2,(z-s)*.05);return Math.min(1.2,(z-s)*.06)-.2};
 {const g=new THREE.PlaneGeometry(400,200,200,100);g.rotateX(-Math.PI/2);g.translate(0,0,20);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const s=SH(x);c.set(z<s+40?(r()<.5?'#e0cca0':'#d8c498'):'#8a8a86').offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(1600,900),M(0x2a5a7a,{roughness:.07,metalness:.35}));w.rotation.x=-Math.PI/2;w.position.set(0,-.35,-450);G.add(w)}
 /* 물결 거품 줄 */{const N=mini?0:3;for(let i=0;i<N;i++){const pts=[];for(let x=-180;x<=180;x+=6)pts.push(new THREE.Vector3(x,-.3,SH(x)-1-i*2.2));const c=new THREE.CatmullRomCurve3(pts);const m=new THREE.Mesh(new THREE.TubeGeometry(c,80,.12,4),new THREE.MeshBasicMaterial({color:0xf4f8f8,transparent:true,opacity:.7-i*.2}));m.scale.y=.2;m.position.y=-.24;G.add(m)}}
 /* 광안대교 */const BZ=-420;{const DM=M(0xd8dcdc,{roughness:.5}),TW=M(0xe8ecec,{roughness:.4});const deck=new THREE.Mesh(new THREE.BoxGeometry(1700,4,26),DM);deck.position.set(0,26,BZ);G.add(deck);const deck2=new THREE.Mesh(new THREE.BoxGeometry(1700,2,24),DM);deck2.position.set(0,34,BZ);G.add(deck2);
  for(const tx of[-250,250]){for(const dz of[-11,11]){const t=new THREE.Mesh(new THREE.BoxGeometry(6,116,6),TW);t.position.set(tx,58,BZ+dz);G.add(t)}for(const y of[45,80,112]){const b=new THREE.Mesh(new THREE.BoxGeometry(6,5,28),TW);b.position.set(tx,y,BZ);G.add(b)}}
  const cab=(pts)=>{const c=new THREE.CatmullRomCurve3(pts);return new THREE.Mesh(new THREE.TubeGeometry(c,60,.9,5),M(0xf0f0f0,{roughness:.4}))};for(const dz of[-11,11]){const P=[];for(let x=-250;x<=250;x+=20){P.push(new THREE.Vector3(x,36+80*Math.pow(x/250,2),BZ+dz))}G.add(cab(P));G.add(cab([new THREE.Vector3(-600,34,BZ+dz),new THREE.Vector3(-420,70,BZ+dz),new THREE.Vector3(-250,116,BZ+dz)]));G.add(cab([new THREE.Vector3(250,116,BZ+dz),new THREE.Vector3(420,70,BZ+dz),new THREE.Vector3(600,34,BZ+dz)]));for(let x=-240;x<=240;x+=20){const y1=36+80*Math.pow(x/250,2);const h=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,y1-35,4),M(0xf0f0f0));h.position.set(x,(y1+35)/2,BZ+dz);G.add(h)}}
  for(let x=-800;x<=800;x+=100){if(Math.abs(Math.abs(x)-250)<20)continue;const p=new THREE.Mesh(new THREE.BoxGeometry(5,25,8),TW);p.position.set(x,12,BZ);G.add(p)}}
 /* 해변 뒤 건물 */{const N=mini?0:60;const B=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:.6}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<N;i++){const x=-190+i*6.4+(r()-.5)*2;const z=SH(x)+48+r()*10;const h=10+r()*34+(Math.abs(x)>120?20:0);o.position.set(x,h/2,z);o.scale.set(5+r()*2,h,8+r()*4);o.updateMatrix();B.setMatrixAt(n,o.matrix);c.set([0xd8d4cc,0xc0c8d0,0xe8e0d0,0x9aa8b8,0xb8b0a8][i%5]);B.setColorAt(n++,c)}G.add(B);const rd=new THREE.Mesh(new THREE.PlaneGeometry(400,8),M(0x5a5a5a));rd.rotation.x=-Math.PI/2;rd.position.set(0,.6,44);G.add(rd)}
 /* 파라솔·모래 */for(let i=0;i<10;i++){const x=-30+i*6.5,z=SH(x)+22+(i%2)*4;const g=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.2,6),M(0xe8e8e8));pole.position.y=1.1;g.add(pole);const um=new THREE.Mesh(new THREE.ConeGeometry(1.2,.5,10),M([0xd8302a,0x2a6ad8,0xf0c020,0x2aa86a][i%4]));um.position.y=2.25;g.add(um);g.position.set(x,H(x,z),z);G.add(g)}
 /* 놀이: 드론 쇼 */const ND=mini?60:420;const dg=new THREE.BufferGeometry();const dp=new Float32Array(ND*3),dc=new Float32Array(ND*3);dg.setAttribute('position',new THREE.BufferAttribute(dp,3));dg.setAttribute('color',new THREE.BufferAttribute(dc,3));const dtx=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const q=c.getContext('2d');const g=q.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
 const DR=new THREE.Points(dg,new THREE.PointsMaterial({size:5.5,map:dtx,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));DR.frustumCulled=false;DR.visible=false;G.add(DR);
 const DCX=0,DCY=72,DCZ=-180,SC=105;/* 그림 중심·크기 */const sample=(draw)=>{const c=document.createElement('canvas');c.width=c.height=96;const q=c.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,96,96);q.fillStyle='#fff';q.strokeStyle='#fff';draw(q);const d=q.getImageData(0,0,96,96).data;const pts=[];for(let y=0;y<96;y+=2)for(let x=0;x<96;x+=2)if(d[(y*96+x)*4]>128)pts.push([(x/96-.5),(.5-y/96)]);const out=[];for(let i=0;i<ND;i++){const p=pts.length?pts[Math.floor(i*pts.length/ND)]:[0,0];out.push(p)}return out};
 const SHP=typeof document==='undefined'?[]:[
  {n:'갈매기',col:[1,1,1],pts:sample(q=>{q.lineWidth=7;q.beginPath();q.moveTo(8,40);q.quadraticCurveTo(28,18,48,46);q.quadraticCurveTo(68,18,88,40);q.stroke();q.beginPath();q.arc(48,50,6,0,7);q.fill()})},
  {n:'하트',col:[1,.35,.55],pts:sample(q=>{q.beginPath();q.moveTo(48,82);q.bezierCurveTo(4,52,14,10,48,30);q.bezierCurveTo(82,10,92,52,48,82);q.fill()})},
  {n:'부산',col:[.4,.8,1],pts:sample(q=>{q.font='bold 40px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('부산',48,50)})}];
 const START=[];for(let i=0;i<ND;i++)START.push([(r()-.5)*160,-.2,DCZ+(r()-.5)*60]);
 let st=0,T0=0,HOLD=0,said=-1;const T_RISE=3,T_SH=4,DUR=T_RISE+T_SH*3+2;window.__GALDRONE=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=-1;DR.visible=true;try{window.__H3.ctx().say('바다 위에서 드론이 떠올라요!',2.2)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const now=performance.now()/1000;let A,B,u,colA,colB;
  if(st<T_RISE){u=st/T_RISE;for(let i=0;i<ND;i++){const s=START[i];dp[i*3]=s[0];dp[i*3+1]=s[1]+u*u*(DCY-10)+Math.sin(i)*3*u;dp[i*3+2]=s[2];dc[i*3]=dc[i*3+1]=dc[i*3+2]=.8}}
  else{const t=st-T_RISE;const k=Math.min(2,Math.floor(t/T_SH));const f=(t-k*T_SH)/T_SH;const mv=Math.min(1,f/.35);const e=mv*mv*(3-2*mv);const prev=k===0?null:SHP[k-1],cur=SHP[k];if(k!==said){said=k;try{window.__H3.ctx().say(['갈매기가 날아올라요! 부산의 새예요.','하트 모양으로 바뀌어요.','바다 하늘에 "부산" 글자!'][k],2.4)}catch(e){}}
   for(let i=0;i<ND;i++){let ax,ay,az;if(prev){ax=DCX+prev.pts[i][0]*SC*1.6;ay=DCY+prev.pts[i][1]*SC;az=DCZ}else{const s=START[i];ax=s[0];ay=s[1]+DCY-10+Math.sin(i)*3;az=s[2]}const bx=DCX+cur.pts[i][0]*SC*1.6,by=DCY+cur.pts[i][1]*SC,bz=DCZ;dp[i*3]=ax+(bx-ax)*e+Math.sin(now*2+i)*.15;dp[i*3+1]=ay+(by-ay)*e;dp[i*3+2]=az+(bz-az)*e;const ca=prev?prev.col:[.8,.8,.8];for(let j=0;j<3;j++)dc[i*3+j]=ca[j]+(cur.col[j]-ca[j])*e}}
  dg.attributes.position.needsUpdate=true;dg.attributes.color.needsUpdate=true;
  if(st>DUR&&!HOLD){st=0;DR.visible=false;try{window.__H3.ctx().say('드론 쇼 끝! 광안리에서는 주말 밤마다 드론 쇼를 해요.',5);window.__H3.ctx().done('gwangalli_drone',100,'드론 쇼')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-6,SH(-6)+10,2.6,'광안리 해변','활처럼 굽은 부산의 모래 해변이에요.');
 sp(6,SH(6)+10,2.6,'드론 쇼','바다 하늘에 드론이 그림을 그려요.');
 sp(0,SH(0)+4,2.2,'광안대교','바다를 가로지르는 두 층짜리 다리예요.');
 sp(-16,SH(-16)+18,2.2,'발굴 탐지 자리','모래 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개껍데기',h:'파도에 밀려온 조개껍데기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.04,10,6,0,Math.PI*2,0,Math.PI/2),M(0xe8d8c8)))})},
  {n:'옛 동전',h:'오래전 바닷가에서 잃어버린 동전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.006,16),M(0xa08040,{metalness:.7})))})},
  {n:'유리 구슬',h:'파도에 닳아 동그래진 유리예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.025,10,8),M(0x6ac0a0,{transparent:true,opacity:.8,roughness:.2})))})},
  {n:'토기 조각',h:'바닷가 마을 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x7a5a44,{side:THREE.DoubleSide})))})}];
 window.__GALDIG=()=>{const X=-16,Z=SH(-16)+18;window.__DETECT&&window.__DETECT({key:'gwangalli_dig',title:'광안리 모래 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'모래 속 옛 물건 네 가지를 찾아 봐요!',okText:'광안대교는 2003년에 놓인 부산의 바다 다리예요.'})};
 const meta={quest:{t:'바다의 밤',d:'해변, 광안대교, 드론 쇼.',steps:[['광안리 해변','광안리 해변'],['광안대교','광안대교'],['드론 쇼','드론 쇼']]},
  title:'부산 광안리',hint:'해변에서 드론 쇼를 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-4,sign:{x:10,z:SH(10)+28,lines:['부산 광안리','광안대교']}},
  npc:[['science',[[-4,30],[-3,30],[-3,31],[-4,31]]]],bounds:[-40,40,SH(0)+1,40],level:()=>'광안리',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1,ox:0,oz:-60,draw(g,X,Z,S){g.fillStyle='#2a5a7a';g.fillRect(0,0,300,300);g.fillStyle='#e0cca0';g.beginPath();for(let x=-150;x<=150;x+=5)g.lineTo(X(x),Z(SH(x)));g.lineTo(300,300);g.lineTo(0,300);g.fill();g.fillStyle='#d8dcdc';g.fillRect(0,Z(BZ)-2,300,4)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:34,yaw:Math.PI},size:{}},meta)}

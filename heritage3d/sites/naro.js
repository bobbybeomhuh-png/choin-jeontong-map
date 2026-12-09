/* 고흥 나로우주센터 마당(2026-12-09 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   외나로도 바닷가의 우리나라 첫 우주발사장(2009). 발사대에 선 한국형 발사체 누리호(높이 47.2m·지름 3.5m, 3단),
   옆에 붉은 철골 엄빌리칼 타워(연료·전기를 이어 주는 탑), 바다 쪽으로 불길을 빼는 화염 유도로. 언덕 위 우주과학관.
   놀이(새 방식): 발사 카운트다운 — 10부터 세면 누리호가 불을 뿜고 하늘로 솟음. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {ringHills} from './ridgekit.js';
export function buildNaro(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2009);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o));
 /* 땅·바다 */const SZ=-62;{const g=new THREE.PlaneGeometry(320,300,160,150);g.rotateX(-Math.PI/2);g.translate(0,0,30);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=z<SZ?-6:z<SZ+8?-6+6*(z-SZ)/8:0;p.setY(k,y);c.set(z<SZ+8?'#7a7468':'#6e8a44').offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(1800,900),M(0x3a6a84,{roughness:.1,metalness:.3,transparent:true,opacity:.93}));w.rotation.x=-Math.PI/2;w.position.set(0,-3.4,SZ-440);G.add(w)}
 /* 발사대 콘크리트 마당 + 받침대 + 화염 유도로 */const PX=0,PZ=-26,PY=4;{const CM=M(0xb8b4aa,{roughness:.95});const ap=new THREE.Mesh(new THREE.BoxGeometry(70,.2,64),CM);ap.position.set(0,.1,-26);ap.receiveShadow=true;G.add(ap);
  const pd=new THREE.Mesh(new THREE.BoxGeometry(18,PY,18),M(0xa8a49a));pd.position.set(PX,PY/2,PZ);pd.castShadow=pd.receiveShadow=true;G.add(pd);cam.push(pd);solids.push({x0:PX-9.2,x1:PX+9.2,z0:PZ-9.2,z1:PZ+9.2,y0:-5,y1:80});
  const tr=new THREE.Mesh(new THREE.BoxGeometry(6,3,30),M(0x4a4640));tr.position.set(PX,1.5,PZ-22);G.add(tr);const tm=new THREE.Mesh(new THREE.PlaneGeometry(5.6,30),M(0x2a2622));tm.rotation.x=-Math.PI/2;tm.position.set(PX,3.02,PZ-22);G.add(tm);solids.push({x0:PX-3.2,x1:PX+3.2,z0:PZ-37,z1:PZ-7,y0:-5,y1:4})}
 /* 누리호 */const R=new THREE.Group();R.position.set(PX,PY,PZ);G.add(R);const WH=M(0xf2f2ee,{roughness:.45}),BK=M(0x2a2a2c,{roughness:.5});
 {const c=document.createElement('canvas');c.width=512;c.height=1024;const q=c.getContext('2d');q.fillStyle='#f2f2ee';q.fillRect(0,0,512,1024);q.fillStyle='#1a1a1c';q.font='bold 120px sans-serif';q.save();q.translate(300,960);q.rotate(-Math.PI/2);q.fillText('대한민국',0,0);q.restore();
  /* 태극기 */q.save();q.translate(150,230);q.fillStyle='#fff';q.fillRect(-70,-48,140,96);q.strokeStyle='#ccc';q.strokeRect(-70,-48,140,96);q.fillStyle='#c8102e';q.beginPath();q.arc(0,0,24,Math.PI,0);q.fill();q.fillStyle='#0047a0';q.beginPath();q.arc(0,0,24,0,Math.PI);q.fill();q.fillStyle='#c8102e';q.beginPath();q.arc(-12,0,12,0,Math.PI*2);q.fill();q.fillStyle='#0047a0';q.beginPath();q.arc(12,0,12,0,Math.PI*2);q.fill();q.fillStyle='#000';for(const[a,b]of[[-50,-32],[50,-32],[-50,32],[50,32]]){for(let k=0;k<3;k++)q.fillRect(a-10,b-10+k*7,20,4)}q.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const S1=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.75,21,40),M(0xffffff,{map:t,roughness:.45}));S1.position.y=10.5+1.4;S1.castShadow=true;R.add(S1);cam.push(S1)}
 {const sk=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.9,1.4,40),BK);sk.position.y=.7;R.add(sk);for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;const n=new THREE.Mesh(new THREE.CylinderGeometry(.35,.6,1.2,16,1,true),M(0x3a3a3c,{metalness:.7,roughness:.3,side:THREE.DoubleSide}));n.position.set(Math.cos(a)*.85,-.2,Math.sin(a)*.85);R.add(n)}
  const b1=new THREE.Mesh(new THREE.CylinderGeometry(1.76,1.76,.5,40),BK);b1.position.y=22.6;R.add(b1);const S2=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.75,13,40),WH);S2.position.y=29.3;S2.castShadow=true;R.add(S2);
  const ad=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.75,1.4,40),BK);ad.position.y=36.5;R.add(ad);const S3=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,4.6,40),WH);S3.position.y=39.5;R.add(S3);
  const fr=new THREE.Mesh(new THREE.LatheGeometry(Array.from({length:14},(_,i)=>{const t=i/13;return new THREE.Vector2(1.3*Math.sqrt(1-t*t*.98)+.001,t*5.6)}),40),WH);fr.position.y=41.8;fr.castShadow=true;R.add(fr)}
 /* 불길·연기 */const FL=new THREE.Group();R.add(FL);FL.visible=false;{const fm=new THREE.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:.9}),fm2=new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.95});const f1=new THREE.Mesh(new THREE.ConeGeometry(2.2,12,20,1,true),fm);f1.rotation.x=Math.PI;f1.position.y=-6.6;FL.add(f1);const f2=new THREE.Mesh(new THREE.ConeGeometry(1.2,7,16),fm2);f2.rotation.x=Math.PI;f2.position.y=-4;FL.add(f2)}
 const SM=[];const smM=new THREE.MeshStandardMaterial({color:0xe8e6e2,roughness:1,transparent:true,opacity:0,depthWrite:false});for(let i=0;i<60;i++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(2+r()*2.5,1),smM.clone());s.visible=false;G.add(s);SM.push(s)}
 /* 엄빌리칼 타워: 붉은 철골 */{const TX=PX+7.4,TZ=PZ,TH=50,TW=4.2;const RM=M(0xb83a2a,{roughness:.6,metalness:.3}),GM=M(0x8a8a86,{metalness:.4});const bar=(x0,y0,z0,x1,y1,z1,m,t=.28)=>{const a=new THREE.Vector3(x0,y0,z0),b=new THREE.Vector3(x1,y1,z1);const L=a.distanceTo(b);const g=new THREE.Mesh(new THREE.BoxGeometry(t,L,t),m);g.position.copy(a).add(b).multiplyScalar(.5);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());g.castShadow=true;G.add(g)};
  const C=[[-1,-1],[1,-1],[1,1],[-1,1]];for(const[a,b]of C)bar(TX+a*TW/2,PY,TZ+b*TW/2,TX+a*TW/2,PY+TH,TZ+b*TW/2,RM,.4);
  for(let y=PY;y<PY+TH;y+=4){for(let i=0;i<4;i++){const[a,b]=C[i],[c,d]=C[(i+1)%4];bar(TX+a*TW/2,y,TZ+b*TW/2,TX+c*TW/2,y,TZ+d*TW/2,RM,.22);bar(TX+a*TW/2,y,TZ+b*TW/2,TX+c*TW/2,y+4,TZ+d*TW/2,RM,.16)}}
  for(const y of[PY+12,PY+26,PY+38])bar(TX-TW/2,y,TZ,PX+1.8,y,TZ,GM,.5);
  solids.push({x0:TX-TW/2-.3,x1:TX+TW/2+.3,z0:TZ-TW/2-.3,z1:TZ+TW/2+.3,y0:-5,y1:80})}
 /* 펜스(발사대에 너무 가까이 못 가게) */{const FM=M(0x9a9a96,{metalness:.5});for(let x=-34;x<=34;x+=3){const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,2,6),FM);p.position.set(x,1,8);G.add(p)}const n=new THREE.Mesh(new THREE.PlaneGeometry(68,1.8),new THREE.MeshStandardMaterial({color:0x9a9a96,transparent:true,opacity:.35,side:THREE.DoubleSide,metalness:.4}));n.position.set(0,1,8);G.add(n);solids.push({x0:-35,x1:35,z0:7.7,z1:8.3,y0:-5,y1:5},{x0:-35.3,x1:-34.7,z0:-60,z1:8.3,y0:-5,y1:5},{x0:34.7,x1:35.3,z0:-60,z1:8.3,y0:-5,y1:5})
  for(let x=-34;x<=34;x+=3)if(false)x}
 /* 우주과학관(언덕 위 흰 반구) */{const D=new THREE.Mesh(new THREE.SphereGeometry(11,40,20,0,Math.PI*2,0,Math.PI/2),M(0xe8eaec,{roughness:.35,metalness:.2}));D.position.set(-48,0,44);D.castShadow=true;G.add(D);cam.push(D);const B=new THREE.Mesh(new THREE.CylinderGeometry(11.4,11.4,2.4,40),M(0x8a9aaa,{roughness:.3,metalness:.4}));B.position.set(-48,1.2,44);G.add(B);solids.push({cx:-48,cz:44,r:11.6,y0:-5,y1:14})}
 ringHills(G,{cx:0,cz:30,ax:120,az:100,rise:.4,hmax:50,dir:{x:0,z:1},dirAmp:1.4,seed:2009,trees:3200,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 발사 카운트다운 */let st=0,stT=0,cnt=10,lastSay=-1,vy=0;const say=(t,d)=>{try{window.__H3.ctx().say(t,d)}catch(e){}};
 window.__NARO=()=>{if(st)return;st=1;stT=0;cnt=10;lastSay=-1;say('카운트다운 시작! 10',1)};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!st)return;stT+=dt;
  if(st===1){const k=10-Math.floor(stT);if(k!==lastSay&&k>=1){lastSay=k;say(String(k)+'…',.9)}if(stT>=10){st=2;stT=0;vy=0;FL.visible=true;say('발사! 누리호가 날아올라요!',4)}}
  else if(st===2){vy+=dt*(stT<2?1.2:5);R.position.y+=vy*dt;FL.scale.setScalar(1+.15*Math.sin(stT*40));FL.children[0].material.opacity=.75+.2*Math.sin(stT*30);
   for(let i=0;i<SM.length;i++){const s=SM[i];if(!s.visible&&r()<dt*18&&R.position.y<PY+120){s.visible=true;s.position.set(PX+(r()-.5)*3,R.position.y-6,PZ+(r()-.5)*3);s.userData.v=new THREE.Vector3((r()-.5)*6,R.position.y<PY+6?2:-1,R.position.y<PY+6?-6-r()*8:(r()-.5)*3);s.userData.t=0;s.scale.setScalar(.6)}if(s.visible){s.userData.t+=dt;s.position.addScaledVector(s.userData.v,dt);s.scale.setScalar(.6+s.userData.t*.8);s.material.opacity=Math.max(0,.75-s.userData.t*.09);if(s.userData.t>8)s.visible=false}}
   if(stT>16){st=3;stT=0;FL.visible=false;try{window.__H3.ctx().done('naro_launch',100,'누리호 발사')}catch(e){}say('우주로 날아갔어요!',4)}}
  else if(st===3){for(const s of SM){if(s.visible){s.userData.t+=dt;s.material.opacity=Math.max(0,s.material.opacity-dt*.2);if(s.material.opacity<=0)s.visible=false}}if(stT>8){st=0;R.position.y=PY;SM.forEach(s=>s.visible=false)}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,44,2.8,'누리호','우리 손으로 만든 3단 우주발사체예요.');
 sp(16,12,2.4,'엄빌리칼 타워','발사 전까지 연료와 전기를 이어 주는 탑이에요.');
 sp(-36,30,2.4,'우주과학관','우주와 로켓을 배우는 곳이에요.');
 sp(40,40,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'분청사기 조각',h:'고흥 가마터에서 굽던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.08,.05,12,1,true,0,2),M(0x9a9282,{side:THREE.DoubleSide})))})},
  {n:'나사',h:'로켓 조립에 쓰는 작은 나사예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.08,8),M(0x9a9a96,{metalness:.8})))})},
  {n:'조개껍데기',h:'외나로도 바닷가 조개예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.06,10,6,0,Math.PI),M(0xe8d8c8));s.scale.y=.3;g.add(s)})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__NARODIG=()=>{window.__DETECT&&window.__DETECT({key:'naro_dig',title:'나로도 발굴 탐지',emoji:'⛏️',bg:'#1e2228',count:4,TL:150,cand:[[40,40],[48,32],[34,48],[54,46],[30,30],[46,54]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'나로도는 우리나라 우주 발사장이 있는 섬이에요.'})};
 const meta={quest:{t:'우주로!',d:'누리호를 쏘아 올려요.',steps:[['누리호','누리호'],['엄빌리칼 타워','엄빌리칼 타워'],['우주과학관','우주과학관']]},
  title:'고흥 나로우주센터',hint:'누리호 앞에서 발사 단추를 눌러 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-8,noGrass:true,sign:{x:6,z:62,lines:['고흥 나로우주센터','우리나라 첫 우주발사장']}},
  npc:[['science',[[-4,62],[-2,62],[-2,66],[-4,66]]]],bounds:[-90,90,-60,90],level:()=>'나로우주센터',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  mini:{S:1.5,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#6e8a44';g.fillRect(0,0,300,300);g.fillStyle='#b8b4aa';g.fillRect(X(-35),Z(-58),70*S,64*S);g.fillStyle='#f2f2ee';g.beginPath();g.arc(X(PX),Z(PZ),5,0,7);g.fill();g.fillStyle='#b83a2a';g.fillRect(X(PX+5),Z(PZ-2),4*S,4*S);g.fillStyle='#e8eaec';g.beginPath();g.arc(X(-48),Z(44),11*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:70,yaw:Math.PI},size:{}},meta)}

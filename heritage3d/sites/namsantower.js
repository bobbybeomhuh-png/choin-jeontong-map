/* 서울 남산 N서울타워(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   남산 꼭대기(해발 약 243m)에 선 탑(높이 약 236m, 콘크리트 기둥 + 전망대 + 안테나), 아래 팔각정 마당, 자물쇠가 주렁주렁 달린 난간, 내려다보이는 서울 시내.
   놀이(새 방식): 사랑의 자물쇠 걸기 — 난간에 자물쇠가 하나둘 걸리고 다 차면 탑에 불이 들어와요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildNamsantower(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1975);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const TX=0,TZ=-34;/* 탑 자리 */
 const H=(x,z)=>{const d=Math.hypot(x,z+10);return d<44?0:-Math.min(70,(d-44)*.55)};
 {const g=new THREE.PlaneGeometry(700,700,200,200);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const d=Math.hypot(x,z+10);c.set(d<40?'#b4aca0':(d<160?(r()<.5?'#3e6a2c':'#4a7234'):'#8a8884')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 산 나무 */{const N=mini?0:1500;const FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<N;i++){const a=r()*Math.PI*2,d=46+r()*110;const x=Math.cos(a)*d,z=-10+Math.sin(a)*d;if(z>20&&Math.abs(x)<z*.9&&d<110)continue;const s=2+r()*2;o.position.set(x,H(x,z)+s*.7,z);o.scale.set(s,s*1.2,s);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x3e6a2c,0x4a7a34,0x5a7a3a,0x7a6a3a][Math.floor(r()*4)]);FO.setColorAt(n++,c)}FO.count=n;G.add(FO)}
 /* 서울 시내 */{const N=mini?0:900;const B=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:.6}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<N;i++){const a=r()*Math.PI*2,d=165+r()*180;const x=Math.cos(a)*d,z=-10+Math.sin(a)*d;const h=6+r()*16*(r()<.15?2.4:1);const y=H(x,z);o.position.set(x,y+h/2-2,z);o.scale.set(10+r()*10,h,10+r()*10);o.updateMatrix();B.setMatrixAt(n,o.matrix);c.set([0xd8d4cc,0xc0c8d0,0xe8e0d0,0x9aa8b8,0xb8b0a8][i%5]);B.setColorAt(n++,c)}G.add(B)}
 /* N서울타워 */const TW=new THREE.Group();const TOWL=[];{const W=M(0xf0f0ec,{roughness:.5});const base=new THREE.Mesh(new THREE.CylinderGeometry(12,14,9,24),M(0xd8d8d4,{roughness:.5}));base.position.y=4.5;TW.add(base);const shaft=new THREE.Mesh(new THREE.CylinderGeometry(4.2,6.8,120,24),W);shaft.position.y=69;TW.add(shaft);
  for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.CylinderGeometry(4.6-k*.1,4.6-k*.1,1.2,24),M(0xd8d8d4));b.position.y=30+k*22;TW.add(b)}
  const pod=new THREE.Mesh(new THREE.CylinderGeometry(10,6.5,14,32),M(0xe8e8e4,{roughness:.4}));pod.position.y=136;TW.add(pod);const gw=new THREE.Mesh(new THREE.CylinderGeometry(10.1,9,5,32),M(0x2a3a4a,{roughness:.15,metalness:.6}));gw.position.y=139;TW.add(gw);const pod2=new THREE.Mesh(new THREE.CylinderGeometry(7.5,10,6,32),M(0xe8e8e4));pod2.position.y=146;TW.add(pod2);
  const an=new THREE.Mesh(new THREE.CylinderGeometry(1.2,2.6,40,12),M(0xd8302a,{roughness:.5}));an.position.y=169;TW.add(an);for(let k=0;k<4;k++){const bd=new THREE.Mesh(new THREE.CylinderGeometry(2.3-k*.3,2.4-k*.3,3,12),M(0xf0f0ec));bd.position.y=154+k*9;TW.add(bd)}const an2=new THREE.Mesh(new THREE.CylinderGeometry(.4,.9,46,8),M(0xf0f0ec));an2.position.y=212;TW.add(an2);
  for(let k=0;k<6;k++){const l=new THREE.Mesh(new THREE.CylinderGeometry(4.3+.02,6.7,8,24,1,true),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0,side:THREE.DoubleSide}));l.position.y=14+k*20;l.scale.setScalar(1.02-k*.03);TW.add(l);TOWL.push(l)}
  TW.position.set(TX,0,TZ);G.add(TW);solids.push({x:TX,z:TZ,r:14})}
 /* 팔각정 */{const g=new THREE.Group();const R=M(0x3a4a44,{roughness:.7});for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const p=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,3.2,10),M(0x8a2a1a));p.position.set(Math.cos(a)*4,1.8,Math.sin(a)*4);g.add(p)}const fl=new THREE.Mesh(new THREE.CylinderGeometry(5,5.2,.4,8),M(0xa8a098));fl.position.y=.2;g.add(fl);const rf=new THREE.Mesh(new THREE.ConeGeometry(6.4,2.6,8),R);rf.position.y=4.6;rf.rotation.y=Math.PI/8;g.add(rf);const db=new THREE.Mesh(new THREE.CylinderGeometry(4.4,4.4,.5,8),M(0x2a6a5a));db.position.y=3.5;g.add(db);g.position.set(22,0,-6);G.add(g);solids.push({x:22,z:-6,r:5.4})}
 /* 자물쇠 난간 */const FZ=6,FX0=-14,FX1=14;{const P=M(0x5a5a5a,{metalness:.5,roughness:.5});for(let x=FX0;x<=FX1;x+=2){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.3,6),P);p.position.set(x,.65,FZ);G.add(p)}for(const y of[.4,.8,1.25]){const rl=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,FX1-FX0,6),P);rl.rotation.z=Math.PI/2;rl.position.set(0,y,FZ);G.add(rl)}}
 const LN=mini?60:700;const LK=new THREE.InstancedMesh(new THREE.BoxGeometry(.1,.12,.035),M(0xffffff,{roughness:.4,metalness:.3}),LN);{const o=new THREE.Object3D(),c=new THREE.Color();for(let i=0;i<LN;i++){const x=FX0+r()*(FX1-FX0),y=[.4,.8,1.25][i%3]-.08+r()*.03;o.position.set(x,y,FZ+(r()-.5)*.05);o.rotation.set(0,(r()-.5)*.6,(r()-.5)*.4);o.scale.setScalar(i<LN*.35?1:0.0001);o.updateMatrix();LK.setMatrixAt(i,o.matrix);c.setHSL(r(),.7,.55);LK.setColorAt(i,c)}G.add(LK)}
 const LX=[];{const o=new THREE.Object3D();for(let i=0;i<LN;i++){LK.getMatrixAt(i,o.matrix);LX.push(o.matrix.clone())}}
 /* 놀이 */let st=0,T0=0,HOLD=0,said=0;const DUR=12;const setL=(k)=>{const o=new THREE.Object3D(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3();for(let i=Math.floor(LN*.35);i<LN;i++){LX[i].decompose(p,q,s);const on=i<k;o.position.copy(p);o.quaternion.copy(q);o.scale.setScalar(on?1:0.0001);o.updateMatrix();LK.setMatrixAt(i,o.matrix)}LK.instanceMatrix.needsUpdate=true};
 window.__NSTLOCK=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;setL(0);try{window.__H3.ctx().say('난간에 자물쇠를 하나씩 걸어요!',2.2)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const f=Math.min(1,st/7);setL(Math.floor(LN*.35+LN*.65*f));
  const lt=Math.max(0,Math.min(1,(st-7)/1.5));const now=performance.now()/1000;TOWL.forEach((l,k)=>{l.material.opacity=lt*.55;l.material.color.setHSL(((now*.15)+k/6)%1,.9,.55)});
  if(st>7.2&&said<1){said=1;try{window.__H3.ctx().say('자물쇠가 가득! 탑에 불이 들어와요.',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;TOWL.forEach(l=>l.material.opacity=0);try{window.__H3.ctx().say('N서울타워는 남산 꼭대기에 선 서울의 탑이에요. 1975년에 세웠어요.',5);window.__H3.ctx().done('namsantower_lock',100,'사랑의 자물쇠')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-6,20,2.6,'N서울타워','남산 꼭대기에 선 서울의 탑이에요.');
 sp(0,9,2.4,'사랑의 자물쇠','난간에 자물쇠를 걸어 봐요.');
 sp(22,4,2.2,'팔각정','서울 시내를 내려다보는 정자예요.');
 sp(-22,0,2.2,'발굴 탐지 자리','산꼭대기 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'봉수대 숯',h:'조선 때 남산 봉수대에서 피우던 숯이에요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.04),M(0x1a1a1a));g.add(m)})},
  {n:'기와 조각',h:'옛 목멱산 사당의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,12,1,true,0,1.6),M(0x4a4a4a,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 사람들이 쓰던 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,4,16),M(0x7a6a3a,{metalness:.6})))})},
  {n:'옛 열쇠',h:'자물쇠를 잠그던 작은 열쇠예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.06,.012,.006),M(0xb8962a,{metalness:.7})))})}];
 window.__NSTDIG=()=>{const X=-22,Z=0;window.__DETECT&&window.__DETECT({key:'namsantower_dig',title:'남산 꼭대기 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'남산에는 조선 때 나라에 소식을 알리던 봉수대가 있었어요.'})};
 const meta={quest:{t:'남산 꼭대기',d:'탑, 자물쇠, 팔각정.',steps:[['N서울타워','N서울타워'],['사랑의 자물쇠','사랑의 자물쇠'],['팔각정','팔각정']]},
  title:'남산 N서울타워',hint:'자물쇠 난간 앞에서 걸어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-72,sign:{x:-10,z:22,lines:['남산 N서울타워','해발 243m']}},
  npc:[['science',[[6,18],[7,18],[7,19],[6,19]]]],bounds:[-34,34,-14,30],level:()=>'남산',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1.4,ox:0,oz:-4,draw(g,X,Z,S){g.fillStyle='#3e6a2c';g.fillRect(0,0,300,300);g.fillStyle='#b4aca0';g.beginPath();g.arc(X(0),Z(-10),40*S,0,7);g.fill();g.fillStyle='#f0f0ec';g.beginPath();g.arc(X(TX),Z(TZ),12*S,0,7);g.fill();g.strokeStyle='#5a5a5a';g.lineWidth=2;g.beginPath();g.moveTo(X(FX0),Z(FZ));g.lineTo(X(FX1),Z(FZ));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:24,yaw:Math.PI},size:{}},meta)}

/* 홍성 만해 한용운 생가지(2026-12-10 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   독립운동가·시인·스님 만해 한용운(1879~1944)이 태어난 결성면 마을. 되살린 세 칸 초가와 낮은 돌담,
   기와 사당 만해사, 바위 시비, 뒷산 소나무. 1919년 3·1 독립선언 민족대표 33인 가운데 한 분이에요.
   놀이(새 방식): 두루마리 펼치기 — 나무 틀에 걸린 두루마리가 옆으로 풀리며 「님의 침묵」 첫 구절이 나와요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {placeHanok} from './hanokkit.js';
export function buildManhae(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1879);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const H=(x,z)=>{const e=Math.max(0,-(z+26))+Math.max(0,Math.abs(x)-50)*.6;return e<=0?0:Math.min(45,e*e*.006+e*.25)+Math.sin(x*.06)*Math.sin(z*.05)*2.5*Math.min(1,e/30)};
 /* 땅 */{const g=new THREE.PlaneGeometry(360,320,120,110);g.rotateX(-Math.PI/2);g.translate(0,0,-30);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=p.getY(k);if(Math.abs(x)<1.6&&z>4&&z<60)c.set(r()<.5?'#bcae90':'#b2a486');else if(Math.abs(x)<13&&z>-12&&z<6)c.set(r()<.5?'#c2b494':'#b8aa8a');else if(y<.3)c.set(r()<.5?'#728a48':'#6a8242');else{const f=Math.sin(x*.19)*Math.sin(z*.21);c.set(f>.3?'#34482a':'#3e5230')}c.offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 생가 초가(세 칸) */if(!mini)placeHanok(G,solids,'choga1',0,-4,0,{TOUCH:false});
 /* 낮은 돌담 + 싸리문 자리 */{const SM=M(0x8a8476,{roughness:1}),SC=M(0x6e6a60,{roughness:1});for(const[x0,x1,z0,z1]of[[-14,-1.8,7.6,8.4],[1.8,14,7.6,8.4],[-14.4,-13.6,-14,8.4],[13.6,14.4,-14,8.4],[-14,14,-14.4,-13.6]]){const b=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,1.15,z1-z0),SM);b.position.set((x0+x1)/2,.58,(z0+z1)/2);G.add(b);const cp=new THREE.Mesh(new THREE.BoxGeometry(x1-x0+.1,.18,z1-z0+.1),SC);cp.position.set((x0+x1)/2,1.22,(z0+z1)/2);G.add(cp);solids.push({x0,x1,y0:0,y1:1.3,z0,z1})}
  /* 돌 결: 작은 돌 낱개 */if(!mini){const N=900,IM=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.22,0),M(0x9a9486,{roughness:1}),N),o=new THREE.Object3D(),cc=new THREE.Color();let n=0;const segs=[[-14,-1.8,8],[1.8,14,8]];for(const[a,b,z]of segs)for(let x=a;x<b&&n<N;x+=.42)for(const y of[.25,.6,.95])for(const sz of[-.42,.42]){o.position.set(x+(r()-.5)*.1,y,z+sz);o.rotation.set(r()*3,r()*3,0);o.scale.set(1+r()*.4,.8,1);o.updateMatrix();IM.setMatrixAt(n,o.matrix);cc.set(r()<.5?'#a49e90':'#8a8478');IM.setColorAt(n++,cc)}IM.count=n;G.add(IM)}}
 /* 감나무 두 그루 */{const TK=M(0x4e3a2c),LF=M(0x6a7a3a,{roughness:.9}),FR=M(0xe07020,{roughness:.6});for(const[x,z]of[[-9,4],[10,-9]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,3.2,7),TK);t.position.set(x,1.6,z);G.add(t);solids.push({cx:x,cz:z,r:.3,y0:0,y1:3});for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1.2+r()*.6,1),LF);c.position.set(x+(r()-.5)*2,3.4+r()*1.4,z+(r()-.5)*2);G.add(c)}for(let i=0;i<16;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),FR);const a=r()*6.28;f.position.set(x+Math.cos(a)*(1.4+r()*.8),3.2+r()*2,z+Math.sin(a)*(1.4+r()*.8));G.add(f)}}}
 /* 만해사(사당, 담 밖 왼쪽 위) */add_(buildHall({x:-26,z:-18,ry:Math.PI/2*.25,W:7.6,D:5.4,nx:3,nz:2,FY:1.2,PH:3.2,roof:'gable',name:'卍海祠',pillar:0x9a3a26,bracket:'ik',front:'door',solids,light:false,roofScale:1}));
 function add_(h){G.add(h.group)}
 /* 시비: 둥근 바위 + 앞 글판 */const SX=9,SZ=14;{const g=new THREE.DodecahedronGeometry(1.5,1);const pa=g.attributes.position;for(let i=0;i<pa.count;i++){const y=pa.getY(i);pa.setY(i,y*1.25);pa.setX(i,pa.getX(i)*1.2)}g.computeVertexNormals();const rk=new THREE.Mesh(g,M(0x7a766c,{roughness:.95,flatShading:false}));rk.position.set(SX,1.5,SZ);G.add(rk);cam.push(rk);solids.push({cx:SX,cz:SZ,r:1.7,y0:0,y1:3.2});const c=document.createElement('canvas');c.width=256;c.height=160;const q=c.getContext('2d');q.fillStyle='#3a3630';q.fillRect(0,0,256,160);q.fillStyle='#e0d6b8';q.font='bold 40px serif';q.textAlign='center';q.fillText('님의 침묵',128,72);q.font='24px serif';q.fillText('한용운',128,120);const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.8),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),roughness:.6}));pl.position.set(SX,1.5,SZ+1.62);G.add(pl)}
 /* 두루마리 틀(놀이) */const RX=-6,RZ=16;let paint,SCR,ROD;{const WD=M(0x5a3e28,{roughness:.8});for(const sx of[-1.9,1.9]){const p=new THREE.Mesh(new THREE.BoxGeometry(.14,2.6,.14),WD);p.position.set(RX+sx,1.3,RZ);G.add(p)}const tp=new THREE.Mesh(new THREE.BoxGeometry(4.2,.14,.14),WD);tp.position.set(RX,2.6,RZ);G.add(tp);solids.push({x0:RX-2,x1:RX+2,y0:0,y1:2.7,z0:RZ-.2,z1:RZ+.2});
  const c=document.createElement('canvas');c.width=768;c.height=420;const q=c.getContext('2d');const tex=new THREE.CanvasTexture(c);
  const L=['님은 갔습니다.','아아, 사랑하는 나의 님은 갔습니다.','푸른 산빛을 깨치고','단풍나무 숲을 향하여 난 작은 길을 걸어서','차마 떨치고 갔습니다.'];
  paint=()=>{q.fillStyle='#efe6cc';q.fillRect(0,0,768,420);q.fillStyle='#2a2420';q.font='bold 34px serif';q.textAlign='center';L.forEach((s,i)=>q.fillText(s,384,70+i*68));q.font='22px serif';q.fillStyle='#7a6a50';q.fillText('「님의 침묵」 한용운, 1926',384,400);tex.needsUpdate=true};paint();
  SCR=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.96),new THREE.MeshStandardMaterial({map:tex,roughness:.8,side:THREE.DoubleSide}));SCR.position.set(RX,1.5,RZ+.02);G.add(SCR);
  ROD=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,2.2,10),WD);ROD.position.set(RX,1.5,RZ+.06);G.add(ROD);const L0=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,2.2,10),WD);L0.position.set(RX-1.82,1.5,RZ+.06);G.add(L0);
  const setU=u=>{const k=Math.max(.001,u);SCR.scale.x=k;SCR.position.x=RX-1.8+1.8*k;tex.offset.x=0;tex.repeat.x=1;SCR.geometry.attributes.uv.setX(1,k);SCR.geometry.attributes.uv.setX(3,k);SCR.geometry.attributes.uv.needsUpdate=true;ROD.position.x=RX-1.8+3.6*k+.02};SCR.userData.setU=setU;setU(.06)}
 /* 뒷산 소나무 숲 */if(!mini){const N=1500;const TRK=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.45,1,5),M(0x5a3e2c),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<N;i++){const x=-160+r()*320,z=-190+r()*260;if(z>-28&&Math.abs(x)<44)continue;const y=H(x,z);const h=5+r()*4,s=3.8+r()*2.2;o.position.set(x,y+h/2-.6,z);o.rotation.set(0,0,0);o.scale.set(1,h,1);o.updateMatrix();TRK.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.1,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.25,s*.9,s*1.2);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set(r()<.6?'#2f4826':'#3a5430');c.offsetHSL(0,0,(r()-.5)*.06);FO.setColorAt(n,c);n++}TRK.count=FO.count=n;G.add(TRK,FO)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=13;
 window.__MHSCROLL=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;try{window.__H3.ctx().say('두루마리를 천천히 펼쳐 봐요.',2.2)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,Math.max(0,(st-1)/7));const e=u<1?u*u*(3-2*u):1;SCR.userData.setU(.06+.94*e);
  if(st>8.5&&said<1){said=1;try{window.__H3.ctx().say('님이 떠난 슬픔 속에서도 다시 만날 날을 믿는 시예요.',3)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('두루마리를 다 펼쳤어요! 「님의 침묵」은 1926년에 나온 만해의 시집이에요.',5);window.__H3.ctx().done('manhae_scroll',100,'두루마리 펼치기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(3.2,22,2.6,'만해 생가','독립운동가이자 시인 한용운이 태어난 초가예요.');
 sp(-6,19,2.2,'두루마리 펼치기','두루마리를 펼쳐 「님의 침묵」을 읽어 봐요.');
 sp(-20,-10,2.4,'만해사','만해 한용운을 기리는 사당이에요.');
 sp(18,20,2.2,'발굴 탐지 자리','생가 앞 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'백자 사발 조각',h:'마을 밥상에 오르던 흰 사발 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.05,12,8,0,Math.PI,0,Math.PI/2),M(0xece8dc,{side:THREE.DoubleSide})))})},
  {n:'놋숟가락',h:'놋쇠로 만든 숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.015,.005,.11),M(0xb89a4a,{metalness:.6})))})},
  {n:'염주 알',h:'스님이 돌리던 나무 염주 알이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.012,10,8),M(0x6a4a2a)))})},
  {n:'엽전',h:'조선 말 쓰던 구멍 뚫린 돈이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.018,.008,6,16),M(0x7a6a3a,{metalness:.6})))})}];
 window.__MHDIG=()=>{const X=18,Z=20;window.__DETECT&&window.__DETECT({key:'manhae_dig',title:'생가 앞 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+.5],[X-1,Z+1],[X+1,Z-.5],[X+3,Z+1],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'만해는 1919년 독립선언 민족대표 33인 가운데 한 분이에요.'})};
 const meta={quest:{t:'만해의 고향',d:'생가, 두루마리, 사당.',steps:[['만해 생가','만해 생가'],['두루마리 펼치기','두루마리 펼치기'],['만해사','만해사']]},
  title:'홍성 만해 한용운 생가',hint:'마당 앞 두루마리를 펼쳐 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:-4,z:44,lines:['만해 한용운 생가','홍성']}},
  npc:[['science',[[5,26],[6,26],[6,27],[5,27]]]],bounds:[-34,30,-26,52],level:()=>'만해 생가',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.max(.02,H(x,z)),
  mini:{S:3,ox:-2,oz:8,draw(g,X,Z,S){g.fillStyle='#6a8242';g.fillRect(0,0,300,300);g.fillStyle='#c2b494';g.fillRect(X(-14),Z(-14),28*S,22*S);g.fillStyle='#bcae90';g.fillRect(X(-1.6),Z(8),3.2*S,52*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:48,yaw:Math.PI},size:{}},meta)}

/* 광양 이순신대교·광양항(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   광양과 여수를 잇는 현수교 이순신대교(가운데 경간 1,545m — 이순신 장군이 태어난 해, 주탑 높이 270m).
   발아래 광양항 부두엔 컨테이너가 쌓이고 붉은 크레인이 배에 짐을 실어요. 크기는 화면에 맞게 줄였어요(경간 약 360m, 주탑 약 110m).
   놀이(새 방식): 컨테이너 싣기 — 크레인이 부두의 컨테이너를 집어 배에 차곡차곡 실어요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildGybridge(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1545);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const WY=-1.5;
 const nz=(x,z)=>Math.sin(x*.02+z*.013)*10+Math.sin(x*.05-z*.03)*5;
 const H=(x,z)=>{if(z>-8&&x<160)return 0;if(z>-48&&x>=10&&x<150)return 0;let y=WY-3;if(z<-330)y=Math.min(60,WY-3+(-330-z)*.6+nz(x,z));if(x<-300||x>300)y=Math.max(y,Math.min(60,(Math.abs(x)-300)*.5+nz(x,z)));if(z>-8)y=Math.max(y,0);return y};
 {const g=new THREE.PlaneGeometry(900,700,200,160);g.rotateX(-Math.PI/2);g.translate(0,0,-250);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const quay=z>-48&&x>=10&&x<150&&y>-.1;c.set(quay?'#8a8a86':(y<WY?'#4a5a50':(z>-8?(r()<.5?'#6a8a40':'#78944a'):(r()<.5?'#3a5e2a':'#466a30')))).offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(585,96),M(0x2e5a72,{roughness:.07,metalness:.35}));w.rotation.x=-Math.PI/2;w.position.set(0,WY,0);G.add(w)}
 /* 이순신대교: z=BZ를 따라 x로, 주탑 ±TX */const BZ=-200,TX=180,TOP=110,DECK=26;const GREY=M(0xb8bcc2,{roughness:.5,metalness:.2});
 {const deck=new THREE.Mesh(new THREE.BoxGeometry(900,2.4,14),M(0x6a6e74,{roughness:.6}));deck.position.set(0,DECK,BZ);G.add(deck);const rail=new THREE.Mesh(new THREE.BoxGeometry(900,1,.3),M(0xe0a020));for(const s of[-1,1]){const q=rail.clone();q.position.set(0,DECK+1.6,BZ+s*7);G.add(q)}
  for(const sx of[-1,1]){const g=new THREE.Group();for(const s of[-1,1]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(2.2,3,TOP+6,4),GREY);leg.rotation.y=Math.PI/4;leg.position.set(0,(TOP+6)/2+WY-6,s*9);g.add(leg)}for(const y of[DECK-3,TOP*.62,TOP-2]){const b=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,18,4),GREY);b.rotation.set(Math.PI/2,Math.PI/4,0);b.position.y=y;g.add(b)}g.position.set(sx*TX,0,BZ);G.add(g)}
  /* 주케이블(현수선)과 행어 */const cab=M(0x9a9ea4,{metalness:.5,roughness:.4});const cy=x=>{const ax=Math.abs(x);if(ax<=TX){const u=x/TX;return DECK+4+(TOP-DECK-4)*u*u}return TOP-(ax-TX)/140*(TOP-DECK)};for(const s of[-1,1]){const pts=[];for(let x=-320;x<=320;x+=8)pts.push(new THREE.Vector3(x,cy(x),BZ+s*9));G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,.55,6),cab));const N=Math.floor(640/12);const hg=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.12,1,4),cab,N);const o=new THREE.Object3D();let n=0;for(let x=-318;x<=318;x+=12){const y0=DECK+1,y1=cy(x);if(y1-y0<1.5)continue;o.position.set(x,(y0+y1)/2,BZ+s*9);o.scale.set(1,y1-y0,1);o.updateMatrix();hg.setMatrixAt(n++,o.matrix)}hg.count=n;G.add(hg)}
  /* 다리 밑 교각 */for(const x of[-300,300,-240,240]){const p=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.8,DECK-WY,6),GREY);p.position.set(x,(DECK+WY)/2,BZ);G.add(p)}
  /* 지나가는 차 */}
 const CARS=[];{for(let i=0;i<10;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(4.4,1.6,2),M([0xd83a2a,0x2a5ac8,0xe8e4dc,0x2a2a2e,0xf0c020][i%5],{roughness:.4,metalness:.3}));G.add(c);CARS.push({c,ph:i/10,dir:i%2?1:-1})}}
 /* 부두: 크레인 셋, 컨테이너, 배 */const QZ=-48;/* 부두 끝 */const SHIP={x:80,z:QZ-14};
 const CTX=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,128,64);for(let x=0;x<128;x+=4){q.fillStyle=x%8?'#e4e4e4':'#bdbdbd';q.fillRect(x,0,2,64)}q.strokeStyle='#8a8a8a';q.lineWidth=5;q.strokeRect(0,0,128,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
 const CC=[0xb8443a,0x3a5a98,0x4a7a52,0xc8902a,0x8a8a86,0x6a4a6a];
 {const N=mini?0:260;const C=new THREE.InstancedMesh(new THREE.BoxGeometry(6,2.6,2.5),M(0xffffff,{roughness:.6,map:CTX}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let bx=0;bx<6&&n<N;bx++)for(let row=0;row<8&&n<N;row++)for(let h=0;h<4&&n<N;h++){if(r()<.25)continue;o.position.set(26+bx*20+(row%2)*7,1.3+h*2.6,-14-row*3.2);o.updateMatrix();C.setMatrixAt(n,o.matrix);c.set(CC[Math.floor(r()*6)]).offsetHSL(0,0,(r()-.5)*.08);C.setColorAt(n++,c)}C.count=n;G.add(C)}
 const mkCrane=(x)=>{const g=new THREE.Group();const red=M(0xc8342a,{roughness:.5}),wh=M(0xd8d8d4,{roughness:.5});for(const[dx,dz]of[[-5,0],[5,0],[-5,-10],[5,-10]]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,30,4),dz?red:wh);l.position.set(dx,15,dz-2);g.add(l)}const bm=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,58,4),red);bm.rotation.x=Math.PI/2;bm.rotation.y=Math.PI/4;bm.position.set(0,31,-12);g.add(bm);const bm2=bm.clone();bm2.position.x=-3.5;g.add(bm2);const bm3=bm.clone();bm3.position.x=3.5;g.add(bm3);const cab=new THREE.Mesh(new THREE.BoxGeometry(3,2.4,3),M(0xe8e4dc));cab.position.set(0,28.5,-8);g.add(cab);g.position.set(x,0,QZ+8);G.add(g);return g};
 const CRANES=[mkCrane(50),mkCrane(78),mkCrane(106)];
 {const s=new THREE.Shape();s.moveTo(-50,-6);s.lineTo(44,-6);s.quadraticCurveTo(58,-6,60,0);s.quadraticCurveTo(58,6,44,6);s.lineTo(-50,6);s.lineTo(-50,-6);const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:9,bevelEnabled:false}),M(0x1e3a6a,{roughness:.6}));hull.rotation.x=-Math.PI/2;hull.position.set(SHIP.x,WY-3,SHIP.z);G.add(hull);const red=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:3,bevelEnabled:false}),M(0xa8342a));red.rotation.x=-Math.PI/2;red.scale.set(1.002,1.002,1);red.position.set(SHIP.x,WY-3.4,SHIP.z);G.add(red);const br=new THREE.Mesh(new THREE.BoxGeometry(8,10,11),M(0xe8e4dc));br.position.set(SHIP.x-44,WY+11,SHIP.z);G.add(br);const fn=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.6,5,10),M(0xc8342a));fn.position.set(SHIP.x-46,WY+18,SHIP.z);G.add(fn);
  const N=mini?0:70;const C=new THREE.InstancedMesh(new THREE.BoxGeometry(6,2.6,2.5),M(0xffffff,{roughness:.6,map:CTX}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<14&&n<N;i++)for(let k=0;k<4&&n<N;k++)for(let h=0;h<2&&n<N;h++){if(i>8&&i<12)continue;o.position.set(SHIP.x-36+i*6.2,WY+7.3+h*2.6,SHIP.z-3.9+k*2.6);o.updateMatrix();C.setMatrixAt(n,o.matrix);c.set(CC[Math.floor(r()*6)]);C.setColorAt(n++,c)}C.count=n;G.add(C)}
 /* 놀이 컨테이너 여섯과 스프레더 */const CR=CRANES[1];const SPR=new THREE.Mesh(new THREE.BoxGeometry(6.4,.5,2.8),M(0xe8b020));G.add(SPR);
 const SLOT=i=>new THREE.Vector3(SHIP.x-36+(9+i%3)*6.2,WY+7.3+Math.floor(i/3)*2.6,SHIP.z-1.3+((i>>1)%2)*0);
 const PC=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(6,2.6,2.5),M(CC[i],{roughness:.55,map:CTX}));m.userData.p0=new THREE.Vector3(72+(i%3)*6.4,1.3+Math.floor(i/3)*2.6,QZ+5);m.position.copy(m.userData.p0);G.add(m);PC.push(m)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=15,EACH=2.1;
 window.__GYBLOAD=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;PC.forEach(m=>m.position.copy(m.userData.p0));try{window.__H3.ctx().say('붉은 크레인이 컨테이너를 집어 배에 실어요. 하나, 둘!',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;CARS.forEach(o=>{const t=((now*.025*o.dir+o.ph)%1+1)%1;o.c.position.set(-440+t*880,DECK+2.1,BZ+(o.dir>0?-3:3))});
  let sp=new THREE.Vector3(78,24,QZ+2);if(st){st=HOLD||Math.max(.001,(performance.now()-T0)/1000);for(let i=0;i<6;i++){const u=(st-.6-i*EACH)/EACH;const m=PC[5-i];const a=m.userData.p0,b=SLOT(i);if(u<0){continue}if(u>=1){m.position.copy(b);continue}const top=24;let p;if(u<.25){const k=u/.25;p=new THREE.Vector3(a.x,top+(a.y-top)*Math.sin(k*Math.PI/2)*0+ (a.y+1.6-top)*k,a.z)}else if(u<.4){const k=(u-.25)/.15;p=new THREE.Vector3(a.x,a.y+(top-a.y)*k,a.z)}else if(u<.75){const k=(u-.4)/.35;p=new THREE.Vector3(a.x+(b.x-a.x)*k,top,a.z+(b.z-a.z)*k)}else{const k=(u-.75)/.25;p=new THREE.Vector3(b.x,top+(b.y-top)*k,b.z)}if(u>=.25)m.position.copy(p);sp=p.clone();sp.y+=1.6;}
   if(st>6&&said<1){said=1;try{window.__H3.ctx().say('뒤에 보이는 큰 다리가 이순신대교예요. 가운데 길이가 1,545m예요.',2.6)}catch(e){}}
   if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('여섯 개 다 실었어요! 광양항은 우리나라에서 손꼽히게 큰 항구예요.',5);window.__H3.ctx().done('gybridge_load',100,'컨테이너 싣기')}catch(e){}}}
  SPR.position.copy(sp);CR.position.x=78+(sp.x-78)*.0};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-8,-4,2.6,'이순신대교','광양과 여수를 잇는 큰 현수교예요.');
 sp(30,-4,2.6,'컨테이너 싣기','크레인으로 컨테이너를 배에 실어요.');
 sp(14,-2,2.4,'광양항','큰 배가 드나드는 컨테이너 항구예요.');
 sp(-20,2,2.2,'발굴 탐지 자리','바닷가 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'쇠못',h:'판옥선을 짓던 굵은 쇠못이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.008,.004,.12,6),M(0x4a3a2a,{metalness:.5})))})},
  {n:'백자 조각',h:'옛 바닷길로 오가던 백자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.04,12,1,true,0,2),M(0xe8e4d8,{side:THREE.DoubleSide,roughness:.3})))})},
  {n:'숯',h:'옛 쇠부리터에서 쇠를 녹이던 숯이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.035),M(0x1a1a1a)))})},
  {n:'굴 껍데기',h:'바닷가 사람들이 먹던 굴 껍데기예요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0x9a9488));m.scale.set(1,.3,.7);g.add(m)})}];
 window.__GYBDIG=()=>{const X=-20,Z=2;window.__DETECT&&window.__DETECT({key:'gybridge_dig',title:'바닷가 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'광양 앞바다 노량은 이순신 장군의 마지막 바다 싸움이 있던 곳이에요.'})};
 const meta={quest:{t:'바다 위 큰 다리',d:'대교, 항구, 크레인.',steps:[['이순신대교','이순신대교'],['광양항','광양항'],['컨테이너 싣기','컨테이너 싣기']]},
  title:'광양 이순신대교·광양항',hint:'부두 앞에서 컨테이너를 실어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-8,sign:{x:-14,z:6,lines:['이순신대교','광양']}},
  npc:[['science',[[4,4],[5,4],[5,5],[4,5]]]],bounds:[-30,40,-6,14],level:()=>'광양항',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:.3,ox:40,oz:-110,draw(g,X,Z,S){g.fillStyle='#2e5a72';g.fillRect(0,0,300,300);g.fillStyle='#78944a';g.fillRect(0,Z(-8),300,300);g.fillStyle='#8a8a86';g.fillRect(X(10),Z(-8),140*S,40*S);g.strokeStyle='#e0a020';g.lineWidth=3;g.beginPath();g.moveTo(0,Z(BZ));g.lineTo(300,Z(BZ));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:10,yaw:Math.PI},startCam:{p:-.15,d:8},size:{}},meta)}

/* 경남 고성 상족암(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   얇은 돌판을 책처럼 켜켜이 쌓은 듯한 바닷가 절벽. 파도가 아래를 파내 동굴이 생겼고, 그 기둥이 밥상 다리 같아 '상족(床足)'이라 불러요.
   절벽 앞 넓은 바위 바닥엔 백악기 공룡 발자국이 줄지어 찍혀 있고, 나무 데크 길로 둘러봐요.
   크기는 실제와 비슷하게(절벽 높이 약 20m, 동굴 깊이 약 8m).
   놀이(새 방식): 동굴 물빛 비추기 — 동굴 안으로 들어온 물빛이 천장에 일렁여요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildSangjokam(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1982);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const WY=-1.1,CF=-14;/* 절벽 앞면 x=-14 */
 const H=(x,z)=>{if(x<CF+2.5&&x>-46&&z<24&&z>-48)return -.35;if(x<CF-1)return 21+Math.min(10,(CF-1-x)*.25)+Math.sin(z*.07)*2;if(z>3)return .5+Math.max(0,(z-20)*.2);if(z>-26)return -.35-Math.floor(-z/5)*.14+Math.sin(x*.6+z*.4)*.04;return -3.2};
 {const g=new THREE.PlaneGeometry(320,260,160,130);g.rotateX(-Math.PI/2);g.translate(40,0,-60);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const y=p.getY(k),x=p.getX(k),z=p.getZ(k);c.set(y>15?(r()<.5?'#3e5a2a':'#4a6430'):z>3?(r()<.5?'#6a7a4a':'#7a8050'):y>-1.5?(r()<.5?'#5a5650':'#4e4a44'):'#4a4a40').offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(580,96),M(0x3a6a7a,{roughness:.06,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(20,WY,-20);G.add(w)}
 /* 켜켜이 쌓인 절벽: 얇은 돌판 수십 장(앞면이 조금씩 들쭉날쭉) + 아래 두 동굴(기둥 남김) */const SLC=[0x6a6458,0x5a564e,0x7a7266,0x4e4a44,0x827a6c];const SLABS=[];const CAVES=[[-4.5,-11],[-15.5,-20]];/* [z0,z1] 열린 구간 */
 const FRONT=z=>CF+Math.sin(z*.07)*2.2+Math.sin(z*.23)*.7;/* 절벽 앞선이 휘어짐 */
 {let y=-1.6;let i=0;const zA=24,zB=-48,back=-46;while(y<21){const t=.25+r()*.6;const mat=M(SLC[i%5],{roughness:.95});const low=y<4.4;const sd=r()*20,amp=.25+r()*.6+(y>12?Math.max(0,(y-12)*.08):0);const topCut=y>14?(Math.sin(sd)*.5+.5)*(y-14)*1.2:0;
   const sh=new THREE.Shape();sh.moveTo(back,-zA);const pts=[];for(let z=zA;z>=zB;z-=(low&&CAVES.some(([c0,c1])=>z<c0+2&&z>c1-2))?.4:1.5){let fx=FRONT(z)+Math.sin(z*.5+sd)*amp+Math.sin(z*1.3+sd*2)*amp*.4-topCut*(.5+.5*Math.sin(z*.05+sd));if(low)for(const[c0,c1]of CAVES){const pz=(c0+c1)/2;if(z<c0&&z>c1&&Math.abs(z-pz)>1)fx=Math.min(fx,FRONT(z)-8+Math.sin(z+sd)*.4)}pts.push([fx,z])}pts.forEach(([x,z])=>sh.lineTo(x,-z));sh.lineTo(back,-zB);sh.lineTo(back,-zA);
   const g=new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:2});g.rotateX(-Math.PI/2);const b=new THREE.Mesh(g,mat);b.position.y=y;b.castShadow=!low;b.receiveShadow=true;G.add(b);if(!low&&i%4===0)SLABS.push(b);y+=t;i++}
  for(let z=24;z>-48;z-=3){const inCave=CAVES.some(([c0,c1])=>z<c0+.5&&z>c1-.5);const fx=FRONT(z);solids.push({x0:-46,x1:inCave?fx-8:fx,y0:-2,y1:22,z0:z-3,z1:z});}for(const[c0,c1]of CAVES)solids.push({x0:FRONT((c0+c1)/2)-1.2,x1:FRONT((c0+c1)/2)+.2,y0:-2,y1:5,z0:(c0+c1)/2-1,z1:(c0+c1)/2+1})}
 /* 동굴 속 어둠(안쪽으로 갈수록 어둡게 보이도록 반투명 어둠 상자) */for(const[c0,c1]of CAVES){const pz=(c0+c1)/2,fx=FRONT(pz);for(const[d,o]of[[7.6,.42],[5.2,.38],[3,.36]]){const bx=new THREE.Mesh(new THREE.BoxGeometry(d,4.6,c0-c1-.2),new THREE.MeshBasicMaterial({color:0x0a0806,transparent:true,opacity:o,side:THREE.DoubleSide,depthWrite:false}));bx.position.set(fx-8+d/2,-.25+2.3,pz);bx.renderOrder=2;G.add(bx)}}
 /* 동굴 천장 물빛(놀이) */const CAU=[];{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.strokeStyle='rgba(170,220,230,.55)';q.lineWidth=2;q.filter='blur(1.5px)';for(let i=0;i<26;i++){q.beginPath();const x=Math.random()*128,y=Math.random()*128;q.ellipse(x,y,6+Math.random()*12,4+Math.random()*8,Math.random()*3,0,6.28);q.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;for(const[c0,c1]of CAVES){const m=new THREE.Mesh(new THREE.PlaneGeometry(8,c0-c1),new THREE.MeshBasicMaterial({map:t.clone(),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.material.map.wrapS=m.material.map.wrapT=THREE.RepeatWrapping;m.rotation.x=Math.PI/2;m.position.set(FRONT((c0+c1)/2)-4,4.3,(c0+c1)/2);G.add(m);CAU.push(m)}}
 /* 바위 바닥 공룡 발자국(세 발가락 오목 자국) */{const FT=M(0x3a3832,{roughness:1});const N=mini?0:3;for(let tr=0;tr<N;tr++){const x0=-6+tr*7,ang=-.4+tr*.3;for(let k=0;k<10;k++){const z=-4-k*1.9,x=x0+Math.sin(ang)*k*1.9+(k%2?.45:-.45);const g=new THREE.Group();const pad=new THREE.Mesh(new THREE.CircleGeometry(.22,12),FT);pad.rotation.x=-Math.PI/2;g.add(pad);for(const a of[-.5,0,.5]){const toe=new THREE.Mesh(new THREE.CircleGeometry(.12,8),FT);toe.scale.set(.6,1.8,1);toe.rotation.x=-Math.PI/2;toe.rotation.z=a;toe.position.set(Math.sin(a)*.36,0,-Math.cos(a)*.36);g.add(toe)}g.position.set(x,H(x,z)+.02,z);g.rotation.y=-ang;G.add(g)}}}
 /* 나무 데크 길(뭍 가장자리) + 난간 */{const WD=M(0x8a6a4a,{roughness:.85});const dk=new THREE.Mesh(new THREE.BoxGeometry(46,.2,2.4),WD);dk.position.set(10,.7,4.4);G.add(dk);for(let x=-12;x<=32;x+=2.2){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,1,.1),WD);p.position.set(x,1.3,3.3);G.add(p)}const rl=new THREE.Mesh(new THREE.BoxGeometry(46,.07,.07),WD);rl.position.set(10,1.8,3.3);G.add(rl);const st=new THREE.Mesh(new THREE.BoxGeometry(2,.2,3),WD);st.position.set(-4,.25,2);st.rotation.x=.25;G.add(st)}
 /* 바다 섬 + 뭍 소나무 */{const IS=[[60,-220,60,30],[-60,-300,80,40],[180,-260,70,34]];for(const[x,z,rr,h]of IS){const g=new THREE.SphereGeometry(1,20,12,0,6.28,0,Math.PI/2);const m=new THREE.Mesh(g,M(0x3e5a2e,{roughness:.95}));m.scale.set(rr,h,rr*.6);m.position.set(x,WY-2,z);G.add(m)}
  const N=mini?0:240;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.2,.3,1,6),M(0x5a4232),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0x3e5e30,{roughness:.95}),N);const o=new THREE.Object3D();let n=0;for(let i=0;i<4000&&n<N;i++){const top=r()<.5;const x=top?-60+r()*44:-10+r()*90,z=top?-40+r()*60:8+r()*30;if(top&&x>CF-6)continue;if(!top&&Math.hypot(x-6,z-6)<12)continue;const y=top&&x>-46?20.6:H(x,z),h=top?4+r()*3:3.2+r()*2.4,s=top?1.8+r()*1:2.8+r()*1.6;o.position.set(x,y+h/2,z);o.rotation.set((r()-.5)*.2,0,(r()-.5)*.2);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.2,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.4,top?s*.55:s*.85,s*1.3);o.updateMatrix();FO.setMatrixAt(n++,o.matrix)}TR.count=FO.count=n;G.add(TR,FO)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=11;
 window.__SJAGLOW=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;try{window.__H3.ctx().say('동굴 천장을 봐요! 바닷물 빛이 비쳐 들어와요.',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;if(!st){CAU.forEach(m=>m.material.opacity=.12);CAU.forEach((m,i)=>{m.material.map.offset.set(Math.sin(now*.3+i)*.2,now*.05)});return}st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const a=Math.min(1,st/1.5)*(st>DUR-1?Math.max(0,DUR-st):1);CAU.forEach((m,i)=>{m.material.opacity=.1+.45*a*(.8+.2*Math.sin(now*3+i));m.material.map.offset.set(Math.sin(now*.9+i)*.25,now*.18);m.material.map.repeat.set(1.5+Math.sin(now*.7)*.2,2)});
  if(st>5&&said<1){said=1;try{window.__H3.ctx().say('파도가 오랜 세월 아래를 파내 이 동굴이 생겼어요.',2.6)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('켜켜이 쌓인 돌판 한 장 한 장이 아주 오래전 호수 바닥이었대요.',5);window.__H3.ctx().done('sangjokam_glow',100,'동굴 물빛 비추기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-2,1.2,2.6,'상족암','돌판을 책처럼 쌓은 듯한 바닷가 절벽이에요.');
 sp(-9,-8,2.4,'동굴 물빛 비추기','동굴 천장에 일렁이는 물빛을 봐요.');
 sp(4,-10,2.4,'공룡 발자국','바위 바닥에 공룡이 걸어간 자국이 있어요.');
 sp(10,1,2.2,'발굴 탐지 자리','바닷가 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'물결 자국 돌',h:'옛 호숫가 물결 자국이 남은 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.08,.02,.06),M(0x6a6458)))})},
  {n:'소라 껍데기',h:'바위틈에 끼어 있던 소라 껍데기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.08,8),M(0xd8b890)))})},
  {n:'공룡 알 껍질',h:'공룡 알 껍질 조각 모양의 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.04,10,6,0,6.28,0,1),M(0xb8a888)))})},
  {n:'엽전',h:'바닷가 장터의 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})}];
 window.__SJADIG=()=>{const X=10,Z=1;window.__DETECT&&window.__DETECT({key:'sangjokam_dig',title:'바닷가 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+.5],[X-1,Z+1],[X+1,Z-.5],[X+3,Z+1],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'고성은 공룡 발자국이 아주 많이 남은 곳이에요.'})};
 const meta={quest:{t:'밥상 다리 절벽',d:'절벽, 동굴, 발자국.',steps:[['상족암','상족암'],['동굴 물빛 비추기','동굴 물빛 비추기'],['공룡 발자국','공룡 발자국']]},
  title:'고성 상족암',hint:'바위 바닥을 걸어 동굴 안까지 들어가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-8,sign:{x:16,z:6,lines:['상족암','고성']}},
  npc:[['science',[[2,6.5],[3,6.5],[3,7.5],[2,7.5]]]],bounds:[-21,26,-25,8],level:()=>'상족암',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>x<FRONT(z)+.2&&x>FRONT(z)-8.5&&CAVES.some(([c0,c1])=>z<c0&&z>c1)?-.35:H(x,z),
  mini:{S:3,ox:-2,oz:-8,draw(g,X,Z,S){g.fillStyle='#3a6a7a';g.fillRect(0,0,300,300);g.fillStyle='#5a5650';g.fillRect(X(CF),Z(-26),40*S,29*S);g.fillStyle='#7a8050';g.fillRect(X(CF),Z(3),40*S,30*S);g.fillStyle='#6a6458';g.fillRect(0,0,X(CF),300)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:6,z:6,yaw:Math.PI},size:{}},meta)}

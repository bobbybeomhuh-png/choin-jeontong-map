/* 세종 호수공원(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   세종시 한가운데 사람이 만든 큰 호수(넓이 약 32만㎡). 물 위에 하얀 조개껍데기 지붕을 얹은 수상무대섬,
   호숫가 산책길과 오리배 선착장, 건너편에 책장을 넘기는 모양의 국립세종도서관, 멀리 길게 이어진 정부세종청사.
   크기는 화면에 맞게 줄였어요(호수 약 300×200m).
   놀이(새 방식): 오리배 타기 — 오리배 페달을 밟아 수상무대섬을 한 바퀴 돌아와요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildSjlake(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2012);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const LC=new THREE.Vector2(0,-120),LA=150,LB=100;/* 호수 타원 */
 const ld=(x,z)=>Math.hypot((x-LC.x)/LA,(z-LC.y)/LB);/* 1=물가 */
 const WY=-.8;
 const H=(x,z)=>{const d=ld(x,z);if(d<1)return WY-.6-Math.min(2,(1-d)*12);if(d<1.04)return WY-.6+(d-1)/.04*.8;return 0};
 {const g=new THREE.PlaneGeometry(700,600,240,200);g.rotateX(-Math.PI/2);g.translate(0,0,-120);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const d=ld(x,z);const path=d>1.05&&d<1.12;c.set(d<1.04?'#7a7a6a':(path?'#c8b89a':(r()<.5?'#6a8e44':'#78984c'))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(1,96),M(0x4a7a8a,{roughness:.06,metalness:.3}));w.rotation.x=-Math.PI/2;w.scale.set(LA*1.02,LB*1.02,1);w.position.set(LC.x,WY,LC.y);G.add(w)}
 /* 수상무대섬: 둥근 섬 + 하얀 조개 지붕 */const STG=new THREE.Vector3(-10,0,-125);{const is=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1.4,48),M(0x9a9488));is.scale.set(26,1,17);is.position.set(STG.x,WY+.3,STG.z);G.add(is);const dk=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.3,48),M(0x8a6a4a));dk.scale.set(14,1,9);dk.position.set(STG.x,WY+1.1,STG.z+2);G.add(dk);
  const sh=new THREE.Mesh(new THREE.LatheGeometry(Array.from({length:21},(_,i)=>new THREE.Vector2(Math.max(.001,Math.cos(i/20*Math.PI/2)),Math.sin(i/20*Math.PI/2))),40,Math.PI*.5,Math.PI),M(0xf4f4f0,{side:THREE.DoubleSide,roughness:.5,emissive:0x6a6a66}));sh.scale.set(16,9,11);sh.position.set(STG.x,WY+1.2,STG.z-1);G.add(sh);
  
  const gr=new THREE.Mesh(new THREE.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),M(0x4a7a34,{roughness:1}));gr.scale.set(10,2,5);gr.position.set(STG.x+14,WY+1,STG.z-6);G.add(gr)}
 /* 다른 섬 둘(풀·나무) */for(const[x,z,a,b]of[[80,-150,24,16],[-90,-90,20,14]]){const is=new THREE.Mesh(new THREE.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2),M(0x5a8a3a,{roughness:1}));is.scale.set(a,2.4,b);is.position.set(x,WY-.4,z);G.add(is)}
 /* 국립세종도서관: 책장 넘기는 듯 비스듬한 흰 지붕(Extrude) */{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(46,0);s.lineTo(46,8);s.quadraticCurveTo(26,10,0,22);s.lineTo(0,0);const g=new THREE.ExtrudeGeometry(s,{depth:30,bevelEnabled:false});const m=new THREE.Mesh(g,M(0xe8e6e0,{roughness:.5}));m.position.set(125,0,-235);m.rotation.y=-.5;G.add(m);const gl=new THREE.Mesh(new THREE.ExtrudeGeometry((()=>{const q=new THREE.Shape();q.moveTo(.5,.3);q.lineTo(45.5,.3);q.lineTo(45.5,6);q.lineTo(.5,6);q.lineTo(.5,.3);return q})(),{depth:30.4,bevelEnabled:false}),M(0x3a4a5a,{roughness:.15,metalness:.5}));gl.position.set(125,0,-235.2);gl.rotation.y=-.5;G.add(gl)}
 /* 정부세종청사: 멀리 길게 굽이치는 낮은 건물, 지붕은 초록 정원 */{const pts=[];for(let i=0;i<=8;i++)pts.push([-260+i*55,-330-Math.sin(i*.9)*30]);for(let i=0;i<8;i++){const[a,b]=[pts[i],pts[i+1]];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(L,0);s.lineTo(L,16);s.lineTo(0,16);s.lineTo(0,0);const g=new THREE.ExtrudeGeometry(s,{depth:20,bevelEnabled:false});const m=new THREE.Mesh(g,M(0x8a9aa8,{roughness:.3,metalness:.3}));m.position.set(a[0],0,a[1]);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);G.add(m);const rf=new THREE.Mesh(new THREE.ExtrudeGeometry((()=>{const q=new THREE.Shape();q.moveTo(0,0);q.lineTo(L,0);q.lineTo(L,1);q.lineTo(0,1);q.lineTo(0,0);return q})(),{depth:20,bevelEnabled:false}),M(0x4a7a34,{roughness:1}));rf.position.set(a[0],16,a[1]);rf.rotation.y=m.rotation.y;G.add(rf)}}
 /* 멀리 아파트 */{const N=mini?0:90;const B=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(0xd8d4cc,{roughness:.6}),N);const o=new THREE.Object3D();for(let i=0;i<N;i++){const a=-.3+r()*3.7,R=330+r()*60;const x=Math.cos(a)*R*1.1,z=-120-Math.sin(a)*R;const h=40+r()*50;o.position.set(x,h/2,z);o.scale.set(14,h,10);o.rotation.y=r()*3;o.updateMatrix();B.setMatrixAt(i,o.matrix)}G.add(B)}
 /* 나무(둥근 갓) */{const N=mini?0:900;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.15,.22,1,6),M(0x5a4636),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<N;i++){const x=-320+r()*640,z=-400+r()*360;const d=ld(x,z);if(d<1.14)continue;if(Math.hypot(x,z-14)<30)continue;if(z<-300)continue;if(Math.hypot(x-110,z+225)<40)continue;const h=3+r()*2,s=2+r()*1.4;o.position.set(x,h/2,z);o.scale.set(1,h,1);o.rotation.set(0,0,0);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,h+s*.6,z);o.scale.set(s,s*1.1,s);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x3a6a2c,0x4a7a34,0x5a8a3a][Math.floor(r()*3)]);FO.setColorAt(n++,c)}TR.count=FO.count=n;G.add(TR,FO)}
 /* 선착장(호숫가 남쪽 z≈-20) */const DK=new THREE.Vector3(0,0,-22);{const dk=new THREE.Mesh(new THREE.BoxGeometry(12,.4,6),M(0x8a6a4a));dk.position.set(DK.x,WY+.5,DK.z);G.add(dk)}
 const mkBoat=(col)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(1,16,10,0,Math.PI*2,0,Math.PI/2),M(col,{roughness:.4}));b.rotation.x=Math.PI;b.scale.set(1.1,.7,1.6);b.position.y=.5;g.add(b);const tp=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.3,16),M(col,{roughness:.4}));tp.scale.set(1.1,1,1.6);tp.position.y=.6;g.add(tp);const nk=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0,.6,1.2),new THREE.Vector3(0,1.6,1.5),new THREE.Vector3(0,2.3,1.2),new THREE.Vector3(0,2.3,1.6)]),20,.18,8),M(col,{roughness:.4}));g.add(nk);const bk=new THREE.Mesh(new THREE.ConeGeometry(.12,.4,8),M(0xf0a020));bk.rotation.x=Math.PI/2;bk.position.set(0,2.3,1.85);g.add(bk);const rf=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.08,16),M(0x2a8ad8));rf.position.set(0,1.9,-.3);g.add(rf);for(const sx of[-.7,.7]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.3,6),M(0xdddddd));p.position.set(sx,1.25,-.3);g.add(p)}g.scale.setScalar(1.2);return g};
 const DOCKED=[];for(let i=0;i<4;i++){const b=mkBoat(i%2?0xf4f4f0:0xf0e04a);b.position.set(DK.x-4.5+i*3,WY,DK.z-4.6);G.add(b);DOCKED.push(b)}
 const OTH=[mkBoat(0xf4f4f0),mkBoat(0xf0e04a)];OTH.forEach(b=>G.add(b));
 const ME=mkBoat(0xe04a6a);ME.visible=false;G.add(ME);
 /* 오리배 길: 선착장 → 무대섬 한 바퀴 → 선착장 */const LOOP=t=>{const a=Math.PI/2-t*Math.PI*2;return new THREE.Vector3(STG.x+Math.cos(a)*40,WY,STG.z+Math.sin(a)*30)};
 const path=u=>{if(u<.12){const s=u/.12;return new THREE.Vector3(DK.x,WY,DK.z-6).lerp(LOOP(0),s)}if(u>.88){const s=(u-.88)/.12;return LOOP(1).lerp(new THREE.Vector3(DK.x+1.5,WY,DK.z-6),s)}return LOOP((u-.12)/.76)};
 let st=0,T0=0,HOLD=0,said=0;const DUR=20;
 window.__SJLBOAT=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;ME.visible=true;try{window.__H3.ctx().say('오리배에 올라 페달을 밟아요. 무대섬까지 출발!',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;OTH.forEach((b,i)=>{const t=(now*.012+i*.45)%1;const p=new THREE.Vector3(LC.x+Math.cos(t*6.283)*(95-i*20),WY,LC.y-20+Math.sin(t*6.283)*(70-i*12));b.position.copy(p);b.position.y=WY+Math.sin(now*2+i)*.05;b.rotation.y=-t*6.283});DOCKED.forEach((b,i)=>{b.position.y=WY+Math.sin(now*1.4+i)*.05});
  if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,st/18);const p=path(u),q=path(Math.min(1,u+.004));ME.position.copy(p);ME.position.y=WY+Math.sin(now*2)*.06;const d=q.sub(p);if(d.lengthSq()>1e-6)ME.rotation.y=Math.atan2(d.x,d.z);
  if(st>4&&said<1){said=1;try{window.__H3.ctx().say('하얀 조개 지붕이 수상무대섬이에요. 여름엔 저기서 공연이 열려요.',2.6)}catch(e){}}
  if(st>11&&said<2){said=2;try{window.__H3.ctx().say('저 건너 비스듬한 하얀 건물이 국립세종도서관이에요.',2.6)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;ME.visible=false;try{window.__H3.ctx().say('한 바퀴 다 돌았어요! 세종 호수공원은 우리나라에서 가장 큰 인공 호수 공원 가운데 하나예요.',5);window.__H3.ctx().done('sjlake_boat',100,'오리배 타기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-8,-10,2.6,'수상무대섬','물 위에 뜬 하얀 조개 지붕 무대예요.');
 sp(8,-12,2.6,'오리배 타기','오리배 타고 무대섬을 한 바퀴 돌아요.');
 sp(20,-4,2.4,'국립세종도서관','책장을 넘기는 모양으로 지은 도서관이에요.');
 sp(-20,-2,2.2,'발굴 탐지 자리','호숫가 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'백제 토기 조각',h:'금강가 백제 마을의 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a5a4a,{side:THREE.DoubleSide})))})},
  {n:'돌화살촉',h:'금강가 옛 사람이 쓰던 돌화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.025,.09,3),M(0x7a7a72)))})},
  {n:'활자 조각',h:'세종대왕 때 책을 찍던 금속활자예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.04,.04,.06),M(0x6a5a3a,{metalness:.6})))})},
  {n:'기와 조각',h:'옛 마을 집 지붕에 얹던 기와예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,12,1,true,0,1.6),M(0x4a4a4a,{side:THREE.DoubleSide})))})}];
 window.__SJLDIG=()=>{const X=-20,Z=-2;window.__DETECT&&window.__DETECT({key:'sjlake_dig',title:'호숫가 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'세종시 자리에서는 백제 때 마을과 무덤 터가 많이 나왔어요.'})};
 const meta={quest:{t:'호수 한 바퀴',d:'무대섬, 도서관, 오리배.',steps:[['수상무대섬','수상무대섬'],['국립세종도서관','국립세종도서관'],['오리배 타기','오리배 타기']]},
  title:'세종 호수공원',hint:'선착장에서 오리배를 타 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-6,sign:{x:-28,z:6,lines:['세종 호수공원','세종']}},
  npc:[['science',[[4,6],[5,6],[5,7],[4,7]]]],bounds:[-30,30,-14,16],level:()=>'호수공원',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:.35,ox:0,oz:-120,draw(g,X,Z,S){g.fillStyle='#6a8e44';g.fillRect(0,0,300,300);g.fillStyle='#4a7a8a';g.beginPath();g.ellipse(X(LC.x),Z(LC.y),LA*S,LB*S,0,0,7);g.fill();g.fillStyle='#f4f4f0';g.beginPath();g.arc(X(STG.x),Z(STG.z),5,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:10,yaw:Math.PI},size:{}},meta)}

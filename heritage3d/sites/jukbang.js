/* 사천 실안 죽방렴과 삼천포대교(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   죽방렴은 물살 센 바다에 참나무 말목을 V자로 박고 대나무 발을 엮어, 끝의 둥근 발통에 멸치가 들게 하는 옛 고기잡이(국가중요어업유산).
   바닷가 산책 데크, 바다 위 V자 죽방렴 두 틀, 멀리 삼천포대교(사장교, 길이 436m).
   놀이(새 방식): 멸치 건지기 — 발통 안 멸치를 뜰채로 건짐. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
export function buildJukbang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1469);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 땅: 북쪽(+z) 바닷가 언덕, 남쪽은 바다(바닥 -5) */const H=(x,z)=>{const sh=18+3*Math.sin(x*.03);if(z>sh)return Math.min(2.2+(z-sh)*.25,20)+2*Math.sin(x*.05)*Math.min(1,(z-sh)/20);return Math.max(-6,2.2-(sh-z)*.4)};
 {const g=new THREE.PlaneGeometry(400,260,200,130);g.rotateX(-Math.PI/2);g.translate(0,0,-40);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);c.set(y<-.3?'#5a6a5a':y<2.4?'#a89a78':(r()<.5?'#5e7a34':'#6a843a')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),new THREE.MeshStandardMaterial({color:0x3a6a80,roughness:.05,metalness:.35,transparent:true,opacity:.92}));w.rotation.x=-Math.PI/2;w.position.y=0;G.add(w)}
 /* 산책 데크(물가) */const DZ=16;{const DM=M(0x8a6a4a,{roughness:.85}),RM=M(0x5a4a3a);const dk=new THREE.Mesh(new THREE.BoxGeometry(70,.3,4),DM);dk.position.set(0,2.3,DZ);dk.receiveShadow=true;G.add(dk);for(let x=-34;x<=34;x+=2){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,1.1,.1),RM);p.position.set(x,3,DZ-1.9);G.add(p);const pi=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,6,8),RM);pi.position.set(x,-.7,DZ-1.6);G.add(pi)}const rl=new THREE.Mesh(new THREE.BoxGeometry(70,.08,.08),RM);rl.position.set(0,3.55,DZ-1.9);G.add(rl);solids.push({x0:-35,x1:35,z0:DZ-2.1,z1:DZ-1.7,y0:-9,y1:5})}
 /* 죽방렴: V자 말목 날개 + 둥근 발통 */const TRAPS=[];const weir=(ax,az,s,ry)=>{const g=new THREE.Group();g.position.set(ax,0,az);g.rotation.y=ry;g.scale.setScalar(s);G.add(g);const SM=M(0x5a4634,{roughness:.9}),BM=M(0x9a8a5a,{roughness:.9,transparent:true,opacity:.85,side:THREE.DoubleSide});  const stakes=[];for(const sx of[-1,1])for(let i=0;i<=70;i++){const t=i/70;stakes.push([sx*(4.2+t*48),4+t*62])}for(let i=0;i<28;i++){const a=i/28*Math.PI*2;if(Math.abs(Math.sin(a)-1)<.15&&Math.cos(a)<.5&&Math.cos(a)>-.5)continue;stakes.push([Math.cos(a)*4.2,Math.sin(a)*4.2])}
  const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.11,.14,1,6),SM,stakes.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion();stakes.forEach(([x,z],i)=>{m4.compose(new THREE.Vector3(x,-1.5+2.2,z),q.setFromEuler(new THREE.Euler((Math.random()-.5)*.05,0,(Math.random()-.5)*.05)),new THREE.Vector3(1,4.4,1));im.setMatrixAt(i,m4)});g.add(im);
  for(const sx of[-1,1]){const L=Math.hypot(48,62),ang=Math.atan2(sx*48,62);for(const hy of[1.2,.4]){const fe=new THREE.Mesh(new THREE.PlaneGeometry(L,1.0),BM);fe.position.set(sx*(4.2+24),hy-.2,4+31);fe.rotation.y=-Math.atan2(62,sx*48);g.add(fe)}}
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.2,2.2,28,1,true),BM);ring.position.y=.6;g.add(ring);const pl=new THREE.Mesh(new THREE.BoxGeometry(3,.15,1.2),M(0x8a6a4a));pl.position.set(0,1.9,-4.6);g.add(pl);
  const fishN=80;const fg=new THREE.BufferGeometry();const fa=new Float32Array(fishN*3);fg.setAttribute('position',new THREE.BufferAttribute(fa,3));const FP=new THREE.Points(fg,new THREE.PointsMaterial({color:0xdfe8f0,size:.14}));g.add(FP);TRAPS.push({g,FP,fa,fishN});return g};
 weir(-10,-70,1,Math.PI);weir(80,-150,.8,Math.PI+.2);
 /* 삼천포대교(사장교): 멀리 남쪽, 두 주탑 */{const BX=0,BZ=-420,DY=30;const CM=M(0xe8e8ec,{roughness:.5}),KM=M(0xd8dce0,{roughness:.6}),WM=M(0xf0f0f0,{metalness:.4,roughness:.4});const dk=new THREE.Mesh(new THREE.BoxGeometry(700,2.2,18),KM);dk.position.set(BX,DY,BZ);G.add(dk);
  for(const px of[-130,130]){for(const sz of[-1,1]){const leg=new THREE.Mesh(new THREE.BoxGeometry(4,92,4),CM);leg.position.set(px,46+DY*0,BZ+sz*7);leg.rotation.x=sz*.05;G.add(leg)}const top=new THREE.Mesh(new THREE.BoxGeometry(5,24,5),CM);top.position.set(px,100,BZ);G.add(top);const bm=new THREE.Mesh(new THREE.BoxGeometry(4,3,18),CM);bm.position.set(px,DY-3,BZ);G.add(bm);
   for(let i=1;i<=11;i++)for(const sd of[-1,1]){const ax=px+sd*i*10.5,a=new THREE.Vector3(px,108-i*1.6,BZ),b=new THREE.Vector3(ax,DY+1,BZ);const L=a.distanceTo(b);const c=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,L,4),WM);c.position.copy(a).add(b).multiplyScalar(.5);c.lookAt(b);c.rotateX(Math.PI/2);G.add(c)}}
  for(let x=-300;x<=300;x+=60){if(Math.abs(Math.abs(x)-130)<20)continue;const pr=new THREE.Mesh(new THREE.BoxGeometry(4,DY,6),CM);pr.position.set(x,DY/2-2,BZ);G.add(pr)}
  for(const[x,s]of[[-390,1],[390,1.05]]){const hl=new THREE.Mesh(new THREE.SphereGeometry(80,24,16),M(0x4a6a34));hl.scale.set(1.4*s,.6*s,1);hl.position.set(x,-8,BZ);G.add(hl)}}
 /* 바닷가 나무 */if(!mini){try{const T=[];for(let i=0;i<50;i++){const x=-120+r()*240,z=26+r()*40;if(Math.abs(x)<12&&z<40)continue;T.push([x,H(x,z),z,.6+r()*.3,3.4+r()*1.2,r()<.5?0x4e6e30:0x5a7a34])}plantBroad(G,T,{solids})}catch(e){}}
 /* 멸치 떼 + 건지기 */let lift=0;const NET=new THREE.Group();{const nm=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),M(0x3a5a3a,{transparent:true,opacity:.7,side:THREE.DoubleSide,wireframe:true}));NET.add(nm);const h=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,6,6),M(0x8a6a4a));h.position.y=3;NET.add(h);NET.visible=false;TRAPS[0].g.add(NET)}
 window.__JBRSCOOP=()=>{try{window.__H3.ctx().say('발통에 멸치가 들었어요. 뜰채로 건져요!',3)}catch(e){}lift=.001;NET.visible=true};
 let tt=0;const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);tt+=dt;for(const T of TRAPS){for(let i=0;i<T.fishN;i++){const a=tt*(1.2+(i%7)*.1)+i*.7,rr=1+((i*37)%30)/10;T.fa[i*3]=Math.cos(a)*rr;T.fa[i*3+1]=-.3-((i*13)%10)/10*.6+(T===TRAPS[0]&&lift?Math.min(2.6,Math.max(0,lift-1.2)*1.3):0)*(i<50?1:0);T.fa[i*3+2]=Math.sin(a)*rr}T.FP.geometry.attributes.position.needsUpdate=true}
  if(!lift)return;lift+=dt;const u=Math.min(1,lift/1.2),v=Math.max(0,Math.min(1,(lift-1.2)/2));NET.position.set(0,-2+u*1.2+v*3,0);if(lift>6){lift=0;NET.visible=false;try{window.__H3.ctx().say('은빛 멸치를 한가득 건졌어요! 죽방렴 멸치는 비늘이 덜 벗겨져 귀하대요.',4);window.__H3.ctx().done('jukbang_scoop',100,'멸치 건지기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:2.45,z,r:rr,t,h});
 sp(-8,DZ+.4,2.2,'죽방렴','물살 따라 들어온 멸치를 V자 발로 모아 잡아요.');
 sp(6,DZ+.4,2.2,'멸치 건지기','발통 안 멸치를 뜰채로 건져 봐요.');
 sp(22,DZ+.4,2.2,'삼천포대교','멀리 바다를 건너는 다리가 보여요.');
 spots.push({x:-30,y:H(-30,34),z:34,r:2.4,t:'발굴 탐지 자리',h:'흙 속 옛 물건을 찾아 봐요.'});
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'그물추',h:'옛 고기잡이 그물에 달던 돌 추예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x6a6a6a));s.scale.set(1.4,.7,1);g.add(s)})},
  {n:'조개껍데기',h:'옛사람이 먹고 버린 조개껍데기예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.06,10,6),M(0xd8ccb8));s.scale.set(1.2,.35,1);g.add(s)})},
  {n:'말목 조각',h:'죽방렴에 박던 참나무 말목이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.14,6),M(0x5a4634)))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__JBRDIG=()=>{window.__DETECT&&window.__DETECT({key:'jukbang_dig',title:'실안 발굴 탐지',emoji:'⛏️',bg:'#1e262e',count:4,TL:150,cand:[[-30,34],[-34,36],[-26,36],[-32,30],[-28,38],[-36,32]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'죽방렴은 500년 넘게 이어 온 고기잡이예요.'})};
 const meta={quest:{t:'바다 고기잡이 구경',d:'죽방렴, 멸치, 다리.',steps:[['죽방렴','죽방렴'],['멸치 건지기','멸치 건지기'],['삼천포대교','삼천포대교']]},
  title:'사천 실안 죽방렴',hint:'물가 데크에서 죽방렴과 삼천포대교를 바라봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,noRidge:true,groundY:-30,sign:{x:4,z:30,lines:['사천 실안 죽방렴','옛 멸치잡이']}},
  npc:[['science',[[-3,28],[-1,28],[-1,31],[-3,31]]]],bounds:[-40,40,DZ-1.8,60],level:()=>'죽방렴',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.abs(x)<35&&Math.abs(z-DZ)<2?2.45:Math.max(H(x,z),-1),
  mini:{S:1,ox:0,oz:-50,draw(g,X,Z,S){g.fillStyle='#3a6a80';g.fillRect(0,0,300,300);g.fillStyle='#6a843a';g.fillRect(0,0,300,Z(18));g.strokeStyle='#5a4634';g.lineWidth=2;g.beginPath();g.moveTo(X(-58),Z(-136));g.lineTo(X(-10),Z(-74));g.lineTo(X(38),Z(-136));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:36,yaw:Math.PI},size:{}},meta)}

/* 신안 퍼플섬 퍼플교(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   안좌도·반월도·박지도를 잇는 보라색 나무 다리(퍼플교, 약 1.5km). 갯벌 위에 기둥을 박아 세운 데크 길,
   보라색 지붕 마을, 물 빠진 갯벌과 물골, 건너편 박지도 언덕.
   놀이(새 방식): 보라로 칠하기 — 마을 지붕을 하나씩 보라색으로 칠함. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
export function buildPurple(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2021);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));const PUR=0x8a58b8;
 /* 땅: 안좌도(북, z>36) 낮은 언덕, 박지도(남, z≈-300) 둥근 섬, 사이는 갯벌 */const B0=36,B1=-250;
 const hill=(x,z,cx,cz,R,h)=>{const d=Math.hypot(x-cx,(z-cz)*1.1)/R;return d<1?h*(1-d*d)**1.2:-99};
 const CH=(x,z)=>1.1*Math.exp(-(((x-30-40*Math.sin(z*.012))/11)**2))+.8*Math.exp(-(((x+60+25*Math.sin(z*.02+1))/5)**2))+.6*Math.exp(-(((z+150+20*Math.sin(x*.03))/5)**2));const H=(x,z)=>{let y=-.25+.18*Math.sin(x*.07+z*.05)*Math.cos(z*.09)+.08*Math.sin(x*.4)*Math.sin(z*.37)-CH(x,z);if(z>B0-8)y=Math.max(y,Math.min(3.15,(z-B0+8)*.5)+Math.max(0,hill(x,z,-10,120,70,16)));y=Math.max(y,hill(x,z,0,-310,85,34)+(z<B1+30?Math.max(0,(B1+20-z)*.05):0),z<B1+20?(B1+20-z)*.05:-99);y=Math.max(y,hill(x,z,-160,-120,50,18),hill(x,z,170,-60,45,14));return y};
 {const g=new THREE.PlaneGeometry(600,620,220,220);g.rotateX(-Math.PI/2);g.translate(0,0,-110);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);c.set(y<-.45?'#3e3a36':y<.9?(r()<.5?'#5a5048':'#544a42'):y<2.2?'#8a8a5a':(r()<.5?'#4e6a2e':'#5a7634')).offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.12}));m.receiveShadow=true;G.add(m)}
 /* 물골(얕은 물, 갯벌 위 반짝임) */{const w=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),new THREE.MeshStandardMaterial({color:0x5a8ab0,roughness:.03,metalness:.15,transparent:true,opacity:.92}));w.rotation.x=-Math.PI/2;w.position.y=-.5;G.add(w)}
 /* 퍼플교: 기둥 위 보라 데크 길 */const DY=3.2;const BX=z=>6*Math.sin((z-B0)*.012);{const PM=M(PUR,{roughness:.6}),PL=M(0x9a68c8,{roughness:.55}),PO=M(0x6a4a8a,{roughness:.7});const n=Math.ceil((B0-B1)/.5);for(let i=0;i<n;i++){const z=B0-(i+.5)*(B0-B1)/n,x=BX(z);const pl=new THREE.Mesh(new THREE.BoxGeometry(2.4,.1,.46),i%2?PM:PL);pl.position.set(x,DY,z);pl.rotation.y=Math.atan(6*.012*Math.cos((z-B0)*.012));pl.receiveShadow=true;G.add(pl)}
  for(let z=B0;z>=B1;z-=4){const x=BX(z);for(const sx of[-1,1]){const pi=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,DY+1.2,8),PO);pi.position.set(x+sx*1.1,(DY-1.2)/2,z);G.add(pi)}const be=new THREE.Mesh(new THREE.BoxGeometry(2.6,.2,.2),PO);be.position.set(x,DY-.15,z);G.add(be)}
  for(const sx of[-1,1]){const pts=[],pts2=[];for(let z=B0;z>=B1;z-=2){pts.push(new THREE.Vector3(BX(z)+sx*1.15,DY+1.05,z));pts2.push(new THREE.Vector3(BX(z)+sx*1.15,DY+.55,z))}for(const P of[pts,pts2])G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),300,.05,5,false),PM));for(let z=B0;z>=B1;z-=2){const p=new THREE.Mesh(new THREE.BoxGeometry(.08,1.05,.08),PM);p.position.set(BX(z)+sx*1.15,DY+.52,z);G.add(p)}
   for(let z=B0;z>B1;z-=20)solids.push({x0:Math.min(BX(z),BX(z-20))+sx*1.2-.12,x1:Math.max(BX(z),BX(z-20))+sx*1.2+.12,z0:z-20,z1:z,y0:-50,y1:20})}}
 
 /* 보라 지붕 마을(안좌도) */const ROOFS=[];{const WM=M(0xf0ece4,{roughness:.8});for(const[x,z,ry]of[[-16,52,.1],[-26,48,-.05],[14,54,0],[24,50,.15],[-8,66,0],[8,68,-.1],[-22,70,.05],[22,72,0]]){const y=H(x,z);const g=new THREE.Group();g.position.set(x,y-.3,z);g.rotation.y=ry;G.add(g);const w=new THREE.Mesh(new THREE.BoxGeometry(8,3.4,5),WM);w.position.y=1.7;w.userData.facaded=1;w.castShadow=true;g.add(w);const dr=new THREE.Mesh(new THREE.BoxGeometry(1.2,2,.1),M(PUR));dr.position.set(-1.6,1,-2.52);g.add(dr);for(const sx of[-1,1]){const rf=new THREE.Mesh(new THREE.BoxGeometry(8.6,.18,3.2),M(0x8a8a8e,{roughness:.6}));rf.position.set(0,3.95,sx*1.35);rf.rotation.x=sx*.5;rf.userData.facaded=1;rf.castShadow=true;g.add(rf);ROOFS.push(rf)}solids.push({cx:x,cz:z,r:4,y0:y-1,y1:y+4})}
  ROOFS.forEach((rf,i)=>{if(i<4)rf.material.color.set(PUR)})}
 /* 언덕 나무 */if(!mini){try{const T=[];for(let i=0;i<420;i++){const a=r()*7,d=Math.sqrt(r());const x=Math.cos(a)*75*d,z=-310+Math.sin(a)*70*d;if(H(x,z)<1.2)continue;T.push([x,H(x,z),z,.45+r()*.3,2.4+r()*1.2,r()<.5?0x3e5e2a:0x4a6a30])}for(let i=0;i<60;i++){const x=-80+r()*160,z=60+r()*70;if(Math.abs(x)<30&&z<80)continue;T.push([x,H(x,z),z,.6+r()*.3,3+r()*1.2,0x4a6a30])}plantBroad(G,T,{solids})}catch(e){}}
 /* 보라 칠하기 */let paint=0;window.__PPLPAINT=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;if(P.z<B0-4){try{window.__H3.tp(0,46,Math.PI);window.__H3.ctx().say('마을로 데려왔어요. 지붕을 보라로 칠해요!',3)}catch(e){}}else{try{window.__H3.ctx().say('쓱싹쓱싹, 지붕을 보라로 칠해요!',3)}catch(e){}}paint=.001};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!paint)return;paint+=dt;const k=Math.min(ROOFS.length,Math.floor(paint*2.5));const c=new THREE.Color(PUR);for(let i=0;i<k;i++)ROOFS[i].material.color.lerp(c,.2);if(paint>6){paint=0;ROOFS.forEach(rf=>rf.material.color.set(PUR));try{window.__H3.ctx().say('마을이 온통 보라색이 됐어요!',4);window.__H3.ctx().done('purple_paint',100,'보라 칠하기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h,y)=>spots.push({x,y:y??H(x,z),z,r:rr,t,h});
 sp(BX(B0-30),B0-30,2.2,'퍼플교','갯벌 위를 건너는 보라색 나무 다리예요.',DY);
 sp(0,46,2.4,'보라 지붕','섬 마을 지붕과 길이 모두 보라색이에요.');
 sp(BX(-120),-120,2.2,'갯벌','물이 빠지면 짱뚱어와 게가 사는 갯벌이 드러나요.',DY);
 sp(-34,58,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'청자 조각',h:'신안 바다에서 건진 배에 실렸던 청자예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.08,.04,12,1,true,0,2),M(0x8ab0a0,{side:THREE.DoubleSide,roughness:.3})))})},
  {n:'동전',h:'옛 무역선에 실렸던 중국 동전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x5a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'소금 항아리 조각',h:'천일염을 담던 항아리예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'굴 껍데기',h:'갯벌에서 따던 굴 껍데기예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.06,10,6),M(0xb0a898));s.scale.set(1.3,.35,1);g.add(s)})}];
 window.__PPLDIG=()=>{window.__DETECT&&window.__DETECT({key:'purple_dig',title:'퍼플섬 발굴 탐지',emoji:'⛏️',bg:'#2a1e34',count:4,TL:150,cand:[[-34,58],[-38,62],[-30,62],[-40,56],[-36,66],[-32,54]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'퍼플섬은 2021년 유엔 최우수 관광 마을로 뽑혔어요.'})};
 const meta={quest:{t:'보라 섬 나들이',d:'보라 지붕, 퍼플교, 갯벌.',steps:[['보라 지붕','보라 지붕'],['퍼플교','퍼플교'],['갯벌','갯벌']]},
  title:'신안 퍼플섬',hint:'보라색 다리를 건너 갯벌을 구경해요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:5,z:44,lines:['신안 퍼플섬','보라색 섬 마을']}},
  npc:[['science',[[4,40],[6,40],[6,43],[4,43]]]],bounds:[-60,60,B1+10,110],level:()=>'퍼플섬',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(z<B0+.5&&z>B1&&Math.abs(x-BX(z))<1.2)return DY+.05;return Math.max(H(x,z),-.3)},
  mini:{S:.8,ox:0,oz:-100,draw(g,X,Z,S){g.fillStyle='#6a5e50';g.fillRect(0,0,300,300);g.fillStyle='#5a7634';g.fillRect(0,0,300,Z(B0));g.beginPath();g.arc(X(0),Z(-310),80*S,0,7);g.fill();g.strokeStyle='#8a58b8';g.lineWidth=3;g.beginPath();g.moveTo(X(BX(B0)),Z(B0));for(let z=B0;z>=B1;z-=10)g.lineTo(X(BX(z)),Z(z));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:50,yaw:Math.PI},size:{}},meta)}

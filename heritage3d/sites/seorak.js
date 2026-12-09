/* 속초 설악산 흔들바위·울산바위(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   계조암 앞 너럭바위 위에 얹힌 높이 약 4.5m 흔들바위(한 사람이 밀어도 흔들린다는 바위), 바위굴 암자 계조암,
   건너편에 우뚝 솟은 화강암 봉우리 울산바위(해발 873m, 둘레 4km, 여섯 봉우리), 소나무 숲.
   놀이(새 방식): 흔들바위 밀기. 발굴 탐지. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
const TOUCH=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
export function buildSeorak(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(873);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 화강암 결 그림 */const gran=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#b8b4aa';q.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=130+r()*90|0;q.fillStyle=`rgba(${v},${v-4},${v-12},.55)`;q.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}for(let i=0;i<900;i++){q.fillStyle='rgba(40,38,36,.35)';q.fillRect(r()*256,r()*256,1,1)}for(let i=0;i<14;i++){q.strokeStyle='rgba(70,66,60,.25)';q.lineWidth=1+r()*2;q.beginPath();let x=r()*256,y=0;q.moveTo(x,y);while(y<256){x+=(r()-.5)*10;y+=8;q.lineTo(x,y)}q.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 /* 앞쪽 땅: 너럭바위(가운데) + 숲 비탈, 남쪽(-z)은 골짜기로 뚝 떨어짐 */const SLAB=(x,z)=>Math.hypot(x/16,(z+2)/12)<1;
 const H=(x,z)=>{let y=.15*Math.sin(x*.3)*Math.cos(z*.25);if(!SLAB(x,z))y+=.6+.4*Math.sin(x*.11+z*.07);y+=Math.max(0,z-14)*.12+Math.max(0,Math.abs(x)-22)*.25;if(z<-16)y-=(z+16)**2*.08;return Math.max(y,-90)};
 {const g=new THREE.PlaneGeometry(220,200,170,160);g.rotateX(-Math.PI/2);g.translate(0,0,-20);const p=g.attributes.position,col=[],c=new THREE.Color();const uv=g.attributes.uv;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);uv.setXY(k,x/6,z/6);const rock=SLAB(x,z)||z<-16;c.set(rock?'#d8d4cc':(r()<.5?'#6a6a44':'#5e6a3c')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:gran,roughness:.9}));m.receiveShadow=true;G.add(m)}
 /* 흔들바위: 둥근 화강암 덩이(높이 약 4.5m) */const RX=0,RZ=-6;const ROCK=new THREE.Group();ROCK.position.set(RX,H(RX,RZ),RZ);G.add(ROCK);{const g=new THREE.IcosahedronGeometry(1,5);const p=g.attributes.position;for(let k=0;k<p.count;k++){const v=new THREE.Vector3().fromBufferAttribute(p,k);const n=1+.06*Math.sin(v.x*5+v.y*3)+.04*Math.cos(v.z*7);v.multiplyScalar(n);v.y=v.y<-.6?-.6-(v.y+.6)*.15:v.y;p.setXYZ(k,v.x*2.5,v.y*2.4+1.45,v.z*2.2)}g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xcfc8bc,map:gran,roughness:.85}));m.castShadow=true;m.receiveShadow=true;ROCK.add(m)}
 solids.push({cx:RX,cz:RZ,r:2.4,y0:-5,y1:6});
 /* 계조암: 바위굴 앞 작은 암자 */const KX=-16,KZ=-1;{const rk=new THREE.Mesh((()=>{const g=new THREE.IcosahedronGeometry(1,4);const p=g.attributes.position;for(let k=0;k<p.count;k++){const v=new THREE.Vector3().fromBufferAttribute(p,k);v.multiplyScalar(1+.08*Math.sin(v.x*6)*Math.cos(v.y*5));p.setXYZ(k,v.x*9,v.y*6+3,v.z*6)}g.computeVertexNormals();return g})(),new THREE.MeshStandardMaterial({color:0xc4beb2,map:gran,roughness:.9}));rk.position.set(KX-4,H(KX,KZ),KZ-3);rk.castShadow=true;G.add(rk);solids.push({cx:KX-4,cz:KZ-3,r:7,y0:-5,y1:9});
  const y=H(KX,KZ);const W=M(0xe8e0cc),WD=M(0x8a3a28),RF=M(0x4a4a50,{roughness:.7});const body=new THREE.Mesh(new THREE.BoxGeometry(5,2.6,3),W);body.position.set(KX+1,y+1.3,KZ+2);body.userData.facaded=1;G.add(body);for(const dx of[-2.4,-.8,.8,2.4]){const c=new THREE.Mesh(new THREE.BoxGeometry(.22,2.6,.22),WD);c.position.set(KX+1+dx,y+1.3,KZ+3.55);G.add(c)}const roof=new THREE.Mesh(new THREE.BoxGeometry(6.4,.3,4.6),RF);roof.position.set(KX+1,y+2.9,KZ+2.2);roof.rotation.x=.12;roof.userData.facaded=1;G.add(roof);solids.push({x0:KX-1.6,x1:KX+3.6,z0:KZ+.4,z1:KZ+3.6,y0:-5,y1:4})}
 /* 울산바위: 골짜기 건너 여섯 봉우리 화강암 벽 */{const g=new THREE.PlaneGeometry(900,420,260,140);g.rotateX(-Math.PI/2);g.translate(0,0,-470);const p=g.attributes.position,col=[],c=new THREE.Color();const uv=g.attributes.uv;const rr2=mulb(9);const KN=[];{const rr=mulb(4);for(let i=0;i<22;i++){const R=24+rr()*30;KN.push([-220+rr()*440,-470+rr()*55,R,R*(1+rr()*.5)])}}
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const e=(x/265)**2+((z+445)/95)**2;let h=e<1?160*Math.pow(1-e,.28):0;if(e<1.02)for(const[cx,cz,R,hh]of KN){const d=Math.hypot(x-cx,z-cz)/R;if(d<1)h=Math.max(h,160*Math.pow(Math.max(0,1-e),.28)+hh*Math.pow(1-d*d,.45)*Math.min(1,(1-e)*5))}const fl=h>15?(7*Math.abs(Math.sin(x*.16+2*Math.sin(z*.07)))+4*Math.abs(Math.sin(x*.41+z*.13))):0;const base=Math.max(0,1-Math.abs(z+440)/200)*75+Math.max(0,1-Math.abs(x)/450)*30;const hr=h-fl;const y=Math.max(hr,base)-110;p.setY(k,y);uv.setXY(k,x/25,y/25);const rock=hr>base+6;const ledge=rock&&hr<base+40&&rr2()<.35;c.set(ledge?'#4a6034':rock?(fl>6?'#6e6a62':'#8e897f'):(rr2()<.5?'#3e5a2e':'#4a6432')).offsetHSL(0,0,rock?(rr2()-.5)*.08:(rr2()-.5)*.04);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:gran,roughness:.95}));m.receiveShadow=true;G.add(m)}
 /* 골짜기 숲 바닥 */{const f=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),M(0x3a5230));f.rotation.x=-Math.PI/2;f.position.y=-92;G.add(f)}
 /* 소나무 */const PN=[];for(let i=0;i<3000&&PN.length<70;i++){const x=-60+r()*120,z=-14+r()*60;if(SLAB(x,z)||Math.hypot(x-KX,z-KZ)<9||Math.abs(x)<3&&z>8)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 PN.forEach(([x,z])=>solids.push({cx:x,cz:z,r:.4,y0:-5,y1:20}));
 /* 돌계단 길(북쪽에서 올라옴) */{const SM=M(0xb8b2a6,{map:gran});for(let i=0;i<20;i++){const z=12+i*1.6;const s=new THREE.Mesh(new THREE.BoxGeometry(2.6,.3,1.2),SM);s.position.set(0,H(0,z)+.05,z);s.receiveShadow=true;G.add(s)}}
 /* 흔들바위 밀기 */let push=0;window.__SRKPUSH=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;if(Math.hypot(P.x-RX,P.z-RZ)>6){try{window.__H3.tp(RX,RZ+4.2,Math.PI);window.__H3.ctx().say('흔들바위 앞으로 왔어요. 영차, 밀어 봐요!',3)}catch(e){}}else{try{window.__H3.ctx().say('영차! 바위가 흔들흔들해요!',3)}catch(e){}}push=.001};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!push)return;push+=dt;ROCK.rotation.x=Math.sin(push*3.2)*.035*Math.min(1,push)*Math.exp(-Math.max(0,push-4)*.8);if(push>6.5){push=0;ROCK.rotation.x=0;try{window.__H3.ctx().say('혼자 밀어도 흔들리지만 절대 굴러떨어지지 않는대요.',4);window.__H3.ctx().done('seorak_push',100,'흔들바위 밀기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(3.5,-2,2.2,'흔들바위','한 사람이 밀어도 흔들린다는 바위예요.');
 sp(0,-12,2.4,'울산바위','여섯 봉우리가 병풍처럼 솟은 화강암 바위산이에요.');
 sp(KX+1,KZ+6,2.2,'계조암','바위굴 안에 지은 오래된 암자예요.');
 sp(16,18,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'신흥사 옛 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.12,10,1,true,0,2.4),M(0x4a4a4e,{side:THREE.DoubleSide})))})},
  {n:'작은 불상',h:'암자에 모시던 작은 불상이에요.',mk:mk(g=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0xb8902a,{metalness:.6}));b.scale.set(1,1.4,.8);g.add(b)})},
  {n:'석기',h:'설악산 아래 살던 옛사람의 돌칼이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.03,.01,.12),M(0x5a5a5e)))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__SRKDIG=()=>{window.__DETECT&&window.__DETECT({key:'seorak_dig',title:'설악산 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[16,18],[20,16],[12,20],[18,22],[14,14],[22,20]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'울산바위는 금강산에 가다 머물렀다는 이야기가 있어요.'})};
 const meta={quest:{t:'바위 구경',d:'흔들바위, 울산바위, 계조암.',steps:[['흔들바위','흔들바위'],['울산바위','울산바위'],['계조암','계조암']]},
  title:'설악산 흔들바위',hint:'흔들바위를 밀고 울산바위를 바라봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-92,sign:{x:3.5,z:30,lines:['설악산 흔들바위','건너편 울산바위']}},
  npc:[['science',[[-3,26],[-1,26],[-1,29],[-3,29]]]],bounds:[-34,34,-15,44],level:()=>'흔들바위',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z)+(Math.abs(x)<1.3&&z>11.4&&z<44?.2:0),
  mini:{S:3,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#5e6a3c';g.fillRect(0,0,300,300);g.fillStyle='#d8d4cc';g.beginPath();g.ellipse(X(0),Z(-2),16*S,12*S,0,0,7);g.fill();g.fillStyle='#8a8478';g.beginPath();g.arc(X(RX),Z(RZ),2.4*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:36,yaw:Math.PI},size:{}},meta)}

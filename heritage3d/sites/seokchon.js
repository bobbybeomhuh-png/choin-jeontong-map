/* 서울 석촌동 고분군 마당(2026-12-08 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   석촌동 고분군(사적): 한성 백제(서울에 도읍한 백제) 왕족의 무덤들. 고구려처럼 돌을 네모나게 층층이 쌓은 계단식 돌무지무덤이 남아 있음.
   3호분은 한 변 약 50m로 가장 큰 돌무지무덤(근초고왕 무덤으로 보기도 함), 4호분은 한 변 약 17m에 세 단이 또렷함.
   막돌 결: textures/photo/fortwall.jpg(Poly Haven CC0). 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {fastGround} from './ridgekit.js';
export function buildSeokchon(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(371);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const H=(x,z)=>.15*Math.sin(x*.07+z*.05);
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(240,220,160,150);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));const path=Math.abs(x-4)<1.8&&z>-60&&z<70||Math.abs(z-14)<1.6&&x>-60&&x<60;
   if(path)c.set('#bcab8a').offsetHSL(0,0,(r()-.5)*.04);else c.set('#7a984a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[120,110])}
 /* 막돌 재질(사진): 불러올 때마다 새로 받음(같은 주소라 캐시) */const TL=new THREE.TextureLoader();const ld=(f,rx,ry,c=true)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);if(c)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 const sm=(rw,rh)=>{const m=new THREE.MeshStandardMaterial({map:ld('fortwall.jpg',rw/5,rh/5),normalMap:ld('fortwall_n.jpg',rw/5,rh/5,false),color:0xd8ccb4,roughness:.96});m.userData.fin='photo';return m};
 const gm=(rw)=>{const m=new THREE.MeshStandardMaterial({map:ld('grass.jpg',rw/4,rw/4),color:0x9ab878,roughness:1});m.userData.fin='photo';return m};
 /* 계단식 돌무지무덤: 단마다 네모 돌단(위로 갈수록 좁게). top='grass'면 맨 위 흙 봉분 */
 const TOMBS=[];
 const tomb=(cx,cz,tiers,top)=>{let y=0;const base=tiers[0][0];for(let i=0;i<tiers.length;i++){const[w,h]=tiers[i];const side=sm(w,h);const tm=(i===tiers.length-1&&top==='grass')?gm(w):sm(w,w);const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),[side,side,tm,side,side,side]);b.position.set(cx,y+h/2,cz);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b);y+=h}
  if(top==='grass'){const lw=tiers[tiers.length-1][0];const prof=[];for(let i=0;i<=16;i++){const t=i/16;prof.push(new THREE.Vector2(t,Math.pow(1-t*t,1.3)))}prof.reverse();const mo=new THREE.Mesh(new THREE.LatheGeometry(prof,32),gm(lw));mo.scale.set(lw*.42,lw*.12,lw*.42);mo.position.set(cx,y-.05,cz);mo.castShadow=true;G.add(mo);cam.push(mo)}
  solids.push({x0:cx-base/2,x1:cx+base/2,z0:cz-base/2,z1:cz+base/2,y0:-2,y1:y+1});TOMBS.push([cx,cz,base])};
 tomb(-22,-22,[[46,1.7],[38,1.5],[30,1.3]]);/* 3호분 */
 tomb(32,-16,[[17,.9],[13,.85],[9,.8]],'grass');/* 4호분 */
 tomb(28,-46,[[10,.8],[7,.7]]);tomb(38,-46,[[10,.8],[7,.7]]);/* 1호분(쌍분) */
 tomb(-30,30,[[14,.8],[10,.7]],'grass');/* 2호분 */
 /* 공원 나무(둘레만) */if(!mini){const BL=[];for(let i=0;i<300&&BL.length<70;i++){const a=r()*Math.PI*2,R=70+r()*34;const x=Math.cos(a)*R,z=Math.sin(a)*R*.9;BL.push([x,H(x,z),z,1.2,2.8,[0x5e7a34,0x6e8a3a,0x7a9440][BL.length%3]])}try{plantBroad(G,BL,{solids})}catch(e){}}
 /* 12/08: 멀리 도시 잿빛 상자는 조잡해 보여 뺌(공원 숲으로 둘러쌈) */
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(4,4,3,'3호분','한 변 50m, 가장 큰 백제 돌무지무덤이에요.');
 sp(20,-12,2.6,'4호분','돌을 세 단 계단처럼 쌓았어요.');
 sp(33,-37,2.4,'1호분','두 무덤을 나란히 붙여 쌓았어요.');
 sp(-12,40,2.4,'발굴 탐지 자리','흙 속 백제 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'금 귀걸이',h:'한성 백제 사람이 달던 작은 금 귀걸이예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.04,.01,6,16),M(0xd8b040,{metalness:.9,roughness:.25}));g.add(c)})},
  {n:'토기 조각',h:'백제 회색 토기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x6a6660,{side:THREE.DoubleSide})))})},
  {n:'유리구슬',h:'목걸이에 꿰던 파란 유리구슬이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),M(0x3a7aa8,{roughness:.1,transparent:true,opacity:.85})))})},
  {n:'쇠칼 조각',h:'녹슨 쇠칼 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.02,.04),M(0x5a4a3a,{metalness:.4})))})}];
 window.__SCDIG=()=>{window.__DETECT&&window.__DETECT({key:'seokchon_dig',title:'석촌동 발굴 탐지',emoji:'⛏️',bg:'#24221e',count:4,TL:150,cand:[[-12,40],[0,48],[12,36],[-20,52],[44,10],[52,24]],items:ITEMS,intro:'흙 속 백제 물건 네 가지를 찾아 봐요!',okText:'석촌동은 서울에 도읍한 한성 백제의 왕족 무덤이에요.'})};
 const meta={quest:{t:'석촌동 둘러보기',d:'3호분에서 1호분까지.',steps:[['3호분','3호분'],['4호분','4호분'],['1호분','1호분']]},
  title:'서울 석촌동 고분군',hint:'돌을 계단처럼 쌓은 백제 무덤이에요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:8,z:58,lines:['서울 석촌동 고분군','한성 백제 돌무지무덤']}},
  npc:[['science',[[-1,56],[1,56],[1,60],[-1,60]]]],bounds:[-100,100,-90,90],level:()=>'석촌동',camCap:()=>Infinity,
  baseAt:(x,z)=>H(x,z),fillAvoid:()=>true,
  mini:{S:1.2,ox:4,oz:0,draw(g,X,Z,S){g.fillStyle='#7a984a';g.fillRect(0,0,300,300);g.fillStyle='#bcab8a';g.fillRect(X(2.2),0,3.6*S,300);g.fillRect(0,Z(12.4),300,3.2*S);g.fillStyle='#a89a80';for(const[x,z,w]of TOMBS)g.fillRect(X(x-w/2),Z(z-w/2),w*S,w*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:4,z:64,yaw:Math.PI},size:{}},meta)}

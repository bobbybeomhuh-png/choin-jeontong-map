/* 춘천 김유정 실레마을 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   소설가 김유정(1908~1937)이 나고 「봄·봄」「동백꽃」을 쓴 금병산 아래 실레마을. 생가는 ㅁ자 초가(초가 3D: 한국문화정보원 실측 CC BY, hanokkit choga).
   낮은 돌담, 앞 연못과 초가 정자, 마을 밭과 노란 생강나무(소설 속 「동백꽃」). 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {placeHanok} from './hanokkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildSille(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1908);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const TL=new THREE.TextureLoader();const ld=(f,rx,ry)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(28,28),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,-5);yd.receiveShadow=true;G.add(yd)}
 /* 생가: ㅁ자 초가 */placeHanok(G,solids,'choga1',0,-7,0,{TOUCH,s:1.15});
 /* 낮은 돌담(앞 가운데 사립문 자리 비움) */const SW=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/.36);const SMS=[M(0x8e877a,{roughness:1}),M(0x7a7266,{roughness:1}),M(0x9e9686,{roughness:1}),M(0x6e685e,{roughness:1})];for(let i=0;i<n;i++){const t=(i+.5)/n;for(let k=0;k<4;k++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.17+r()*.1,0),SMS[(r()*4)|0]);s.position.set(x0+(x1-x0)*t+(r()-.5)*.18,.16+k*.25,z0+(z1-z0)*t+(r()-.5)*.18);s.scale.set(1.2,.62,1);s.rotation.set(r()*3,r()*3,0);s.castShadow=true;G.add(s)}}const cx=(x0+x1)/2,cz=(z0+z1)/2;solids.push({x0:Math.min(x0,x1)-.4,x1:Math.max(x0,x1)+.4,z0:Math.min(z0,z1)-.4,z1:Math.max(z0,z1)+.4,y0:-1,y1:1.2})};
 const X0=-13,X1=13,ZF=8,ZB=-18;SW(X0,ZF,-2,ZF);SW(2,ZF,X1,ZF);SW(X0,ZF,X0,ZB);SW(X1,ZF,X1,ZB);SW(X0,ZB,X1,ZB);
 /* 장독대 */{const OM=M(0x4a3020,{roughness:.45});for(let i=0;i<7;i++){const h=.5+r()*.4;const o=new THREE.Mesh(new THREE.SphereGeometry(.4,14,10),OM);o.scale.set(1,h/.8*1.4,1);o.position.set(7+(i%4)*1.1,.45,-15.5+Math.floor(i/4)*1.1);o.castShadow=true;G.add(o)}const b=new THREE.Mesh(new THREE.BoxGeometry(5,.3,2.6),M(0x9a948a));b.position.set(8.6,.15,-15);G.add(b);solids.push({x0:6,x1:11.2,z0:-16.4,z1:-13.6,y0:-1,y1:1.2})}
 /* 연못 + 초가 정자 */const PX=24,PZ=22;{const w=new THREE.Mesh(new THREE.CircleGeometry(1,40),M(0x3a5658,{roughness:.06,metalness:.45}));w.rotation.x=-Math.PI/2;w.scale.set(8,5.5,1);w.position.set(PX-4,.04,PZ+2);G.add(w);solids.push({cx:PX-4,cz:PZ+2,r:5,y0:-1,y1:2});
  const PM=M(0x6a5236);for(const[a,b]of[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,2.6,8),PM);p.position.set(PX+4+a,1.3,PZ-3+b);p.castShadow=true;G.add(p);solids.push({cx:PX+4+a,cz:PZ-3+b,r:.25,y0:-1,y1:3})}
  const roof=new THREE.Mesh(new THREE.ConeGeometry(2.9,1.8,24),M(0xb8a070,{map:ld('thatch.jpg',3,1.5),roughness:1}));roof.position.set(PX+4,3.4,PZ-3);roof.castShadow=true;G.add(roof);cam.push(roof);const fl=new THREE.Mesh(new THREE.BoxGeometry(3.2,.2,3.2),M(0x8a6a44));fl.position.set(PX+4,.5,PZ-3);G.add(fl)}
 /* 밭(이랑) */{const FM=M(0x7a5e3e),GM=M(0x5e7a34);for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(14,.35,.7),FM);b.position.set(-28,.17,18+i*1.4);b.receiveShadow=true;G.add(b);for(let k=0;k<12;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(.22,6,5),GM);s.position.set(-34.5+k*1.15,.45,18+i*1.4);s.scale.y=.6;G.add(s)}}}
 /* 생강나무(노란 꽃, 소설 속 동백꽃) + 마을 나무 */if(!mini){try{plantBroad(G,[[-22,0,4,.6,2.4,0xd8c040],[-24,0,-6,.6,2.2,0xd0b838],[22,0,-10,.6,2.4,0xd8c040],[30,0,6,1,4.6,0x56702e],[-34,0,-14,1,4.8,0x5e7a34],[6,0,30,.9,4.2,0x56702e]],{solids})}catch(e){}}
 /* 둘레: 금병산 */ringHills(G,{cx:0,cz:0,ax:78,az:80,rise:.5,hmax:40,dir:{x:0,z:-1},dirAmp:1.8,seed:1908,trees:3600,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,3,2.6,'김유정 생가','소설가 김유정이 태어난 ㅁ자 초가예요.');
 sp(PX+1,PZ-6,2.4,'연못 정자','초가지붕을 얹은 작은 정자예요.');
 sp(-20,8,2.4,'생강나무','소설 「동백꽃」의 노란 꽃나무예요.');
 sp(-6,30,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'호미',h:'밭을 매던 작은 호미예요.',mk:mk(g=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.1,.02,.06),M(0x4a4440,{metalness:.5}));g.add(b)})},
  {n:'펜촉',h:'소설을 쓰던 쇠 펜촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.015,.07,4),M(0x8a8a86,{metalness:.7})))})},
  {n:'옹기 조각',h:'장독대 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x4a3020,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__SLDIG=()=>{window.__DETECT&&window.__DETECT({key:'sille_dig',title:'실레마을 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-6,30],[6,36],[-14,34],[14,32],[-2,40],[18,40]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'실레마을은 김유정 소설의 무대예요.'})};
 const meta={quest:{t:'실레마을 걷기',d:'생가에서 생강나무까지.',steps:[['김유정 생가','김유정 생가'],['연못 정자','연못 정자'],['생강나무','생강나무']]},
  title:'춘천 김유정 실레마을',hint:'사립문으로 들어가 초가 생가를 둘러봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:8,z:42,lines:['춘천 김유정 실레마을','「봄·봄」「동백꽃」의 고향']}},
  npc:[['science',[[-4,42],[-2,42],[-2,46],[-4,46]]]],bounds:[-55,55,-55,60],level:()=>'실레마을',camCap:()=>Infinity,fillAvoid:()=>true,
  mini:{S:2.6,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(X0),Z(ZB),(X1-X0)*S,(ZF-ZB)*S);g.fillStyle='#b8a070';g.fillRect(X(-7.5),Z(-15),15*S,14*S);g.fillStyle='#4a6a6e';g.beginPath();g.ellipse(X(PX-4),Z(PZ+2),8*S,5.5*S,0,0,7);g.fill();g.fillStyle='#7a5e3e';g.fillRect(X(-35),Z(18),14*S,12*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:50,yaw:Math.PI},size:{}},meta)}

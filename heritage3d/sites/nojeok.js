/* 목포 유달산 노적봉 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   노적봉: 유달산 들머리에 선 둥근 바위 봉우리(높이 약 60m). 정유재란 때 이순신이 이 바위를 짚으로 덮어 군량미 더미(노적)처럼 보이게 해 왜군을 속였다는 이야기.
   뒤로 바위 능선이 이어지는 유달산. 바위 결: textures/photo/rock.jpg(Poly Haven CC0).
   놀이(새 방식): 짚 덮기 — 단추를 누르면 바위가 아래에서부터 짚더미로 덮임. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export function buildNojeok(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1597);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const TL=new THREE.TextureLoader();const ld=(f,rx,ry)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 /* 광장(돌바닥) */{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#a8a092';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=150+(r()*60|0);q.fillStyle=`rgba(${v},${v-3},${v-8},.45)`;q.fillRect(r()*256,r()*256,2,2)}q.strokeStyle='rgba(90,86,80,.4)';q.lineWidth=2;for(let k=0;k<=256;k+=64){q.beginPath();q.moveTo(k,0);q.lineTo(k,256);q.stroke();q.beginPath();q.moveTo(0,k);q.lineTo(256,k);q.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,10);t.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),M(0xd8d2c8,{map:t}));pl.rotation.x=-Math.PI/2;pl.position.set(0,.03,14);pl.receiveShadow=true;G.add(pl)}
 /* 바위 만들기(꼭짓점 합쳐 부드럽게, 층층 결) */const RM=M(0xd2d0c8,{map:ld('rock.jpg',3,3),roughness:.97});/* 붉은 사진 결 → 회색 화강암으로(색 빼기) */RM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.299,.587,.114));diffuseColor.rgb=mix(vec3(l)*vec3(1.,.97,.92),diffuseColor.rgb,.18);}')};
 const rockGeo=(seed,det=5)=>{let g=new THREE.IcosahedronGeometry(1,det);g.deleteAttribute('normal');g.deleteAttribute('uv');g=mergeVertices(g);const p=g.attributes.position;for(let k=0;k<p.count;k++){const vx=p.getX(k),vy=p.getY(k),vz=p.getZ(k);const n=1+.12*Math.sin(vx*3.1+seed)*Math.cos(vz*2.7+seed*.7)+.06*Math.sin(vy*9+seed)+.03*Math.sin(vx*17+vz*13);p.setXYZ(k,vx*n,Math.max(vy*n,-.35),vz*n)}const uv=[];for(let k=0;k<p.count;k++)uv.push(Math.atan2(p.getZ(k),p.getX(k))/Math.PI*2,p.getY(k)*1.2);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
 const rock=(x,y,z,sx,sy,sz,seed,mat=RM)=>{const m=new THREE.Mesh(rockGeo(seed),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m);return m};
 /* 노적봉: 둥글고 높은 바위(아래 너르고 위 둥긂) */const NX=0,NZ=-22,NS=[13,26,11];const nj=rock(NX,NS[1]*.35,NZ,NS[0],NS[1],NS[2],3);rock(NX-9,3,NZ+3,6,9,6,5);rock(NX+10,2,NZ+1,5,7,5,7);
 solids.push({cx:NX,cz:NZ,r:12.4,y0:-1,y1:40},{cx:NX-9,cz:NZ+3,r:5.4,y0:-1,y1:12},{cx:NX+10,cz:NZ+1,r:4.5,y0:-1,y1:10});
 /* 짚 덮개(놀이): 같은 바위 모양을 조금 크게, 아래에서 위로 드러남 */const SC=document.createElement('canvas');SC.width=128;SC.height=256;{const q=SC.getContext('2d');q.fillStyle='#c8a860';q.fillRect(0,0,128,256);for(let i=0;i<900;i++){const x=r()*128,y=r()*256,l=10+r()*30;const v=170+(r()*60|0);q.strokeStyle=`rgba(${v},${v-30},${v-110},.8)`;q.lineWidth=1+r()*1.5;q.beginPath();q.moveTo(x,y);q.lineTo(x+(r()-.5)*4,y+l);q.stroke()}q.strokeStyle='rgba(110,80,40,.7)';q.lineWidth=3;for(let y=20;y<256;y+=42){q.beginPath();q.moveTo(0,y);q.lineTo(128,y+6);q.stroke()}}
 const ST=ld('thatch.jpg',10,5);/* 사진 짚 결(CREDITS 참조) */
 const strawMat=M(0xffffff,{map:ST,roughness:1});let cut=-1;strawMat.onBeforeCompile=sh=>{sh.uniforms.uCut={get value(){return cut}};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying float vWy;').replace('#include <project_vertex>','#include <project_vertex>\nvWy=(modelMatrix*vec4(transformed,1.)).y;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vWy;uniform float uCut;').replace('void main() {','void main() {\nif(vWy>uCut)discard;')};
 const straw=new THREE.Mesh(nj.geometry,strawMat);straw.position.copy(nj.position);straw.scale.set(NS[0]*1.025,NS[1]*1.02,NS[2]*1.03);straw.visible=false;G.add(straw);
 /* 짚 덮기 놀이 */let cov=0,covT=0;const TOPN=NS[1]*.35+NS[1]*1.05;
 window.__NJSTRAW=()=>{if(cov)return;cov=1;covT=0;straw.visible=true;try{window.__H3.ctx().say('짚으로 바위를 덮어요!',3)}catch(e){}};
 const tick=(P,dt)=>{dt=dt||.016;if(cov===1){covT+=dt;cut=-1+(TOPN+1)*Math.min(1,covT/8);if(covT>=8){cov=2;try{window.__H3.ctx().say('멀리서 보면 쌀더미 같죠? 적이 속았대요.',5);window.__H3.ctx().done('nojeok_straw',100,'짚 덮기')}catch(e){}}}else if(cov===2){covT+=dt;if(covT>30){cov=0;straw.visible=false;cut=-1}}};
 /* 이순신 동상 받침 자리 대신, 광장 가 작은 비석 */{const st=new THREE.Mesh(new THREE.BoxGeometry(1.2,2,.4),M(0x8a867e));st.position.set(-12,1,6);st.castShadow=true;G.add(st);cam.push(st);solids.push({cx:-12,cz:6,r:.8,y0:-1,y1:3})}
 /* 유달산 바위 능선(뒤) */for(let i=0;i<7;i++){const x=-60+i*20+r()*6,z=-58-r()*6,h=30+r()*18;if(Math.abs(x)<18)continue;rock(x,h*.33,z,7+r()*6,h,7+r()*5,11+i)}
 /* 둘레 숲 */ringHills(G,{cx:0,cz:-10,ax:80,az:70,rise:.5,hmax:30,dir:{x:0,z:-1},dirAmp:2,seed:1597,trees:3000,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 if(!mini){try{plantBroad(G,[[-22,0,0,1,4.6,0x4a6a30],[22,0,-2,1,4.4,0x56702e],[-26,0,30,.9,4,0x4a6a30],[26,0,28,.9,4,0x56702e]],{solids})}catch(e){}}
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(4,-6,3,'노적봉','이순신이 짚으로 덮어 적을 속인 바위예요.');
 sp(-10,8,2.2,'노적봉 비','노적봉 이야기를 새긴 돌이에요.');
 sp(12,22,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'볍씨',h:'군량미로 쌓던 벼의 씨앗이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),M(0xc8a050));c.scale.set(.5,.5,1.2);g.add(c)})},
  {n:'화살촉',h:'수군이 쓰던 쇠 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.14,4),M(0x5a4a3a,{metalness:.5})))})},
  {n:'짚신 조각',h:'짚으로 엮은 신발 조각이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.12,.02,.05),M(0xb8984e));g.add(c)})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__NJDIG=()=>{window.__DETECT&&window.__DETECT({key:'nojeok_dig',title:'노적봉 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[12,22],[18,28],[-14,24],[-18,30],[6,32],[-6,34]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'노적봉은 목포 유달산 들머리의 바위예요.'})};
 const meta={quest:{t:'노적봉 이야기',d:'바위를 짚으로 덮어 봐요.',steps:[['노적봉','노적봉'],['노적봉 비','노적봉 비']]},
  title:'목포 노적봉',hint:'노적봉 앞에서 바위를 짚으로 덮어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:8,z:40,lines:['목포 유달산 노적봉','짚으로 덮어 적을 속인 바위']}},
  npc:[['science',[[-4,40],[-2,40],[-2,44],[-4,44]]]],bounds:[-50,50,-40,60],level:()=>'노적봉',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  mini:{S:2.4,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#a8a092';g.fillRect(X(-20),Z(-6),40*S,40*S);g.fillStyle='#d8ccbc';g.beginPath();g.ellipse(X(NX),Z(NZ),13*S,11*S,0,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:46,yaw:Math.PI},size:{}},meta)}

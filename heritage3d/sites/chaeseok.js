/* 부안 채석강 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   변산반도 격포 바닷가. 바닷물에 깎인 퇴적암 절벽이 수만 권 책을 쌓은 듯 층층이 보임(이름은 이태백이 달 잡으러 뛰어든 중국 채석강에서 땀).
   절벽 앞으로 물 빠지면 드러나는 너른 바위 바닥(해식대지), 옆에 격포 모래밭, 절벽 위 솔숲. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildChaeseok(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(4321);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 층층 바위 결(책 쌓은 듯 얇은 띠) */const layerTex=(w,h,top)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');let y=0;const P=['#7a6a58','#8e7c66','#6a5c4e','#9a8a74','#5e5246','#a8977e','#857360'];while(y<h){const t=2+r()*7;q.fillStyle=P[(r()*P.length)|0];q.fillRect(0,y,w,t);q.fillStyle='rgba(30,24,18,.35)';q.fillRect(0,y+t-1,w,1);y+=t}
  for(let i=0;i<w*h/30;i++){const v=r();q.fillStyle=v<.5?`rgba(255,250,235,${.06*r()})`:`rgba(20,16,12,${.1*r()})`;q.fillRect(r()*w,r()*h,1+r()*3,1)}if(!top){for(let i=0;i<70;i++){const x=r()*w,y0=r()*h,l=20+r()*120;q.strokeStyle=`rgba(25,20,15,${.35+r()*.35})`;q.lineWidth=1+r()*2;q.beginPath();q.moveTo(x,y0);q.lineTo(x+(r()-.5)*6,y0+l);q.stroke()}}if(top){for(let i=0;i<40;i++){q.strokeStyle='rgba(30,24,18,.35)';q.lineWidth=1;q.beginPath();const x=r()*w;q.moveTo(x,0);q.lineTo(x+(r()-.5)*30,h);q.stroke()}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
 const CZ=8,CH=15;/* 절벽 발치 z, 높이 */const fr=v=>v-Math.floor(v);const cliffZ=(x,y)=>{const L=Math.floor(y/1.3),bk=Math.floor(x/3.2+L*.5);return CZ+1.6*Math.sin(x*.09+1)+.8*Math.sin(x*.31)+fr(Math.sin(L*12.9898)*43758.5)*.9+fr(Math.sin(bk*78.233+L*3.1)*43758.5)*.35+fr(Math.sin(Math.floor(y/.45)*7.3)*999)*.18+y*.14};
 /* 절벽 면: 층마다 조금씩 들어가고 나온 턱 */{const g=new THREE.PlaneGeometry(320,CH+2,640,90);const p=g.attributes.position,uv=g.attributes.uv;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k)+(CH+2)/2-1;const z=cliffZ(x,y);p.setXYZ(k,x,y,z);uv.setXY(k,x/9,y/2.6)}g.computeVertexNormals();
  const m=new THREE.Mesh(g,M(0xffffff,{map:layerTex(256,512,false),roughness:.96,side:THREE.DoubleSide}));m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m)}
 /* 절벽 위 땅 + 솔숲 */{const top=new THREE.Mesh(new THREE.PlaneGeometry(320,70),M(0x4e6a34));top.rotation.x=-Math.PI/2;top.position.set(0,CH,CZ+40);G.add(top);}
 const PN=[];for(let i=0;i<4000&&PN.length<150;i++){const x=-120+r()*220,z=CZ+6+r()*40;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<3.6))continue;PN.push([x,z,7+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,CH-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 /* 바위 바닥(해식대지): 층 결이 위로 드러난 너른 판, 가장자리는 들쭉날쭉 */const EDGE=x=>-30+4*Math.sin(x*.07)+2*Math.sin(x*.23+1);const BY=(x,z)=>.25+.12*Math.sin(x*.5+z*.2)*Math.cos(z*.4)+.08*((Math.floor((x*.6+z*.25))%2+2)%2);
 {const g=new THREE.PlaneGeometry(220,60,300,100);g.rotateX(-Math.PI/2);g.translate(-10,0,-14);const p=g.attributes.position,uv=g.attributes.uv;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const e=EDGE(x);const y=z<e?-1.2:(z>CZ+2?BY(x,z)+.1:BY(x,z));p.setY(k,y);uv.setXY(k,(x*.6+z*.25)/10,(z-x*.15)/6)}g.computeVertexNormals();const TL=new THREE.TextureLoader();const rt=TL.load(new URL('../textures/photo/rock.jpg',import.meta.url).href);rt.colorSpace=THREE.SRGBColorSpace;rt.wrapS=rt.wrapT=THREE.RepeatWrapping;rt.repeat.set(1.6,1.6);rt.anisotropy=8;const PM=M(0xc8c0b2,{map:rt,roughness:.95});PM.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>'+String.fromCharCode(10)+'{float l=dot(diffuseColor.rgb,vec3(.299,.587,.114));diffuseColor.rgb=mix(vec3(l)*vec3(1.,.95,.88),diffuseColor.rgb,.25);}')};const m=new THREE.Mesh(g,PM);m.receiveShadow=true;G.add(m)}
 /* 바위 바닥 물웅덩이 */for(let i=0;i<14;i++){const x=-70+r()*100,z=-24+r()*26;const w=new THREE.Mesh(new THREE.CircleGeometry(1+r()*2.2,18),M(0x3e5a64,{roughness:.08,metalness:.4}));w.rotation.x=-Math.PI/2;w.scale.set(1,.5+r()*.6,1);w.position.set(x,BY(x,z)+.06,z);G.add(w)}
 /* 격포 모래밭(동쪽 절벽 아래 작은 모래톱) */{const s=new THREE.Mesh(new THREE.CircleGeometry(1,40),M(0xb8a684));s.rotation.x=-Math.PI/2;s.scale.set(22,14,1);s.position.set(62,.42,-4);s.receiveShadow=true;G.add(s)}
 /* 바다 */{const sea=new THREE.Mesh(new THREE.PlaneGeometry(4000,3000),M(0x3a6880,{roughness:.12,metalness:.3}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.15,-1530);G.add(sea)}
 /* 막이: 절벽·바다 가장자리 */for(let x=-96;x<=96;x+=2.4)solids.push({x0:x-1.3,x1:x+1.3,z0:cliffZ(x,0)-.2,z1:cliffZ(x,0)+2,y0:-5,y1:CH+2},{x0:x-1.3,x1:x+1.3,z0:EDGE(x)+.2,z1:EDGE(x)+1,y0:-5,y1:6});solids.push({x0:-97,x1:-96,z0:-40,z1:12,y0:-5,y1:20},{x0:96,x1:97,z0:-40,z1:12,y0:-5,y1:20});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:BY(x,z),z,r:rr,t,h});
 sp(-10,4,3,'층층 절벽','책 수만 권을 쌓은 듯한 바위 절벽이에요.');
 sp(-30,-18,2.8,'바위 바닥','물이 빠지면 드러나는 너른 바위예요.');
 sp(62,-2,2.6,'격포 모래밭','채석강 옆 고운 모래밭이에요.');
 sp(40,-10,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개 화석',h:'바위 층 속에 남은 옛 조개 자국이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.07,10,6,0,Math.PI*2,0,Math.PI/2),M(0x8a7a66));c.scale.y=.3;g.add(c)})},
  {n:'그물추',h:'그물을 가라앉히던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.05,.03,6,12),M(0x8a7a6a)))})},
  {n:'청자 조각',h:'부안 가마에서 구운 고려청자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x8fb0a0,{roughness:.35,side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__CSKDIG=()=>{window.__DETECT&&window.__DETECT({key:'chaeseok_dig',title:'채석강 발굴 탐지',emoji:'⛏️',bg:'#1e2630',count:4,TL:150,cand:[[40,-10],[46,-2],[34,-18],[50,-20],[30,0],[54,-12]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'채석강은 바닷물이 수만 년 깎아 만든 층층 절벽이에요.'})};
 const meta={quest:{t:'채석강 걷기',d:'모래밭에서 층층 절벽까지.',steps:[['격포 모래밭','격포 모래밭'],['바위 바닥','바위 바닥'],['층층 절벽','층층 절벽']]},
  title:'부안 채석강',hint:'바위 바닥을 걸어 층층 절벽 앞까지 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true,groundY:-6,noGrass:true,sign:{x:74,z:-2,lines:['부안 채석강','책을 쌓은 듯한 바위 절벽']}},
  npc:[['science',[[70,-10],[72,-10],[72,-6],[70,-6]]]],bounds:[-94,94,-40,10],level:()=>'채석강',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>Math.max(.2,BY(x,z)),
  mini:{S:1.2,ox:0,oz:-6,draw(g,X,Z,S){g.fillStyle='#3a6880';g.fillRect(0,0,300,300);g.fillStyle='#b8ac98';g.fillRect(X(-120),Z(-30),240*S,40*S);g.fillStyle='#d6c6a0';g.fillRect(X(48),Z(-12),28*S,16*S);g.fillStyle='#4e6a34';g.fillRect(X(-120),Z(CZ+2),240*S,40*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:-6,z:-24,yaw:-.12},tick:(()=>{let n=0;return()=>{if(n<3){n++;if(n===3)try{window.__H3.cam(3.02,-.14,8)}catch(e){}}}})(),size:{}},meta)}

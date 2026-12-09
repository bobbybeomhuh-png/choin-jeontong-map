/* 군포 철쭉동산(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   수리산 자락 산본의 언덕 비탈을 철쭉 20만 그루가 분홍·진분홍·흰빛으로 덮는 곳. 비탈을 지그재그로 오르는 나무 데크 길,
   꼭대기 정자, 둘레 소나무. 봄마다 철쭉 축제.
   놀이(새 방식): 철쭉 피우기 — 아래에서 위로 꽃 물결이 번짐. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildCheoljjuk(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1996);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 /* 언덕: -z 쪽으로 오르는 비탈(높이 약 24m) */const H=(x,z)=>{const t=Math.max(0,Math.min(1,(8-z)/56));const base=24*(t*t*(3-2*t));const side=Math.max(0,Math.abs(x)-30)*.4;return base+side+.5*Math.sin(x*.15+z*.1)};
 {const g=new THREE.PlaneGeometry(240,240,160,160);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));c.set(r()<.5?'#5e7e34':'#56742e').offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 지그재그 데크 길 */const PATH=[[0,12],[0,6],[14,-2],[-12,-14],[12,-26],[-8,-38],[0,-46]];const onPath=(x,z,w)=>{for(let i=0;i<PATH.length-1;i++){const[a,b]=PATH[i],[c,d]=PATH[i+1];const vx=c-a,vz=d-b,L2=vx*vx+vz*vz;let t=((x-a)*vx+(z-b)*vz)/L2;t=Math.max(0,Math.min(1,t));if(Math.hypot(x-a-vx*t,z-b-vz*t)<w)return true}return false};
 {const DM=M(0xb08a5a,{roughness:.8}),RM=M(0x8a6a44);for(let i=0;i<PATH.length-1;i++){const[a,b]=PATH[i],[c,d]=PATH[i+1];const L=Math.hypot(c-a,d-b),n=Math.ceil(L/1);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a+(c-a)*t,z=b+(d-b)*t;const y=H(x,z)+.35;const pl=new THREE.Mesh(new THREE.BoxGeometry(2.2,.1,1.02),DM);pl.position.set(x,y,z);pl.rotation.y=-Math.atan2(d-b,c-a)+Math.PI/2;pl.receiveShadow=true;G.add(pl);if(k%2===0)for(const s of[-1,1]){const nx=-(d-b)/L,nz=(c-a)/L;const p=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,.08),RM);p.position.set(x+nx*s*1.1,y+.45,z+nz*s*1.1);G.add(p)}}}}
 /* 꼭대기 정자 */{const x=0,z=-49;const hi=buildHall({x,z,ry:0,W:3.6,D:3.6,nx:1,nz:1,FY:.5,PH:2.4,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,mini,solids:[],light:false});hi.group.position.y=H(x,z)-.1;G.add(hi.group)}
 /* 철쭉 덤불 */const SH=[];for(let i=0;i<60000&&SH.length<(mini?400:3200);i++){const x=-34+r()*68,z=-50+r()*64;if(onPath(x,z,1.9))continue;if(Math.hypot(x,z+49)<4)continue;if(z>10)continue;SH.push([x,z,.55+r()*.45,r()])}
 const PAL=[new THREE.Color('#e8559a'),new THREE.Color('#d63a7a'),new THREE.Color('#f28ab8'),new THREE.Color('#f6f0f4'),new THREE.Color('#c8285a')];const GREEN=new THREE.Color('#3e6a2a');const BLOOM=SH.map(([,, ,v])=>PAL[v<.32?0:v<.55?1:v<.75?2:v<.86?3:4]);
 const sg=new THREE.SphereGeometry(1,14,10);{const p=sg.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k);const n=1+.13*Math.sin(x*7.3+y*5.1)*Math.cos(z*6.7-y*3.3)+.06*Math.sin(x*17+z*13);p.setXYZ(k,x*n,y*n,z*n)}sg.computeVertexNormals()}const ftex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#d8c8cc';q.fillRect(0,0,128,128);for(let i=0;i<260;i++){const x=r()*128,y=r()*128;q.fillStyle=r()<.18?'rgba(60,90,40,.85)':'rgba(255,255,255,.95)';for(let k=0;k<5;k++){const a=k/5*Math.PI*2;q.beginPath();q.arc(x+Math.cos(a)*2.2,y+Math.sin(a)*2.2,1.8,0,7);q.fill()}q.fillStyle='rgba(120,30,60,.8)';q.fillRect(x-.6,y-.6,1.2,1.2)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);return t})();const IM=new THREE.InstancedMesh(sg,M(0xffffff,{map:ftex,roughness:.75,emissive:0x301020,emissiveIntensity:.2}),SH.length);{const m4=new THREE.Matrix4(),q=new THREE.Quaternion();SH.forEach(([x,z,s],i)=>{m4.compose(new THREE.Vector3(x,H(x,z)+s*.35,z),q.setFromEuler(new THREE.Euler(0,r()*6,0)),new THREE.Vector3(s*1.25,s*.62,s*1.1));IM.setMatrixAt(i,m4);IM.setColorAt(i,BLOOM[i])});IM.castShadow=true;IM.receiveShadow=true;IM.frustumCulled=false;G.add(IM)}
 /* 둘레 소나무·활엽수 */if(!mini){try{const T=[];for(let i=0;i<36;i++){const sx=r()<.5?-1:1,x=sx*(36+r()*14),z=-50+r()*62;T.push([x,H(x,z),z,.55+r()*.25,3.6+r()*1.4,[0x3e6a2a,0x4e6e30,0x5a7a34][i%3]])}plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-20,ax:100,az:100,rise:.4,hmax:55,dir:{x:0,z:-1},dirAmp:1.3,seed:1996,trees:2800,treeCols:[0x2e4a28,0x34502a,0x3c5a2e],lo:0x5e7e34,block:false,solids});
 let bl=0;window.__CJKBLOOM=()=>{try{window.__H3.ctx().say('철쭉 봉오리가 아래에서부터 터져요…',3)}catch(e){}bl=.001;SH.forEach((s,i)=>IM.setColorAt(i,GREEN));IM.instanceColor.needsUpdate=true};
 const tmp=new THREE.Color();const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!bl)return;bl+=dt;const front=12-bl*13;SH.forEach(([x,z],i)=>{const k=Math.max(0,Math.min(1,(z-front)/4));tmp.copy(GREEN).lerp(BLOOM[i],k);IM.setColorAt(i,tmp)});IM.instanceColor.needsUpdate=true;if(bl>5.6){bl=0;SH.forEach((s,i)=>IM.setColorAt(i,BLOOM[i]));IM.instanceColor.needsUpdate=true;try{window.__H3.ctx().say('언덕 가득 철쭉이 활짝 피었어요! 20만 그루가 한꺼번에 피는 봄 동산이에요.',4);window.__H3.ctx().done('cheoljjuk_bloom',100,'철쭉 피우기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z)+.4,z,r:rr,t,h});
 sp(0,8,2.2,'철쭉동산','언덕 비탈을 철쭉 20만 그루가 덮어요.');
 sp(7,2,2,'철쭉 피우기','꽃 물결을 언덕 위까지 번지게 해 봐요.');
 sp(-6,-44,2.2,'꼭대기 정자','정자에 오르면 꽃 언덕이 한눈에 보여요.');
 spots.push({x:-16,y:H(-16,12),z:12,r:2.2,t:'발굴 탐지 자리',h:'흙 속 옛 물건을 찾아 봐요.'});
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'토기 조각',h:'옛사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x9a7a5a,{side:THREE.DoubleSide})))})},
  {n:'돌화살촉',h:'옛사람이 쓰던 돌 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.025,.08,3),M(0x5a5a5e)))})},
  {n:'기와 조각',h:'옛 집 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.1,10,1,true,0,Math.PI),M(0x5a5a5e,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__CJKDIG=()=>{window.__DETECT&&window.__DETECT({key:'cheoljjuk_dig',title:'철쭉동산 발굴 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[-16,12],[-18,14],[-14,15],[-19,11],[-15,17],[-20,15]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'군포 시의 꽃은 철쭉이에요.'})};
 const meta={quest:{t:'꽃 언덕 오르기',d:'철쭉동산, 꽃 물결, 정자.',steps:[['철쭉동산','철쭉동산'],['철쭉 피우기','철쭉 피우기'],['꼭대기 정자','꼭대기 정자']]},
  title:'군포 철쭉동산',hint:'데크 길을 따라 꽃 언덕을 올라 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-5,sign:{x:-4,z:18,lines:['군포 철쭉동산','철쭉 20만 그루']}},
  npc:[['science',[[4,16],[6,16],[6,18],[4,18]]]],bounds:[-30,30,-50,22],level:()=>'철쭉동산',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>onPath(x,z,1.1)?H(x,z)+.4:H(x,z),
  mini:{S:2.6,ox:0,oz:-18,draw(g,X,Z,S){g.fillStyle='#e8559a';g.fillRect(0,0,300,300);g.strokeStyle='#b08a5a';g.lineWidth=2.2*S;g.beginPath();PATH.forEach(([x,z],i)=>i?g.lineTo(X(x),Z(z)):g.moveTo(X(x),Z(z)));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:20,yaw:Math.PI},size:{}},meta)}

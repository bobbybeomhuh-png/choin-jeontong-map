/* 태백산 천제단 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   태백산(1,567m) 꼭대기에서 옛사람들이 하늘에 제사 지내던 돌 제단. 천왕단: 막돌로 쌓은 타원 제단(둘레 약 27m, 높이 약 2.4m), 남쪽 돌계단, 위에 「한배검」 비석.
   능선 위 너른 풀밭, 「살아 천 년 죽어 천 년」 주목 고목, 겹겹이 이어진 백두대간 산줄기. 놀이(새 방식): 소원 돌탑 쌓기, 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
export function buildCheonje(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1567);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const TL=new THREE.TextureLoader();const ld=(f,rx,ry)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 /* 산꼭대기 땅: 가운데 둥근 정상, 바깥으로 내려감 */const H=(x,z)=>{const d=Math.hypot(x,z*1.15);return 10*Math.exp(-d*d/5200)-Math.max(0,d-70)*.18+.3*Math.sin(x*.21)*Math.cos(z*.17)};
 {const g=new THREE.PlaneGeometry(420,420,240,240);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);const path=Math.abs(x-2*Math.sin(z*.05))<1.4&&z>8;if(path)c.set('#a89a7e');else c.set(r()<.5?'#8a8a4e':'#7a8248').offsetHSL(.01*(r()-.5),0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 const Y0=H(0,0);
 /* 천왕단: 막돌 타원 담 + 남쪽 계단 + 위 비석 */const AX=11,AZ=8,AH=2.4;{const SMS=[M(0x8a867c,{roughness:1}),M(0x76726a,{roughness:1}),M(0x9a958a,{roughness:1}),M(0x6a665e,{roughness:1})];const RK=new THREE.DodecahedronGeometry(1,0);
  const rows=Math.round(AH/.3);for(let k=0;k<rows;k++){const y=Y0+.15+k*.3;const n=Math.round(2*Math.PI*Math.sqrt((AX*AX+AZ*AZ)/2)/.42);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(k%2)*.02;if(Math.abs(a-Math.PI/2)<.09&&k<rows)continue;/* 남쪽(+z) 계단 자리 */const rr=1+(r()-.5)*.02;const s=new THREE.Mesh(RK,SMS[(r()*4)|0]);s.scale.set(.24+r()*.06,.16,.2+r()*.05);s.position.set(Math.cos(a)*AX*rr,y,Math.sin(a)*AZ*rr);s.rotation.set(r()*.4,-a+r()*.3,r()*.4);s.castShadow=k===rows-1;G.add(s)}}
  /* 안을 채운 단 윗면 */const topG=new THREE.CircleGeometry(1,48);const top=new THREE.Mesh(topG,M(0x8a877e,{roughness:1}));top.rotation.x=-Math.PI/2;top.scale.set(AX-.15,AZ-.15,1);top.position.set(0,Y0+AH,0);top.receiveShadow=true;G.add(top);cam.push(top);
  for(let i=0;i<70;i++){const a=r()*Math.PI*2,rr=Math.sqrt(r())*.9;const f=new THREE.Mesh(new THREE.BoxGeometry(.8+r()*.6,.06,.6+r()*.5),M([0x8e8a80,0x7e7a72,0x9a968c][i%3],{roughness:1}));f.position.set(Math.cos(a)*rr*(AX-.8),Y0+AH+.03,Math.sin(a)*rr*(AZ-.8));f.rotation.y=r()*3;f.receiveShadow=true;G.add(f)}
  const body=new THREE.Mesh(new THREE.CylinderGeometry(1,1,AH,48,1,true),M(0x7a766c,{roughness:1}));body.scale.set(AX-.25,1,AZ-.25);body.position.set(0,Y0+AH/2,0);G.add(body);
  /* 계단 */for(let i=0;i<6;i++){const h=AH*(i+1)/6;const st=new THREE.Mesh(new THREE.BoxGeometry(1.8,h,.42),SMS[i%4]);st.position.set(0,Y0+h/2,AZ+.2+.42*(5-i));st.castShadow=st.receiveShadow=true;G.add(st)}
  /* 비석 「한배검」 + 제단 돌판 */{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');q.fillStyle='#8a8478';q.fillRect(0,0,64,256);for(let i=0;i<500;i++){const v=120+(r()*60|0);q.fillStyle=`rgba(${v},${v-3},${v-8},.5)`;q.fillRect(r()*64,r()*256,2,2)}q.fillStyle='#2a2622';q.font='bold 38px serif';q.textAlign='center';q.fillText('한',32,70);q.fillText('배',32,125);q.fillText('검',32,180);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const SM=M(0xffffff,{map:t}),PM=M(0x8a8478);
   const b=new THREE.Mesh(new THREE.BoxGeometry(.6,1.9,.3),[PM,PM,PM,PM,SM,PM]);b.position.set(0,Y0+AH+.95+.3,-3);b.castShadow=true;G.add(b);cam.push(b);const bs=new THREE.Mesh(new THREE.BoxGeometry(1.2,.3,.7),PM);bs.position.set(0,Y0+AH+.15,-3);G.add(bs);const al=new THREE.Mesh(new THREE.BoxGeometry(2.2,.5,1.1),M(0x9a958a));al.position.set(0,Y0+AH+.25,-1);G.add(al)}
  /* 담 둘레 막이(계단 자리만 비움) */for(let a=0;a<Math.PI*2;a+=.12){if(Math.abs(a-Math.PI/2)<.12)continue;solids.push({cx:Math.cos(a)*AX,cz:Math.sin(a)*AZ,r:.7,y0:-5,y1:Y0+AH-.3})}}
 /* 주목 고목(붉은 줄기, 짙은 잎) + 철쭉 덤불 */if(!mini){try{plantBroad(G,[[-24,H(-24,10),10,.8,3.2,0x1e3a22],[26,H(26,-6),-6,.9,3.4,0x22401e],[-18,H(-18,-22),-22,.7,2.8,0x1e3a22],[30,H(30,22),22,.8,3,0x22401e],[-34,H(-34,-4),-4,.8,3,0x1e3a22]],{solids})}catch(e){}}
 for(let i=0;i<120;i++){const x=-80+r()*160,z=-80+r()*160;if(Math.hypot(x/AX,z/AZ)<1.7||Math.abs(x)<3&&z>6)continue;const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.5+r()*.5,0),M(r()<.5?0x5e6a34:0x7a766c,{roughness:1}));s.scale.y=.55;s.position.set(x,H(x,z)+.15,z);G.add(s)}
 /* 소원 돌탑 쌓기 */const CX=6,CZ=18;let stones=0;const cairn=new THREE.Group();cairn.position.set(CX,H(CX,CZ),CZ);G.add(cairn);{const b=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.1,.4,10),M(0x7a766c));b.position.y=.2;cairn.add(b)}
 window.__CJSTONE=()=>{if(stones>=7){try{window.__H3.ctx().say('돌탑이 다 쌓였어요!',3)}catch(e){}return}const s=.62-stones*.06;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),M([0x8a867c,0x76726a,0x9a958a][stones%3],{roughness:1}));m.scale.y=.5;m.position.y=.4+stones*.36+s*.25;m.rotation.y=stones*1.3;m.castShadow=true;cairn.add(m);stones++;
  try{if(stones<7)window.__H3.ctx().say(`돌 ${stones}개! 소원을 빌며 하나 더.`,2);else{window.__H3.ctx().say('돌탑 완성! 소원이 하늘에 닿겠어요.',4);window.__H3.ctx().done('cheonje_cairn',100,'소원 돌탑')}}catch(e){}};
 solids.push({cx:CX,cz:CZ,r:1.1,y0:-5,y1:60});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(2.4,AZ+4.4,2.6,'천왕단','하늘에 제사 지내던 돌 제단이에요.');
 sp(CX+2.2,CZ+1,2.2,'소원 돌탑','돌을 하나씩 얹으며 소원을 빌어요.');
 sp(-22,8,2.4,'주목','살아 천 년, 죽어 천 년 간다는 나무예요.');
 sp(-10,40,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'제기 조각',h:'제사에 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.08,.06,12,1,true,0,2),M(0xd8d4c8,{side:THREE.DoubleSide})))})},
  {n:'쇠방울',h:'제사 때 흔들던 작은 방울이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),M(0x8a7a4a,{metalness:.6})))})},
  {n:'엽전',h:'제단에 바친 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'석탄 조각',h:'태백은 석탄을 캐던 고장이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.DodecahedronGeometry(.05,0),M(0x1a1a1c,{roughness:.4,metalness:.2}));g.add(c)})}];
 window.__TBDIG=()=>{window.__DETECT&&window.__DETECT({key:'cheonje_dig',title:'천제단 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-10,40],[8,44],[-18,34],[16,36],[-4,52],[12,54]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'태백산 천제단은 하늘에 제사 지내던 곳이에요.'})};
 const meta={quest:{t:'천제단 오르기',d:'정상 제단에서 소원 빌기.',steps:[['천왕단','천왕단'],['소원 돌탑','소원 돌탑'],['주목','주목']]},
  title:'태백산 천제단',hint:'산길을 올라 꼭대기 돌 제단까지 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-90,noGrass:true,sign:{x:6,z:60,lines:['태백산 천제단','하늘에 제사 지내던 곳']}},
  npc:[['science',[[-4,60],[-2,60],[-2,64],[-4,64]]]],bounds:[-70,70,-70,72],level:()=>'천제단',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{const e=Math.hypot(x/(AX-.6),z/(AZ-.6));if(e<1)return Y0+AH;if(Math.abs(x)<.9&&z>=AZ&&z<AZ+2.7)return Y0+AH*Math.min(1,(AZ+2.7-z)/2.6);return H(x,z)},
  mini:{S:2,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#7a8248';g.fillRect(0,0,300,300);g.fillStyle='#8a867c';g.beginPath();g.ellipse(X(0),Z(0),AX*S,AZ*S,0,0,7);g.fill();g.fillStyle='#a89a7e';g.fillRect(X(-1.4),Z(8),2.8*S,70*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:4,z:34,yaw:-3.06},tick:(()=>{let n=0;return()=>{if(n<3){n++;if(n===3)try{window.__H3.cam(.08,.1,8)}catch(e){}}}})(),size:{}},meta)}

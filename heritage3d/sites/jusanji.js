/* 청송 주산지(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1721년 조선 경종 때 쌓은 농사용 저수지(길이 약 100m·너비 약 50m). 물속에 뿌리를 내리고 선 150년 넘은 왕버들, 둘레 가파른 산, 새벽 물안개, 나무 데크 전망대, 축조 비석.
   놀이(새 방식): 사계절 돌리기 — 봄 연두·여름 초록·가을 단풍·겨울 눈과 얼음으로 저수지 풍경이 바뀌어요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildJusanji(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1721);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const PX=0,PZ=-14,PA=28,PB=16;/* 저수지 타원 반지름 */
 const ell=(x,z)=>Math.hypot((x-PX)/PA,(z-PZ)/PB);
 const H=(x,z)=>{const e=ell(x,z);if(e<1)return -1.2*(1-e*e);const d=(e-1)*Math.min(PA,PB);if(z>PZ+PB*.6&&Math.abs(x)<18)return Math.min(1.2,d*.12);return Math.min(45,d*d*.06+d*.7)+Math.sin(x*.15+z*.1)*Math.min(3,d*.15)};
 const TER=M(0xffffff,{vertexColors:true,roughness:1});
 {const g=new THREE.PlaneGeometry(220,220,180,180);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const v=.62+r()*.1+(Math.sin(x*.7)*Math.sin(z*.6))*.06;c.setRGB(v,v,v);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,TER);m.receiveShadow=true;G.add(m)}
 /* 산 숲: 둥근 나무 덩이(InstancedMesh) */const FN=mini?0:1600;const FOR=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),FN);{const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<FN;i++){const x=-90+r()*180,z=-90+r()*150;const e=ell(x,z);if(e<1.12||(e>3.2&&r()<.7))continue;if(z>PZ+PB*.6&&Math.abs(x)<18)continue;const y=H(x,z);const s=1.6+r()*1.6;o.position.set(x,y+s*.8,z);o.scale.set(s,s*1.3,s);o.rotation.y=r()*6;o.updateMatrix();FOR.setMatrixAt(n,o.matrix);const v=.8+r()*.4;c.setRGB(v,v,v);FOR.setColorAt(n,c);n++}FOR.count=n}G.add(FOR);
 /* 물 */const WAT=new THREE.Mesh(new THREE.CircleGeometry(1,64),M(0x4a5a48,{roughness:.05,metalness:.35,transparent:true,opacity:.92}));WAT.rotation.x=-Math.PI/2;WAT.scale.set(PA*.98,PB*.98,1);WAT.position.set(PX,-.15,PZ);G.add(WAT);
 /* 왕버들(물속에 선 굵은 줄기 + 잎 덩이) */const LEAF=M(0x5a8a3a,{roughness:.9}),BARK=M(0x4a3e32,{roughness:1});const WIL=[[-22,-9],[-19,-15],[-23.5,-17],[-15,-23],[-8,-26],[-1,-27.5],[6,-26.5],[13,-24],[20,-19],[-17.5,-6]];const LV=[];
 for(const[wx,wz]of WIL){const h=4.5+r()*2.5,lean=(r()-.5)*.35;const g=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.22,.48,h,9,4),BARK);{const p=tr.geometry.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);p.setX(k,p.getX(k)*(1+.25*Math.sin(y*3+wx)));p.setZ(k,p.getZ(k)*(1+.25*Math.cos(y*2.3+wz)))}tr.geometry.computeVertexNormals()}tr.position.y=h/2-.6;g.add(tr);for(let b=0;b<3;b++){const a=b*2.1+r();const br=new THREE.Mesh(new THREE.CylinderGeometry(.08,.16,1.8,6),BARK);br.position.set(Math.cos(a)*.6,h-.4,Math.sin(a)*.6);br.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);g.add(br)}
  for(let k=0;k<4;k++){LV.push([wx+(r()-.5)*2.4+lean*-h,h-.2+r()*1.1,wz+(r()-.5)*2.4,1+r()*.6])}g.position.set(wx,-.6,wz);g.rotation.z=lean;G.add(g);solids.push({cx:wx,cz:wz,r:.8,y0:-2,y1:h})}
 const LIM=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),LEAF,LV.length);{const o=new THREE.Object3D();LV.forEach(([x,y,z,sc],i)=>{o.position.set(x,y,z);o.scale.set(sc,sc*.75,sc);o.updateMatrix();LIM.setMatrixAt(i,o.matrix)})}G.add(LIM);
 /* 물안개 */const MIST=[];if(!mini){const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const gr=q.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);for(let i=0;i<18;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(14,3),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.3}));m.position.set(PX+(r()-.5)*PA*1.5,.5+r()*1.2,PZ+(r()-.5)*PB*1.4);m.userData.ph=r()*6;G.add(m);MIST.push(m)}}
 /* 나무 데크 전망대 + 비석 */const DZ=PZ+PB+1.2;{const DK=M(0x8a6a48,{roughness:.8});const d=new THREE.Mesh(new THREE.BoxGeometry(12,.15,3),DK);d.position.set(0,.55,DZ);G.add(d);for(const x of[-5.8,5.8])for(const z of[DZ-1.4,DZ+1.4]){const p=new THREE.Mesh(new THREE.BoxGeometry(.15,1.1,.15),DK);p.position.set(x,.5,z);G.add(p)}const rail=new THREE.Mesh(new THREE.BoxGeometry(12,.1,.1),DK);rail.position.set(0,1.5,DZ-1.45);G.add(rail);for(let x=-5.8;x<=5.8;x+=1.45){const b=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,.08),DK);b.position.set(x,1.05,DZ-1.45);G.add(b)}solids.push({x0:-6,x1:6,y0:0,y1:1.6,z0:DZ-1.6,z1:DZ-1.3});
  const st=new THREE.Mesh(new THREE.BoxGeometry(.7,1.5,.25),M(0x8a8478,{roughness:.95}));st.position.set(9,.75+H(9,DZ+3),DZ+3);G.add(st);const bs=new THREE.Mesh(new THREE.BoxGeometry(1,.3,.5),M(0x6a6458));bs.position.set(9,.15+H(9,DZ+3),DZ+3);G.add(bs)}
 /* 계절 */const SEA=[{n:'봄',ter:0x9ac070,for:0xb8d890,leaf:0x9cd060,wat:0x4a6a52,ice:0},{n:'여름',ter:0x5a8a40,for:0x5a8a3a,leaf:0x4a8a30,wat:0x3a5a44,ice:0},{n:'가을',ter:0xa87040,for:0xd06a2a,leaf:0xd8a030,wat:0x4a5040,ice:0},{n:'겨울',ter:0xeef2f4,for:0xd8e0e4,leaf:0x8a7a68,wat:0xdce8ee,ice:1}];
 const ca=new THREE.Color(),cb=new THREE.Color();const setSea=(f)=>{const i=Math.min(3,Math.floor(f)),j=Math.min(3,i+1),u=Math.max(0,Math.min(1,(f-i-.7)/.3));const A=SEA[i],B=SEA[j];const mix=(m,k)=>m.color.copy(ca.setHex(A[k])).lerp(cb.setHex(B[k]),u);mix(TER,'ter');mix(FOR.material,'for');mix(LIM.material,'leaf');mix(WAT.material,'wat');const ice=A.ice+(B.ice-A.ice)*u;WAT.material.roughness=.05+ice*.5;WAT.material.metalness=.35-ice*.3;LIM.visible=!(ice>.5);MIST.forEach(m=>m.material.opacity=.3*(1-ice*.6))};setSea(1);
 let st=0,T0=0,HOLD=0,said=-1;const PER=3.2;window.__JSJSEASON=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=-1;try{window.__H3.ctx().say('주산지의 사계절을 돌려 봐요!',2)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;MIST.forEach(m=>{m.position.x+=Math.sin(now*.1+m.userData.ph)*.004;m.lookAt(P&&P.camera?P.camera.position:new THREE.Vector3(0,2,40))});
  if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const f=Math.min(4,st/PER);setSea(f);const k=Math.min(3,Math.floor(f));if(k!==said&&f<4){said=k;try{window.__H3.ctx().say(['봄: 왕버들에 연두 잎이 돋아요.','여름: 짙은 초록이 물에 비쳐요.','가을: 산이 붉게 물들어요.','겨울: 저수지가 하얗게 얼어요.'][k],2.6)}catch(e){}}
  if(st>4*PER+.4&&!HOLD){st=0;setSea(1);try{window.__H3.ctx().say('사계절을 다 봤어요! 주산지는 300년 넘게 한 번도 마르지 않은 저수지예요.',5);window.__H3.ctx().done('jusanji_season',100,'사계절 돌리기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-3,DZ+2.5,2.6,'주산지','1721년에 쌓은 산속 농사 저수지예요.');
 sp(3,DZ+2.5,2.4,'사계절 돌리기','봄·여름·가을·겨울 풍경으로 바꿔 봐요.');
 sp(9,DZ+4.5,2.2,'왕버들','물속에 뿌리를 내린 오래된 버드나무예요.');
 sp(-10,DZ+6,2.2,'발굴 탐지 자리','둑 옆 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'비석 조각',h:'저수지를 쌓은 일을 새긴 돌 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.06,.03),M(0x8a8478)))})},
  {n:'버들잎 화석',h:'잎 모양이 찍힌 돌이에요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x7a7468));m.scale.y=.4;g.add(m)})},
  {n:'호미',h:'논에 물 대던 농부가 쓰던 호미예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.03,.012,.12),M(0x4a3a2a,{metalness:.6})))})},
  {n:'토기 조각',h:'마을 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x7a5a44,{side:THREE.DoubleSide})))})}];
 window.__JSJDIG=()=>{window.__DETECT&&window.__DETECT({key:'jusanji_dig',title:'주산지 둑 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[-10,DZ+6],[-12,DZ+7],[-8,DZ+8],[-11,DZ+9],[-13,DZ+5],[-9,DZ+10]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'주산지는 1721년에 쌓아 지금도 아랫마을 논에 물을 대요.'})};
 const meta={quest:{t:'산속 저수지',d:'주산지, 왕버들, 사계절.',steps:[['주산지','주산지'],['왕버들','왕버들'],['사계절 돌리기','사계절 돌리기']]},
  title:'청송 주산지',hint:'데크에서 사계절을 돌려 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-4,sign:{x:-6,z:DZ+9,lines:['청송 주산지','1721년 축조']}},
  npc:[['science',[[5,DZ+7],[6,DZ+7],[6,DZ+8],[5,DZ+8]]]],bounds:[-16,16,DZ-1.2,DZ+16],level:()=>'주산지',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:2.6,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#5a8a40';g.fillRect(0,0,300,300);g.fillStyle='#3a5a44';g.beginPath();g.ellipse(X(PX),Z(PZ),PA*S,PB*S,0,0,7);g.fill();g.fillStyle='#8a6a48';g.fillRect(X(-6),Z(DZ-1.5),12*S,3*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:DZ+12,yaw:Math.PI},size:{}},meta)}

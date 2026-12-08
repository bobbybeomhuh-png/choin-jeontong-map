/* 수원 화성 방화수류정·용연·화홍문 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·화성성역의궤 그림을 보고 간추려 지음(배치·크기 어림).
   방화수류정(동북각루, 보물): 1794년 화성 동북 모서리 바위 언덕 위에 지은 누각. "꽃을 찾고 버들을 따라 노닌다"는 뜻. 감시하는 각루이면서 쉬는 정자.
   용연: 방화수류정 아래 둥근 못, 가운데 작은 섬에 버드나무. 달 뜨는 밤 풍경(용지대월)이 수원 팔경.
   화홍문(북수문): 수원천이 성 안으로 드나드는 일곱 칸 무지개 수문, 위에 누각. 물보라 풍경(화홍관창).
   성벽: 아래는 다듬은 큰 돌, 위에 벽돌 여장(총구 구멍). */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad,plantWillow,tamePineRoots} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildBanghwa(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1794);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 const PL=(f,rx,ry,c)=>{const t=new THREE.TextureLoader().load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;const m=new THREE.MeshStandardMaterial({map:t,color:c,roughness:.95});m.userData.fin='photo';return m};
 /* 배치: 수원천 x=-40(남북), 성벽 z=-10(동서) → x=8에서 남쪽으로 꺾임. 정자 (0,-10) 바위 위, 용연 (2,18) */
 const SX0=-40,WZ=-10,WX=8,PX=0,PZ=-10,PY=5.2,LX=2,LZ=18,LA=12,LB=8;
 const inPond=(x,z)=>((x-LX)/LA)**2+((z-LZ)/LB)**2;
 const H=(x,z)=>{let h=0;const ds=Math.abs(x-SX0);h=-2.2*(1-ss((ds-5)/3));const e=inPond(x,z);if(e<1.25)h=Math.min(h,-1.6*(1-ss((e-.8)/.45)));const isl=Math.hypot(x-LX-1.5,z-LZ);if(isl<3.4)h=Math.max(h,.25*(1-ss((isl-2.2)/1.2))-1.6*ss((isl-2.2)/1.2));/* 정자 바위 언덕 */const rk=Math.hypot((x-PX)/9,(z-PZ-2)/6);if(rk<1)h=Math.max(h,3.6*(1-ss(rk)));return h};
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=200+(r()*55|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(260,240,130,120);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[];const c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const ds=Math.abs(x-SX0);c.set(ds<5.5?'#6a6248':ds<7.5?'#9a9070':h<-.3?'#6a6248':Math.hypot((x-PX)/9,(z-PZ-2)/6)<.9?'#7a7a5e':'#74903e');col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;fastGround(m,H,[130,120]);G.add(m)}
 /* 물: 수원천 + 용연 */const WT=tex(256,256,(q,w,h)=>{q.fillStyle='#46706e';q.fillRect(0,0,w,h);for(let i=0;i<200;i++){q.strokeStyle=`rgba(220,240,240,${.03+r()*.07})`;q.lineWidth=1+r();const x=r()*w,y=r()*h;q.beginPath();q.moveTo(x,y);q.lineTo(x+12+r()*16,y);q.stroke()}},[4,40]);
 {const WM=new THREE.MeshStandardMaterial({map:WT,roughness:.08,metalness:.3,color:0x9ab8b8});const st=new THREE.Mesh(new THREE.PlaneGeometry(11,240),WM);st.rotation.x=-Math.PI/2;st.position.set(SX0,-1.0,0);G.add(st);
  const W2=WT.clone();W2.repeat.set(3,2);W2.needsUpdate=true;const pd=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshStandardMaterial({map:W2,roughness:.06,metalness:.3,color:0xa0c0bc}));pd.rotation.x=-Math.PI/2;pd.scale.set(LA*1.02,LB*1.02,1);pd.position.set(LX,-.55,LZ);G.add(pd);
  /* 용연 돌 테두리 */const em=PL('gidan.jpg',1,1,0xd8d2c6);const N=64;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,a2=(i+1)/N*Math.PI*2;const x1=LX+Math.cos(a)*LA*1.05,z1=LZ+Math.sin(a)*LB*1.05,x2=LX+Math.cos(a2)*LA*1.05,z2=LZ+Math.sin(a2)*LB*1.05;const L=Math.hypot(x2-x1,z2-z1);const b=new THREE.Mesh(new THREE.BoxGeometry(L+.05,.5,.5),em);b.position.set((x1+x2)/2,-.2,(z1+z2)/2);b.rotation.y=-Math.atan2(z2-z1,x2-x1);b.receiveShadow=true;G.add(b)}
  /* 막이: 물에는 못 들어감 */for(const z0 of[-120,-6.5])solids.push({x0:SX0-5.5,x1:SX0+5.5,y0:-4,y1:1.2,z0:z0,z1:z0===-120?-13.6:120});for(let i=0;i<7;i++){const t=(i/6-.5)*2;solids.push({cx:LX+t*LA*.78,cz:LZ,r:LB*Math.sqrt(1-t*t*.6)*.92,y0:-4,y1:.9})}}
 /* 성벽: 아래 큰 돌(실사 돌 결) + 위 벽돌 여장(총구) — 정자 자리·수문 자리는 비움 */
 const STN=PL('fortwall.jpg',1,1,0xe6dccb);STN.normalMap=new THREE.TextureLoader().load(new URL('../textures/photo/fortwall_n.jpg',import.meta.url).href);STN.normalMap.wrapS=STN.normalMap.wrapT=THREE.RepeatWrapping;STN.normalScale=new THREE.Vector2(1.3,1.3);
 const BRK=PL('brick.jpg',1,1,0xb8b4ac);const WH=5,WT2=4;
 const wallSeg=(x1,z1,x2,z2,out)=>{const L=Math.hypot(x2-x1,z2-z1);if(L<.5)return;const ang=Math.atan2(z2-z1,x2-x1);const cx=(x1+x2)/2,cz=(z1+z2)/2;const sm=STN.clone();sm.map=STN.map.clone();sm.map.repeat.set(L/3.2,WH/3.2);sm.map.needsUpdate=true;sm.normalMap=STN.normalMap.clone();sm.normalMap.repeat.copy(sm.map.repeat);sm.normalMap.needsUpdate=true;sm.userData.fin='photo';
  const w=new THREE.Mesh(new THREE.BoxGeometry(L,WH,WT2),sm);w.position.set(cx,WH/2-.4,cz);w.rotation.y=-ang;w.castShadow=w.receiveShadow=true;G.add(w);cam.push(w);
  /* 여장: 바깥쪽 가장자리, 3.2m 한 칸마다 총구 */const nx=-Math.sin(ang)*out,nz=Math.cos(ang)*out;const n=Math.max(1,Math.round(L/3.2));for(let k=0;k<n;k++){const t=(k+.5)/n;const px=x1+(x2-x1)*t+nx*(WT2/2-.3),pz=z1+(z2-z1)*t+nz*(WT2/2-.3);const bm=BRK.clone();bm.map=BRK.map.clone();bm.map.repeat.set(1,.5);bm.map.needsUpdate=true;bm.userData.fin='photo';const pr=new THREE.Mesh(new THREE.BoxGeometry(L/n-.32,1.25,.6),bm);pr.position.set(px,WH-.4+.62,pz);pr.rotation.y=-ang;pr.castShadow=true;G.add(pr);const cp=new THREE.Mesh(new THREE.BoxGeometry(L/n-.2,.14,.8),M(0x4a4c50));cp.position.set(px,WH-.4+1.3,pz);cp.rotation.y=-ang;G.add(cp);const hole=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.62),M(0x1a1816));hole.position.set(px,WH-.4+.55,pz);hole.rotation.y=-ang;G.add(hole)}
  const dx=Math.cos(ang),dz=Math.sin(ang);const pts=[[x1,z1],[x2,z2]];solids.push({x0:Math.min(x1,x2)-(Math.abs(dz)>.5?WT2/2:0),x1:Math.max(x1,x2)+(Math.abs(dz)>.5?WT2/2:0),y0:-3,y1:WH+2,z0:Math.min(z1,z2)-(Math.abs(dx)>.5?WT2/2:0),z1:Math.max(z1,z2)+(Math.abs(dx)>.5?WT2/2:0)})};
 wallSeg(-90,WZ,SX0-11.5,WZ,1);wallSeg(SX0+11.5,WZ,-22.4,WZ,1);wallSeg(-18.6,WZ,PX-5.6,WZ,1);/* 암문(성 안팎 드나드는 작은 문): 벽 틈 위 돌 이맛돌 */{const lt=new THREE.Mesh(new THREE.BoxGeometry(4.4,1.6,WT2),STN);lt.position.set(-20.5,WH-1.2,WZ);G.add(lt);cam.push(lt)}wallSeg(PX+5.6,WZ,WX,WZ,1);wallSeg(WX,WZ-2,WX,-110,1);
 /* 화홍문: 일곱 칸 무지개 수문(다듬은 돌) + 위 누각 */const GW=23,GH=4.4,GD=6;
 {const sh=new THREE.Shape();sh.moveTo(-GW/2,-1.6);sh.lineTo(GW/2,-1.6);sh.lineTo(GW/2,GH);sh.lineTo(-GW/2,GH);sh.lineTo(-GW/2,-1.6);const AW=1.15,SPC=GW/7;for(let i=0;i<7;i++){const cx=-GW/2+SPC*(i+.5);const ho=new THREE.Path();ho.moveTo(cx-AW,-1.2);ho.lineTo(cx+AW,-1.2);ho.lineTo(cx+AW,1.1);ho.absarc(cx,1.1,AW,0,Math.PI,false);ho.lineTo(cx-AW,-1.2);sh.holes.push(ho)}
  const eg=new THREE.ExtrudeGeometry(sh,{depth:GD,bevelEnabled:false});eg.translate(0,0,-GD/2);const gm=PL('gidan.jpg',.22,.22,0xe2dccf);const gate=new THREE.Mesh(eg,gm);gate.position.set(SX0,0,WZ);gate.castShadow=gate.receiveShadow=true;G.add(gate);cam.push(gate);
  /* 수문 앞 물 가르는 돌(물가름돌) */for(let i=1;i<7;i++){const cx=SX0-GW/2+GW/7*i;const w=new THREE.Mesh(new THREE.ConeGeometry(.55,1.4,4),gm);w.rotation.x=Math.PI/2;w.rotation.y=Math.PI/4;w.position.set(cx,-.6,WZ+GD/2+.6);G.add(w)}
  const dk=new THREE.Mesh(new THREE.BoxGeometry(GW,.3,GD),M(0x8a8478));dk.position.set(SX0,GH+.15,WZ);dk.receiveShadow=true;G.add(dk);cam.push(dk);
  solids.push({x0:SX0-GW/2,x1:SX0+GW/2,y0:-3,y1:GH-.05,z0:WZ-GD/2,z1:WZ+GD/2});
  if(!mini){const h=buildHall({x:SX0,z:WZ,ry:0,W:9.4,D:4.2,nx:3,nz:1,FY:GH+.3,PH:2.6,roof:'hip',name:'華虹門',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',stairs:'none',solids,light:false,roofScale:.95});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)})}}
 /* 방화수류정: 바위 언덕 위 돌 기단 + 十자 지붕 누각(본채 + 북쪽으로 내민 날개) */
 {const RT=PL('fortwall.jpg',1.2,1,0xcfc8bc);const VG=[0,1,2].map(s=>{const g=new THREE.IcosahedronGeometry(1,3);const pp=g.attributes.position;for(let k=0;k<pp.count;k++){const x=pp.getX(k),y=pp.getY(k),z=pp.getZ(k);const n=1+.16*Math.sin(x*5+z*3+s)+.1*Math.sin(y*8-x*4+s*2)+.05*Math.sin(z*13+y*11);pp.setXYZ(k,x*n,y*n,z*n*.7)}g.computeVertexNormals();return g});
  /* 언덕 북쪽 바위 */for(let i=0;i<22;i++){const a=-Math.PI*.05-r()*Math.PI*.9;const rx=PX+Math.cos(a)*(5+r()*4),rz=PZ+2+Math.sin(-a)*(3.5+r()*3.5);const k=1+r()*1.4;const m=new THREE.Mesh(VG[i%3],RT);m.position.set(rx,H(rx,rz)+k*.3,rz);m.scale.set(k*1.3,k,k);m.rotation.y=r()*6;m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m)}
  const bm=STN.clone();bm.map=STN.map.clone();bm.map.repeat.set(3,1.8);bm.map.needsUpdate=true;bm.normalMap=STN.normalMap.clone();bm.normalMap.repeat.set(3,1.8);bm.normalMap.needsUpdate=true;bm.userData.fin='photo';
  const base=new THREE.Mesh(new THREE.BoxGeometry(11.2,PY,9.6),bm);base.position.set(PX,PY/2,PZ+.6);base.castShadow=base.receiveShadow=true;G.add(base);cam.push(base);
  const ed=new THREE.Mesh(new THREE.BoxGeometry(11.5,.22,9.9),PL('gidan.jpg',3,2,0xd8d2c6));ed.position.set(PX,PY+.05,PZ+.6);G.add(ed);cam.push(ed);
  /* 기단 위 낮은 벽돌 담(가장자리) 앞뒤 */for(const sx of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(.4,.7,9.4),BRK);w.position.set(PX+sx*5.5,PY+.45,PZ+.6);G.add(w)}
  /* 기단 위 바닥 막이(가장자리 떨어짐 방지) */solids.push({x0:PX-5.8,x1:PX-5.2,y0:PY-1,y1:PY+2,z0:PZ-4.3,z1:PZ+5.5},{x0:PX+5.2,x1:PX+5.8,y0:PY-1,y1:PY+2,z0:PZ-4.3,z1:PZ+5.5},{x0:PX-5.8,x1:PX+5.8,y0:PY-1,y1:PY+2,z0:PZ+5.1,z1:PZ+5.6});
  /* 기단 몸통 막이(계단 자리 빼고) */solids.push({x0:PX-5.6,x1:PX-1.6,y0:-3,y1:PY-.3,z0:PZ-4.2,z1:PZ+5.4},{x0:PX+1.6,x1:PX+5.6,y0:-3,y1:PY-.3,z0:PZ-4.2,z1:PZ+5.4},{x0:PX-1.6,x1:PX+1.6,y0:-3,y1:PY-.3,z0:PZ-1.4,z1:PZ+5.4});
  if(!mini){const h1=buildHall({x:PX,z:PZ-.4,ry:0,W:7.6,D:4.2,nx:3,nz:1,FY:PY+.25,PH:2.7,roof:'hip',name:'訪花隨柳亭',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',stairs:'none',solids,light:false,roofScale:1});G.add(h1.group);h1.group.traverse(e=>{if(e.isMesh)cam.push(e)});
   const h2=buildHall({x:PX,z:PZ+2.9,ry:Math.PI/2,W:4.2,D:3.4,nx:1,nz:1,FY:PY+.25,PH:2.7,roof:'hip',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',stairs:'none',solids,light:false,roofScale:.85});G.add(h2.group);h2.group.traverse(e=>{if(e.isMesh)cam.push(e)})}
  /* 성 안쪽(남) 돌계단 */const sm=PL('gidan.jpg',1,.25,0xd8d2c6);for(let i=0;i<14;i++){const y=(i+1)*PY/14;const s=new THREE.Mesh(new THREE.BoxGeometry(3,y,.62),sm);s.position.set(PX,y/2,PZ-4.2-(13-i)*.6-.31);s.castShadow=s.receiveShadow=true;G.add(s)}}
 /* 나무: 용연 둘레·섬 버드나무, 성 안 소나무, 둘레 활엽수 */
 if(!mini){const WL=[[LX+1.5,.2,LZ,1.05]];for(let i=0;i<9;i++){const a=i/9*Math.PI*2+.3;const x=LX+Math.cos(a)*(LA+3.2),z=LZ+Math.sin(a)*(LB+3.2);if(z<LZ-LB+1&&Math.abs(x-PX)<9)continue;WL.push([x,H(x,z),z,.9+r()*.25])}for(const z of[-40,-25,10,25,40,55])for(const sd of[-1,1])WL.push([SX0+sd*9,H(SX0+sd*9,z),z,.85+r()*.2]);plantWillow(G,WL,{solids,seed:1794,n:260})}
 const P=[],TL=[];const clear=(x,z)=>Math.abs(x-SX0)<10||inPond(x,z)<1.8||Math.abs(z-WZ)<6||(Math.abs(x-WX)<6&&z<WZ)||Math.hypot(x-PX,z-PZ)<12||Math.hypot(x+16,z-36)<8;
 for(let i=0;i<1400&&(P.length<40||TL.length<70);i++){const x=-110+r()*220,z=-100+r()*200;if(clear(x,z))continue;if(P.some(([a,b])=>Math.hypot(x-a,z-b)<5)||TL.some(t=>Math.hypot(x-t[0],z-t[2])<5))continue;if(z<WZ&&P.length<40)P.push([x,z,8+r()*4]);else if(z>WZ&&TL.length<70)TL.push([x,H(x,z)-.2,z,r()*6,1.1+r()*.6,[0x4c6a2e,0x557034,0x5e7a38][(r()*3)|0]])}
 if(!mini){new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const [x,z,h] of P){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});plantBroad(G,TL)}
 for(const [x,z] of P)solids.push({cx:x,cz:z,r:.45,y0:-1,y1:9});for(const t of TL)solids.push({cx:t[0],cz:t[2],r:.5,y0:-1,y1:6});
 /* 볼거리 */
 sp(PX+7.4,PZ+9.5,2.6,'방화수류정','화성 동북 모서리 바위 언덕 위 누각이에요(1794, 보물). 적을 살피는 각루이면서, 꽃을 찾고 버들을 따라 노니는 정자라는 이름처럼 쉬는 곳이었어요. 성 안쪽 돌계단으로 올라가 보세요.');
 sp(LX-8,LZ+9.2,2.6,'용연','방화수류정 아래 둥근 못이에요. 가운데 섬에 버드나무가 있어요. 용연 위로 달이 뜨는 밤 풍경이 수원 팔경이에요.');
 sp(SX0+8.6,WZ+8,2.6,'화홍문','수원천이 성 안으로 흘러드는 일곱 칸 무지개 수문이에요. 비 온 뒤 물이 수문을 빠져나가며 물보라가 이는 풍경이 이름났어요.');
 sp(PX,PZ-14.5,2.2,'성벽 여장','성벽 위 벽돌 담이에요. 구멍(총안)으로 밖을 살피고 총을 쐈어요. 화성은 돌과 벽돌을 함께 써서 쌓은 성이에요.');
 if(!mini&&!opts.noRing)ringHills(G,{cx:0,cz:0,ax:128,az:118,rise:.4,hmax:30,dir:{x:0,z:1},dirAmp:.8,seed:1794,trees:2400,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 const onBase=(x,z)=>Math.abs(x-PX)<5.6&&z>PZ-4.2&&z<PZ+5.4;const onStair=(x,z)=>Math.abs(x-PX)<1.5&&z<=PZ-4.2&&z>PZ-4.2-14*.6;const onGate=(x,z)=>Math.abs(x-SX0)<GW/2&&Math.abs(z-WZ)<GD/2;
 const baseAt=(x,z)=>onBase(x,z)?PY+.2:onStair(x,z)?Math.ceil((PZ-4.2-z)>0?(14-(PZ-4.2-z)/.6):14)*PY/14:onGate(x,z)?GH+.3:H(x,z);
 const meta={quest:{t:'방화수류정 오르기',d:'용연 둘레를 걷고, 화홍문 일곱 칸 수문을 본 뒤, 성 안쪽 돌계단으로 방화수류정에 올라 보세요.',steps:[['용연','용연'],['화홍문','화홍문'],['성벽 여장','성벽 여장'],['방화수류정','방화수류정']]},
  title:'수원 방화수류정',hint:'용연 못가에서 바위 언덕 위 방화수류정을 올려다보세요. 서쪽에는 수원천 위 일곱 칸 수문 화홍문이 있어요. 성 안쪽 돌계단으로 누각에 오를 수 있어요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-2.4,sign:{x:-20,z:38,y:0,lines:['수원 화성 방화수류정','세계유산 · 보물','용연 · 화홍문','간추려 지음']}},
  npc:[['science',[[-12,40],[-8,40],[-8,34],[-12,34]]]],bounds:[-110,110,-100,100],level:P=>P.y>PY-.5&&onBase(P.x,P.z)?'방화수류정':P.z<WZ?'화성 안':inPond(P.x,P.z)<3?'용연':'화홍문 둘레',camCap:()=>Infinity,baseAt,
  mini:{S:1,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#74903e';g.fillRect(0,0,300,300);g.fillStyle='#46706e';g.fillRect(X(SX0-5.5),0,11*S,300);g.beginPath();g.ellipse(X(LX),Z(LZ),LA*S,LB*S,0,0,7);g.fill();g.fillStyle='#9a9488';g.fillRect(0,Z(WZ)-2*S,X(WX),4*S);g.fillRect(X(WX)-2*S,Z(WZ),4*S,300);g.fillStyle='#8a3a26';g.fillRect(X(PX)-4*S,Z(PZ)-3*S,8*S,7*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:-14,z:40,y:0,yaw:2.85},size:{}},meta)}

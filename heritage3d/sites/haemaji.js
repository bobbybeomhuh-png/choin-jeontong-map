/* 영덕 해맞이공원·풍력발전단지 마당(2026-12-09 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   동해 바닷가 절벽 위 공원. 대게 집게발이 해를 움켜쥔 모양의 창포말 등대(높이 약 18m), 절벽 끝 나무 전망 데크.
   뒤 능선에는 커다란 바람개비 같은 풍력발전기 24기(여기엔 9기)(높이 약 80m, 날개 길이 약 40m)가 돌아감.
   놀이(새 방식): 바람 불기 — 단추를 누르면 바람이 세져 날개가 빨리 돔. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
export function buildHaemaji(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1998);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 /* 땅: 절벽 위 평지(y=0, z>-6) → 절벽 아래 바위 해안(y=-16) → 바다. 뒤(+z)는 능선으로 오름 */const CY=-16,EZ=-6;
 const H=(x,z)=>{const edge=EZ+2*Math.sin(x*.06)+1.2*Math.sin(x*.17);if(z<edge-3)return CY+Math.max(0,(z-(edge-14))*.25);if(z<edge)return CY+(z-(edge-3))/3*(-CY)*.98+(r0(x,z));if(z>60)return Math.min(60,(z-60)*.34)+6*Math.sin(x*.018)*Math.min(1,(z-60)/80);return 0};function r0(x,z){return .4*Math.sin(x*1.3+z*.7)}
 {const g=new THREE.PlaneGeometry(520,440,260,240);g.rotateX(-Math.PI/2);g.translate(0,0,100);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);if(y<-1.5&&y>CY+.5)c.set('#6e665a').offsetHSL(0,0,(r()-.5)*.08);else if(y<=CY+.5)c.set('#7a7266').offsetHSL(0,0,(r()-.5)*.06);else c.set(z>60?'#6a8240':'#78944a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(1800,900),M(0x2e6a88,{roughness:.1,metalness:.3,transparent:true,opacity:.93}));w.rotation.x=-Math.PI/2;w.position.set(0,CY+.4,-470);G.add(w)}
 /* 해안 바위 */{const RM=M(0x5a554e,{roughness:1});for(let i=0;i<90;i++){const x=-120+r()*240,z=-24-r()*10;const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.8+r()*2,0),RM);s.position.set(x,CY+.2,z);s.scale.y=.6;s.rotation.set(r()*3,r()*3,0);G.add(s)}}
 /* 절벽 끝 난간·전망 데크 */const WD=M(0x8a6a48),RL=M(0x6a4e34);{for(let x=-90;x<=90;x+=2.4){const z=EZ+2*Math.sin(x*.06)+1.2*Math.sin(x*.17)+2.6;const p=new THREE.Mesh(new THREE.BoxGeometry(.12,1,.12),RL);p.position.set(x,.5,z);G.add(p);const x2=x+2.4,z2=EZ+2*Math.sin(x2*.06)+1.2*Math.sin(x2*.17)+2.6;const t=new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(2.4,z2-z),.08,.08),RL);t.position.set(x+1.2,1,(z+z2)/2);t.rotation.y=-Math.atan2(z2-z,2.4);G.add(t);solids.push({x0:x-.2,x1:x+2.6,z0:Math.min(z,z2)-.3,z1:Math.max(z,z2)+.3,y0:-5,y1:4})}
  const dk=new THREE.Mesh(new THREE.BoxGeometry(14,.2,7),WD);dk.position.set(-20,.12,EZ+7);dk.receiveShadow=true;G.add(dk)}
 /* 창포말 등대: 흰 탑 + 붉은 대게 집게발 두 개가 해(공)를 움켜쥠 */const LX=16,LZ=6;{const T=new THREE.Group();T.position.set(LX,0,LZ);G.add(T);const W=M(0xf4f2ec,{roughness:.5}),RD=M(0xc8402a,{roughness:.5});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.8,1.2,24),M(0x9a948a));base.position.y=.6;T.add(base);const tw=new THREE.Mesh(new THREE.CylinderGeometry(1.5,2.2,12,24),W);tw.position.y=7.2;tw.castShadow=true;T.add(tw);cam.push(tw);
  const gal=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,.3,24),W);gal.position.y=13.3;T.add(gal);const lan=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,1.6,16),M(0xcfe4ec,{roughness:.1,metalness:.3,transparent:true,opacity:.75}));lan.position.y=14.3;T.add(lan);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(1.25,24,16),M(0xe86a2a,{emissive:0x8a2a08,emissiveIntensity:.5}));sun.position.y=17.6;T.add(sun);
  /* 집게발: 마디 셋(굽은 관) + 끝 집게 */for(const s of[-1,1]){const g=new THREE.Group();g.position.y=13.4;g.rotation.y=s>0?0:Math.PI;T.add(g);const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector3(1.4+2.2*Math.sin(t*1.9),t*4.8,0))}const cv=new THREE.CatmullRomCurve3(pts);const tb=new THREE.Mesh(new THREE.TubeGeometry(cv,24,.42,12,false),RD);tb.castShadow=true;g.add(tb);
   const tip=new THREE.Mesh(new THREE.ConeGeometry(.42,1.6,12),RD);tip.position.set(1.4+2.2*Math.sin(1.9),5.2,0);tip.rotation.z=1.3;g.add(tip);for(let i=1;i<10;i+=3){const sp=new THREE.Mesh(new THREE.ConeGeometry(.09,.35,6),RD);const p=cv.getPoint(i/10);sp.position.copy(p).add(new THREE.Vector3(.4,0,0));sp.rotation.z=-1.2;g.add(sp)}}
  solids.push({cx:LX,cz:LZ,r:3.9,y0:-5,y1:20})}
 /* 풍력발전기(뒤 능선) */const TUR=[];{const WM=M(0xf0f0ee,{roughness:.4});const bladeG=new THREE.BoxGeometry(1.6,40,.35);bladeG.translate(0,20,0);{const p=bladeG.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setX(i,p.getX(i)*(1-y/48))}bladeG.computeVertexNormals()}
  for(let i=0;i<9;i++){const x=-200+i*50+(r()-.5)*8,z=230+Math.sin(i*.9)*18;const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);G.add(g);const tw=new THREE.Mesh(new THREE.CylinderGeometry(1.3,2.1,80,14),WM);tw.position.y=40;g.add(tw);const nc=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.8,7),WM);nc.position.set(0,81,-1.2);g.add(nc);
   const hub=new THREE.Group();hub.position.set(0,81,-5);g.add(hub);const hb=new THREE.Mesh(new THREE.SphereGeometry(1.3,12,10),WM);hb.scale.z=1.4;hub.add(hb);for(let k=0;k<3;k++){const b=new THREE.Mesh(bladeG,WM);b.rotation.z=k*Math.PI*2/3;hub.add(b)}hub.rotation.z=r()*6;TUR.push(hub)}}
 /* 해송·꽃밭 */if(!mini){try{plantBroad(G,[[-40,0,20,.9,4,0x34502a],[40,0,26,.9,4.2,0x3c5a2e],[-62,0,8,.9,4,0x34502a],[62,0,14,.9,4,0x3c5a2e],[-14,0,34,.8,3.6,0x34502a]],{solids})}catch(e){}
  const fi=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,6,4),M(0xffffff,{roughness:.7}),1600);const m4=new THREE.Matrix4(),c=new THREE.Color();for(let i=0;i<1600;i++){const x=-60+r()*40,z=12+r()*22;m4.makeTranslation(x,.25+r()*.15,z);fi.setMatrixAt(i,m4);c.set([0xe8c040,0xd84a6a,0xf0f0f0,0x9a6ad8][(r()*4)|0]);fi.setColorAt(i,c)}G.add(fi)}
 /* 바람 불기 */let boost=0,boostT=0;window.__HMJWIND=()=>{boost=1;boostT=0;try{window.__H3.ctx().say('후우! 바람이 세졌어요.',3)}catch(e){}};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);let w=.55;if(boost){boostT+=dt;w=.55+2.2*Math.sin(Math.min(1,boostT/6)*Math.PI);if(boostT>6){boost=0;try{window.__H3.ctx().say('바람이 전기가 됐어요!',3);window.__H3.ctx().done('haemaji_wind',100,'바람 불기')}catch(e){}}}for(const h of TUR)h.rotation.z+=w*dt};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(LX-6,LZ+6,2.6,'창포말 등대','대게 집게발이 해를 움켜쥔 모양 등대예요.');
 sp(-20,EZ+9,2.4,'해맞이 데크','동해 바다에서 해가 뜨는 걸 보는 곳이에요.');
 sp(0,40,2.6,'풍력발전기','바람으로 날개를 돌려 전기를 만들어요.');
 sp(40,40,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'대게 껍데기',h:'영덕 바다의 대게 다리 껍데기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.02,.025,.16,8),M(0xc8502a)))})},
  {n:'그물추',h:'고기잡이 그물에 달던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.04,.02,6,12),M(0x7a7266)))})},
  {n:'옹기 조각',h:'바닷가 마을 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__HMJDIG=()=>{window.__DETECT&&window.__DETECT({key:'haemaji_dig',title:'해맞이공원 발굴 탐지',emoji:'⛏️',bg:'#1e2228',count:4,TL:150,cand:[[40,40],[48,32],[34,48],[54,44],[30,30],[46,52]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'영덕은 대게와 해돋이로 이름난 곳이에요.'})};
 const meta={quest:{t:'해맞이 길',d:'등대에서 풍력발전기까지.',steps:[['창포말 등대','창포말 등대'],['해맞이 데크','해맞이 데크'],['풍력발전기','풍력발전기']]},
  title:'영덕 해맞이공원',hint:'절벽 위 등대와 뒤 언덕 바람개비를 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-30,noGrass:true,sign:{x:6,z:52,lines:['영덕 해맞이공원','창포말 등대와 풍력발전단지']}},
  npc:[['science',[[-4,52],[-2,52],[-2,56],[-4,56]]]],bounds:[-90,90,-2,80],level:()=>'해맞이공원',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.max(0,H(x,z)),
  mini:{S:1.4,ox:0,oz:20,draw(g,X,Z,S){g.fillStyle='#78944a';g.fillRect(0,0,300,300);g.fillStyle='#2e6a88';g.fillRect(0,0,300,Z(EZ));g.fillStyle='#c8402a';g.beginPath();g.arc(X(LX),Z(LZ),5,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:54,yaw:Math.PI},size:{}},meta)}

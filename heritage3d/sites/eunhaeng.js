/* 홍천 은행나무숲 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   한 사람이 아내의 병이 낫길 바라며 30년 넘게 가꾼 은행나무 약 2,000그루 숲(10월 한 달만 열림). 줄 맞춰 선 키 큰 은행나무,
   땅을 덮은 노란 잎 카펫, 숲 사이 작은 개울과 오두막. 놀이(새 방식): 나무 흔들기 — 노란 잎비가 쏟아짐. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {ringHills} from './ridgekit.js';
import {leafCloudGeo,leafMat} from './treekit.js';
export function buildEunhaeng(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1985);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o));
 /* 땅: 노란 잎 카펫 + 흙길 */const PATH=(x,z)=>Math.abs(x-3*Math.sin(z*.05))<1.6||Math.abs(z-6-2*Math.sin(x*.06))<1.4;
 {const g=new THREE.PlaneGeometry(260,260,180,180);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);if(PATH(x,z))c.set('#a8925a');else c.set(r()<.5?'#e0b830':'#d4a828').offsetHSL(.01*(r()-.5),0,(r()-.5)*.08);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 떨어진 잎(납작 조각) */if(!mini){const N=16000;const lg=new THREE.CircleGeometry(.1,5,0,Math.PI);lg.rotateX(-Math.PI/2);const im=new THREE.InstancedMesh(lg,M(0xffffff,{side:THREE.DoubleSide}),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();for(let i=0;i<N;i++){const x=-60+r()*120,z=-60+r()*120;q.setFromEuler(new THREE.Euler((r()-.5)*.4,r()*6,(r()-.5)*.4));m4.compose(new THREE.Vector3(x,.03+r()*.02,z),q,new THREE.Vector3(1,1,1));im.setMatrixAt(i,m4);c.set(r()<.6?'#f0c838':'#e0a020').offsetHSL(0,0,(r()-.5)*.1);im.setColorAt(i,c)}im.receiveShadow=true;G.add(im)}
 /* 은행나무: 곧은 줄기 + 위로 갈수록 좁아지는 노란 잎 뭉치(인스턴스) */const TREES=[];for(let ix=-9;ix<=9;ix++)for(let iz=-9;iz<=9;iz++){const x=ix*6.2+(r()-.5)*1.2,z=iz*6.2+(r()-.5)*1.2;if(PATH(x,z)||Math.abs(x-3*Math.sin(z*.05))<3.2||Math.abs(z-6-2*Math.sin(x*.06))<3)continue;if(Math.hypot(x-18,z+20)<9)continue;if(Math.hypot(x+16,z+6)<6)continue;TREES.push([x,z,13+r()*6])}
 {const n=TREES.length;const trG=new THREE.CylinderGeometry(.22,.42,1,8);trG.translate(0,.5,0);const tr=new THREE.InstancedMesh(trG,M(0x5a4a3a),n);const blG=leafCloudGeo(110,1.05);/* 잎 결 있는 잎 뭉치(회색 결)에 노란 인스턴스 색 */const LV=[[.4,2.1,1],[.55,1.9,.86],[.7,1.5,.72],[.84,1.05,.62],[.95,.6,.5]];const bl=new THREE.InstancedMesh(blG,(()=>{const m=leafMat().clone();m.color.setRGB(1.25,1.12,.9);m.emissive=new THREE.Color(0x5a3c00);m.emissiveIntensity=.55;return m})(),n*LV.length);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let k=0;
  TREES.forEach(([x,z,h],i)=>{m4.compose(new THREE.Vector3(x,0,z),q.identity(),new THREE.Vector3(1,h*.92,1));tr.setMatrixAt(i,m4);for(const[fy,rad,sy]of LV){const s=rad*(.9+r()*.25)*h/16;q.setFromEuler(new THREE.Euler(0,r()*6,0));m4.compose(new THREE.Vector3(x+(r()-.5)*.5,h*fy,z+(r()-.5)*.5),q,new THREE.Vector3(s,s*1.15,s));bl.setMatrixAt(k,m4);c.set(r()<.5?'#ffd000':'#ffbf10').offsetHSL(.01*(r()-.5),0,(r()-.5)*.08);bl.setColorAt(k,c);k++}solids.push({cx:x,cz:z,r:.5,y0:-1,y1:30})});
  tr.castShadow=true;bl.castShadow=true;bl.receiveShadow=true;G.add(tr);G.add(bl)}
 /* 개울 + 나무다리 */{const pts=[];for(let i=0;i<=40;i++){const z=-80+i*4;pts.push([18+6*Math.sin(z*.05),z])}const wm=M(0x5a7a7a,{roughness:.08,metalness:.35});for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1];const L=Math.hypot(c-a,d-b);const s=new THREE.Mesh(new THREE.PlaneGeometry(3,L+.4),wm);s.rotation.x=-Math.PI/2;s.rotation.z=-Math.atan2(c-a,d-b);s.position.set((a+c)/2,.05,(b+d)/2);G.add(s)}}
 /* 오두막(숲 주인의 집) */{const OX=18,OZ=-20;const h=new THREE.Group();h.position.set(OX+6,0,OZ);G.add(h);const w=new THREE.Mesh(new THREE.BoxGeometry(7,3,5),M(0x8a6a48));w.position.y=1.5;h.add(w);for(const s of[-1,1]){const rf=new THREE.Mesh(new THREE.BoxGeometry(7.6,.2,3.4),M(0x5a4a3e));rf.position.set(0,3.9,s*1.4);rf.rotation.x=s*.6;h.add(rf)}const dr=new THREE.Mesh(new THREE.BoxGeometry(1,2,.1),M(0x4a3a2a));dr.position.set(0,1,2.55);h.add(dr);solids.push({x0:OX+2.4,x1:OX+9.6,z0:OZ-2.7,z1:OZ+2.7,y0:-1,y1:5})}
 /* 쉼 의자 */{const BM=M(0x8a6a48);const b=new THREE.Mesh(new THREE.BoxGeometry(2,.12,.5),BM);b.position.set(-16,.45,-6);G.add(b);for(const sx of[-.8,.8]){const l=new THREE.Mesh(new THREE.BoxGeometry(.1,.45,.4),BM);l.position.set(-16+sx,.22,-6);G.add(l)}}
 ringHills(G,{cx:0,cz:0,ax:90,az:90,rise:.4,hmax:46,dir:{x:0,z:-1},dirAmp:1.3,seed:1985,trees:3600,treeCols:[0x8a6a2a,0x9a5a22,0x6a5a2a,0x4a5a2a],lo:0x7a6a3a,block:true,solids});
 /* 나무 흔들기: 노란 잎비 */const FALL=[];const fm=new THREE.MeshStandardMaterial({color:0xf0c030,side:THREE.DoubleSide,roughness:.8});const fg=new THREE.CircleGeometry(.12,5,0,Math.PI);for(let i=0;i<500;i++){const l=new THREE.Mesh(fg,fm);l.visible=false;G.add(l);FALL.push(l)}let shake=0;
 window.__GKSHAKE=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;shake=8;for(const l of FALL){l.visible=true;l.position.set(P.x+(r()-.5)*18,6+r()*12,P.z+(r()-.5)*18);l.userData={v:.8+r()*.9,s:r()*6,w:1+r()*2};l.rotation.set(r()*6,r()*6,r()*6)}try{window.__H3.ctx().say('와아, 노란 잎비예요!',4)}catch(e){}};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(shake<=0)return;shake-=dt;const t=performance.now()*.001;for(const l of FALL){if(!l.visible)continue;const u=l.userData;l.position.y-=u.v*dt*2;l.position.x+=Math.sin(t*u.w+u.s)*dt*1.2;l.rotation.x+=dt*u.w;l.rotation.z+=dt*u.w*.7;if(l.position.y<.05){l.position.y=.05;l.rotation.set(-Math.PI/2,0,u.s)}}if(shake<=0){try{window.__H3.ctx().done('eunhaeng_shake',100,'잎비 맞기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,20,2.6,'은행나무숲','한 사람이 30년 넘게 가꾼 노란 숲이에요.');
 sp(18,-12,2.4,'숲 오두막','숲을 가꾼 주인이 머물던 집이에요.');
 sp(-16,-3,2.2,'쉼 의자','노란 잎 위에 앉아 쉬어 가요.');
 sp(-6,46,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'은행 열매',h:'노랗게 익은 은행 열매예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),M(0xd8b848)))})},
  {n:'호미',h:'나무를 가꾸던 작은 호미예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.02,.06),M(0x4a4440,{metalness:.5})))})},
  {n:'옹기 조각',h:'산골 부엌 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__GKDIG=()=>{window.__DETECT&&window.__DETECT({key:'eunhaeng_dig',title:'은행나무숲 발굴 탐지',emoji:'⛏️',bg:'#2a2618',count:4,TL:150,cand:[[-6,46],[4,50],[-12,52],[8,44],[-2,56],[12,54]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'은행나무숲은 한 사람의 정성으로 자란 숲이에요.'})};
 const meta={quest:{t:'노란 숲 걷기',d:'숲길에서 오두막까지.',steps:[['은행나무숲','은행나무숲'],['쉼 의자','쉼 의자'],['숲 오두막','숲 오두막']]},
  title:'홍천 은행나무숲',hint:'노란 잎 깔린 숲길을 걸으며 나무를 흔들어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:6,z:60,lines:['홍천 은행나무숲','노란 잎 카펫이 깔린 숲']}},
  npc:[['science',[[-4,60],[-2,60],[-2,64],[-4,64]]]],bounds:[-62,62,-62,66],level:()=>'은행나무숲',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  mini:{S:2.2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#e0b830';g.fillRect(0,0,300,300);g.fillStyle='#a8925a';g.fillRect(X(-1.6),0,3.2*S,300);g.fillRect(0,Z(7.4),300,2.8*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:62,yaw:Math.PI},size:{}},meta)}

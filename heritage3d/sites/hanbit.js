/* 대전 엑스포과학공원 한빛탑(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1993 대전 엑스포의 상징탑. 높이 93m, 가운데 기둥을 세 갈래 흰 날개가 감싸며 올라가고 위쪽에 전망대, 끝에 바늘탑.
   탑 앞 한빛광장과 물을 뿜는 음악분수, 곁으로 흐르는 갑천.
   놀이(새 방식): 음악분수 — 물줄기가 박자에 맞춰 물결치듯 솟고 빛깔이 바뀜. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildHanbit(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1993);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o));
 const RZ=60;/* 갑천 */const H=(x,z)=>{if(z>RZ-8&&z<RZ+8)return -1.6+Math.max(0,Math.abs(z-RZ)-6)*.8;return 0};
 {const g=new THREE.PlaneGeometry(260,260,130,130);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));const pave=Math.abs(x)<30&&z>-26&&z<46;c.set(pave?(r()<.5?'#c4bcb0':'#b8b0a2'):(r()<.5?'#6e8a3e':'#648236')).offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(260,13),new THREE.MeshStandardMaterial({color:0x5a7a88,roughness:.08,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,-.9,RZ);G.add(w)}
 /* 광장 무늬 */{const LM=M(0x9a9286);for(let i=0;i<4;i++){const ring=new THREE.Mesh(new THREE.RingGeometry(12+i*5,12.4+i*5,64),LM);ring.rotation.x=-Math.PI/2;ring.position.set(0,.02,-6);G.add(ring)}}
 /* 한빛탑 */const TX=0,TZ=-6;const TW=new THREE.Group();TW.position.set(TX,0,TZ);G.add(TW);{const W=M(0xf0f0ec,{roughness:.45}),S=M(0xb8c0c8,{metalness:.7,roughness:.25}),GL=new THREE.MeshStandardMaterial({color:0x3a5a6a,roughness:.05,metalness:.8});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(9,10,4,48),M(0xd8d4cc));base.position.y=2;base.castShadow=true;base.receiveShadow=true;TW.add(base);const bg=new THREE.Mesh(new THREE.CylinderGeometry(9.05,10.05,2.4,48,1,true),GL);bg.position.y=2;TW.add(bg);
  const core=new THREE.Mesh(new THREE.CylinderGeometry(1.6,3.2,70,24),W);core.position.y=4+35;core.castShadow=true;TW.add(core);
  /* 세 날개: 비틀리며 올라감 */for(let k=0;k<3;k++){const pts=[];const N=28;for(let i=0;i<=N;i++){const t=i/N;pts.push(t)}const g=new THREE.BufferGeometry();const V=[];const w0=6.2,w1=1.6;for(let i=0;i<N;i++){for(const[t0,t1]of[[i/N,(i+1)/N]]){const q=(t,o)=>{const a=k*Math.PI*2/3+t*.9;const R=(w0+(w1-w0)*t)*o+(1-o)*(1.2+(1-t)*1.6);return[Math.cos(a)*R,4+t*62,Math.sin(a)*R]};const a0=q(t0,0),a1=q(t0,1),b0=q(t1,0),b1=q(t1,1);V.push(...a0,...a1,...b1,...a0,...b1,...b0)}}g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.computeVertexNormals();const fin=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0xf4f4f0,roughness:.4,side:THREE.DoubleSide}));fin.castShadow=true;TW.add(fin);const edge=[];for(let i=0;i<=N;i++){const t=i/N;const a=k*Math.PI*2/3+t*.9;const R=w0+(w1-w0)*t;edge.push(new THREE.Vector3(Math.cos(a)*R,4+t*62,Math.sin(a)*R))}TW.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge),60,.18,6),S))}
  /* 전망대(약 43m) */const ob=new THREE.Mesh(new THREE.CylinderGeometry(4.2,3.4,5,32),S);ob.position.y=45;ob.castShadow=true;TW.add(ob);const ow=new THREE.Mesh(new THREE.CylinderGeometry(4.25,3.6,3,32,1,true),GL);ow.position.y=45.4;TW.add(ow);const oc=new THREE.Mesh(new THREE.CylinderGeometry(3.2,4.2,1,32),W);oc.position.y=48;TW.add(oc);
  /* 꼭대기 공 + 바늘 */const top=new THREE.Mesh(new THREE.SphereGeometry(2.2,24,16),S);top.position.y=74.5;TW.add(top);const nd=new THREE.Mesh(new THREE.CylinderGeometry(.06,.5,19,10),S);nd.position.y=74.5+9.5;TW.add(nd);const lt=new THREE.Mesh(new THREE.SphereGeometry(.35,10,8),new THREE.MeshBasicMaterial({color:0xff4040}));lt.position.y=93.2;TW.add(lt)}
 solids.push({cx:TX,cz:TZ,r:10.2,y0:0,y1:95});
 /* 음악분수 */const FX=0,FZ=24,FW=36,FD=12;{const rim=M(0xa8a298);for(const[x,z,w,d]of[[0,-FD/2,FW+1,.8],[0,FD/2,FW+1,.8],[-FW/2,0,.8,FD],[FW/2,0,.8,FD]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.6,d),rim);b.position.set(FX+x,.3,FZ+z);b.castShadow=true;G.add(b)}const wt=new THREE.Mesh(new THREE.PlaneGeometry(FW,FD),new THREE.MeshStandardMaterial({color:0x4a7a8e,roughness:.05,metalness:.35}));wt.rotation.x=-Math.PI/2;wt.position.set(FX,.4,FZ);G.add(wt);solids.push({x0:FX-FW/2-.4,x1:FX+FW/2+.4,y0:0,y1:.6,z0:FZ-FD/2-.4,z1:FZ+FD/2+.4})}
 const JT=(()=>{const c=document.createElement('canvas');c.width=32;c.height=128;const q=c.getContext('2d');const g=q.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.25,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,.95)');q.fillStyle=g;q.fillRect(0,0,32,128);for(let i=0;i<40;i++){q.fillStyle='rgba(255,255,255,.5)';q.fillRect(Math.random()*32,Math.random()*128,1,6)}const t=new THREE.CanvasTexture(c);return t})();
 const JETS=[];{const jg=new THREE.CylinderGeometry(.1,.1,1,8,1,true);jg.translate(0,.5,0);const spg=new THREE.SphereGeometry(.5,10,6,0,Math.PI*2,0,Math.PI/2);spg.scale(1,.7,1);spg.rotateX(Math.PI);for(let i=0;i<17;i++)for(let j=0;j<3;j++){const m=new THREE.MeshStandardMaterial({map:JT,color:0xffffff,transparent:true,opacity:.85,depthWrite:false,emissive:0xffffff,emissiveIntensity:.15,side:THREE.DoubleSide});const jm=new THREE.Mesh(jg,m);const x=FX-16+i*2,z=FZ-3.5+j*3.5;jm.position.set(x,.4,z);G.add(jm);const sm=new THREE.Mesh(spg,new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.45,depthWrite:false,emissive:0xffffff,emissiveIntensity:.2,side:THREE.DoubleSide}));sm.position.set(x,.4,z);sm.visible=false;G.add(sm);JETS.push({m:jm,s:sm,i,j})}}
 const PAL=[0xffffff,0x6ab0ff,0xff6ab0,0x7aff9a,0xffd060,0xb07aff];let st=0,T0=0,HOLD=0;const tc=new THREE.Color();
 window.__HBTFOUNT=(off,hold)=>{HOLD=+hold||0;try{window.__H3.ctx().say('음악에 맞춰 분수가 춤을 춰요…',3)}catch(e){}st=.001;T0=performance.now()-(+off||0)*1000};
 const tick=(P,dt)=>{const now=performance.now()/1000;if(!st){JETS.forEach(o=>{const h=1.2+.4*Math.sin(now*1.5+o.i*.5+o.j);o.m.scale.y=h;o.s.position.y=.4+h;o.m.material.color.setHex(0xffffff);o.s.material.color.setHex(0xffffff);o.m.material.emissiveIntensity=.15});return}st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const ph=Math.floor(st/2.2)%4;JETS.forEach(o=>{let h;const{i,j}=o;if(ph===0)h=2+6*Math.max(0,Math.sin(st*3-i*.45));else if(ph===1)h=2+7*Math.abs(Math.sin(st*2.4))*(1-Math.abs(i-8)/9);else if(ph===2)h=(i+j+Math.floor(st*4))%2?8:2;else h=3+5*(.5+.5*Math.sin(st*4+Math.hypot(i-8,j-1)*.9));o.m.scale.y=h;o.s.position.y=.4+h;const cl=PAL[(ph+1+((i>>2)%2))%6];o.m.material.color.setHex(cl);o.s.material.color.setHex(cl);o.m.material.emissiveIntensity=.6});if(st>9&&!HOLD){st=0;try{window.__H3.ctx().say('분수 공연이 끝났어요! 한빛탑은 1993 대전 엑스포 때 세운 과학의 탑이에요.',4);window.__H3.ctx().done('hanbit_fountain',100,'음악분수')}catch(e){}}};
 /* 나무 */if(!mini){try{const T=[];for(let i=0;i<40;i++){let x,z;if(i<24){x=(r()<.5?-1:1)*(34+r()*16);z=-30+r()*76}else{x=(r()<.5?-1:1)*(14+r()*46);z=48+r()*3}T.push([x,0,z,.32+r()*.1,3+r()*.6,[0x5a7a34,0x6a8a3a,0x8a6a2a][i%3]])}plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:0,ax:140,az:140,rise:.4,hmax:55,dir:{x:0,z:-1},dirAmp:1.2,seed:1993,trees:2600,treeCols:[0x2e4a28,0x34502a,0x6a5a30],lo:0x648236,block:false,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-12,6,2.6,'한빛탑','1993 대전 엑스포의 상징인 93m 탑이에요.');
 sp(FX+FW/2+3,FZ,2.4,'음악분수','음악에 맞춰 분수를 춤추게 해 봐요.');
 sp(-24,RZ-10,2.2,'갑천','엑스포 다리 아래로 흐르는 대전의 냇물이에요.');
 sp(22,-16,2.2,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'엑스포 기념 배지',h:'1993 엑스포 때 나눠 준 배지예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.01,16),M(0xd8b040,{metalness:.7}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'토기 조각',h:'옛사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x9a7a5a,{side:THREE.DoubleSide})))})},
  {n:'돌화살촉',h:'옛사람이 쓰던 돌 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.025,.08,3),M(0x5a5a5e)))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__HBTDIG=()=>{window.__DETECT&&window.__DETECT({key:'hanbit_dig',title:'한빛탑 발굴 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[22,-16],[24,-14],[21,-13],[25,-17],[23,-11],[20,-15]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'대전 엑스포에는 1,400만 명이 넘게 다녀갔어요.'})};
 const meta={quest:{t:'과학의 탑 한빛탑',d:'한빛탑, 음악분수, 갑천.',steps:[['한빛탑','한빛탑'],['음악분수','음악분수'],['갑천','갑천']]},
  title:'대전 한빛탑',hint:'광장 분수 곁에서 음악분수를 틀어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-3,sign:{x:-6,z:44,lines:['대전 한빛탑','엑스포과학공원']}},
  npc:[['science',[[5,40],[7,40],[7,42],[5,42]]]],bounds:[-34,34,-28,52],level:()=>'한빛탑',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:2.6,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#648236';g.fillRect(0,0,300,300);g.fillStyle='#c4bcb0';g.fillRect(X(-30),Z(-26),60*S,72*S);g.fillStyle='#4a7a8e';g.fillRect(X(-FW/2),Z(FZ-FD/2),FW*S,FD*S);g.fillRect(0,Z(RZ-6),300,12*S);g.fillStyle='#f0f0ec';g.beginPath();g.arc(X(TX),Z(TZ),9*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:44,yaw:Math.PI},size:{}},meta)}

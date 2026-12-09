/* 옥천 부소담악(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   대청호 물 위로 병풍처럼 길게(약 700m) 뻗은 바위 능선. 깎아지른 바위벽 위에 소나무가 자라고, 능선 길과 정자 추소정이 있음.
   놀이(새 방식): 물수제비 — 납작한 돌을 호수에 던져 통통 튀기기. 발굴 탐지. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {buildHall} from './hallkit.js';
import {ringHills} from './ridgekit.js';
const TOUCH=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;
export function buildBusodamak(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(700);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const rock=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#8a847a';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=90+r()*90|0;q.fillStyle=`rgba(${v},${v-4},${v-12},.5)`;q.fillRect(r()*256,r()*256,1+r()*3,1+r()*2)}for(let i=0;i<30;i++){q.strokeStyle='rgba(40,36,32,.4)';q.lineWidth=1+r()*2;q.beginPath();const y=r()*256;q.moveTo(0,y);q.lineTo(256,y+(r()-.5)*40);q.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 /* 땅: 북쪽 뭍 + 물 위로 뻗은 바위 능선(z 40 → -300) */const RX=z=>8*Math.sin(z*.012)+3*Math.sin(z*.037);const CREST=z=>{const t=Math.max(0,Math.min(1,(40-z)/340));return (9+5*Math.sin(z*.045)+3*Math.sin(z*.13+1)+2*Math.sin(z*.31))*(1-t**4*.85)};
 const H=(x,z)=>{let y=-7;const land=Math.min(1,Math.max(0,(z-26)/12));y=Math.max(y,land*(3+3*Math.sin(x*.05))-7*(1-land));if(z<44&&z>-305){const w=7+2.5*Math.sin(z*.07);const d=Math.abs(x-RX(z))/w;if(d<1){const c=CREST(z);const jag=1.2*Math.sin(z*1.7+x)*Math.sin(z*.9);y=Math.max(y,c*(1-Math.pow(d,2.2))+jag*(1-d)-1.5*d)}}return y};
 {const g=new THREE.PlaneGeometry(240,420,180,320);g.rotateX(-Math.PI/2);g.translate(0,0,-110);const p=g.attributes.position,uv=g.attributes.uv,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);uv.setXY(k,(z)/5,y/5+x/9);const d=Math.abs(x-RX(z));const top=z<36&&d<2.6&&y>3;c.set(z>32?(r()<.5?'#5e7a34':'#6a843a'):top?(r()<.5?'#5a6a34':'#4e6030'):y<.3?'#5a5446':(r()<.5?'#7a7468':'#6e685c')).offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:rock,roughness:.9}));m.receiveShadow=true;m.castShadow=true;G.add(m)}
 /* 대청호 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600),new THREE.MeshStandardMaterial({color:0x3a6a6a,roughness:.05,metalness:.3,transparent:true,opacity:.93}));w.rotation.x=-Math.PI/2;w.position.y=0;G.add(w)}
 /* 능선 위 소나무 */const PN=[];for(let i=0;i<4000&&PN.length<120;i++){const z=34-r()*320,s=r()<.5?-1:1;const x=RX(z)+s*(1.8+r()*3.5);if(H(x,z)<2)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<3.2))continue;PN.push([x,z,5+r()*5])}
 for(let i=0;i<40;i++){const x=-90+r()*180,z=46+r()*50;if(Math.abs(x)<14&&z<70)continue;PN.push([x,z,8+r()*5])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;o.rotation.z=(x-RX(z))*.04;G.add(o)}});
 PN.forEach(([x,z])=>solids.push({cx:x,cz:z,r:.4,y0:-9,y1:30}));
 /* 추소정(뭍 끝 언덕 위 정자) */const PX=12,PZ=40;{const y0=H(PX,PZ);const hi=buildHall({x:PX,z:PZ,ry:Math.PI*.8,W:5,D:5,nx:2,nz:2,FY:.5,PH:2.8,roof:'hip',name:'추소정',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,roofScale:1,mini,solids:[],light:false});hi.group.position.y=y0;G.add(hi.group);solids.push({cx:PX,cz:PZ,r:.4,y0:-5,y1:y0+4})}
 
 /* 물가 쉼터(뭍 서쪽, 물수제비 자리) */const SX=-14,SZ=30;{const b=new THREE.Mesh(new THREE.BoxGeometry(2.4,.4,.6),M(0x8a6a4a));b.position.set(SX+2,H(SX+2,SZ+3)+.2,SZ+3);G.add(b)}
 ringHills(G,{cx:0,cz:-120,ax:220,az:300,rise:.4,hmax:90,dir:{x:0,z:-1},dirAmp:1.2,seed:700,trees:4600,treeCols:[0x2e4a28,0x34502a,0x3c5a2e],lo:0x4a6a34,block:false,solids});
 /* 물수제비 */let skip=0,ST=null,RINGS=[];const RM=new THREE.MeshBasicMaterial({color:0xe8f4f4,transparent:true,opacity:.7,side:THREE.DoubleSide});let N0=6,o0=null,dir=null;
 window.__BSDSKIP=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;if(Math.hypot(P.x-SX,P.z-SZ)>8){try{window.__H3.tp(SX,SZ,-Math.PI*.75)}catch(e){}try{P=window.__H3.P}catch(e){}}if(!ST){ST=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.03,12),M(0x6a6a6e));G.add(ST)}N0=4+((Math.random()*4)|0);o0=new THREE.Vector3(SX,H(SX,SZ)+1.2,SZ);dir=new THREE.Vector3(-.75,0,-.66).normalize();skip=.001;ST.visible=true;try{window.__H3.ctx().say('납작한 돌을 휙! 던져요.',2)}catch(e){}};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);RINGS=RINGS.filter(m=>{m.userData.t+=dt;const s=.3+m.userData.t*2.4;m.scale.set(s,s,s);m.material.opacity=Math.max(0,.7-m.userData.t*.5);if(m.userData.t>1.4){G.remove(m);return false}return true});if(!skip)return;skip+=dt;
  const seg=[1.1];for(let i=1;i<=N0;i++)seg.push(seg[i-1]*.62);let t=skip*1.6,dist=0,k=0,acc=0;for(;k<seg.length;k++){if(t<acc+seg[k])break;acc+=seg[k];dist+=seg[k]*12}
  if(k<seg.length){const f=(t-acc)/seg[k];const len=seg[k]*12;const hgt=k===0?1.2*(1-f)+2.2*f*(1-f)*2:seg[k]*1.6*4*f*(1-f);const pos=o0.clone().addScaledVector(dir,dist+len*f);pos.y=(k===0?o0.y*(1-f):0)+hgt;ST.position.copy(pos);ST.rotation.y+=dt*20;
   if(ST.userData.k!==k){ST.userData.k=k;if(k>0){const rg=new THREE.Mesh(new THREE.RingGeometry(.35,.45,24),RM.clone());rg.rotation.x=-Math.PI/2;rg.position.set(ST.position.x,.03,ST.position.z);rg.userData.t=0;G.add(rg);RINGS.push(rg);try{window.__H3.ctx().say(`통! ${k}번`,.8)}catch(e){}}}}
  else{skip=0;ST.visible=false;ST.userData.k=-1;const rg=new THREE.Mesh(new THREE.RingGeometry(.35,.45,24),RM.clone());rg.rotation.x=-Math.PI/2;rg.position.set(ST.position.x,.03,ST.position.z);rg.userData.t=0;G.add(rg);RINGS.push(rg);try{window.__H3.ctx().say(`물수제비 ${N0}번! 퐁당 가라앉았어요.`,4);window.__H3.ctx().done('busodamak_skip',100,'물수제비')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(RX(10),10,2.2,'부소담악','물 위로 700m나 뻗은 병풍 같은 바위예요.');
 sp(PX-3,PZ+3,2.4,'추소정','바위 능선을 내려다보는 정자예요.');
 sp(SX+3,SZ+1,2.2,'물수제비','납작한 돌을 호수에 던져 튀겨 봐요.');
 sp(-30,60,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'그물추',h:'옛 강마을 그물에 달던 돌 추예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x6a6a6a));s.scale.set(1.4,.7,1);g.add(s)})},
  {n:'토기 조각',h:'물에 잠긴 옛 마을의 토기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.06,12,1,true,0,2),M(0x7a5a40,{side:THREE.DoubleSide})))})},
  {n:'기와 조각',h:'옛 집 지붕 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.12,10,1,true,0,2.4),M(0x4a4a4e,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__BSDDIG=()=>{window.__DETECT&&window.__DETECT({key:'busodamak_dig',title:'부소담악 발굴 탐지',emoji:'⛏️',bg:'#1e2622',count:4,TL:150,cand:[[-30,60],[-34,58],[-26,62],[-32,64],[-28,56],[-36,62]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'대청댐이 생기며 산봉우리가 물에 잠겨 바위 병풍이 됐어요.'})};
 const meta={quest:{t:'바위 병풍 구경',d:'부소담악, 추소정, 물수제비.',steps:[['부소담악','부소담악'],['추소정','추소정'],['물수제비','물수제비']]},
  title:'옥천 부소담악',hint:'능선 길을 걷고 호수에 물수제비를 떠 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:4,z:62,lines:['옥천 부소담악','대청호 바위 병풍']}},
  npc:[['science',[[-3,60],[-1,60],[-1,63],[-3,63]]]],bounds:[-40,40,-60,90],level:()=>'부소담악',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{const y=H(x,z);if(z<=36&&z>=-60&&Math.abs(x-RX(z))<.85)return y+.2;return Math.max(y,-1.1)},
  mini:{S:1.2,ox:0,oz:-20,draw(g,X,Z,S){g.fillStyle='#3a6a6a';g.fillRect(0,0,300,300);g.fillStyle='#5e7a34';g.fillRect(0,0,300,Z(32));g.strokeStyle='#9a9488';g.lineWidth=6;g.beginPath();for(let z=40;z>-300;z-=10)z===40?g.moveTo(X(RX(z)),Z(z)):g.lineTo(X(RX(z)),Z(z));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:66,yaw:Math.PI},size:{}},meta)}

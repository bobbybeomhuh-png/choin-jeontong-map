/* 정읍 황토현 전적지(2026-12-10 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1894년 동학농민군이 관군을 처음 크게 이긴 낮은 황토 언덕(사적). 언덕 꼭대기 갑오동학혁명기념탑(1963),
   돌계단, 아래 사당 구민사, 소나무 숲. 혁명은 1893년 고부에서 이름을 둥글게 돌려 적은 사발통문에서 시작했어요.
   놀이(새 방식): 사발통문 돌려 적기 — 사발을 엎어 그린 둥근 줄 둘레로 이름 스무 개가 차례로 적혀요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
export function buildHwangto(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1894);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const HX=0,HZ=-14,HR=30,HH=6.5;
 const hill=(x,z)=>{const d=Math.hypot(x-HX,(z-HZ)*1.1)/HR;return d>=1?0:HH*(.5+.5*Math.cos(Math.PI*d))};
 const H=(x,z)=>{const e=Math.max(0,Math.hypot(x*.8,z+10)-70);return Math.max(hill(x,z),Math.min(40,e*e*.004+e*.18))};
 /* 땅: 황토 + 잔디 */{const g=new THREE.PlaneGeometry(420,420,150,150);g.rotateX(-Math.PI/2);g.translate(0,0,-10);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=p.getY(k);const hl=hill(x,z);if(Math.abs(x)<2&&z>-4&&z<62)c.set(r()<.5?'#c8b49a':'#bca88e');else if(hl>HH-1.2)c.set(r()<.5?'#9a6e46':'#8e663e');else if(hl>0||y<.3){const f=Math.sin(x*.9+z*.4)*Math.sin(z*.7-x*.3)+.6*Math.sin(x*2.3+z*1.9);c.set(f>.95?'#8a7048':f>0?'#4e6a34':'#56703a')}else{const f=Math.sin(x*.19)*Math.sin(z*.21);c.set(f>.3?'#34482a':'#3e5230')}c.offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;m.userData.noPhoto=1;G.add(m)}
 /* 돌계단(언덕 앞) */{const ST=M(0xa8a294,{roughness:.95});for(let z=26;z>HZ+3;z-=.9){const y=hill(0,z);const s=new THREE.Mesh(new THREE.BoxGeometry(4,.3,.95),ST);s.position.set(0,y-.08,z);s.receiveShadow=true;G.add(s)}}
 /* 꼭대기 기념 마당 + 기념탑 */const TZ=HZ;{const ST=M(0xb8b2a4,{roughness:.9}),DK=M(0x8a857a,{roughness:.9});const y0=hill(0,TZ);const pl=new THREE.Mesh(new THREE.CylinderGeometry(9,9.4,.5,40),ST);pl.position.set(0,y0-.1,TZ);pl.receiveShadow=true;G.add(pl);
  const b1=new THREE.Mesh(new THREE.BoxGeometry(5.2,.9,5.2),DK);b1.position.set(0,y0+.6,TZ);G.add(b1);const b2=new THREE.Mesh(new THREE.BoxGeometry(3.6,1.2,3.6),ST);b2.position.set(0,y0+1.65,TZ);G.add(b2);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.25,11,4,1),M(0xc8c2b4,{roughness:.75}));sh.rotation.y=Math.PI/4;sh.position.set(0,y0+2.25+5.5,TZ);G.add(sh);cam.push(sh);const tp=new THREE.Mesh(new THREE.ConeGeometry(.95,1.4,4),M(0xc8c2b4,{roughness:.75}));tp.rotation.y=Math.PI/4;tp.position.set(0,y0+2.25+11.7,TZ);G.add(tp);
  solids.push({x0:-2.6,x1:2.6,y0:y0-1,y1:y0+14,z0:TZ-2.6,z1:TZ+2.6});
  const c=document.createElement('canvas');c.width=128;c.height=512;const q=c.getContext('2d');q.fillStyle='#c8c2b4';q.fillRect(0,0,128,512);q.fillStyle='#3a3630';q.font='bold 52px serif';q.textAlign='center';['甲','午','東','學','革','命'].forEach((t,i)=>q.fillText(t,64,70+i*72));const pl2=new THREE.Mesh(new THREE.PlaneGeometry(.9,3.6),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),roughness:.75}));pl2.position.set(0,y0+7.2,TZ+.76);G.add(pl2)}
 /* 구민사(사당) */G.add(buildHall({x:26,z:16,ry:-Math.PI/2,W:8.4,D:5.6,nx:3,nz:2,FY:1.2,PH:3.3,roof:'gable',name:'求民祠',pillar:0x9a3a26,bracket:'ik',front:'door',solids,light:false,roofScale:1}).group);
 /* 사발통문 탁자(놀이) */const PX=-8,PZ=22;let paint;{const WD=M(0x6a4a30,{roughness:.8});const top=new THREE.Mesh(new THREE.BoxGeometry(2.4,.12,1.6),WD);top.position.set(PX,.82,PZ);G.add(top);for(const[a,b]of[[-1.05,-.65],[1.05,-.65],[-1.05,.65],[1.05,.65]]){const l=new THREE.Mesh(new THREE.BoxGeometry(.1,.8,.1),WD);l.position.set(PX+a,.4,PZ+b);G.add(l)}solids.push({x0:PX-1.2,x1:PX+1.2,y0:0,y1:.9,z0:PZ-.8,z1:PZ+.8});
  const c=document.createElement('canvas');c.width=c.height=640;const q=c.getContext('2d');const tex=new THREE.CanvasTexture(c);
  const N=['전봉준','송두호','정종혁','송대화','김도삼','송주옥','송주성','황홍모','최흥렬','이봉근','황찬오','김응칠','황채오','이문형','송국섭','이성하','손여옥','최경선','임노홍','송인호'];
  paint=f=>{q.fillStyle='#efe4c4';q.fillRect(0,0,640,640);q.strokeStyle='#3a2a20';q.lineWidth=3;q.beginPath();q.arc(320,320,92,0,7);q.stroke();q.fillStyle='#3a2a20';q.font='bold 26px serif';q.textAlign='center';q.textBaseline='middle';q.fillText('沙鉢通文',320,320);q.font='bold 24px serif';const k=f*N.length;N.forEach((nm,i)=>{const a=Math.min(1,Math.max(0,k-i));if(a<=0)return;q.save();q.globalAlpha=a;const ang=i/N.length*Math.PI*2-Math.PI/2;q.translate(320+Math.cos(ang)*104,320+Math.sin(ang)*104);q.rotate(ang);q.textAlign='left';q.fillText(nm.split('').join(' '),0,0);q.restore()});tex.needsUpdate=true};paint(0);
  const pp=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshStandardMaterial({map:tex,roughness:.95,color:0xb8b0a0}));pp.rotation.x=-Math.PI/2;pp.position.set(PX,.885,PZ);G.add(pp);
  const bw=new THREE.Mesh(new THREE.SphereGeometry(.16,16,10,0,Math.PI*2,0,Math.PI/2),M(0xe8e2d0,{roughness:.4,side:THREE.DoubleSide}));bw.rotation.x=Math.PI;bw.position.set(PX+.95,1.04,PZ+.45);G.add(bw);
  const ink=new THREE.Mesh(new THREE.BoxGeometry(.22,.05,.14),M(0x222224));ink.position.set(PX-.95,.9,PZ+.5);G.add(ink)}
 /* 소나무 숲 */if(!mini){const NN=1500;const TRK=new THREE.InstancedMesh(new THREE.CylinderGeometry(.3,.45,1,5),M(0x5a3e2c),NN),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.95}),NN);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<20000&&n<NN;i++){const x=-170+r()*340,z=-190+r()*340;const dh=Math.hypot(x-HX,z-HZ);if(dh<12)continue;if(Math.abs(x)<36&&z>-2&&z<64)continue;if(r()<.55&&dh<HR)continue;const y=H(x,z);const h=5+r()*4,s=3.6+r()*2.2;o.position.set(x,y+h/2-.6,z);o.rotation.set(0,0,0);o.scale.set(1,h,1);o.updateMatrix();TRK.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.1,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.25,s*.9,s*1.2);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set(r()<.6?'#2f4826':'#3a5430');c.offsetHSL(0,0,(r()-.5)*.06);FO.setColorAt(n,c);n++}TRK.count=FO.count=n;G.add(TRK,FO)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=14;
 window.__HTHSABAL=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;try{window.__H3.ctx().say('사발을 엎어 둥근 줄을 그렸어요. 둘레로 이름을 적어요!',2.6)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,Math.max(0,(st-1)/9));paint(u);
  if(st>10.5&&said<1){said=1;try{window.__H3.ctx().say('둥글게 적으면 누가 맨 앞인지 몰라요. 모두 함께 책임진다는 뜻이에요.',3.2)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('사발통문을 다 적었어요! 1894년 이 언덕에서 동학농민군이 크게 이겼어요.',5);window.__H3.ctx().done('hwangto_sabal',100,'사발통문 돌려 적기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(3.6,34,2.6,'황토현 전적지','1894년 동학농민군이 관군을 크게 이긴 언덕이에요.');
 sp(-8,25,2.2,'사발통문 돌려 적기','이름을 둥글게 돌려 적어 봐요.');
 sp(20,16,2.4,'구민사','동학농민혁명 때 숨진 분들을 기리는 사당이에요.');
 sp(-20,36,2.2,'발굴 탐지 자리','언덕 아래 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'죽창 끝',h:'농민군이 들던 대나무 창 끝이에요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.012,.1,6),M(0xa8945a));m.rotation.z=Math.PI/2;g.add(m)})},
  {n:'납 탄환',h:'화승총에 넣던 둥근 납알이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.012,10,8),M(0x7a7a80,{metalness:.5})))})},
  {n:'엽전',h:'조선 말 쓰던 구멍 뚫린 돈이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.018,.008,6,16),M(0x7a6a3a,{metalness:.6})))})},
  {n:'사발 조각',h:'통문을 그릴 때 쓰던 것 같은 사발 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.05,12,8,0,Math.PI,0,Math.PI/2),M(0xe8e2d0,{side:THREE.DoubleSide})))})}];
 window.__HTHDIG=()=>{const X=-20,Z=36;window.__DETECT&&window.__DETECT({key:'hwangto_dig',title:'언덕 아래 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+.5],[X-1,Z+1],[X+1,Z-.5],[X+3,Z+1],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'황토현 싸움은 1894년 음력 4월 7일이었어요.'})};
 const meta={quest:{t:'동학농민혁명',d:'언덕, 통문, 사당.',steps:[['황토현 전적지','황토현 전적지'],['사발통문 돌려 적기','사발통문 돌려 적기'],['구민사','구민사']]},
  title:'정읍 황토현 전적지',hint:'탁자에서 사발통문을 돌려 적어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:-5,z:52,lines:['황토현 전적지','정읍']}},
  npc:[['science',[[6,30],[7,30],[7,31],[6,31]]]],bounds:[-34,34,-40,60],level:()=>'황토현',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.max(.02,H(x,z)),
  mini:{S:3,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#64803e';g.fillRect(0,0,300,300);g.fillStyle='#a8804e';g.beginPath();g.arc(X(HX),Z(HZ),HR*S*.6,0,7);g.fill();g.fillStyle='#c8b49a';g.fillRect(X(-2),Z(-4),4*S,66*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:56,yaw:Math.PI},size:{}},meta)}

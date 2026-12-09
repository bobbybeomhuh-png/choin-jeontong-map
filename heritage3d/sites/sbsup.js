/* 성주 성밖숲(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   옛 성주읍성 서문 밖 이천 냇가에 심은 마을 숲(천연기념물). 수령 300~500년 된 왕버들 쉰아홉 그루가
   울퉁불퉁 굵은 줄기로 서 있고, 늦여름엔 나무 아래가 보랏빛 맥문동 꽃으로 덮여요. 냇가 건너엔 성주 참외 하우스가 줄지어 있어요.
   크기는 화면에 맞게 줄였어요(숲 길이 약 200m).
   놀이(새 방식): 참외 따기 — 하우스에서 노랗게 익은 참외를 골라 바구니에 담아요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildSbsup(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1999);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const SX=34;/* 냇물 중심 x */const SW=10;
 const H=(x,z)=>{const d=Math.abs(x-SX);const hill=z<-260?Math.min(40,(-260-z)*.35):0;if(d<SW)return -1.6+hill;if(d<SW+4)return -1.6+(d-SW)/4*1.6+hill;return hill};
 {const g=new THREE.PlaneGeometry(600,500,200,170);g.rotateX(-Math.PI/2);g.translate(0,0,-110);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const d=Math.abs(x-SX);const forest=x<SX-SW-4&&x>-30&&z<10&&z>-200;c.set(d<SW+4&&y<.01?'#9a9078':(forest?(r()<.5?'#5a6a3a':'#4e6034'):(r()<.5?'#7a9446':'#86a04c'))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(SW*2+2,600),M(0x5a7a7a,{roughness:.08,metalness:.25}));w.rotation.x=-Math.PI/2;w.position.set(SX,-.9,-110);G.add(w)}
 /* 왕버들: 굵고 굽은 줄기(튜브) + 넓은 갓 */const TREES=[];{const bark=M(0x4a3e32,{roughness:1});const N=mini?8:59;const crowns=[];let n=0;for(let i=0;i<2000&&n<N;i++){const x=-24+r()*(SX-SW-8+24),z=4-r()*200;if(Math.hypot(x-2,z-2)<9)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<9))continue;TREES.push({x,z});n++;
   const lean=(r()-.5)*.9,ang=r()*6.28,h=7+r()*4;const pts=[];for(let k=0;k<=6;k++){const t=k/6;pts.push(new THREE.Vector3(x+Math.cos(ang)*lean*h*t*t+Math.sin(t*5+i)*.4,t*h,z+Math.sin(ang)*lean*h*t*t+Math.cos(t*4+i)*.4))}
   const tr=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,1,10),bark);const p=tr.geometry.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);const s=1.2-.75*Math.min(1,y/h)+(y<1.2?(1.2-y)*.5:0);const c=pts[Math.min(6,Math.round(y/h*6))];p.setX(k,c.x+(p.getX(k)-c.x)*s*(.9+Math.sin(k*1.7)*.12));p.setZ(k,c.z+(p.getZ(k)-c.z)*s*(.9+Math.cos(k*1.3)*.12))}tr.geometry.computeVertexNormals();G.add(tr);
   const top=pts[6];for(let b=0;b<3;b++){const a=ang+b*2.1;const bp=[top.clone(),top.clone().add(new THREE.Vector3(Math.cos(a)*3,2.2,Math.sin(a)*3)),top.clone().add(new THREE.Vector3(Math.cos(a)*5.5,3.2,Math.sin(a)*5.5))];G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bp),10,.35,6),bark));crowns.push(bp[2].clone().add(new THREE.Vector3(0,1.6,0)))}crowns.push(top.clone().add(new THREE.Vector3(0,3.5,0)))}
  const FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),crowns.length*3);const o=new THREE.Object3D(),c=new THREE.Color();let m=0;for(const q of crowns)for(let k=0;k<3;k++){o.position.set(q.x+(r()-.5)*4,q.y+(r()-.3)*1.5,q.z+(r()-.5)*4);const s=3+r()*1.6;o.scale.set(s*1.2,s*.8,s*1.2);o.updateMatrix();FO.setMatrixAt(m,o.matrix);c.set([0x5a7a3a,0x6a8a40,0x4e6e34][k]);FO.setColorAt(m++,c)}G.add(FO)}
 /* 맥문동 보랏빛 꽃(숲 바닥) */{const N=mini?0:26000;const g=new THREE.ConeGeometry(.03,.32,4);g.translate(0,.3,0);const F=new THREE.InstancedMesh(g,M(0x7a4aa8,{roughness:.8,emissive:0x1a0a2a}),N);const L=new THREE.InstancedMesh((()=>{const q=new THREE.ConeGeometry(.06,.3,3);q.translate(0,.15,0);return q})(),M(0x2e4a22,{roughness:1}),N);const o=new THREE.Object3D();let n=0;for(let i=0;i<N*2&&n<N;i++){const x=-28+r()*(SX-SW-6+28),z=8-r()*208;if(Math.hypot(x-2,z-4)<6)continue;if(Math.abs(x+2)<2.2&&z<0)continue;o.position.set(x,0,z);o.rotation.set((r()-.5)*.3,r()*6,(r()-.5)*.3);const s=.7+r()*.6;o.scale.set(s,s,s);o.updateMatrix();F.setMatrixAt(n,o.matrix);o.position.x+=.15;o.updateMatrix();L.setMatrixAt(n++,o.matrix)}F.count=L.count=n;G.add(L,F)}
 /* 숲속 흙길 */{const pg=new THREE.PlaneGeometry(4,210);pg.rotateX(-Math.PI/2);const pm=new THREE.Mesh(pg,M(0xb8a888,{roughness:1}));pm.position.set(-2,.03,-100);G.add(pm)}
 /* 냇가 건너 참외 하우스(반원통 비닐) */const GH=[];{const film=M(0xeef2ee,{roughness:.3,transparent:true,opacity:.6,side:THREE.DoubleSide});for(let i=0;i<9;i++){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,60,20,1,true,-Math.PI/2,Math.PI),film);c.rotation.x=-Math.PI/2;g.add(c);const end=new THREE.Mesh(new THREE.CircleGeometry(3.4,20,0,Math.PI),film);end.position.z=30;g.add(end);const end2=end.clone();end2.position.z=-30;g.add(end2);g.position.set(SX+SW+14+i*8,0,-60);G.add(g);GH.push(g)}
  /* 하우스 안 참외 덩굴·참외 */const N=mini?0:900;const vine=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),M(0x3a6a2a,{roughness:1}),N);const mel=new THREE.InstancedMesh((()=>{const q=new THREE.SphereGeometry(.22,10,8);q.scale(1,.8,1.3);return q})(),M(0xf0c818,{roughness:.5}),N);const o=new THREE.Object3D();for(let i=0;i<N;i++){const k=i%9;o.position.set(SX+SW+14+k*8+(r()-.5)*4.4,.2,-60+(r()-.5)*56);o.scale.set(.6,.25,.6);o.rotation.y=r()*6;o.updateMatrix();vine.setMatrixAt(i,o.matrix);o.position.y=.24;o.position.x+=(r()-.5)*.5;o.scale.set(1,1,1);o.updateMatrix();mel.setMatrixAt(i,o.matrix)}G.add(vine,mel)}
 /* 징검다리(냇물 건너) */for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.8,.9,.6,8),M(0x8a8478));s.position.set(SX-SW+2+k*3.4,-1.2,-6);G.add(s)}
 /* 놀이: 참외 따기 */const PICK=new THREE.Vector3(SX+SW+14,0,-34);const BASK=new THREE.Group();{const b=new THREE.Mesh(new THREE.CylinderGeometry(.6,.45,.5,14,1,true),M(0x9a7a4a,{side:THREE.DoubleSide}));b.position.y=.25;BASK.add(b);const bt=new THREE.Mesh(new THREE.CircleGeometry(.45,14),M(0x9a7a4a));bt.rotation.x=-Math.PI/2;bt.position.y=.02;BASK.add(bt);BASK.position.set(PICK.x+1.4,0,PICK.z);G.add(BASK)}
 const PM=[];for(let i=0;i<6;i++){const m=new THREE.Mesh((()=>{const q=new THREE.SphereGeometry(.22,10,8);q.scale(1,.8,1.3);return q})(),M(0xf6d020,{roughness:.45,emissive:0x2a2000}));m.position.set(PICK.x-1.2+(i%3)*.9,.24,PICK.z-2+Math.floor(i/3)*1.6);m.userData.p0=m.position.clone();G.add(m);PM.push(m)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=11;
 window.__SBSMELON=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;PM.forEach(m=>m.position.copy(m.userData.p0));try{window.__H3.ctx().say('노랗고 하얀 줄무늬가 또렷한 참외가 잘 익은 거예요. 하나씩 따 볼게요!',2.6)}catch(e){}};
 const tick=(P,dt)=>{if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);PM.forEach((m,i)=>{const t0=1.2+i*1.3,u=Math.max(0,Math.min(1,(st-t0)/.9));const a=m.userData.p0,b=new THREE.Vector3(BASK.position.x+(i%3-1)*.2,.35+Math.floor(i/3)*.18,BASK.position.z+(i%2-.5)*.2);m.position.lerpVectors(a,b,u);m.position.y+=Math.sin(u*Math.PI)*1.4});
  if(st>5&&said<1){said=1;try{window.__H3.ctx().say('성주 참외는 우리나라 참외의 대부분을 길러요.',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('바구니가 가득! 달고 아삭한 성주 참외 여섯 개를 땄어요.',5);window.__H3.ctx().done('sbsup_melon',100,'참외 따기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-6,-6,2.6,'성밖숲','수백 년 된 왕버들이 모인 마을 숲이에요.');
 sp(4,-12,2.4,'맥문동 꽃','늦여름 숲 바닥을 보랏빛으로 덮어요.');
 sp(PICK.x-2,PICK.z+3,2.4,'참외 따기','하우스에서 잘 익은 참외를 따요.');
 sp(-14,-2,2.2,'발굴 탐지 자리','숲 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'읍성 돌',h:'옛 성주읍성 성벽을 쌓던 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.06,.07),M(0x8a8478)))})},
  {n:'기와 조각',h:'읍성 서문 지붕에 얹던 기와예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.12,12,1,true,0,1.6),M(0x4a4a4a,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'숲 그늘에서 쉬던 장꾼이 흘린 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})},
  {n:'토기 조각',h:'성산가야 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a6a64,{side:THREE.DoubleSide})))})}];
 window.__SBSDIG=()=>{const X=-14,Z=-2;window.__DETECT&&window.__DETECT({key:'sbsup_dig',title:'성밖숲 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'성주는 가야 여러 나라 가운데 하나인 성산가야가 있던 곳이에요.'})};
 const meta={quest:{t:'왕버들 숲',d:'성밖숲, 맥문동, 참외.',steps:[['성밖숲','성밖숲'],['맥문동 꽃','맥문동 꽃'],['참외 따기','참외 따기']]},
  title:'성주 성밖숲',hint:'냇물 건너 하우스에서 참외를 따 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-4,sign:{x:-18,z:6,lines:['성밖숲','성주']}},
  npc:[['science',[[2,2],[3,2],[3,3],[2,3]]]],bounds:[-26,70,-50,14],level:()=>'성밖숲',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:.45,ox:10,oz:-60,draw(g,X,Z,S){g.fillStyle='#7a9446';g.fillRect(0,0,300,300);g.fillStyle='#6a4a8a';g.fillRect(X(-28),Z(8),(SX-SW+22)*S,210*S);g.fillStyle='#5a7a7a';g.fillRect(X(SX-SW),0,SW*2*S,300);g.fillStyle='#eef2ee';for(let i=0;i<9;i++)g.fillRect(X(SX+SW+11+i*8),Z(-30),6*S,60*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:2,z:10,yaw:Math.PI},size:{}},meta)}

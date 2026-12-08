/* 서울 흥인지문·낙산 성곽 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(성벽 길이·높이·거리는 줄이고 배치는 어림).
   흥인지문(보물, 한양도성 동대문): 홍예 석축 위 2층 문루. 도성 문 가운데 유일하게 바깥에 반달 모양 옹성을 둘러 적이 곧장 문에 닿지 못하게 함.
   북쪽으로 성벽이 낙산 비탈을 타고 오르고(낙산 성곽길), 남쪽 낮은 땅엔 청계천 물이 도성 밖으로 빠져나가던 다섯 칸 물길 문 오간수문이 있었음.
   한양도성은 1396년 태조 때 전국 백성이 구간을 나눠 쌓았고, 어느 고을이 쌓았는지 성돌에 새겨 두었음(각자성석).
   놀이: 각자성석 찾기(성벽 안쪽을 걸으며 글자 새긴 성돌 다섯 개 찾기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {fortWall,archGate,stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildHeunginji(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1396);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));const TOUCH=matchMedia('(pointer:coarse)').matches;
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 문 둘레는 평지, 동북(+x)으로 낙산 비탈이 오름, 서남(-x) 낮은 땅에 청계천(z 방향으로 흐름, x≈SX) */
 const SX=-52,ZL=x=>x>12?-4*ss((x-30)/60):0;/* 성벽 줄 */
 const H=(x,z)=>{let h=24*ss((x-16)/96)*(1-.25*ss((z-30)/40));const s=Math.abs(x-SX);h-=1.8*ss((7-s)/2);return h};
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(260,200,210,160);g.rotateX(-Math.PI/2);g.translate(10,0,0);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const s=Math.abs(x-SX);const road=(Math.abs(x)<5&&z>-40&&z<44)||(Math.abs(z-ZL(x)+6.5)<1.6&&x>8&&x<128);
   if(s<6.4&&h<-.3)c.set('#7a7468');else if(road)c.set('#b4a688').offsetHSL(0,0,(r()-.5)*.03);else c.set(x>16?'#6a8238':'#7c9248').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[135,100])}
 /* 청계천 물 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(10,200),M(0x4a7480,{roughness:.06,metalness:.25,transparent:true,opacity:.85}));w.rotation.x=-Math.PI/2;w.position.set(SX,-1.15,0);w.userData.noFill=true;G.add(w);const SM=stoneMat();for(const sd of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(.8,2,200),SM);b.position.set(SX+sd*5.4,-.9,0);G.add(b)}solids.push({x0:SX-6,x1:SX+6,y0:-3,y1:.3,z0:-100,z1:100})}
 const WH=6,WT=4;
 /* 흥인지문 홍예 석축(+문짝) */const ag=archGate(G,solids,0,0,0,{W:16,H:6.6,T:9,aw:4.6,ah:5.6,par:false,door:true});ag.group.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});
 /* 2층 문루 */{const n0=solids.length;const h=buildHall({mini,solids,light:false,x:0,z:0,ry:0,W:14.6,D:7.2,nx:5,nz:2,FY:.35,PH:3.4,roof:'hip',name:'興仁之門',pillar:0x8a3a26,bracket:'dapo',front:'door',back:'door',left:'wall',right:'wall',stairs:'none',upper:{h:3},roofScale:1});h.group.position.y+=6.72;G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=6.72;o.y1+=6.72}}}
 /* 성벽: 문 동북쪽은 낙산 비탈을 타고 오르고, 서남쪽은 청계천 오간수문까지 */{const E=[];for(let x=8;x<=132;x+=4)E.push([x,ZL(x),H(x,ZL(x))]);fortWall(G,solids,E,{H:WH,T:WT,batter:.28,par:true,out:-1});
  fortWall(G,solids,[[-8,0,0],[-20,0,0],[-32,0,0],[SX+6.5,0,0]],{H:WH,T:WT,batter:.28,par:true,out:1});fortWall(G,solids,[[SX-6.5,0,0],[-74,0,0],[-90,0,0]],{H:WH,T:WT,batter:.28,par:true,out:1})}
 /* 오간수문: 청계천 위 다섯 칸 홍예 */for(let i=0;i<5;i++){const x=SX-5.2+i*2.6;const a=archGate(G,[],x,0,0,{W:2.62,H:WH,T:WT,aw:1.8,ah:2.4,par:i===2,door:false});a.group.position.y=-1.2;a.group.traverse(e=>{if(e.isMesh)cam.push(e)})}solids.push({x0:SX-6.6,x1:SX+6.6,y0:-3,y1:WH+1,z0:-2.2,z1:2.2});
 /* 옹성: 문 바깥(+z)을 반달로 감싸고 북쪽(+x)으로 트임 */{const P=[];for(let a=.66;a<=Math.PI+.001;a+=.12){P.push([Math.cos(a)*14,4.6+Math.sin(a)*14,0])}P.push([-14,2.4,0]);fortWall(G,solids,P,{H:WH-.6,T:3.4,batter:.25,par:true,out:1})}
 /* 성곽길(성벽 안쪽 오르막 길)과 길가 등 */const LAMP=[];{const SM=stoneMat();for(let x=12;x<126;x+=1.5){const z=ZL(x)-6.5;const s=new THREE.Mesh(new THREE.BoxGeometry(1.5,.16,2.2),SM);s.position.set(x,H(x,z)+.02,z);s.receiveShadow=true;G.add(s)}
  const LM=new THREE.MeshStandardMaterial({color:0xf8e8c0,emissive:0xffc070,emissiveIntensity:.15});for(let x=16;x<126;x+=11){const z=ZL(x)-8.6,y=H(x,z);const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,2.4,6),M(0x3a3a3a));p.position.set(x,y+1.2,z);G.add(p);const l=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),LM);l.position.set(x,y+2.5,z);G.add(l);LAMP.push(l);solids.push({cx:x,cz:z,r:.2,y0:y-1,y1:y+2.6})}}
 /* 각자성석: 성벽 안쪽 밑돌에 고을·구간 글자를 새긴 돌(간추린 본보기 글자) */const GAK=[['天字','京畿'],['地字','忠淸道'],['玄字','慶尙道'],['黃字','全羅道'],['宇字','江原道']].map(([a,b],i)=>{const x=[26,48,70,92,-24][i];const z=(x>0?ZL(x):0)-WT/2-.05,y=(x>0?H(x,ZL(x)):0);const T=tex(256,160,(q,w,h)=>{q.fillStyle='#a8a294';q.fillRect(0,0,w,h);for(let k=0;k<500;k++){const v=120+(r()*90|0);q.fillStyle=`rgba(${v},${v-4},${v-10},.35)`;q.fillRect(r()*w,r()*h,3,3)}q.fillStyle='rgba(40,36,30,.85)';q.font='bold 54px serif';q.textAlign='center';q.fillText(a,w/2,70);q.font='bold 40px serif';q.fillText(b,w/2,130)});const mt=new THREE.MeshStandardMaterial({map:T,roughness:.9,emissive:0xffe0a0,emissiveIntensity:0});const s=new THREE.Mesh(new THREE.BoxGeometry(1.2,.8,.14),mt);s.position.set(x,y+.9,z);G.add(s);return{x,z:z-.6,s,mt,got:false,a,b}});
 /* 솔숲(낙산 비탈 안팎) */const clear=(x,z)=>Math.abs(z-ZL(x))<12&&x>-96||Math.hypot(x,z-4)<26||Math.abs(x-SX)<9||Math.abs(x)<7;
 const PN=[];for(let i=0;i<1600&&PN.length<110;i++){const x=-110+r()*240,z=-90+r()*180;if(clear(x,z))continue;if(x<16&&r()<.6)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<5))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 if(!mini){try{plantBroad(G,[[-20,0,-20,1.2,2.6,0x6e9a44],[-34,0,24,1.2,2.6,0xc8843a],[20,H(20,30),30,1.1,2.4,0x7a9a44]],{solids})}catch(e){}}
 ringHills(G,{cx:10,cz:0,ax:132,az:104,rise:.45,hmax:44,dir:{x:1,z:0},dirAmp:1.2,seed:1396,trees:2400,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-4,40,3.2,'흥인지문','한양도성의 동쪽 큰 문, 동대문이에요(보물). 홍예 석축 위에 2층 문루가 앉아 있어요. 간추려 지었어요.');
 sp(16,20,2.6,'옹성','문 바깥을 반달처럼 감싼 성벽이에요. 도성 문 가운데 흥인지문에만 있어요. 동쪽은 땅이 낮아 적이 곧장 문에 닿지 못하게 둘렀대요.');
 sp(5.4,-10,2.6,'도성 안','문을 지나면 한양 도성 안이에요. 밤이 되면 종을 쳐 문을 닫고, 새벽에 다시 열었어요.');
 sp(22,ZL(22)-6.5,2.6,'낙산 성곽길','성벽이 낙산 비탈을 타고 올라가요. 성벽 안쪽 길을 걸으며 글자 새긴 성돌(각자성석)을 찾아봐요!');
 sp(SX+8,-8,2.6,'오간수문','청계천 물이 도성 밖으로 빠져나가던 다섯 칸 물길 문이에요. 쇠살을 달아 사람이 몰래 드나들지 못하게 했어요.');
 sp(30,34,2.4,'발굴 탐지 자리','성 밖 흙 속에 옛 물건이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 각자성석 찾기(12/08): 놀이를 켜면 성돌이 살짝 빛나고, 가까이(2.6m) 가면 찾음. 다섯 개, 4분 */let GK=null;
 window.__HJGAK=()=>{const ctx=window.__H3.ctx();GAK.forEach(o=>{o.got=false;o.mt.emissiveIntensity=.35});GK={t0:performance.now()/1000,n:0,ctx,done:false};let d=document.getElementById('hjP');if(!d){d=document.createElement('div');d.id='hjP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#24262a;border:3px solid #b8b4a8;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#eeece6;width:210px;user-select:none";document.body.appendChild(d)}d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#e8dcb8">🪨 각자성석 찾기</b><div id="hjS" style="font:18px 'Do Hyeon',sans-serif;margin:4px 0">0 / 5개</div><div style="font-size:12px">성벽 안쪽 밑돌에 글자를 새긴 돌이 다섯 개 숨어 있어요. 가까이 가면 찾아요. 하나는 문 서쪽에 있어요</div>`;try{ctx.say('성벽 안쪽을 따라 글자 새긴 돌을 찾아요!',2.4)}catch(e){}};
 const gakTick=P=>{if(!GK||GK.done||!P)return;const d=document.getElementById('hjP');if(!d){GK=null;GAK.forEach(o=>o.mt.emissiveIntensity=0);return}const el=performance.now()/1000-GK.t0;for(const o of GAK){o.mt.emissiveIntensity=o.got?0:.25+.2*Math.sin(el*4);if(!o.got&&Math.hypot(P.x-o.x,P.z-o.z)<2.6){o.got=true;GK.n++;try{GK.ctx.say(`「${o.a} ${o.b}」 찾았어요!`,1.6)}catch(e){}}}const sEl=d.querySelector('#hjS');if(sEl)sEl.textContent=`${GK.n} / 5개 · ${Math.max(0,Math.ceil(240-el))}초`;
  if(GK.n>=5||el>=240){GK.done=true;const Q=GK.n>=5?Math.max(60,Math.round(100-Math.max(0,el-90)*.4)):Math.round(GK.n/5*60);const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{GK.ctx.done('heunginji_gak',Q,'각자성석 찾기')}catch(e){}window.__HJQ=Q;GAK.forEach(o=>o.mt.emissiveIntensity=0);
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#e8dcb8">${GK.n>=5?'다섯 개를 다 찾았어요!':GK.n+'개를 찾았어요'}</b><div style="font-size:13px;margin:4px 0">한양도성은 전국 백성이 천자문 글자 차례로 구간을 나눠 쌓았어요. 무너지면 그 구간을 쌓은 고을이 다시 고쳤대요. 돌 글자는 간추린 본보기예요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="hjX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#b8b4a8;color:#24262a">닫기</button>`;d.querySelector('#hjX').onclick=()=>d.remove()}};
 window.__HJG={get stones(){return GAK.map(o=>({x:o.x,z:o.z,got:o.got}))}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'글자 새긴 성돌 조각',h:'구간 이름이 새겨진 성돌 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.12,.1),M(0x9a948a)))})},
  {n:'상평통보',h:'조선 때 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'분청사기 조각',h:'회색 흙에 흰 흙을 바른 조선 초 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.09,.05,12,1,true,0,2.2),M(0x9a9a8a,{side:THREE.DoubleSide})))})},
  {n:'쇠 문고리',h:'성문이나 집 문에 달던 쇠고리예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.06,.012,6,16),M(0x3a3430,{metalness:.5})))})}];
 window.__HJDIG=()=>{window.__DETECT&&window.__DETECT({key:'heunginji_dig',title:'흥인지문 발굴 탐지',emoji:'⛏️',bg:'#24262a',count:4,TL:150,cand:[[30,34],[40,26],[-20,30],[-30,40],[20,48],[-10,56],[44,40],[-40,20]],items:ITEMS,intro:'성 밖 흙 속에 옛 물건이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'흥인지문은 조선 고종 때(1869) 다시 지은 모습이 지금까지 남아 있어요.'})};
 const NL=[];if(!mini){for(const[x,y,z]of[[0,9,6],[40,H(40,-8)+3,-8],[90,H(90,-10)+3,-10]]){const L=new THREE.PointLight(0xffc080,0,26,1.5);L.position.set(x,y,z);G.add(L);NL.push(L)}}
 let nk=0;const tick=(P,dt)=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,(dt||.016)*2);for(const L of NL)L.intensity=nk*8;for(const l of LAMP)l.material.emissiveIntensity=.15+nk*1.6;gakTick(P)};
 const meta={quest:{t:'흥인지문과 낙산 성곽',d:'옹성 트인 곳으로 들어가 흥인지문을 지나 도성 안으로, 성곽길을 따라 낙산을 오르고 청계천 오간수문도 찾아보세요.',steps:[['흥인지문','흥인지문'],['옹성','옹성'],['도성 안','도성 안'],['낙산 성곽길','낙산 성곽길'],['오간수문','오간수문']]},
  title:'서울 흥인지문·낙산 성곽',hint:'흥인지문과 한양도성 낙산 구간을 공개 사진·수치로 간추려 지었어요. 성곽길에서 각자성석 찾기를 해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:-8.4,z:44,lines:['서울 흥인지문','한양도성 동대문 · 옹성','낙산 성곽길 · 오간수문','간추려 지음']}},
  npc:[['carpenter',[[-6,46],[-3,46],[-3,50],[-6,50]]]],bounds:[-100,130,-90,80],level:P=>P.z>2?'도성 밖':'도성 안',camCap:()=>Infinity,baseAt:(x,z)=>H(x,z),fillAvoid:(x,z)=>Math.abs(z-ZL(x))<14||Math.hypot(x,z-4)<30||Math.abs(x-SX)<10,tick,
  mini:{S:1.1,ox:10,oz:0,draw(g,X,Z,S){g.fillStyle='#7c9248';g.fillRect(0,0,300,300);g.fillStyle='#4a7480';g.fillRect(X(SX-5),Z(-100),10*S,200*S);g.strokeStyle='#8a8478';g.lineWidth=WT*S;g.beginPath();g.moveTo(X(-90),Z(0));g.lineTo(X(8),Z(0));for(let x=8;x<=132;x+=8)g.lineTo(X(x),Z(ZL(x)));g.stroke();g.beginPath();g.arc(X(0),Z(4.6),14*S,.66,Math.PI);g.stroke();g.fillStyle='#8a3a26';g.fillRect(X(-7.3),Z(-3.6),14.6*S,7.2*S);g.fillStyle='#b4a688';g.fillRect(X(-2.5),Z(8),5*S,36*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:56,yaw:Math.PI},size:{}},meta)}

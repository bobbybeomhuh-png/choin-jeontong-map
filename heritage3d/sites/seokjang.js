/* 공주 석장리 구석기 유적 마당(2026-12-08 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   공주 석장리 유적(사적): 1964년 우리나라에서 처음으로 구석기 유적을 발굴한 곳. 금강 가 언덕에서 주먹도끼·찍개 같은 뗀석기와 집터·불땐 자리가 나옴.
   막집(나뭇가지를 원뿔로 세우고 가죽·풀로 덮은 집)은 박물관 앞 복원 모습을 보고 간추림.
   놀이: 뗀석기 떼기(빛나는 자리를 제때 정확히 눌러 돌을 떼어 주먹도끼 만들기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildSeokjang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1964);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 북쪽 언덕, 가운데 평평한 강가 단, 남쪽 모래톱과 금강 */
 const RZ=40;const H=(x,z)=>10*ss((-z-30)/50)+1.6*ss((RZ-6-z)/14)-1.4*ss((z-RZ+4)/6)+.2*Math.sin(x*.09+z*.07);
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(240,220,170,160);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));
   if(z>RZ-8)c.set('#cfc0a0').offsetHSL(0,0,(r()-.5)*.05);else if(Math.abs(x)<1.5&&z>-20&&z<RZ-8)c.set('#b8a682');else c.set(z<-30?'#5e7036':'#869a52').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[120,110])}
 /* 금강 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(400,120),M(0x4a6a6e,{roughness:.08,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,-.55,RZ+64);G.add(w);solids.push({x0:-200,x1:200,z0:RZ+4,z1:RZ+130,y0:-3,y1:2})}
 /* 막집: 나뭇가지를 원뿔로 세우고 가죽·풀로 덮음, 꼭대기에 가지 끝이 삐죽 */
 const HT=tex(256,256,(q,w,h)=>{q.fillStyle='#8a6a44';q.fillRect(0,0,w,h);for(let i=0;i<60;i++){q.strokeStyle=`rgba(${60+r()*50|0},${45+r()*35|0},${25+r()*20|0},.6)`;q.lineWidth=2+r()*4;q.beginPath();const x=r()*w;q.moveTo(x,0);q.lineTo(x+(r()-.5)*30,h);q.stroke()}for(let i=0;i<12;i++){q.fillStyle=`rgba(${150+r()*40|0},${120+r()*30|0},${80+r()*20|0},.45)`;q.fillRect(r()*w,r()*h,30+r()*50,20+r()*40)}},[3,1]);
 const HUTS=[[-12,4,2.6],[0,-4,3],[13,6,2.4]];/* 12/08: 줄무늬 가죽이 천막처럼 보여 → 풀 덮은 막집(초가 사진 결 CC0) */const HTX=new THREE.TextureLoader().load(new URL('../textures/photo/thatch.jpg',import.meta.url).href);HTX.colorSpace=THREE.SRGBColorSpace;HTX.wrapS=HTX.wrapT=THREE.RepeatWrapping;HTX.repeat.set(3,1.4);HTX.anisotropy=8;const HTN=new THREE.TextureLoader().load(new URL('../textures/photo/thatch_n.jpg',import.meta.url).href);HTN.wrapS=HTN.wrapT=THREE.RepeatWrapping;HTN.repeat.set(3,1.4);const HM=new THREE.MeshStandardMaterial({map:HTX,normalMap:HTN,color:0xb8a888,roughness:1,side:THREE.DoubleSide});HM.userData.fin='photo';const PM=M(0x5a4228);
 for(const[x,z,R]of HUTS){const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=-Math.atan2(x,(RZ-z))*.6;G.add(g);
  const c=new THREE.Mesh(new THREE.ConeGeometry(R,R*1.35,11,1,true),HM);c.position.y=R*.675;c.castShadow=c.receiveShadow=true;g.add(c);cam.push(c);
  const dr=new THREE.Mesh(new THREE.CircleGeometry(R*.34,3),M(0x1e160e));dr.position.set(0,R*.3,R*.62);dr.rotation.set(-.42,0,Math.PI/2);g.add(dr);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const s=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,R*.7,5),PM);s.position.set(Math.cos(a)*.12,R*1.35+R*.2,Math.sin(a)*.12);s.rotation.set(Math.sin(a)*.35,0,-Math.cos(a)*.35);g.add(s)}
  solids.push({cx:x,cz:z,r:R*.9,y0:y-1,y1:y+R*1.4})}
 /* 모닥불(돌 둘레 + 불꽃) */const FX=4,FZ=14;let FL=null,FIRE=null;{const y=H(FX,FZ);for(let k=0;k<9;k++){const a=k/9*Math.PI*2;const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.22,0),M(0x6a665e));s.position.set(FX+Math.cos(a)*.7,y+.1,FZ+Math.sin(a)*.7);G.add(s)}
  for(let k=0;k<4;k++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,1,6),PM);l.rotation.z=Math.PI/2;l.rotation.y=k*.8;l.position.set(FX,y+.14,FZ);G.add(l)}
  FIRE=new THREE.Mesh(new THREE.ConeGeometry(.35,.9,8),new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.85}));FIRE.position.set(FX,y+.55,FZ);G.add(FIRE);if(!mini){FL=new THREE.PointLight(0xff9a40,3,10,1.6);FL.position.set(FX,y+1.2,FZ);G.add(FL)}solids.push({cx:FX,cz:FZ,r:1,y0:y-1,y1:y+1})}
 /* 뗀석기 작업 자리: 큰 받침돌과 돌 조각 */const WX=-6,WZ=18;{const y=H(WX,WZ);const b=new THREE.Mesh(new THREE.DodecahedronGeometry(.8,1),M(0x8a8478));b.scale.y=.55;b.position.set(WX,y+.3,WZ);b.castShadow=true;G.add(b);for(let i=0;i<14;i++){const s=new THREE.Mesh(new THREE.TetrahedronGeometry(.08+r()*.1,0),M(0x9a948a));s.position.set(WX+(r()-.5)*2.6,y+.05,WZ+(r()-.5)*2.6);s.rotation.set(r()*3,r()*3,r()*3);G.add(s)}solids.push({cx:WX,cz:WZ,r:.9,y0:y-1,y1:y+.8})}
 /* 강가 버드나무·뒤 솔숲 */if(!mini){try{plantBroad(G,[[-30,H(-30,34),34,1.3,2.8,0x8aa048],[26,H(26,32),32,1.3,2.8,0x7a9440],[-46,H(-46,28),28,1.2,2.6,0x8aa048],[44,H(44,26),26,1.2,2.6,0x7a9440]],{solids})}catch(e){}}
 const PN=[];for(let i=0;i<1600&&PN.length<110;i++){const x=-100+r()*200,z=-95+r()*75;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 ringHills(G,{cx:0,cz:20,ax:130,az:130,rise:.4,hmax:38,dir:{x:0,z:-1},dirAmp:1.5,seed:1964,trees:2000,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(3,6,2.8,'막집','나뭇가지를 원뿔로 세우고 가죽으로 덮은 구석기 집이에요.');
 sp(-6,21.4,2.6,'뗀석기 작업터','돌을 쳐서 떼어 주먹도끼를 만들던 자리예요. 직접 떼어 봐요!');
 sp(7,16,2.4,'모닥불','불을 피워 고기를 굽고 추위를 이겼어요.');
 sp(10,30,2.4,'발굴 탐지 자리','1964년, 우리나라 첫 구석기 발굴 자리예요. 흙 속을 찾아 봐요.');
 /* 뗀석기 떼기(12/08): 돌 가장자리에 빛나는 자리가 차례로 뜸. 2초 안에 정확히 누르면 조각이 떨어져 나감. 여덟 번 */
 window.__SJFLAKE=()=>{if(document.getElementById('sjP'))return;const ctx=window.__H3.ctx();
  const cv=document.createElement('canvas');cv.id='sjC';cv.style.cssText='position:fixed;inset:0;z-index:55;width:100%;height:100%;touch-action:none';document.body.appendChild(cv);const q=cv.getContext('2d');const DPR=devicePixelRatio;cv.width=innerWidth*DPR;cv.height=innerHeight*DPR;const W=cv.width,Hh=cv.height,S=Math.min(W,Hh)*.3,CX=W/2,CY=Hh*.52;
  const N=20;const P=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2-Math.PI/2;P.push([Math.cos(a)*S*(.78+Math.random()*.08),Math.sin(a)*S*(1+Math.random()*.06)])}
  const ORDER=[4,16,6,14,8,12,2,18];let k=0,t0=performance.now()/1000,sum=0,miss=0,done=false,fl=[],flash=0;const TL=2.2;
  const d=document.createElement('div');d.id='sjP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#2a2418;border:3px solid #b89a6a;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f0e8d8;width:170px;user-select:none";document.body.appendChild(d);
  const info=()=>{d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#e8d098">🪨 뗀석기 떼기</b><div style="font-size:12px;margin-top:4px">빛나는 자리를 눌러요</div><div style="font:15px 'Do Hyeon',sans-serif;margin-top:4px">${k} / ${ORDER.length}</div>`};info();
  const snd=(f,len=.12)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type='square';o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*.4,s+len);gg.gain.setValueAtTime(.06,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const R=S*.16;const tgt=()=>{const i=ORDER[k];const[x,y]=P[i];const l=Math.hypot(x,y);return[CX+x*(1-.08),CY+y*(1-.08),i,l]};
  const chip=(i,qv)=>{for(const[j,f]of[[i,.2+.08*qv],[(i+1)%N,.1],[(i+N-1)%N,.1]]){const[x,y]=P[j];fl.push({x:CX+x,y:CY+y,vx:x*.02,vy:-Hh*.004,a:1});P[j]=[x*(1-f),y*(1-f)]}};
  const strike=(px,py)=>{if(done)return;const[tx,ty,i]=tgt();const dd=Math.hypot(px-tx,py-ty);if(dd<R*1.4){const qv=Math.max(0,1-dd/(R*1.4));sum+=.5+.5*qv;chip(i,qv);snd(900,.1);flash=.3}else{miss++;snd(160,.2);flash=-.3}next()};
  const next=()=>{k++;info();t0=performance.now()/1000;if(k>=ORDER.length)fin()};
  cv.onpointerdown=e=>strike(e.clientX*DPR,e.clientY*DPR);
  const fin=()=>{if(done)return;done=true;const Q=Math.max(30,Math.min(100,Math.round(sum/ORDER.length*100-miss*4)));const st=Q>=85?3:Q>=60?2:1;try{ctx.done('seokjang_flake',Q,'뗀석기 떼기')}catch(e){}window.__SJQ=Q;
   setTimeout(()=>{cv.remove();d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#e8d098">주먹도끼 완성!</b><div style="font-size:13px;margin:4px 0">구석기 사람들의 만능 도구예요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="sjX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#b89a6a;color:#2a2418">닫기</button>`;d.querySelector('#sjX').onclick=()=>d.remove()},1400)};
  const loop=()=>{if(!document.getElementById('sjC'))return;const t=performance.now()/1000-t0;if(!done&&t>TL){miss++;snd(160,.2);next()}
   q.fillStyle='#3a3226';q.fillRect(0,0,W,Hh);if(flash){q.fillStyle=flash>0?`rgba(255,240,180,${flash*.4})`:`rgba(200,60,40,${-flash*.4})`;q.fillRect(0,0,W,Hh);flash=flash>0?Math.max(0,flash-.02):Math.min(0,flash+.02)}
   q.fillStyle='#9a9284';q.strokeStyle='#5a5448';q.lineWidth=4;q.beginPath();P.forEach(([x,y],i)=>i?q.lineTo(CX+x,CY+y):q.moveTo(CX+x,CY+y));q.closePath();q.fill();q.stroke();
   q.fillStyle='rgba(255,255,255,.08)';q.beginPath();q.ellipse(CX-S*.2,CY-S*.3,S*.25,S*.4,-.4,0,7);q.fill();
   for(const f of fl){f.x+=f.vx;f.y+=f.vy;f.vy+=Hh*.0004;f.a-=.015;if(f.a>0){q.globalAlpha=f.a;q.fillStyle='#b0a898';q.beginPath();q.moveTo(f.x,f.y);q.lineTo(f.x+12,f.y+6);q.lineTo(f.x+4,f.y+14);q.fill();q.globalAlpha=1}}
   if(!done){const[tx,ty]=tgt();const pr=1-t/TL;q.strokeStyle='#ffd870';q.lineWidth=5;q.beginPath();q.arc(tx,ty,R,-Math.PI/2,-Math.PI/2+pr*Math.PI*2);q.stroke();q.fillStyle='rgba(255,216,112,.35)';q.beginPath();q.arc(tx,ty,R*.55,0,7);q.fill()}
   requestAnimationFrame(loop)};loop();
  window.__SJG={tgt:()=>{const[tx,ty]=tgt();return[tx/DPR,ty/DPR]},get k(){return k}};try{ctx.say('빛나는 곳을 쳐요!',2)}catch(e){}};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'주먹도끼',h:'한 손에 쥐고 쓰던 구석기 만능 도구예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.07,.18,5),M(0x8a8478));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'찍개',h:'한쪽 날만 떼어 낸 무거운 돌 도구예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.08,0),M(0x7a7468)))})},
  {n:'긁개',h:'가죽을 긁어 다듬던 얇은 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.02,7),M(0x9a948a)))})},
  {n:'숯 조각',h:'옛 불땐 자리에서 나온 숯이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.08,.04,.05),M(0x1e1a16)))})}];
 window.__SJDIG=()=>{window.__DETECT&&window.__DETECT({key:'seokjang_dig',title:'석장리 발굴 탐지',emoji:'⛏️',bg:'#2a2418',count:4,TL:150,cand:[[10,30],[-10,28],[18,24],[-18,22],[2,26],[24,14]],items:ITEMS,intro:'구석기 사람들의 돌 도구 네 가지를 찾아 봐요!',okText:'석장리는 우리나라 구석기 발굴이 처음 시작된 곳이에요.'})};
 let tt=0;const tick=(P,dt)=>{tt+=dt||.016;if(FIRE){const s=1+.15*Math.sin(tt*13)+.08*Math.sin(tt*29);FIRE.scale.set(1,s,1)}if(FL)FL.intensity=2.6+.8*Math.sin(tt*17)};
 const meta={quest:{t:'석장리 둘러보기',d:'막집에서 작업터까지.',steps:[['막집','막집'],['모닥불','모닥불'],['뗀석기 작업터','뗀석기 작업터']]},
  title:'공주 석장리 구석기 유적',hint:'작업터에서 뗀석기를 떼어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:-4,z:30,lines:['공주 석장리 구석기 유적','1964년 첫 구석기 발굴']}},
  npc:[['science',[[2,28],[6,28],[6,32],[2,32]]]],bounds:[-90,90,-80,RZ+3],level:()=>'석장리',camCap:()=>Infinity,
  baseAt:(x,z)=>H(x,z),fillAvoid:(x,z)=>z>-30,tick,
  mini:{S:1.5,ox:0,oz:12,draw(g,X,Z,S){g.fillStyle='#869a52';g.fillRect(0,0,300,300);g.fillStyle='#cfc0a0';g.fillRect(0,Z(RZ-8),300,12*S);g.fillStyle='#4a6a6e';g.fillRect(0,Z(RZ+4),300,300);g.fillStyle='#8a6a44';for(const[x,z,R]of HUTS){g.beginPath();g.arc(X(x),Z(z),R*S,0,7);g.fill()}g.fillStyle='#ffa040';g.beginPath();g.arc(X(FX),Z(FZ),1.2*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:34,yaw:Math.PI},size:{}},meta)}

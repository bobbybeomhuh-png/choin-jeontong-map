/* 안동 제비원 석불 마당(2026-12-08 새로 지음, 심플하게): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음.
   안동 이천동 마애여래입상(보물): 높이 약 12.4m. 큰 바위 앞면에 몸(옷 주름·두 손)을 선으로 새기고, 머리는 따로 깎아 바위 위에 얹음. 입술에 붉은 빛이 남아 있음.
   옆에 작은 절 연미사. 민요 「성주풀이」의 '성주의 본향은 경상도 안동 땅 제비원'이 바로 이곳(집을 지켜 주는 성주신이 나온 곳).
   놀이: 성주풀이 장단 맞추기(떨어지는 장구 점을 장단에 맞춰 누르기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildJebiwon(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1112);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 앞은 평평한 마당, 바위 뒤(북쪽)로 산비탈 */
 const H=(x,z)=>9*ss((-z-24)/40)+.25*Math.sin(x*.1+z*.07);
 const RX=0,RZ=-22;/* 바위 가운데 */
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[50,50]);
  const g=new THREE.PlaneGeometry(200,180,160,140);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));const path=Math.abs(x)<2&&z>-16&&z<60;const yard=Math.abs(x)<11&&z>-18&&z<-6;
   if(path||yard)c.set('#bcab8a').offsetHSL(0,0,(r()-.5)*.04);else c.set(z<-30?'#5e7036':'#7a944a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[100,90])}
 /* 화강암 결(이끼 얼룩) */const RT=tex(512,512,(q,w,h)=>{q.fillStyle='#b8b2a4';q.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=140+(r()*95|0);q.fillStyle=`rgba(${v},${v-3},${v-10},.45)`;q.fillRect(r()*w,r()*h,2,2)}for(let i=0;i<40;i++){q.fillStyle=`rgba(${70+r()*30|0},${80+r()*30|0},${50+r()*20|0},.18)`;q.beginPath();q.arc(r()*w,r()*h,8+r()*40,0,7);q.fill()}for(let i=0;i<30;i++){q.strokeStyle='rgba(60,56,48,.35)';q.lineWidth=1+r()*1.5;q.beginPath();let x=r()*w,y=r()*h;q.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*60;y+=r()*50;q.lineTo(x,y)}q.stroke()}},[1,1]);
 const SM=M(0xc4beb0,{map:RT,roughness:.95});
 const y0=H(RX,RZ);
 /* 큰 바위: 둥근 돌덩이(높이 약 10m, 너비 7m) 앞면을 평평하게 깎음 */
 const BH=12.6,SINK=2.2,FZ=RZ+2.4;/* 12/08: 아래가 좁아 떠 보임 → 아래를 넓히고 2.2m 묻음 */
 {const g=new THREE.IcosahedronGeometry(1,5);const p=g.attributes.position;const v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+.07*Math.sin(v.x*5+v.y*3)+.05*Math.sin(v.y*9-v.z*4)+.03*Math.sin(v.x*17+v.z*13);v.multiplyScalar(n);v.x*=4.2;v.y=(v.y+1)*BH/2;{const wb=1+.32*Math.pow(1-Math.min(1,v.y/BH),2);v.x*=wb;v.z*=Math.min(wb,1.15)}v.z*=3.1;if(v.y<.4)v.y=Math.min(v.y,.4);v.z=Math.min(v.z,2.4-.12*Math.pow(v.x/4.2,2)*3);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
  const m=new THREE.Mesh(g,SM);m.position.set(RX,y0-SINK,RZ);m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m);solids.push({cx:RX,cz:RZ,r:3.4,y0:y0-2,y1:y0+BH+3})}
 /* 앞면에 새긴 몸: 옷 주름 선과 두 손(가슴 앞 오른손, 배 앞 왼손) */
 {const W=512,Hc=1024;const BT=tex(W,Hc,(q)=>{q.clearRect(0,0,W,Hc);const L=(a,w=7,al=.78)=>{q.strokeStyle=`rgba(52,46,38,${al})`;q.lineWidth=w;q.lineCap='round';q.beginPath();a(q);q.stroke()};
   /* 어깨·몸 윤곽 */L(q=>{q.moveTo(150,70);q.quadraticCurveTo(110,120,118,330);q.quadraticCurveTo(124,700,150,980)},6);L(q=>{q.moveTo(362,70);q.quadraticCurveTo(402,120,394,330);q.quadraticCurveTo(388,700,362,980)},6);
   /* 목의 세 줄(삼도) */for(let k=0;k<3;k++)L(q=>{q.moveTo(206,30+k*16);q.quadraticCurveTo(256,46+k*16,306,30+k*16)},4,.45);
   /* 옷 주름: U자 선 여러 겹 */for(let k=0;k<11;k++)L(q=>{const y=230+k*62;q.moveTo(136,y-40);q.quadraticCurveTo(256,y+60,376,y-40)},4,.42);
   /* 두 손 */const hand=(cx,cy,up)=>{q.fillStyle='rgba(150,142,126,.9)';q.beginPath();q.ellipse(cx,cy,36,48,0,0,7);q.fill();L(q=>{q.ellipse(cx,cy,36,48,0,0,7)},4,.6);for(let f=0;f<4;f++)L(q=>{q.moveTo(cx-24+f*16,cy+(up?-46:46));q.lineTo(cx-22+f*16,cy+(up?-14:14))},3,.5)};hand(300,300,true);hand(212,470,false);
   /* 발(아래쪽) */L(q=>{q.moveTo(176,960);q.quadraticCurveTo(212,930,246,960)},5);L(q=>{q.moveTo(266,960);q.quadraticCurveTo(300,930,336,960)},5)});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(4.6,9.2),new THREE.MeshStandardMaterial({map:BT,transparent:true,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));pl.position.set(RX,y0+4.6,FZ+.04);G.add(pl)}
 /* 따로 깎아 얹은 머리(높이 약 2.4m): 육계·긴 귀·감은 눈·붉은 입술 */
 const HY=y0-SINK+BH*.965;{const hg=new THREE.Group();hg.position.set(RX,HY,RZ+.8);
  const face=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),SM);face.scale.set(.88,1.12,.82);face.position.y=1.15;hg.add(face);
  const us=new THREE.Mesh(new THREE.SphereGeometry(.56,20,14),SM);us.position.y=2.2;us.scale.y=.8;hg.add(us);
  const nk=new THREE.Mesh(new THREE.CylinderGeometry(.55,.7,.5,16),SM);nk.position.y=.1;hg.add(nk);
  for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.BoxGeometry(.18,1.15,.34),SM);e.position.set(sx*.86,.95,-.05);e.rotation.z=sx*.06;hg.add(e)}
  const dk=M(0x4a443a);for(const sx of[-1,1]){const eye=new THREE.Mesh(new THREE.BoxGeometry(.34,.04,.06),dk);eye.position.set(sx*.32,1.3,.8);eye.rotation.z=sx*.1;hg.add(eye);}
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.14,.42,4),SM);nose.position.set(0,1.02,.84);nose.rotation.x=-.3;hg.add(nose);
  const lip=new THREE.Mesh(new THREE.BoxGeometry(.36,.08,.08),M(0x9a4a3a));lip.position.set(0,.68,.78);hg.add(lip);
  hg.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});G.add(hg)}
 /* 바위 앞 돌계단과 작은 마당 */{const ST=stoneMat();for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.BoxGeometry(3.6,.16,.8),ST);const z=-8-k*1.4;s.position.set(0,H(0,z)+.06,z);s.receiveShadow=true;G.add(s)}}
 const bh=(spec)=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));h.group.position.y+=H(spec.x,spec.z);G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 연미사: 작은 법당과 요사 */
 bh({x:20,z:-12,ry:-Math.PI/2,W:6.5,D:5,nx:3,nz:2,FY:.5,PH:2.6,roof:'hip',name:'燕尾寺',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:.95});
 bh({x:-20,z:-6,ry:Math.PI/2,W:7,D:4.5,nx:3,nz:2,FY:.4,PH:2.4,roof:'gable',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.9});
 /* 솔숲 */const clear=(x,z)=>Math.abs(x)<12&&z>-30&&z<62||Math.hypot(x-20,z+12)<8||Math.hypot(x+20,z+6)<8;
 const PN=[];for(let i=0;i<1600&&PN.length<110;i++){const x=-90+r()*180,z=-82+r()*130;if(clear(x,z))continue;if(z>-4&&Math.abs(x)<40)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 if(!mini){try{plantBroad(G,[[-24,H(-24,20),20,1.2,2.6,0x6e8a3a],[26,H(26,26),26,1.2,2.6,0x7a9440]],{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-10,ax:110,az:100,rise:.5,hmax:44,dir:{x:0,z:-1},dirAmp:1.3,seed:1112,trees:2200,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(0,-4,3,'제비원 석불','바위에 몸을 새기고 머리를 따로 얹은 12m 부처님이에요.');
 sp(15,-12,2.4,'연미사','석불 곁을 지키는 작은 절이에요.');
 sp(-5,12,2.6,'성주풀이','「성주의 본향은 안동 땅 제비원」, 집 지킴이 성주신이 여기서 나왔대요. 장단을 맞춰 봐요!');
 sp(6,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 /* 성주풀이 장단 맞추기(12/08): 장구 점이 위에서 내려옴. 아래 금 줄에 닿을 때 누르기(스페이스·화면). 덩=두 손, 쿵=왼손. 24점 */
 window.__JBJANG=()=>{if(document.getElementById('jbP'))return;const ctx=window.__H3.ctx();
  const cv=document.createElement('canvas');cv.id='jbC';cv.style.cssText='position:fixed;inset:0;z-index:55;width:100%;height:100%;touch-action:none';document.body.appendChild(cv);const q=cv.getContext('2d');cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;const W=cv.width,Hh=cv.height;
  /* 굿거리 느낌 4박: 덩 . 쿵 . / 덩 쿵 . 쿵 … 박자(초) */const BPM=96,B=60/BPM;const PAT=[0,1,1.5,2,3,3.5];const notes=[];for(let bar=0;bar<4;bar++)for(const b of PAT)notes.push({t:2+(bar*4+b)*B,hit:0});
  const LY=Hh*.78,SPD=Hh*.45;let t0=performance.now()/1000,good=0,ok=0,miss=0,done=false,fl=0,fc='';
  const d=document.createElement('div');d.id='jbP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#26201a;border:3px solid #c8a060;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f0e8d8;width:180px;user-select:none";document.body.appendChild(d);
  const info=()=>{d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#f0d08a">🥁 성주풀이 장단</b><div style="font-size:12px;margin-top:4px">금 줄에 닿을 때 눌러요</div><div style="font:15px 'Do Hyeon',sans-serif;margin-top:4px">딱 ${good} · 좋아 ${ok}</div>`};info();
  const snd=(f,len)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(f*.5,s+len);gg.gain.setValueAtTime(.12,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const now=()=>performance.now()/1000-t0;
  const hit=()=>{if(done)return;const t=now();let best=null,bd=1;for(const n of notes){if(n.hit)continue;const dd=Math.abs(n.t-t);if(dd<bd){bd=dd;best=n}}if(best&&bd<.16){best.hit=bd<.07?2:1;if(best.hit===2){good++;fc='딱!'}else{ok++;fc='좋아'}fl=.4;snd(best.hit===2?150:120,.3)}else{fc='';snd(300,.08)}info()};
  cv.onpointerdown=()=>hit();const kd=e=>{if(e.code==='Space'){e.preventDefault();hit()}};addEventListener('keydown',kd);
  const fin=()=>{if(done)return;done=true;const N=notes.length;const Q=Math.max(30,Math.min(100,Math.round((good*1+ok*.6)/N*100)));const st=Q>=85?3:Q>=60?2:1;try{ctx.done('jebiwon_jang',Q,'성주풀이 장단')}catch(e){}window.__JBQ=Q;
   setTimeout(()=>{cv.remove();removeEventListener('keydown',kd);d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#f0d08a">장단 끝!</b><div style="font-size:13px;margin:4px 0">성주신이 집을 지켜 줄 거예요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="jbX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#c8a060;color:#26201a">닫기</button>`;d.querySelector('#jbX').onclick=()=>d.remove()},600)};
  const loop=()=>{if(!document.getElementById('jbC'))return;const t=now();
   q.fillStyle='rgba(30,24,18,.72)';q.fillRect(0,0,W,Hh);const cx=W/2;q.fillStyle='rgba(200,160,96,.25)';q.fillRect(cx-W*.08,0,W*.16,Hh);
   q.strokeStyle='#f0d08a';q.lineWidth=6;q.beginPath();q.moveTo(cx-W*.12,LY);q.lineTo(cx+W*.12,LY);q.stroke();
   for(const n of notes){if(n.hit)continue;const y=LY-(n.t-t)*SPD;if(t-n.t>.16){n.hit=-1;miss++;continue}if(y<-40||y>Hh+40)continue;q.fillStyle='#e8d8b0';q.beginPath();q.arc(cx,y,Math.min(W,Hh)*.035,0,7);q.fill();q.strokeStyle='#8a5a2a';q.lineWidth=4;q.stroke()}
   if(fl>0){fl-=.016;q.fillStyle=`rgba(255,220,120,${fl*1.5})`;q.font=`bold ${Hh*.06|0}px 'Do Hyeon',sans-serif`;q.textAlign='center';q.fillText(fc,cx,LY-Hh*.08)}
   if(t>notes[notes.length-1].t+.6)fin();requestAnimationFrame(loop)};loop();
  window.__JBG={get notes(){return notes},now,hit};try{ctx.say('장단을 맞춰요!',2)}catch(e){}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'연미사 지붕을 덮던 옛 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 때 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'솔씨',h:'성주풀이에서 제비원 솔씨를 심어 집 지을 나무를 길렀대요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),M(0x6a4a2a)))})},
  {n:'백자 조각',h:'옛사람들이 쓰던 흰 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.13,.1,.04,14,1,true,0,2.2),M(0xe8e4d8,{side:THREE.DoubleSide})))})}];
 window.__JBDIG=()=>{window.__DETECT&&window.__DETECT({key:'jebiwon_dig',title:'제비원 발굴 탐지',emoji:'⛏️',bg:'#26201a',count:4,TL:150,cand:[[6,34],[-6,30],[8,22],[-8,40],[4,48],[-4,18]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'제비원은 집 지킴이 성주신의 고향이에요.'})};
 const meta={quest:{t:'제비원 둘러보기',d:'성주풀이 자리에서 석불까지.',steps:[['성주풀이','성주풀이'],['제비원 석불','제비원 석불'],['연미사','연미사']]},
  title:'안동 제비원 석불',hint:'성주풀이 자리에서 장단을 맞춰 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:4.6,z:50,lines:['안동 제비원 석불','이천동 마애여래입상 · 보물']}},
  npc:[['carpenter',[[-3,46],[-1,46],[-1,50],[-3,50]]]],bounds:[-80,80,-70,62],level:()=>'제비원',camCap:()=>Infinity,
  baseAt:(x,z)=>H(x,z),fillAvoid:(x,z)=>z>-40,
  mini:{S:1.5,ox:0,oz:-4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#bcab8a';g.fillRect(X(-2),Z(-16),4*S,76*S);g.fillRect(X(-11),Z(-18),22*S,12*S);g.fillStyle='#a8a294';g.beginPath();g.arc(X(RX),Z(RZ),3.6*S,0,7);g.fill();g.fillStyle='#8a3a26';g.fillRect(X(17.5),Z(-15.3),5*S,6.5*S);g.fillRect(X(-22.3),Z(-9.5),4.5*S,7*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:54,yaw:Math.PI},size:{}},meta)}

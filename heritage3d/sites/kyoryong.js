/* 남원 교룡산성 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(성벽 길이·높이는 줄이고 배치는 어림).
   교룡산성(사적): 남원 서북쪽 교룡산(518m)을 두른 돌 산성, 둘레 약 3.1km. 백제 때 처음 쌓았다고 전하고, 임진왜란 때 승병장 처영이 고쳐 쌓았다고 함.
   골짜기 들머리 동문 자리에 무지개 모양 홍예문이 남아 있음(문루는 없어짐). 성 안에 선국사(산성 안 절이라 '산성절'), 우물이 아흔아홉 개였다는 이야기.
   1894년 동학농민군 김개남 장군이 이 산성에 머물렀음.
   놀이: 성돌 쌓기(좌우로 움직이는 성돌을 눌러 아래 돌 위에 딱 맞게 쌓기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {fortWall,archGate,stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildKyoryong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1593);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 남북으로 난 골짜기(바닥 너비 약 16m), 양쪽 산비탈이 솟고, 북쪽(성 안 안쪽)으로 갈수록 조금씩 오름. 선국사 마당은 평평한 단(TY) */
 const WZ=20,TY=2.6;
 const H0=(x,z)=>24*ss((Math.abs(x)-8)/52)+.055*Math.max(0,-z)+.6*Math.sin(x*.11+z*.07)*ss((Math.abs(x)-10)/12);
 const TM=(x,z)=>ss((20-Math.abs(x))/4)*ss((-20-z)/3)*ss((z+54)/3);
 const H=(x,z)=>{const h=H0(x,z),m=TM(x,z);return h*(1-m)+TY*m};
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(240,220,200,180);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const sl=Math.abs(H(x+1,z)-H(x-1,z))+Math.abs(H(x,z+1)-H(x,z-1));
   const path=Math.abs(x-.6*Math.sin(z*.05))<2.2&&z>-22&&z<70;const yard=TM(x,z)>.6;
   if(path)c.set('#b8a682').offsetHSL(0,0,(r()-.5)*.04);else if(yard)c.set('#c4b69a').offsetHSL(0,0,(r()-.5)*.03);else if(sl>1.6)c.set('#6a6450').offsetHSL(0,0,(r()-.5)*.05);else c.set(z>WZ?'#7a8a46':'#6a8238').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[120,110])}
 /* 성벽: 골짜기를 가로질러(z=WZ) 양쪽 산비탈을 타고 올라가 능선 따라 북쪽으로 돎. 가운데 홍예문 자리 비움 */
 const GW=11,WALLH=4.6;
 {const L=[],R=[];for(let x=-GW/2;x>=-64;x-=4)L.push([x,WZ+(x<-40?(-40-x)*.15:0),H(x,WZ)]);for(let z=WZ-4;z>=-80;z-=6){const x=-64-(WZ-z)*.06;L.push([x,z,H(x,z)])}
  for(let x=GW/2;x<=64;x+=4)R.push([x,WZ+(x>40?(x-40)*.15:0),H(x,WZ)]);for(let z=WZ-4;z>=-80;z-=6){const x=64+(WZ-z)*.06;R.push([x,z,H(x,z)])}
  fortWall(G,solids,L,{H:WALLH,T:3,batter:.3,par:true,out:1});fortWall(G,solids,R,{H:WALLH,T:3,batter:.3,par:true,out:-1})}
 /* 홍예문(동문 자리, 문루 없이 무지개 문만 남은 모습) */const ag=archGate(G,solids,0,WZ,0,{W:GW,H:5.6,T:5,aw:3.6,ah:4.3,par:true,door:false});ag.group.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});
 {const LT=tex(256,96,(q,w,h)=>{q.fillStyle='#5a5650';q.fillRect(0,0,w,h);q.fillStyle='#2a2620';q.font='bold 50px serif';q.textAlign='center';q.fillText('蛟龍山城',w/2,66)});const bd=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.86),new THREE.MeshStandardMaterial({map:LT,roughness:.9}));bd.position.set(0,4.95,WZ+2.56);G.add(bd)}
 /* 문 앞 돌길·안내 비석 */{const SM=stoneMat();for(let z=WZ+3;z<70;z+=1.6){const s=new THREE.Mesh(new THREE.BoxGeometry(2.6+r()*.6,.14,1.3+r()*.2),SM);const x=.6*Math.sin(z*.05);s.position.set(x,H(x,z)+.03,z);s.rotation.y=(r()-.5)*.12;s.receiveShadow=true;G.add(s)}
  const st=(x,z,h,txt)=>{const ST=tex(96,384,(q,w,hh)=>{q.fillStyle='#8a867c';q.fillRect(0,0,w,hh);for(let i=0;i<400;i++){q.fillStyle=`rgba(${60+r()*60|0},${60+r()*60|0},${55+r()*60|0},.25)`;q.fillRect(r()*w,r()*hh,2,2)}q.fillStyle='#2a2620';q.font='bold 40px serif';q.textAlign='center';[...txt].forEach((ch,i)=>q.fillText(ch,w/2,52+i*46))});const b=new THREE.Mesh(new THREE.BoxGeometry(.7,h,.28),[M(0x8a867c),M(0x8a867c),M(0x8a867c),M(0x8a867c),new THREE.MeshStandardMaterial({map:ST,roughness:.9}),M(0x8a867c)]);const y=H(x,z);b.position.set(x,y+h/2+.3,z);b.castShadow=true;G.add(b);cam.push(b);const ba=new THREE.Mesh(new THREE.BoxGeometry(1.2,.3,.7),M(0x7a766c));ba.position.set(x,y+.15,z);G.add(ba);solids.push({cx:x,cz:z,r:.6,y0:y-1,y1:y+h+.4})};
  st(-4.2,34,2.4,'蛟龍山城');st(5.2,40,2.1,'東學農民軍')}
 const bh=(spec,y=0)=>{const n0=solids.length;const h=buildHall(Object.assign({mini,solids,light:false},spec));h.group.position.y+=y;G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=y;o.y1+=y}}return h};
 /* 선국사: 단 앞 돌 축대 + 보제루(누각) + 대웅전 + 요사 */
 {const SM=stoneMat();const cut=4;for(const sx of[-1,1]){const w2=new THREE.Mesh(new THREE.BoxGeometry(18-cut/2,TY+1.2,1.1),SM);w2.position.set(sx*(cut/2+(18-cut/2)/2),TY/2-.4,-19.6);w2.receiveShadow=true;G.add(w2);solids.push({x0:sx>0?cut/2:-18,x1:sx>0?18:-cut/2,y0:-1,y1:TY-.3,z0:-20.2,z1:-19})}
  for(let k=0;k<7;k++){const s=new THREE.Mesh(new THREE.BoxGeometry(cut,(k+1)*TY/7,.5),SM);s.position.set(0,(k+1)*TY/14,-19.2-k*.42);G.add(s)}}
 bh({x:0,z:-25,ry:0,W:11,D:5.5,nx:3,nz:2,FY:.5,PH:3.4,roof:'gable',name:'普濟樓',pillar:0x7a4a2a,bracket:'ik',bare:true,front:'open',back:'open',left:'wall',right:'wall',stairs:'none',roofScale:.95},TY);
 bh({x:0,z:-42,ry:0,W:12,D:8,nx:3,nz:3,FY:.9,PH:3.8,roof:'gable',name:'大雄殿',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1},TY);
 bh({x:-13,z:-36,ry:Math.PI/2,W:10,D:5,nx:4,nz:2,FY:.5,PH:2.7,roof:'gable',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.9},TY);
 bh({x:13,z:-36,ry:-Math.PI/2,W:8,D:5,nx:3,nz:2,FY:.5,PH:2.7,roof:'gable',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.9},TY);
 /* 우물(아흔아홉 우물 이야기): 돌 우물 몇 곳 */const WELLS=[[-9,6],[10,-4],[-6,-10],[7,12],[16,-46]];
 for(const[x,z]of WELLS){const y=H(x,z);const SM=stoneMat();for(let k=0;k<10;k++){const a=k/10*Math.PI*2;const s=new THREE.Mesh(new THREE.BoxGeometry(.5,.62,.3),SM);s.position.set(x+Math.cos(a)*.78,y+.31,z+Math.sin(a)*.78);s.rotation.y=-a+Math.PI/2;s.castShadow=true;G.add(s)}const w=new THREE.Mesh(new THREE.CircleGeometry(.62,20),M(0x2a3a3a,{roughness:.08,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(x,y+.35,z);G.add(w);solids.push({cx:x,cz:z,r:1,y0:y-1,y1:y+.7})}
 /* 솔숲(양쪽 산비탈) + 단풍 든 참나무 몇 */const clear=(x,z)=>Math.abs(x)<12&&z>-56&&z<72||Math.abs(z-WZ)<4.5||Math.abs(Math.abs(x)-64-(WZ-z)*.06)<4&&z<WZ;
 const PN=[];for(let i=0;i<1600&&PN.length<140;i++){const x=-105+r()*210,z=-95+r()*165;if(clear(x,z))continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.4))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 if(!mini){const BL=[];for(const[x,z]of[[-15,30],[15,28],[-16,-4],[17,2],[-20,-48],[21,-30],[-14,48],[14,56]]){BL.push([x,H(x,z),z,1.1,2.4,[0xc8642a,0xd89a3a,0x6e8a3a][BL.length%3]])}try{plantBroad(G,BL,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-10,ax:124,az:114,rise:.5,hmax:48,dir:{x:0,z:-1},dirAmp:1.3,seed:1593,trees:2600,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내 */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-3.4,50,3.2,'교룡산성','남원 교룡산을 두른 돌 산성이에요(사적). 둘레가 3km쯤이고, 백제 때 처음 쌓았다고 전해요. 임진왜란 때 승병장 처영이 고쳐 쌓았대요. 간추려 지었어요.');
 sp(3.2,WZ+5,2.6,'홍예문','무지개처럼 둥글게 돌을 짜 맞춘 성문이에요. 위의 문루는 없어지고 홍예만 남았어요. 성돌을 직접 쌓아 봐요!');
 sp(6.4,40,2.4,'동학농민군 주둔지','1894년 동학농민군 김개남 장군이 군사를 이끌고 이 산성에 머물렀어요.');
 sp(-9,8.6,2.2,'우물','성 안에 우물이 아흔아홉 개나 있었다는 이야기가 전해요. 오래 버티는 산성엔 물이 가장 중요했어요.');
 sp(3.4,-17,2.6,'선국사','산성 안에 있어 「산성절」이라고도 불러요. 신라 때 처음 세웠다고 전해요. 전쟁 때는 스님들이 성을 지켰어요.');
 sp(3.6,-36.4,2.4,'대웅전','선국사 대웅전이에요. 성을 지키던 승병들이 이곳에 머물렀다고 해요.');
 sp(-6,62,2.4,'발굴 탐지 자리','성문 밖 길가 흙 속에 옛 병사와 스님들의 물건이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 성돌 쌓기(12/08): 좌우로 오가는 성돌을 눌러 떨어뜨림. 아래 돌과 겹치는 만큼만 남고 삐져나온 쪽은 잘려 떨어짐. 열 켜를 쌓으면 끝. 딱 맞추면 소리 */
 window.__KRSTACK=()=>{if(document.getElementById('krP'))return;const ctx=window.__H3.ctx();
  const cv=document.createElement('canvas');cv.id='krC';cv.style.cssText='position:fixed;inset:0;z-index:55;width:100%;height:100%;touch-action:none';document.body.appendChild(cv);const q=cv.getContext('2d');cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;
  const W=cv.width,Hh=cv.height,GOAL=10,LH=Math.min(Hh/16,W/14),BW=Math.min(W*.42,LH*7.5),bx=W/2-BW/2;const rows=[{x:bx,w:BW,c:'#8a8478'}];const falls=[];let cur=null,done=false,perfect=0,sumR=0,spd=W*.32,t0=performance.now()/1000;const R=(a,b)=>a+Math.random()*(b-a);
  const newStone=()=>{const top=rows[rows.length-1];const dir=rows.length%2?1:-1;cur={x:dir>0?-top.w:W,w:top.w,dir,c:['#9a948a','#8e887c','#a49e92','#8a8276'][rows.length%4]};spd=W*(.28+rows.length*.025)};newStone();
  const d=document.createElement('div');d.id='krP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#26241e;border:3px solid #b8ac90;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f0ece0;width:200px;user-select:none";document.body.appendChild(d);
  const info=()=>{d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#e8d8a8">🧱 성돌 쌓기</b><div style="font:18px 'Do Hyeon',sans-serif;margin:4px 0">${rows.length-1} / ${GOAL}켜</div><div style="font-size:12px">움직이는 돌이 아래 돌 위에 왔을 때 화면을 눌러요(스페이스도 돼요). 삐져나온 만큼 잘려 나가요</div>`};info();
  const snd=(f,len,type='sine')=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.06,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const drop=()=>{if(done||!cur)return;const top=rows[rows.length-1];let x0=Math.max(cur.x,top.x),x1=Math.min(cur.x+cur.w,top.x+top.w);if(Math.abs(cur.x-top.x)<LH*.12){x0=top.x;x1=top.x+top.w;perfect++;snd(880,.25);}else snd(220,.12,'triangle');
   const y=Hh-LH*(rows.length+1)-LH*.6;if(x1-x0<=2){falls.push({x:cur.x,w:cur.w,y,vy:0,c:cur.c});cur=null;fin(false);return}
   if(cur.x<x0)falls.push({x:cur.x,w:x0-cur.x,y,vy:0,c:cur.c});if(cur.x+cur.w>x1)falls.push({x:x1,w:cur.x+cur.w-x1,y,vy:0,c:cur.c});
   sumR+=(x1-x0)/top.w;rows.push({x:x0,w:x1-x0,c:cur.c});info();if(rows.length-1>=GOAL){cur=null;fin(true);return}newStone()};
  cv.onpointerdown=()=>drop();const kd=e=>{if(e.code==='Space'){e.preventDefault();drop()}};addEventListener('keydown',kd);
  const fin=ok=>{if(done)return;done=true;const n=rows.length-1;const avg=n?sumR/n:0;const Q=ok?Math.max(55,Math.min(100,Math.round(30+70*avg+perfect*2))):Math.round(n/GOAL*55);const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{ctx.done('kyoryong_stack',Q,'성돌 쌓기')}catch(e){}window.__KRQ=Q;
   setTimeout(()=>{cv.remove();removeEventListener('keydown',kd);d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#e8d8a8">${ok?'성벽 열 켜를 다 쌓았어요!':n+'켜에서 무너졌어요'}</b><div style="font-size:13px;margin:4px 0">옛 성벽은 아래 큰 돌 위에 돌을 조금씩 안으로 물려 쌓아(퇴물림) 무너지지 않게 했어요. 딱 맞춘 돌 ${perfect}개!</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="krX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#b8ac90;color:#26241e">닫기</button>`;d.querySelector('#krX').onclick=()=>d.remove()},900)};
  const stone=(x,y,w,c,seed)=>{q.fillStyle=c;q.fillRect(x,y,w,LH-3);q.fillStyle='rgba(255,255,255,.08)';q.fillRect(x,y,w,LH*.18);q.fillStyle='rgba(0,0,0,.18)';q.fillRect(x,y+LH*.75,w,LH*.22);q.strokeStyle='rgba(40,36,30,.55)';q.lineWidth=2;let s=seed;for(let k=LH*1.3;k<w-LH*.4;k+=LH*(1.1+((s=(s*9301+49297)%233280)/233280)*.8)){q.beginPath();q.moveTo(x+k,y);q.lineTo(x+k+((s%7)-3),y+LH-3);q.stroke()}};
  let last=performance.now();const loop=()=>{if(!document.getElementById('krC'))return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
   const g=q.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#a8c4d8');g.addColorStop(.7,'#d8e0d0');g.addColorStop(1,'#7a8a52');q.fillStyle=g;q.fillRect(0,0,W,Hh);q.fillStyle='#5a7040';q.beginPath();q.moveTo(0,Hh*.62);for(let x=0;x<=W;x+=W/12)q.lineTo(x,Hh*.55+Math.sin(x*.004)*Hh*.06);q.lineTo(W,Hh);q.lineTo(0,Hh);q.fill();
   q.fillStyle='#6a6450';q.fillRect(0,Hh-LH*.6,W,LH*.6);
   rows.forEach((o,i)=>stone(o.x,Hh-LH*(i+1)-LH*.6+3,o.w,o.c,i*37+11));
   if(cur&&!done){cur.x+=cur.dir*spd*dt;if(cur.x+cur.w>W*.92&&cur.dir>0)cur.dir=-1;if(cur.x<W*.08&&cur.dir<0)cur.dir=1;const y=Hh-LH*(rows.length+1)-LH*.6;q.globalAlpha=.25;q.fillStyle='#fff8d0';const top=rows[rows.length-1];q.fillRect(top.x,y+3,top.w,LH-3);q.globalAlpha=1;stone(cur.x,y+3,cur.w,cur.c,rows.length*37+11)}
   for(const f of falls){f.vy+=Hh*2.2*dt;f.y+=f.vy*dt;stone(f.x,f.y,f.w,f.c,5)}
   requestAnimationFrame(loop)};loop();
  window.__KRG={get cur(){return cur},get top(){return rows[rows.length-1]},drop,get rows(){return rows.length-1}};try{ctx.say('성돌을 차곡차곡 쌓아요!',2.2)}catch(e){}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'쇠 화살촉',h:'성을 지키던 병사가 쏘던 화살의 쇠 촉이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.03,.14,4),M(0x5a4a3a,{metalness:.5}));c.rotation.z=Math.PI/2;g.add(c)})},
  {n:'백자 접시 조각',h:'조선 때 성 안 사람들이 쓰던 흰 접시 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.13,.1,.04,14,1,true,0,2.2),M(0xe8e4d8,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 때 쓰던 엽전이에요. 가운데 네모 구멍이 있어요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'기와 조각',h:'선국사 지붕을 덮던 옛 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})}];
 window.__KRDIG=()=>{window.__DETECT&&window.__DETECT({key:'kyoryong_dig',title:'교룡산성 발굴 탐지',emoji:'⛏️',bg:'#26241e',count:4,TL:150,cand:[[-6,62],[6,58],[-8,44],[8,30],[-6,4],[6,-8],[-8,-14],[8,8]],items:ITEMS,intro:'교룡산성 길가 흙 속에 옛 병사와 스님들의 물건이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'교룡산성은 임진왜란과 동학농민운동 때 사람들이 기대어 싸운 산성이에요.'})};
 /* 밤: 대웅전·보제루 불빛 */const NL=[];if(!mini){for(const[x,y,z]of[[0,TY+3,-37.5],[0,TY+2.6,-25],[0,3,WZ+3]]){const L=new THREE.PointLight(0xffc080,0,18,1.5);L.position.set(x,y,z);G.add(L);NL.push(L)}}
 let nk=0;const tick=(P,dt)=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,(dt||.016)*2);for(const L of NL)L.intensity=nk*7};
 const meta={quest:{t:'교룡산성 오르기',d:'돌길을 따라 홍예문을 지나 성 안 우물을 보고, 선국사 보제루 아래로 올라 대웅전까지 가 보세요.',steps:[['교룡산성','교룡산성'],['홍예문','홍예문'],['우물','우물'],['선국사','선국사'],['대웅전','대웅전']]},
  title:'남원 교룡산성',hint:'교룡산성을 공개 사진·수치로 간추려 지었어요. 홍예문 앞에서 성돌 쌓기를 해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:-4.6,z:58,lines:['남원 교룡산성','사적 · 교룡산 돌 산성','홍예문 · 선국사 · 우물','간추려 지음']}},
  npc:[['carpenter',[[-3,56],[-1,56],[-1,60],[-3,60]]]],bounds:[-110,110,-95,72],level:P=>P.z>WZ?'교룡산성 문 밖':P.z<-20?'선국사':'교룡산성 안',camCap:()=>Infinity,
  baseAt:(x,z)=>{if(Math.abs(x)<2&&z<-19&&z>-22.4)return TY*Math.min(1,(-19-z)/3.2);return H(x,z)},fillAvoid:(x,z)=>Math.abs(x)<26&&z>-58&&z<74,tick,
  mini:{S:1.2,ox:0,oz:-8,draw(g,X,Z,S){g.fillStyle='#6a8238';g.fillRect(0,0,300,300);g.fillStyle='#b8a682';g.fillRect(X(-2),Z(-22),4*S,92*S);g.fillStyle='#c4b69a';g.fillRect(X(-18),Z(-52),36*S,32*S);g.fillStyle='#8a8478';g.fillRect(X(-64),Z(WZ-1.5),58.5*S,3*S);g.fillRect(X(5.5),Z(WZ-1.5),58.5*S,3*S);g.fillRect(X(-68),Z(-80),3*S,100*S);g.fillRect(X(65),Z(-80),3*S,100*S);g.fillStyle='#8a3a26';for(const[x,z,w,d]of[[0,-25,11,5.5],[0,-42,12,8],[-13,-36,5,10],[13,-36,5,8]])g.fillRect(X(x-w/2),Z(z-d/2),w*S,d*S);g.fillStyle='#2a3a3a';for(const[x,z]of WELLS){g.beginPath();g.arc(X(x),Z(z),1.2*S,0,7);g.fill()}}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:64,yaw:Math.PI},size:{}},meta)}

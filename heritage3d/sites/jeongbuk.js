/* 청주 정북동 토성 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(배치 어림).
   정북동 토성(사적): 청주 미호천 가 들판에 흙을 켜켜이 다져 쌓은(판축) 네모난 흙성. 한 변 약 170m, 둘레 약 675m, 남은 높이 3~5m.
   네 변 가운데쯤 문 터가 있고, 성벽 바깥으로 해자(물도랑)를 둘렀음. 발굴로 원삼국 시대(2세기 무렵) 쌓은 것으로 봄.
   오늘날은 성 안이 너른 풀밭이고 서쪽 성벽 위 소나무와 해 질 녘 풍경으로 이름남.
   놀이: 판축 다지기(흙을 한 켜씩 공이로 다져 성벽 올리기), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildJeongbuk(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(415);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 성벽: 둥근 모서리 네모(초타원), 가운데 선까지 85m, 높이 4m, 윗면 3m·아랫너비 14m. 네 변 가운데 문 터(너비 8m) */
 const HALF=85,WH=4,MO=105;const sqd=(x,z)=>Math.pow(Math.pow(Math.abs(x),8)+Math.pow(Math.abs(z),8),1/8);
 const gateCut=(x,z)=>{const ax=Math.abs(x),az=Math.abs(z);const along=ax>az?az:ax;/* 문 터는 변 가운데(along 작을 때). 남문만 살짝 서쪽으로 */const off=(az>ax&&z>0)?Math.abs(x+6):along;return ss((off-4)/2.6)};
 const wallH=(x,z)=>{const t=Math.abs(sqd(x,z)-HALF);return WH*ss((7-t)/5.5)*gateCut(x,z)};
 const moat=(x,z)=>{const t=Math.abs(sqd(x,z)-MO);let m=-1.3*ss((4.2-t)/2.6);/* 남문 앞 해자 건너는 흙길(둑) */if(z>0&&Math.abs(x+6)<5)m*=ss((Math.abs(x+6)-2.6)/2.4);return m};
 /* 논: 해자 바깥, 논둑 격자(20×14m) */const paddy=(x,z)=>{if(sqd(x,z)<MO+6)return 0;const u=((x+300)%20)/20,v=((z+300)%14)/14;const e=Math.min(u,1-u)*20,f=Math.min(v,1-v)*14;return Math.min(e,f)<.5?.28:0};
 const H=(x,z)=>wallH(x,z)+moat(x,z)+paddy(x,z);
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3200;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[80,80]);
  const g=new THREE.PlaneGeometry(320,320,240,240);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const d=sqd(x,z);const wh=wallH(x,z);
   const path=(Math.abs(x+6)<1.4&&z>0&&d<MO+30)||(Math.abs(x)<1.4&&z<0&&d<HALF+8)||(Math.abs(z)<1.2&&d<HALF+8);
   if(path)c.set('#b09a72');else if(wh>.15)c.set(wh>WH-.6?'#7d8a48':'#6f7f3e').offsetHSL(0,0,(r()-.5)*.03);else if(moat(x,z)<-.3)c.set('#5a6a44');else if(d>MO+6){if(paddy(x,z)>.1)c.set('#8a8a5a');else{const cell=Math.floor((x+300)/20)*7+Math.floor((z+300)/14);c.set(['#7f9a3e','#8aa246','#76933a','#93a84e'][((cell%4)+4)%4]).offsetHSL(0,0,(r()-.5)*.02)}}else c.set('#6c8a3c').offsetHSL(0,0,(r()-.5)*.035);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[160,160])}
 /* 해자 물(얕게 고인 물): 가운데 뚫린 네모 판 */{const o=MO+2.8,i=MO-2.8;const sh=new THREE.Shape();sh.moveTo(-o,-o);sh.lineTo(o,-o);sh.lineTo(o,o);sh.lineTo(-o,o);sh.closePath();const hl=new THREE.Path();hl.moveTo(-i,-i);hl.lineTo(-i,i);hl.lineTo(i,i);hl.lineTo(i,-i);hl.closePath();sh.holes.push(hl);const w=new THREE.Mesh(new THREE.ShapeGeometry(sh),M(0x34586a,{roughness:.08,metalness:.3,transparent:true,opacity:.86}));w.rotation.x=-Math.PI/2;w.position.y=-.82;w.userData.noFill=true;G.add(w)}
 /* 먼 둘레 낮은 산(미호천 들판 너머) */{const hm=M(0x5a7048,{roughness:1});for(let i=0;i<16;i++){const a=i/16*Math.PI*2+r()*.2,R=250+r()*40;const s=new THREE.Mesh(new THREE.SphereGeometry(40+r()*30,16,8,0,Math.PI*2,0,Math.PI/2),hm);s.scale.y=.25+r()*.15;s.position.set(Math.cos(a)*R,-2,Math.sin(a)*R);G.add(s)}}
 /* 성벽 자른 면 전시(판축 켜): 남문 터 안쪽 동편, 길이 6m 단면 */const CX=14,CZ=70;{const L=tex(64,256,(q,w,h)=>{for(let y=0;y<h;y+=8){const k=(y/8)%3;q.fillStyle=['#8a6a42','#a8875a','#6e5536'][k];q.fillRect(0,y,w,8);q.fillStyle='rgba(0,0,0,.18)';q.fillRect(0,y+7,w,1)}},[.3,.3]);
  const sh=new THREE.Shape();sh.moveTo(-7,0);sh.lineTo(-1.5,WH);sh.lineTo(1.5,WH);sh.lineTo(7,0);sh.closePath();const gg=new THREE.ExtrudeGeometry(sh,{depth:3,bevelEnabled:false});gg.translate(0,0,-1.5);gg.scale(.45,.45,.45);
  const sec=new THREE.Mesh(gg,[new THREE.MeshStandardMaterial({map:L,roughness:1}),M(0x6f7f3e)]);sec.position.set(CX,0,CZ);sec.rotation.y=Math.PI/2;sec.castShadow=sec.receiveShadow=true;G.add(sec);solids.push({x0:CX-.8,x1:CX+.8,y0:0,y1:2,z0:CZ-3.3,z1:CZ+3.3});
  const pl=new THREE.Mesh(new THREE.BoxGeometry(.12,1.1,1.6),M(0x5a4630));pl.position.set(CX+1.6,.55,CZ+4.2);G.add(pl);
  /* 공이(달고) 두 자루 */for(const dz of[-1.2,1.2]){const g2=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.6,8),M(0x8a6a48));st.position.y=.8;g2.add(st);const hd=new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,.34,10),M(0x6a5236));hd.position.y=.17;g2.add(hd);g2.position.set(CX-1.6,0,CZ+dz);g2.rotation.z=.25;G.add(g2)}}
 /* 서쪽 성벽 위 소나무(이곳 이름난 풍경) + 북쪽 몇 그루 */const PN=[];for(let i=0;i<9;i++){const z=-60+i*14+(r()-.5)*6;PN.push([-HALF+(r()-.5)*1.5,z,8+r()*4,(r()-.5)*.25])}for(const x of[-40,-22,30]){PN.push([x+(r()-.5)*3,-HALF+(r()-.5)*1.5,7+r()*3,0])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h,lean]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;o.rotation.z=lean;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 /* 문 터 표석 */const stone=(x,z,ry,txt)=>{const g=new THREE.Group();const s=new THREE.Mesh(new THREE.BoxGeometry(.9,1.3,.28),M(0x8a8478,{roughness:.85}));s.position.y=.65;g.add(s);const T=tex(128,192,(q,w,h)=>{q.fillStyle='#8a8478';q.fillRect(0,0,w,h);q.fillStyle='#2a2620';q.font="bold 34px 'Noto Serif KR',serif";q.textAlign='center';[...txt].forEach((ch,i)=>q.fillText(ch,w/2,48+i*44))},[1,1]);const f=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.2),new THREE.MeshStandardMaterial({map:T,roughness:.9}));f.position.set(0,.68,.145);g.add(f);g.position.set(x,0,z);g.rotation.y=ry;G.add(g);solids.push({cx:x,cz:z,r:.6,y0:0,y1:1.4})};
 stone(-1,HALF-12,0,'남문터');stone(5,-HALF+12,Math.PI,'북문터');stone(HALF-12,5,-Math.PI/2,'동문터');stone(-HALF+12,-5,Math.PI/2,'서문터');
 /* 안내 */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-6,HALF+14,3.4,'정북동 토성','청주 미호천 가 들판에 흙을 다져 쌓은 네모난 성이에요(사적). 한 변이 약 170m, 둘레 약 675m예요. 발굴해 보니 원삼국 시대, 2세기 무렵에 쌓은 것으로 봐요. 간추려 지었어요.');
 sp(CX+2.6,CZ+2,2.4,'판축 성벽 자른 면','흙을 한 켜씩 펴고 공이(달고)로 쿵쿵 다져 쌓는 것을 판축이라 해요. 성벽을 잘라 보면 얇은 흙 켜가 줄무늬처럼 보여요. 직접 다져 봐요.');
 sp(-HALF+8,-20,3,'서쪽 성벽 소나무','서쪽 성벽 위 소나무 줄은 해 질 녘 노을과 함께 정북동 토성의 이름난 풍경이에요. 성벽 위로 올라가 걸어 봐요.');
 sp(-HALF-20,30,3,'해자','성벽 바깥을 빙 둘러 판 물도랑이에요. 적이 성벽에 쉽게 다가오지 못하게 했어요.');
 sp(-6,HALF-2,2.6,'남문 터','네 변 가운데쯤 성 안팎을 드나들던 문 터가 있어요. 지금은 성벽이 끊긴 자리로 남았어요.');
 sp(-30,40,2.4,'발굴 탐지 자리','성 안 땅속에 옛 사람들의 흔적이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 판축 다지기(12/08): 흙 한 켜를 펴면 공이가 오르내려요. 공이가 초록 칸에 올 때 눌러(스페이스·누르기) 세 번 다지면 한 켜 완성. 여덟 켜를 쌓으면 성벽 완성. 75초 */
 window.__JBRAM=()=>{if(document.getElementById('jbP'))return;const H3=window.__H3,ctx=H3.ctx();try{H3.tp(CX+2.6,CZ+2,0)}catch(e){}
  const cv=document.createElement('canvas');cv.id='jbC';cv.style.cssText='position:fixed;inset:0;z-index:55;width:100%;height:100%;touch-action:none';document.body.appendChild(cv);const q=cv.getContext('2d');cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;
  const LAY=8,HIT=3,TL=75;let lay=0,hits=0,miss=0,ph=0,spd=2.2,done=false,t0=performance.now()/1000,last=t0,flash=0,thud=0;
  const d=document.createElement('div');d.id='jbP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#2a2218;border:3px solid #c8a060;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f4ead8;box-shadow:0 6px 18px rgba(0,0,0,.35);width:210px;user-select:none";document.body.appendChild(d);
  d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#f0c878">🪵 판축 다지기</b><div id="jbS" style="font:17px 'Do Hyeon',sans-serif;margin:4px 0">0 / ${LAY}켜</div><div style="height:8px;background:#3a3024;border-radius:4px;overflow:hidden"><div id="jbB" style="height:100%;width:0;background:#c8a060"></div></div><div id="jbG" style="font-size:12px;color:#f0c878;margin-top:4px">공이가 초록 칸에 오면 눌러요(스페이스)</div><div id="jbT" style="font-size:13px;margin-top:4px">${TL}초</div>`;
  const snd=(f,len,type='sine')=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.06,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const pos=()=>.5+.5*Math.sin(ph);/* 0=위 1=바닥 */const ZONE=[.86,1.01];
  const hit=()=>{if(done)return;const y=pos();if(y>=ZONE[0]){hits++;thud=.25;snd(90,.25,'triangle');if(hits>=HIT){hits=0;lay++;spd+=.35;snd(330+lay*30,.2);if(lay>=LAY){fin();return}}}else{miss++;flash=.35;snd(170,.25,'sawtooth')}info()};
  const info=()=>{d.querySelector('#jbS').textContent=lay+' / '+LAY+'켜 · '+'●'.repeat(hits)+'○'.repeat(HIT-hits);d.querySelector('#jbB').style.width=(lay/LAY*100)+'%'};info();
  const onKey=e=>{if(e.code==='Space'&&e.type==='keydown'&&!e.repeat){e.preventDefault();hit()}};addEventListener('keydown',onKey,true);cv.onpointerdown=e=>{e.preventDefault();hit()};
  const cleanup=()=>{removeEventListener('keydown',onKey,true);cv.remove()};
  const fin=()=>{if(done)return;done=true;cleanup();const ok=lay>=LAY;const el=performance.now()/1000-t0;const Q=ok?Math.max(60,Math.round(100-miss*4-Math.max(0,el-40)*.6)):Math.round(lay/LAY*60);const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{ctx.done('jeongbuk_ram',Q,'판축 다지기')}catch(e){}window.__JBQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0c878">${ok?'성벽 여덟 켜를 다 쌓았어요!':lay+'켜까지 쌓았어요'}</b><div style="font-size:13px;margin:4px 0">흙을 얇게 펴고 단단히 다지기를 수백 번 되풀이해 높이 몇 m의 성벽을 올렸어요. 그래서 1,800년이 지나도 무너지지 않고 남았어요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="jbX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#c8a060;color:#2a2218">닫기</button>`;d.querySelector('#jbX').onclick=()=>d.remove()};
  const loop=()=>{if(!d.isConnected){if(!done)cleanup();return}const now=performance.now()/1000,dt=Math.min(.05,now-last);last=now;flash=Math.max(0,flash-dt);thud=Math.max(0,thud-dt);
   if(!done){ph+=dt*spd;const left=Math.max(0,TL-(now-t0));d.querySelector('#jbT').textContent=Math.ceil(left)+'초';if(left<=0){fin();return}
    const W=cv.width,Hh=cv.height,S=Math.min(W,Hh)/10;q.clearRect(0,0,W,Hh);q.fillStyle=flash>0?'rgba(90,30,20,.55)':'rgba(30,24,16,.55)';q.fillRect(0,0,W,Hh);
    /* 거푸집 판자 + 쌓인 켜 */const bx=W/2-S*2.6,bw=S*5.2,base=Hh*.8,lh=S*.32;q.fillStyle='#5a4228';q.fillRect(bx-S*.3,base-lh*LAY-S*.6,S*.3,lh*LAY+S*.6);q.fillRect(bx+bw,base-lh*LAY-S*.6,S*.3,lh*LAY+S*.6);
    for(let k=0;k<lay;k++){q.fillStyle=['#8a6a42','#a8875a','#6e5536'][k%3];q.fillRect(bx,base-lh*(k+1),bw,lh);q.fillStyle='rgba(0,0,0,.2)';q.fillRect(bx,base-lh*(k+1),bw,2)}
    const top=base-lh*lay;q.fillStyle='#c4a274';q.fillRect(bx,top-lh*(1-hits/HIT*.6),bw,lh*(1-hits/HIT*.6));
    /* 공이 */const y=pos();const ry=top-lh-S*2.4+y*S*2.2;q.fillStyle='#8a6a48';q.fillRect(W/2-S*.08,ry-S*2.2,S*.16,S*2.2);q.fillStyle='#6a5236';q.fillRect(W/2-S*.4,ry,S*.8,S*.45);
    if(thud>0){q.strokeStyle=`rgba(255,220,150,${thud*3})`;q.lineWidth=3;q.beginPath();q.arc(W/2,top,S*(1.4-thud*2),Math.PI,0);q.stroke()}
    /* 박자 막대 */const gx=W/2+S*3.6,gy=Hh*.25,gh=Hh*.5;q.fillStyle='#3a3024';q.fillRect(gx,gy,S*.4,gh);q.fillStyle='rgba(110,200,110,.85)';q.fillRect(gx,gy+gh*ZONE[0],S*.4,gh*(1-ZONE[0]));q.fillStyle='#ffe0a0';q.fillRect(gx-S*.15,gy+gh*y-3,S*.7,6)}
   requestAnimationFrame(loop)};loop();
  window.__JBG={hit,get lay(){return lay},get pos(){return pos()}};try{ctx.say('흙을 펴고 공이로 쿵쿵 다져요!',2.2)}catch(e){}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'민무늬 토기 조각',h:'성을 쌓던 무렵 사람들이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.08,10,1,true,0,2),M(0x9a6a48,{side:THREE.DoubleSide})))})},
  {n:'쇠도끼',h:'나무를 베고 흙을 다루던 쇠 연장이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.16,.03,.08),M(0x4a3a30,{metalness:.5})))})},
  {n:'숫돌',h:'쇠 연장을 갈던 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.04,.06),M(0x8a8478)))})},
  {n:'불탄 쌀',h:'미호천 들판에서 거둔 쌀이 까맣게 탄 채 남았어요.',mk:mk(g=>{for(let i=0;i<7;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.018,6,4),M(0x2a2420));b.scale.set(1,.6,.6);b.position.set((Math.random()-.5)*.1,0,(Math.random()-.5)*.1);g.add(b)}})}];
 window.__JBDIG=()=>{window.__DETECT&&window.__DETECT({key:'jeongbuk_dig',title:'정북동 토성 발굴 탐지',emoji:'⛏️',bg:'#2a2218',count:4,TL:150,cand:[[-30,40],[30,-30],[-40,-40],[40,30],[-10,-50],[50,-10],[-55,10],[20,50]],items:ITEMS,intro:'정북동 토성 안 땅속에 옛 사람들의 흔적이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'정북동 토성은 미호천 들판을 다스리던 사람들이 쌓은 성이에요.'})};
 /* 밤: 노을 뒤 별 */const stars=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:500},()=>{const a=r()*6.28,e=.12+r()*1.3,R=180;return[Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R]}).flat(),3)),new THREE.PointsMaterial({color:0xffffff,size:1.4,sizeAttenuation:false,transparent:true,opacity:0}));G.add(stars);
 let nk=0;const tick=(P,dt)=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,(dt||.016)*2);stars.material.opacity=nk};
 const meta={quest:{t:'정북동 토성 한 바퀴',d:'남문 터로 들어가 흙 성벽에 올라 서쪽 소나무 길을 걷고, 판축 자른 면과 해자를 둘러보세요.',steps:[['토성','정북동 토성'],['판축','판축 성벽 자른 면'],['소나무','서쪽 성벽 소나무'],['해자','해자']]},
  title:'청주 정북동 토성',hint:'미호천 들판의 네모난 흙성을 공개 사진·수치로 간추려 지었어요. 성벽에 올라 한 바퀴 걷고, 판축 다지기를 해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:-1.2,z:MO+9,lines:['청주 정북동 토성','사적 · 2세기 무렵 흙성','판축 성벽 · 해자 · 소나무','간추려 지음']}},
  npc:[['carpenter',[[1,MO+12],[5,MO+12],[5,MO+18],[1,MO+18]]]],bounds:[-150,150,-150,150],level:P=>sqd(P.x,P.z)>HALF+8?'성 밖 들판':P.y>2.5?'성벽 위':'토성 안',camCap:()=>Infinity,baseAt:(x,z)=>H(x,z),fillAvoid:()=>true/* 성 안은 실제처럼 탁 트인 풀밭, 논은 비움 */,tick,
  mini:{S:.85,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#86a046';g.fillRect(0,0,300,300);g.strokeStyle='#4a6a6a';g.lineWidth=5*S;g.strokeRect(X(-MO),Z(-MO),MO*2*S,MO*2*S);g.strokeStyle='#5e7234';g.lineWidth=12*S;g.strokeRect(X(-HALF),Z(-HALF),HALF*2*S,HALF*2*S);g.fillStyle='#6c8a3c';g.fillRect(X(-HALF+6),Z(-HALF+6),(HALF-6)*2*S,(HALF-6)*2*S);g.fillStyle='#86a046';for(const[x,z,w,h]of[[-10,HALF-8,8,16],[1,-HALF-8,8,16],[HALF-8,-4,16,8],[-HALF-8,-4,16,8]])g.fillRect(X(x),Z(z),w*S,h*S);g.fillStyle='#2f5a2c';for(const[x,z]of PN){g.beginPath();g.arc(X(x),Z(z),2.2*S,0,7);g.fill()}}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:-6,z:MO+16,yaw:Math.PI},size:{}},meta)}

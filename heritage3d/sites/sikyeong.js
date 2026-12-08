/* 담양 식영정 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(배치·크기 어림).
   식영정(명승, 「담양 소쇄원 일원」과 함께 가사문학의 고장): 1560년 김성원이 스승이자 장인 임억령을 위해 지은 정자. 「그림자도 쉬어 가는 정자」라는 뜻.
   광주호(옛 자미탄·창계천)를 내려다보는 작은 언덕 위 정면 두 칸 팔작지붕 정자, 둘레에 늙은 소나무. 송강 정철이 이곳 경치를 노래한 가사 「성산별곡」을 지었음.
   언덕 아래 김성원의 서하당과 연못 곁 부용당(다시 지음). 여름이면 배롱나무 꽃이 붉게 핌.
   놀이: 배롱나무 꽃잎 받기, 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildSikyeong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1560);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 언덕(가운데 0,-8, 꼭대기 반지름 7m·높이 9m) · 북쪽 광주호(z<-34 바닥 -4) · 남쪽 들 */
 const KX=0,KZ=-8,KH=9;const lakeZ=x=>-34+6*Math.sin(x*.035);
 const H=(x,z)=>{const d=Math.hypot(x-KX,(z-KZ)*1.1);let h=KH*ss((21-d)/13);const lz=lakeZ(x);if(z<lz)h=Math.max(h*ss((z-lz+14)/10),0)-4*ss((lz-z)/9);return h};
 /* 오르는 길: 남서쪽 들머리(-8,16)에서 꼭대기(-1,-2)로 굽어 오름 */const PATH=t=>[-8+7*t+2.4*Math.sin(t*Math.PI),16-18*t];
 const onPath=(x,z)=>{for(let i=0;i<=24;i++){const[px,pz]=PATH(i/24);if(Math.hypot(x-px,z-pz)<1.3)return true}return false};
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=198+(r()*57|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(220,200,180,160);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const top=Math.hypot(x-KX,(z-KZ)*1.1)<7.5;
   if(h<-.6)c.set('#7a6e5a');else if(onPath(x,z)||(Math.abs(x+8)<1.2&&z>16&&z<46))c.set('#b49e78');else if(top)c.set('#a8987a').offsetHSL(0,0,(r()-.5)*.03);else c.set(h>2?'#5f7f36':'#6a8a3c').offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[110,100])}
 /* 광주호 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(400,200),M(0x4a6e7a,{roughness:.05,metalness:.3,transparent:true,opacity:.86}));w.rotation.x=-Math.PI/2;w.position.set(0,-1.5,-134);w.userData.noFill=true;G.add(w);solids.push({x0:-200,x1:200,y0:-6,y1:-.6,z0:-240,z1:-38})}
 /* 오르는 돌계단(길 위 돌 디딤) */{const SM=stoneMat();for(let i=1;i<24;i++){const[x,z]=PATH(i/24);const[x2,z2]=PATH((i+1)/24);const y=H(x,z);const st=new THREE.Mesh(new THREE.BoxGeometry(1.7,.22,.55),SM);st.position.set(x,y+.02,z);st.rotation.y=Math.atan2(x2-x,z2-z);st.receiveShadow=true;G.add(st)}}
 const bh=(spec,y=0)=>{const n0=solids.length;const h=buildHall(Object.assign({mini,solids,light:false},spec));h.group.position.y+=y;G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=y;o.y1+=y}}return h};
 /* 식영정: 정면 2칸·옆 2칸 팔작, 한쪽 칸은 방(문), 나머지 마루 트임 */const SX=1,SZ=-9;bh({x:SX,z:SZ,ry:Math.PI*.92,W:5.6,D:5.2,nx:2,nz:2,FY:.7,PH:2.5,roof:'hip',name:'息影亭',pillar:0x7a5634,bracket:'ik',bare:true,front:'open',back:['wall','door'],left:'open',right:'door',stairs:'front',roofScale:.92},H(SX,SZ));
 /* 서하당·부용당(언덕 동쪽 아래) + 네모 연못 */bh({x:22,z:10,ry:-Math.PI/2,W:8,D:4.6,nx:3,nz:2,FY:.6,PH:2.6,roof:'hip',name:'棲霞堂',pillar:0x7a5634,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.9});
 bh({x:26,z:-6,ry:-Math.PI/2,W:5.4,D:4.2,nx:2,nz:2,FY:.9,PH:2.4,roof:'hip',name:'芙蓉堂',pillar:0x7a5634,bracket:'ik',bare:true,front:'open',back:'wall',left:'open',right:'open',stairs:'none',roofScale:.9});
 {const PX=18,PZ=-6;const SM=stoneMat();for(const[w,d,x,z]of[[9,.6,0,-3.6],[9,.6,0,3.6],[.6,7.8,-4.2,0],[.6,7.8,4.2,0]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.7,d),SM);b.position.set(PX+x,-.05,PZ+z);G.add(b)}const wt=new THREE.Mesh(new THREE.PlaneGeometry(7.8,6.6),M(0x3e6066,{roughness:.05,metalness:.3}));wt.rotation.x=-Math.PI/2;wt.position.set(PX,.12,PZ);wt.userData.noFill=true;G.add(wt);const lm=M(0x4e7a34,{roughness:.7,side:THREE.DoubleSide});for(let i=0;i<14;i++){const l=new THREE.Mesh(new THREE.CircleGeometry(.32+r()*.25,12),lm);l.rotation.x=-Math.PI/2;l.position.set(PX+(r()-.5)*6.4,.14,PZ+(r()-.5)*5.2);G.add(l)}solids.push({x0:PX-4.5,x1:PX+4.5,y0:-1,y1:.6,z0:PZ-3.9,z1:PZ+3.9})}
 /* 늙은 소나무: 정자 둘레, 호수 쪽으로 기움 */const PN=[[-6,-12,13,-.25],[7,-14,12,-.3],[-4,-2,11,.12],[6,-3,10,.1],[-9,-6,12,-.15]];
 /* 산비탈 솔숲 */const clear=(x,z)=>(Math.abs(x)<32&&z>-16)||Math.hypot(x-KX,(z-KZ)*1.1)<9||onPath(x,z)||Math.abs(x+8)<3&&z>12||Math.hypot(x-22,z-2)<14||z<lakeZ(x)+3;
 for(let i=0;i<1200&&PN.length<75;i++){const x=-100+r()*200,z=-34+r()*130;if(clear(x,z))continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*5,0])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h,lean]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;o.rotation.x=lean;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 /* 배롱나무(여름 붉은 꽃) */const BR=[[-12,10],[-3,20],[12,18],[30,4],[14,-12],[-14,-2],[8,6]];if(!mini){try{plantBroad(G,BR.map(([x,z],i)=>[x,H(x,z),z,.85,1.8,[0xd0507a,0xc8406e,0xe0709a][i%3]]),{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:0,ax:112,az:102,rise:.45,hmax:34,dir:{x:0,z:1},dirAmp:1,seed:1560,trees:2200,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내 */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-5,40,3.4,'식영정','1560년 김성원이 스승 임억령을 위해 지은 정자예요. 「그림자도 쉬어 가는 정자」라는 뜻이에요. 소쇄원 일원과 함께 가사문학의 고장 담양을 대표해요. 간추려 지었어요.');
 sp(SX-3.2,SZ+3.4,2.6,'식영정 마루','송강 정철이 이 언덕에서 바라본 사계절 경치를 노래한 가사 「성산별곡」을 지었어요. 아래로 광주호가 내려다보여요.');
 sp(-6,-16,2.6,'늙은 소나무','정자 둘레 소나무들이 호수 쪽으로 몸을 기울였어요. 옛 선비들은 이 솔 그늘에서 시를 지었어요.');
 sp(16,14,2.6,'서하당','김성원이 살던 집이에요. 곁 연못가에 부용당이 있어요(다시 지음).');
 sp(-12,14,2.4,'배롱나무 꽃잎 받는 자리','여름 석 달 백 일 동안 붉은 꽃이 핀다고 백일홍나무라고도 불러요. 떨어지는 꽃잎을 받아 봐요.');
 sp(-24,24,2.4,'발굴 탐지 자리','정자 둘레 흙 속에 옛 선비들의 물건이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 배롱나무 꽃잎 받기(12/08): 바구니(←→ 또는 끌기)로 떨어지는 붉은 꽃잎을 받아요. 마른 잎은 피해요. 45초에 꽃잎 30장 */
 window.__SYPET=()=>{if(document.getElementById('syP'))return;const H3=window.__H3,ctx=H3.ctx();try{H3.tp(-12,14,0)}catch(e){}
  const cv=document.createElement('canvas');cv.id='syC';cv.style.cssText='position:fixed;inset:0;z-index:55;width:100%;height:100%;touch-action:none';document.body.appendChild(cv);const q=cv.getContext('2d');cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;
  const GOAL=30,TL=45;let got=0,bad=0,bx=.5,keyL=false,keyR=false,done=false,t0=performance.now()/1000,last=t0,next=0;const P=[];
  const d=document.createElement('div');d.id='syP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#2a1a22;border:3px solid #e0709a;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f8e8ee;width:200px;user-select:none";document.body.appendChild(d);
  d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#ffb0c8">🌸 배롱나무 꽃잎 받기</b><div id="syS" style="font:18px 'Do Hyeon',sans-serif;margin:4px 0">0 / ${GOAL}장</div><div style="font-size:12px">←→ 또는 끌어서 바구니를 옮겨요. 마른 잎은 피해요</div><div id="syT" style="font-size:13px;margin-top:4px">${TL}초</div>`;
  const snd=(f,len,type='sine')=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.05,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const onKey=e=>{if(e.code==='ArrowLeft'||e.code==='KeyA'){keyL=e.type==='keydown';e.preventDefault()}if(e.code==='ArrowRight'||e.code==='KeyD'){keyR=e.type==='keydown';e.preventDefault()}};addEventListener('keydown',onKey,true);addEventListener('keyup',onKey,true);
  cv.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')bx=Math.min(.95,Math.max(.05,e.clientX/innerWidth))};cv.onpointerdown=e=>{bx=Math.min(.95,Math.max(.05,e.clientX/innerWidth))};
  const cleanup=()=>{removeEventListener('keydown',onKey,true);removeEventListener('keyup',onKey,true);cv.remove()};
  const fin=()=>{if(done)return;done=true;cleanup();const ok=got>=GOAL;const Q=ok?Math.max(60,Math.round(100-bad*6)):Math.round(got/GOAL*60);const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{ctx.done('sikyeong_petal',Q,'배롱나무 꽃잎 받기')}catch(e){}window.__SYQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#ffb0c8">${ok?'꽃잎 서른 장을 다 받았어요!':'꽃잎 '+got+'장을 받았어요'}</b><div style="font-size:13px;margin:4px 0">배롱나무는 줄기가 매끈해 「간지럼나무」라고도 해요. 옛 선비들은 정자 곁에 즐겨 심었어요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="syX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#e0709a;color:#2a1a22">닫기</button>`;d.querySelector('#syX').onclick=()=>d.remove()};
  const loop=()=>{if(!d.isConnected){if(!done)cleanup();return}const now=performance.now()/1000,dt=Math.min(.05,now-last);last=now;
   if(!done){if(keyL)bx-=dt*.9;if(keyR)bx+=dt*.9;bx=Math.min(.95,Math.max(.05,bx));if(now>next){P.push({x:.06+Math.random()*.88,y:-.05,v:.16+Math.random()*.14+Math.min(.12,(now-t0)*.003),w:Math.random()*6,bad:Math.random()<.22});next=now+.42+Math.random()*.4}
    const W=cv.width,Hh=cv.height,S=Math.min(W,Hh)/10;q.clearRect(0,0,W,Hh);q.fillStyle='rgba(30,20,26,.5)';q.fillRect(0,0,W,Hh);const BY=.86,BW=.12;
    for(let i=P.length-1;i>=0;i--){const p=P[i];p.y+=p.v*dt;p.w+=dt*3;const px=(p.x+Math.sin(p.w)*.02)*W,py=p.y*Hh;if(p.y>=BY-.02&&p.y<=BY+.03&&Math.abs(p.x-bx)<BW/2){P.splice(i,1);if(p.bad){bad++;snd(180,.2,'sawtooth')}else{got++;snd(700+got*10,.12)}continue}if(p.y>1.05){P.splice(i,1);continue}
     q.save();q.translate(px,py);q.rotate(p.w);q.fillStyle=p.bad?'#8a6a3a':'#e0507e';q.beginPath();q.ellipse(0,0,S*.16,S*.1,0,0,7);q.fill();q.restore()}
    q.fillStyle='#a8865a';q.fillRect((bx-BW/2)*W,BY*Hh,BW*W,S*.4);q.strokeStyle='#6a4a2a';q.lineWidth=3;q.strokeRect((bx-BW/2)*W,BY*Hh,BW*W,S*.4);
    d.querySelector('#syS').textContent=Math.min(GOAL,got)+' / '+GOAL+'장';const left=Math.max(0,TL-(now-t0));d.querySelector('#syT').textContent=Math.ceil(left)+'초';if(got>=GOAL||left<=0)fin()}
   requestAnimationFrame(loop)};loop();
  window.__SYG={get P(){return P},set bx(v){bx=v},get got(){return got}};try{ctx.say('붉은 배롱나무 꽃잎을 받아요!',2.2)}catch(e){}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'벼루 조각',h:'선비들이 먹을 갈던 돌 벼루 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.18,.03,.12),M(0x2a2a2e)))})},
  {n:'백자 잔',h:'정자에서 시를 지으며 차와 술을 마시던 흰 잔이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.07,.04,.06,14,1,true),M(0xeeeae0,{side:THREE.DoubleSide})))})},
  {n:'놋 수저',h:'놋쇠로 만든 숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.01,.03),M(0xb89a50,{metalness:.6})))})},
  {n:'기와 조각',h:'정자 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.18,10,1,true,0,Math.PI),M(0x5a5a58,{side:THREE.DoubleSide})))})}];
 window.__SYDIG=()=>{window.__DETECT&&window.__DETECT({key:'sikyeong_dig',title:'식영정 발굴 탐지',emoji:'⛏️',bg:'#2a1a22',count:4,TL:150,cand:[[-24,24],[24,24],[-30,0],[34,-14],[-20,36],[10,36],[-36,16],[38,20]],items:ITEMS,intro:'식영정 둘레 흙 속에 옛 선비들의 물건이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'식영정에 모인 임억령·김성원·고경명·정철을 「식영정 사선」이라 불렀어요.'})};
 /* 밤: 정자 등불 + 호수 달빛 */const NL=[];if(!mini){const L=new THREE.PointLight(0xffc080,0,16,1.5);L.position.set(SX,H(SX,SZ)+3,SZ);G.add(L);NL.push(L);const L2=new THREE.PointLight(0xffc080,0,14,1.5);L2.position.set(22,3,10);G.add(L2);NL.push(L2)}
 let nk=0;const tick=(P,dt)=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,(dt||.016)*2);for(const L of NL)L.intensity=nk*7};
 const meta={quest:{t:'식영정 오르기',d:'배롱나무 길을 지나 언덕 돌계단으로 식영정에 올라 광주호를 내려다보고, 서하당과 부용당 연못을 둘러보세요.',steps:[['식영정','식영정'],['마루','식영정 마루'],['소나무','늙은 소나무'],['서하당','서하당']]},
  title:'담양 식영정',hint:'가사문학의 정자 식영정을 공개 사진·수치로 간추려 지었어요. 언덕에 올라 광주호를 내려다보고, 배롱나무 꽃잎을 받아 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-6,sign:{x:-4.5,z:44,lines:['담양 식영정','명승 · 가사문학의 정자','성산별곡 · 광주호 · 배롱나무','간추려 지음']}},
  npc:[['science',[[-12,36],[-10,36],[-10,42],[-12,42]]]],bounds:[-100,100,-40,90],level:P=>P.y>5?'식영정 언덕':P.x>12?'서하당':'식영정 들머리',camCap:()=>Infinity,baseAt:(x,z)=>H(x,z),fillAvoid:(x,z)=>(Math.abs(x)<40&&z>-4&&z<60)||Math.hypot(x-KX,(z-KZ)*1.1)<10||onPath(x,z)||Math.hypot(x-20,z-2)<12||z<lakeZ(x)+2,tick,
  mini:{S:1.3,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#6a8a3c';g.fillRect(0,0,300,300);g.fillStyle='#4a6e7a';g.beginPath();g.moveTo(0,0);for(let x=-120;x<=120;x+=6)g.lineTo(X(x),Z(lakeZ(x)));g.lineTo(300,0);g.fill();g.fillStyle='#5f7f36';g.beginPath();g.arc(X(KX),Z(KZ),18*S,0,7);g.fill();g.fillStyle='#b49e78';for(let i=0;i<=24;i++){const[x,z]=PATH(i/24);g.fillRect(X(x)-1,Z(z)-1,3,3)}g.fillStyle='#7a5634';g.fillRect(X(SX-2.8),Z(SZ-2.6),5.6*S,5.2*S);g.fillRect(X(19.7),Z(6),4.6*S,8*S);g.fillStyle='#3e6066';g.fillRect(X(14),Z(-9),8*S,6.6*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:-8,z:44,yaw:Math.PI},size:{}},meta)}

/* 남원 만복사지 마당(2026-12-08 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   만복사지(사적): 고려 때 세운 큰 절터. 오층석탑·석좌(불상 받침)·당간지주·석조여래입상(모두 보물)이 남아 있음.
   김시습 「금오신화」의 「만복사저포기」 무대: 양생이 부처님과 저포 놀이를 해 이겨 짝을 만났다는 이야기.
   놀이: 저포 던지기(눈금이 금빛 칸에 올 때 눌러 막대 넷을 던져 부처님보다 많이 나오기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {stonePagoda} from './stonekit.js';
import {plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
export function buildManbok(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1467);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const H=(x,z)=>.15*Math.sin(x*.08+z*.06);
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(220,200,150,140);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));const path=Math.abs(x)<1.6&&z>-6&&z<60||Math.abs(z+3)<1.4&&x>-20&&x<20;
   if(path)c.set('#bcab8a').offsetHSL(0,0,(r()-.5)*.04);else c.set('#7a984a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[110,100])}
 const SM=M(0xb2ac9e,{map:tex(256,256,(q,w,h)=>{q.fillStyle='#d4d0c6';q.fillRect(0,0,w,h);for(let i=0;i<7000;i++){const v=150+(r()*90|0);q.fillStyle=`rgba(${v},${v-3},${v-10},.5)`;q.fillRect(r()*w,r()*h,2,2)}for(let i=0;i<20;i++){q.fillStyle='rgba(70,80,50,.12)';q.beginPath();q.arc(r()*w,r()*h,6+r()*24,0,7);q.fill()}},[1,1])});
 const box=(w,h,d,x,y,z,m=SM)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b);return b};
 /* 당간지주(절 들머리 깃대 받침 돌기둥 한 쌍, 높이 약 5m) */for(const sx of[-1,1]){box(.55,5,1,sx*.55,2.5,30);solids.push({cx:sx*.55,cz:30,r:.7,y0:-1,y1:5})}box(1.8,.4,1.6,0,.2,30);
 /* 오층석탑(고려, 높이 약 5.8m, 윗부분 일부만 남음) */{const p=stonePagoda(5.8,5);p.position.set(0,0,6);p.traverse(e=>{if(e.isMesh){e.castShadow=e.receiveShadow=true;e.material=SM;cam.push(e)}});G.add(p);solids.push({cx:0,cz:6,r:2.4,y0:-1,y1:7})}
 /* 금당 터: 낮은 기단 + 주춧돌 + 가운데 큰 석좌(연꽃 새긴 불상 받침) */const PLATS=[];{const x=0,z=-12,w=20,d=13,h=.45;box(w,h,d,x,h/2-.05,z);PLATS.push([x-w/2,x+w/2,z-d/2,z+d/2,h-.05]);const cs=new THREE.CylinderGeometry(.42,.5,.2,10);for(let i=0;i<=5;i++)for(let j=0;j<=3;j++){if(i>0&&i<5&&j>0&&j<3)continue;const s=new THREE.Mesh(cs,SM);s.position.set(x-w/2+1+(w-2)*i/5,h+.08,z-d/2+1+(d-2)*j/3);G.add(s)}
  const LT=tex(256,64,(q,w2,h2)=>{q.fillStyle='#c8c2b4';q.fillRect(0,0,w2,h2);q.strokeStyle='rgba(60,56,48,.55)';q.lineWidth=3;for(let i=0;i<12;i++){q.beginPath();q.ellipse(i*w2/12+w2/24,h2*.6,w2/28,h2*.42,0,Math.PI,0);q.stroke()}},[2,1]);
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.75,.9,8),[new THREE.MeshStandardMaterial({map:LT,roughness:.95}),SM,SM]);ped.position.set(x,h+.45,z);ped.castShadow=true;G.add(ped);cam.push(ped);const p2=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.3,.5,8),SM);p2.position.set(x,h+1.15,z);G.add(p2);solids.push({cx:x,cz:z,r:1.9,y0:-1,y1:h+1.5})}
 /* 석조여래입상(약 2m, 광배와 한 돌) + 보호각 */{const x=-18,z=-10;const h=buildHall({mini,solids,light:false,x,z,ry:Math.PI/2,W:4.6,D:4,nx:1,nz:1,FY:.4,PH:3.4,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'open',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:.95});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});
  const BG=new THREE.Group();BG.position.set(x-.4,.4,z);BG.rotation.y=Math.PI/2;G.add(BG);const halo=new THREE.Mesh(new THREE.CircleGeometry(1,28),SM);halo.scale.set(.75,1.35,1);halo.position.set(0,1.55,-.18);BG.add(halo);
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(.3,1.1,6,12),SM);body.position.y=1;BG.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.2,16,12),SM);head.position.y=1.95;BG.add(head);const us=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),SM);us.position.y=2.16;BG.add(us);const base=new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,.3,10),SM);base.position.y=.15;BG.add(base);BG.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}})}
 /* 둘레 나무 */if(!mini){const BL=[];for(let i=0;i<300&&BL.length<44;i++){const a=r()*Math.PI*2,R=50+r()*30;const x=Math.cos(a)*R,z=Math.sin(a)*R*.9;if(Math.abs(x)<6&&z>0)continue;BL.push([x,H(x,z),z,1.2,2.8,[0x5e7a34,0x6e8a3a,0x7a9440][BL.length%3]])}try{plantBroad(G,BL,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:0,ax:120,az:110,rise:.4,hmax:36,dir:{x:0,z:-1},dirAmp:1.6,seed:1467,trees:2000,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(3.2,24,2.6,'만복사저포기','양생이 부처님과 저포 놀이를 해 이겼다는 이야기 자리예요. 저포를 던져 봐요!');
 sp(3.4,9,2.6,'오층석탑','고려 때 세운 돌탑이에요.');
 sp(4,-3,2.6,'석좌','큰 부처님이 앉아 계시던 연꽃 받침돌이에요.');
 sp(-13.6,-10,2.4,'석조여래입상','광배와 한 돌로 깎은 부처님이에요.');
 sp(-8,42,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 /* 저포 던지기(12/08): 바늘이 오가는 눈금에서 눌러 막대 넷을 던짐. 금빛 칸이면 평평한 면이 잘 나옴. 셋 판 합으로 부처님과 겨룸 */
 window.__MBJEOPO=()=>{if(document.getElementById('mbP'))return;const ctx=window.__H3.ctx();const NM=['모','도','개','걸','윷'],PT=[5,1,2,3,4];
  let rd=0,me=0,bu=0,gold=0,done=false,needle=0,dir=1,run=true,last=performance.now();const d=document.createElement('div');d.id='mbP';d.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:#2a2218;border:3px solid #d0a860;border-radius:18px;padding:14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f3ead6;width:min(92vw,380px);user-select:none";document.body.appendChild(d);
  const snd=(f,len=.2)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type='square';o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.04,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const sticks=f=>f.map(v=>`<span style="display:inline-block;width:14px;height:48px;margin:0 3px;border-radius:7px;background:${v?'#f0e2bc':'#6a4a2a'};border:2px solid #3a2a18"></span>`).join('');
  const throw4=p=>{const f=[0,0,0,0].map(()=>Math.random()<p?1:0);const n=f.reduce((a,b)=>a+b,0);return{f,v:PT[n],nm:NM[n]}};
  let lastMe=null,lastBu=null;
  const draw=()=>{if(done)return;d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0d08a">🎋 저포 던지기 · ${Math.min(rd+1,3)}/3판</b><div style="font-size:12px;margin:4px 0 8px">바늘이 금빛 칸에 올 때 눌러요</div>
   <div style="display:flex;justify-content:space-around;margin-bottom:8px"><div>나 <b style="color:#ffd870">${me}</b><div style="height:56px">${lastMe?sticks(lastMe.f)+'<div>'+lastMe.nm+'</div>':''}</div></div><div>부처님 <b style="color:#ffd870">${bu}</b><div style="height:56px">${lastBu?sticks(lastBu.f)+'<div>'+lastBu.nm+'</div>':''}</div></div></div>
   <div id="mbBar" style="position:relative;height:22px;background:#4a3a28;border-radius:11px;margin:22px 6px 6px;overflow:hidden"><div style="position:absolute;left:42%;width:16%;top:0;bottom:0;background:#d0a860"></div><div id="mbN" style="position:absolute;top:-2px;bottom:-2px;width:4px;background:#fff;left:0"></div></div>
   <button id="mbGo" style="margin-top:8px;font:16px 'Do Hyeon',sans-serif;padding:8px 22px;border:0;border-radius:12px;background:#d0a860;color:#2a2218">던지기!</button>`;d.querySelector('#mbGo').onclick=go};
  const go=()=>{if(done||!run)return;run=false;const g=needle>.42&&needle<.58;if(g)gold++;const a=throw4(g?.68:.45),b=throw4(.5);me+=a.v;bu+=b.v;lastMe=a;lastBu=b;snd(g?660:330);rd++;draw();if(rd>=3)setTimeout(fin,900);else setTimeout(()=>{run=true},500)};
  const kd=e=>{if(e.code==='Space'){e.preventDefault();go()}};addEventListener('keydown',kd);
  const fin=()=>{done=true;removeEventListener('keydown',kd);const win=me>bu;const Q=Math.max(40,Math.min(100,(win?75:me===bu?60:45)+gold*8));const st=Q>=85?3:Q>=60?2:1;try{ctx.done('manbok_jeopo',Q,'저포 던지기')}catch(e){}window.__MBQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0d08a">${win?'부처님을 이겼어요!':me===bu?'비겼어요!':'부처님이 이겼어요'}</b><div style="margin:6px 0">나 ${me} : 부처님 ${bu}</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="mbX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#d0a860;color:#2a2218">닫기</button>`;d.querySelector('#mbX').onclick=()=>d.remove()};
  const loop=()=>{if(!document.getElementById('mbP')||done)return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(run){needle+=dir*dt*.9;if(needle>1){needle=1;dir=-1}if(needle<0){needle=0;dir=1}}const n=d.querySelector('#mbN');if(n)n.style.left=`calc(${needle*100}% - 2px)`;requestAnimationFrame(loop)};
  draw();loop();window.__MBG={get needle(){return needle},go,get run(){return run}};try{ctx.say('저포를 던져요!',2)}catch(e){}};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'청자 조각',h:'고려 사람들이 쓰던 푸른 청자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x7aa08a,{roughness:.3,side:THREE.DoubleSide})))})},
  {n:'저포 막대',h:'저포 놀이에 쓰던 막대 하나예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.03,.02,.18),M(0x8a6a3a)))})},
  {n:'기와 조각',h:'절 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'해동통보',h:'고려 때 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__MBDIG=()=>{window.__DETECT&&window.__DETECT({key:'manbok_dig',title:'만복사지 발굴 탐지',emoji:'⛏️',bg:'#2a2218',count:4,TL:150,cand:[[-8,42],[8,38],[-14,30],[14,46],[-6,52],[10,20]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'만복사는 금오신화 이야기가 깃든 절터예요.'})};
 const meta={quest:{t:'만복사지 둘러보기',d:'당간지주에서 석불까지.',steps:[['만복사저포기','만복사저포기'],['오층석탑','오층석탑'],['석좌','석좌'],['석조여래입상','석조여래입상']]},
  title:'남원 만복사지',hint:'당간지주 옆에서 저포를 던져 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:4.6,z:54,lines:['남원 만복사지','금오신화 만복사저포기의 절']}},
  npc:[['science',[[-3,50],[-1,50],[-1,54],[-3,54]]]],bounds:[-90,90,-80,80],level:()=>'만복사지',camCap:()=>Infinity,
  baseAt:(x,z)=>{for(const[x0,x1,z0,z1,y]of PLATS)if(x>x0&&x<x1&&z>z0&&z<z1)return y;return H(x,z)},fillAvoid:()=>true,
  mini:{S:1.6,ox:0,oz:10,draw(g,X,Z,S){g.fillStyle='#7a984a';g.fillRect(0,0,300,300);g.fillStyle='#bcab8a';g.fillRect(X(-1.6),Z(-6),3.2*S,66*S);g.fillStyle='#a8a294';g.fillRect(X(-10),Z(-18.5),20*S,13*S);g.beginPath();g.arc(X(0),Z(6),2.4*S,0,7);g.fill();g.fillStyle='#8a3a26';g.fillRect(X(-20),Z(-12.3),4*S,4.6*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:58,yaw:Math.PI},size:{}},meta)}

/* 천안 마당(2026-11-22, W77): 천안삼거리(능수버들·주막), 광덕사 호두나무, 아우내 장터.
   공개 실측 3D(CC BY)가 없어 공개 사진으로 간추려 지음.
   천안삼거리: 한양에서 내려온 길이 경상도(영남)로 가는 길과 전라도(호남)로 가는 길로 갈라지던 곳. 「천안삼거리 흥 능수야 버들은 흥」 민요로 이름나요.
   광덕사 호두나무(천연기념물): 고려 때 유청신이 원나라에서 호두를 들여와 심었다고 전해지는 곳. 천안 호두과자도 여기서 이어져요.
   아우내 장터: 1919년 4월 1일 유관순 열사와 사람들이 만세를 외친 장터.
   놀이: 삼거리 길 안내(한양에서 내려오는 길손의 갈 곳을 보고 갈림목 길잡이를 영남길·호남길로 돌려 보내기, 새 방식), 발굴 탐지, 밤 등. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {placeHanok} from './hanokkit.js';
import {plantBroad} from './treekit.js';
export function buildCheonan(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1919);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=200+(r()*55|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);const gr=new THREE.Mesh(new THREE.PlaneGeometry(220,200),new THREE.MeshStandardMaterial({map:GT,color:0x86a04c,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;G.add(gr)}
 /* 삼거리: 북쪽(한양) 길이 J에서 남서(호남)·남동(영남)으로 갈라짐 */const J={x:0,z:-14};const ROAD=M(0xc8b088);const roads={N:[{x:0,z:-60},J],W:[J,{x:-34,z:22}],E:[J,{x:34,z:22}]};
 const seg=(a,b,w=4)=>{const L=Math.hypot(b.x-a.x,b.z-a.z);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,L),ROAD);m.rotation.x=-Math.PI/2;m.rotation.z=Math.atan2(-(b.x-a.x),-(b.z-a.z));m.position.set((a.x+b.x)/2,.03,(a.z+b.z)/2);G.add(m)};seg(...roads.N);seg(...roads.W);seg(...roads.E);
 /* 능수버들(12/08 다시): 굵은 줄기·갈래 가지 + 늘어진 잎 가지 줄 수백 가닥(잎 그림 알파) */const WT=tex(64,512,(q,w,h)=>{q.clearRect(0,0,w,h);q.strokeStyle='#7a6a3a';q.lineWidth=1.2;q.beginPath();q.moveTo(w/2,0);q.lineTo(w/2,h);q.stroke();for(let y=4;y<h-4;y+=9){for(const sd of[-1,1]){if(r()<.25)continue;const g=120+(r()*60|0);q.fillStyle=`rgb(${g-30},${g+10},${g-70})`;q.save();q.translate(w/2+(r()-.5)*4,y);q.rotate(sd*(.35+r()*.3));q.beginPath();q.ellipse(sd*7,0,8-y/h*3,2.2,0,0,7);q.fill();q.restore()}}},[1,1]);WT.wrapS=WT.wrapT=THREE.ClampToEdgeWrapping;WT.generateMipmaps=false;WT.minFilter=THREE.LinearFilter;
 const WM=new THREE.MeshStandardMaterial({map:WT,alphaTest:.45,side:THREE.DoubleSide,roughness:.85,color:0xb4c888});const BK=M(0x5a4a34,{roughness:.95});const WP=[[-5,-24],[5,-30],[-9,-15],[9,-15],[0,4],[-25,0],[25,0],[0,16]];const NS=240;const strand=new THREE.PlaneGeometry(.3,1,1,6);strand.translate(0,-.5,0);{const pp=strand.attributes.position;for(let k=0;k<pp.count;k++){const y=pp.getY(k);pp.setZ(k,.18*y*y)}strand.computeVertexNormals()}
 const IM=new THREE.InstancedMesh(strand,WM,WP.length*NS);let ii=0;const o=new THREE.Object3D();
 const mkWillow=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);const H0=2.6+r()*.6;const t=new THREE.Mesh(new THREE.CylinderGeometry(.3,.5,H0,9),BK);t.position.y=H0/2;t.userData.noBase=true;t.rotation.z=(r()-.5)*.12;g.add(t);
  for(let b=0;b<5;b++){const a=b/5*6.28+r();const L=1.7+r()*.8;const br=new THREE.Mesh(new THREE.CylinderGeometry(.07,.18,L,6),BK);br.position.set(Math.cos(a)*L*.32,H0+L*.38,Math.sin(a)*L*.32);br.rotation.set(Math.sin(a)*.75,0,-Math.cos(a)*.75);br.castShadow=true;g.add(br)}
  const top=H0+2.4;for(let k=0;k<NS;k++){const a=r()*6.28,d=.6+Math.pow(r(),.6)*2.6;const ax=Math.cos(a)*d,az=Math.sin(a)*d;const y0=top-d*d*.16+r()*.3;const L=Math.min(y0-.6,1.6+r()*r()*3.6);o.position.set(x+ax,y0,z+az);o.rotation.set(0,a+Math.PI/2+(r()-.5)*.8,0);o.scale.set(1,L,1);o.updateMatrix();IM.setMatrixAt(ii++,o.matrix)}
  G.add(g);g.traverse(e=>{if(e.isMesh)cam.push(e)});solids.push({cx:x,cz:z,r:.5,y0:0,y1:4})};
 for(const[x,z]of WP)mkWillow(x,z);IM.count=ii;IM.frustumCulled=false;IM.userData.keepAll=true;IM.castShadow=true;IM.userData.noBatch=true;G.add(IM);
 /* 갈림목 길잡이(돌아가는 장승형 푯말) */const sign=new THREE.Group();sign.position.set(J.x,0,J.z+1.5);{const p=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,2.6,8),M(0x8a6a44));p.position.y=1.3;sign.add(p);const arm=new THREE.Group();arm.position.y=2.2;sign.add(arm);const LT=tex(256,64,(q,w,h)=>{q.fillStyle='#f4ead0';q.fillRect(0,0,w,h);q.fillStyle='#2a1a10';q.font='bold 34px sans-serif';q.textAlign='center';q.fillText('이쪽으로 ▶',w/2,44)});const bd=new THREE.Mesh(new THREE.BoxGeometry(1.8,.45,.08),new THREE.MeshStandardMaterial({map:LT}));bd.position.x=.9;arm.add(bd);sign.userData.arm=arm}G.add(sign);solids.push({cx:J.x,cz:J.z+1.5,r:.4,y0:0,y1:2.6});
 const roadSign=(x,z,txt,ry)=>{const LT=tex(256,64,(q,w,h)=>{q.fillStyle='#3a2a1a';q.fillRect(0,0,w,h);q.fillStyle='#f4e8c8';q.font='bold 30px sans-serif';q.textAlign='center';q.fillText(txt,w/2,44)});const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;const p=new THREE.Mesh(new THREE.BoxGeometry(.12,1.8,.12),M(0x3a2a1a));p.position.y=.9;g.add(p);const b=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),new THREE.MeshStandardMaterial({map:LT,side:THREE.DoubleSide}));b.position.y=1.9;g.add(b);G.add(g)};
 roadSign(-9,-1,'호남길(전라도)',0);roadSign(9,-1,'영남길(경상도)',0);roadSign(3,-40,'한양길',0);
 /* 주막 + 호두나무 + 아우내 장터 */{placeHanok(G,solids,'nongga',-18,-26,0,{s:.9});const LT=tex(128,48,(q,w,h)=>{q.fillStyle='#f4ead0';q.fillRect(0,0,w,h);q.fillStyle='#8a1a1a';q.font='bold 30px serif';q.textAlign='center';q.fillText('酒幕',w/2,36)});const fl=new THREE.Mesh(new THREE.PlaneGeometry(1,.4),new THREE.MeshStandardMaterial({map:LT,side:THREE.DoubleSide}));fl.position.set(-14.6,2.6,-24.2);G.add(fl)}
 {const WX=24,WZ=-30;plantBroad(G,[[WX,0,WZ,1.2,2.5,0x55782e]]);solids.push({cx:WX,cz:WZ,r:.9,y0:0,y1:5})}
 {const AX=-40,AZ=-4;const CL=[0xe8e0cc,0xc8a070,0x9ab0c8];for(let i=0;i<5;i++){const g=new THREE.Group();g.position.set(AX+(i%3)*5,0,AZ+Math.floor(i/3)*6);const tb=new THREE.Mesh(new THREE.BoxGeometry(2.4,.8,1.2),M(0x8a6a44));tb.position.y=.4;g.add(tb);const aw=new THREE.Mesh(new THREE.BoxGeometry(2.8,.08,1.8),M(CL[i%3]));aw.position.y=2.2;aw.rotation.x=.15;g.add(aw);for(const sx of[-1.3,1.3]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.2,5),M(0x6a4a30));p.position.set(sx,1.1,.7);g.add(p)}G.add(g);solids.push({x0:AX+(i%3)*5-1.2,x1:AX+(i%3)*5+1.2,y0:0,y1:.8,z0:AZ+Math.floor(i/3)*6-.6,z1:AZ+Math.floor(i/3)*6+.6})}}
 const NL=[];if(!mini){for(const[x,y,z]of[[J.x,4,J.z+4],[-18,3,-22],[-35,3,4]]){const L=new THREE.PointLight(0xffc080,0,26,1.5);L.position.set(x,y,z);G.add(L);NL.push(L)}}
 let nk=0;const nightTick=dt=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,dt*2);NL.forEach(L=>L.intensity=nk*8)};
 const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(4,-18,3,'천안삼거리','한양에서 내려온 길이 경상도로 가는 영남길과 전라도로 가는 호남길로 갈라지던 곳이에요. 능수버들 민요로 이름나요. 간추려 지었어요.');
 sp(J.x+3,J.z+4,2,'갈림목 길잡이','내려오는 길손의 갈 곳을 보고 길잡이를 돌려 맞는 길로 보내 봐요.');
 sp(24,-24,3,'광덕사 호두나무','고려 때 유청신이 원나라에서 호두를 들여와 심었다고 전해지는 곳이에요(천연기념물). 간추려 지었어요.');
 sp(-35,6,3,'아우내 장터','1919년 4월 1일 유관순 열사와 사람들이 만세를 외친 장터예요. 간추려 지었어요.');
 sp(-60,30,2.4,'발굴 탐지 자리','땅속에 옛 흔적이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 삼거리 길 안내(11/22): 길손이 한양길로 줄지어 내려와요. 깃발에 갈 고을이 써 있어요. 갈림목에 닿을 때 길잡이가 가리키는 쪽으로 가요. 세 판, 점점 빨리·촘촘히 */
 const DEST={W:['전주','나주','광주','남원','순천','제주'],E:['대구','경주','부산','상주','안동','진주']};
 window.__CAROAD=()=>{if(document.getElementById('caP'))return;const H3=window.__H3,ctx=H3.ctx();try{H3.tp(J.x+5,J.z+6,0)}catch(e){}
  const CAM=[J.x,27,J.z+25,J.x,0,J.z+2,58];window.__GCAM=()=>document.getElementById('caP')?CAM:null;
  let rd=0,dir='E',trav=[],sent=0,ok=0,total=0,done=false,auto=false,last=performance.now(),msg='',t=0,phase='play',wait=0;const res=[];
  const setDir=v=>{dir=v;sign.userData.arm.rotation.y=v==='E'?-.81:Math.PI+.81};setDir('E');
  const mkTrav=(city)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.25,.32,1.1,8),M([0xe8e0cc,0x8a9ab0,0xb08a6a][Math.floor(Math.random()*3)]));b.position.y=.55;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),M(0xe0b890));h.position.y=1.3;g.add(h);const gat=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.04,14),M(0x1a1a1a));gat.position.y=1.5;g.add(gat);const LT=tex(128,64,(q,w,hh)=>{q.fillStyle='#fff8e8';q.fillRect(0,0,w,hh);q.fillStyle='#2a1a10';q.font='bold 40px sans-serif';q.textAlign='center';q.fillText(city,w/2,48)});const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:LT,depthTest:false}));fl.scale.set(1.9,.95,1);fl.position.y=2.6;g.add(fl);G.add(g);return g};
  const newRound=()=>{trav.forEach(o=>G.remove(o.g));trav=[];total=8+rd*3;sent=0;ok=0;t=0;phase='play';msg=`${rd+1}판: 길손 ${total}명을 맞는 길로`};
  const d=document.createElement('div');d.id='caP';d.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:60;background:#2a2418;border:3px solid #8ab04a;border-radius:16px;padding:10px 12px;text-align:center;font:13px 'Gowun Dodum',sans-serif;color:#f4f0e4;box-shadow:0 6px 18px rgba(0,0,0,.35);width:300px;max-width:94vw;user-select:none";document.body.appendChild(d);
  d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#fff">🪧 삼거리 길 안내</b><div data-i style="margin:3px 0;font:14px 'Do Hyeon',sans-serif"></div><div style="font-size:12px;color:#e8dcc0">왼쪽 호남길: 전라도(전주·나주·광주·남원·순천·제주 뱃길) · 오른쪽 영남길: 경상도(대구·경주·부산·상주·안동·진주)</div><div style="display:flex;gap:6px;margin-top:7px"><button data-w style="flex:1;font:17px 'Do Hyeon',sans-serif;background:#5a7a3a;color:#fff;border:0;border-radius:12px;padding:11px 0;cursor:pointer">◀ 호남길</button><button data-e style="flex:1;font:17px 'Do Hyeon',sans-serif;background:#8a5a3a;color:#fff;border:0;border-radius:12px;padding:11px 0;cursor:pointer">영남길 ▶</button></div><div data-m style="font-size:12px;color:#f8e8a0;margin-top:5px"></div>`;
  const iEl=d.querySelector('[data-i]'),mEl=d.querySelector('[data-m]');
  const snd=(f,len,type='sine',v=.05)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(v,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  d.querySelector('[data-w]').onclick=()=>{setDir('W');snd(500,.06,'triangle',.04)};d.querySelector('[data-e]').onclick=()=>{setDir('E');snd(560,.06,'triangle',.04)};
  const kd=e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')setDir('W');if(e.code==='ArrowRight'||e.code==='KeyD')setDir('E')};addEventListener('keydown',kd);
  const cleanup=()=>{removeEventListener('keydown',kd);trav.forEach(o=>G.remove(o.g));trav=[]};
  newRound();const N0=roads.N[0];
  const step=now=>{if(!d.isConnected){cleanup();return}if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
   if(phase==='play'){const gap=Math.max(1.3,3.4-rd*.8),sp=4+rd*1.2;if(sent<total&&t>sent*gap){const w=Math.random()<.5?'W':'E';const city=DEST[w][Math.floor(Math.random()*6)];trav.push({g:mkTrav(city),w,s:0,leg:0,sp,go:null});sent++}
    for(const o of trav){if(o.done)continue;if(o.leg===0){o.s+=dt*o.sp;const L=J.z-N0.z;const f=Math.min(1,o.s/L);o.g.position.set(0,0,N0.z+L*f);if(f>=1){o.leg=1;o.s=0;o.go=dir;const good=o.go===o.w;if(good)ok++;snd(good?740:240,.15,good?'triangle':'sawtooth',.04);msg=good?'맞는 길이에요!':`앗, ${o.w==='W'?'호남길':'영남길'} 길손이었어요`}}else{o.s+=dt*o.sp;const end=o.go==='W'?roads.W[1]:roads.E[1];const L=Math.hypot(end.x-J.x,end.z-J.z);const f=Math.min(1,o.s/L);o.g.position.set(J.x+(end.x-J.x)*f,0,J.z+(end.z-J.z)*f);if(f>=1){o.done=true;G.remove(o.g)}}}
    if(auto){const nx=trav.filter(o=>o.leg===0).sort((a,b)=>b.s-a.s)[0];if(nx&&dir!==nx.w)setDir(nx.w)}
    if(sent>=total&&trav.every(o=>o.done||o.leg===1)&&trav.filter(o=>o.leg===1||o.done).length>=total){phase='wait';const sc=ok/total;res.push(sc);msg=`${total}명 가운데 ${ok}명을 맞게 보냈어요`;snd(sc>.85?780:330,.3);wait=2.6}}
   if(phase==='wait'){wait-=dt;if(wait<=0){rd++;if(rd>=3){fin();return}newRound()}}
   iEl.textContent=`${Math.min(rd+1,3)} / 3판 · 맞게 보낸 길손 ${ok} / ${total} · 길잡이: ${dir==='W'?'◀ 호남길':'영남길 ▶'}`;mEl.textContent=msg;requestAnimationFrame(step)};
  const fin=()=>{if(done)return;done=true;cleanup();const Q=Math.round(res.reduce((a,b)=>a+b,0)/3*100);const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{ctx.done('cheonan_road',Q,'삼거리 길 안내')}catch(e){}window.__CAQ=Q;snd(660,.4);
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#fff">길손들을 다 보냈어요! ${Q}점</b><div style="font-size:13px;margin:4px 0">천안삼거리는 한양에서 내려온 길이 경상도와 전라도로 나뉘던 큰 갈림목이라 주막과 장이 붐볐어요. 길가에 늘어진 능수버들이 「천안삼거리」 민요로 남았지요.</div><div style="font-size:24px;color:#8ab04a">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><button data-a style="font:15px 'Do Hyeon',sans-serif;background:#8ab04a;color:#2a2418;border:0;border-radius:10px;padding:6px 12px;margin:4px;cursor:pointer">한 번 더</button><button data-x style="font:15px 'Do Hyeon',sans-serif;background:transparent;color:#f4f0e4;border:2px solid #f4f0e4;border-radius:10px;padding:5px 12px;margin:4px;cursor:pointer">그만</button>`;d.querySelector('[data-a]').onclick=()=>{d.remove();window.__CAROAD()};d.querySelector('[data-x]').onclick=()=>d.remove()};
  requestAnimationFrame(step);window.__CAG={set auto(v){auto=v},get done(){return done},get res(){return res.slice()}};try{ctx.say('길손 깃발을 봐요!',2)}catch(e){}};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'호두',h:'광덕사 호두나무 열매예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x8a6a40)))})},
  {n:'주막 술잔',h:'주막에서 쓰던 막사발 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.06,.07,14),M(0xc8b8a0)))})},
  {n:'짚신 조각',h:'먼 길 가던 길손의 짚신 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.24,.03,.09),M(0xc8a860)))})},
  {n:'놋수저',h:'놋쇠 숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.01,.03),M(0xc8a040,{metalness:.7})))})},
  {n:'상평통보',h:'옛 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.02,20),M(0x6a5a30,{metalness:.6})))})}];
 window.__CADIG=()=>{window.__DETECT&&window.__DETECT({key:'cheonan_dig',title:'천안 발굴 탐지',emoji:'⛏️',bg:'#2a2418',count:4,TL:150,cand:[[-60,30],[-30,30],[30,35],[60,10],[-70,-30],[50,-50],[-50,-40],[40,0]],items:ITEMS,intro:'땅속에 옛 흔적이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'천안은 삼거리 길과 호두의 고장이에요.'})};
 const meta={quest:{t:'천안 둘러보기',d:'천안삼거리와 호두나무, 아우내 장터를 둘러보세요.',steps:[['삼거리','천안삼거리'],['호두나무','광덕사 호두나무'],['장터','아우내 장터']]},
  title:'천안 삼거리·호두나무·아우내 장터',hint:'천안삼거리·호두나무·아우내 장터를 공개 사진으로 간추려 지었어요. 길손 깃발을 보고 길잡이를 돌려 맞는 길로 보내 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:false,sign:{x:-8,z:14,lines:['천안','천안삼거리 · 능수버들','호두나무 · 아우내 장터','간추려 지음']}},
  npc:[['science',[[-12,8],[-4,8],[-4,18],[-12,18]]]],bounds:[-90,80,-70,60],level:()=>'천안',camCap:()=>Infinity,
  tick:(P,dt)=>{try{nightTick(dt||.016)}catch(e){}},
  mini:{S:1.2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#86a04c';g.fillRect(0,0,300,300);g.strokeStyle='#c8b088';g.lineWidth=4*S;g.beginPath();g.moveTo(X(0),Z(-60));g.lineTo(X(J.x),Z(J.z));g.lineTo(X(-34),Z(22));g.moveTo(X(J.x),Z(J.z));g.lineTo(X(34),Z(22));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:22,yaw:Math.PI},size:{}},meta)}

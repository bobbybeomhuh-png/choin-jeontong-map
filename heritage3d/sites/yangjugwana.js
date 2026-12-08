/* 양주 관아지 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진으로 간추려 지음(배치·크기 어림).
   양주관아지(경기도 기념물): 조선 때 오랫동안 양주목 고을 관아가 있던 자리(유양동, 별산대 놀이마당과 같은 동네). 동헌 매학당·내아·삼문을 다시 지어 놓았음.
   고을 원님(목사)이 일을 보고 백성의 송사(다툼)를 듣던 곳.
   놀이: 원님 송사 판결(옛이야기에 나오는 다툼 세 가지를 듣고 슬기로운 판결 고르기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {hanokWall} from './hanokkit.js';
import {yardMat} from './yardkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildYangjugwana(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1506);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));const TOUCH=matchMedia('(pointer:coarse)').matches;
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=198+(r()*57|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);const gr=new THREE.Mesh(new THREE.PlaneGeometry(240,220),new THREE.MeshStandardMaterial({map:GT,color:0x86a050,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;G.add(gr);
  let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}const yd=new THREE.Mesh(new THREE.PlaneGeometry(44,54),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,-3);yd.receiveShadow=true;G.add(yd);
  const PT=M(0xb8a888);const pa=new THREE.Mesh(new THREE.PlaneGeometry(5,30),PT);pa.rotation.x=-Math.PI/2;pa.position.set(0,.025,39);pa.receiveShadow=true;G.add(pa)}
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 담장(바깥: 외삼문 자리 비움, 안: 내삼문 자리 비움) */const X0=-22,X1=22,ZF=24,ZB=-32,ZI=6;
 hanokWall(G,solids,X0,ZF,-4.6,ZF,{TOUCH,extB:0});hanokWall(G,solids,4.6,ZF,X1,ZF,{TOUCH,extA:0});hanokWall(G,solids,X0,ZF,X0,ZB,{TOUCH});hanokWall(G,solids,X1,ZF,X1,ZB,{TOUCH});hanokWall(G,solids,X0,ZB,X1,ZB,{TOUCH});
 hanokWall(G,solids,X0,ZI,-3.6,ZI,{TOUCH,extB:0});hanokWall(G,solids,3.6,ZI,X1,ZI,{TOUCH,extA:0});
 /* 외삼문·내삼문(가운데 칸으로 드나듦) */bh({x:0,z:ZF,ry:0,W:9.2,D:3.6,nx:3,nz:1,FY:.4,PH:3.4,roof:'gable',name:'',pillar:0x8a3a26,bracket:'ik',bare:true,front:['wall','open','wall'],back:['wall','open','wall'],left:'wall',right:'wall',stairs:'none',roofScale:.9});
 bh({x:0,z:ZI,ry:0,W:7.2,D:3,nx:3,nz:1,FY:.3,PH:3,roof:'gable',name:'',pillar:0x8a3a26,bracket:'ik',bare:true,front:['wall','open','wall'],back:['wall','open','wall'],left:'wall',right:'wall',stairs:'none',roofScale:.85});
 /* 동헌 매학당(고을 원님이 일 보던 집) + 내아(원님 가족 살림집) + 행랑 */const DZ=-12;bh({x:0,z:DZ,ry:0,W:16,D:8.4,nx:5,nz:2,FY:1.1,PH:3.4,roof:'hip',name:'梅鶴堂',pillar:0x7a4a2a,bracket:'ik',bare:true,front:['door','open','open','open','door'],back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});
 bh({x:13,z:-25,ry:-Math.PI/2,W:10,D:5.4,nx:4,nz:2,FY:.7,PH:2.8,roof:'gable',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.9});
 bh({x:-14,z:-6,ry:Math.PI/2,W:12,D:4.6,nx:5,nz:1,FY:.5,PH:2.6,roof:'gable',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.88});
 /* 동헌 앞 송사 자리: 멍석 + 나무 형틀 걸상 */{const ms=new THREE.Mesh(new THREE.BoxGeometry(3.2,.05,2.2),M(0xb89a5a));ms.position.set(0,.05,DZ+8.4);G.add(ms);const bn=new THREE.Mesh(new THREE.BoxGeometry(2.4,.12,.5),M(0x6a4a2a));bn.position.set(3.6,.62,DZ+8.4);G.add(bn);for(const sx of[-1,1]){const lg=new THREE.Mesh(new THREE.BoxGeometry(.12,.6,.4),M(0x5a3a22));lg.position.set(3.6+sx*1,.3,DZ+8.4);G.add(lg)}solids.push({x0:2.3,x1:4.9,y0:0,y1:.7,z0:DZ+8.1,z1:DZ+8.7})}
 /* 문 앞 선정비 줄(고을을 잘 다스린 관리를 기린 비석들) */{const SM=M(0x8a867c);for(let i=0;i<7;i++){const x=-15+i*1.7,z=33,h=1.5+r()*.5;const b=new THREE.Mesh(new THREE.BoxGeometry(.6,h,.22),SM);b.position.set(x,.3+h/2,z);b.castShadow=true;G.add(b);cam.push(b);const ok=new THREE.Mesh(new THREE.BoxGeometry(.78,.22,.36),M(0x6a665c));ok.position.set(x,.3+h+.1,z);G.add(ok);const ba=new THREE.Mesh(new THREE.BoxGeometry(.9,.3,.5),M(0x7a766c));ba.position.set(x,.15,z);G.add(ba)}solids.push({x0:-15.6,x1:-4.2,y0:0,y1:2.4,z0:32.6,z1:33.4})}
 /* 솔숲·느티나무 */const clear=(x,z)=>(x>X0-6&&x<X1+6&&z>ZB-6&&z<ZF+16)||Math.abs(x)<5&&z>0;
 const PN=[];for(let i=0;i<1400&&PN.length<90;i++){const x=-100+r()*200,z=-95+r()*150;if(clear(x,z))continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<5))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:-1,y1:9});
 if(!mini){try{plantBroad(G,[[12,0,36,1.5,3.6,0x6e8a3a],[-27,0,30,1.1,2.4,0xc8842a],[27,0,-10,1.1,2.4,0x7a9a44]],{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-6,ax:120,az:112,rise:.45,hmax:42,dir:{x:0,z:-1},dirAmp:1.4,seed:1506,trees:2400,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(3.4,44,3.2,'양주 관아지','조선 때 오랫동안 양주목 고을 관아가 있던 자리예요(경기도 기념물). 별산대 놀이마당과 같은 유양동에 있어요. 간추려 지었어요.');
 sp(-9.8,36,2.4,'선정비','고을을 잘 다스린 원님을 기려 백성들이 세운 비석들이에요.');
 sp(3.6,29,2.4,'외삼문','관아로 들어가는 바깥 대문이에요. 가운데 칸은 원님이, 양쪽 칸은 아전과 백성이 드나들었다고 해요.');
 sp(3.4,DZ+9.6,2.8,'매학당','고을 원님이 일을 보고 백성의 다툼(송사)을 듣던 동헌이에요. 원님이 되어 슬기로운 판결을 내려 봐요!');
 sp(9.8,-25,2.2,'내아','원님 가족이 살던 안채예요.');
 sp(-6,52,2.4,'발굴 탐지 자리','관아 앞 흙 속에 옛 물건이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 원님 송사 판결(12/08): 옛이야기 갈래의 다툼 셋. 고를 거리 셋 중 슬기로운 판결 하나 */
 const CASES=[
  {t:'엽전 꾸러미',s:'기름 장수와 떡 장수가 엽전 한 꾸러미를 두고 서로 제 돈이라고 우겨요.',o:['반씩 나눠 준다','엽전을 물그릇에 담가 본다','먼저 온 사람에게 준다'],a:1,w:'물 위에 기름이 동동 떴어요. 기름 묻은 손으로 늘 만지던 기름 장수의 돈이에요.'},
  {t:'송아지 주인',s:'두 집이 송아지 한 마리를 두고 서로 제 집 송아지라고 해요. 두 집 다 어미 소가 있어요.',o:['송아지 무게를 단다','제비를 뽑는다','어미 소 둘 사이에 송아지를 풀어 놓는다'],a:2,w:'송아지가 곧장 한 어미 소에게 달려가 젖을 찾았어요. 어미는 거짓말을 못 해요.'},
  {t:'비단 한 필',s:'장터에서 비단 한 필을 두고 둘이 다퉈요. 둘 다 비단 빛깔과 길이를 줄줄 말해요.',o:['비단 감은 막대 속에 무슨 표시가 있는지 따로따로 묻는다','비단을 반으로 자른다','목소리 큰 사람에게 준다'],a:0,w:'겉모습은 누구나 볼 수 있지만, 막대 속 숨은 표시는 진짜 주인만 알아요.'}];
 window.__YJTRIAL=()=>{if(document.getElementById('yjP'))return;const ctx=window.__H3.ctx();let i=0,ok=0,t0=performance.now()/1000,lock=false;
  const d=document.createElement('div');d.id='yjP';d.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:14px;z-index:60;background:#2a2218;border:3px solid #c8a060;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f4ecdc;width:340px;max-width:94vw;user-select:none;box-shadow:0 6px 18px rgba(0,0,0,.35)";document.body.appendChild(d);
  const snd=(f,len,type='sine')=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.06,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const show=()=>{const C=CASES[i];lock=false;d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#f0c878">⚖️ 원님 송사 판결 ${i+1} / 3</b><div style="font:15px 'Do Hyeon',sans-serif;margin:5px 0 2px">「${C.t}」</div><div style="font-size:13px;margin-bottom:6px">${C.s}</div>${C.o.map((t,k)=>`<button data-k="${k}" style="display:block;width:100%;margin:4px 0;font:14px 'Do Hyeon',sans-serif;border:0;border-radius:9px;padding:8px 6px;background:#f0e4c8;color:#2a2218;cursor:pointer">${t}</button>`).join('')}<div data-w style="font-size:12.5px;color:#f8e8a0;min-height:18px"></div>`;d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>pick(+b.dataset.k))};
  const pick=k=>{if(lock)return;lock=true;const C=CASES[i];const right=k===C.a;if(right){ok++;snd(784,.3)}else snd(180,.3,'sawtooth');d.querySelectorAll('[data-k]').forEach(b=>{const kk=+b.dataset.k;b.style.background=kk===C.a?'#9ad070':kk===k?'#e88a6a':'#8a8070';b.disabled=true});d.querySelector('[data-w]').textContent=(right?'옳거니! ':'아쉬워요. ')+C.w;setTimeout(()=>{i++;if(i<CASES.length)show();else fin()},right?2200:3000)};
  const fin=()=>{const el=performance.now()/1000-t0;const Q=Math.min(100,ok*30+(ok===3&&el<70?10:0));const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{ctx.done('yangjugwana_trial',Q,'원님 송사 판결')}catch(e){}window.__YJQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0c878">${ok===3?'명판결이에요, 원님!':'판결 '+ok+'건을 맞혔어요'}</b><div style="font-size:13px;margin:4px 0">옛 고을 원님은 세금과 일을 맡고, 백성의 다툼도 동헌 마당에서 직접 들었어요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="yjX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#c8a060;color:#2a2218">닫기</button>`;d.querySelector('#yjX').onclick=()=>d.remove()};
  show();window.__YJG={pick,get i(){return i},ans:()=>CASES[i]&&CASES[i].a};try{ctx.say('원님이 되어 송사를 들어 봐요!',2.2)}catch(e){}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'관아 기와',h:'관아 지붕을 덮던 기와 조각이에요. 글자가 찍힌 것도 있어요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'호패',h:'조선 때 남자들이 차고 다니던 신분 패예요. 이름과 태어난 해를 새겼어요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.05,.14,.012),M(0x9a7a4a)))})},
  {n:'상평통보',h:'조선 때 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'백자 잔 조각',h:'관아에서 쓰던 흰 잔 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.05,.07,12,1,true,0,2.4),M(0xe8e4d8,{side:THREE.DoubleSide})))})}];
 window.__YJDIG=()=>{window.__DETECT&&window.__DETECT({key:'yangjugwana_dig',title:'양주 관아지 발굴 탐지',emoji:'⛏️',bg:'#2a2218',count:4,TL:150,cand:[[-6,52],[8,52],[-24,40],[24,40],[-30,10],[30,10],[-16,60],[16,60]],items:ITEMS,intro:'관아 앞 흙 속에 옛 물건이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'양주목은 지금의 서울 북쪽과 의정부·동두천 일대까지 아우르던 큰 고을이었어요.'})};
 const NL=[];if(!mini){for(const[x,y,z]of[[0,3,DZ+5],[0,2.8,ZF+2]]){const L=new THREE.PointLight(0xffc080,0,18,1.5);L.position.set(x,y,z);G.add(L);NL.push(L)}}
 let nk=0;const tick=(P,dt)=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,(dt||.016)*2);for(const L of NL)L.intensity=nk*7};
 const meta={quest:{t:'양주 관아 둘러보기',d:'선정비를 지나 외삼문으로 들어가, 동헌 매학당 앞에서 원님이 되어 송사를 판결해 보세요.',steps:[['양주 관아지','양주 관아지'],['선정비','선정비'],['외삼문','외삼문'],['매학당','매학당'],['내아','내아']]},
  title:'양주 관아지',hint:'조선 양주목 관아를 공개 사진으로 간추려 지었어요. 매학당 앞에서 원님 송사 판결을 해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,sign:{x:-4.4,z:46,lines:['양주 관아지','조선 양주목 고을 관아','동헌 매학당 · 내아 · 삼문','간추려 지음']}},
  npc:[['science',[[-3,48],[-1,48],[-1,52],[-3,52]]]],bounds:[-100,100,-90,70],level:P=>P.z>ZF?'관아 문 밖':'양주 관아',camCap:()=>Infinity,fillAvoid:(x,z)=>x>X0-8&&x<X1+8&&z>ZB-8&&z<ZF+30,tick,
  mini:{S:1.4,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#86a050';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(X0),Z(ZB),44*S,56*S);g.fillStyle='#b8a888';g.fillRect(X(-2.5),Z(ZF),5*S,30*S);g.fillStyle='#5a5650';g.fillRect(X(X0),Z(ZF)-1,44*S,2);g.fillRect(X(X0),Z(ZI)-1,44*S,2);g.fillRect(X(X0)-1,Z(ZB),2,56*S);g.fillRect(X(X1)-1,Z(ZB),2,56*S);g.fillRect(X(X0),Z(ZB)-1,44*S,2);g.fillStyle='#7a4a2a';for(const[x,z,w,d]of[[0,DZ,16,8.4],[13,-25,5.4,10],[-14,-6,4.6,12],[0,ZF,9.2,3.6],[0,ZI,7.2,3]])g.fillRect(X(x-w/2),Z(z-d/2),w*S,d*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:56,yaw:Math.PI},size:{}},meta)}

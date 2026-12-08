/* 담양 명옥헌 원림 마당(2026-11-23, 2단계 열한째 묶음): 조선 중기 오이정이 아버지 오희도를 기려 지은 정자와 연못 정원(명승).
   공개 실측 3D(CC BY)가 없어 정자·연못은 공개 사진으로 간추려 지음(배치·크기 어림).
   실측: 배롱나무 꽃송이 — 스케치팹 ffishAsia-and-floraZia 「Crape Myrtle, Lagerstroemia indica」(CC0) 식물 표본 실측에서 꽃송이만 잘라 씀(실제 크기 약 5cm, 관찰대에서는 10배로 키워 보여 줌).
   위·아래 네모난 연못 두 개, 아래 연못 가운데 둥근 섬, 연못을 둘러싼 배롱나무(백일홍) 스무여 그루가 여름 내내 붉게 핌. 정자 가운데 방을 두고 둘레에 마루.
   골짜기 물소리가 옥 구르는 소리 같다 하여 '명옥헌(鳴玉軒)', 바위에 우암 송시열이 썼다는 이 글씨가 새겨져 있음(전해 오는 이야기).
   놀이: 명옥 옥구슬 뛰어넘기(옥구슬이 옆 구슬을 뛰어넘어 빈 구멍으로 가면 넘은 구슬은 빠져요. 하나만 남기면 성공! 구슬 뛰어넘기 새 방식), 발굴 탐지, 밤 등. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {ringHills} from './ridgekit.js';
export function buildMyeongok(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1625);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=200+(r()*55|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);const gr=new THREE.Mesh(new THREE.PlaneGeometry(220,220),new THREE.MeshStandardMaterial({map:GT,color:0x6e9a48,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;G.add(gr)}
 for(let i=0;i<8;i++){const h=new THREE.Mesh(new THREE.SphereGeometry(20+r()*8,14,8,0,Math.PI*2,0,Math.PI/2),M(0x3a6a3a,{flatShading:true}));h.scale.y=.55;h.position.set(-70+i*20,0,-60-r()*8);G.add(h)}
 const ST=M(0xa8a296),WOOD=M(0x8a7458),ROOF=M(0x4a4a50),WM=M(0x4a7a7a,{roughness:.15,metalness:.05});
 /* 아래 연못(큰, 둥근 섬) + 위 연못(작은) */const LP={x:0,z:12,w:24,d:14},UP={x:-10,z:-10,w:8,d:6};for(const P of[LP,UP]){const w=new THREE.Mesh(new THREE.PlaneGeometry(P.w,P.d),WM);w.rotation.x=-Math.PI/2;w.position.set(P.x,.05,P.z);G.add(w);for(const[ww,dd,x,z]of[[P.w+.6,.3,P.x,P.z-P.d/2-.15],[P.w+.6,.3,P.x,P.z+P.d/2+.15],[.3,P.d,P.x-P.w/2-.15,P.z],[.3,P.d,P.x+P.w/2+.15,P.z]]){const e=new THREE.Mesh(new THREE.BoxGeometry(ww,.35,dd),ST);e.position.set(x,.17,z);G.add(e)}solids.push({x0:P.x-P.w/2,x1:P.x+P.w/2,y0:0,y1:.4,z0:P.z-P.d/2,z1:P.z+P.d/2})}
 {const isl=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.6,.5,22),M(0x6a8a4a));isl.position.set(0,.25,LP.z);G.add(isl)}
 sp(0,LP.z+9.4,3,'아래 연못','네모난 연못 가운데 둥근 섬을 두었어요. 땅은 네모나고 하늘은 둥글다는 옛 생각을 담았대요.');sp(UP.x+6.4,UP.z,2.4,'위 연못','정자 가까이 있는 작은 네모 연못이에요.');
 /* 배롱나무(연못 둘레) */const TRK=M(0xd8c0a8,{roughness:.5}),BLM=[M(0xd84a7a,{flatShading:true}),M(0xe06a90,{flatShading:true}),M(0xc83a6a,{flatShading:true})];
 /* 11/23 품질: 분홍 덩어리 → 공용 넓은잎나무(잎 판 묶음)를 배롱 꽃빛으로 */const BL=[],BC=[0xe8608e,0xf07aa0,0xd84a7a];const baerong=(x,z,s)=>{BL.push([x,0,z,r()*6.28,s*.62,BC[BL.length%3]]);solids.push({cx:x,cz:z,r:.4*s,y0:0,y1:3})};
 {const pts=[];for(let i=0;i<10;i++)pts.push([LP.x-LP.w/2+i*LP.w/9,LP.z-LP.d/2-2.2],[LP.x-LP.w/2+i*LP.w/9,LP.z+LP.d/2+2.2]);for(let i=0;i<4;i++)pts.push([LP.x-LP.w/2-2.4,LP.z-LP.d/2+i*LP.d/3],[LP.x+LP.w/2+2.4,LP.z-LP.d/2+i*LP.d/3]);pts.forEach(([x,z],i)=>{if(i%2===0&&r()<.25)return;if(Math.abs(x)<2.5&&z>LP.z)return;baerong(x,z,.9+r()*.3)});baerong(0,LP.z,1.1)}if(!mini)plantBroad(G,BL);
 sp(LP.x+LP.w/2+5,LP.z-2,3,'배롱나무','연못을 둘러싼 배롱나무예요. 꽃이 백일 동안 핀다 해서 백일홍이라고도 해요. 한여름 붉은 꽃이 연못에 비쳐 아름다워요.');
 /* 정자 명옥헌 */const JX=4,JZ=-12;{/* 11/23 품질: 원뿔 지붕 → hallkit 정자(가운데 방 + 둘레 마루) */const h=buildHall({x:JX,z:JZ,W:7.6,D:5.6,nx:3,nz:2,FY:.8,PH:2.6,roof:'hip',name:'軒玉鳴',pillar:0x6b4a2e,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'front',mini,solids,light:false,plain:true,bare:true,roofScale:.8});G.add(h.group);const rm=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.3,2),M(0xeee6d4));rm.position.set(JX,h.floorY+1.15,JZ);G.add(rm);for(const sz of[-1,1]){const dr=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshStandardMaterial({color:0xd8c8a8,roughness:.8}));dr.position.set(JX,h.floorY+1,JZ+sz*1.01);if(sz<0)dr.rotation.y=Math.PI;G.add(dr)}}
 sp(JX,JZ+5.6,3,'명옥헌','가운데 방을 두고 둘레에 마루를 두른 정자예요. 오이정이 아버지 오희도를 기리며 지었어요. 마루에 앉으면 배롱나무 꽃과 연못이 한눈에 보여요.');
 /* 골짜기 물길 + 鳴玉軒 바위 */{const ch=new THREE.Mesh(new THREE.PlaneGeometry(1.6,22),WM);ch.rotation.x=-Math.PI/2;ch.position.set(-20,.06,-4);G.add(ch);for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.DodecahedronGeometry(.4+r()*.4),M(0x8e8a80,{flatShading:true}));b.position.set(-20+(r()<.5?-1:1)*(1+r()*.4),.15,-14+i*1.6);G.add(b)}const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(1.6),M(0x9a968a,{flatShading:true}));rk.scale.set(1.4,.9,.8);rk.position.set(-17.4,1.1,-8);G.add(rk);solids.push({cx:-17.4,cz:-8,r:1.8,y0:0,y1:2});const LT=tex(256,96,(q,w,h)=>{q.clearRect(0,0,w,h);q.fillStyle='#3a3630';q.font='bold 60px serif';q.textAlign='center';q.fillText('鳴玉軒',w/2,70)});const t=new THREE.Mesh(new THREE.PlaneGeometry(2,.75),new THREE.MeshBasicMaterial({map:LT,transparent:true}));t.position.set(-17.4,1.3,-6.9);G.add(t)}
 sp(-17.4,-4.4,2.4,'명옥 바위','골짜기 물소리가 옥이 구르는 소리 같다고 해 "명옥헌"이라 했어요. 바위에 새긴 글씨는 우암 송시열이 썼다고 전해 와요(전해 오는 이야기).');
 /* 실측 배롱 꽃송이 관찰대 */{const X=14,Z=-6;const st=new THREE.Mesh(new THREE.CylinderGeometry(.5,.6,1,12),ST);st.position.set(X,.5,Z);G.add(st);const gl2=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.9,20,1,true),M(0xc8e0f0,{transparent:true,opacity:.18,roughness:.05}));gl2.position.set(X,1.45,Z);G.add(gl2);solids.push({cx:X,cz:Z,r:.7,y0:0,y1:1.9});
  if(!mini){const gl=new GLTFLoader();const dr=new DRACOLoader();dr.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');gl.setDRACOLoader(dr);gl.load(new URL('../models/myeongok/flower.glb',import.meta.url).href,g=>{const o=g.scene;o.userData.noBatch=true;o.scale.setScalar(.01*10);o.position.set(X,1.02,Z);o.traverse(e=>{if(e.isMesh){e.castShadow=true;if(e.material){e.material.metalness=0;e.material.side=THREE.DoubleSide}}});G.add(o)},undefined,()=>{})}}
 sp(14,-2.6,2.4,'배롱 꽃송이 관찰대','실제로 찍어 만든(실측) 배롱나무 꽃송이예요. 실제 크기는 5cm쯤인데, 여기서는 10배로 키워 보여 줘요. 주름진 꽃잎과 동그란 꽃봉오리가 보여요.');
 /* 명옥 옥구슬 뛰어넘기(11/23) */const PX=-24,PZ=28;const pg=new THREE.Group();pg.position.set(PX,0,PZ);pg.visible=false;G.add(pg);
 const START=[[1,0],[0,0],[2,1]];
 window.__MOPEG=()=>{if(document.getElementById('mopP'))return;const H3=window.__H3,ctx=H3.ctx();try{H3.tp(PX+6,PZ+3,0)}catch(e){}pg.visible=true;
  const BY=.8;let rd=0,n=4,P=[],J=[],st=0,sel=-1,hist=[],done=false,auto=false,last=performance.now(),wait=0,holes=[],balls=[],aPlan=[],aT=0;const res=[];const NR=3;
  const camA=()=>{const k=innerWidth<innerHeight?1.6:1;return[PX,3*k+.8,PZ+2.4*k+.4,PX,BY,PZ-.1,50]};window.__GCAM=()=>document.getElementById('sssX')?null:document.getElementById('mopP')?camA():null;
  const pc=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.05,100);const rc=new THREE.Raycaster();
  const setPC=()=>{const C=camA();pc.aspect=innerWidth/innerHeight;pc.position.set(C[0],C[1],C[2]);pc.lookAt(C[3],C[4],C[5]);pc.updateProjectionMatrix();pc.updateMatrixWorld();G.updateMatrixWorld()};
  const snd=(f,len=.1,ty='sine',v=.06)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=ty;o.frequency.value=f;gg.gain.setValueAtTime(v,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const ok=()=>{snd(1760,.25,'sine',.05);snd(2637,.18,'sine',.025)};
  const build=()=>{P=[];for(let rr=0;rr<n;rr++)for(let c=0;c<=rr;c++)P.push([rr,c]);const I=new Map(P.map((p,i)=>[p[0]*10+p[1],i]));J=[];P.forEach(([rr,c],i)=>{for(const[dr,dc]of[[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,-1]]){const m=I.get((rr+dr)*10+c+dc),t=I.get((rr+2*dr)*10+c+2*dc);if(m!=null&&t!=null&&rr+dr>=0&&rr+2*dr>=0&&c+dc>=0&&c+2*dc>=0&&c+dc<=rr+dr&&c+2*dc<=rr+2*dr)J.push([i,m,t])}})};
  const cnt=s=>{let k=0;for(let i=0;i<P.length;i++)if(s>>i&1)k++;return k};
  const solve=s0=>{const memo=new Set();const path=[];const dfs=s=>{if(cnt(s)===1)return true;if(memo.has(s))return false;for(const[a,b,c]of J){if(s>>a&1&&s>>b&1&&!(s>>c&1)){path.push([a,b,c]);if(dfs((s&~(1<<a)&~(1<<b))|(1<<c)))return true;path.pop()}}memo.add(s);return false};return dfs(s0)?path.slice():null};
  const clr=()=>{while(pg.children.length)pg.remove(pg.children[0]);holes=[];balls=[]};
  const pos=i=>{const[rr,c]=P[i];const S=.42;return[(c-rr/2)*S,(rr-(n-1)/2)*S*.87]};
  const JADE=M(0x5ab08a,{roughness:.15,metalness:.1,transparent:true,opacity:.92}),JSEL=M(0xa8f0c8,{roughness:.1,emissive:0x2a6a4a});
  const draw=()=>{balls.forEach(b=>pg.remove(b));balls=[];for(let i=0;i<P.length;i++){if(!(st>>i&1))continue;const[x,z]=pos(i);const b=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),i===sel?JSEL:JADE);b.position.set(x,BY+.16+(i===sel?.08:0),z);pg.add(b);balls.push(b)}};
  const newRound=()=>{clr();n=[4,5,6][rd];build();const[sr,sc]=START[rd];const e=P.findIndex(p=>p[0]===sr&&p[1]===sc);st=((1<<P.length)-1)&~(1<<e);hist=[];sel=-1;aPlan=[];
   const S=.42*n*.5+.5;const tb=new THREE.Mesh(new THREE.CylinderGeometry(S+.2,S+.3,.4,3),M(0x8e8a80,{flatShading:true}));tb.rotation.y=Math.PI;tb.position.set(0,BY-.2,-.05);pg.add(tb);const top=new THREE.Mesh(new THREE.CylinderGeometry(S,S,.04,3),M(0xb8b4a8));top.rotation.y=Math.PI;top.position.set(0,BY+.01,-.05);pg.add(top);
   for(let i=0;i<P.length;i++){const[x,z]=pos(i);const h=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.03,14),M(0x5a5650));h.position.set(x,BY+.03,z);pg.add(h);const hit=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.4,10),new THREE.MeshBasicMaterial({visible:false}));hit.position.set(x,BY+.15,z);hit.userData.i=i;pg.add(hit);holes.push(hit)}draw();ui()};
  const tap=i=>{if(done||wait>0)return;if(st>>i&1){sel=i;snd(880,.05);draw();ui();return}if(sel<0)return;const j=J.find(([a,b,c])=>a===sel&&c===i&&(st>>b&1));if(!j){snd(220,.12,'square',.04);ui('한 칸 건너 빈 구멍으로만, 사이에 구슬이 있어야 뛰어넘어요');return}hist.push(st);st=(st&~(1<<j[0])&~(1<<j[1]))|(1<<j[2]);sel=-1;ok();draw();
   const left=cnt(st);const any=J.some(([a,b,c])=>st>>a&1&&st>>b&1&&!(st>>c&1));if(!any){const sc=left===1?100:left===2?75:left===3?55:35;res.push(sc);wait=2;ui(left===1?`구슬 하나만 남았어요! 맑은 옥 소리 (${sc}점)`:`더 뛸 수 없어요. 구슬 ${left}개 남음 (${sc}점)`)}else ui()};
  const ov=document.createElement('div');ov.id='mopO';ov.style.cssText='position:fixed;inset:0;z-index:55;cursor:pointer';document.body.appendChild(ov);
  ov.onpointerdown=e=>{setPC();rc.setFromCamera(new THREE.Vector2(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),pc);const h=rc.intersectObjects(holes,false)[0];if(h)tap(h.object.userData.i)};
  const d=document.createElement('div');d.id='mopP';d.style.cssText="position:fixed;right:16px;bottom:150px;z-index:60;background:#1e2c26;border:3px solid #6ab08a;border-radius:16px;padding:12px 16px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#eef6f0;box-shadow:0 6px 18px rgba(0,0,0,.35);width:232px;user-select:none";document.body.appendChild(d);
  const ui=(msg='')=>{if(done)return;d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#b8f0d0">💚 옥구슬 뛰어넘기 ${rd+1}/${NR}</b><div style="font-size:12px;margin:4px 0;line-height:1.5">구슬을 누르고, 옆 구슬을 하나 건너 빈 구멍을 눌러요. 건너뛴 구슬은 빠져요. 구슬을 하나만 남겨 봐요!</div><div style="font-size:13px">남은 구슬 ${cnt(st)}</div><div style="font-size:13px;color:#b8f0d0;min-height:18px">${msg}</div><button data-u style="font:13px 'Do Hyeon',sans-serif;background:#555;color:#fff;border:0;border-radius:8px;padding:4px 10px;margin:3px;cursor:pointer">한 수 무르기</button><button data-x style="font:12px 'Do Hyeon',sans-serif;background:transparent;color:#eef6f0;border:1px solid #eef6f0;border-radius:8px;padding:2px 8px;cursor:pointer">그만</button>`;d.querySelector('[data-u]').onclick=()=>{if(hist.length&&wait<=0){st=hist.pop();sel=-1;draw();ui('한 수 물렀어요')}};d.querySelector('[data-x]').onclick=()=>{cleanup();d.remove()}};
  const cleanup=()=>{clr();pg.visible=false;ov.remove()};
  const fin=()=>{done=true;cleanup();const Q=Math.round(res.reduce((a,b)=>a+b,0)/res.length);const s2=Q>=80?3:Q>=55?2:Q>0?1:0;try{ctx.done('myeongok_peg',Q,'명옥 옥구슬 뛰어넘기')}catch(e){}window.__MOPQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#b8f0d0">옥 구르는 소리 끝! ${Q}점</b><div style="font-size:13px;margin:4px 0">명옥헌은 골짜기 물소리가 옥이 구르는 소리 같다고 지은 이름이에요. 여름엔 배롱나무 꽃이 연못을 붉게 물들여요.</div><div style="font-size:24px;color:#6ab08a">${'★'.repeat(s2)}${'☆'.repeat(3-s2)}</div><button data-a style="font:15px 'Do Hyeon',sans-serif;background:#6ab08a;color:#1e2c26;border:0;border-radius:10px;padding:6px 12px;margin:4px;cursor:pointer">한 번 더</button><button data-x style="font:15px 'Do Hyeon',sans-serif;background:transparent;color:#eef6f0;border:2px solid #eef6f0;border-radius:10px;padding:5px 12px;margin:4px;cursor:pointer">그만</button>`;d.querySelector('[data-a]').onclick=()=>{d.remove();window.__MOPEG()};d.querySelector('[data-x]').onclick=()=>d.remove()};
  const step=now=>{if(!d.isConnected){cleanup();return}if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
   if(auto&&wait<=0){aT-=dt;if(aT<=0){aT=.25;if(!aPlan.length){aPlan=solve(st)||[];if(!aPlan.length){const m0=J.find(([a,b,c])=>st>>a&1&&st>>b&1&&!(st>>c&1));if(m0)aPlan=[m0]}}const m=aPlan.shift();if(m){sel=m[0];tap(m[2])}}}
   if(wait>0){wait-=dt;if(wait<=0){rd++;if(rd>=NR){fin();return}newRound()}}
   requestAnimationFrame(step)};
  newRound();requestAnimationFrame(step);
  window.__MOPG={set auto(v){auto=v},get done(){return done},get res(){return res.slice()},tap,get left(){return cnt(st)},get moves(){return J.filter(([a,b,c])=>st>>a&1&&st>>b&1&&!(st>>c&1)).map(m=>[m[0],m[2]])},scr:i=>{setPC();const v=new THREE.Vector3();holes[i].getWorldPosition(v);v.project(pc);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]}};try{ctx.say('옥구슬을 뛰어넘겨 하나만 남겨요!',2.4)}catch(e){}};
 spots.push({x:PX,y:0,z:PZ+3,r:2.4,t:'옥구슬 뛰어넘는 자리',h:'옥구슬을 뛰어넘겨 하나만 남겨 봐요.'});
 /* 밤 */const NL=[];if(!mini){for(const[x,y,z]of[[0,2,LP.z+8],[JX,3,JZ+5],[-17,2,-5],[14,2,-3],[PX,3,PZ+3],[-10,2,-6]]){const Lt=new THREE.PointLight(0xffc0a0,0,26,1.5);Lt.position.set(x,y,z);G.add(Lt);NL.push(Lt)}}
 let nk=0;const nightTick=dt=>{const n2=!!(window.__WX&&window.__WX.night);nk+=((n2?1:0)-nk)*Math.min(1,dt*2);NL.forEach(Lt=>Lt.intensity=nk*8)};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const DIG=[
  {n:'옥 구슬',h:'둥글게 간 작은 옥 구슬이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),M(0x5ab08a,{roughness:.2})))})},
  {n:'기와 조각',h:'정자 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.03,.14),M(0x5a5a58)))})},
  {n:'백자 잔',h:'정자에서 쓰던 백자 잔 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.05,.035,.05,12,1,true),M(0xf0ece0)))})},
  {n:'배롱나무 씨앗',h:'배롱나무 열매 씨앗이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),M(0x6a4a2a)))})},
  {n:'엽전',h:'조선 상평통보예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.01,18),M(0x6a5a30,{metalness:.6})))})}];
 sp(16,26,2.4,'발굴 탐지 자리','원림 흙 속에 옛 흔적이 묻혀 있대요. 무이 탐지기로 찾아 봐요.');
 window.__MODIG=()=>{window.__DETECT&&window.__DETECT({key:'myeongok_dig',title:'명옥헌 발굴 탐지',emoji:'⛏️',bg:'#1e2c26',count:4,TL:150,cand:[[-20,24],[20,30],[-24,4],[24,-2],[0,-20],[12,-22],[-26,-14],[26,-14],[-4,30],[22,16]],items:DIG,intro:'명옥헌 흙 속에 옛 흔적이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'명옥헌 원림은 배롱나무와 연못이 아름다운 명승이에요.'})};
 const meta={quest:{t:'명옥헌 둘러보기',d:'아래 연못과 배롱나무, 정자 명옥헌, 위 연못, 명옥 바위, 꽃송이 관찰대를 둘러보세요.',steps:[['아래연못','아래 연못'],['배롱','배롱나무'],['정자','명옥헌'],['위연못','위 연못'],['바위','명옥 바위'],['관찰대','배롱 꽃송이 관찰대']]},
  title:'담양 명옥헌 원림',hint:'정자·연못은 공개 사진으로 간추려 지었고, 배롱나무 꽃송이는 실측(CC0)이에요. 옥구슬 뛰어넘기에 도전해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:false,sign:{x:-6,z:34,lines:['담양 명옥헌 원림','배롱나무 · 네모 연못(명승)','鳴玉軒 · 옥 구르는 물소리','간추려 지음 · 꽃송이 실측']}},
  npc:[['science',[[-6,32],[6,32],[6,38],[-6,38]]]],bounds:[-36,36,-30,44],level:()=>'담양 명옥헌 원림',camCap:()=>Infinity,
  tick:(P2,dt)=>{try{nightTick(dt||.016)}catch(e){}},
  mini:{S:2.4,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#6e9a48';g.fillRect(0,0,300,300)}}};
 /* 12/08 실제 대조: 시골 원림인데 평지 → 뒤에 낮은 솔숲 산, 앞은 트임 */ringHills(G,{cx:0,cz:6,ax:58,az:56,rise:.45,hmax:30,dir:{x:0,z:-1},dirAmp:1.8,seed:1625,trees:3200,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:36,yaw:Math.PI},size:{}},meta)}

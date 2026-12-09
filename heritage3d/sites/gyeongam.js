/* 군산 경암동 철길마을(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1944년 놓인 종이 공장 화물 철길(약 2.5km) 가운데 집들 사이로 지나는 약 270m 구간. 2008년까지 하루 두 번 기차가 지나갔고,
   철길 양쪽에 낮은 판잣집·슬레이트 지붕 집이 처마가 닿을 듯 붙어 있음. 지금은 교복 대여·쫀드기·달고나 가게가 늘어선 추억 거리.
   놀이(새 방식): 옛 기차 지나가기 — 철길에 서 있으면 기차가 경적을 울리며 멈춤. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {ringHills} from './ridgekit.js';
export function buildGyeongam(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1944);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const L0=-80,L1=80;/* 철길 길이(z) */
 /* 땅: 자갈 철길 바닥 + 시멘트 골목 */{const g=new THREE.PlaneGeometry(220,220,110,110);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k);c.set(Math.abs(x)<1.6?'#7a746a':Math.abs(x)<4?'#9a968c':'#8a8a7a').offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 자갈(인스턴스) */if(!mini){const N=9000;const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.05,0),M(0xffffff),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();for(let i=0;i<N;i++){q.setFromEuler(new THREE.Euler(r()*6,r()*6,r()*6));const s=.6+r()*.9;m4.compose(new THREE.Vector3((r()-.5)*2.8,.02,L0+r()*(L1-L0)),q,new THREE.Vector3(s,s*.6,s));im.setMatrixAt(i,m4);c.set(r()<.5?'#8a847a':'#6a665e');im.setColorAt(i,c)}G.add(im)}
 /* 침목·레일(표준궤 1.435m) */{const SL=Math.floor((L1-L0)/.7);const sm=new THREE.InstancedMesh(new THREE.BoxGeometry(2.4,.14,.24),M(0x4a3a2e),SL);const m4=new THREE.Matrix4();for(let i=0;i<SL;i++){m4.makeTranslation((r()-.5)*.05,.07,L0+i*.7);sm.setMatrixAt(i,m4)}sm.receiveShadow=true;G.add(sm);
  const RM=M(0x6a5a50,{metalness:.7,roughness:.45});for(const sx of[-.72,.72]){const rl=new THREE.Mesh(new THREE.BoxGeometry(.07,.16,L1-L0),RM);rl.position.set(sx,.22,(L0+L1)/2);G.add(rl);const top=new THREE.Mesh(new THREE.BoxGeometry(.05,.01,L1-L0),M(0xb8b4ac,{metalness:.9,roughness:.25}));top.position.set(sx,.305,(L0+L1)/2);G.add(top)}}
 /* 옛 간판 글씨 */const sign=(txt,bg,fg)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,512,128);q.strokeStyle='rgba(0,0,0,.25)';q.lineWidth=8;q.strokeRect(4,4,504,120);q.fillStyle=fg;q.font='bold 72px "Do Hyeon","Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(txt,256,68);for(let i=0;i<300;i++){q.fillStyle=`rgba(255,255,255,${r()*.08})`;q.fillRect(r()*512,r()*128,3,3)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:t,roughness:.8})};
 const SIGNS=[['추억의 교복','#1e3a6a','#fff'],['쫀드기','#c8402a','#fff6d0'],['달고나','#e8c040','#4a2a10'],['옛날 과자','#2a6a3a','#fff'],['철길 상회','#ffffff','#2a2a2a'],['연탄 구이','#3a3a3a','#ffcc40'],['추억 사진관','#6a3a8a','#fff'],['구멍가게','#d87030','#fff'],['만화방','#2a5a8a','#ffe060'],['뽑기','#c03060','#fff']];
 /* 집: 철길 양쪽, 벽은 철길에서 2.4~3m. 낮은 1~2층, 슬레이트·함석 지붕, 처마가 철길 쪽으로 */
 const WALL=['#d8d0c0','#c8c0b0','#e0d8c8','#b8c0b8','#d8c8b0','#a8b4c0','#e8e0d0'];const ROOF=['#5a6a7a','#7a5a4a','#4a5a6a','#8a8a84','#3a6a8a','#8a4a3a'];let si=0;
 const SLATE=(()=>{const c=document.createElement('canvas');c.width=64;c.height=64;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,64,64);for(let x=0;x<64;x+=8){q.fillStyle='rgba(0,0,0,.18)';q.fillRect(x,0,3,64)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 for(const side of[-1,1]){let z=L0+2;while(z<L1-4){const w=4+r()*4,d=5+r()*3,fl=r()<.3?2:1,h=fl*2.7+.3;const fx=side*(2.5+r()*.5);const cx=fx+side*d/2;const cz=z+w/2;
   const wc=WALL[(r()*WALL.length)|0];const b=new THREE.Mesh(new THREE.BoxGeometry(d,h,w-.15),M(wc));b.position.set(cx,h/2,cz);b.castShadow=b.receiveShadow=true;b.userData.facaded=1;G.add(b);cam.push(b);
   /* 지붕(철길 쪽으로 기우는 외쪽지붕) + 처마 */const rf=new THREE.Mesh(new THREE.BoxGeometry(d+1.1,.08,w+.1),(()=>{const t=SLATE.clone();t.needsUpdate=true;t.repeat.set(w*1.2,1);return M(ROOF[(r()*ROOF.length)|0],{map:t,roughness:.7,metalness:.25})})());rf.position.set(cx-side*.5,h+.12+d*.075,cz);rf.rotation.z=side*.14;rf.castShadow=true;G.add(rf);
   /* 철길 쪽 문·창 */const fm=M(r()<.5?0x5a7a8a:0x8a6a4a);const dr=new THREE.Mesh(new THREE.BoxGeometry(.06,2,1),fm);dr.position.set(fx+side*-.02,1,cz-w*.22);G.add(dr);const wn=new THREE.Mesh(new THREE.BoxGeometry(.06,1,1.4),M(0x2a3a44,{roughness:.2,metalness:.4}));wn.position.set(fx-side*.02,1.5,cz+w*.18);G.add(wn);
   if(fl===2){const w2=new THREE.Mesh(new THREE.BoxGeometry(.06,.9,1.6),M(0x2a3a44,{roughness:.2,metalness:.4}));w2.position.set(fx-side*.02,4.1,cz);G.add(w2)}
   /* 간판(가게 절반쯤) */if(r()<.6){const[t,bg,fg]=SIGNS[si++%SIGNS.length];const sg=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w-.6,3.4),.8),sign(t,bg,fg));sg.position.set(fx-side*.05,2.45,cz);sg.rotation.y=-side*Math.PI/2;G.add(sg)}
   /* 화분·평상·자전거 한두 개 */if(r()<.5){for(let k=0;k<2+(r()*3|0);k++){const pt=new THREE.Mesh(new THREE.CylinderGeometry(.18,.14,.3,10),M(r()<.5?0x8a4a2a:0x3a5a7a));pt.position.set(fx-side*(.3+r()*.4),.15,z+.6+r()*(w-1.2));G.add(pt);const lf=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),M(0x3a5a2a));lf.position.copy(pt.position);lf.position.y=.45;G.add(lf)}}
   solids.push({x0:Math.min(fx,fx+side*d),x1:Math.max(fx,fx+side*d),z0:z,z1:z+w,y0:-1,y1:h+1});
   z+=w+(r()<.15?2.2:.05)}}
 /* 뒷줄 집들(골목 안쪽 마을, 두세 줄) */{const HM=WALL.map(c=>M(c));const RFM=ROOF.map(c=>{const t=SLATE.clone();t.needsUpdate=true;t.repeat.set(6,1);return M(c,{map:t,roughness:.7,metalness:.25})});for(const side of[-1,1])for(let row=0;row<3;row++){let z=L0+r()*4;const x0=11+row*9.5;while(z<L1-3){const w=5+r()*5,d=6+r()*2.5,h=r()<.25?5.7:3;const cx=side*(x0+d/2+r()*.8);const b=new THREE.Mesh(new THREE.BoxGeometry(d,h,w-.6),HM[(r()*HM.length)|0]);b.position.set(cx,h/2,z+w/2);b.castShadow=b.receiveShadow=true;b.userData.facaded=1;G.add(b);const rf=new THREE.Mesh(new THREE.BoxGeometry(d+.8,.08,w),RFM[(r()*RFM.length)|0]);rf.position.set(cx,h+.12+d*.075,z+w/2);rf.rotation.z=(r()<.5?1:-1)*.14;G.add(rf);solids.push({x0:cx-d/2,x1:cx+d/2,z0:z+.3,z1:z+w-.3,y0:-1,y1:h+1});z+=w+(r()<.2?1.6:.1)}}}
 /* 전봇대·전깃줄 */{const PM=M(0x8a847a);for(let z=L0+6;z<L1;z+=16){const x=(z/16|0)%2?2.2:-2.2;const p=new THREE.Mesh(new THREE.CylinderGeometry(.11,.14,7.5,8),PM);p.position.set(x,3.75,z);G.add(p);solids.push({cx:x,cz:z,r:.2,y0:-1,y1:8})}
  const wm=new THREE.LineBasicMaterial({color:0x222222});for(const dy of[0,.4]){const pts=[];for(let z=L0+6;z<L1;z+=16){const x=(z/16|0)%2?2.2:-2.2;pts.push(new THREE.Vector3(x,7.2-dy,z))}const g=new THREE.BufferGeometry().setFromPoints(pts);G.add(new THREE.Line(g,wm))}}
 /* 옛 화물 기관차(작은 디젤) + 화차 한 량 */const TR=new THREE.Group();G.add(TR);{const body=M(0x2a5a3a,{metalness:.3,roughness:.6}),stripe=M(0xe8c030),dark=M(0x2a2a2a,{metalness:.5});
  const cab=new THREE.Mesh(new THREE.BoxGeometry(2.6,3,4),body);cab.position.set(0,2.2,0);TR.add(cab);const hood=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.1,6),body);hood.position.set(0,1.75,-5);TR.add(hood);const st=new THREE.Mesh(new THREE.BoxGeometry(2.65,.25,10.2),stripe);st.position.set(0,1.1,-3);TR.add(st);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(2.6,.5,11),dark);fr.position.set(0,.75,-3);TR.add(fr);for(const z of[-6.5,-4.8,-1.2,.5])for(const sx of[-.72,.72]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.15,16),dark);wh.rotation.z=Math.PI/2;wh.position.set(sx,.5,z);TR.add(wh)}
  const lt=new THREE.Mesh(new THREE.CircleGeometry(.22,16),new THREE.MeshBasicMaterial({color:0xfff2b0}));lt.position.set(0,2.6,-8.02);lt.rotation.y=Math.PI;TR.add(lt);for(const sx of[-.9,.9]){const w=new THREE.Mesh(new THREE.PlaneGeometry(.9,.8),M(0x1a2a34,{roughness:.1,metalness:.5}));w.position.set(sx*.55,2.9,-2.02);w.rotation.y=Math.PI;TR.add(w)}
  const wag=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.4,9),M(0x7a3a2a,{roughness:.8}));wag.position.set(0,2,7.4);TR.add(wag);const wf=new THREE.Mesh(new THREE.BoxGeometry(2.6,.5,9.4),dark);wf.position.set(0,.75,7.4);TR.add(wf)}
 const TZ0=L0-30,TZ1=L1+20;let tz=-L1+18,run=0;TR.position.set(0,0,tz);TR.rotation.y=Math.PI;/* 평소엔 마을 북쪽 끝에 서 있음 */
 window.__GAMTRAIN=()=>{if(run)return;run=1;tz=TZ0;TR.position.z=tz;try{window.__H3.ctx().say('빠앙! 옛 기차가 와요. 철길 옆으로 비켜요!',5)}catch(e){}};
 window.__GAMSTATE=()=>({tz:+tz.toFixed(1),run});let honk=0;const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!run)return;const near=P&&Math.abs(P.x)<1.7&&P.z>tz&&P.z<tz+14;if(near){honk-=dt;if(honk<=0){honk=3;try{window.__H3.ctx().say('빠앙! 기차가 멈췄어요. 옆으로 비켜 주세요.',3)}catch(e){}}return}tz+=dt*4.2;TR.position.z=tz;if(tz>TZ1){run=0;tz=-L1+18;TR.position.z=tz;try{window.__H3.ctx().done('gyeongam_train',100,'기차 보내기')}catch(e){}}};
 ringHills(G,{cx:0,cz:0,ax:110,az:110,rise:.2,hmax:20,seed:1944,trees:1200,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,40,2.4,'철길마을','집과 집 사이로 기차가 다니던 철길이에요.');
 sp(1.6,10,2.2,'옛 가게','교복 대여와 쫀드기 가게가 늘어서 있어요.');
 sp(0,-40,2.6,'옛 화물 기차','하루 두 번 종이 공장 짐을 실어 나르던 기차예요.');
 sp(0,72,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'철도 못',h:'침목에 레일을 박던 큰 못이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.02,.16,.02),M(0x5a4a40,{metalness:.6})))})},
  {n:'구슬',h:'아이들이 골목에서 치던 유리구슬이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.03,12,8),M(0x4aa0d0,{roughness:.05,transparent:true,opacity:.8})))})},
  {n:'딱지',h:'종이로 접어 치던 딱지예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.01,.1),M(0xc84030)))})},
  {n:'연탄 조각',h:'집집마다 때던 연탄 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,12),M(0x2a2a2a)))})}];
 window.__GAMDIG=()=>{window.__DETECT&&window.__DETECT({key:'gyeongam_dig',title:'철길마을 발굴 탐지',emoji:'⛏️',bg:'#24221e',count:4,TL:150,cand:[[0,72],[.8,76],[-.8,66],[0,62],[.6,78],[-.6,70]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'철길마을엔 옛 골목 놀이의 추억이 남아 있어요.'})};
 const meta={quest:{t:'철길 따라 걷기',d:'철길을 따라 옛 기차까지.',steps:[['철길마을','철길마을'],['옛 가게','옛 가게'],['옛 화물 기차','옛 화물 기차']]},
  title:'군산 경암동 철길마을',hint:'철길 위를 걸어 봐요. 기차가 오면 옆으로 비켜요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:2.4,z:84,lines:['군산 경암동 철길마을','집 사이로 기차가 다니던 길']}},
  npc:[['science',[[-1.2,82],[1.2,82],[1.2,86],[-1.2,86]]]],bounds:[-60,60,-90,92],level:()=>'철길마을',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  mini:{S:2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#8a8a7a';g.fillRect(0,0,300,300);g.fillStyle='#d8d0c0';g.fillRect(X(-9),Z(L0),6.5*S,(L1-L0)*S);g.fillRect(X(2.5),Z(L0),6.5*S,(L1-L0)*S);g.fillStyle='#4a3a2e';g.fillRect(X(-.8),Z(L0),1.6*S,(L1-L0)*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:84,yaw:Math.PI},size:{}},meta)}

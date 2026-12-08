/* 공주 마곡사 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(배치·크기 어림).
   마곡사(세계유산 「산사, 한국의 산지승원」 2018): 태화산 자락 절. 절 한가운데를 태화천이 동서로 흘러 남쪽(천왕문·영산전)과 북쪽(대광보전·대웅보전)으로 나뉘고 극락교로 건넘.
   북쪽: 5층 석탑(보물, 고려 말, 꼭대기에 라마탑 꼴 금동 상륜 「풍마동」), 그 뒤 대광보전(보물, 단층 큰 법당), 더 뒤 높은 단 위에 2층 대웅보전(보물).
   「춘마곡 추갑사」(봄은 마곡사, 가을은 갑사)라 할 만큼 봄 풍경이 이름남.
   놀이: 탑돌이(석탑을 세 바퀴 돌며 소원 빌기), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {stonePagoda,stoneLantern} from './stonekit.js';
import {koreanBell} from './bellkit.js';
import {stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildMagok(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(640);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 태화천(z≈SZ(x), 너비 9m, 바닥 -1.8) · 북쪽 마당 0 · 대웅보전 단(z<-38, +3.2m) · 그 뒤 산 비탈 */
 const SZ=x=>2.2*Math.sin(x*.028);const TY=3.2,TZ=-38;
 const H=(x,z)=>{const s=Math.abs(z-SZ(x));let h=-1.8*ss((6.5-s)/2.2);if(z<TZ)h=TY*ss((TZ-z)/1.4);if(z<-64)h=TY+(-64-z)*.35;if(Math.abs(x)>34&&z<-20)h=Math.max(h,(Math.abs(x)-34)*.25*ss((-20-z)/10));return h};
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=198+(r()*57|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(240,220,200,180);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const s=Math.abs(z-SZ(x));
   const yard=(Math.abs(x)<22&&z<-4&&z>-36)||(Math.abs(x)<16&&z<TZ-1.4&&z>-62)||(Math.abs(x)<3&&z>4&&z<60);
   if(s<6.6&&h<-.2)c.set('#7a7468').offsetHSL(0,0,(r()-.5)*.05);else if(yard)c.set('#c2b498').offsetHSL(0,0,(r()-.5)*.03);else if(z<TZ&&z>TZ-1.5)c.set('#8a857a');else c.set('#6a8a3c').offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[120,110])}
 /* 냇물 */{const N=80,pos=[],idx=[];for(let i=0;i<=N;i++){const x=-120+i*3;for(const s of[-4.6,4.6]){pos.push(x,-1.05,SZ(x)+s)}if(i<N){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}}const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));gg.setIndex(idx);gg.computeVertexNormals();const w=new THREE.Mesh(gg,M(0x4a7480,{roughness:.06,metalness:.25,transparent:true,opacity:.82,side:THREE.DoubleSide}));w.userData.noFill=true;G.add(w)}
 /* 냇가 돌 축대(양쪽) */{const SM=stoneMat();for(let x=-60;x<60;x+=3){for(const sd of[-1,1]){const z=SZ(x+1.5)+sd*4.9;const b=new THREE.Mesh(new THREE.BoxGeometry(3.05,1.9,.7),SM);b.position.set(x+1.5,-.85,z);b.rotation.y=-Math.atan(2.2*.028*Math.cos((x+1.5)*.028));b.receiveShadow=true;G.add(b)}}}
 /* 냇물 막기(극락교 빼고) */solids.push({x0:-130,x1:-2.6,y0:-3,y1:.2,z0:-5.5,z1:5.5},{x0:2.6,x1:130,y0:-3,y1:.2,z0:-5.5,z1:5.5});
 /* 극락교: 돌다리 + 나무 난간 */{const SM=stoneMat();const dk=new THREE.Mesh(new THREE.BoxGeometry(4.6,.5,13),SM);dk.position.set(0,.05,SZ(0));dk.castShadow=dk.receiveShadow=true;G.add(dk);for(const sx of[-1,1]){const rl=new THREE.Mesh(new THREE.BoxGeometry(.14,.12,12.6),M(0x7a4a2a));rl.position.set(sx*2.15,1.05,SZ(0));G.add(rl);for(let k=0;k<7;k++){const po=new THREE.Mesh(new THREE.BoxGeometry(.18,.9,.18),M(0x6a3e22));po.position.set(sx*2.15,.7,SZ(0)-6+k*2);G.add(po)}solids.push({x0:sx*2.15-.15,x1:sx*2.15+.15,y0:0,y1:1.2,z0:-6.5,z1:6.5})}
  for(const sz of[-3,3]){const pi=new THREE.Mesh(new THREE.BoxGeometry(5,1.6,1.2),SM);pi.position.set(0,-1.1,SZ(0)+sz);G.add(pi)}}
 const bh=(spec,y=0)=>{const n0=solids.length;const h=buildHall(Object.assign({mini,solids,light:false},spec));h.group.position.y+=y;G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!=null){o.y0+=y;o.y1+=y}}return h};
 /* 5층 석탑 + 금동 상륜(풍마동) */const PX=0,PZ=-14;{const tp=stonePagoda(8.2,5);tp.position.set(PX,0,PZ);G.add(tp);tp.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});const b=new THREE.Box3().setFromObject(tp);const gm=M(0x9a7a3a,{metalness:.7,roughness:.35});const g=new THREE.Group();const s1=new THREE.Mesh(new THREE.CylinderGeometry(.55,.7,.35,12),gm);s1.position.y=.18;g.add(s1);const bel=new THREE.Mesh(new THREE.SphereGeometry(.55,14,10,0,Math.PI*2,0,Math.PI/2),gm);bel.scale.y=1.3;bel.position.y=.36;g.add(bel);const sp=new THREE.Mesh(new THREE.ConeGeometry(.16,1.1,10),gm);sp.position.y=1.4;g.add(sp);for(const yy of[1.1,1.35,1.6]){const rg=new THREE.Mesh(new THREE.TorusGeometry(.17,.035,6,14),gm);rg.rotation.x=Math.PI/2;rg.position.y=yy;g.add(rg)}g.position.set(PX,b.max.y-.05,PZ);G.add(g);solids.push({cx:PX,cz:PZ,r:1.9,y0:0,y1:10})}
 /* 석등 */{const l=stoneLantern(2.6);l.position.set(PX,0,PZ-6.5);G.add(l);solids.push({cx:PX,cz:PZ-6.5,r:.5,y0:0,y1:3})}
 /* 대광보전(단층 큰 법당) */bh({x:0,z:-27,ry:0,W:17,D:10,nx:5,nz:3,FY:1.0,PH:4.4,roof:'hip',name:'大光寶殿',pillar:0x8a3a26,bracket:'dapo',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});
 /* 대웅보전(높은 단 위 2층 겉모습) + 단 돌계단·석축 */bh({x:0,z:-52,ry:0,W:15,D:11,nx:5,nz:4,FY:1.0,PH:4.6,roof:'hip',name:'大雄寶殿',pillar:0x8a3a26,bracket:'dapo',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',upper:{h:3},roofScale:1},TY);
 {const SM=stoneMat();/* 가운데 계단 자리 비운 석축 */const cut=4;for(const sx of[-1,1]){const w2=new THREE.Mesh(new THREE.BoxGeometry(20-cut/2,TY+.4,1.2),SM);w2.position.set(sx*(cut/2+(20-cut/2)/2),TY/2-.2,TZ-.4);w2.receiveShadow=true;G.add(w2);solids.push({x0:sx>0?cut/2:-20,x1:sx>0?20:-cut/2,y0:-1,y1:TY-.3,z0:TZ-1,z1:TZ+.2})}
  for(let k=0;k<8;k++){const st=new THREE.Mesh(new THREE.BoxGeometry(cut,(k+1)*TY/8,.5),SM);st.position.set(0,(k+1)*TY/16,TZ+.1-k*.45);G.add(st)}}
 /* 천왕문(남쪽 들머리) */bh({x:0,z:30,ry:0,W:9,D:5,nx:3,nz:2,FY:.4,PH:3.6,roof:'hip',name:'天王門',pillar:0x8a3a26,bracket:'ik',front:['wall','open','wall'],back:['wall','open','wall'],left:'wall',right:'wall',stairs:'none',roofScale:.95});
 /* 영산전(남쪽 서편) */bh({x:-30,z:18,ry:Math.PI/2,W:12,D:7,nx:5,nz:2,FY:.8,PH:3.6,roof:'hip',name:'靈山殿',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:.95});
 /* 심검당(북쪽 동편 요사) */bh({x:24,z:-22,ry:-Math.PI/2,W:14,D:6,nx:6,nz:2,FY:.6,PH:2.8,roof:'hip',name:'尋劍堂',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'none',roofScale:.9});
 /* 범종각 */const BX=-18,BZ=-12;bh({x:BX,z:BZ,ry:Math.PI/2,W:5,D:5,nx:1,nz:1,FY:.6,PH:3.4,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',stairs:'none',roofScale:.85});
 {const bl=koreanBell(1.5);bl.position.set(BX,.6+3.3-1.5,BZ);G.add(bl)}
 /* 솔숲(북쪽 산비탈·양옆) + 봄 벚·참나무 */const clear=(x,z)=>(Math.abs(z-SZ(x))<7.5)||(Math.abs(x)<26&&z>-66&&z<-2)||(Math.abs(x)<5&&z>0)||Math.hypot(x+30,z-18)<11||Math.hypot(x,z-30)<8||Math.hypot(x-24,z+22)<10;
 const PN=[];for(let i=0;i<1400&&PN.length<120;i++){const x=-100+r()*200,z=-95+r()*150;if(clear(x,z))continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.4))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 if(!mini){const BL=[];for(const[x,z]of[[-9,12],[9,12],[-14,-6],[14,-4],[-26,-34],[30,-40],[-40,8],[36,10]]){BL.push([x,H(x,z),z,1.1,2.6,[0xf0c8d4,0xe8b8c8,0x6e9a44][BL.length%3]])}try{plantBroad(G,BL,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-10,ax:122,az:112,rise:.45,hmax:44,dir:{x:0,z:-1},dirAmp:1.3,seed:640,trees:2600,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내 */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(3.5,40,3.4,'마곡사','공주 태화산 자락의 절이에요. 2018년 「산사, 한국의 산지승원」으로 세계유산이 됐어요. 봄 풍경이 좋아 「춘마곡 추갑사」라는 말이 있어요. 간추려 지었어요.');
 sp(3.2,7.5,2.6,'극락교','절 한가운데를 태화천이 흘러요. 냇물 남쪽은 수행 공간, 북쪽은 부처님을 모신 공간이라 극락교를 건너 들어가요.');
 sp(PX+3.6,PZ+3,2.6,'5층 석탑','고려 말에 세운 석탑이에요(보물). 꼭대기에 라마탑처럼 생긴 금동 머리 장식(풍마동)이 올라 있어 아주 드물어요. 탑을 돌며 소원을 빌어 봐요.');
 sp(5,-20,2.8,'대광보전','비로자나 부처님을 모신 큰 법당이에요(보물). 단층이지만 정면 다섯 칸으로 크고, 바닥에 깔던 삿자리 이야기가 전해요.');
 sp(3.6,TZ+2.2,2.6,'대웅보전','높은 돌 단 위의 2층 겉모습 법당이에요(보물). 안은 위아래가 트인 한 층이에요.');
 sp(BX+3.4,BZ+2,2.2,'범종각','아침저녁으로 큰 종을 쳐 온 세상에 소리를 보내요.');
 sp(-24,24,2.4,'발굴 탐지 자리','절 마당 흙 속에 옛 스님들이 쓰던 물건이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 탑돌이(12/08): 석탑 둘레(반지름 3~8m)를 시계 방향으로 세 바퀴 돌면 소원 성취 */let TD=null;window.__MGTAP=()=>{const ctx=window.__H3&&window.__H3.ctx();TD={a:null,acc:0,t0:performance.now()/1000,ctx};try{ctx.say('석탑을 시계 방향으로 세 바퀴 돌아요!',2.4)}catch(e){}
  let d=document.getElementById('mgP');if(!d){d=document.createElement('div');d.id='mgP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#2a2418;border:3px solid #d8b060;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f4ead8;width:200px;user-select:none";document.body.appendChild(d)}d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#f0c878">🙏 탑돌이</b><div id="mgS" style="font:18px 'Do Hyeon',sans-serif;margin:4px 0">0 / 3바퀴</div><div style="font-size:12px">탑 둘레를 시계 방향으로 걸어요</div>`};
 const tapTick=P=>{if(!TD||!P)return;const d=document.getElementById('mgP');if(!d){TD=null;return}const dx=P.x-PX,dz=P.z-PZ,R=Math.hypot(dx,dz);if(R<2.6||R>9){TD.a=null;return}const a=Math.atan2(dz,dx);if(TD.a!=null){let da=a-TD.a;if(da>Math.PI)da-=Math.PI*2;if(da<-Math.PI)da+=Math.PI*2;TD.acc+=da}TD.a=a;/* 위에서 볼 때 시계 방향 = x→-z 쪽 = 각이 줄어듦 */const laps=Math.max(0,-TD.acc/(Math.PI*2));const el=d.querySelector('#mgS');if(el)el.textContent=Math.min(3,Math.floor(laps))+' / 3바퀴';
  if(laps>=3){const el2=performance.now()/1000-TD.t0;const Q=Math.max(60,Math.round(100-Math.max(0,el2-45)*.8));const st=Q>=85?3:Q>=60?2:1;try{TD.ctx.done('magok_tap',Q,'탑돌이')}catch(e){}window.__MGQ=Q;d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0c878">세 바퀴를 다 돌았어요!</b><div style="font-size:13px;margin:4px 0">옛사람들은 초파일이면 밤새 탑을 돌며 소원을 빌었어요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="mgX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#d8b060;color:#2a2418">닫기</button>`;d.querySelector('#mgX').onclick=()=>d.remove();TD=null}};
 window.__MGTD={get acc(){return TD?TD.acc:null}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 막새',h:'처마 끝을 막던 연꽃무늬 기와예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.03,16),M(0x5a5a58));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'청동 숟가락',h:'스님이 공양할 때 쓰던 숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.2,.01,.03),M(0x6a7a5a,{metalness:.5})))})},
  {n:'백자 그릇 조각',h:'조선 때 절에서 쓰던 흰 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.08,.06,12,1,true,0,2.4),M(0xe8e4d8,{side:THREE.DoubleSide})))})},
  {n:'풍경 조각',h:'처마 끝에 달려 바람에 울리던 작은 종 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.05,.1,10,1,true),M(0x5a6a50,{metalness:.5,side:THREE.DoubleSide})))})}];
 window.__MGDIG=()=>{window.__DETECT&&window.__DETECT({key:'magok_dig',title:'마곡사 발굴 탐지',emoji:'⛏️',bg:'#2a2418',count:4,TL:150,cand:[[-24,24],[30,22],[-40,-20],[40,-14],[-20,44],[20,44],[-46,30],[46,30]],items:ITEMS,intro:'마곡사 마당 흙 속에 옛 스님들이 쓰던 물건이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'마곡사는 신라 때 처음 세웠다고 전하고, 조선 때 다시 크게 지었어요.'})};
 /* 밤: 석등·처마 불빛 */const NL=[];if(!mini){for(const[x,y,z]of[[PX,2.3,PZ-6.5],[0,3,-21.5],[0,TY+3,-46],[0,2.6,27]]){const L=new THREE.PointLight(0xffc080,0,18,1.5);L.position.set(x,y,z);G.add(L);NL.push(L)}}
 let nk=0;const tick=(P,dt)=>{const n=!!(window.__WX&&window.__WX.night);nk+=((n?1:0)-nk)*Math.min(1,(dt||.016)*2);for(const L of NL)L.intensity=nk*7;tapTick(P)};
 const meta={quest:{t:'마곡사 둘러보기',d:'천왕문으로 들어와 극락교를 건너 5층 석탑을 돌고, 대광보전과 높은 단 위 대웅보전까지 올라가 보세요.',steps:[['마곡사','마곡사'],['극락교','극락교'],['석탑','5층 석탑'],['대광보전','대광보전'],['대웅보전','대웅보전']]},
  title:'공주 마곡사',hint:'세계유산 산사 마곡사를 공개 사진·수치로 간추려 지었어요. 극락교를 건너 석탑을 세 바퀴 돌며 탑돌이를 해 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:4.2,z:44,lines:['공주 마곡사','세계유산 산사 · 태화산','극락교 · 5층 석탑 · 대웅보전','간추려 지음']}},
  npc:[['science',[[-4,40],[-1,40],[-1,46],[-4,46]]]],bounds:[-110,110,-95,58],level:P=>P.z>6?'마곡사 남쪽 들머리':P.z<TZ?'대웅보전 단':'마곡사 북쪽 마당',camCap:()=>Infinity,baseAt:(x,z)=>{if(Math.abs(x)<2.3&&Math.abs(z-SZ(x))<6.5)return .3;if(Math.abs(x)<2&&z<TZ+.4&&z>TZ-3.6)return TY*Math.min(1,(TZ+.4-z)/3.6);return H(x,z)},fillAvoid:(x,z)=>(Math.abs(x)<24&&z>-64&&z<-2)||Math.abs(z-SZ(x))<7||(Math.abs(x)<4&&z>0),tick,
  mini:{S:1.2,ox:0,oz:-10,draw(g,X,Z,S){g.fillStyle='#6a8a3c';g.fillRect(0,0,300,300);g.fillStyle='#c2b498';g.fillRect(X(-22),Z(-36),44*S,32*S);g.fillRect(X(-16),Z(-62),32*S,24*S);g.fillRect(X(-3),Z(4),6*S,56*S);g.fillStyle='#4a7480';g.beginPath();for(let x=-120;x<=120;x+=6){const y=Z(SZ(x));x===-120?g.moveTo(X(x),y-4.6*S):g.lineTo(X(x),y-4.6*S)}for(let x=120;x>=-120;x-=6)g.lineTo(X(x),Z(SZ(x))+4.6*S);g.fill();g.fillStyle='#8a8478';g.fillRect(X(-2.3),Z(-6.5),4.6*S,13*S);g.fillStyle='#8a3a26';for(const[x,z,w,d]of[[0,-27,17,10],[0,-52,15,11],[0,30,9,5],[24,-22,6,14],[-30,18,7,12]])g.fillRect(X(x-w/2),Z(z-d/2),w*S,d*S);g.fillStyle='#d8d0c0';g.beginPath();g.arc(X(PX),Z(PZ),2*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:50,yaw:Math.PI},size:{}},meta)}

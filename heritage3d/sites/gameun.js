/* 경주 감은사지 마당(2026-12-08 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   감은사지(사적): 신문왕이 아버지 문무왕을 기려 682년에 완성한 절터. 금당 앞 동서에 쌍둥이 삼층석탑(국보, 높이 13.4m, 쇠 찰주 포함)이 서 있음.
   금당 바닥 아래를 장대석으로 띄워 빈 공간을 둠(바다의 용이 된 문무왕이 드나들도록 했다는 이야기). 동쪽 바다엔 문무대왕릉(대왕암).
   만파식적: 용이 준 대나무로 만든 피리, 불면 파도가 잔잔해졌다는 이야기.
   놀이: 만파식적 가락 따라 불기(울린 구멍 순서를 기억해 똑같이 누르기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {stoneMat} from './seongkit.js';
import {stonePagoda} from './stonekit.js';
import {tamePineRoots} from './treekit.js';
import {fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildGameun(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(682);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 절터 단(TY), 뒤로 산, 앞(남쪽)으로 내려가는 들, 멀리 바다 */
 const TY=3;const TM=(x,z)=>ss((32-Math.abs(x))/3)*ss((z+46)/3)*ss((12-z)/2);
 const H0=(x,z)=>14*ss((-z-50)/50)+TY*ss((-z-40)/12)+16*ss((Math.abs(x)-70)/50)-1.2*ss((z-60)/60);/* 12/08: 앞 들은 낮게(단이 3m 높이 서 보이게), 양옆 산, 남쪽 바다 쪽은 트임 */
 const H=(x,z)=>{const m=TM(x,z);return H0(x,z)*(1-m)+TY*m};
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(260,300,200,220);g.rotateX(-Math.PI/2);g.translate(0,0,40);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));const path=Math.abs(x)<1.6&&z>10&&z<70;
   if(path)c.set('#bcab8a').offsetHSL(0,0,(r()-.5)*.04);else if(TM(x,z)>.6)c.set('#86a04e').offsetHSL(0,0,(r()-.5)*.04);else c.set(z<-50?'#5e7036':z>70?'#8a9a52':'#7a944a').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[130,150])}
 /* 멀리 동해와 대왕암 */{const sea=new THREE.Mesh(new THREE.PlaneGeometry(900,400),M(0x3a5a72,{roughness:.15,metalness:.25}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.9,390);G.add(sea);
  const RM=M(0x6a6660,{roughness:1});for(let i=0;i<7;i++){const b=new THREE.Mesh(new THREE.DodecahedronGeometry(2+r()*3,0),RM);b.position.set(40+(r()-.5)*16,-.4+r()*1.2,250+(r()-.5)*12);b.scale.y=.6+r()*.5;b.rotation.set(r()*3,r()*3,r()*3);G.add(b)}}
 const SM=M(0xb2ac9e,{map:tex(256,256,(q,w,h)=>{q.fillStyle='#d4d0c6';q.fillRect(0,0,w,h);for(let i=0;i<7000;i++){const v=150+(r()*90|0);q.fillStyle=`rgba(${v},${v-3},${v-10},.5)`;q.fillRect(r()*w,r()*h,2,2)}q.strokeStyle='rgba(70,66,58,.4)';q.lineWidth=2;for(let y=0;y<h;y+=64){q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke();for(let x=(y/64%2)*48;x<w;x+=96){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+64);q.stroke()}}},[1,1])});/* 12/08: 판자처럼 보이던 돌 → 화강암 결 */
 /* 앞 석축과 가운데 돌계단 */{const W=new THREE.Mesh(new THREE.BoxGeometry(62,TY+1,1.2),SM);W.position.set(0,TY/2-.5,11.4);W.castShadow=W.receiveShadow=true;G.add(W);cam.push(W);solids.push({x0:-31,x1:-2.4,y0:-2,y1:TY-.2,z0:10.8,z1:12});solids.push({x0:2.4,x1:31,y0:-2,y1:TY-.2,z0:10.8,z1:12});
  for(let k=0;k<10;k++){const s=new THREE.Mesh(new THREE.BoxGeometry(4.4,(k+1)*TY/10,.5),SM);s.position.set(0,(k+1)*TY/20,12.2+(9-k)*.5);G.add(s)}}
 const PLATS=[];const plat=(x,z,w,d,h,nx,nz)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),SM);b.position.set(x,TY+h/2-.05,z);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b);PLATS.push([x-w/2,x+w/2,z-d/2,z+d/2,TY+h-.05]);
  if(nx){const cs=new THREE.CylinderGeometry(.38,.46,.2,10);for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){const s=new THREE.Mesh(cs,SM);s.position.set(x-w/2+.9+(w-1.8)*i/nx,TY+h+.04,z-d/2+.9+(d-1.8)*j/nz);G.add(s)}}};
 plat(0,6,12,6,.35,3,1);/* 중문 터 */plat(0,-38,30,12,.45,7,2);/* 강당 터 */
 /* 금당 터: 기단 안에 장대석을 걸쳐 바닥 아래 빈 공간(용이 드나들던 자리)이 보이게 */{const x=0,z=-21,w=22,d=14,h=.8;for(const[ww,dd,xx,zz]of[[w,1,0,-d/2+.5],[w,1,0,d/2-.5],[1,d,-w/2+.5,0],[1,d,w/2-.5,0]]){const b=new THREE.Mesh(new THREE.BoxGeometry(ww,h,dd),SM);b.position.set(x+xx,TY+h/2,z+zz);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b)}
  const pit=new THREE.Mesh(new THREE.PlaneGeometry(w-2,d-2),M(0x5a5246,{roughness:1}));pit.rotation.x=-Math.PI/2;pit.position.set(x,TY+.02,z);G.add(pit);
  for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.7,.3,d-1.4),SM);b.position.set(x-w/2+2+i*(w-4)/8,TY+h-.15,z);b.castShadow=true;G.add(b)}
  for(let j=0;j<4;j++){const b=new THREE.Mesh(new THREE.BoxGeometry(w-1.4,.32,.6),SM);b.position.set(x,TY+h-.5,z-d/2+2+j*(d-4)/3);G.add(b)}
  solids.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:-2,y1:TY+h})}
 /* 쌍둥이 삼층석탑(13.4m, 위에 쇠 찰주) */
 const PG=[[-13,-5],[13,-5]];const PGM=SM.clone();PGM.color.set(0x8e8a82);for(const[x,z]of PG){const p=stonePagoda(10.6);p.position.set(x,TY,z);p.traverse(e=>{if(e.isMesh){e.castShadow=e.receiveShadow=true;cam.push(e);e.material=PGM/* 12/08: 갈색 → 실제 감은사 탑처럼 잿빛 화강암(얼룩진 회색) */}});G.add(p);const bb=new THREE.Box3().setFromObject(p);
  const ch=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,13.4+TY-bb.max.y,8),M(0x4a3a30,{metalness:.5,roughness:.6}));ch.position.set(x,(bb.max.y+13.4+TY)/2,z);G.add(ch);solids.push({cx:x,cz:z,r:4.4,y0:-2,y1:TY+14})}
 /* 뒤 솔숲 */const PN=[];for(let i=0;i<1600&&PN.length<120;i++){const x=-110+r()*220,z=-110+r()*210;if(Math.abs(x)<36&&z>-50&&z<16)continue;if(Math.abs(x)<5&&z<80)continue;if(z>-46&&Math.abs(x)<70)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 /* 12/08: 둘레 산이 바다를 가려 걷어 냄(양옆 산은 땅에 넣음) */
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-6,1,3,'감은사지 삼층석탑','682년에 세운 쌍둥이 탑, 높이 13.4m예요.');
 sp(6,-12.6,2.6,'금당 터','바닥 아래를 비워 바다의 용이 드나들게 했대요.');
 sp(5,22,2.6,'만파식적','불면 파도가 잔잔해진 피리 이야기예요. 가락을 따라 불어 봐요!');
 sp(-6,40,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 /* 만파식적 가락 따라 불기(12/08): 다섯 구멍 중 울린 순서를 기억해 똑같이 누르기. 네 판(3→6음) */
 window.__GEFLUTE=()=>{if(document.getElementById('geP'))return;const ctx=window.__H3.ctx();const F=[392,440,523,587,659];const NM=['솔','라','도','레','미'];
  let rd=0,seq=[],inp=[],wrong=0,busy=false,done=false;const d=document.createElement('div');d.id='geP';d.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:#1e2a30;border:3px solid #a8c8d0;border-radius:18px;padding:14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#eef4f4;width:min(92vw,380px);user-select:none";document.body.appendChild(d);
  const snd=(f,len=.45)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.0001,s);gg.gain.exponentialRampToValueAtTime(.09,s+.05);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const draw=(msg='')=>{let h=`<b style="font:17px 'Do Hyeon',sans-serif;color:#cfe8ee">🎋 만파식적 · ${rd+1}/4판</b><div style="font-size:12px;margin:4px 0 10px">${msg||'울린 순서대로 눌러요'}</div><div style="display:flex;justify-content:center;gap:8px;background:#6a8a4a;border-radius:30px;padding:14px 10px">`;for(let i=0;i<5;i++)h+=`<button data-h="${i}" style="width:48px;height:48px;border-radius:50%;border:4px solid #3a4a2a;background:#2a2a22;color:#cfe8ee;font:12px 'Do Hyeon',sans-serif;cursor:pointer">${NM[i]}</button>`;h+='</div>';d.innerHTML=h;d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>press(+b.dataset.h))};
  const lit=(i,on)=>{const b=d.querySelector(`[data-h="${i}"]`);if(b)b.style.background=on?'#f0e08a':'#2a2a22'};
  const play=()=>{busy=true;inp=[];draw('잘 들어요…');seq.forEach((n,k)=>setTimeout(()=>{lit(n,1);snd(F[n]);setTimeout(()=>lit(n,0),380)},600+k*620));setTimeout(()=>{busy=false;draw('이제 따라 불어요')},600+seq.length*620)};
  const next=()=>{seq=[];for(let i=0;i<3+rd;i++)seq.push(Math.floor(Math.random()*5));play()};
  const press=i=>{if(busy||done)return;lit(i,1);snd(F[i],.3);setTimeout(()=>lit(i,0),200);inp.push(i);const k=inp.length-1;if(seq[k]!==i){wrong++;busy=true;setTimeout(()=>{draw('틀렸어요, 다시 들어요');setTimeout(play,700)},400);return}if(inp.length===seq.length){busy=true;setTimeout(()=>{if(rd<3){rd++;next()}else fin()},600)}};
  const fin=()=>{done=true;const Q=Math.max(40,100-wrong*12);const st=Q>=85?3:Q>=60?2:1;try{ctx.done('gameun_flute',Q,'만파식적')}catch(e){}window.__GEQ=Q;d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#cfe8ee">파도가 잔잔해졌어요!</b><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870;margin:8px 0">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="geX" style="font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#a8c8d0;color:#1e2a30">닫기</button>`;d.querySelector('#geX').onclick=()=>d.remove()};
  next();window.__GEG={get seq(){return seq},get busy(){return busy},press,get wrong(){return wrong}};try{ctx.say('가락을 잘 들어요!',2)}catch(e){}};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'연꽃무늬 수막새',h:'신라 절 지붕 처마 끝을 꾸미던 기와예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.03,18),M(0x8a8478));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'금동 풍탁',h:'탑 지붕돌 끝에 매달려 바람에 울리던 작은 종이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.05,.1,8,1,true),M(0xb89040,{metalness:.8,roughness:.35,side:THREE.DoubleSide})))})},
  {n:'토기 조각',h:'신라 사람들이 쓰던 회색 토기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x6a6660,{side:THREE.DoubleSide})))})},
  {n:'대나무 마디',h:'만파식적 이야기 속 대나무를 닮은 마디예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.18,10),M(0x7a8a3a)))})}];
 window.__GEDIG=()=>{window.__DETECT&&window.__DETECT({key:'gameun_dig',title:'감은사지 발굴 탐지',emoji:'⛏️',bg:'#1e2a30',count:4,TL:150,cand:[[-6,40],[6,36],[-12,30],[12,46],[-4,54],[8,60]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'감은사는 바다의 용이 된 문무왕을 기린 절이에요.'})};
 const meta={quest:{t:'감은사지 둘러보기',d:'만파식적 자리에서 금당 터까지.',steps:[['만파식적','만파식적'],['감은사지 삼층석탑','감은사지 삼층석탑'],['금당 터','금당 터']]},
  title:'경주 감은사지',hint:'만파식적 자리에서 가락을 따라 불어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true/* 12/08 바다 위 먼 산 → 열린 동해 */,groundY:-3,sign:{x:4.6,z:66,lines:['경주 감은사지','쌍둥이 삼층석탑 · 국보']}},
  npc:[['science',[[-3,62],[-1,62],[-1,66],[-3,66]]]],bounds:[-90,90,-80,100],level:()=>'감은사지',camCap:()=>Infinity,
  baseAt:(x,z)=>{for(const[x0,x1,z0,z1,y]of PLATS)if(x>x0&&x<x1&&z>z0&&z<z1)return y;if(Math.abs(x)<2.2&&z>11.4&&z<17.4)return TY*Math.min(1,(17.4-z)/5);return H(x,z)},fillAvoid:(x,z)=>z>-48,
  mini:{S:1.3,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#86a04e';g.fillRect(X(-32),Z(-46),64*S,58*S);g.fillStyle='#bcab8a';g.fillRect(X(-1.6),Z(10),3.2*S,60*S);g.fillStyle='#a8a294';for(const[x,z,w,d]of[[0,6,12,6],[0,-21,22,14],[0,-38,30,12]])g.fillRect(X(x-w/2),Z(z-d/2),w*S,d*S);g.fillStyle='#6a6660';for(const[x,z]of PG){g.beginPath();g.arc(X(x),Z(z),3*S,0,7);g.fill()}}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:70,yaw:Math.PI},size:{}},meta)}

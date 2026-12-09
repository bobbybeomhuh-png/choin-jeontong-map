/* 진천 보탑사(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   보련산 자락 절 마당 한가운데 선 나무 3층탑. 황룡사 9층 목탑을 본떠 1996년에 지은, 우리나라에서 가장 큰 목탑이에요(상륜까지 약 42m).
   못을 쓰지 않고 짜 맞췄고, 안으로 들어가 3층까지 오를 수 있어요. 절 안에는 글자 없는 옛 비석 「진천 연곡리 석비」(보물)가 있어요.
   놀이(새 방식): 상륜 올리기 — 탑 꼭대기 쇠기둥에 금빛 바퀴 아홉 개를 차례로 끼워요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb,materials,hipRoof} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
export function buildBotapsa(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1996);const MT=materials();
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const H=(x,z)=>{const d=Math.hypot(x*.9,z+10);const e=Math.max(0,d-64);return e<=0?0:Math.min(70,e*e*.004+e*.22)*(1+.35*Math.sin(Math.atan2(z+10,x)*3+1))+Math.sin(x*.05)*Math.sin(z*.04)*5*Math.min(1,e/40)};
 {const g=new THREE.PlaneGeometry(420,420,140,140);g.rotateX(-Math.PI/2);g.translate(0,0,-20);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const y=p.getY(k),x=p.getX(k),z=p.getZ(k);if(y<.01){const d=Math.hypot(x,z+6);c.set(d<34?(r()<.5?'#c8bc9e':'#bcb092'):(r()<.5?'#7a8a4e':'#6e7e46'))}else{const f=Math.sin(x*.21)*Math.sin(z*.19)+.5*Math.sin(x*.07+z*.09)+.3*Math.sin(x*.5-z*.43);c.set(f>.9?'#6a5434':f>.2?'#34482a':f>-.5?'#40542e':'#4e5a34')}c.offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 3층 목탑: 1층 한 변 15m, 위로 줄어듦. 기단 1.5m. 층마다 기둥·벽·공포·지붕, 2·3층엔 난간 */const TZ=-12;const tower=new THREE.Group();tower.position.set(0,0,TZ);G.add(tower);let TOPY=0;
 {const red=M(0x9a3a26,{roughness:.7}),wall=M(0xe6dcc4),grn=M(0x2f6e5c,{roughness:.7}),wood=M(0x7a5232,{roughness:.8}),stone=M(0xb4ac9c,{roughness:.95});
  const base=new THREE.Mesh(new THREE.BoxGeometry(19,1.5,19),stone);base.position.y=.75;tower.add(base);for(const a of[0,1,2,3]){const st=new THREE.Mesh(new THREE.BoxGeometry(3.2,.75,1.6),stone);const an=a*Math.PI/2;st.position.set(Math.sin(an)*10.1,.37,Math.cos(an)*10.1);st.rotation.y=an;tower.add(st)}
  const PS=[15,12,9.4],PH=[6.2,4.6,4.2];let y=1.5;
  for(let k=0;k<3;k++){const s=PS[k],h=PH[k],n=k===0?5:k===1?4:3;
   if(k===0){for(const sd of[0,1,2,3]){const a=sd*Math.PI/2;for(const off of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(s/2-1.8,h,.3),wall);const lx=off*(s/4+.9),lz=s/2-.3;w.position.set(Math.cos(a)*lx+Math.sin(a)*lz,y+h/2,-Math.sin(a)*lx+Math.cos(a)*lz);w.rotation.y=a;tower.add(w);/* 창살 무늬(띠) */const lat=new THREE.Mesh(new THREE.BoxGeometry(s/2-2.2,h*.55,.06),wood);lat.position.copy(w.position).add(new THREE.Vector3(Math.sin(a)*.18,h*.05,Math.cos(a)*.18));lat.rotation.y=a;tower.add(lat)}const dr=new THREE.Mesh(new THREE.BoxGeometry(3.4,h*.8,.1),M(0x3a2618));dr.position.set(Math.sin(a)*(s/2-.45),y+h*.4,Math.cos(a)*(s/2-.45));dr.rotation.y=a;tower.add(dr)}}
   else{const b=new THREE.Mesh(new THREE.BoxGeometry(s-.6,h,s-.6),wall);b.position.y=y+h/2;tower.add(b);for(const sd of[0,1,2,3]){const a=sd*Math.PI/2;for(let i=0;i<n;i++){const lx=(i-(n-1)/2)*(s/n);const win=new THREE.Mesh(new THREE.BoxGeometry(s/n*.62,h*.6,.08),wood);win.position.set(Math.cos(a)*lx+Math.sin(a)*(s/2-.28),y+h*.5,-Math.sin(a)*lx+Math.cos(a)*(s/2-.28));win.rotation.y=a;tower.add(win)}}
    /* 난간 두른 툇마루 */const fl=new THREE.Mesh(new THREE.BoxGeometry(s+2.4,.3,s+2.4),wood);fl.position.y=y-.15;tower.add(fl);for(const sd of[0,1,2,3]){const a=sd*Math.PI/2;const rl=new THREE.Mesh(new THREE.BoxGeometry(s+2.4,.08,.08),red);rl.position.set(Math.sin(a)*(s/2+1.15),y+.95,Math.cos(a)*(s/2+1.15));rl.rotation.y=a;tower.add(rl);for(let i=0;i<=8;i++){const lx=(i/8-.5)*(s+2.3);const pp=new THREE.Mesh(new THREE.BoxGeometry(.08,.95,.08),red);pp.position.set(Math.cos(a)*lx+Math.sin(a)*(s/2+1.15),y+.47,-Math.sin(a)*lx+Math.cos(a)*(s/2+1.15));tower.add(pp)}}}
   for(let i=0;i<=n;i++)for(const sd of[0,1,2,3]){const a=sd*Math.PI/2;const lx=(i/n-.5)*s;const p=new THREE.Mesh(new THREE.CylinderGeometry(.26,.3,h,10),red);p.position.set(Math.cos(a)*lx+Math.sin(a)*s/2,y+h/2,-Math.sin(a)*lx+Math.cos(a)*s/2);tower.add(p)}
   const bk=new THREE.Mesh(new THREE.BoxGeometry(s+.8,.9,s+.8),grn);bk.position.y=y+h+.45;tower.add(bk);const bk2=new THREE.Mesh(new THREE.BoxGeometry(s+1.8,.35,s+1.8),M(0x8a3a2a,{roughness:.7}));bk2.position.y=y+h+1.05;tower.add(bk2);
   const roof=hipRoof(MT,s/2+2.4,s/2+2.4,.5,y+h+1.2,y+h+3.6,.7,.28,{plain:true,rs:.5});tower.add(roof);
   y+=h+3.3}
  /* 상륜: 노반·복발·쇠기둥 + 바퀴 아홉 + 보주 */const GOLD=M(0xc09a3a,{metalness:.75,roughness:.3});TOPY=y;const nb=new THREE.Mesh(new THREE.BoxGeometry(2.2,.9,2.2),M(0x4a4a46,{metalness:.4}));nb.position.y=y+.2;tower.add(nb);const bb=new THREE.Mesh(new THREE.SphereGeometry(1,16,10,0,6.28,0,Math.PI/2),GOLD);bb.position.y=y+.65;tower.add(bb);
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(.14,.22,11,10),GOLD);sp.position.y=y+6;tower.add(sp);
  tower.userData.rings=[];for(let i=0;i<9;i++){const rg=new THREE.Mesh(new THREE.TorusGeometry(.95-i*.05,.12,8,20),GOLD);rg.rotation.x=Math.PI/2;rg.userData.y=y+2.2+i*.78;rg.position.y=rg.userData.y;tower.add(rg);tower.userData.rings.push(rg)}
  const bj=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),M(0xe8c060,{metalness:.6,roughness:.25,emissive:0x5a3a00,emissiveIntensity:.2}));bj.position.y=y+11.2;tower.add(bj);tower.userData.bj=bj;
  tower.traverse(e=>{if(e.isMesh){e.castShadow=e.receiveShadow=true;cam.push(e)}});
  for(const sd of[0,1,2,3]){const a=sd*Math.PI/2;for(const off of[-1,1]){const lx=off*(15/4+.9),lz=7.2;const cx=Math.cos(a)*lx+Math.sin(a)*lz,cz=-Math.sin(a)*lx+Math.cos(a)*lz+TZ;const hw=(15/2-1.8)/2;const ax=Math.abs(Math.cos(a))>.5;solids.push(ax?{x0:cx-hw,x1:cx+hw,y0:0,y1:8,z0:cz-.25,z1:cz+.25}:{x0:cx-.25,x1:cx+.25,y0:0,y1:8,z0:cz-hw,z1:cz+hw})}}
  solids.push({cx:0,cz:TZ,r:1.2,y0:0,y1:8})}
 /* 탑 안 가운데 심주와 불상 자리 */{const sj=new THREE.Mesh(new THREE.CylinderGeometry(.6,.65,6.2,14),M(0x9a3a26,{roughness:.7}));sj.position.set(0,4.6,TZ);G.add(sj);const fl=new THREE.Mesh(new THREE.BoxGeometry(14,.06,14),M(0x9a7350));fl.position.set(0,1.53,TZ);G.add(fl)}
 /* 양옆 법당(간추림) + 뒤 돌담 */if(!mini){for(const[x,nm]of[[-30,'寂照殿'],[30,'地藏殿']]){const h=buildHall({x,z:-14,ry:x<0?Math.PI/2:-Math.PI/2,W:16,D:9,nx:5,nz:3,FY:.9,PH:4.2,roof:'hip',name:nm,pillar:0x9a3a26,bracket:'ik',front:'door',solids,light:false,roofScale:1});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)})}
  const WL=M(0x8a8274,{roughness:.95});for(let x=-40;x<=40;x+=2){const s=new THREE.Mesh(new THREE.BoxGeometry(2.05,1.6,1),WL);s.position.set(x,.8,-42+Math.sin(x*.4)*.05);G.add(s);const cap=new THREE.Mesh(new THREE.BoxGeometry(2.1,.25,1.3),M(0x3e3e3c));cap.position.set(x,1.72,-42);G.add(cap)}}
 /* 진천 연곡리 석비(보물): 거북 받침 + 글자 없는 비몸 + 용머리 지붕돌 */const BX=14,BZ=10;{const g=new THREE.Group();const S=M(0x6e6a62,{roughness:.95});const tb=new THREE.Mesh(new THREE.SphereGeometry(1,18,10,0,6.28,0,Math.PI/2),S);tb.scale.set(1,.85,1.5);g.add(tb);const hd=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),S);hd.scale.set(1,.8,1.3);hd.position.set(0,.35,1.75);g.add(hd);const bd=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.8,.56),M(0x7a766c,{roughness:.9}));bd.position.y=2.15;g.add(bd);const cp=new THREE.Mesh(new THREE.BoxGeometry(1.6,.7,.6),S);cp.position.y=3.85;g.add(cp);const cp2=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),S);cp2.scale.set(1.5,.6,.6);cp2.position.y=4.3;g.add(cp2);g.position.set(BX,0,BZ);g.rotation.y=.75;g.traverse(e=>{if(e.isMesh){e.castShadow=true;cam.push(e)}});G.add(g);solids.push({cx:BX,cz:BZ,r:1.4,y0:0,y1:4})}
 /* 마당 소나무 몇 그루(가까이만) */{const N=mini?0:14;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.3,1,7),M(0x5a4232),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0x2e4a26,{roughness:.95}),N);const o=new THREE.Object3D();let n=0;for(let i=0;i<400&&n<N;i++){const a=r()*6.28,d=40+r()*18;const x=Math.cos(a)*d,z=Math.sin(a)*d-6;if(z<-38||Math.abs(x)<8&&z>0)continue;const h=5+r()*3,s=2+r()*1;o.position.set(x,h/2,z);o.rotation.set((r()-.5)*.25,0,(r()-.5)*.25);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,h+s*.2,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.5,s*.55,s*1.4);o.updateMatrix();FO.setMatrixAt(n++,o.matrix)}TR.count=FO.count=n;G.add(TR,FO)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=13;const RINGS=tower.userData.rings,BJ=tower.userData.bj;
 window.__BTPRING=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;try{window.__H3.ctx().say('탑 꼭대기를 봐요! 금빛 바퀴를 하나씩 끼워요.',2.4)}catch(e){}};
 const tick=(P,dt)=>{if(!st){RINGS.forEach(g=>{g.position.y=g.userData.y;g.visible=true});BJ.material.emissiveIntensity=.2;return}st=HOLD||Math.max(.001,(performance.now()-T0)/1000);
  RINGS.forEach((g,i)=>{const t0=1+i*.9;const u=Math.min(1,Math.max(0,(st-t0)/.8));g.visible=st>t0-.6;g.position.y=g.userData.y+(1-u*u)*6});const lit=st>1+9*.9+.6;BJ.material.emissiveIntensity=lit?1.2+.4*Math.sin(st*5):.2;
  if(st>5&&said<1){said=1;try{window.__H3.ctx().say('바퀴 아홉 개는 하늘에 닿는 아홉 층을 뜻한대요.',2.6)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('상륜이 완성됐어요! 보탑사 목탑은 못 없이 짜 맞춘 나무탑이에요.',5);window.__H3.ctx().done('botapsa_ring',100,'상륜 올리기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-5,8,2.6,'보탑사 목탑','우리나라에서 가장 큰 나무 3층탑이에요.');
 sp(-14,4,2.4,'상륜 올리기','탑 꼭대기에 금빛 바퀴를 끼워요.');
 sp(BX-2.6,BZ+2.4,2.4,'연곡리 석비','글자가 없는 옛 비석이에요.');
 sp(16,22,2.2,'발굴 탐지 자리','절 마당 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'옛 절 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.1,10,1,true,0,3.1),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'풍경 물고기',h:'처마 끝 풍경에 달던 쇠 물고기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.09,.04,.005),M(0x4a6a5a,{metalness:.6})))})},
  {n:'나무못',h:'못 대신 나무를 끼워 맞추던 쐐기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.02,.02,.09),M(0x8a6a4a)))})},
  {n:'엽전',h:'절에 시주하던 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})}];
 window.__BTPDIG=()=>{const X=16,Z=22;window.__DETECT&&window.__DETECT({key:'botapsa_dig',title:'절 마당 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+.5],[X-1,Z+1],[X+1,Z-.5],[X+3,Z+1],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'보탑사 목탑은 1996년 황룡사 9층 목탑을 본떠 지었어요.'})};
 const meta={quest:{t:'나무 3층탑',d:'목탑, 상륜, 석비.',steps:[['보탑사 목탑','보탑사 목탑'],['상륜 올리기','상륜 올리기'],['연곡리 석비','연곡리 석비']]},
  title:'진천 보탑사',hint:'마당을 돌며 목탑을 올려다보고 안으로도 들어가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:6,z:30,lines:['보탑사','진천']}},
  npc:[['science',[[3,26],[4,26],[4,27],[3,27]]]],bounds:[-38,38,-40,40],level:()=>'보탑사',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.abs(x)<9.5&&Math.abs(z-TZ)<9.5?1.5:H(x,z),
  mini:{S:2.4,ox:0,oz:-4,draw(g,X,Z,S){g.fillStyle='#6e7e46';g.fillRect(0,0,300,300);g.fillStyle='#c8bc9e';g.beginPath();g.arc(X(0),Z(-6),34*S,0,6.3);g.fill();g.fillStyle='#9a3a26';g.fillRect(X(-7.5),Z(TZ-7.5),15*S,15*S);g.fillStyle='#6e6a62';g.fillRect(X(BX-1),Z(BZ-1),2*S,2*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:4,z:34,yaw:Math.PI},size:{}},meta)}

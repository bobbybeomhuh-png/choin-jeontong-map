/* 청양 칠갑산 천장호 출렁다리(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   칠갑산 자락 천장호 위를 가로지르는 길이 207m·폭 1.5m 출렁다리(2009년). 양 끝 주탑 위에 청양 고추와 구기자 조형,
   가운데가 처진 주케이블과 촘촘한 줄, 산으로 둘러싸인 호수.
   놀이(새 방식): 출렁출렁 — 다리를 굴러 출렁이게 함. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildCheonjang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(2009);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 호수 골짜기: 타원 안은 물 아래, 밖은 둑과 산비탈 */const L=103.5;const E=(x,z)=>(x/62)**2+(z/(L-2))**2;const H0=(x,z)=>{const e=E(x,z);return e<1?-5+9.6*e:Math.min(4.6+(e-1)*26,40)};const H=(x,z)=>{let y=H0(x,z);if(Math.abs(z)>L-3){const k=Math.max(0,Math.abs(x)-14)/10;const f=Math.max(9.9,10+(Math.abs(z)-L-9)*.25);y=k>=1?y:f*(1-k)+y*k}return y};
 {const g=new THREE.PlaneGeometry(240,320,160,200);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);c.set(y<4.3?'#5a5a40':y<5.2?'#6a6a3e':(r()<.5?'#4e6a2e':'#58742f')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({color:0x2e564a,roughness:.06,metalness:.3,transparent:true,opacity:.92}));w.rotation.x=-Math.PI/2;w.position.y=4;G.add(w)}
 /* 다리 */const D0=10.2,SAG=3.2;const deckY=z=>D0-SAG*(1-(z/L)**2);const BR=new THREE.Group();G.add(BR);
 {const PM=M(0x8a6a4a,{roughness:.85}),SM=M(0x7a2a24,{roughness:.6,metalness:.3}),CM=M(0x3a3a3a,{metalness:.6,roughness:.4});
  const n=Math.ceil(2*L/.5);for(let i=0;i<n;i++){const z=-L+(i+.5)*(2*L/n);const pl=new THREE.Mesh(new THREE.BoxGeometry(1.5,.08,.42),PM);pl.position.set(0,deckY(z),z);pl.rotation.x=Math.atan(2*SAG*z/(L*L));pl.receiveShadow=true;BR.add(pl)}
  for(const sx of[-1,1]){/* 난간 줄(위·가운데) */for(const hy of[1.15,.6]){const pts=[];for(let i=0;i<=80;i++){const z=-L+i*(2*L/80);pts.push(new THREE.Vector3(sx*.8,deckY(z)+hy,z))}const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,.035,5,false),CM);BR.add(t)}
   /* 주케이블: 주탑 꼭대기에서 늘어짐 */const TOP=D0+7;const cab=z=>TOP-(TOP-deckY(0)-1.3)*(1-(z/L)**2);const pts=[];for(let i=0;i<=100;i++){const z=-L+i*(2*L/100);pts.push(new THREE.Vector3(sx*.95,cab(z),z))}BR.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),200,.07,6,false),CM));
   for(let z=-L+3;z<L-2;z+=2.5){const y0=deckY(z)+1.15,y1=cab(z);if(y1-y0<.05)continue;const h=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,y1-y0,4),CM);h.position.set(sx*.88,(y0+y1)/2,z);BR.add(h)}
   /* 난간 기둥 */for(let z=-L+1;z<L;z+=2.5){const p=new THREE.Mesh(new THREE.BoxGeometry(.06,1.2,.06),SM);p.position.set(sx*.8,deckY(z)+.6,z);BR.add(p)}
   solids.push({x0:sx*.85-.1,x1:sx*.85+.1,z0:-L,z1:L,y0:-50,y1:40})}}
 /* 주탑 + 청양 고추·구기자 조형 */const pepper=(len,rad,col)=>{const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push(new THREE.Vector2(rad*Math.sin(Math.PI*Math.min(1,t*1.15))**.7*(1-t*.55)+.001,-t*len))}const g=new THREE.LatheGeometry(pts,14);return new THREE.Mesh(g,M(col,{roughness:.35}))};
 for(const sz of[-1,1]){const z=sz*(L+1.2),y=H(0,z);const TM=M(0x9a3028,{roughness:.6});for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.7,D0+7.4-y,.7),TM);p.position.set(sx*1.6,(y+D0+7.4)/2,z);p.castShadow=true;G.add(p);solids.push({cx:sx*1.6,cz:z,r:.5,y0:-50,y1:40})}
  const beam=new THREE.Mesh(new THREE.BoxGeometry(4,.6,.7),TM);beam.position.set(0,D0+7.4,z);G.add(beam);
  const pp=pepper(3.2,.55,sz>0?0xd0201a:0xc0281e);pp.position.set(-1.6,D0+11.4,z);pp.rotation.z=.25;G.add(pp);const st=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,.6,8),M(0x3a7a2a));st.position.set(-1.7,D0+11.6,z);G.add(st);
  const gj=new THREE.Mesh(new THREE.SphereGeometry(.7,16,12),M(0xe0402a,{roughness:.3}));gj.scale.set(.8,1.2,.8);gj.position.set(1.6,D0+8.5,z);G.add(gj);
  /* 다리 들머리 데크 */const dk=new THREE.Mesh(new THREE.BoxGeometry(4,.3,8),M(0x8a6a4a));dk.position.set(0,D0-.15,z+sz*4.5);G.add(dk)}
 /* 둑 길 */if(!mini){try{const T=[];for(let i=0;i<70;i++){const a=r()*Math.PI*2,e=1.15+r()*.6;const x=Math.cos(a)*62*Math.sqrt(e),z=Math.sin(a)*(L-2)*Math.sqrt(e);if(Math.abs(x)<8)continue;T.push([x,H(x,z),z,.8+r()*.4,3.6+r()*1.4,r()<.5?0x4e6e30:0x5a7a34])}plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:0,ax:115,az:150,rise:.45,hmax:80,dir:{x:0,z:-1},dirAmp:1.3,seed:2009,trees:4200,treeCols:[0x2e4a28,0x34502a,0x3c5a2e],lo:0x4a6a34,block:false,solids});
 /* 출렁출렁 */let bob=0;window.__CJHBOUNCE=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;if(Math.abs(P.z)>L-4||Math.abs(P.x)>1.2){try{window.__H3.tp(0,-40,0);window.__H3.ctx().say('다리 위로 데려왔어요. 쿵쿵 굴러 봐요!',3)}catch(e){}}else{try{window.__H3.ctx().say('쿵쿵! 다리가 출렁출렁해요!',3)}catch(e){}}bob=.001};
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!bob)return;bob+=dt;const A=.45*Math.exp(-bob*.35);BR.position.y=A*Math.sin(bob*5.5);if(bob>7){bob=0;BR.position.y=0;try{window.__H3.ctx().say('다리가 207m나 돼서 크게 출렁였어요.',4);window.__H3.ctx().done('cheonjang_bounce',100,'출렁출렁')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:x===0?deckY(z):H(x,z),z,r:rr,t,h});
 sp(0,L+6,2.4,'출렁다리','호수 위를 건너는 길이 207m 다리예요.');
 sp(0,0,2.2,'출렁출렁','다리 가운데서 쿵쿵 굴러 봐요.');
 sp(-3.4,-L-7,2.4,'청양 고추','주탑 위 빨간 고추는 청양의 자랑이에요.');
 sp(20,-L-14,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'백제 토기 조각',h:'칠갑산 자락 백제 마을의 토기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.06,12,1,true,0,2),M(0x6a6a6a,{side:THREE.DoubleSide})))})},
  {n:'숯 조각',h:'칠갑산에서 굽던 숯이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.04,.04),M(0x1a1a1a)))})},
  {n:'기와 조각',h:'장곡사 옛 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.12,10,1,true,0,2.4),M(0x4a4a4e,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__CJHDIG=()=>{window.__DETECT&&window.__DETECT({key:'cheonjang_dig',title:'천장호 발굴 탐지',emoji:'⛏️',bg:'#1e2a1e',count:4,TL:150,cand:[[20,-L-14],[24,-L-12],[16,-L-16],[22,-L-18],[18,-L-10],[26,-L-16]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'칠갑산은 충남의 알프스라고 불려요.'})};
 const meta={quest:{t:'호수 건너기',d:'출렁다리를 건너 고추 탑까지.',steps:[['출렁다리','출렁다리'],['출렁출렁','출렁출렁'],['청양 고추','청양 고추']]},
  title:'청양 천장호 출렁다리',hint:'출렁다리를 건너며 가운데서 굴러 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:4,z:L+10,lines:['청양 천장호 출렁다리','길이 207m']}},
  npc:[['science',[[3,L+12],[5,L+12],[5,L+15],[3,L+15]]]],bounds:[-40,40,-L-30,L+30],level:()=>'천장호',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(Math.abs(x)<.95&&Math.abs(z)<L)return deckY(z)+.04+BR.position.y;if(Math.abs(x)<2&&Math.abs(z)<L+9)return D0;return Math.max(H(x,z),4)},
  mini:{S:1,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#4e6a2e';g.fillRect(0,0,300,300);g.fillStyle='#3e6a5e';g.beginPath();g.ellipse(X(0),Z(0),62*S,101*S,0,0,7);g.fill();g.fillStyle='#9a3028';g.fillRect(X(-1),Z(-L),2*S,2*L*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:L+12,yaw:Math.PI},size:{}},meta)}

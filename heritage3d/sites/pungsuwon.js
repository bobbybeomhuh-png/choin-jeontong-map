/* 횡성 풍수원성당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1907년 한국인 신자들이 손수 구운 벽돌로 지은, 한국인이 세운 첫 성당(강원 유형문화재). 붉은 벽돌 고딕풍,
   앞 가운데 종탑과 뾰족 지붕, 뾰족 아치 창, 돌계단, 둘레의 커다란 느티나무, 옛 사제관.
   놀이(새 방식): 색유리 창 밝히기 — 아치 창에 차례로 빛이 듦. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildPungsuwon(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1907);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9},o));
 const brick=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#8a8070';q.fillRect(0,0,256,256);for(let y=0;y<32;y++)for(let x=0;x<9;x++){const v=r();q.fillStyle=v<.5?'#8a3a2c':v<.8?'#7a3428':'#6a5048';q.fillRect(x*30+(y%2)*15-15+1,y*8+1,28,6)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 const BR=(rx,ry)=>{const t=brick.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return new THREE.MeshStandardMaterial({map:t,roughness:.9})};
 /* 땅: 성당은 언덕 위 평지(높이 2.4), 앞은 비탈+돌계단 */const TOPZ=4,TY=2.4;const H=(x,z)=>{let y=z<TOPZ?TY:Math.max(0,TY-(z-TOPZ)*.3);const d=Math.hypot(x,z+8);if(d>34)y+=(d-34)*.25;return y};
 {const g=new THREE.PlaneGeometry(220,220,140,140);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));c.set(r()<.5?'#6a8a3a':'#5e7e34').offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 마당·계단 */{const yd=new THREE.Mesh(new THREE.BoxGeometry(26,.1,14),M(0xc8b896));yd.position.set(0,TY+.02,-2);yd.receiveShadow=true;G.add(yd);const SM=M(0x9a958a);for(let i=0;i<8;i++){const st=new THREE.Mesh(new THREE.BoxGeometry(5,.3,1),SM);const z=TOPZ+.5+i;st.position.set(0,TY-.15-i*.3,z);G.add(st)}const pa=new THREE.Mesh(new THREE.PlaneGeometry(4,16),M(0xc8b896));pa.rotation.x=-Math.PI/2;pa.position.set(0,.03,20);G.add(pa)}
 /* 성당 몸채: 폭 12, 길이 30, 벽 높이 8 */const CZ=-22,W=12,L=30,WH=8;const WIN=[];{const g=new THREE.Group();g.position.set(0,TY,CZ);G.add(g);const body=new THREE.Mesh(new THREE.BoxGeometry(W,WH,L),[BR(4,3),BR(4,3),BR(4,3),BR(4,3),BR(10,3),BR(10,3)]);body.position.y=WH/2;body.castShadow=true;body.userData.facaded=1;g.add(body);
  const RM=M(0x3a3e44,{roughness:.7});for(const sx of[-1,1]){const rf=new THREE.Mesh(new THREE.BoxGeometry(W*.62,.3,L+.6),RM);rf.position.set(sx*W*.27,WH+2.1,0);rf.rotation.z=-sx*.62;rf.castShadow=true;rf.userData.facaded=1;g.add(rf)}
  const gab=new THREE.Shape();gab.moveTo(-W/2,0);gab.lineTo(W/2,0);gab.lineTo(0,4.3);gab.closePath();const gm=new THREE.Mesh(new THREE.ShapeGeometry(gab),BR(4,1.5));gm.position.set(0,WH,-L/2-.01);gm.rotation.y=Math.PI;g.add(gm);
  /* 옆 뾰족 아치 창 + 버팀벽 */const arch=(w,h)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h*.65);s.quadraticCurveTo(w/2,h*.92,0,h);s.quadraticCurveTo(-w/2,h*.92,-w/2,h*.65);s.closePath();return new THREE.ShapeGeometry(s)};
  for(const sx of[-1,1])for(let i=0;i<6;i++){const z=-L/2+3+i*4.8;const wm=new THREE.MeshStandardMaterial({color:0x2a3040,emissive:0x000000,roughness:.3});const w=new THREE.Mesh(arch(1.3,3.2),wm);w.position.set(sx*(W/2+.02),2.4,z);w.rotation.y=sx*Math.PI/2;g.add(w);WIN.push(wm);const fr=new THREE.Mesh(new THREE.BoxGeometry(.05,3.2,.08),M(0xd8d0c0));fr.position.set(sx*(W/2+.05),4,z);g.add(fr);if(i<5){const bt=new THREE.Mesh(new THREE.BoxGeometry(.8,5.5,.7),BR(1,2));bt.position.set(sx*(W/2+.4),2.75,z+2.4);g.add(bt)}}
  /* 앞 종탑 */const TW=4.2;const tw=new THREE.Mesh(new THREE.BoxGeometry(TW,14,TW),BR(2,6));tw.position.set(0,7,L/2+TW/2-.8);tw.castShadow=true;tw.userData.facaded=1;g.add(tw);const sp=new THREE.Mesh(new THREE.ConeGeometry(TW*.78,7,4),RM);sp.rotation.y=Math.PI/4;sp.position.set(0,17.5,L/2+TW/2-.8);sp.castShadow=true;g.add(sp);const cr=new THREE.Group();cr.position.set(0,21.6,L/2+TW/2-.8);g.add(cr);const CRM=M(0x2a2a2a,{metalness:.5});const c1=new THREE.Mesh(new THREE.BoxGeometry(.14,1.6,.14),CRM);cr.add(c1);const c2=new THREE.Mesh(new THREE.BoxGeometry(.9,.14,.14),CRM);c2.position.y=.3;cr.add(c2);
  for(const y of[9.5,11.8]){const bw=new THREE.Mesh(arch(1.1,1.8),M(0x1a1a1a));bw.position.set(0,y,L/2+TW-.78);g.add(bw)}const rose=new THREE.MeshStandardMaterial({color:0x2a3040,roughness:.3});const rw=new THREE.Mesh(new THREE.CircleGeometry(.8,20),rose);rw.position.set(0,6.6,L/2+TW-.78);g.add(rw);WIN.push(rose);
  const dr=new THREE.Mesh(arch(2,3.4),M(0x5a3a26));dr.position.set(0,0,L/2+TW-.77);g.add(dr);
  solids.push({x0:-W/2-.9,x1:W/2+.9,z0:CZ-L/2,z1:CZ+L/2+TW,y0:-1,y1:22})}
 /* 옛 사제관(작은 기와지붕 집) */{const b=new THREE.Mesh(new THREE.BoxGeometry(8,3.4,5),M(0xe8e0d0));b.position.set(15,TY+1.7,-4);b.userData.facaded=1;G.add(b);for(const sz of[-1,1]){const rf=new THREE.Mesh(new THREE.BoxGeometry(9,.25,3.4),M(0x4a4e54));rf.position.set(15,TY+4.1,-4+sz*1.25);rf.rotation.x=sz*.5;rf.userData.facaded=1;G.add(rf)}for(let i=0;i<3;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(1,1.1,.06),M(0x3a4a5a,{roughness:.3}));w.position.set(12.4+i*2.6,TY+1.9,-1.47);G.add(w)}const d2=new THREE.Mesh(new THREE.BoxGeometry(1,2.1,.06),M(0x6a4a2e));d2.position.set(17.8,TY+1.05,-1.47);G.add(d2);solids.push({x0:11,x1:19,z0:-6.5,z1:-1.5,y0:-1,y1:5})}
 /* 느티나무 */if(!mini){try{const T=[[-15,H(-15,1),1,.7,7,0x4e6e30],[-14,H(-14,14),14,.6,6,0x5a7a34],[13,H(13,16),16,.6,6.4,0x4e6e30]];for(let i=0;i<30;i++){const a=r()*Math.PI*2,d=40+r()*22;const x=Math.cos(a)*d,z=-8+Math.sin(a)*d;T.push([x,H(x,z),z,.45+r()*.2,3.6+r()*1.4,[0x4e6e30,0x5a7a34,0x6a7a2a][i%3]])}plantBroad(G,T,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-8,ax:100,az:100,rise:.4,hmax:45,dir:{x:0,z:-1},dirAmp:1.3,seed:1907,trees:2800,treeCols:[0x2e4a28,0x34502a,0x3c5a2e],lo:0x5e7e34,block:false,solids});
 let lit=0;window.__PSWGLASS=()=>{try{window.__H3.ctx().say('아치 창에 하나씩 빛이 들어요…',3)}catch(e){}lit=.001;WIN.forEach(w=>{w.emissive.set(0);w.color.set(0x2a3040)})};
 const COLS=[0xe04a3a,0x3a7ae0,0xf0c040,0x4ab060,0x9a5ad0,0xf08a30];
 const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!lit)return;lit+=dt;const n=Math.min(WIN.length,Math.floor(lit/.35));for(let i=0;i<n;i++){const c=COLS[i%6];WIN[i].color.set(c);WIN[i].emissive.set(c);WIN[i].emissiveIntensity=.9}if(lit>6){lit=0;try{window.__H3.ctx().say('창마다 고운 빛이 들었어요! 1907년 신자들이 손수 구운 벽돌로 지은 성당이에요.',4);window.__H3.ctx().done('pungsuwon_glass',100,'색유리 창 밝히기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-3,-1,2.4,'풍수원성당','한국인이 처음 손수 지은 붉은 벽돌 성당이에요.');
 sp(5,-1,2,'색유리 창 밝히기','성당 창에 고운 빛을 밝혀 봐요.');
 sp(11,0,2.2,'옛 사제관','신부님이 머물던 옛 집이에요.');
 sp(-10,20,2.2,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'벽돌 조각',h:'신자들이 손수 구운 옛 벽돌 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.12,.04,.06),M(0x8a3a2c)))})},
  {n:'묵주 알',h:'기도할 때 돌리던 묵주 알이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.02,10,8),M(0x5a3a26,{roughness:.4})))})},
  {n:'옹기 조각',h:'옛 교우촌에서 구운 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a4a30,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__PSWDIG=()=>{window.__DETECT&&window.__DETECT({key:'pungsuwon_dig',title:'풍수원 발굴 탐지',emoji:'⛏️',bg:'#221e1c',count:4,TL:150,cand:[[-10,20],[-12,18],[-8,22],[-12,22],[-9,17],[-13,20]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'풍수원은 박해를 피한 신자들이 숨어 살던 교우촌이었어요.'})};
 const meta={quest:{t:'벽돌 성당 나들이',d:'성당, 색유리 창, 사제관.',steps:[['풍수원성당','풍수원성당'],['색유리 창 밝히기','색유리 창 밝히기'],['옛 사제관','옛 사제관']]},
  title:'횡성 풍수원성당',hint:'돌계단을 올라 붉은 벽돌 성당 창을 밝혀 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:-4,z:24,lines:['횡성 풍수원성당','1907년 한국인이 지은 첫 성당']}},
  npc:[['science',[[3,22],[5,22],[5,24],[3,24]]]],bounds:[-20,22,-14,30],level:()=>'풍수원',camCap:()=>Infinity,fillAvoid:()=>true,tick,baseAt:(x,z)=>H(x,z),
  mini:{S:4,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#6a8a3a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(-13),Z(-9),26*S,14*S);g.fillStyle='#8a3a2c';g.fillRect(X(-6),Z(CZ-15),12*S,34*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:28,yaw:Math.PI},size:{}},meta)}

/* 경산 팔공산 갓바위(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   관봉 석조여래좌상(보물): 팔공산 관봉(해발 850m) 꼭대기 바위를 깎아 만든 높이 약 4m 돌부처. 머리 위에 넓적한 돌(갓)을 얹고 있어 '갓바위'라 부름.
   부처 앞 돌마당, 돌난간, 촛불대, 아래로 내려다보이는 첩첩 산줄기. 놀이(새 방식): 촛불 켜기. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {ringHills} from './ridgekit.js';
export function buildGatbawi(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(850);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const gran=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#9a958c';q.fillRect(0,0,256,256);for(let i=0;i<6000;i++){const v=110+r()*90|0;q.fillStyle=`rgba(${v},${v-4},${v-10},.55)`;q.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}for(let i=0;i<300;i++){q.fillStyle=`rgba(40,36,30,${.2+r()*.3})`;q.fillRect(r()*256,r()*256,1,1)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 const GR=M(0xb8b2a6,{map:gran,roughness:.95}),GRD=M(0x8a857a,{map:gran,roughness:.95});
 /* 산꼭대기: 마당 둘레는 평평, 밖은 가파르게 떨어짐 */const BX=0,BZ=-10;const H=(x,z)=>{const d=Math.hypot(x,(z+2)*.9);if(z<BZ-3){const k=Math.max(0,(BZ-3-z));return Math.min(9,k*1.6)+.6*Math.sin(x*.8+z*.5)-(Math.abs(x)>14?(Math.abs(x)-14)*1.2:0)}if(d<20)return 0;return -Math.min(90,(d-20)*1.1+(d-20)**2*.012)+.8*Math.sin(x*.3+z*.4)};
 {const g=new THREE.PlaneGeometry(420,420,210,210);g.rotateX(-Math.PI/2);const p=g.attributes.position,uv=g.attributes.uv,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);uv.setXY(k,x/5,y/5+z/10);c.set(y<-3?(r()<.5?'#4a6630':'#3e5a2a'):'#9a958c').offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:gran,roughness:.95}));m.receiveShadow=true;m.castShadow=true;G.add(m)}
 /* 돌마당(판석) */{const fl=new THREE.Mesh(new THREE.CylinderGeometry(15,15,.2,48),M(0xa8a298,{map:gran}));fl.position.set(0,.06,1);fl.receiveShadow=true;G.add(fl);const RM=GRD;for(let i=0;i<40;i++){const a=-.15*Math.PI+i/39*1.3*Math.PI;const x=Math.cos(a)*15,z=1+Math.sin(a)*15;const p=new THREE.Mesh(new THREE.BoxGeometry(.28,.9,.28),RM);p.position.set(x,.5,z);G.add(p)}const rl=new THREE.Mesh(new THREE.TorusGeometry(15,.1,6,80,1.3*Math.PI),RM);rl.rotation.x=Math.PI/2;rl.rotation.z=.15*Math.PI;rl.position.set(0,.9,1);G.add(rl)}
 /* 뒤 바위 */for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.DodecahedronGeometry(1.5+r()*1.1,1),GRD);b.scale.set(1.3,.9+r()*.5,1);b.position.set(-10+i*2.5+(Math.abs(i-4)<1?0:0),.6+r()*1.2,BZ-3.4-r()*1.5);b.rotation.set(r(),r(),r());b.castShadow=true;G.add(b)}
 /* 돌부처(높이 약 4m) */const B=new THREE.Group();B.position.set(BX,0,BZ);G.add(B);{const S=(geo,x,y,z,sx,sy,sz,m=GR)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;B.add(o);return o};const sph=new THREE.SphereGeometry(1,28,20);
  S(new THREE.BoxGeometry(1,1,1),0,.55,0,4.2,1.1,2.8,GRD);/* 대좌 */
  S(sph,0,1.55,.25,2.3,.66,1.35);/* 결가부좌 다리 */
  S(sph,0,2.75,-.1,1.45,1.45,.95);/* 몸 */
  S(sph,0,3.45,-.1,1.65,.55,.95);/* 어깨 */
  for(const sx of[-1,1]){const a=S(new THREE.CylinderGeometry(.36,.3,1.6,12),sx*1.45,2.7,.1,1,1,1);a.rotation.z=sx*.12;}
  S(sph,.35,1.95,.75,.42,.18,.3);S(sph,-.35,1.95,.75,.42,.18,.3);/* 두 손 */
  S(new THREE.CylinderGeometry(.42,.5,.5,16),0,3.85,-.1,1,1,1);/* 목 */
  S(sph,0,4.5,-.05,.7,.8,.72);/* 머리 */
  S(sph,0,5.2,-.05,.38,.3,.38);/* 육계 */
  for(const sx of[-1,1])S(new THREE.BoxGeometry(.16,.7,.22),sx*.78,4.4,-.05,1,1,1);/* 귀 */
  const hat=S(new THREE.CylinderGeometry(1.4,1.45,.26,10),0,5.6,-.05,1,1,1,GRD);hat.rotation.y=.3;/* 갓 */
  for(const sx of[-1,1])S(sph,sx*.26,4.6,.66,.12,.04,.04,M(0x5a554c));S(sph,0,4.35,.72,.08,.14,.08);
  }
 solids.push({x0:BX-2.2,x1:BX+2.2,z0:BZ-1.5,z1:BZ+1.5,y0:-1,y1:6});
 /* 촛불대: 두 줄 */const CAND=[];{const TM=M(0x6a655a,{map:gran});for(const sx of[-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(2.6,.9,.8),TM);t.position.set(sx*4.6,.45,-4);G.add(t);solids.push({x0:sx*4.6-1.3,x1:sx*4.6+1.3,z0:-4.4,z1:-3.6,y0:-1,y1:1});for(let i=0;i<6;i++){const x=sx*4.6-1.05+i*.42;const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.3,8),M(0xf4efe0));c.position.set(x,1.05,-4);G.add(c);const f=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:0}));f.scale.set(1,1.8,1);f.position.set(x,1.3,-4);G.add(f);CAND.push(f)}}}
 const PL=new THREE.PointLight(0xffa040,0,8,2);PL.position.set(0,2,-3.5);G.add(PL);
 const RG=new THREE.Group();RG.position.y=-80;G.add(RG);ringHills(RG,{cx:0,cz:0,ax:150,az:150,rise:.45,hmax:78,dir:{x:0,z:-1},dirAmp:1.2,seed:850,trees:2500,treeCols:[0x2e4a28,0x34502a,0x8a6a2a],lo:0x4a6630,block:false,solids});
 
 let lit=0;window.__GTBCAND=()=>{try{window.__H3.ctx().say('촛불을 하나씩 켜요…',3)}catch(e){}lit=.001;CAND.forEach(f=>f.material.opacity=0)};
 let tt=0;const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);tt+=dt;let on=0;CAND.forEach((f,i)=>{if(f.material.opacity>0){f.scale.y=1.8+.3*Math.sin(tt*9+i);on++}});PL.intensity=on/12*3;
  if(!lit)return;lit+=dt;const n=Math.min(12,Math.floor(lit/.4));for(let i=0;i<n;i++)CAND[i].material.opacity=.95;if(lit>6.5){lit=0;try{window.__H3.ctx().say('열두 촛불이 갓바위 부처님 앞을 밝혀요. 소원 하나는 꼭 들어준대요.',4);window.__H3.ctx().done('gatbawi_candle',100,'촛불 켜기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-2,-5.5,2.2,'갓바위','머리에 넓적한 돌 갓을 쓴 4m 돌부처예요.');
 sp(3,-2,2.2,'촛불 켜기','부처님 앞 촛불을 켜 봐요.');
 sp(10,6,2.4,'산 아래 경치','해발 850m 꼭대기라 산줄기가 발아래 펼쳐져요.');
 sp(-9,8,2.2,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'기와 조각',h:'옛 절집 지붕의 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.1,10,1,true,0,Math.PI),M(0x5a5a5e,{side:THREE.DoubleSide})))})},
  {n:'작은 불상',h:'손바닥만 한 옛 금동 불상이에요.',mk:mk(g=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.03,10,8),M(0xb08a3a,{metalness:.7,roughness:.4}));b.scale.set(1,1.6,1);g.add(b)})},
  {n:'촛대 조각',h:'옛 놋쇠 촛대 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.012,.03,.1,10),M(0x9a7a3a,{metalness:.7})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__GTBDIG=()=>{window.__DETECT&&window.__DETECT({key:'gatbawi_dig',title:'갓바위 발굴 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[-9,8],[-11,6],[-7,10],[-10,10],[-8,5],[-12,8]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'갓바위 부처님은 9세기 신라 때 만들었대요.'})};
 const meta={quest:{t:'산꼭대기 돌부처',d:'갓바위, 촛불, 경치.',steps:[['갓바위','갓바위'],['촛불 켜기','촛불 켜기'],['산 아래 경치','산 아래 경치']]},
  title:'경산 팔공산 갓바위',hint:'산꼭대기 갓바위 부처님 앞에서 촛불을 켜 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,noRidge:true,groundY:-120,sign:{x:-4,z:13,lines:['경산 팔공산','갓바위']}},
  npc:[['science',[[3,9],[5,9],[5,11],[3,11]]]],bounds:[-14,14,-6,15],level:()=>'갓바위',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.hypot(x,z-1)<15?.16:H(x,z),
  mini:{S:6,ox:0,oz:1,draw(g,X,Z,S){g.fillStyle='#4a6630';g.fillRect(0,0,300,300);g.fillStyle='#a8a298';g.beginPath();g.arc(X(0),Z(1),15*S,0,7);g.fill();g.fillStyle='#6a655a';g.fillRect(X(-2),Z(BZ-1.4),4*S,2.8*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:12,yaw:Math.PI},size:{}},meta)}

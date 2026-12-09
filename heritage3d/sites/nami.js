/* 가평 남이섬(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   북한강 가운데 떠 있는 둘레 약 6km 섬. 곧게 30m 넘게 솟은 메타세쿼이아가 두 줄로 늘어선 길,
   잣나무 길, 강가 선착장과 배, 둘레를 감싼 가평 산자락.
   놀이(새 방식): 자전거 타기 — 메타세쿼이아길을 자전거로 한 바퀴. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {leafCloudGeo,leafMat} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildNami(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1965);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 섬: 긴 타원(가로 80, 세로 240), 바깥은 강바닥 */const ISL=(x,z)=>(x/40)**2+(z/120)**2;const H=(x,z)=>{const e=ISL(x,z);return e<1?.6+.3*Math.sin(x*.1)*Math.cos(z*.07):.6-(e-1)*8};
 const LAND=(x,z)=>ISL(x,z)<.97;
 {const g=new THREE.PlaneGeometry(200,340,140,220);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=Math.max(-3,H(x,z));p.setY(k,y);const path=Math.abs(x)<2.6&&Math.abs(z)<95;c.set(path?'#b8a07c':y<.3?'#a89870':(r()<.5?'#6a8a3a':'#5e7e34')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 북한강 물 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshStandardMaterial({color:0x4a6e6a,roughness:.08,metalness:.35,transparent:true,opacity:.92}));w.rotation.x=-Math.PI/2;w.position.y=0;G.add(w)}
 /* 메타세쿼이아: 곧은 붉은 갈색 줄기 + 좁고 높은 원뿔꼴 잎 뭉치(여러 층) */const TREES=[];for(let z=-90;z<=90;z+=4.2)for(const s of[-1,1])TREES.push([s*(4.2+(r()-.5)*.3),z+(r()-.5)*.6,28+r()*6,1]);
 /* 잣나무·활엽 숲(섬 안쪽 나머지) */for(let i=0;i<900&&TREES.length<420;i++){const x=(r()-.5)*76,z=(r()-.5)*230;if(!LAND(x,z)||ISL(x,z)>.8)continue;if(Math.abs(x)<9&&Math.abs(z)<100)continue;if(Math.hypot(x-14,z-104)<12)continue;if(TREES.some(([a,b])=>Math.hypot(a-x,b-z)<4))continue;TREES.push([x,z,14+r()*8,0])}
 {const n=TREES.length;const tg=new THREE.CylinderGeometry(.12,.5,1,10);tg.translate(0,.5,0);const bark=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');q.fillStyle='#7a4a32';q.fillRect(0,0,64,256);for(let i=0;i<60;i++){q.fillStyle=`rgba(${60+r()*40},${30+r()*20},20,.6)`;q.fillRect(r()*64,0,1+r()*3,256)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,4);return t})();
  const tm=new THREE.InstancedMesh(tg,M(0xffffff,{map:bark}),n);const lg=leafCloudGeo(90,1);const LAY=10;const lm=new THREE.InstancedMesh(lg,(()=>{const m=leafMat().clone();m.color.setRGB(.95,1.05,.8);return m})(),n*LAY);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let k=0;
  TREES.forEach(([x,z,h,meta],i)=>{const y=H(x,z);m4.compose(new THREE.Vector3(x,y-.2,z),q.setFromEuler(new THREE.Euler(0,r()*6,0)),new THREE.Vector3(1,h*(meta?1:.8),1));tm.setMatrixAt(i,m4);for(let j=0;j<LAY;j++){const t=j/(LAY-1);let s,yy;if(meta){s=(2.7*(1-t)**.8+.8)*(.9+r()*.2);yy=y+h*(.34+t*.62)}else{s=(2.6+r()*1.4)*(j<4?1:.0001);yy=y+h*(.55+t*.35)}q.setFromEuler(new THREE.Euler(0,r()*6,0));m4.compose(new THREE.Vector3(x+(r()-.5)*.6,yy,z+(r()-.5)*.6),q,new THREE.Vector3(s,s*(meta?1.1:1.2),s));lm.setMatrixAt(k,m4);c.set(meta?(r()<.5?'#6a9a3a':'#5e8e34'):(r()<.5?'#3e6a2e':'#4a7834')).offsetHSL(0,0,(r()-.5)*.05);lm.setColorAt(k,c);k++}solids.push({cx:x,cz:z,r:.5,y0:y-1,y1:y+h})});
  tm.castShadow=true;lm.castShadow=true;lm.frustumCulled=false;tm.frustumCulled=false;G.add(tm);G.add(lm)}
 /* 길가 낮은 풀 */if(!mini){const N=9000;const g=new THREE.ConeGeometry(.05,.45,3);g.translate(0,.22,0);const im=new THREE.InstancedMesh(g,M(0xffffff),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let n=0;for(let i=0;i<N*3&&n<N;i++){const x=(r()-.5)*76,z=(r()-.5)*230;if(!LAND(x,z)||Math.abs(x)<2.8&&Math.abs(z)<95)continue;q.setFromEuler(new THREE.Euler((r()-.5)*.5,r()*6,(r()-.5)*.5));const s=.6+r()*.8;m4.compose(new THREE.Vector3(x,H(x,z),z),q,new THREE.Vector3(s,s,s));im.setMatrixAt(n,m4);c.set(r()<.5?'#5a8a2a':'#6a9a32');im.setColorAt(n,c);n++}im.count=n;G.add(im)}
 /* 선착장(남쪽 끝) + 배 */const DX=14,DZ=118;{const DM=M(0x8a6a4a);const d=new THREE.Mesh(new THREE.BoxGeometry(5,.3,16),DM);d.position.set(DX,.7,DZ);d.receiveShadow=true;G.add(d);for(const[dx,dz]of[[-2.3,-7],[2.3,-7],[-2.3,7],[2.3,7],[-2.3,0],[2.3,0]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,3,8),DM);p.position.set(DX+dx,-.6,DZ+dz);G.add(p)}
  const boat=new THREE.Group();const hull=new THREE.Mesh(new THREE.BoxGeometry(6,1.4,16),M(0xf0f0ea,{roughness:.5}));hull.position.y=.5;boat.add(hull);const band=new THREE.Mesh(new THREE.BoxGeometry(6.05,.3,16.05),M(0x2a5aa0));band.position.y=.1;boat.add(band);const cab=new THREE.Mesh(new THREE.BoxGeometry(4.6,2.2,7),M(0xe8e4d8,{roughness:.5}));cab.position.set(0,2.3,1);boat.add(cab);const roof=new THREE.Mesh(new THREE.BoxGeometry(5,.2,7.6),M(0x2a5aa0));roof.position.set(0,3.5,1);boat.add(roof);boat.position.set(DX+6.2,0,DZ+2);boat.userData.facaded=1;hull.userData.facaded=1;cab.userData.facaded=1;G.add(boat);solids.push({x0:DX+3.2,x1:DX+9.2,z0:DZ-6,z1:DZ+10,y0:-2,y1:4})}
 /* 길 시작 표지 */{const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');q.fillStyle='#5a3a22';q.fillRect(0,0,512,128);q.fillStyle='#f4ecd8';q.font='bold 58px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('메타세쿼이아길',256,66);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const b=new THREE.Mesh(new THREE.BoxGeometry(3.2,.8,.12),[M(0x5a3a22),M(0x5a3a22),M(0x5a3a22),M(0x5a3a22),new THREE.MeshStandardMaterial({map:t}),new THREE.MeshStandardMaterial({map:t})]);b.position.set(-3.6,2.2,92);G.add(b);for(const dx of[-1.4,1.4]){const p=new THREE.Mesh(new THREE.BoxGeometry(.12,2,.12),M(0x5a3a22));p.position.set(-3.6+dx,1,92);G.add(p)}solids.push({cx:-3.6,cz:92,r:.4,y0:-1,y1:3})}
 /* 벤치 */for(const z of[-40,0,40]){const y=H(-6.4,z);const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.1,2.2),M(0x8a6a4a));b.position.set(-6.4,y+.45,z);G.add(b);solids.push({x0:-6.7,x1:-6.1,z0:z-1.1,z1:z+1.1,y0:-1,y1:.5})}
 ringHills(G,{cx:0,cz:0,ax:150,az:230,rise:.35,hmax:70,dir:{x:0,z:-1},dirAmp:1.2,seed:1965,trees:4200,treeCols:[0x2e4a28,0x34502a,0x3c5a2e],lo:0x4a6a34,block:false,solids});
 /* 자전거 타기 */let ride=0,BIKE=null;window.__NAMIBIKE=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;if(ride)return;ride=.001;try{window.__H3.tp(0,90,Math.PI);window.__H3.ctx().say('자전거 출발! 메타세쿼이아길을 달려요.',3)}catch(e){}
  if(!BIKE){BIKE=new THREE.Group();const WM=M(0x222222);for(const dz of[-.55,.55]){const w=new THREE.Mesh(new THREE.TorusGeometry(.33,.04,6,18),WM);w.rotation.y=Math.PI/2;w.position.set(0,.36,dz);BIKE.add(w)}const f=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,1.1),M(0xc03028,{metalness:.4}));f.position.y=.62;BIKE.add(f);G.add(BIKE)}BIKE.visible=true};
 const RT=36;const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!ride)return;ride+=dt;const u=ride/RT;const z=u<.5?90-u*2*180:-90+(u-.5)*2*180,x=u<.5?-1.2:1.2;P.x=x;P.z=z;if(BIKE){BIKE.position.set(x,H(x,z),z);BIKE.rotation.y=u<.5?0:Math.PI}
  if(ride>=RT){ride=0;if(BIKE)BIKE.visible=false;try{window.__H3.tp(0,94,Math.PI);window.__H3.ctx().say('메타세쿼이아길을 다녀왔어요!',4);window.__H3.ctx().done('nami_bike',100,'자전거 타기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(0,86,2.6,'메타세쿼이아길','키 30m 메타세쿼이아가 두 줄로 늘어선 길이에요.');
 sp(3,96,2.4,'자전거 타기','자전거로 나무 길을 달려 봐요.');
 sp(DX,DZ-10,2.6,'선착장','배를 타고 북한강을 건너 섬에 와요.');
 sp(-14,-60,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'빗살무늬 토기 조각',h:'강가에 살던 신석기 사람의 토기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.06,12,1,true,0,2),M(0x8a6a4a,{side:THREE.DoubleSide})))})},
  {n:'그물추',h:'물고기 그물에 달던 돌 추예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x6a6a6a));s.scale.set(1.4,.7,1);g.add(s)})},
  {n:'돌도끼',h:'나무를 베던 간석기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.06,.1,.03),M(0x5a5a5e)))})},
  {n:'엽전',h:'나루터에서 뱃삯으로 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__NAMIDIG=()=>{window.__DETECT&&window.__DETECT({key:'nami_dig',title:'남이섬 발굴 탐지',emoji:'⛏️',bg:'#1e2a1e',count:4,TL:150,cand:[[-14,-60],[-18,-56],[-10,-64],[-20,-62],[-12,-54],[-16,-68]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'남이섬은 북한강 물이 불어 생긴 섬이에요.'})};
 const meta={quest:{t:'나무 길 나들이',d:'메타세쿼이아길, 자전거, 선착장.',steps:[['메타세쿼이아길','메타세쿼이아길'],['자전거 타기','자전거 타기'],['선착장','선착장']]},
  title:'가평 남이섬',hint:'메타세쿼이아길을 걷거나 자전거로 달려 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:5,z:98,lines:['가평 남이섬','북한강 위 나무 섬']}},
  npc:[['science',[[3,100],[5,100],[5,104],[3,104]]]],bounds:[-38,38,-115,124],level:()=>'남이섬',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(Math.abs(x-DX)<2.5&&Math.abs(z-DZ)<8)return 1;return Math.max(H(x,z),-.3)},
  mini:{S:1,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#4a6e6a';g.fillRect(0,0,300,300);g.fillStyle='#6a8a3a';g.beginPath();g.ellipse(X(0),Z(0),40*S,120*S,0,0,7);g.fill();g.fillStyle='#b8a07c';g.fillRect(X(-2.6),Z(-95),5.2*S,190*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:100,yaw:Math.PI},size:{}},meta)}

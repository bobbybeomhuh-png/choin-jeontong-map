/* 포천 아트밸리 천주호(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1960~90년대 화강암(포천석)을 캐던 채석장이 문화 공간으로 바뀐 곳. 깎아지른 화강암 절벽이 층층이 둘러싼 에메랄드빛 호수 천주호,
   물가 나무 데크와 돌 조각 쉼터, 절벽 위 숲.
   놀이(새 방식): 메아리 외치기 — 절벽에 소리치면 메아리가 돌아옴. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
export function buildArtvalley(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1993);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const gran=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#b4b0a6';q.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=120+r()*100|0;q.fillStyle=`rgba(${v},${v-3},${v-10},.5)`;q.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}for(let i=0;i<10;i++){q.strokeStyle='rgba(60,58,54,.35)';q.lineWidth=1;const x=r()*256;q.beginPath();q.moveTo(x,0);q.lineTo(x+(r()-.5)*8,256);q.stroke()}for(let i=0;i<6;i++){q.fillStyle='rgba(120,90,60,.12)';q.fillRect(0,r()*256,256,4+r()*20)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})();
 /* 채석장 구덩이: 남쪽(+z)은 물가 광장, 나머지는 층층 절벽 */const LCZ=-46,LA=46,LB=34;const E=(x,z)=>Math.sqrt((x/LA)**2+((z-LCZ)/LB)**2);
 const H=(x,z)=>{const e=E(x,z);if(e<1)return -9+4*e;if(z>-12.5&&Math.abs(x)<LA*.9)return 0;const d=(e-1)*40;const st=Math.floor(d/3);const f=Math.min(1,(d-st*3)/.5);return Math.min(44,(st+f)*9-1)};
 {const NX=200,NZ=180;const g=new THREE.PlaneGeometry(170,150,NX,NZ);g.rotateX(-Math.PI/2);g.translate(0,0,-38);const p=g.attributes.position,uv=g.attributes.uv,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);uv.setXY(k,Math.atan2(z-LCZ,x)*46/6,y/6+(y===0?x/6:0));const e=E(x,z);const top=y>=43.5,plaza=y===0;c.set(top?(r()<.5?'#5a7034':'#4e6630'):plaza?'#9a9484':e<1?'#5a5e56':(Math.floor((y+1)/9)%2?'#a29c90':'#948e82')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:gran,roughness:.88}));m.receiveShadow=true;m.castShadow=true;G.add(m)}
 /* 에메랄드 호수 */{const g=new THREE.CircleGeometry(1,64);g.scale(LA*1.12,LB*1.12,1);const w=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x2a9a8a,roughness:.04,metalness:.2,transparent:true,opacity:.9}));w.rotation.x=-Math.PI/2;w.position.set(0,-1.2,LCZ);G.add(w)}
 /* 물가 데크 + 난간 */const DZ=-10.5;{const DM=M(0x8a6a4a,{roughness:.8}),RM=M(0x3a3a3a,{metalness:.5,roughness:.5});const dk=new THREE.Mesh(new THREE.BoxGeometry(34,.3,6),DM);dk.position.set(0,.15,DZ-1);dk.receiveShadow=true;G.add(dk);for(let x=-17;x<=17;x+=1.7){const p=new THREE.Mesh(new THREE.BoxGeometry(.06,1.1,.06),RM);p.position.set(x,.85,DZ-4);G.add(p)}const rl=new THREE.Mesh(new THREE.BoxGeometry(34,.07,.07),RM);rl.position.set(0,1.4,DZ-4);G.add(rl);solids.push({x0:-17.2,x1:17.2,z0:DZ-4.2,z1:DZ-3.8,y0:-20,y1:2});for(const sx of[-1,1])solids.push({x0:sx*17-.3,x1:sx*17+.3,z0:DZ-4,z1:DZ+2,y0:-20,y1:2})}
 /* 돌 조각 쉼터(광장) */{const SM=new THREE.MeshStandardMaterial({color:0xc8c2b6,map:gran,roughness:.8});for(const[x,z,h,ry]of[[-24,16,3.4,.3],[22,14,2.6,-.4],[-10,22,1.6,0],[12,24,4.2,.8]]){const g=new THREE.BoxGeometry(1.2,h,1,2,6,2);const p=g.attributes.position;for(let k=0;k<p.count;k++){const t=(p.getY(k)+h/2)/h;p.setX(k,p.getX(k)*(1-.35*Math.sin(t*3)));p.setZ(k,p.getZ(k)*(1+.25*Math.cos(t*4)))}g.computeVertexNormals();const m=new THREE.Mesh(g,SM);m.position.set(x,h/2,z);m.rotation.y=ry;m.castShadow=true;G.add(m);solids.push({cx:x,cz:z,r:.8,y0:-1,y1:h})}
  for(const[x,z]of[[-6,12],[6,12]]){const b=new THREE.Mesh(new THREE.BoxGeometry(2.4,.45,.6),SM);b.position.set(x,.22,z);G.add(b);solids.push({x0:x-1.2,x1:x+1.2,z0:z-.3,z1:z+.3,y0:-1,y1:.45})}}
 /* 절벽 위 숲 + 광장 둘레 나무 */if(!mini){try{const T=[];for(let i=0;i<500&&T.length<140;i++){const x=(r()-.5)*165,z=-112+r()*120;if(H(x,z)<43.5)continue;T.push([x,44,z,.7+r()*.3,3.6+r()*1.4,r()<.5?0x3e5e2a:0x4a6a30])}for(const[x,z]of[[-34,22],[-38,8],[34,20],[38,6],[-28,30],[28,30]])T.push([x,0,z,.9,4.2,0x56702e]);plantBroad(G,T,{solids})}catch(e){}}
 /* 둘레 막음(광장 밖) */solids.push({x0:-50,x1:-44,z0:-10,z1:42,y0:-5,y1:50},{x0:44,x1:50,z0:-10,z1:42,y0:-5,y1:50});
 /* 메아리 */let echo=0,ei=0;window.__ATVECHO=()=>{let P;try{P=window.__H3.P}catch(e){}if(!P)return;if(P.z>DZ+8){try{window.__H3.tp(0,DZ,Math.PI)}catch(e){}}echo=.001;ei=0;try{window.__H3.ctx().say('야호!',1.2)}catch(e){}};
 const ECH=['야호…','야호…','호…'];const tick=(P,dt)=>{dt=Math.min(dt||.016,.05);if(!echo)return;echo+=dt;if(ei<3&&echo>1.3+ei*1.2){try{window.__H3.ctx().say(ECH[ei],1.1)}catch(e){}ei++}if(echo>5.6){echo=0;try{window.__H3.ctx().say('깎아지른 돌 절벽이 소리를 되돌려 보냈어요.',4);window.__H3.ctx().done('artvalley_echo',100,'메아리 외치기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-8,DZ,2.4,'천주호','돌을 캐던 웅덩이에 물이 고여 생긴 호수예요.');
 sp(8,DZ,2.2,'메아리','절벽을 향해 야호 하고 외쳐 봐요.');
 sp(24,10,2.4,'채석장 절벽','포천석을 캐며 층층이 깎은 화강암 벽이에요.');
 sp(-30,24,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'정',h:'돌을 쪼던 쇠 정이에요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(.012,.02,.16,8),M(0x4a4a4e,{metalness:.6}));g.add(s)})},
  {n:'쐐기',h:'바위를 쪼개려 박던 쇠쐐기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.03,.08,.02),M(0x5a4a3a,{metalness:.5})))})},
  {n:'포천석 조각',h:'단단하고 하얀 포천 화강암이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.06,0),M(0xd0ccc2)))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__ATVDIG=()=>{window.__DETECT&&window.__DETECT({key:'artvalley_dig',title:'아트밸리 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-30,24],[-34,26],[-26,28],[-32,20],[-28,18],[-36,22]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'포천석은 청와대와 국회의사당을 지을 때도 쓰였대요.'})};
 const meta={quest:{t:'돌 호수 구경',d:'천주호, 메아리, 절벽.',steps:[['천주호','천주호'],['메아리','메아리'],['채석장 절벽','채석장 절벽']]},
  title:'포천 아트밸리',hint:'에메랄드빛 호수 앞에서 메아리를 외쳐 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-30,sign:{x:4,z:32,lines:['포천 아트밸리','채석장 호수 천주호']}},
  npc:[['science',[[-2,30],[0,30],[0,33],[-2,33]]]],bounds:[-42,42,DZ-3.6,40],level:()=>'아트밸리',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>Math.abs(x)<17&&z>DZ-4&&z<DZ+2?.3:Math.max(0,H(x,z)),
  mini:{S:2,ox:0,oz:-10,draw(g,X,Z,S){g.fillStyle='#cfcbc2';g.fillRect(0,0,300,300);g.fillStyle='#2a9a8a';g.beginPath();g.ellipse(X(0),Z(LCZ),LA*S,LB*S,0,0,7);g.fill();g.fillStyle='#a8a090';g.fillRect(0,Z(DZ),300,300)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:34,yaw:Math.PI},size:{}},meta)}

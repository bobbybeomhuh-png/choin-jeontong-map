/* 인제 원대리 자작나무숲(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1989~1996년 산비탈에 심은 자작나무 약 69만 그루 숲(약 138ha). 하얀 껍질에 검은 가로 무늬, 곧게 20m 넘게 솟은 줄기,
   비탈을 가로지르는 나무 데크 길과 쉼터, 숲속 '인디언 집'(자작나무 장대 원뿔집).
   놀이(새 방식): 자작나무 껍질 편지 — 옛사람이 껍질에 글을 썼던 것처럼 짧은 편지를 남김. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {leafCloudGeo,leafMat} from './treekit.js';
export function buildJajak(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1989);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 산비탈: 북쪽(-z)으로 올라감 */const H=(x,z)=>Math.max(0,-z)*.22+2*Math.sin(x*.05)*Math.cos(z*.04)+Math.max(0,Math.abs(x)-50)*.3;
 {const g=new THREE.PlaneGeometry(260,260,160,160);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,H(x,z));c.set(r()<.5?'#6a7a3a':'#7a8444').offsetHSL(0,0,(r()-.5)*.06);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 데크 길: 비탈을 지그재그로 */const PATH=[[0,40],[0,26],[-14,14],[-20,0],[-6,-10],[12,-16],[20,-28],[6,-40],[-8,-50]];const onPath=(x,z,w)=>PATH.some(([a,b],i)=>{const n=PATH[i+1];if(!n)return false;for(let t=0;t<=1;t+=.05)if(Math.hypot(x-(a+(n[0]-a)*t),z-(b+(n[1]-b)*t))<w)return true;return false});
 {const DM=M(0x9a7a5a,{roughness:.85}),RM=M(0x7a5a3a);for(let i=0;i<PATH.length-1;i++){const[a,b]=PATH[i],[c,d]=PATH[i+1];const L=Math.hypot(c-a,d-b),n=Math.ceil(L/.5),ang=Math.atan2(c-a,d-b);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a+(c-a)*t,z=b+(d-b)*t;const pl=new THREE.Mesh(new THREE.BoxGeometry(2.4,.08,.44),DM);pl.position.set(x,H(x,z)+.25,z);pl.rotation.y=ang;pl.receiveShadow=true;G.add(pl)}for(const s of[-1,1]){for(let k=0;k<=Math.floor(L/2.5);k++){const t=k/Math.max(1,Math.floor(L/2.5)),x=a+(c-a)*t+Math.cos(ang)*s*1.25,z=b+(d-b)*t-Math.sin(ang)*s*1.25;const po=new THREE.Mesh(new THREE.BoxGeometry(.1,1,.1),RM);po.position.set(x,H(x,z)+.7,z);G.add(po)}}}}
 /* 자작나무: 흰 껍질(검은 가로 무늬) 줄기 + 높은 곳 연두 잎 */const bark=(()=>{const c=document.createElement('canvas');c.width=64;c.height=512;const q=c.getContext('2d');q.fillStyle='#ecebe6';q.fillRect(0,0,64,512);for(let i=0;i<90;i++){const y=r()*512,w=4+r()*26,x=r()*64;q.fillStyle=`rgba(30,28,26,${.5+r()*.45})`;q.fillRect(x,y,w,1+r()*3)}for(let i=0;i<18;i++){const y=r()*512;q.fillStyle='rgba(20,18,16,.8)';q.beginPath();q.ellipse(r()*64,y,3+r()*5,2+r()*4,0,0,7);q.fill()}for(let i=0;i<200;i++){q.fillStyle='rgba(180,170,150,.25)';q.fillRect(r()*64,r()*512,2,6)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,3);return t})();
 const TREES=[];for(let i=0;i<900&&TREES.length<520;i++){const x=(r()-.5)*150,z=-70+r()*120;if(onPath(x,z,2.6))continue;if(Math.hypot(x-16,z+4)<7||Math.hypot(x-26,z-24)<6)continue;if(TREES.some(([a,b])=>Math.hypot(a-x,b-z)<2.4))continue;TREES.push([x,z,17+r()*8])}
 {const n=TREES.length;const tg=new THREE.CylinderGeometry(.13,.2,1,10);tg.translate(0,.5,0);const tm=new THREE.InstancedMesh(tg,M(0xffffff,{map:bark,roughness:.75}),n);const lg=leafCloudGeo(80,1);const lm=new THREE.InstancedMesh(lg,(()=>{const m=leafMat().clone();m.color.setRGB(1.05,1.12,.75);return m})(),n*3);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let k=0;
  TREES.forEach(([x,z,h],i)=>{const y=H(x,z);q.setFromEuler(new THREE.Euler((r()-.5)*.06,r()*6,(r()-.5)*.06));m4.compose(new THREE.Vector3(x,y-.2,z),q,new THREE.Vector3(1,h,1));tm.setMatrixAt(i,m4);for(let j=0;j<3;j++){const s=1.3+r()*1.1;q.setFromEuler(new THREE.Euler(0,r()*6,0));m4.compose(new THREE.Vector3(x+(r()-.5)*1.4,y+h*(.68+j*.12),z+(r()-.5)*1.4),q,new THREE.Vector3(s,s*1.3,s));lm.setMatrixAt(k,m4);c.set(r()<.5?'#a8c050':'#c0c860').offsetHSL(0,0,(r()-.5)*.06);lm.setColorAt(k,c);k++}solids.push({cx:x,cz:z,r:.3,y0:y-1,y1:y+h})});
  tm.castShadow=true;lm.castShadow=true;G.add(tm);G.add(lm)}
 /* 바닥 풀·고사리(인스턴스) */if(!mini){const N=12000;const g=new THREE.ConeGeometry(.05,.5,3);g.translate(0,.25,0);const im=new THREE.InstancedMesh(g,M(0xffffff),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let n=0;for(let i=0;i<N*2&&n<N;i++){const x=(r()-.5)*150,z=-70+r()*120;if(onPath(x,z,1.6))continue;q.setFromEuler(new THREE.Euler((r()-.5)*.5,r()*6,(r()-.5)*.5));const s=.6+r()*.9;m4.compose(new THREE.Vector3(x,H(x,z),z),q,new THREE.Vector3(s,s,s));im.setMatrixAt(n,m4);c.set(r()<.5?'#5a7a2a':'#6a8a32');im.setColorAt(n,c);n++}im.count=n;G.add(im)}
 /* 인디언 집(자작나무 장대 원뿔집) */const IX=16,IZ=-4;{const y=H(IX,IZ);const PM=M(0xffffff,{map:bark,roughness:.75});for(let i=0;i<26;i++){const a=i/26*Math.PI*2;const bx=IX+Math.cos(a)*3.2,bz=IZ+Math.sin(a)*3.2;const top=new THREE.Vector3(IX+Math.cos(a)*.3,y+6.4,IZ+Math.sin(a)*.3),bot=new THREE.Vector3(bx,H(bx,bz)-.1,bz);const L=top.distanceTo(bot);const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,L,6),PM);p.position.copy(top).add(bot).multiplyScalar(.5);p.lookAt(top);p.rotateX(Math.PI/2);if(i>1)G.add(p)}solids.push({cx:IX,cz:IZ,r:2.6,y0:y-1,y1:y+5})}
 /* 쉼터 의자 */{const IX2=26,IZ2=24;const y=H(IX2,IZ2);const BM=M(0x9a7a5a);for(const dz of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(3,.12,.5),BM);b.position.set(IX2,y+.45,IZ2+dz*1.2);G.add(b)}}
 /* 껍질 편지 */const WORDS=['고마워요','보고 싶어요','같이 걸어요','늘 건강하세요','오늘 숲이 참 좋아요'];window.__JJKLETTER=()=>{const w=WORDS[(Math.random()*WORDS.length)|0];try{window.__H3.ctx().say(`자작나무 껍질에 「${w}」라고 써서 나무 사이에 꽂았어요.`,5);window.__H3.ctx().done('jajak_letter',100,'껍질 편지')}catch(e){}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(-14,14,2.6,'자작나무숲','하얀 줄기 자작나무 69만 그루가 산을 덮었어요.');
 sp(12,-4,2.4,'인디언 집','자작나무 장대로 세운 원뿔 쉼터예요.');
 sp(26,21,2.4,'껍질 편지','옛사람은 자작나무 껍질에 글을 쓰기도 했어요.');
 sp(-8,-46,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'자작나무 껍질',h:'불이 잘 붙어 불쏘시개로 쓰던 껍질이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.12,10,1,true,0,3),M(0xecebe6,{side:THREE.DoubleSide})))})},
  {n:'돌 도끼',h:'옛사람이 나무를 베던 돌 도끼예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.06,.1,.03),M(0x5a5a5e)))})},
  {n:'옹기 조각',h:'산골 마을 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__JJKDIG=()=>{window.__DETECT&&window.__DETECT({key:'jajak_dig',title:'자작나무숲 발굴 탐지',emoji:'⛏️',bg:'#1e2418',count:4,TL:150,cand:[[-8,-46],[-4,-52],[-12,-44],[-2,-48],[-14,-50],[2,-44]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'자작나무는 탈 때 자작자작 소리가 나서 붙은 이름이에요.'})};
 const meta={quest:{t:'하얀 숲길',d:'데크 길을 따라 숲 위쪽까지.',steps:[['자작나무숲','자작나무숲'],['인디언 집','인디언 집'],['껍질 편지','껍질 편지']]},
  title:'인제 원대리 자작나무숲',hint:'하얀 자작나무 사이 데크 길을 걸어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,sign:{x:3.5,z:42,lines:['인제 원대리 자작나무숲','하얀 나무 69만 그루']}},
  npc:[['science',[[-3,42],[-1,42],[-1,46],[-3,46]]]],bounds:[-70,70,-68,50],level:()=>'자작나무숲',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>H(x,z)+(onPath(x,z,1.25)?.3:0),
  mini:{S:2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#7a8444';g.fillRect(0,0,300,300);g.strokeStyle='#9a7a5a';g.lineWidth=3;g.beginPath();PATH.forEach(([a,b],i)=>i?g.lineTo(X(a),Z(b)):g.moveTo(X(a),Z(b)));g.stroke()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:44,yaw:Math.PI},size:{}},meta)}

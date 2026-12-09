/* 군산 선유도(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   고군산군도의 섬 선유도. 고운 모래가 길게 휘어진 명사십리 해변 끝에, 바위 봉우리 둘이 나란히 솟은 망주봉(약 104m)이 있어요.
   바다엔 크고 작은 섬들이 떠 있고, 해변 뒤로 소나무 숲이 이어져요.
   크기는 실제와 비슷하게(망주봉 약 100m·80m, 해변 폭 약 40m).
   놀이(새 방식): 모래 위 소원 쓰기 — 막대로 모래에 글씨를 쓰면 파도가 살며시 지워요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildSeonyudo(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1186);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const WY=-.7;const PK=[[-135,-72,58,100],[-215,-40,50,82]];const ISL=[[60,-260,70,40],[-30,-330,50,30],[170,-200,40,26],[-210,-260,60,45],[120,-420,90,55],[-120,-470,80,50]];
 const shore=x=>-14+Math.sin(x*.012)*6-Math.pow(Math.max(0,-x-40)/50,2)*4;
 const H=(x,z)=>{const s=shore(x);let y;if(z>s)y=Math.min(1.5,(z-s)*.06)+(z>s+38?Math.min(14,(z-s-38)*.25):0);else y=-(s-z)*.06;y=Math.max(y,-6);
  for(const[px,pz,pr,ph]of PK){const d=Math.hypot(x-px,(z-pz)*1.1)/pr;if(d<1.3){const ang=Math.atan2(z-pz,x-px);const v=d<1?ph*Math.pow(1-Math.pow(d,3.2),.6)*(1+.05*Math.sin(ang*13+px)*Math.min(1,d*3)):0;y=Math.max(y,v+(d<1.3?Math.max(0,1.3-d)*6:0))}}
  for(const[ix,iz,ir,ih]of ISL){const d=Math.hypot(x-ix,z-iz)/ir;if(d<1)y=Math.max(y,WY-3+ih*Math.pow(1-d*d,1.1))}return y};
 {const g=new THREE.PlaneGeometry(1000,900,230,200);g.rotateX(-Math.PI/2);g.translate(0,0,-200);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const n=g.attributes.normal;const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=p.getY(k),ny=n.getY(k);let cl;if(y<WY+.25)cl='#b8a888';else if(y<2.2&&z<shore(x)+38)cl=r()<.5?'#d0c29c':'#c8ba94';else if(ny<.75&&y>8)cl=r()<.5?'#8a847a':'#9a9488';else cl=r()<.5?'#3a5e2c':'#466a32';c.set(cl).offsetHSL(0,0,(r()-.5)*.04);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(584,96),M(0x3a7a8a,{roughness:.07,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,WY,0);G.add(w)}
 /* 물가 하얀 물결 띠 */const FM=new THREE.Mesh(new THREE.PlaneGeometry(400,1.6),new THREE.MeshStandardMaterial({color:0xf4f8f8,transparent:true,opacity:.7,roughness:.4}));FM.rotation.x=-Math.PI/2;G.add(FM);
 /* 소나무 숲(해변 뒤) — 굽은 줄기 + 납작 잎덩이 */{const N=mini?0:900;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.28,1,6),M(0x6a4a34),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0x2e4a26,{roughness:.95}),N);const o=new THREE.Object3D();let n=0;for(let i=0;i<20000&&n<N;i++){const x=-260+r()*520,z=4+r()*120;if(z<shore(x)+22)continue;let bad=false;for(const[px,pz,pr]of PK)if(Math.hypot(x-px,(z-pz)*1.1)<pr*1.1)bad=true;if(bad)continue;const y=H(x,z),h=5+r()*4,s=2.2+r()*1.2;o.position.set(x,y+h/2,z);o.rotation.set((r()-.5)*.25,0,(r()-.5)*.25);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.3,z);o.rotation.set(0,r()*3,0);o.scale.set(s*1.4,s*.55,s*1.3);o.updateMatrix();FO.setMatrixAt(n++,o.matrix)}TR.count=FO.count=n;G.add(TR,FO)}
 /* 망주봉 아래 바위 무더기 */{const RK=M(0x8a8478,{roughness:.95});const N=mini?0:70;const S=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),RK,N);const o=new THREE.Object3D();for(let i=0;i<N;i++){const[px,pz,pr]=PK[i%2];const a=r()*6.28,d=pr*(1+r()*.25);const x=px+Math.cos(a)*d,z=pz+Math.sin(a)*d/1.1;const s=1+r()*2.5;o.position.set(x,H(x,z),z);o.scale.set(s,s*.7,s);o.rotation.set(r(),r(),r());o.updateMatrix();S.setMatrixAt(i,o.matrix)}G.add(S)}
 /* 놀이: 모래 글씨(캔버스) + 막대 + 밀려오는 물결 */const TX=3,TZ=-5;const cv=document.createElement('canvas');cv.width=512;cv.height=192;const cq=cv.getContext('2d');const ct=new THREE.CanvasTexture(cv);const WR=new THREE.Mesh(new THREE.PlaneGeometry(6,2.25),new THREE.MeshStandardMaterial({map:ct,transparent:true,roughness:1,depthWrite:false}));WR.rotation.x=-Math.PI/2;WR.position.set(TX,H(TX,TZ)+.03,TZ);G.add(WR);
 const STK=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,1.1,6),M(0x8a6a44));STK.visible=false;G.add(STK);
 const WASH=new THREE.Mesh(new THREE.PlaneGeometry(14,5),new THREE.MeshStandardMaterial({color:0xe8f2f2,transparent:true,opacity:0,roughness:.2,depthWrite:false}));WASH.rotation.x=-Math.PI/2;WASH.position.set(TX,H(TX,TZ)+.06,TZ-6);G.add(WASH);
 const MSG='선유도 ♡ 무이';const drawMsg=(u,a)=>{cq.clearRect(0,0,512,192);if(a<=0){ct.needsUpdate=true;return}cq.save();cq.beginPath();cq.rect(0,0,512*u,192);cq.clip();cq.globalAlpha=a;cq.font='bold 92px sans-serif';cq.textAlign='center';cq.textBaseline='middle';cq.lineWidth=10;cq.strokeStyle='rgba(120,100,70,.75)';cq.strokeText(MSG,256,96);cq.fillStyle='rgba(170,150,115,.9)';cq.fillText(MSG,256,96);cq.restore();ct.needsUpdate=true};drawMsg(0,0);
 let st=0,T0=0,HOLD=0,said=0;const DUR=15;
 window.__SNYWRITE=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;STK.visible=true;try{window.__H3.ctx().say('막대로 모래에 소원을 써 볼까요? 꾹꾹~',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;const fx=0;FM.position.set(0,WY+.04,shore(0)-.8+Math.sin(now*.8)*.6);
  if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,st/7);const wash=Math.max(0,Math.min(1,(st-10)/3));drawMsg(u,1-wash);
  STK.visible=st<7.3;STK.position.set(TX-3+u*6,H(TX,TZ)+.5,TZ+Math.sin(st*12)*.35);STK.rotation.z=-.5;
  const wv=st>9&&st<14?Math.sin((st-9)/5*Math.PI):0;WASH.material.opacity=wv*.75;WASH.position.z=TZ-6+wv*5.5;
  if(st>8&&said<1){said=1;try{window.__H3.ctx().say('다 썼어요! 앗, 파도가 살금살금 다가와요.',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;drawMsg(0,0);STK.visible=false;WASH.material.opacity=0;try{window.__H3.ctx().say('파도가 소원을 바다로 가져갔어요! 선유도는 신선이 놀던 섬이라는 뜻이에요.',5);window.__H3.ctx().done('seonyudo_write',100,'모래 위 소원 쓰기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-6,0,2.6,'명사십리','고운 모래가 길게 휘어진 해변이에요.');
 sp(5,0,2.4,'모래 위 소원 쓰기','모래에 쓴 글씨를 파도가 지워요.');
 sp(-16,-4,2.4,'망주봉','바위 봉우리 둘이 나란히 솟아 있어요.');
 sp(14,3,2.2,'발굴 탐지 자리','모래 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'청자 조각',h:'옛 뱃길로 실어 나르던 고려청자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.06,.04,12,1,true,0,2),M(0x7aa08a,{side:THREE.DoubleSide,roughness:.3})))})},
  {n:'소라 껍데기',h:'파도에 밀려온 소라 껍데기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.08,8),M(0xd8b890)))})},
  {n:'닻돌',h:'옛 배가 쓰던 돌 닻이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.09,.03,.05),M(0x6a645a)))})},
  {n:'엽전',h:'섬 장터에서 쓰던 엽전이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.03,.012,6,14),M(0x6a5a2a,{metalness:.6})))})}];
 window.__SNYDIG=()=>{const X=14,Z=3;window.__DETECT&&window.__DETECT({key:'seonyudo_dig',title:'모래밭 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'모래 속 옛 물건 네 가지를 찾아 봐요!',okText:'고려 때 선유도엔 중국 사신이 머물던 군산정이 있었어요.'})};
 const meta={quest:{t:'신선의 섬',d:'해변, 망주봉, 소원.',steps:[['명사십리','명사십리'],['망주봉','망주봉'],['모래 위 소원 쓰기','모래 위 소원 쓰기']]},
  title:'군산 선유도',hint:'모래밭을 걸으며 망주봉을 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-8,sign:{x:-4,z:5,lines:['선유도','군산']}},
  npc:[['science',[[2,2],[3,2],[3,3],[2,3]]]],bounds:[-24,22,-10,8],level:()=>'선유도',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1,ox:-40,oz:-30,draw(g,X,Z,S){g.fillStyle='#3a7a8a';g.fillRect(0,0,300,300);g.fillStyle='#d0c29c';g.fillRect(0,Z(-14),300,40);g.fillStyle='#466a32';g.fillRect(0,Z(26),300,300);g.fillStyle='#8a847a';PK.forEach(([x,z,rr])=>{g.beginPath();g.arc(X(x),Z(z),rr*S,0,7);g.fill()})}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:4,yaw:Math.PI},size:{}},meta)}

/* 담양 관방제림·죽녹원 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(배치·크기 어림).
   관방제림(천연기념물): 조선 인조 26년(1648) 담양 부사 성이성이 홍수를 막으려 담양천 북쪽에 둑을 쌓고 나무를 심은 숲.
   둑길 약 2km에 300년 넘은 푸조나무·팽나무·느티나무 등 큰 나무가 줄지어 섬. 지금도 마을 사람들이 걷는 그늘길.
   죽녹원: 담양천 건너 향교 뒷산(성인산) 비탈의 대숲. 키 큰 왕대·분죽 사이로 오솔길이 나 있음(2003년에 공원으로 엶).
   이 마당: 둑(높이 3m, 둑길 너비 6m) 위 고목 두 줄 → 다리(향교교)로 담양천 건너기 → 언덕 대숲 오솔길. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function buildGwanbang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1648);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 둑(z=-4 중심, 높이 3) · 담양천(z 1~24, 바닥 -1.8) · 남쪽 둔치 · 죽녹원 언덕(z>32) */
 const LZ=-4,LH=3,RZ0=1,RZ1=24;
 const lev=z=>{const d=Math.abs(z-LZ);return d<3?LH:LH*(1-ss((d-3)/6))};
 const riv=z=>-1.8*ss((z-RZ0+1)/3)*ss((RZ1+1-z)/3);
 const hill=(x,z)=>9*ss((z-32)/40)*(1+.12*Math.sin(x*.07));
 const H=(x,z)=>(z<6?lev(z):0)+riv(z)+(z>30?hill(x,z):0);
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=200+(r()*55|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(240,200,240,200);g.rotateX(-Math.PI/2);g.translate(0,0,10);const p=g.attributes.position;const col=[];const c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const crest=Math.abs(z-LZ)<2.6;c.set(crest?'#b8a47e':(z>RZ0-.5&&z<RZ1+1.5)?'#a49a78':z>RZ1+5?'#463e2a':z>RZ1+2?'#6f7a3c':'#7a9442');col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;m.userData.noPhoto=true;G.add(m)}
 /* 담양천 물 */{const WT=tex(256,256,(q,w,h)=>{q.fillStyle='#55807a';q.fillRect(0,0,w,h);for(let i=0;i<220;i++){q.strokeStyle=`rgba(220,240,235,${.03+r()*.06})`;q.lineWidth=1+r()*1.5;const x=r()*w,y=r()*h;q.beginPath();q.moveTo(x,y);q.lineTo(x+10+r()*14,y);q.stroke()}},[12,2]);WT.wrapS=WT.wrapT=THREE.RepeatWrapping;
  const wv=new THREE.Mesh(new THREE.PlaneGeometry(240,RZ1-RZ0+1),new THREE.MeshStandardMaterial({map:WT,roughness:.1,metalness:.25,transparent:true,opacity:.92}));wv.rotation.x=-Math.PI/2;wv.position.set(0,-1.15,(RZ0+RZ1)/2);G.add(wv);
  /* 물가 돌 */const rg=new THREE.IcosahedronGeometry(1,2);{const pp=rg.attributes.position;for(let k=0;k<pp.count;k++){const x=pp.getX(k),y=pp.getY(k),z=pp.getZ(k);const n=1+.12*Math.sin(x*6+z*4)+.08*Math.sin(y*9-x*5);pp.setXYZ(k,x*n,Math.min(y*n,.5),z*n)}rg.computeVertexNormals()}
  const rm=M(0x8a8478,{roughness:.95});const N=70,im=new THREE.InstancedMesh(rg,rm,N);const o=new THREE.Object3D();for(let i=0;i<N;i++){const sd=i%2?RZ0+.6+r()*1.2:RZ1-.4-r()*1.2;const x=-110+r()*220;const k=.35+r()*.5;o.position.set(x,H(x,sd)-.15,sd);o.rotation.set(r(),r()*6,r());o.scale.set(k*1.4,k*.7,k);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=im.receiveShadow=true;G.add(im)}
 /* 관방제림: 둑 양 어깨에 300년 고목 두 줄(푸조·팽·느티), 둑길은 그늘 터널 */
 const BIG=[];{const TL=[];for(const zs of[LZ-3.3,LZ+3.3]){let x=-112+r()*4;while(x<112){const z=zs+(r()-.5)*.8;if(!(Math.abs(x)<4.5&&zs>LZ)){const s=2.0+r()*.9;TL.push([x,H(x,z)-.15,z,r()*6,s,[0x45642a,0x4c6a2e,0x3f5c28,0x55702f][(r()*4)|0]]);solids.push({cx:x,cz:z,r:.7*s/2,y0:0,y1:12});if(s>2.7)BIG.push([x,z])}x+=8.5+r()*4}}
  /* 둑 북쪽 비탈·들 쪽 드문 나무 */for(let i=0;i<40;i++){const x=-110+r()*220,z=-12-r()*30;TL.push([x,H(x,z)-.1,z,r()*6,1.1+r()*.7,0x557034])}
  plantBroad(G,TL)}
 /* 둑길: 다져진 흙길(실사 마당흙) */{const YT=new THREE.TextureLoader().load(new URL('../textures/photo/yard2.jpg',import.meta.url).href);YT.colorSpace=THREE.SRGBColorSpace;YT.wrapS=YT.wrapT=THREE.RepeatWrapping;YT.repeat.set(60,1.6);YT.anisotropy=8;const ym=new THREE.MeshStandardMaterial({map:YT,color:0xe6dcc6,roughness:1});ym.userData.fin='yard';const pg=new THREE.PlaneGeometry(232,4.6);pg.rotateX(-Math.PI/2);const pm=new THREE.Mesh(pg,ym);pm.position.set(0,LH+.03,LZ);pm.receiveShadow=true;pm.userData.noPhoto=true;G.add(pm)}
 /* 둑길 나무 의자·관방제림 비석 */{const wd=M(0x7a5a3a,{roughness:.8});for(let i=0;i<7;i++){const x=-75+i*25+r()*4;const b=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(1.8,.08,.45),wd);seat.position.y=.45;b.add(seat);for(const s of[-.75,.75]){const l=new THREE.Mesh(new THREE.BoxGeometry(.08,.45,.4),wd);l.position.set(s,.22,0);b.add(l)}b.position.set(x,LH,LZ-2.4);G.add(b)}
  const st=M(0x9a958a,{roughness:.9});const base=new THREE.Mesh(new THREE.BoxGeometry(1.4,.4,.8),st);base.position.set(-42,LH+.2,LZ-2.2);const bi=new THREE.Mesh(new THREE.BoxGeometry(.9,1.7,.28),M(0x6e6a62,{roughness:.6}));bi.position.set(-42,LH+1.25,LZ-2.2);G.add(base,bi);solids.push({cx:-42,cz:LZ-2.2,r:.7,y0:LH,y1:LH+2.2})}
 /* 향교교: 담양천 건너는 다리(둑길 → 죽녹원), 돌 난간·가로등 */const BW=5,BZ0=LZ+2.4,BZ1=RZ1+3,BY0=LH,BY1=.35;const bY=z=>BY0+(BY1-BY0)*Math.min(1,Math.max(0,(z-BZ0)/(BZ1-BZ0)));
 {const L=Math.hypot(BZ1-BZ0,BY0-BY1),ang=Math.atan2(BY0-BY1,BZ1-BZ0);const dm=M(0xb8b0a0,{roughness:.85});const deck=new THREE.Mesh(new THREE.BoxGeometry(BW,.5,L),dm);deck.position.set(0,(BY0+BY1)/2-.25,(BZ0+BZ1)/2);deck.rotation.x=ang;deck.castShadow=deck.receiveShadow=true;G.add(deck);cam.push(deck);
  for(const s of[-1,1]){const rl=new THREE.Mesh(new THREE.BoxGeometry(.25,.9,L),M(0xa8a090,{roughness:.85}));rl.position.set(s*(BW/2-.12),(BY0+BY1)/2+.45,(BZ0+BZ1)/2);rl.rotation.x=ang;rl.castShadow=true;G.add(rl);for(let i=0;i<4;i++){const z=BZ0+3+i*((BZ1-BZ0-6)/3);const lp=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,3.4,8),M(0x3a3a3a,{roughness:.5,metalness:.4}));lp.position.set(s*(BW/2-.12),bY(z)+1.7+.4,z);G.add(lp);const lt=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:0xfff3d0,emissive:0xffe0a0,emissiveIntensity:.4}));lt.position.set(lp.position.x,lp.position.y+1.75,z);G.add(lt)}}
  for(let i=1;i<4;i++){const z=BZ0+i*(BZ1-BZ0)/4;const pi=new THREE.Mesh(new THREE.BoxGeometry(BW*.7,Math.max(.5,bY(z)+2),1.2),M(0x9a9488,{roughness:.9}));pi.position.set(0,(bY(z)-2)/2,z);G.add(pi)}
  solids.push({x0:-BW/2-.1,x1:-BW/2+.3,y0:-3,y1:6,z0:BZ0+.5,z1:BZ1-.5},{x0:BW/2-.3,x1:BW/2+.1,y0:-3,y1:6,z0:BZ0+.5,z1:BZ1-.5})}
 /* 강 건너기 막기: 다리 말고는 물에 못 들어감 */solids.push({x0:-130,x1:-BW/2-.1,y0:-3,y1:1.2,z0:RZ0+.6,z1:RZ1-.6},{x0:BW/2+.1,x1:130,y0:-3,y1:1.2,z0:RZ0+.6,z1:RZ1-.6});
 /* 죽녹원 대숲: 언덕 비탈 왕대 숲(마디 결 대 + 댓잎 가지 판), 굽은 오솔길 둘은 비움 */
 const PX=z=>Math.sin(z*.085)*7,PX2=z=>-34+Math.sin(z*.07+1)*6;const onPath=(x,z)=>(z>RZ1+2&&Math.abs(x-PX(z))<2.4)||(z>40&&Math.abs(x-PX2(z))<2.2)||(Math.abs(z-62)<2.2&&x>-36&&x<4);
 if(!mini){const NT=tex(32,256,(q,w,h)=>{const g=q.createLinearGradient(0,0,w,0);g.addColorStop(0,'#55742e');g.addColorStop(.5,'#89a44e');g.addColorStop(1,'#4a682a');q.fillStyle=g;q.fillRect(0,0,w,h);for(let y=0;y<h;y+=42){q.fillStyle='rgba(40,50,20,.55)';q.fillRect(0,y,w,3);q.fillStyle='rgba(225,232,175,.4)';q.fillRect(0,y+3,w,2)}},[1,3]);const bm=new THREE.MeshStandardMaterial({map:NT,roughness:.55});
  const LT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=256;const q=c.getContext('2d');q.clearRect(0,0,256,256);q.strokeStyle='rgba(70,90,40,.9)';q.lineWidth=2;q.beginPath();q.moveTo(128,250);q.quadraticCurveTo(120,140,128,20);q.stroke();for(let i=0;i<34;i++){const t=.1+r()*.85,y=250-t*230,sd=r()<.5?-1:1,L=34+r()*30,a=sd*(.5+r()*.5);q.save();q.translate(128+(r()-.5)*8,y);q.rotate(a);const v=r();q.fillStyle=v<.5?'#4f742c':v<.8?'#628636':'#3f5e24';q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(L*.5,-5,L,0);q.quadraticCurveTo(L*.5,4,0,0);q.fill();q.restore()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})();
  const lm=new THREE.MeshStandardMaterial({map:LT,alphaTest:.35,side:THREE.DoubleSide,roughness:.85});lm.userData.fin='photo';bm.userData.fin='photo';
  const sg=new THREE.CylinderGeometry(.05,.07,1,6);sg.translate(0,.5,0);const lg=(()=>{const a=new THREE.PlaneGeometry(1.8,1.8),b=a.clone();b.rotateY(Math.PI/2);return mergeGeometries([a,b])})();
  const TOUCH=matchMedia('(pointer:coarse)').matches;const N=TOUCH?1100:2800,LF=9,stem=new THREE.InstancedMesh(sg,bm,N),leaf=new THREE.InstancedMesh(lg,lm,N*LF);const o=new THREE.Object3D();let k=0,kl=0;
  for(let t=0;t<N*4&&k<N;t++){const x=(r()<.8?-58+r()*104:-78+r()*156),z=RZ1+4+r()*62;/* 12/25 실제 대조: 죽녹원은 대가 빽빽 → 오솔길 둘레(x -58~46)에 몰아 심고 수를 늘림, 바닥은 마른 댓잎 깔린 짙은 흙 */if(onPath(x,z))continue;const y=H(x,z);const h=9+r()*5;o.position.set(x,y-.1,z);o.rotation.set((r()-.5)*.12,0,(r()-.5)*.12);o.scale.set(1,h,1);o.updateMatrix();stem.setMatrixAt(k++,o.matrix);for(let j=0;j<LF;j++){const tt=.42+j*.065;const sw=.4+tt*1.1;o.position.set(x+(r()-.5)*sw*1.4,y+h*tt,z+(r()-.5)*sw*1.4);o.rotation.set((r()-.5)*1.1,r()*6,(r()-.5)*1.1);o.scale.setScalar(1.3+r()*1.1);o.updateMatrix();leaf.setMatrixAt(kl++,o.matrix)}if(k%3===0)solids.push({cx:x,cz:z,r:.14,y0:y-1,y1:y+12})}
  stem.count=k;leaf.count=kl;stem.castShadow=!TOUCH;leaf.castShadow=!TOUCH;G.add(stem,leaf);
  /* 대숲 오솔길 바닥: 마른 댓잎 깔린 흙. 12/25 실제 대조: 민 판(나무 판자처럼 보임)·칼로 자른 가장자리 → 짙은 흙에 마른 댓잎 그림, 가장자리는 흙빛으로 스며들게(4줄 꼭짓점 색) */const pc=[];const LVT=tex(256,256,(q,w,h)=>{q.fillStyle="#6e5a3e";q.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=r();q.fillStyle=v<.4?`rgba(${150+r()*50|0},${130+r()*40|0},${80+r()*30|0},.8)`:v<.7?`rgba(${90+r()*30|0},${70+r()*20|0},${45},.7)`:`rgba(${120+r()*40|0},${125+r()*30|0},${70},.6)`;q.save();q.translate(r()*w,r()*h);q.rotate(r()*Math.PI);q.fillRect(-5-r()*4,-.8,10+r()*8,1.6);q.restore()}},[1,1]);LVT.repeat.set(1,1);const pth=new THREE.MeshStandardMaterial({map:LVT,vertexColors:true,roughness:1});pth.userData.fin=null;for(const [fx,z0,z1] of [[PX,RZ1+3,96],[PX2,40,96]]){const pts=[];for(let z=z0;z<=z1;z+=1.5){const x=fx(z);pts.push([x,z])}const pos=[],idx=[],uv=[],col=[];const OF=[-1.9,-1,1,1.9],CL=[.5,.78,.78,.5];pts.forEach(([x,z],i)=>{for(let k=0;k<4;k++){const xx=x+OF[k];const y=H(xx,z)+(k%3===0?.01:.05);pos.push(xx,y,z);uv.push((OF[k]+2.1)/2.2,z/2.2);col.push(CL[k],CL[k]*.97,CL[k]*.92)}if(i){const b=i*4,a=b-4;for(let k=0;k<3;k++)idx.push(a+k,b+k,a+k+1,a+k+1,b+k,b+k+1)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const pm=new THREE.Mesh(g,pth);pm.receiveShadow=true;pm.userData.noPhoto=true;G.add(pm)}}
 /* 볼거리 */
 sp(-48,LZ-2.6,3,'관방제림','홍수를 막으려고 1648년에 쌓은 둑과 그 위에 심은 숲이에요. 300년 넘은 큰 나무들이 둑길을 따라 2km 가까이 줄지어 서 있어요. 천연기념물이에요.');
 {const bg=BIG.find(([x,z])=>x>0&&x<40&&z<LZ)||[18,LZ-3.3];sp(bg[0]+.5,LZ-.6,2.6,'푸조나무 고목','둑에 선 300살 넘은 푸조나무예요. 뿌리가 둑 흙을 꽉 붙잡아 물에 쓸려 가지 않게 해 줘요.')}
 sp(BW/2+2.2,BZ1+2.5,2.8,'향교교','담양천을 건너 죽녹원으로 가는 다리예요. 다리 위에서 보면 둑 위 고목 줄과 강 건너 대숲이 한눈에 들어와요.');
 sp(PX(56)+2.6,56,3,'죽녹원 대숲','하늘을 찌를 듯 곧게 자란 대나무 숲이에요. 바람이 불면 댓잎 스치는 소리가 파도처럼 들려요. 대나무는 하루에 1m 넘게 자라기도 해요.');
 /* 둘레 산 */if(!mini&&!opts.noRing)ringHills(G,{cx:0,cz:20,ax:120,az:110,rise:.4,hmax:40,dir:{x:0,z:1},dirAmp:1.2,seed:29,trees:3200,treeCols:[0x3a5428,0x435c2c,0x4d6232,0x7d9a3c],lo:0x6a7a3c,block:true,solids});
 const baseAt=(x,z)=>(Math.abs(x)<BW/2+.1&&z>BZ0&&z<BZ1)?bY(z):H(x,z);
 const meta={quest:{t:'관방제림·죽녹원 걷기',d:'둑 위 고목 그늘길을 걷고, 다리를 건너 대숲 오솔길까지 가 보세요.',steps:[['관방제림','관방제림'],['고목','푸조나무 고목'],['향교교','향교교'],['대숲','죽녹원 대숲']]},
  title:'담양 관방제림·죽녹원',hint:'홍수를 막으려고 쌓은 둑 위에 300년 넘은 나무들이 줄지어 서 있어요. 둑길을 걷고 다리를 건너 대숲까지 가 보세요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-2.4,sign:{x:-62,z:LZ-2.6,y:LH,lines:['담양 관방제림·죽녹원','천연기념물 둑 숲(1648)','고목 그늘길 · 대숲 오솔길','간추려 지음']}},
  npc:[['carpenter',[[-40,LZ],[-20,LZ],[-20,LZ-1],[-40,LZ-1]]]],bounds:[-110,110,-50,96],level:P=>P.z>RZ1+3?'죽녹원':P.z>BZ0?'향교교':'관방제림',camCap:()=>Infinity,baseAt,
  mini:{S:1.1,ox:0,oz:20,draw(g,X,Z,S){g.fillStyle='#7a9442';g.fillRect(0,0,300,300);g.fillStyle='#55807a';g.fillRect(0,Z(RZ0),300,(RZ1-RZ0)*S);g.fillStyle='#b8a47e';g.fillRect(0,Z(LZ-2.6),300,5.2*S);g.fillStyle='#4a6a2c';g.fillRect(0,Z(RZ1+4),300,62*S);g.fillStyle='#b8b0a0';g.fillRect(X(-BW/2),Z(BZ0),BW*S,(BZ1-BZ0)*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:-66,z:LZ-.6,y:LH,yaw:Math.PI/2},startCam:{p:.12,d:4.2},size:{}},meta)}

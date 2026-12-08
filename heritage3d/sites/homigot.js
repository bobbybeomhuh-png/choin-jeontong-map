/* 포항 호미곶 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   한반도 동쪽 끝 곶(호랑이 꼬리). 해맞이 광장 앞 바다에 솟은 청동 오른손 「상생의 손」(높이 약 8.5m, 손가락 끝에 늘 갈매기), 광장 쪽엔 왼손.
   호미곶 등대(1908년, 흰 팔각 26.4m, 6층, 국가등록문화유산). 바위 결: textures/photo/rock.jpg(Poly Haven CC0). 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export function buildHomigot(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1908);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const TL=new THREE.TextureLoader();const ld=(f,rx,ry)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 /* 땅: 남쪽(+z) 광장·풀밭, z≈0 바위 물가, 북쪽(-z) 바다 */const SH=x=>1.5*Math.sin(x*.05)+.8*Math.sin(x*.13+2);const LANDY=1.2;
 const H=(x,z)=>{const d=z-SH(x);if(d>5)return LANDY;if(d>0)return LANDY*d/5-.6*(1-d/5);return -.6-Math.min(2,-d*.15)};
 {const g=new THREE.PlaneGeometry(260,200,200,150);g.rotateX(-Math.PI/2);g.translate(0,0,40);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);const plaza=Math.abs(x)<26&&z>8&&z<58;if(y<LANDY-.2)c.set('#7a6a5a').offsetHSL(0,0,(r()-.5)*.08);else if(plaza)c.set('#b8b0a2').offsetHSL(0,0,(r()-.5)*.03);else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 광장 돌바닥 줄눈 */{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#a49c8e';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=160+(r()*60|0);q.fillStyle=`rgba(${v},${v-3},${v-8},.45)`;q.fillRect(r()*256,r()*256,2,2)}q.strokeStyle='rgba(90,86,80,.4)';q.lineWidth=2;for(let k=0;k<=256;k+=64){q.beginPath();q.moveTo(k,0);q.lineTo(k,256);q.stroke();q.beginPath();q.moveTo(0,k);q.lineTo(256,k);q.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(13,12.5);t.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(52,50),M(0xd8d2c8,{map:t}));pl.rotation.x=-Math.PI/2;pl.position.set(0,LANDY+.03,33);pl.receiveShadow=true;G.add(pl)}
 /* 바다 */{const sea=new THREE.Mesh(new THREE.PlaneGeometry(4000,3000),M(0x2f5a78,{roughness:.12,metalness:.3}));sea.rotation.x=-Math.PI/2;sea.position.set(0,0,-1490);G.add(sea)}
 /* 물가 난간 + 막이 */{const RM=M(0x8a8478);for(let x=-60;x<=60;x+=2.4){const z=SH(x)+5.4;const p=new THREE.Mesh(new THREE.BoxGeometry(.14,1,.14),RM);p.position.set(x,LANDY+.5,z);G.add(p);solids.push({x0:x-1.3,x1:x+1.3,z0:z-.3,z1:z+.3,y0:-5,y1:6})}
  const pts=[];for(let x=-60;x<=60;x+=2)pts.push(new THREE.Vector3(x,LANDY+.95,SH(x)+5.4));const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.05,5),RM);G.add(tb)}
 /* 물가 바위(사진 결) */const RKM=M(0x8a7e72,{map:ld('rock.jpg',2,2),roughness:.97});
 const rock=(x,y,z,s,sy=1,seed=1)=>{let g=new THREE.IcosahedronGeometry(1,3);g.deleteAttribute('normal');g.deleteAttribute('uv');g=mergeVertices(g);const p=g.attributes.position;for(let k=0;k<p.count;k++){const vx=p.getX(k),vy=p.getY(k),vz=p.getZ(k);const n=1+.22*Math.sin(vx*3+seed)*Math.cos(vz*2.6+seed*.7)+.1*Math.sin(vy*5+seed);p.setXYZ(k,vx*n,vy*n,vz*n)}const uv=[];for(let k=0;k<p.count;k++)uv.push(p.getX(k)*.5+p.getZ(k)*.2,p.getY(k)*.5);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();const m=new THREE.Mesh(g,RKM);m.position.set(x,y,z);m.scale.set(s,s*sy,s);m.castShadow=m.receiveShadow=true;G.add(m);return m};
 for(let x=-80;x<=80;x+=4+r()*4)rock(x,-.5,SH(x)-1-r()*3,1.2+r()*1.6,.75,x);
 /* 상생의 손(오른손, 바다): 청동 */const BR=M(0x4a3e34,{metalness:.55,roughness:.42});const HX=4,HZ=-26;
 const hand=(s,ox,oy,oz,ry,gulls)=>{const g=new THREE.Group();const add=(geo,x,y,z,rz=0,rx=0)=>{const m=new THREE.Mesh(geo,BR);m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=true;g.add(m);cam.push(m);return m};
  add(new THREE.CylinderGeometry(1,1.15,3.4,16),0,1.7,0);/* 손목 */
  const palm=add(new THREE.SphereGeometry(1,20,14),0,4.6,0);palm.scale.set(1.45,1.75,.55);
  const F=[[-1.05,2.3,.26],[-.36,2.75,.08],[.34,2.6,-.1],[1.02,2.05,-.3]];/* 손가락을 부채처럼 벌림(실사) *//* 검지→새끼 */
  const tips=[];for(const[x,L,a]of F){const f=add(new THREE.CapsuleGeometry(.3,L,6,12),x,6.1+L/2,.05,a,-.08);tips.push([x-Math.sin(a)*(L/2+.3),6.1+L+.3,.0])}
  add(new THREE.CapsuleGeometry(.36,1.8,6,12),-1.65,4.3,.15,.8,.1);/* 엄지 */
  if(gulls){const GM=M(0xf4f2ee,{roughness:.7}),WM=M(0x8a8e94,{roughness:.7});for(const i of gulls){const[x,y,z]=tips[i];const b=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),GM);b.scale.set(.7,.8,1.5);b.position.set(x,y+.1,z);g.add(b);const w=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),WM);w.scale.set(.9,.35,1.3);w.position.set(x,y+.2,z-.05);g.add(w);const h=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),GM);h.position.set(x,y+.32,z+.3);g.add(h)}}
  g.scale.setScalar(s);g.position.set(ox,oy,oz);g.rotation.y=ry;G.add(g);return g};
 hand(1.25,HX,-1.6,HZ,0,[0,1,3]);rock(HX,-.9,HZ,2.4,.35,7);rock(HX+3,-.8,HZ+1.5,1.4,.5,9);
 /* 왼손(광장, 바다 쪽 손과 마주봄) */hand(.62,-14,LANDY-.4,30,Math.PI,null);{const b=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.6,.5,20),M(0x9a948a));b.position.set(-14,LANDY+.2,30);G.add(b);solids.push({cx:-14,cz:30,r:1.6,y0:-1,y1:8})}
 /* 호미곶 등대: 흰 팔각 26.4m, 위로 갈수록 가늘게, 꼭대기 등롱 */const LX=34,LZ=22;{const WM=M(0xf4f2ec,{roughness:.55});const t=new THREE.Mesh(new THREE.CylinderGeometry(2,2.9,24,8),WM);t.position.set(LX,LANDY+12,LZ);t.castShadow=true;G.add(t);cam.push(t);
  const DM=M(0x3a3e44,{roughness:.6});for(let f=1;f<6;f++){const y=LANDY+f*4;const rr=2.9-(2.9-2)*f*4/24;for(const a of[0,Math.PI]){const w=new THREE.Mesh(new THREE.BoxGeometry(.45,.8,.1),DM);w.position.set(LX+Math.sin(a+Math.PI/8)*(rr*.92),y,LZ+Math.cos(a+Math.PI/8)*(rr*.92));w.rotation.y=a+Math.PI/8;G.add(w)}}
  const door=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.3,.2),M(0x5a3a28));door.position.set(LX,LANDY+1.15,LZ+2.75);G.add(door);
  const gal=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.2,.4,8),WM);gal.position.set(LX,LANDY+24.2,LZ);G.add(gal);
  const rl=new THREE.Mesh(new THREE.CylinderGeometry(2.55,2.55,.9,8,1,true),M(0x2e3236,{wireframe:false,transparent:true,opacity:.55,side:THREE.DoubleSide}));rl.position.set(LX,LANDY+24.85,LZ);G.add(rl);
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,1.8,8),M(0xcfe4ea,{roughness:.1,metalness:.3,transparent:true,opacity:.8}));glass.position.set(LX,LANDY+25.3,LZ);G.add(glass);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(1.45,16,8,0,Math.PI*2,0,Math.PI/2),M(0x9a2a22,{roughness:.5}));cap.position.set(LX,LANDY+26.2,LZ);G.add(cap);
  solids.push({cx:LX,cz:LZ,r:3.1,y0:-1,y1:30})}
 /* 광장 가 나무(가장자리만) */if(!mini){try{plantBroad(G,[[44,0,44,1,4.5,0x5e7a34],[-40,0,48,1,4.8,0x56702e],[-46,0,20,1,4.2,0x5e7a34],[50,0,8,.9,4,0x56702e]],{solids})}catch(e){}}
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(4,SH(4)+8,2.8,'상생의 손','바다에서 솟은 청동 손이에요.');
 sp(-10,34,2.4,'왼손','바다의 오른손과 마주 보는 손이에요.');
 sp(LX-5,LZ+3,2.4,'호미곶 등대','1908년에 세운 흰 팔각 등대예요.');
 sp(16,48,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개껍데기',h:'바닷가 사람들이 먹던 조개 껍데기예요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.07,10,6,0,Math.PI*2,0,Math.PI/2),M(0xe8dcc8));c.scale.y=.4;g.add(c)})},
  {n:'그물추',h:'그물을 가라앉히던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.05,.03,6,12),M(0x8a7a6a)))})},
  {n:'등대 유리 조각',h:'옛 등롱의 두꺼운 유리 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.12,.02,.08),M(0xcfe4ea,{roughness:.1,transparent:true,opacity:.8})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__HMDIG=()=>{window.__DETECT&&window.__DETECT({key:'homigot_dig',title:'호미곶 발굴 탐지',emoji:'⛏️',bg:'#1e2630',count:4,TL:150,cand:[[16,48],[24,54],[-22,52],[-30,40],[30,40],[-6,56]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'호미곶은 한반도에서 해가 가장 먼저 뜨는 곳 가운데 하나예요.'})};
 const meta={quest:{t:'호미곶 둘러보기',d:'두 손과 등대까지.',steps:[['상생의 손','상생의 손'],['왼손','왼손'],['호미곶 등대','호미곶 등대']]},
  title:'포항 호미곶',hint:'바다에서 솟은 상생의 손을 보러 가요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true,groundY:-6,sign:{x:8,z:62,lines:['포항 호미곶','상생의 손과 호미곶 등대']}},
  npc:[['science',[[-4,62],[-2,62],[-2,66],[-4,66]]]],bounds:[-70,70,-10,90],level:()=>'호미곶',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>Math.max(H(x,z),0),
  mini:{S:1.6,ox:0,oz:30,draw(g,X,Z,S){g.fillStyle='#2f5a78';g.fillRect(0,0,300,300);g.fillStyle='#6e8a44';g.fillRect(0,Z(4),300,300);g.fillStyle='#b8b0a2';g.fillRect(X(-26),Z(8),52*S,50*S);g.fillStyle='#4a3e34';g.beginPath();g.arc(X(HX),Z(HZ),3*S,0,7);g.fill();g.fillStyle='#f4f2ec';g.beginPath();g.arc(X(LX),Z(LZ),3*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:68,yaw:Math.PI},size:{}},meta)}

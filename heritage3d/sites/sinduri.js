/* 태안 신두리 해안사구 마당(2026-12-09 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   우리나라에서 가장 큰 해안 모래 언덕(천연기념물, 길이 약 3.4km·폭 0.5~1.3km). 바닷바람이 모래를 날라 쌓은 언덕이 물결처럼 이어지고,
   통보리사초·갯그령 같은 모래 풀과 해당화가 자람. 언덕을 망가뜨리지 않게 나무 데크 길로만 걸음. 뒤로는 해송 숲, 앞은 넓은 모래 해변과 서해.
   놀이(새 방식): 바람 자국 찾기 — 모래 위 물결무늬(연흔)를 찾아 사진 찍기. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {tamePineRoots} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildSinduri(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(4310);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const TL=new THREE.TextureLoader();const ld=(f,rx,ry)=>{const t=TL.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 /* 땅: 바다(-z) → 해변 → 물결 같은 모래 언덕 → 해송 숲(+z) */const SZ=-70;
 const dune=(x,z)=>{if(z<-28||z>70)return 0;const e=Math.min(1,(z+28)/14)*Math.min(1,(70-z)/18);const n=6.5*Math.pow(Math.max(0,Math.sin(x*.045+z*.02)*.5+Math.sin(x*.017-z*.055+1)*.5+.25),1.6)+2.2*Math.sin(x*.11+z*.07)*.5+1.8;return Math.max(0,n*e)};
 const H=(x,z)=>{if(z<SZ)return -1.6;if(z<-28)return -1.4+1.4*(z-SZ)/(-28-SZ);return dune(x,z)+(z>70?Math.min(2,(z-70)*.04):0)};
 {const g=new THREE.PlaneGeometry(300,300,220,220);g.rotateX(-Math.PI/2);g.translate(0,0,10);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);if(z>74)c.set('#7a8a4a').offsetHSL(0,0,(r()-.5)*.05);else if(z<-30)c.set(z<SZ+6?'#a49a82':'#cfbf9a').offsetHSL(0,0,(r()-.5)*.03);else{const gr=Math.max(0,Math.min(1,(z-10)/40))*(.5+.5*Math.sin(x*.3+z*.21));c.set('#d2c29c').lerp(new THREE.Color('#8e9a5a'),gr*.85).offsetHSL(0,0,(r()-.5)*.04)}col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 서해 */{const w=new THREE.Mesh(new THREE.PlaneGeometry(1800,900),M(0x4a7282,{roughness:.1,metalness:.3,transparent:true,opacity:.92}));w.rotation.x=-Math.PI/2;w.position.set(0,-.9,SZ-430);G.add(w);const fm=new THREE.Mesh(new THREE.PlaneGeometry(1800,4),new THREE.MeshBasicMaterial({color:0xf0f4f2,transparent:true,opacity:.28,depthWrite:false}));fm.rotation.x=-Math.PI/2;fm.position.set(0,-.86,-48);G.add(fm);window.__SDFOAM=fm}
 /* 모래 풀(통보리사초·갯그령) 덤불 */if(!mini){const N=42000;const bg=new THREE.ConeGeometry(.08,.62,3);bg.translate(0,.27,0);const im=new THREE.InstancedMesh(bg,M(0xffffff,{roughness:1}),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let n=0;
  for(let t=0;t<N*4&&n<N;t++){const cx=-140+r()*280,cz=-18+r()*88;if(Math.abs(cx)<3)continue;const k=Math.max(0,Math.min(1,(cz+6)/40));if(r()>k*.95+.1)continue;const cr=.8+r()*1.8;for(let j=0;j<16&&n<N;j++){const x=cx+(r()-.5)*cr,z=cz+(r()-.5)*cr;q.setFromEuler(new THREE.Euler((r()-.5)*.8,r()*6,(r()-.5)*.8));m4.compose(new THREE.Vector3(x,H(x,z)-.05,z),q,new THREE.Vector3(1,.7+r()*.7,1));im.setMatrixAt(n,m4);c.set(r()<.6?'#86964e':'#b0a870').offsetHSL(0,0,(r()-.5)*.06);im.setColorAt(n,c);n++}}im.count=n;G.add(im)
  /* 해당화(분홍 꽃 덤불) */const fg=new THREE.IcosahedronGeometry(.32,0);const fi=new THREE.InstancedMesh(fg,M(0x4e6a34,{roughness:1}),220),pi=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,6,4),M(0xd8487a,{roughness:.7}),660);let f=0,pk=0;for(let t=0;t<2000&&f<220;t++){const x=-130+r()*260,z=20+r()*48;if(Math.abs(x)<3)continue;m4.compose(new THREE.Vector3(x,H(x,z)+.18,z),q.identity(),new THREE.Vector3(1+r()*.6,.7,1+r()*.6));fi.setMatrixAt(f++,m4);for(let j=0;j<3;j++){m4.makeTranslation(x+(r()-.5)*.6,H(x,z)+.35+r()*.15,z+(r()-.5)*.6);pi.setMatrixAt(pk++,m4)}}fi.count=f;pi.count=pk;G.add(fi);G.add(pi)}
 /* 나무 데크 길: 숲에서 언덕을 넘어 해변까지 */const DW=2.4;const DZ0=-24,DZ1=78;const deckY=z=>Math.max(H(-1.2,z),H(0,z),H(1.2,z))+.55;{const WD=M(0x8a6a48,{roughness:.85}),RL=M(0x6a4e34);
  for(let z=DZ0;z<DZ1;z+=2){const y0=deckY(z),y1=deckY(z+2);const b=new THREE.Mesh(new THREE.BoxGeometry(DW,.12,2.05),WD);b.position.set(0,(y0+y1)/2,z+1);b.rotation.x=-Math.atan2(y1-y0,2);b.receiveShadow=true;G.add(b);cam.push(b);
   for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.09,.9,.09),RL);p.position.set(sx*(DW/2-.05),y0+.45,z);G.add(p);const t=new THREE.Mesh(new THREE.BoxGeometry(.07,.07,2.05),RL);t.position.set(sx*(DW/2-.05),(y0+y1)/2+.88,z+1);t.rotation.x=-Math.atan2(y1-y0,2);G.add(t)}
   const leg=new THREE.Mesh(new THREE.BoxGeometry(DW-.2,Math.max(.1,y0-H(0,z)),.12),RL);leg.position.set(0,(y0+H(0,z))/2-.05,z);G.add(leg)}
  /* 데크 양 옆 난간 막이(언덕으로 내려가지 못하게, 끝은 열림) */for(let z=DZ0+2;z<DZ1-4;z+=1.6)for(const sx of[-1,1]){if(sx>0&&Math.abs(z-30)<3.2)continue;solids.push({x0:sx*(DW/2)-.15,x1:sx*(DW/2)+.15,z0:z-.85,z1:z+.85,y0:-5,y1:30})}
  /* 전망 쉼터(언덕 꼭대기) */const VZ=30;const vy=deckY(VZ);const vp=new THREE.Mesh(new THREE.BoxGeometry(7,.14,5),WD);vp.position.set(4.6,vy,VZ);G.add(vp);cam.push(vp)}
 /* 모래 막이: 사구로 들어가지 않게 데크 밖 뭍(z -24..72)은 막고, 해변과 숲만 열어 둠 */const inDeck=(x,z)=>Math.abs(x)<DW/2&&z>DZ0-1&&z<DZ1;const inView=(x,z)=>x>1&&x<8.1&&Math.abs(z-30)<2.5;
 /* 바람 자국(연흔) 놀이: 해변 모래 위 물결무늬 */const RX=-14,RZ=-36;{const c=document.createElement('canvas');c.width=256;c.height=256;const q=c.getContext('2d');q.clearRect(0,0,256,256);for(let i=0;i<22;i++){q.strokeStyle=`rgba(120,100,70,${.35+.15*Math.sin(i)})`;q.lineWidth=3;q.beginPath();for(let x=0;x<=256;x+=8){const y=i*12+4*Math.sin(x*.06+i*.7);x?q.lineTo(x,y):q.moveTo(x,y)}q.stroke()}const t=new THREE.CanvasTexture(c);const rp=new THREE.Mesh(new THREE.CircleGeometry(5,32),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));rp.rotation.x=-Math.PI/2;rp.position.set(RX,H(RX,RZ)+.04,RZ);G.add(rp)}
 window.__SDRIPPLE=()=>{let P,C;try{P=window.__H3.P;C=window.__H3.ctx()}catch(e){}if(!P||!C)return;if(Math.hypot(P.x-RX,P.z-RZ)<7){C.say('찰칵! 바람이 그린 모래 물결이에요.',4);C.done('sinduri_ripple',100,'바람 자국');return true}C.say('해변 모래 위 물결무늬를 찾아봐요.',3);return false};
 /* 해송 숲(뒤) */if(!mini){new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=false;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());let k=0;for(let i=0;i<500&&k<70;i++){const x=-140+r()*280,z=80+r()*70;if(Math.abs(x)<8&&z<100)continue;const o=src.clone();const h=8+r()*5,sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=r()*6;G.add(o);k++}},undefined,()=>{})}
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 spots.push({x:4.6,y:deckY(30),z:30,r:2.6,t:'모래 언덕',h:'바닷바람이 모래를 날라 쌓은 언덕이에요.'});
 spots.push({x:0,y:deckY(52),z:52,r:2.2,t:'해당화',h:'모래 언덕에 피는 분홍 꽃이에요.'});
 sp(RX+4,RZ+2,2.6,'바람 자국','바람이 모래 위에 그린 물결무늬예요.');
 sp(-24,96,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'조개껍데기',h:'모래에 묻힌 조개껍데기예요.',mk:mk(g=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.06,10,6,0,Math.PI),M(0xe8d8c8));s.scale.y=.3;g.add(s)})},
  {n:'그물추',h:'고기잡이 그물에 달던 돌추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.04,.02,6,12),M(0x7a7266)))})},
  {n:'청자 조각',h:'바다로 실어 나르던 청자 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.08,.05,12,1,true,0,2),M(0x8aa89a,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__SDRDIG=()=>{window.__DETECT&&window.__DETECT({key:'sinduri_dig',title:'신두리 발굴 탐지',emoji:'⛏️',bg:'#2a2620',count:4,TL:150,cand:[[-24,96],[-34,100],[-16,104],[-40,92],[24,96],[34,104]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'신두리 모래 언덕은 바람이 만든 땅이에요.'})};
 const meta={quest:{t:'모래 언덕 넘기',d:'데크 길로 해변까지.',steps:[['해당화','해당화'],['모래 언덕','모래 언덕'],['바람 자국','바람 자국']]},
  title:'태안 신두리 해안사구',hint:'나무 데크 길로 모래 언덕을 넘어 해변까지 가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-8,noGrass:true,sign:{x:5,z:96,lines:['태안 신두리 해안사구','바람이 만든 모래 언덕']}},
  npc:[['science',[[-4,96],[-2,96],[-2,100],[-4,100]]]],bounds:[-90,90,-60,116],level:()=>'신두리',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{if(inDeck(x,z))return deckY(Math.min(DZ1-.1,Math.max(DZ0,z)))+.06;if(inView(x,z))return deckY(30)+.07;return H(x,z)},
  mini:{S:1.3,ox:0,oz:20,draw(g,X,Z,S){g.fillStyle='#e4d6b4';g.fillRect(0,0,300,300);g.fillStyle='#4a7282';g.fillRect(0,0,300,Z(SZ));g.fillStyle='#7a8a4a';g.fillRect(0,Z(74),300,300);g.fillStyle='#8a6a48';g.fillRect(X(-1.2),Z(DZ0),2.4*S,(DZ1-DZ0)*S)}}};
 /* 사구 보호: 데크 밖 모래 언덕 띠(z -20..72) 막기 — 큰 막이를 데크 양쪽에 */solids.push({x0:-160,x1:-DW/2-.2,z0:-20,z1:72,y0:-5,y1:40},{x0:DW/2+.2,x1:160,z0:-20,z1:27.4,y0:-5,y1:40},{x0:8.2,x1:160,z0:27.4,z1:32.6,y0:-5,y1:40},{x0:DW/2+.2,x1:160,z0:32.6,z1:72,y0:-5,y1:40});
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:104,yaw:Math.PI},size:{}},meta)}

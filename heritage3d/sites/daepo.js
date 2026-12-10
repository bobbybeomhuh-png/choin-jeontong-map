/* 서귀포 대포 주상절리대 마당(2026-12-09 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   용암이 바닷가에서 빠르게 식으며 육각·오각 돌기둥으로 갈라진 해안(천연기념물). 해안을 따라 약 1km, 기둥 높이 약 20~30m.
   절벽 위 나무 전망 데크에서 내려다봄. 앞쪽 기둥은 계단처럼 낮아지며 바다에 잠기고, 파도가 부딪혀 물보라가 일어남.
   놀이(새 방식): 물보라 사진 찍기 — 큰 파도가 부서지는 순간에 단추를 누름. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
export function buildDaepo(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1949);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const SEA=-22,LX=150;/* 해안선 z=0, 뭍은 +z, 바다는 -z */
 /* 뭍(위가 y=0) */const LH=(x,z)=>z>70?(z-70)*.12:0;{const g=new THREE.PlaneGeometry(360,200,120,60);g.rotateX(-Math.PI/2);g.translate(0,0,100);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,LH(x,z));c.set(z<4?'#5e6a3a':'#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 바다 */const WM=M(0x2e5e72,{roughness:.1,metalness:.3,transparent:true,opacity:.94});{const w=new THREE.Mesh(new THREE.PlaneGeometry(1600,900),WM);w.rotation.x=-Math.PI/2;w.position.set(0,SEA,-450);G.add(w);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1600,900),M(0x1e3a44));fl.rotation.x=-Math.PI/2;fl.position.set(0,SEA-6,-450);G.add(fl)}
 /* 주상절리: 육각 기둥(위가 평평, 뒤에서 앞으로 계단처럼 낮아짐) */const cols=[];{const S=1.55,R=.86;const rowZ=S*.866;
  for(let row=0;row<16;row++){const z=-.6-row*rowZ;for(let i=0;;i++){const x=-LX+i*S+(row%2)*S/2;if(x>LX)break;
   const bay=Math.sin(x*.045)*3+Math.sin(x*.13)*1.2;/* 들쭉날쭉한 해안 */const dz=-z+bay;if(dz<0)continue;
   let top=-1-Math.round(Math.pow(dz,1.3)*(1.1+.35*Math.sin(x*.07))/1.4)*1.4-r()*1.1;if(row===0)top=-.9-r()*.5;if(top<SEA+.6)top=SEA+.6-r()*2;if(r()<.05)top-=2;
   cols.push([x+(r()-.5)*.08,z-bay*0,top])}}
  const geo=new THREE.CylinderGeometry(R,R,1,6,1);geo.translate(0,-.5,0);/* 12/10: 매끈한 회색 막대 → 현무암 결(세로 갈라짐·얼룩·누런 풍화·아래 젖은 띠) */const BC=document.createElement('canvas');BC.width=256;BC.height=512;{const q=BC.getContext('2d');const rr=mulb(4410);q.fillStyle='#8a8680';q.fillRect(0,0,256,512);for(let i=0;i<900;i++){const v=110+(rr()*70|0);q.fillStyle=`rgba(${v},${v-4},${v-10},.35)`;q.fillRect(rr()*256,rr()*512,1+rr()*3,6+rr()*40)}for(let i=0;i<40;i++){q.fillStyle=`rgba(${150+(rr()*40|0)},${120+(rr()*30|0)},${80},.18)`;q.beginPath();q.ellipse(rr()*256,rr()*512,8+rr()*30,20+rr()*60,0,0,6.28);q.fill()}for(let k=0;k<6;k++){const x=rr()*256;q.strokeStyle='rgba(30,28,26,.55)';q.lineWidth=1+rr();q.beginPath();q.moveTo(x,0);for(let y=0;y<512;y+=16)q.lineTo(x+(rr()-.5)*4,y);q.stroke()}const g=q.createLinearGradient(0,512,0,330);g.addColorStop(0,'rgba(20,24,24,.75)');g.addColorStop(1,'rgba(20,24,24,0)');q.fillStyle=g;q.fillRect(0,330,256,182)}const BT=new THREE.CanvasTexture(BC);BT.colorSpace=THREE.SRGBColorSpace;BT.anisotropy=8;const mat=new THREE.MeshStandardMaterial({map:BT,roughness:.9,flatShading:true});const im=new THREE.InstancedMesh(geo,mat,cols.length);const m4=new THREE.Matrix4(),c=new THREE.Color();
  cols.forEach(([x,z,top],i)=>{const h=top-(SEA-6);m4.compose(new THREE.Vector3(x,top,z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),(r()-.5)*.25),new THREE.Vector3(1,h,1));im.setMatrixAt(i,m4);c.set(r()<.5?'#7a7672':'#8a847c').offsetHSL(0,0,(r()-.5)*.08);im.setColorAt(i,c)});
  im.castShadow=im.receiveShadow=true;G.add(im);cam.push(im);
  /* 기둥 윗면 마디(어두운 테) */const capG=new THREE.CylinderGeometry(R*.94,R*.94,.05,6);const capI=new THREE.InstancedMesh(capG,M(0x5a5650,{roughness:1}),cols.length);cols.forEach(([x,z,top],i)=>{m4.makeTranslation(x,top+.03,z);capI.setMatrixAt(i,m4)});G.add(capI)}
 /* 절벽 위 막이(난간 따라) */for(let x=-LX;x<=LX;x+=2)if(Math.abs(x)>6.2)solids.push({x0:x-1.1,x1:x+1.1,z0:-.4,z1:.8,y0:-40,y1:3});
 /* 전망 데크: 해안 따라 걷는 나무 길 + 앞으로 튀어나온 전망대 */const WD=M(0x8a6a48,{roughness:.8}),RL=M(0x6a4e34);const DY=.35;
 {const d=new THREE.Mesh(new THREE.BoxGeometry(90,.2,3),WD);d.position.set(0,DY-.1,3);d.receiveShadow=true;G.add(d);
  const pl=new THREE.Mesh(new THREE.BoxGeometry(10,.2,5),WD);pl.position.set(0,DY-.1,-1.4);G.add(pl);cam.push(pl);
  const rail=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0);const t=new THREE.Mesh(new THREE.BoxGeometry(L,.1,.1),RL);t.position.set((x0+x1)/2,DY+1.05,(z0+z1)/2);t.rotation.y=-Math.atan2(z1-z0,x1-x0);G.add(t);const n=Math.ceil(L/2);for(let i=0;i<=n;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,1.05,.1),RL);p.position.set(x0+(x1-x0)*i/n,DY+.5,z0+(z1-z0)*i/n);G.add(p)}solids.push({x0:Math.min(x0,x1)-.15,x1:Math.max(x0,x1)+.15,z0:Math.min(z0,z1)-.15,z1:Math.max(z0,z1)+.15,y0:-5,y1:3})};
  rail(-45,1.5,-5,1.5);rail(5,1.5,45,1.5);rail(-5,1.5,-5,-3.9);rail(5,1.5,5,-3.9);rail(-5,-3.9,5,-3.9)}
 /* 물보라: 기둥 밑에서 주기적으로 솟음 */const SP=[];const spM=new THREE.MeshBasicMaterial({color:0xf4f8f8,transparent:true,opacity:0,depthWrite:false});
 for(const sx of[-14,-2,9,22]){const g=new THREE.Group();for(let i=0;i<70;i++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.18+r()*.4,0),spM);s.userData.b=[(r()-.5)*6,r()*1.5,(r()-.5)*2.5];s.userData.v=[(r()-.5)*5,4+r()*12,(r()-.5)*2.5];g.add(s)}g.position.set(sx,SEA+.5,-26+Math.sin(sx*.045)*3);G.add(g);SP.push(g)}
 const foam=new THREE.Mesh(new THREE.PlaneGeometry(2*LX,6),new THREE.MeshBasicMaterial({color:0xe8f0f0,transparent:true,opacity:.35,depthWrite:false}));foam.rotation.x=-Math.PI/2;foam.position.set(0,SEA+.05,-27);foam.visible=false;
 let wt=0,big=0;const PER=5;
 const tick=(P,dt)=>{dt=dt||.016;wt+=dt;const ph=(wt%PER)/PER;big=ph>.0&&ph<.22?1:0;const k=ph<.22?ph/.22:0;spM.opacity=ph<.22?.7*Math.sin(Math.PI*k):0;
  SP.forEach((g,j)=>{g.children.forEach(s=>{const v=s.userData.v;const b=s.userData.b;s.position.set(b[0]+v[0]*k,b[1]+v[1]*k*(1.6-k),b[2]+v[2]*k);s.scale.setScalar(.5+k*1.3)})})};
 window.__DPPHOTO=()=>{let C;try{C=window.__H3.ctx()}catch(e){}if(!C)return;if(big){C.say('찰칵! 물보라가 딱 찍혔어요.',4);C.done('daepo_photo',100,'물보라 사진');return true}else C.say('파도가 부서질 때 눌러요. 조금만 기다려요!',2.5);return false};
 /* 뭍: 야자·나무·돌하르방 */if(!mini){try{plantBroad(G,[[-30,0,22,1,4.2,0x56702e],[34,0,20,1,4.4,0x5e7a34],[-60,0,14,1,4.6,0x56702e],[62,0,16,.9,4.2,0x5e7a34],[-14,0,52,1,4.8,0x56702e]],{solids})}catch(e){}}
 {const HM=M(0x4a4846,{roughness:1});for(const[x,z]of[[-7,9],[7,9]]){const h=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,1.4,10),HM);b.position.y=.7;h.add(b);const hd=new THREE.Mesh(new THREE.SphereGeometry(.42,12,10),HM);hd.scale.y=1.2;hd.position.y=1.75;h.add(hd);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.34,.44,.32,12),HM);hat.position.y=2.25;h.add(hat);h.position.set(x,0,z);G.add(h);solids.push({cx:x,cz:z,r:.6,y0:-1,y1:3})}}
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,-.5,2.6,'전망대','용암이 식으며 갈라진 육각 돌기둥이에요.');
 sp(-24,3.2,2.4,'물보라','파도가 기둥에 부딪혀 하얗게 부서져요.');
 sp(0,8,2.2,'돌하르방','제주 마을을 지키던 돌 할아버지예요.');
 sp(30,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'현무암 조각',h:'구멍 송송 뚫린 제주 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.06,0),M(0x3a3836)))})},
  {n:'테왁 조각',h:'해녀가 물에 띄우던 박 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.06,10,8,0,6.28,0,1.4),M(0xd8a050)))})},
  {n:'빗창',h:'해녀가 전복 따던 쇠 도구예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.14,.012,.03),M(0x6a6a66,{metalness:.6})))})},
  {n:'소라 껍데기',h:'바닷가에서 줍던 소라 껍데기예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.05,.1,8),M(0xc8a890)))})}];
 window.__DPDIG=()=>{window.__DETECT&&window.__DETECT({key:'daepo_dig',title:'대포 해안 발굴 탐지',emoji:'⛏️',bg:'#1e2628',count:4,TL:150,cand:[[30,34],[38,28],[22,40],[44,40],[-30,34],[-40,30]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'주상절리는 용암이 식으며 생긴 돌기둥이에요.'})};
 const meta={quest:{t:'주상절리 보기',d:'전망대에서 돌기둥과 물보라를.',steps:[['전망대','전망대'],['물보라','물보라'],['돌하르방','돌하르방']]},
  title:'서귀포 대포 주상절리',hint:'전망대 끝으로 가서 아래 돌기둥을 내려다봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-60,noGrass:true,sign:{x:8,z:46,lines:['서귀포 대포 주상절리','용암이 만든 육각 돌기둥']}},
  npc:[['science',[[-4,46],[-2,46],[-2,50],[-4,50]]]],bounds:[-70,70,-4,70],level:()=>'주상절리',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>{if(Math.abs(x)<45&&z>1.4&&z<4.6)return DY;if(Math.abs(x)<5&&z<1.6)return DY;return LH(x,z)},
  mini:{S:2,ox:0,oz:20,draw(g,X,Z,S){g.fillStyle='#2e5e72';g.fillRect(0,0,300,300);g.fillStyle='#6e8a44';g.fillRect(0,Z(0),300,300);g.fillStyle='#3c3a38';g.fillRect(0,Z(-22),300,22*S);g.fillStyle='#8a6a48';g.fillRect(X(-45),Z(1.5),90*S,3*S);g.fillRect(X(-5),Z(-3.9),10*S,5.4*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:3,z:4,yaw:2.16},tick:(()=>{let n=0;return()=>{if(n<40){n++;if(n===40)try{window.__H3.cam(5.3,.55,11)}catch(e){}}}})(),size:{}},meta)}

/* 청주 야행 축제 볼거리 (2026-12-26 23시 새로, 허범 「웹 돌아다닐 때 볼 게 많게, 진짜 행사같이 화려하고 재미있게」)
   ① 공원·철당간 하늘 불꽃놀이  ② 공원에서 천천히 떠오르는 풍등  ③ 무심천 물 위 유등
   밤에만 보임. 모두 noBatch(엔진 합치기에서 빠짐), 점(Points)·인스턴스로 그려 그리기 횟수 몇 번만 늚. */
import * as THREE from 'three';
const glowTex=(()=>{let t=null;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');const g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.85)');g.addColorStop(.45,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,64,64);t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}})();
export function festFX(G,o={}){
 const F=new THREE.Group();F.userData.noBatch=true;F.name='festFX';G.add(F);let rs=20271;const r=()=>{rs=(rs*16807)%2147483647;return rs/2147483647};
 /* ---------- ① 불꽃놀이: 한 번에 최대 5발, 한 발 200알 ---------- */
 const NB=8,NP=260,N=NB*NP;const pos=new Float32Array(N*3),col=new Float32Array(N*3),vel=new Float32Array(N*3),life=new Float32Array(N),l0=new Float32Array(N),base=new Float32Array(N*3);pos.fill(-9999);
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));pg.setAttribute('color',new THREE.BufferAttribute(col,3));pg.boundingSphere=new THREE.Sphere(new THREE.Vector3(60,60,0),400);
 const pm=new THREE.PointsMaterial({size:o.touch?5:4.2,map:glowTex(),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,sizeAttenuation:true,toneMapped:false});
 const pts=new THREE.Points(pg,pm);pts.frustumCulled=false;F.add(pts);
 /* 하늘을 잠깐 밝히는 빛(불 없이 큰 점 하나) */const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffd8a0,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false}));fl.scale.setScalar(160);F.add(fl);let flA=0;
 /* 색: 금·주홍·옥빛·흰빛·연분홍(단청과 청사초롱 빛깔에 맞춤) */const PAL=[[1,.78,.35],[1,.35,.2],[.35,1,.75],[1,.95,.85],[1,.55,.7],[.45,.65,1]];
 const B=[];for(let b=0;b<NB;b++)B.push({st:0,t:0});/* st 0 쉼, 1 올라감, 2 터짐 */
 const SITES=o.sites||[[10,-20],[60,-40],[147,-60],[147,20],[100,-90],[-30,-40],[147,100]];
 let nextT=2,shots=0;
 const launch=(at)=>{const b=B.findIndex(x=>x.st===0);if(b<0)return;const s=at||SITES[(r()*SITES.length)|0];const X=s[0]+(r()-.5)*30,Z=s[1]+(r()-.5)*30;const bb=B[b];bb.st=1;bb.t=0;bb.x=X;bb.z=Z;bb.y=2;bb.vy=55+r()*10;bb.top=72+r()*30;bb.kind=(r()*4)|0;bb.c1=PAL[(r()*PAL.length)|0];bb.c2=PAL[(r()*PAL.length)|0];
  /* 올라가는 꼬리: 첫 알 하나만 씀 */const i=b*NP;pos[i*3]=X;pos[i*3+1]=2;pos[i*3+2]=Z;col.set([1,.8,.5],i*3);for(let k=1;k<NP;k++){pos[(i+k)*3+1]=-9999;life[i+k]=0}};
 const burst=bb=>{const b=B.indexOf(bb),i0=b*NP;bb.st=2;bb.t=0;const sp=bb.kind===2?18:27+r()*9;flA=1;fl.position.set(bb.x,bb.y,bb.z);fl.material.color.setRGB(bb.c1[0],bb.c1[1],bb.c1[2]);
  for(let k=0;k<NP;k++){const i=i0+k;let vx,vy,vz;if(bb.kind===1){/* 고리 */const a=k/NP*Math.PI*2;vx=Math.cos(a);vy=Math.sin(a)*.25+(r()-.5)*.08;vz=Math.sin(a);}else{const u=r()*2-1,a=r()*Math.PI*2,s=Math.sqrt(1-u*u);vx=s*Math.cos(a);vy=u;vz=s*Math.sin(a)}const m=sp*(bb.kind===1?1:.75+r()*.35);
   vel[i*3]=vx*m;vel[i*3+1]=vy*m+(bb.kind===2?4:0);vel[i*3+2]=vz*m;pos[i*3]=bb.x;pos[i*3+1]=bb.y;pos[i*3+2]=bb.z;const c=(bb.kind===3&&k%2)?bb.c2:bb.c1;base.set(c,i*3);const L=bb.kind===2?3.6+r()*1.2:1.9+r()*.9;life[i]=L;l0[i]=L}};
 let FIN=false;const fwTick=(d,on)=>{if(on){nextT-=d;if(nextT<=0){launch();shots++;if(FIN)nextT=.14;else{/* 가끔 두세 발 한꺼번에 *//* 보통 0.9~2초에 한 발, 12발마다 대여섯 발 한꺼번에(피날레) */const fin=shots%12;nextT=o.fwtest?.2:(fin>=7)?.18:.9+r()*1.1;}}}
  for(let b=0;b<NB;b++){const bb=B[b],i0=b*NP;if(bb.st===1){bb.t+=d;bb.y+=bb.vy*d;bb.vy=Math.max(8,bb.vy-12*d);pos[i0*3+1]=bb.y;pos[i0*3]=bb.x+Math.sin(bb.t*9)*.15;if(bb.y>=bb.top)burst(bb)}
   else if(bb.st===2){bb.t+=d;let alive=0;const g=bb.kind===2?5:7,drag=Math.pow(bb.kind===2?.35:.25,d);for(let k=0;k<NP;k++){const i=i0+k;if(life[i]<=0){col[i*3]=col[i*3+1]=col[i*3+2]=0;continue}alive++;life[i]-=d;vel[i*3]*=drag;vel[i*3+1]=vel[i*3+1]*drag-g*d;vel[i*3+2]*=drag;pos[i*3]+=vel[i*3]*d;pos[i*3+1]+=vel[i*3+1]*d;pos[i*3+2]+=vel[i*3+2]*d;
     const u=life[i]/l0[i],tw=u<.35?(Math.sin((bb.t+k)*40)>0?1:.3):1;/* 끝 무렵 반짝반짝 */const br=Math.min(1,u*1.6)*tw*(bb.t<.12?2:1);col[i*3]=base[i*3]*br;col[i*3+1]=base[i*3+1]*br;col[i*3+2]=base[i*3+2]*br}if(!alive){bb.st=0;for(let k=0;k<NP;k++)pos[(i0+k)*3+1]=-9999}}}
  flA=Math.max(0,flA-d*2.4);fl.material.opacity=flA*.5;pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true};
 /* ---------- ② 풍등: 공원 곳곳에서 떠올라 하늘로 ---------- */
 const NL=o.nLan||70;const lg=new THREE.CylinderGeometry(.42,.3,.95,8,1,true);lg.translate(0,.48,0);
 const lm=new THREE.MeshBasicMaterial({color:0xffa850,side:THREE.DoubleSide,fog:false,toneMapped:false});const LI=new THREE.InstancedMesh(lg,lm,NL);LI.frustumCulled=false;F.add(LI);
 const lgp=new Float32Array(NL*3),lgg=new THREE.BufferGeometry();lgg.setAttribute('position',new THREE.BufferAttribute(lgp,3));lgg.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,80,0),400);
 const lgm=new THREE.PointsMaterial({size:3.4,map:glowTex(),color:0xff8a30,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false});const LG=new THREE.Points(lgg,lgm);LG.frustumCulled=false;F.add(LG);
 const LAN=[];const AREA=o.lanArea||[-70,70,-55,55];const spawnL=(L,hi)=>{L.x=AREA[0]+r()*(AREA[1]-AREA[0]);L.z=AREA[2]+r()*(AREA[3]-AREA[2]);L.y=hi?3+r()*150:2.5;L.v=.9+r()*.8;L.ph=r()*6;L.s=1.5+r()*.8};
 for(let i=0;i<NL;i++){const L={};spawnL(L,true);LAN.push(L)}
 const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),SC=new THREE.Vector3();let lf=0;
 const lanTick=(d,tt)=>{lf++;for(let i=0;i<NL;i++){const L=LAN[i];L.y+=L.v*d*(L.y<12?.7:1);L.x+=(.6+Math.sin(tt*.2+L.ph)*.5)*d;L.z+=Math.cos(tt*.17+L.ph)*.35*d;if(L.y>170)spawnL(L,false);
   const fl=.9+.1*Math.sin(tt*7+L.ph*3);if(lf%2===0||i<8){E.set(Math.sin(tt*.9+L.ph)*.08,0,Math.cos(tt*.8+L.ph)*.08);Q.setFromEuler(E);V.set(L.x,L.y,L.z);SC.set(L.s,L.s,L.s);M4.compose(V,Q,SC);LI.setMatrixAt(i,M4)}lgp[i*3]=L.x;lgp[i*3+1]=L.y+.4*L.s;lgp[i*3+2]=L.z}
  LI.instanceMatrix.needsUpdate=true;lgg.attributes.position.needsUpdate=true;lgm.opacity=.55+.1*Math.sin(tt*5)};
 /* ---------- ③ 무심천 유등: 물 위에 떠 천천히 흘러감(연꽃·청사초롱 모양 둘) ---------- */
 const W=o.water;let UI=null,UG=null,ugp=null,UD=[];if(W){const NU=W.n||46;/* 연꽃 등: 꽃잎 여덟 장이 벌어진 모양(꽃잎 끝이 뾰족하게 위로) */const ug=(()=>{const pr=[];for(const[x,y]of[[0,0],[.42,.02],[.62,.12],[.78,.3],[.66,.42],[.52,.5],[.4,.62]])pr.push(new THREE.Vector2(x,y));const g=new THREE.LatheGeometry(pr,16);const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(z,x);const k=Math.pow(Math.abs(Math.cos(a*4)),3);P.setY(i,y*(1+.7*k*(y/.62)));const s2=1+.12*k;P.setX(i,x*s2);P.setZ(i,z*s2)}g.computeVertexNormals();return g})();
  const um=new THREE.MeshBasicMaterial({color:0xffffff,fog:true,toneMapped:false,side:THREE.DoubleSide});UI=new THREE.InstancedMesh(ug,um,NU);UI.frustumCulled=false;F.add(UI);const cA=new THREE.Color(0xff9ab8),cB=new THREE.Color(0xffd0dc),cC=new THREE.Color(0xffc070);
  ugp=new Float32Array(NU*3);UG=new THREE.BufferGeometry();UG.setAttribute('position',new THREE.BufferAttribute(ugp,3));UG.boundingSphere=new THREE.Sphere(new THREE.Vector3((W.x0+W.x1)/2,0,W.z),300);
  const ugm=new THREE.PointsMaterial({size:4,map:glowTex(),color:0xffa050,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});const UP=new THREE.Points(UG,ugm);UP.frustumCulled=false;F.add(UP);UI.userData.gm=ugm;
  for(let i=0;i<NU;i++){UD.push({x:W.x0+r()*(W.x1-W.x0),dz:(r()-.5)*W.w,v:.5+r()*.5,ph:r()*6,s:.8+r()*.5});UI.setColorAt(i,[cA,cB,cC][i%3])}UI.instanceColor.needsUpdate=true}
 const uTick=(d,tt)=>{if(!UI)return;for(let i=0;i<UD.length;i++){const u=UD[i];u.x+=u.v*d;if(u.x>W.x1)u.x=W.x0;const z=W.zf?W.zf(u.x)+u.dz:W.z+u.dz,y=(W.y||0)+.05*Math.sin(tt*1.4+u.ph);E.set(0,tt*.1+u.ph,0);Q.setFromEuler(E);V.set(u.x,y,z);SC.set(u.s,u.s,u.s);M4.compose(V,Q,SC);UI.setMatrixAt(i,M4);ugp[i*3]=u.x;ugp[i*3+1]=y+.5;ugp[i*3+2]=z}UI.instanceMatrix.needsUpdate=true;UG.attributes.position.needsUpdate=true;UI.userData.gm.opacity=.45+.1*Math.sin(tt*3)};
 /* ---------- ④ 라이트 쇼: 공원 둘레에서 하늘로 쏘는 빛기둥 여덟, 8초마다 짜임 바뀜(함께 쓸기·엇갈리기·부채·두근두근) ---------- */
 const at=(()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const q=c.getContext('2d');const g=q.createLinearGradient(0,0,0,128);g.addColorStop(0,'#000');g.addColorStop(.55,'#333');g.addColorStop(.92,'#fff');g.addColorStop(1,'#fff');q.fillStyle=g;q.fillRect(0,0,4,128);const t=new THREE.CanvasTexture(c);return t})();
 const bgeo=new THREE.CylinderGeometry(6,.35,170,18,1,true);bgeo.translate(0,85,0);
 const BPOS=o.beams||[[142,-70],[157,-70],[142,10],[157,10],[142,80],[157,80],[-20,79],[60,79],[124,79]];/* 철당간 큰길 양옆·남사로(트인 길)에서 쏨 */const BCOL=[0xffc860,0xff4a3a,0x3affc0,0x4a8cff,0xff70c0,0xffffff];
 const BM=BPOS.map(([x,z],i)=>{const m=new THREE.MeshBasicMaterial({color:BCOL[i%BCOL.length],alphaMap:at,transparent:true,opacity:.0,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false});const b=new THREE.Mesh(bgeo,m);b.position.set(x,.5,z);F.add(b);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:m.color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));h.scale.setScalar(5);h.position.set(x,1.2,z);F.add(h);return {b,m,h,x,z,i}});
 const beamTick=(d,tt,P)=>{const prog=Math.floor(tt/8)%4,u=tt%8,beat=Math.pow(Math.max(0,Math.sin(tt*Math.PI*2*1.1)),6);
  for(const B of BM){const k=B.i,ang=Math.atan2(-B.z,-B.x);let tx,tz,op=.32;
   if(prog===0){const a=Math.sin(tt*.6)*.55;tx=a;tz=Math.cos(tt*.45)*.3}/* 다 같이 쓸기 */
   else if(prog===1){const a=Math.sin(tt*.9+(k%2)*Math.PI)*.6;tx=a;tz=(k%2?.25:-.25)}/* 엇갈리기 */
   else if(prog===2){const a=.45+.25*Math.sin(tt*.7);tx=Math.cos(ang)*a*-1;tz=Math.sin(ang)*a}/* 가운데로 모이는 부채 */
   else{tx=Math.sin(tt*1.3+k)*.35;tz=Math.cos(tt*1.1+k*1.7)*.35;op=.18+.5*beat}/* 두근두근 */
   if(FIN){tx=Math.sin(tt*2.4)*.7;tz=Math.cos(tt*1.9+k*.4)*.3;op=.5}B.b.rotation.set(tz,0,tx);if(Math.floor(tt/8)!==B.cc){B.cc=Math.floor(tt/8);B.m.color.setHex(BCOL[(k+B.cc)%BCOL.length]);B.h.material.color.copy(B.m.color)}
   if(FIN){B.m.color.setRGB(1,.95,.85);B.cc=-1}const fade=FIN?1:Math.min(1,u/.6,(8-u)/.6);let near=1;if(P){const dd=Math.hypot(P.x-B.x,P.z-B.z);near=Math.min(1,Math.max(0,(dd-6)/14))}/* 빛기둥 바로 옆에선 화면이 한 빛으로 덮이지 않게 흐리게 */B.m.opacity=op*(.4+.6*fade)*near;B.h.scale.setScalar(4+3*beat)}};
 /* ---------- ⑤ 성벽 미디어 파사드: 성벽 면에 빛 그림이 흐름(6초마다 바뀜: 빛 물결·단청 무늬 켜짐·별비·글·성돌 윤곽) ---------- */
 const WL=o.wall;let wTick=()=>{};if(WL){const cw=1024,ch=128,c=document.createElement('canvas');c.width=cw;c.height=ch;const q=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.userData.live=true;
  const wm=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(WL.len,WL.h),wm);pl.position.set(WL.x,WL.y0+WL.h/2,WL.z);pl.rotation.y=WL.ry;F.add(pl);
  const ST=[];{let y=0;let sd=5;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};while(y<ch){const h=18+rr()*14;let x=-rr()*30;while(x<cw){const w=h*(1.2+rr()*1.4);ST.push([x,y,w,h,rr()]);x+=w}y+=h}}
  const HUE=['#ffc860','#ff5040','#40ffc0','#5a90ff','#ff70c0'];let acc=0;
  const draw=tt=>{const sc=Math.floor(tt/6)%5,u=(tt%6)/6;q.globalCompositeOperation='source-over';q.fillStyle='rgba(0,0,0,1)';q.fillRect(0,0,cw,ch);q.globalCompositeOperation='lighter';
   if(sc===0){/* 빛 물결: 여러 빛깔 띠가 가로로 흐름 */for(let i=0;i<5;i++){const x=((u*1.6+i/5)%1)*cw*1.3-cw*.15;const g=q.createLinearGradient(x-140,0,x+140,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,HUE[i]);g.addColorStop(1,'rgba(0,0,0,0)');q.globalAlpha=1;q.fillStyle=g;q.fillRect(x-140,0,280,ch);q.fillRect(x-60,0,120,ch)}}
   else if(sc===1){/* 단청 무늬(머리초 꽃) 차례로 켜짐 */const n=12;for(let i=0;i<n;i++){const cx=(i+.5)*cw/n,cy=ch/2,on=Math.max(0,Math.min(1,u*n*1.3-i));if(!on)continue;q.globalAlpha=on;for(let k=0;k<8;k++){const a=k/8*Math.PI*2+tt*.6;q.fillStyle=HUE[(i+k)%5];q.beginPath();q.ellipse(cx+Math.cos(a)*22,cy+Math.sin(a)*22,14,7,a,0,7);q.fill()}q.fillStyle='#fff6d0';q.beginPath();q.arc(cx,cy,10,0,7);q.fill();q.strokeStyle='#ffc860';q.lineWidth=3;q.beginPath();q.arc(cx,cy,40,0,7);q.stroke()}}
   else if(sc===2){/* 별비: 금빛 알갱이가 성벽을 타고 흘러내림 */for(let i=0;i<160;i++){const x=(i*61.7)%cw,sp=40+(i*13)%60,y=((tt*sp+i*37)%(ch+40))-20;q.globalAlpha=.9;q.fillStyle=HUE[i%5];q.fillRect(x,y,3,10);q.globalAlpha=.3;q.fillRect(x,y-18,3,18)}}
   else if(sc===3){/* 글: 위대한 사수, 빛나는 유산 */q.globalAlpha=Math.min(1,u*4,(1-u)*4);q.font='bold 74px "Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';const g=q.createLinearGradient(0,0,cw,0);g.addColorStop(0,'#ff7050');g.addColorStop(.5,'#ffe090');g.addColorStop(1,'#60ffd0');q.fillStyle=g;q.fillText('위대한 사수, 빛나는 유산',cw/2,ch/2+4);q.globalAlpha*=.5;q.fillRect(cw*.1,ch-10,cw*.8*u,3)}
   else{/* 성돌 윤곽: 돌마다 차례로 금빛 */for(const[x,y,w,h,o2]of ST){const on=Math.max(0,Math.sin((tt*2.2-x/90-o2*2)));if(on<.05)continue;q.globalAlpha=on;q.strokeStyle=HUE[((x/120)|0)%5];q.lineWidth=2.5;q.strokeRect(x+2,y+2,w-4,h-4);q.globalAlpha=on*.25;q.fillStyle=q.strokeStyle;q.fillRect(x+2,y+2,w-4,h-4)}}
   q.globalAlpha=1;t.needsUpdate=true};
  wTick=(d,tt)=>{acc+=d;if(acc>1/15){acc=0;draw(tt)}};draw(0)}
 /* ---------- ⑥ 무대 레이저·무빙 라이트: 무대 뒤에서 부채꼴 레이저가 흔들리고, 트러스 위 조명 넷이 무대와 관객을 비춤 ---------- */
 const ST=o.stage;let sTick=()=>{};if(ST){const NLZ=16;const lzg=new THREE.CylinderGeometry(.09,.09,1,5,1,true);lzg.translate(0,.5,0);const lzm=new THREE.MeshBasicMaterial({transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false});const LZ=new THREE.InstancedMesh(lzg,lzm,NLZ);LZ.frustumCulled=false;F.add(LZ);const lzc=new THREE.Color(),UP=new THREE.Vector3(0,1,0),DIR=new THREE.Vector3();for(let i=0;i<NLZ;i++)LZ.setColorAt(i,lzc.setRGB(1,1,1));
  const mg=new THREE.CylinderGeometry(1.6,.12,9,14,1,true);mg.translate(0,-4.5,0);const MH=[];for(let i=0;i<4;i++){const m=new THREE.MeshBasicMaterial({color:0xffffff,alphaMap:at,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false});
   /* alphaMap 거꾸로(꼭대기가 밝게) */const b=new THREE.Mesh(mg,m);b.rotation.order='YXZ';const g=new THREE.Group();g.position.set(ST.x-5+i*10/3,ST.y+5.6,ST.z+(i%2?-.5:.5));g.add(b);F.add(g);MH.push({g,b,m,i})}
  const pal=[[1,.25,.2],[.25,1,.6],[.3,.5,1],[1,.8,.3],[1,.35,.85]];
  sTick=(d,tt,P)=>{const beat=Math.pow(Math.max(0,Math.sin(tt*Math.PI*2*1.1)),4),prog=Math.floor(tt/6)%3,sx=ST.x,sy=ST.y+3.2,sz=ST.z-2.2,L=60;
   for(let i=0;i<NLZ;i++){const f=i/(NLZ-1)-.5;let a=f*1.6+(prog===0?Math.sin(tt*1.4)*.5:prog===1?Math.sin(tt*2.2+i)*.25:0),el=prog===2?.15+.25*Math.sin(tt*3+i*.5):.22+Math.sin(tt*.9)*.12;
    const c=pal[(i+Math.floor(tt/2))%5];DIR.set(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el));Q.setFromUnitVectors(UP,DIR);V.set(sx,sy,sz);SC.set(1+beat,L,1+beat);M4.compose(V,Q,SC);LZ.setMatrixAt(i,M4);const br=.45+.55*beat;LZ.setColorAt(i,lzc.setRGB(c[0]*br,c[1]*br,c[2]*br))}
   LZ.instanceMatrix.needsUpdate=true;LZ.instanceColor.needsUpdate=true;
   for(const M of MH){M.b.rotation.x=.5+.35*Math.sin(tt*1.3+M.i);M.b.rotation.z=.6*Math.sin(tt*.8+M.i*1.7);M.g.rotation.y=Math.sin(tt*.5+M.i)*.6;const c=pal[(M.i+Math.floor(tt/3))%5];M.m.color.setRGB(c[0],c[1],c[2]);M.m.opacity=.18+.3*beat}};}
 /* ---------- ⑦ 내 풍등 날리기: 단추를 누르면 내 자리에서 소원 글을 단 풍등이 하늘로 ---------- */
 let MYM=null;const WISHES=['청주에 빛이 가득','우리 가족 건강','시민이 지킨 유산','내년에도 야행에서','소원이 이뤄지길','망선루처럼 굳건히','철당간처럼 높이','행복한 밤'];const MY=[];
 const myLan=(P)=>{if(!P)return null;const w=WISHES[(Math.random()*WISHES.length)|0];const g=new THREE.Group();const b=new THREE.Mesh(lg,MYM||(MYM=new THREE.MeshBasicMaterial({color:0xffa848,side:THREE.DoubleSide,fog:false,toneMapped:false})));b.scale.setScalar(1.8);g.add(b);
  const c=document.createElement('canvas');c.width=256;c.height=64;const q=c.getContext('2d');q.font='bold 34px "Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle='rgba(40,20,5,.6)';q.fillRect(0,6,256,52);q.fillStyle='#ffe2a0';q.fillText(w,128,33);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,toneMapped:false,fog:false}));sp.scale.set(4,1,1);sp.position.y=2.6;g.add(sp);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xff9a40,transparent:true,opacity:.4,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false}));h.scale.setScalar(3.6);h.position.y=.9;g.add(h);
  g.position.set(P.x,(P.y||0)+1.2,P.z);F.add(g);MY.push({g,t:0,ph:Math.random()*6,sp});return w};
 const myTick=(d,tt)=>{for(let i=MY.length-1;i>=0;i--){const m=MY[i];m.t+=d;m.g.position.y+=d*(m.t<4?.3:m.t<6?.9:1.5);m.g.position.x+=Math.sin(tt*.4+m.ph)*.4*d;if(m.t>8)m.sp.material.opacity=Math.max(0,1-(m.t-8)/3);if(m.t>70){F.remove(m.g);MY.splice(i,1)}}};
 /* ---------- ⑧ 큰길 축제 전구줄: 길을 가로지르는 지그재그 전구줄 + 빛 대문 두 곳, 빛이 길 따라 달려감 ---------- */
 const RD=o.road;let rTick=()=>{};if(RD){const BP=[];for(const R0 of[RD,...(o.road2||[])]){const nS=Math.floor((R0.z1-R0.z0)/R0.step);
  for(let k=0;k<=nS;k++){const z0=R0.z0+k*R0.step,z1=z0+R0.step*.5,xa=k%2?R0.x0:R0.x1,xb=k%2?R0.x1:R0.x0;const n=Math.max(10,Math.round((R0.x1-R0.x0)*2));for(let j=0;j<=n;j++){const u=j/n;BP.push([xa+(xb-xa)*u,R0.h-1.1*Math.sin(Math.PI*u),z0+(z1-z0)*u,0])}}}
  for(const[ax,az]of(o.arches||[])){const R=(RD.x1-RD.x0)/2+.4;for(let j=0;j<=46;j++){const a=Math.PI*j/46;BP.push([ax+Math.cos(a)*R,Math.sin(a)*R*1.05+.6,az,1]);BP.push([ax+Math.cos(a)*(R-.7),Math.sin(a)*(R-.7)*1.05+.6,az,1])}
   /* 문 이름판 */const c=document.createElement('canvas');c.width=512;c.height=96;const q=c.getContext('2d');q.fillStyle='rgba(60,18,10,.92)';q.fillRect(0,0,512,96);q.strokeStyle='#f2d27a';q.lineWidth=5;q.strokeRect(5,5,502,86);q.font='bold 44px "Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#ffe2a0';q.fillText('2027 청주 국가유산 야행',256,50);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;
   const sgm=new THREE.MeshBasicMaterial({map:tx,toneMapped:false});for(const ry of[0,Math.PI]){const sg=new THREE.Mesh(new THREE.PlaneGeometry(9,1.7),sgm);sg.rotation.y=ry;sg.position.set(ax,R*1.05+.6+.2,az+(ry?-.02:.02));F.add(sg)}}
  const bg=new THREE.SphereGeometry(.14,6,4),bm=new THREE.MeshBasicMaterial({toneMapped:false});const BI=new THREE.InstancedMesh(bg,bm,BP.length);BI.frustumCulled=false;const cc=new THREE.Color();
  BP.forEach((b,i)=>{V.set(b[0],b[1],b[2]);SC.set(1,1,1);Q.identity();M4.compose(V,Q,SC);BI.setMatrixAt(i,M4);BI.setColorAt(i,cc.setRGB(1,.8,.4))});F.add(BI);
  const RP=[[1,.78,.35],[1,.3,.25],[.3,1,.7],[.4,.6,1],[1,.5,.85]];let fr=0;
  rTick=(d,tt)=>{if(++fr%2)return;const mode=Math.floor(tt/10)%3;for(let i=0;i<BP.length;i++){const b=BP[i];let br,c;
    if(b[3]){/* 빛 대문: 아래서 위로 빛이 차오름 */const h=b[1]/9;br=.3+.7*Math.pow(Math.max(0,Math.sin(h*4-tt*3)),2);c=RP[(Math.floor(tt*1.5)+(i>>3))%5]}
    else if(mode===0){br=.25+.75*Math.pow(Math.max(0,Math.sin(b[2]*.12-tt*5)),3);c=RP[0]}/* 금빛이 길 따라 달림 */
    else if(mode===1){br=.4+.6*((i+Math.floor(tt*6))%3===0?1:.15);c=RP[(i>>1)%5]}/* 오색 반짝 */
    else{br=.3+.7*Math.pow(Math.max(0,Math.sin(b[2]*.05+tt*2)),2);c=RP[Math.floor((b[2]-RD.z0)/40+tt*.5)%5]}/* 빛깔 물결 */
    BI.setColorAt(i,cc.setRGB(c[0]*br*1.4,c[1]*br*1.4,c[2]*br*1.4))}BI.instanceColor.needsUpdate=true}}
 /* ---------- ⑨ 망선루 조명 쇼: 앞마당 바닥 조명 여섯이 누각을 비춤, 빛깔이 차례로 바뀌고 박자에 두근 ---------- */
 const HL=o.hall;let hTick=()=>{};if(HL){const ug=new THREE.CylinderGeometry(2.6,.18,10,16,1,true);ug.translate(0,5,0);const U=[];
  for(let i=0;i<6;i++){const m=new THREE.MeshBasicMaterial({color:0xffffff,alphaMap:at,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false});const b=new THREE.Mesh(ug,m);b.position.set(HL.x-HL.w/2+i*HL.w/5,.1,HL.z+HL.d/2+2.2);b.rotation.x=-.38;F.add(b);
   const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));f.scale.setScalar(1.4);f.position.set(b.position.x,.35,b.position.z);F.add(f);U.push({b,m,f,i})}
  const HP=[[1,.75,.3],[1,.3,.3],[.3,1,.75],[.35,.55,1],[1,.45,.85],[1,1,1]];
  hTick=(d,tt)=>{const beat=Math.pow(Math.max(0,Math.sin(tt*Math.PI*2*1.1)),5),mode=Math.floor(tt/7)%3;for(const u of U){let c,op;
   if(mode===0){c=HP[(Math.floor(tt/1.8))%5];op=.18+.1*Math.sin(tt*2+u.i)}else if(mode===1){c=HP[(u.i+Math.floor(tt*2))%5];op=.12+.3*((u.i+Math.floor(tt*4))%6===0?1:.2)}else{c=HP[u.i%5];op=.12+.28*beat}
   u.m.color.setRGB(c[0],c[1],c[2]);u.m.opacity=op;u.f.material.color.copy(u.m.color)}}}
 /* ---------- ⑩ 드론 쇼: 하늘의 빛 400개가 「청주 야행」·2027·망선루·철당간·하트로 차례로 바뀜 ---------- */
 const DR=o.drone;let dTick=()=>{};if(DR){const ND=750,W0=DR.w,H0=DR.h;
  const fromCanvas=(fn)=>{const c=document.createElement('canvas');c.width=200;c.height=100;const q=c.getContext('2d');q.fillStyle='#000';q.fillRect(0,0,200,100);q.fillStyle='#fff';q.strokeStyle='#fff';fn(q);const im=q.getImageData(0,0,200,100).data;const pts=[];for(let y=0;y<100;y+=2)for(let x=0;x<200;x+=2)if(im[(y*200+x)*4]>128)pts.push([x/200-.5,.5-y/100]);
   const out=[];for(let i=0;i<ND;i++){const p=pts.length?pts[Math.floor(i*pts.length/ND)]:[0,0];out.push(p)}return out};
  const txt=(t,sz)=>q=>{q.font='900 '+sz+'px "Malgun Gothic",sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(t,100,52)};
  const SH=[
   {p:fromCanvas(txt('청주 야행',52)),c:[1,.8,.4]},
   {p:fromCanvas(txt('2027',76)),c:[.4,.8,1]},
   {p:fromCanvas(q=>{q.lineWidth=5;q.beginPath();q.moveTo(20,48);q.quadraticCurveTo(100,28,180,48);q.lineTo(150,30);q.lineTo(50,30);q.closePath();q.stroke();q.beginPath();q.moveTo(60,30);q.lineTo(140,30);q.lineTo(120,18);q.lineTo(80,18);q.closePath();q.stroke();for(let i=0;i<6;i++){q.fillRect(44+i*22,50,5,40)}q.fillRect(36,68,128,4);q.fillRect(30,90,140,5)}),c:[1,.55,.3]},/* 망선루 */
   {p:fromCanvas(q=>{for(let i=0;i<10;i++){q.fillRect(92,8+i*8.4,16,6.4)}q.fillRect(80,90,40,8);q.fillRect(118,10,4,30)}),c:[1,.9,.6]},/* 철당간 */
   {p:fromCanvas(q=>{q.beginPath();q.moveTo(100,90);q.bezierCurveTo(20,50,40,5,100,30);q.bezierCurveTo(160,5,180,50,100,90);q.fill()}),c:[1,.35,.5]},/* 하트 */
   {p:fromCanvas(txt('빛나는 유산',40)),c:[.5,1,.8]}];
  const dp=new Float32Array(ND*3),dc=new Float32Array(ND*3),cur=new Float32Array(ND*3);for(let i=0;i<ND;i++){cur[i*3]=DR.x+(Math.random()-.5)*W0;cur[i*3+1]=DR.y;cur[i*3+2]=DR.z+(Math.random()-.5)*20}
  const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));dg.setAttribute('color',new THREE.BufferAttribute(dc,3));dg.boundingSphere=new THREE.Sphere(new THREE.Vector3(DR.x,DR.y+H0/2,DR.z),W0);
  const dm=new THREE.PointsMaterial({size:2.1,map:glowTex(),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false});const DP=new THREE.Points(dg,dm);F.add(DP);
  dTick=(d,tt)=>{const per=9,k=Math.floor(tt/per)%SH.length,S0=SH[k],u=(tt%per);const twk=u<2?1:0;for(let i=0;i<ND;i++){const p=S0.p[i];const tx=DR.x+p[0]*W0,ty=DR.y+H0/2+p[1]*H0,tz=DR.z+Math.sin(i*1.7)*.6;const f=1-Math.pow(.05,d);cur[i*3]+=(tx-cur[i*3])*f*1.4;cur[i*3+1]+=(ty-cur[i*3+1])*f*1.4;cur[i*3+2]+=(tz-cur[i*3+2])*f*1.4;
    dp[i*3]=cur[i*3]+Math.sin(tt*2+i)*.08;dp[i*3+1]=cur[i*3+1]+Math.cos(tt*1.7+i)*.08;dp[i*3+2]=cur[i*3+2];const tw=1.25+.3*Math.sin(tt*6+i*3.1);const c=S0.c;dc[i*3]=c[0]*tw;dc[i*3+1]=c[1]*tw;dc[i*3+2]=c[2]*tw}
   dg.attributes.position.needsUpdate=true;dg.attributes.color.needsUpdate=true}}
 /* ---------- ⑪ 철당간 빛 나선: 두 줄 빛 알갱이가 당간을 감고 하늘로 오르고, 발밑에 빛 고리가 퍼짐 ---------- */
 const DG=o.dang;let gTick=()=>{};if(DG){const NG=180,gp=new Float32Array(NG*3),gc=new Float32Array(NG*3);const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(gp,3));gg.setAttribute('color',new THREE.BufferAttribute(gc,3));gg.boundingSphere=new THREE.Sphere(new THREE.Vector3(DG.x,DG.h/2,DG.z),DG.h);
  const gm=new THREE.PointsMaterial({size:.7,map:glowTex(),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});F.add(new THREE.Points(gg,gm));
  const rg=new THREE.RingGeometry(.9,1.25,48);rg.rotateX(-Math.PI/2);const RM=[];for(let i=0;i<3;i++){const m=new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide});const r0=new THREE.Mesh(rg,m);r0.position.set(DG.x,.06,DG.z);F.add(r0);RM.push(r0)}
  gTick=(d,tt)=>{for(let i=0;i<NG;i++){const s2=i%2,u=((i>>1)/(NG/2)+tt*.12)%1,y=u*DG.h*1.15,a=u*Math.PI*14+s2*Math.PI+tt*1.5,rr=.75+.2*Math.sin(u*9);gp[i*3]=DG.x+Math.cos(a)*rr;gp[i*3+1]=y;gp[i*3+2]=DG.z+Math.sin(a)*rr;const br=Math.min(1,(1-u)*3)*(1.1+.3*Math.sin(tt*8+i));gc[i*3]=br;gc[i*3+1]=br*(s2?.5:.78);gc[i*3+2]=br*(s2?.25:.35)}gg.attributes.position.needsUpdate=true;gg.attributes.color.needsUpdate=true;
   for(let i=0;i<3;i++){const u=((tt*.45)+i/3)%1;RM[i].scale.setScalar(1+u*9);RM[i].material.opacity=(1-u)*.6}}}
 /* ---------- ⑫ 다가가면 반응: 빛 대문을 지나거나 철당간·무대 앞에 서면 바로 위에서 불꽃이 연달아 터짐 ---------- */
 const TRIG=[...(o.arches||[]).map(([x,z])=>({x,z,r:6,msg:'빛 대문을 지났어요! 청주 야행에 오신 걸 환영해요.'})),...(DG?[{x:DG.x,z:DG.z,r:9,msg:'철당간 위로 축하 불꽃이 올라가요.'}]:[]),...(ST?[{x:ST.x,z:ST.z+6,r:7,msg:'무대 앞이에요. 불꽃과 레이저가 함께 춤춰요.'}]:[])];
 const trTick=(d,P)=>{if(!P)return;for(const T of TRIG){T.cd=(T.cd||0)-d;const inn=Math.hypot(P.x-T.x,P.z-T.z)<T.r;if(inn&&!T.in&&T.cd<=0){T.cd=25;let k=0;const fire=()=>{launch([T.x+(r()-.5)*24,T.z-18+(r()-.5)*16]);if(++k<4)setTimeout(fire,350)};fire();if(window.__HINT)window.__HINT(T.msg,3500)}T.in=inn}};
 /* ---------- ⑬ 읍성 성곽 빛줄: 성벽 위 둘레를 따라 전구가 이어지고 빛이 성을 한 바퀴 돎 ---------- */
 const WR=o.ring;let wrTick=()=>{};if(WR){const pts=[];const L=WR.pts;for(let k=0;k<L.length;k++){const[a0,b0]=L[k],[a1,b1]=L[(k+1)%L.length];const len=Math.hypot(a1-a0,b1-b0),n=Math.max(1,Math.round(len/WR.step));for(let j=0;j<n;j++){const u=j/n;pts.push([a0+(a1-a0)*u,b0+(b1-b0)*u])}}
  const N=pts.length,bg=new THREE.SphereGeometry(.24,6,4),bm=new THREE.MeshBasicMaterial({toneMapped:false});const BI=new THREE.InstancedMesh(bg,bm,N);BI.frustumCulled=false;const cc=new THREE.Color();pts.forEach((p,i)=>{V.set(p[0],WR.y,p[1]);Q.identity();SC.set(1,1,1);M4.compose(V,Q,SC);BI.setMatrixAt(i,M4);BI.setColorAt(i,cc.setRGB(1,.8,.4))});F.add(BI);const wgp=new Float32Array(N*3),wgc=new Float32Array(N*3);pts.forEach((p,i)=>{wgp[i*3]=p[0];wgp[i*3+1]=WR.y;wgp[i*3+2]=p[1]});const wgg=new THREE.BufferGeometry();wgg.setAttribute('position',new THREE.BufferAttribute(wgp,3));wgg.setAttribute('color',new THREE.BufferAttribute(wgc,3));const WG=new THREE.Points(wgg,new THREE.PointsMaterial({size:2.2,map:glowTex(),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));WG.frustumCulled=false;F.add(WG);
  let fr=0;wrTick=(d,tt)=>{if(++fr%2)return;for(let i=0;i<N;i++){const u=i/N;const h=(u*3-tt*.08)%1;const head=Math.pow(Math.max(0,Math.sin((u*6-tt*.35)*Math.PI*2)),8);const br=.8+1.2*head;const c=h<.33?[1,.75,.35]:h<.66?[1,.4,.3]:[.4,.9,1];BI.setColorAt(i,cc.setRGB(c[0]*br,c[1]*br,c[2]*br));wgc[i*3]=c[0]*br*.6;wgc[i*3+1]=c[1]*br*.6;wgc[i*3+2]=c[2]*br*.6}BI.instanceColor.needsUpdate=true;wgg.attributes.color.needsUpdate=true}}
 /* ---------- ⑭ 장터 먹거리 김: 가마솥·떡 찌는 자리마다 하얀 김이 피어오름(불빛에 비쳐 따뜻하게) ---------- */
 const SM=o.steam;let smTick=()=>{};if(SM){const PE=14,NE=SM.length,NS=NE*PE,sp=new Float32Array(NS*3),sa=new Float32Array(NS);const ages=new Float32Array(NS);for(let i=0;i<NS;i++)ages[i]=(i%PE)/PE*3.2;
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));sg.boundingSphere=new THREE.Sphere(new THREE.Vector3(146,0,0),400);
  const smm=new THREE.PointsMaterial({size:2.1,map:glowTex(),color:0xfff0dc,transparent:true,opacity:.3,depthWrite:false,toneMapped:false});const SP=new THREE.Points(sg,smm);SP.frustumCulled=false;F.add(SP);
  smTick=(d,tt)=>{for(let e=0;e<NE;e++){const[x,y,z]=SM[e];for(let k=0;k<PE;k++){const i=e*PE+k;ages[i]+=d;if(ages[i]>3.2)ages[i]-=3.2;const a=ages[i];sp[i*3]=x+Math.sin(a*1.7+i)*.25*a;sp[i*3+1]=y+a*.9;sp[i*3+2]=z+Math.cos(a*1.3+i)*.2*a}}sg.attributes.position.needsUpdate=true}}
 /* ---------- ⑮ 남석교 난간 빛: 다리 두 난간을 따라 따뜻한 전구, 물결처럼 건너편으로 빛이 건너감 ---------- */
 const LN=o.lines;let lnTick=()=>{};if(LN){const pts=[];for(const[a,b,y,st]of LN){const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(len/(st||1.6));for(let j=0;j<=n;j++){const u=j/n;pts.push([a[0]+(b[0]-a[0])*u,y,a[1]+(b[1]-a[1])*u,u])}}
  const N=pts.length,BI=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,6,4),new THREE.MeshBasicMaterial({toneMapped:false}),N);BI.frustumCulled=false;const cc=new THREE.Color();const gp=new Float32Array(N*3),gc=new Float32Array(N*3);
  pts.forEach((p,i)=>{V.set(p[0],p[1],p[2]);Q.identity();SC.set(1,1,1);M4.compose(V,Q,SC);BI.setMatrixAt(i,M4);BI.setColorAt(i,cc.setRGB(1.4,1,.5));gp[i*3]=p[0];gp[i*3+1]=p[1];gp[i*3+2]=p[2]});F.add(BI);
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(gp,3));gg.setAttribute('color',new THREE.BufferAttribute(gc,3));const GP=new THREE.Points(gg,new THREE.PointsMaterial({size:1.4,map:glowTex(),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));GP.frustumCulled=false;F.add(GP);
  let fr=0;lnTick=(d,tt)=>{if(++fr%3)return;for(let i=0;i<N;i++){const u=pts[i][3];const br=.7+.9*Math.pow(Math.max(0,Math.sin((u*3-tt*.5)*Math.PI*2)),6);BI.setColorAt(i,cc.setRGB(1.3*br,.9*br,.45*br));gc[i*3]=.55*br;gc[i*3+1]=.38*br;gc[i*3+2]=.18*br}BI.instanceColor.needsUpdate=true;gg.attributes.color.needsUpdate=true};lnTick(0,0);lnTick(0,0);lnTick(0,0)}
 /* ---------- ⑯ 부스 광장 빛 천막: 가운데 기둥에서 사방으로 전구줄 열여섯 갈래, 빛이 가운데서 바깥으로 퍼져 나감 ---------- */
 const CN=o.canopy;let cnTick=()=>{};if(CN){const pts=[];const NS2=16,NB2=24;for(let k=0;k<NS2;k++){const a=k/NS2*Math.PI*2;for(let j=1;j<=NB2;j++){const u=j/NB2;const x=CN.x+Math.cos(a)*CN.r*u,z=CN.z+Math.sin(a)*CN.r*u,y=CN.h-(CN.h-CN.h1)*u-.6*Math.sin(Math.PI*u);pts.push([x,y,z,u,k])}}
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,CN.h,8),new THREE.MeshStandardMaterial({color:0x5a4030,roughness:.7}));pole.position.set(CN.x,CN.h/2,CN.z);F.add(pole);
  const top=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffe0a0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));top.scale.setScalar(3);top.position.set(CN.x,CN.h+.2,CN.z);F.add(top);
  const N=pts.length,BI=new THREE.InstancedMesh(new THREE.SphereGeometry(.1,6,4),new THREE.MeshBasicMaterial({toneMapped:false}),N);BI.frustumCulled=false;const cc=new THREE.Color();pts.forEach((p,i)=>{V.set(p[0],p[1],p[2]);Q.identity();SC.set(1,1,1);M4.compose(V,Q,SC);BI.setMatrixAt(i,M4);BI.setColorAt(i,cc.setRGB(1.3,.9,.4))});F.add(BI);
  const RP2=[[1.4,.9,.4],[1.4,.4,.35],[.4,1.3,.8],[.5,.7,1.4],[1.3,.5,1]];let fr=0;cnTick=(d,tt)=>{if(++fr%2)return;const m=Math.floor(tt/12)%2;for(let i=0;i<N;i++){const[,, ,u,k]=pts[i];const w=Math.pow(Math.max(0,Math.sin((u*2-tt*.8)*Math.PI*2)),4);const br=.55+1*w;const c=m?RP2[k%5]:RP2[Math.floor(u*5+tt)%5];BI.setColorAt(i,cc.setRGB(c[0]*br,c[1]*br,c[2]*br))}BI.instanceColor.needsUpdate=true;top.scale.setScalar(2.6+Math.sin(tt*3)*.5)};cnTick(0,0);cnTick(0,0)}
 /* ---------- ⑰ 빛 터널: 길 위로 빛 아치가 줄지어 서고, 빛이 터널을 따라 달려 나감 ---------- */
 const TN=o.tunnel;let tnTick=()=>{};if(TN){const pts=[];const n=Math.floor(Math.abs(TN.x1-TN.x0)/TN.step);for(let k=0;k<=n;k++){const x=TN.x0+(TN.x1-TN.x0)*k/n;for(let j=0;j<=28;j++){const a=Math.PI*j/28;pts.push([x,Math.sin(a)*TN.h+.2,TN.z+Math.cos(a)*TN.w/2,k/n])}}
  const N=pts.length,BI=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,6,4),new THREE.MeshBasicMaterial({toneMapped:false}),N);BI.frustumCulled=false;const cc=new THREE.Color();pts.forEach((p,i)=>{V.set(p[0],p[1],p[2]);Q.identity();SC.set(1,1,1);M4.compose(V,Q,SC);BI.setMatrixAt(i,M4);BI.setColorAt(i,cc.setRGB(1.2,.9,.5))});F.add(BI);
  const TP=[[1.4,.85,.35],[1.4,.35,.45],[.4,1.3,.9],[.5,.7,1.5],[1.3,.5,1.2]];let fr=0;tnTick=(d,tt)=>{if(++fr%2)return;for(let i=0;i<N;i++){const u=pts[i][3];const w=Math.pow(Math.max(0,Math.sin((u*2.5-tt*.6)*Math.PI*2)),5);const br=.5+1.1*w;const c=TP[Math.floor(u*10+tt*.5)%5];BI.setColorAt(i,cc.setRGB(c[0]*br,c[1]*br,c[2]*br))}BI.instanceColor.needsUpdate=true};tnTick(0,0);tnTick(0,0)}
 /* ---------- ⑱ 달 사진 자리: 잔디 위 커다란 보름달(지름 5m)이 천천히 숨 쉬듯 빛남 ---------- */
 const MO=o.moon;let moTick=()=>{};if(MO){const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');const g=q.createRadialGradient(110,100,10,128,128,128);g.addColorStop(0,'#fffbe8');g.addColorStop(.7,'#ffe9b0');g.addColorStop(1,'#f0c878');q.fillStyle=g;q.fillRect(0,0,256,256);for(let i=0;i<26;i++){q.fillStyle='rgba(200,160,90,'+(.08+Math.random()*.12)+')';q.beginPath();q.arc(Math.random()*256,Math.random()*256,6+Math.random()*24,0,7);q.fill()}
  const mt=new THREE.CanvasTexture(c);mt.colorSpace=THREE.SRGBColorSpace;const mm=new THREE.MeshBasicMaterial({map:mt,toneMapped:false});const m=new THREE.Mesh(new THREE.SphereGeometry(MO.r,40,24),mm);m.position.set(MO.x,MO.r-.12,MO.z);F.add(m);
  const hl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffd890,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));hl.scale.setScalar(MO.r*4.2);hl.position.copy(m.position);F.add(hl);
  const ring=new THREE.Mesh(new THREE.RingGeometry(MO.r*1.05,MO.r*1.6,48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));ring.position.set(MO.x,.05,MO.z);F.add(ring);
  if(o.solids)o.solids.push({cx:MO.x,cz:MO.z,r:MO.r*.95,y0:0,y1:MO.r*2});
  moTick=(d,tt)=>{const k=.5+.5*Math.sin(tt*.8);hl.material.opacity=.35+.25*k;mm.color.setScalar(.85+.15*k);m.rotation.y=tt*.05}}
 /* 시험용 끄기: ?fxoff=fw,lan,beam,road */const OFF={};try{for(const k of(new URLSearchParams(location.search).get('fxoff')||'').split(','))if(k)OFF[k]=1}catch(e){}if(OFF.beam)for(const B of BM){B.b.visible=false;B.h.visible=false}
 let vis=null,warm=0;
 const tick=(d,tt,night,P)=>{if(night!==vis){vis=night;F.visible=night}if(!night)return;d=Math.min(d,.05);if(o.fwtest&&!warm){warm=1;/* 시험 사진용: 몇 초 미리 돌려 불꽃이 하늘에 떠 있게 */for(let i=0;i<64;i++)fwTick(.05,true);for(let i=0;i<90;i++)dTick(.05,i*.05);wrTick(.05,3);wrTick(.05,3);smTick(.05,1)}const ph=(tt+130)%150,nf=ph<14;if(nf&&!FIN&&window.__HINT)window.__HINT('🎆 피날레! 청주 하늘이 불꽃으로 가득 차요.',4000);FIN=nf;const X=OFF;if(!X.fw)fwTick(d,true);if(!X.lan)lanTick(d,tt);uTick(d,tt);if(!X.beam)beamTick(d,tt,P);wTick(d,tt);sTick(d,tt,P);myTick(d,tt);if(!X.road)rTick(d,tt);hTick(d,tt);dTick(d,tt);gTick(d,tt);trTick(d,P);wrTick(d,tt);smTick(d,tt);lnTick(d,tt);cnTick(d,tt);tnTick(d,tt);moTick(d,tt)};
 return {group:F,tick,launch,myLan,get st(){return {nextT,shots,vis,b:B.map(x=>x.st).join("")}}};
}

/* 남석교(南石橋)와 고려견(남석교 석조견상) — 청주 마당 남문 밖. 2026-12-01 갱신.
   고증(기록 수치 그대로): 청주읍성 남문(청남문) 밖 무심천 옛 물줄기를 건너던 돌다리. 길이 80.85m, 너비 4.10m, 높이 약 2m.
   돌기둥을 3행 26열로 세우고 멍에돌 위에 널빤지 화강석을 대청마루처럼 이어 얹은 가구식 널다리(2004 발굴로 확인).
   1530년 『신증동국여지승람』에 이미 나옴(고려 때 놓았다는 견해). 1930년대 초 무심천 개수·육거리시장 조성으로 묻힘. 대보름 답교놀이.
   다리 머리 양쪽에 돌 개(법수) 2기씩 모두 4기. 남은 3기: 충북대박물관 1기(윗부분 깨짐), 청주대 용암사 2기.
   출처: 디지털청주문화대전 GC00202405·GC00201642, 서울신문 2018-10-29, 세계일보 2017-05-31.
   고려견 3D: 허범 「남석교와 고려견」 작품 속 모습(웅크려 고개 숙이고 여의주를 안은 돌 개)을 블렌더로 깎음(models/cheongju/goryeogyeon.glb).
   단위 1 = 1m. 다리는 남북(+z)으로 놓임. */
import * as THREE from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {getModel,placeHanok} from './hanokkit.js';
import {mulb,materials} from './sungnyemun.js';
import {buildHall} from './hallkit.js';

export function buildNamseok(G,S,spots,{TOUCH=false,mini=false}={}){
 const r=mulb(77),NG=new THREE.Group();NG.userData.grade='자료';G.add(NG);
 const L=80.85,W=4.1,N=26,SP=L/(N-1),Z0=41,Z1=Z0+L,TOP=1.9,X0=-170,X1=170;
 /* 땅 높이(제방 단면): 남문(z36) 밖 둑을 올라 다리 머리, 강바닥 0, 건너편 둑 */
 const NB=[[36,0],[39,TOP],[41,TOP],[45.5,0]],SB=[[Z1-4.5,0],[Z1,TOP],[Z1+2.2,TOP],[Z1+5.2,0]];
 const lin=(P,z)=>{for(let i=0;i<P.length-1;i++){const[a,ya]=P[i],[b,yb]=P[i+1];if(z>=a&&z<=b)return ya+(yb-ya)*(z-a)/(b-a)}return 0};
 const gy=z=>z<NB[3][0]?lin(NB,z):lin(SB,z);
 const tl=new THREE.TextureLoader();
 const ph=(f,rx,ry)=>{const t=tl.load(new URL('../textures/photo/'+f,import.meta.url).href);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.repeat.set(rx,ry);return t};
 const mat=(t,c,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({map:t,roughness:.95},o));m.color.setRGB(c[0],c[1],c[2]);m.userData.fin=null;return m};
 const add=(geo,m,{cast=!TOUCH,grade=null}={})=>{const o=new THREE.Mesh(geo,m);o.castShadow=cast;o.receiveShadow=true;if(grade)o.userData.grade=grade;NG.add(o);return o};
 /* 상자 여러 개를 재질별로 한 덩어리로(그리기 횟수 줄임). 상자마다 결 자리를 달리 */
 const bucket=new Map();
 const bx=(m,w,h,d,x,y,z,ry=0)=>{const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,ou=r()*4,ov=r()*4;
  /* 면마다 실제 크기에 맞춘 결: 옆면 w×h, 윗면 w×d, 앞면 d×h (BoxGeometry 면 순서 px,nx,py,ny,pz,nz) */
  const sz=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*sz[f][0]+ou,uv.getY(i)*sz[f][1]+ov)}
  g.rotateY(ry);g.translate(x,y,z);if(!bucket.has(m))bucket.set(m,[]);bucket.get(m).push(g)};
 const flush=()=>{for(const[m,gs]of bucket){add(mergeGeometries(gs),m)}bucket.clear()};

 /* ---------- 강바닥(모래·자갈) ---------- */
 {const D=SB[3][0]-NB[0][0],m=mat(ph('yard2.jpg',(X1-X0)/6,D/6),[1.1,1.06,.98]);const p=add(new THREE.PlaneGeometry(X1-X0,D).rotateX(-Math.PI/2),m,{cast:false,grade:'-'});p.position.set((X0+X1)/2,-.04,NB[0][0]+D/2)}
 /* ---------- 제방 둑(풀) 두 줄: 단면을 x로 길게 뽑음 ---------- */
 {const gt=ph('grass.jpg',1,1);const gm=mat(gt,[.82,.9,.62]);
  for(const P of[NB,SB]){const sh=new THREE.Shape();sh.moveTo(P[0][0],-.05);for(const[z,y]of P)sh.lineTo(z,y);sh.lineTo(P[P.length-1][0],-.05);
   const g=new THREE.ExtrudeGeometry(sh,{depth:X1-X0,bevelEnabled:false});const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4);
   g.rotateY(-Math.PI/2);g.translate(X1,0,0);add(g,gm,{cast:false,grade:'-'})}
  /* 걸어 오르내리는 둑: 경사를 낮은 단으로 */
  const steps=(za,zb,ya,yb,n)=>{for(let i=0;i<n;i++){const z0=za+(zb-za)*i/n,z1=za+(zb-za)*(i+1)/n,y=ya+(yb-ya)*(i+.5)/n;S.push({x0:X0,x1:X1,y0:-9,y1:Math.max(.05,y),z0:Math.min(z0,z1),z1:Math.max(z0,z1)})}};
  steps(36,39,0,TOP,4);S.push({x0:X0,x1:X1,y0:-9,y1:TOP,z0:39,z1:41});steps(41,45.5,TOP,0,4);
  steps(Z1-4.5,Z1,0,TOP,4);S.push({x0:X0,x1:X1,y0:-9,y1:TOP,z0:Z1,z1:Z1+2.2});steps(Z1+2.2,Z1+5.2,TOP,0,4)}
 /* ---------- 물줄기: 넓은 강바닥 안에 굽이진 얕은 물 셋 ---------- */
 {const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#2c4846';q.fillRect(0,0,256,256);for(let i=0;i<90;i++){q.strokeStyle='rgba(200,222,220,'+(.04+r()*.07)+')';q.lineWidth=1.2;q.beginPath();q.ellipse(r()*256,r()*256,8+r()*22,2+r()*3,0,0,7);q.stroke()}
  const wt=new THREE.CanvasTexture(c);wt.colorSpace=THREE.SRGBColorSpace;wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(1/3.5,1/3.5);
  const wm=new THREE.MeshStandardMaterial({map:wt,roughness:.12,metalness:.1});NG.userData.water=wt;
  for(const[zc,w,amp,ph0,xa,xb]of[[79,36,8,1.7,X0,X1],[54,11,4,0,-120,90],[101,10,4,3.1,-90,140],[64,6,3,2.2,-10,130]]){const sh=new THREE.Shape(),n=140;const wd=x=>{const t=(x-xa)/(xb-xa);return xa===X0?1:Math.pow(Math.sin(Math.PI*t),.6)};const zz=x=>zc+amp*Math.sin(x*.021+ph0)+2.2*Math.sin(x*.067+ph0*2);
   for(let i=0;i<=n;i++){const x=xa+(xb-xa)*i/n,z=zz(x)-w/2*wd(x)*(1+.25*Math.sin(x*.09+ph0));i?sh.lineTo(x,-z):sh.moveTo(x,-z)}
   for(let i=n;i>=0;i--){const x=xa+(xb-xa)*i/n,z=zz(x)+w/2*wd(x)*(1+.2*Math.sin(x*.07+ph0*3));sh.lineTo(x,-z)}
   const g=new THREE.ShapeGeometry(sh).rotateX(-Math.PI/2);const o=add(g,wm,{cast:false,grade:'-'});o.position.y=-.015;o.userData.fin=null}}
 /* ---------- 냇돌: 물가에 닳은 돌 ---------- */
 if(!mini){const rg=mergeVertices(new THREE.DodecahedronGeometry(1,1).deleteAttribute('normal').deleteAttribute('uv'));const P=rg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);const k=1+.15*Math.sin(x*5.3+y*2.9)+.09*Math.sin(z*7.1-x*2.4);P.setXYZ(i,x*k,y*k*.55,z*k)}rg.computeVertexNormals();
  const rm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95});rm.userData.fin=null;const NR=420,im=new THREE.InstancedMesh(rg,rm,NR),o=new THREE.Object3D(),col=new THREE.Color();let k=0;
  for(let t=0;t<NR*4&&k<NR;t++){const x=X0+20+r()*(X1-X0-40);if(Math.abs(x)<4)continue;const z=r()<.5?44.5+r()*5:Z1-9+r()*4.5;const s=.12+r()*r()*.5;o.position.set(x,-.02,z);o.rotation.set(0,r()*6,0);o.scale.set(s*(1+r()*.5),s,s*(1+r()*.4));o.updateMatrix();im.setMatrixAt(k,o.matrix);col.setHSL(.09,.05+r()*.05,.5+r()*.2);im.setColorAt(k,col);k++}
  im.count=k;im.receiveShadow=true;im.userData.grade='-';NG.add(im)}
 /* ---------- 갈대: 강바닥·둑 아래 무리 ---------- */
 if(!mini){const c=document.createElement('canvas');c.width=128;c.height=256;const q=c.getContext('2d');for(let i=0;i<40;i++){const x=20+r()*88,h=120+r()*130,bx2=x+(r()-.5)*70;q.fillStyle=`hsl(${40+r()*14},${28+r()*22}%,${42+r()*22}%)`;q.beginPath();q.moveTo(x-2.5,256);q.quadraticCurveTo(x+(bx2-x)*.3,256-h*.6,bx2,256-h);q.quadraticCurveTo(x+(bx2-x)*.3+3,256-h*.6,x+2.5,256);q.fill();if(r()<.6){q.fillStyle=`hsl(36,30%,${70+r()*12}%)`;q.beginPath();q.ellipse(x+(r()-.5)*28,256-h+6,4,16,(r()-.5)*.5,0,7);q.fill()}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({map:t,alphaTest:.5,side:THREE.DoubleSide,roughness:1});m.userData.fin=null;
  const g1=new THREE.PlaneGeometry(1.4,2.2);g1.translate(0,1.1,0);const g2=g1.clone().rotateY(Math.PI/2);const g=mergeGeometries([g1,g2]);
  const NR=360,im=new THREE.InstancedMesh(g,m,NR),o=new THREE.Object3D();let k=0;
  for(let t2=0;t2<NR*5&&k<NR;t2++){const x=X0+15+r()*(X1-X0-30);if(Math.abs(x)<6)continue;const z=44+r()*(Z1-48);const edge=r()<.5;if(!edge&&r()<.75)continue;const s=.6+r()*.7;o.position.set(x,0,z);o.rotation.set(0,r()*6,0);o.scale.set(s,s*(.8+r()*.5),s);o.updateMatrix();im.setMatrixAt(k++,o.matrix)}
  im.count=k;im.userData.grade='-';NG.add(im)}
 /* ---------- 버드나무: 둑 위, 다리에서 떨어져 ---------- */
 if(!mini){const tr=new THREE.MeshStandardMaterial({color:0x4a3c2c,roughness:.95});const lc=document.createElement('canvas');lc.width=128;lc.height=512;const q=lc.getContext('2d');for(let i=0;i<16;i++){const x0=6+r()*116,len=200+r()*300,dx=(r()-.5)*.25;let xx=x0;q.strokeStyle='rgba(90,80,50,.8)';q.lineWidth=1;q.beginPath();q.moveTo(x0,0);q.lineTo(x0+dx*len/5,len);q.stroke();for(let t=4;t<len;t+=5){xx+=dx;q.fillStyle=`hsl(${70+r()*25},${40+r()*25}%,${32+r()*22}%)`;q.beginPath();q.ellipse(xx+(r()-.5)*5,t,1.4+r()*1.4,4+r()*3,(r()-.5)*.8,0,7);q.fill()}}
  const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;const lm=new THREE.MeshStandardMaterial({map:lt,alphaTest:.45,side:THREE.DoubleSide,roughness:.9});lm.userData.fin=null;
  const tg=[],lg=[];for(const zb of[40,Z1+1.1])for(let x=-150;x<=150;x+=8+r()*7){if(Math.abs(x)<9)continue;const xx=x+(r()-.5)*4,zz=zb+(r()-.5)*1.2,H=4.6+r()*2.6;
   const t=new THREE.CylinderGeometry(.2,.38,H,7);t.rotateZ((r()-.5)*.25);t.translate(xx,TOP+H/2-.1,zz);tg.push(t);
   for(let j=0;j<42;j++){const a=r()*6.28,rr=.3+r()*3.4,hl=3+r()*3;const p=new THREE.PlaneGeometry(1.5,hl);p.translate(0,-hl/2,0);p.rotateX(-.12-rr*.05);p.rotateY(a+1.57);p.translate(xx+Math.cos(a)*rr,TOP+H+.4+r()*1.2-rr*.25,zz+Math.sin(a)*rr);lg.push(p)}}
  add(mergeGeometries(tg),tr,{grade:'-'});const lo=add(mergeGeometries(lg),lm,{grade:'-'});lo.userData.fin=null}
 /* ---------- 다리: 돌기둥 3행 26열 → 멍에돌 → 판석 ---------- */
 {const GT=ph('gidan.jpg',.16,.16);const gm=k=>mat(GT,[1.08*k,1.05*k,1*k],{roughness:.93});const g1=gm(1),g2=gm(.9),g3=gm(1.06),gd=gm(.78);
  const BY=TOP-.45;/* 멍에돌 밑 */
  for(let c=0;c<N;c++){const z=Z0+c*SP;for(const x of[-1.55,0,1.55]){const b=Math.max(-.3,gy(z)-.25),h=BY-b,s=.4+r()*.06;bx(c%3?g1:g2,s,h,s,x+(r()-.5)*.04,b+h/2,z+(r()-.5)*.05,(r()-.5)*.05);S.push({cx:x,cz:z,r:.26,y0:-9,y1:BY})}
   bx(g2,W+.2,.25,.5,0,BY+.125,z,(r()-.5)*.01)}
  /* 판석: 칸마다 일곱 장, 결 방향 길게. 높이·색 조금씩 다르게(닳은 돌다리) */
  const n=7,pw=(W-.5)/n;for(let c=0;c<N-1;c++){const zm=Z0+(c+.5)*SP;for(let j=0;j<n;j++)bx([g1,g2,g3][(j+c*2)%3],pw-.035,.2,SP-.05,-(W-.5)/2+pw*(j+.5),BY+.25+.1+(r()-.5)*.025,zm);
   for(const sx of[-1,1])bx(gd,.25,.26,SP-.02,sx*(W/2-.125),BY+.25+.13,zm)}
  /* 다리 머리 돌계단(남문 쪽은 둑 오르는 길에 붙임) */
  for(let i=0;i<4;i++){const h=(i+1)*TOP/4;bx(g2,W-.2,h,.75,0,h/2,36.375+i*.75);bx(g2,W-.2,h,.75,0,h/2,Z1+5.2-.375-i*.75)}
  flush();
  S.push({x0:-W/2,x1:W/2,y0:BY,y1:TOP,z0:Z0,z1:Z1})}
 /* ---------- 고려견 4기: 다리 머리 양쪽 법수(돌기둥) 위 ---------- */
 {const GT2=ph('gidan.jpg',.3,.3);const pm=mat(GT2,[1.02,1,.95],{roughness:.95});
  /* 화강암 결: 점박이 캔버스, 모델엔 UV가 없어 위치로 둘러 씌움 */
  const gc=document.createElement('canvas');gc.width=gc.height=256;const q=gc.getContext('2d');q.fillStyle='#b3ada3';q.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const v=r();q.fillStyle=v<.42?`rgba(28,26,25,${.45+r()*.5})`:v<.8?`rgba(245,242,236,${.35+r()*.5})`:`rgba(160,128,100,${.3+r()*.4})`;const w=.8+r()*2.6;q.fillRect(r()*256,r()*256,w,w*(.6+r()*.8))}for(let i=0;i<40;i++){q.fillStyle=`rgba(70,90,60,${.05+r()*.08})`;q.beginPath();q.arc(r()*256,r()*256,6+r()*20,0,7);q.fill()}
  const gt=new THREE.CanvasTexture(gc);gt.colorSpace=THREE.SRGBColorSpace;gt.wrapS=gt.wrapT=THREE.RepeatWrapping;
  const dm=new THREE.MeshStandardMaterial({map:gt,roughness:.93});dm.userData.fin=null;
  const heads=[[Z0-1.05,Math.PI/2],[Z1+1.05,-Math.PI/2]];
  for(const[z,ry]of heads)for(const sx of[-1,1]){const x=sx*(W/2+.55),b=TOP;
   const bs=new THREE.Mesh(new THREE.BoxGeometry(.72,.22,.72),pm);bs.position.set(x,b+.11,z);
   const sh=new THREE.Mesh(new THREE.BoxGeometry(.48,1.1,.48),pm);sh.position.set(x,b+.22+.55,z);
   const cp=new THREE.Mesh(new THREE.CylinderGeometry(.42,.38,.22,8),pm);cp.position.set(x,b+1.32+.11,z);cp.rotation.y=Math.PI/8;
   for(const o of[bs,sh,cp]){o.castShadow=!TOUCH;o.receiveShadow=true;o.userData.grade='추정';NG.add(o)}
   S.push({cx:x,cz:z,r:.42,y0:-9,y1:b+1.54});
   const g=new THREE.Group();g.position.set(x,b+1.54,z);g.rotation.y=ry+sx*.18;g.userData.grade='추정';NG.add(g);
   if(!mini)getModel('cheongju/goryeogyeon').then(src=>{if(!src)return;let GKM=null;try{const GM=materials().granite;if(GM){GKM=GM.clone();GKM.color=new THREE.Color(0xbdb5a8);GKM.roughness=.95}}catch(e){}const o=src.clone();o.traverse(e=>{if(!e.isMesh)return;const P=e.geometry.attributes.position;/* 12/10: 하얀 석고 덩어리처럼 보임 → 다보탑과 같은 화강암 사진 결, UV는 늘 새로 펴서 결이 고르게 */{e.geometry=e.geometry.clone();e.geometry.computeVertexNormals();const N=e.geometry.attributes.normal;const uv=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){const ax=Math.abs(N.getX(i)),ay=Math.abs(N.getY(i)),az=Math.abs(N.getZ(i));const x=P.getX(i),y=P.getY(i),z=P.getZ(i);let u,v;if(ay>ax&&ay>az){u=x;v=z}else if(ax>az){u=z;v=y}else{u=x;v=y}uv[i*2]=u*.9;uv[i*2+1]=v*.9}e.geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2))}e.material=GKM||dm;e.castShadow=!TOUCH;e.receiveShadow=true});o.scale.setScalar(1.0);g.add(o)})}}
 /* ---------- 건너편: 장터 가는 흙길과 초가 몇 채(다리가 어디로 이어졌는지 보이게) ---------- */
 {const yt=ph('yard.jpg',1,1);const ym=mat(yt,[1.45,1.33,1.1]);yt.repeat.set(3.4/2.4,30/2.4);const pth=add(new THREE.PlaneGeometry(3.4,30).rotateX(-Math.PI/2),ym,{cast:false,grade:'-'});pth.position.set(0,.02,Z1+5.2+15);
  if(!mini){placeHanok(NG,S,'choga1',-11,Z1+15,Math.PI/2,{TOUCH});placeHanok(NG,S,'sarang',12,Z1+17,-Math.PI/2,{TOUCH});placeHanok(NG,S,'choga1',-9.5,Z1+29,Math.PI/2,{TOUCH})}}
 /* ---------- 청남문(淸南門): 청주읍성 남문. 남석교는 이 문 밖에서 시작. 1911년 무렵 성과 함께 헐려 모습은 다른 읍성 남문(해미읍성 진남문 등)을 본떠 지음 ---------- */
 {const GW=12,GD=5.2,AW=3.6,AH=3.1,TOPY=4.3,zf=36.0;const ft=ph('fortwall.jpg',1/3.2,1/3.2);const fm=mat(ft,[1.0,1.0,1.02],{roughness:.95});
  const sh=new THREE.Shape();sh.moveTo(-GW/2,0);sh.lineTo(-AW/2,0);sh.lineTo(-AW/2,AH);sh.absarc(0,AH,AW/2,Math.PI,0,true);sh.lineTo(AW/2,0);sh.lineTo(GW/2,0);sh.lineTo(GW/2-.25,TOPY);sh.lineTo(-GW/2+.25,TOPY);sh.closePath();
  const geo=new THREE.ExtrudeGeometry(sh,{depth:GD,bevelEnabled:false,curveSegments:28});geo.translate(0,0,zf-GD);const gm=add(geo,fm,{grade:'추정'});
  const tm=new THREE.MeshStandardMaterial({color:0x8d877c,roughness:.95});const tp=new THREE.Mesh(new THREE.BoxGeometry(GW-.5,.14,GD),tm);tp.position.set(0,TOPY+.07,zf-GD/2);tp.userData.grade='추정';NG.add(tp);
  /* 홍예 무지개돌·문설주 돌(안팎 두 면) */const rm=new THREE.MeshStandardMaterial({color:0xbab2a2,roughness:.85});rm.userData.fin=null;const vs=[];const n=13;
  for(const fz of[zf+.02,zf-GD-.02]){for(let i=0;i<n;i++){const a=Math.PI-i/(n-1)*Math.PI;const g=new THREE.BoxGeometry(.5,.36,.42);g.rotateZ(a-Math.PI/2);g.translate(Math.cos(a)*(AW/2+.18),AH+Math.sin(a)*(AW/2+.18),fz);vs.push(g)}for(const sx of[-1,1])for(let y=0;y<AH;y+=.62){const g=new THREE.BoxGeometry(.42,.58,.42);g.translate(sx*(AW/2+.18),y+.29,fz);vs.push(g)}}
  const vm=add(mergeGeometries(vs),rm,{grade:'추정'});
  /* 문짝 두 짝: 활짝 열려 홍예 안 벽에 붙음, 쇠 띠 */if(!mini){const dm=new THREE.MeshStandardMaterial({color:0x6a4428,roughness:.8}),iron=new THREE.MeshStandardMaterial({color:0x2b2a28,metalness:.5,roughness:.5});for(const sx of[-1,1]){const d=new THREE.Mesh(new THREE.BoxGeometry(.14,AH+.4,AW/2),dm);d.position.set(sx*(AW/2-.12),(AH+.4)/2,zf-GD+1.4);d.userData.grade='추정';NG.add(d);for(let y=.4;y<AH;y+=.7){const st=new THREE.Mesh(new THREE.BoxGeometry(.16,.06,AW/2-.1),iron);st.position.set(sx*(AW/2-.12),y,zf-GD+1.4);st.userData.grade='추정';NG.add(st)}}}
  S.push({x0:-GW/2,x1:-AW/2,y0:-9,y1:TOPY+2,z0:zf-GD,z1:zf});S.push({x0:AW/2,x1:GW/2,y0:-9,y1:TOPY+2,z0:zf-GD,z1:zf});S.push({x0:-AW/2,x1:AW/2,y0:AH,y1:TOPY+2,z0:zf-GD,z1:zf});
  /* 문루: 사방 트인 3칸 누각, 팔작지붕, 붉은 기둥, 현판 淸南門 */const hall=buildHall({x:0,z:zf-GD/2,W:9,D:4.6,nx:3,nz:2,FY:TOPY,PH:3.0,roof:'hip',base:false,name:'淸南門',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none',mini,solids:[],light:false});hall.group.userData.grade='추정';NG.add(hall.group);
  spots.push({x:-3.2,y:0,z:zf-GD-1.6,r:2.2,t:'청남문',g:'추정',gs:'남문이 남석교 바로 앞에 있었다는 자리는 기록대로. 1911년 무렵 성과 함께 헐려 문 모습은 다른 읍성 남문을 본떠 지음',
   h:'청주읍성의 남쪽 문이에요. 이 문을 나서면 바로 무심천을 건너는 돌다리 남석교가 이어졌어요. 성 안의 남문과 북문을 잇던 길이 오늘의 성안길이에요. 청주읍성은 일제강점기에 헐려 지금은 성벽 일부만 다시 쌓아 두었어요.'})}
 /* ---------- 대보름 답교놀이 등불(작품 마지막 장면): 다리 양쪽 장대에 줄을 매고 청사초롱. 무이가 다리 머리에 오르면 남석교에서부터 차례로 켜져 건너편까지 번짐 ---------- */
 const LAN={n:0};
 if(!mini){const posts=[],lamps=[];for(let c=0;c<N;c++){const z=Z0+c*SP;for(const sx of[-1,1])posts.push([sx*(W/2-.12),z])}
  const pg=new THREE.CylinderGeometry(.045,.055,2.3,6);pg.translate(0,1.15,0);const pm=new THREE.MeshStandardMaterial({color:0x5a4530,roughness:.9});pm.userData.fin=null;
  const pi=new THREE.InstancedMesh(pg,pm,posts.length),o=new THREE.Object3D();posts.forEach(([x,z],i)=>{o.position.set(x,TOP,z);o.rotation.set(0,0,0);o.scale.set(1,1,1);o.updateMatrix();pi.setMatrixAt(i,o.matrix)});pi.castShadow=!TOUCH;NG.add(pi);
  /* 줄: 장대 꼭대기끼리 살짝 처지게 */const rp=[];for(const sx of[-1,1])for(let c=0;c<N-1;c++){const za=Z0+c*SP,zb=za+SP,x=sx*(W/2-.12);for(let k=0;k<6;k++){const t0=k/6,t1=(k+1)/6,sag=t=>.18*Math.sin(Math.PI*t);rp.push(x,TOP+2.25-sag(t0),za+SP*t0,x,TOP+2.25-sag(t1),za+SP*t1)}}
  const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));NG.add(new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0x3a2e22})));
  /* 초롱: 칸 가운데 줄에 하나씩(붉은 몸통·푸른 테 청사초롱) */for(const sx of[-1,1])for(let c=0;c<N-1;c++)lamps.push([sx*(W/2-.12),TOP+2.25-.18-.32,Z0+(c+.5)*SP,c]);
  const lc=document.createElement('canvas');lc.width=64;lc.height=128;const q=lc.getContext('2d');const gd=q.createLinearGradient(0,0,0,128);gd.addColorStop(0,'#2d4f9a');gd.addColorStop(.18,'#2d4f9a');gd.addColorStop(.2,'#e8503a');gd.addColorStop(.8,'#e8503a');gd.addColorStop(.82,'#2d4f9a');gd.addColorStop(1,'#2d4f9a');q.fillStyle=gd;q.fillRect(0,0,64,128);q.strokeStyle='rgba(90,30,20,.35)';for(let y=30;y<100;y+=10){q.beginPath();q.moveTo(0,y);q.lineTo(64,y);q.stroke()}
  const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;const lm=new THREE.MeshBasicMaterial({map:lt,color:0xffffff,toneMapped:false});lm.userData.fin=null;
  const lg=new THREE.CylinderGeometry(.17,.17,.46,10);const li=new THREE.InstancedMesh(lg,lm,lamps.length);lamps.forEach(([x,y,z],i)=>{o.position.set(x,y,z);o.updateMatrix();li.setMatrixAt(i,o.matrix);li.setColorAt(i,new THREE.Color(.32,.28,.26))});li.instanceColor.needsUpdate=true;NG.add(li);
  /* 앞장서 가는 불빛 몇 개만 실제 빛으로(성능) */const PL=[];for(let i=0;i<4;i++){const l=new THREE.PointLight(0xffa860,0,9,1.6);NG.add(l);PL.push(l)}
  /* 빛무리: 등마다 둥근 빛(더하기 섞기), 켜진 만큼 밝게 */const hc=document.createElement('canvas');hc.width=hc.height=64;const hq=hc.getContext('2d');const rg2=hq.createRadialGradient(32,32,0,32,32,32);rg2.addColorStop(0,'rgba(255,200,130,1)');rg2.addColorStop(.35,'rgba(255,150,70,.45)');rg2.addColorStop(1,'rgba(255,120,40,0)');hq.fillStyle=rg2;hq.fillRect(0,0,64,64);
  const hp=new Float32Array(lamps.length*3),hcol=new Float32Array(lamps.length*3);lamps.forEach(([x,y,z],i)=>{hp.set([x,y,z],i*3)});const hg=new THREE.BufferGeometry();hg.setAttribute('position',new THREE.BufferAttribute(hp,3));hg.setAttribute('color',new THREE.BufferAttribute(hcol,3));
  const hm=new THREE.PointsMaterial({size:1.6,map:new THREE.CanvasTexture(hc),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true,toneMapped:false});hm.userData.fin=null;const halo=new THREE.Points(hg,hm);halo.userData.grade='-';NG.add(halo);
  Object.assign(LAN,{lamps,li,PL,halo,on:false,t:0,lit:new Float32Array(lamps.length)})}
 const lanTick=(dt,P)=>{if(!LAN.li)return;/* 12/12: 밤이면 처음부터 등이 켜져 있음(답교놀이 밤 다리, 다리에 올라야만 켜지던 것 → 밤 풍경이 낮을 어둡게만 한 꼴) */if(!LAN.on&&window.__WX&&window.__WX.night){LAN.on=true;LAN.t=60}if(!LAN.on&&P&&Math.abs(P.x)<W/2+1.5&&P.z>Z0-3&&P.z<Z0+6&&P.y>1.2){LAN.on=true;LAN.t=0}
  if(!LAN.on)return;LAN.t+=dt;const front=LAN.t*5.5;/* 초당 5.5m씩 남쪽으로 번짐 */const c=new THREE.Color();let any=false;
  LAN.lamps.forEach(([x,y,z],i)=>{const want=z-Z0<front?1:0;if(LAN.lit[i]<want){LAN.lit[i]=Math.min(1,LAN.lit[i]+dt*2.2);any=true}const k=LAN.lit[i],fl=k*(.92+.08*Math.sin(LAN.t*7+i*1.7));c.setRGB(.32+.98*fl,.28+.72*fl,.26+.4*fl);LAN.li.setColorAt(i,c);const ha=LAN.halo.geometry.attributes.color;ha.setXYZ(i,fl,fl*.85,fl*.6)});LAN.li.instanceColor.needsUpdate=true;LAN.halo.geometry.attributes.color.needsUpdate=true;
  const fz=Math.min(Z0+front,Z1);LAN.PL.forEach((l,i)=>{l.position.set(i%2?1.8:-1.8,TOP+1.6,fz-i*3);l.intensity=fz-i*3>Z0?4.5:0})};
 /* ---------- 걸음마다 판석이 밝아짐(성안길 밤가게 안): 올라선 칸 판석이 은은히 빛나고 지나온 칸은 천천히 식어 발자취가 남음 ---------- */
 const STEP={};if(!mini){const g=new THREE.PlaneGeometry(W-.3,SP-.25).rotateX(-Math.PI/2);const cv=document.createElement('canvas');cv.width=64;cv.height=128;const cx=cv.getContext('2d');const gr=cx.createRadialGradient(32,64,2,32,64,62);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.22,'rgba(255,255,255,.9)');gr.addColorStop(.5,'rgba(255,255,255,.32)');gr.addColorStop(.8,'rgba(255,255,255,.06)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,64,128);const gt=new THREE.CanvasTexture(cv);gt.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({color:0xffffff,map:gt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});m.userData.fin=null;const im=new THREE.InstancedMesh(g,m,N-1),o=new THREE.Object3D();for(let c=0;c<N-1;c++){o.position.set(0,TOP+.035,Z0+(c+.5)*SP);o.updateMatrix();im.setMatrixAt(c,o.matrix);im.setColorAt(c,new THREE.Color(0,0,0))}im.instanceColor.needsUpdate=true;im.userData.grade='-';im.renderOrder=2;NG.add(im);Object.assign(STEP,{im,lv:new Float32Array(N-1)})}
 const stepTick=(dt,P)=>{if(!STEP.im)return;const on=P&&Math.abs(P.x)<W/2&&P.y>TOP-.3&&P.z>Z0&&P.z<Z1;const cur=on?Math.floor((P.z-Z0)/SP):-1;const c=new THREE.Color();let ch=false;for(let i=0;i<N-1;i++){const v=STEP.lv[i];const nv=i===cur?Math.min(1,v+dt*3):Math.max(0,v-dt*.12);if(nv!==v){STEP.lv[i]=nv;ch=true;const k=nv*nv;c.setRGB(2.1*k,1.15*k,.4*k);STEP.im.setColorAt(i,c)}}if(ch)STEP.im.instanceColor.needsUpdate=true};
 /* ---------- 표지석 「南石橋」: 남문 쪽 다리 머리 ---------- */
 {const c=document.createElement('canvas');c.width=128;c.height=320;const q=c.getContext('2d');q.fillStyle='#8f8a80';q.fillRect(0,0,128,320);for(let i=0;i<900;i++){q.fillStyle=`rgba(${r()<.5?40:225},${r()<.5?38:220},36,${.15+r()*.3})`;q.fillRect(r()*128,r()*320,1.5,1.5)}q.fillStyle='rgba(38,32,26,.88)';q.font='bold 74px serif';q.textAlign='center';for(const[i,ch]of['南','石','橋'].entries())q.fillText(ch,64,95+i*92);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sm=new THREE.MeshStandardMaterial({color:0x9a958b,roughness:.95});const fm=new THREE.MeshStandardMaterial({map:t,roughness:.95});
  const st=new THREE.Mesh(new THREE.BoxGeometry(.5,1.25,.32),[sm,sm,sm,sm,sm,fm]);st.position.set(W/2+2.2,TOP+.62,40.05);st.rotation.y=Math.PI;st.castShadow=!TOUCH;st.userData.grade='-';NG.add(st)}
 spots.push({x:0,y:TOP,z:Z0+3.5,r:2.4,t:'남석교',g:'자료',gs:'길이 80.85m·너비 4.10m·높이 약 2m, 돌기둥 3행 26열 위 판석은 기록대로(2004 발굴). 판석 하나하나의 모양은 본떠 지음',
  h:'청주읍성 남문 밖 무심천을 건너던 돌다리예요. 길이 80.85m, 너비 4.1m로 옛 돌다리 가운데 손꼽히게 길어요. 돌기둥을 세 줄, 스물여섯 열로 세우고 그 위에 널빤지처럼 깎은 화강석을 대청마루 놓듯 이어 얹었어요. 1530년 『신증동국여지승람』에 이미 나와 고려 때 놓았다고 보기도 해요. 대보름이면 사람들이 다리에 등불을 달고 다리를 밟으며 한 해 건강을 빌었어요(답교놀이). 다리 머리에 올라서면 등불이 여기서부터 하나씩 켜져요. 1930년대 초 물길을 고치고 시장이 들어서면서 땅에 묻혀, 지금은 육거리시장 아래에 잠들어 있어요. (출처: 디지털청주문화대전, 서울신문 2018)'});
 spots.push({x:W/2+1.4,y:TOP,z:Z0-2.2,r:1.8,t:'고려견',g:'추정',gs:'다리 머리 양쪽 2기씩 4기라는 자리는 기록대로. 모습은 남은 세 기를 본뜬 작품 속 고려견을 깎아 지음',
  h:'남석교 다리 머리 양쪽에 두 마리씩, 모두 네 마리가 서 있던 돌 개예요. 정식 이름은 「남석교 석조견상」, 흔히 "고려견"이라 불러요. 다리 난간 끝 돌기둥(법수) 위에서 다리를 건너는 사람들을 지켰지요. 지금은 세 마리가 남아 있어요. 충북대박물관에 한 마리(윗부분이 깨짐), 청주대 용암사에 두 마리가 있어요. (출처: 디지털청주문화대전)'});
 /* 바깥 숲·바위가 강바닥과 둑 위에 나지 않게: 처음 몇 초 동안 이 구역의 들러리 물체를 걷어 냄 */
 const inZ=(x,z)=>x>X0-5&&x<X1+5&&z>35.6&&z<Z1+6;let tt=0,pass=0;
 const clear=()=>{const sc=NG.parent&&NG.parent.parent;if(!sc)return;const m4=new THREE.Matrix4(),p=new THREE.Vector3(),q4=new THREE.Quaternion(),s=new THREE.Vector3(),wp=new THREE.Vector3();
  sc.traverse(o=>{let a=o;while(a){if(a===NG||a===G)return;a=a.parent}
   if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);m4.decompose(p,q4,s);p.applyMatrix4(o.matrixWorld);if(inZ(p.x,p.z)&&p.y<8){s.set(0,0,0);m4.compose(p.applyMatrix4(new THREE.Matrix4().copy(o.matrixWorld).invert()),q4,s);o.setMatrixAt(i,m4);o.instanceMatrix.needsUpdate=true}}}
   else if(o.isMesh&&!o.isSkinnedMesh&&o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius>14)return;o.getWorldPosition(wp);if(inZ(wp.x,wp.z)&&wp.y<10)o.visible=false}})};
 const tick=(dt,P)=>{try{lanTick(dt,P)}catch(e){}try{stepTick(dt,P)}catch(e){}if(NG.userData.water)NG.userData.water.offset.x+=dt*.012;if(pass<3){tt+=dt;if(tt>[1,4,9][pass]){pass++;try{clear()}catch(e){}}}};
 return {tick,Z0,Z1,TOP,level:P=>P.z>35.5&&P.z<Z1+6?(Math.abs(P.x)<3&&P.y>1.2?'남석교':'무심천 옛 물줄기'):null};
}

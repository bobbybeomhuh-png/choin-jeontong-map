/* 부여 왕릉원(능산리) 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·발굴 보고 수치로 간추려 지음(배치는 어림, 크기는 실제에 가깝게).
   부여 왕릉원(사적, 옛 이름 능산리 고분군): 사비 도읍 때 백제 왕들의 무덤. 가운데 무리에 굴식 돌방무덤 일곱 기가 앞뒤 두 줄로 능산 남쪽 비탈에 앉음.
   동하총(1호) 돌방 벽에 사신도(동 청룡·서 백호·남 주작·북 현무), 천장에 연꽃과 구름이 그려져 있음.
   능산리 절터(능사): 왕릉원과 나성 사이. 중문-목탑-금당-강당이 한 줄(1탑 1금당). 1993년 강당 서쪽 공방터 물웅덩이에서 백제 금동대향로,
   1995년 목탑 터에서 「창왕 13년(567) 공주가 사리를 공양」이라 새긴 돌 사리감이 나옴.
   부여 나성: 사비 도성 동쪽을 두른 바깥 성(흙을 다져 쌓고 바깥쪽에 돌을 댐). 2015 유네스코 세계유산 백제역사유적지구.
   놀이: 사신도 제자리 놓기(나침반을 보고 네 신령 동물을 벽에 놓기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {fortWall,stoneMat} from './seongkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
export function buildNungsan(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(567);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 남쪽은 평평한 들(절터), 북쪽 z<-30부터 능산 비탈이 오르고 뒤에 둥근 능산 봉우리 */
 const H=(x,z)=>12*ss((-z-30)/70)+18*ss(1-Math.hypot((x-30)/80,(z+125)/45))+.3*Math.sin(x*.09+z*.05)*ss((-z-24)/20);
 const TX=-42;/* 절터 가운데 줄 */
 const sd=(x,z,P)=>{let d=1e9;for(let i=0;i<P.length-1;i++){const[ax,az]=P[i],[bx,bz]=P[i+1];const vx=bx-ax,vz=bz-az,l=vx*vx+vz*vz;let t=l?((x-ax)*vx+(z-az)*vz)/l:0;t=Math.max(0,Math.min(1,t));d=Math.min(d,Math.hypot(x-ax-vx*t,z-az-vz*t))}return d};
 const PATHS=[[[10,72],[10,40],[TX,40],[TX,34]],[[10,40],[31,-24],[31,-30]],[[TX,30],[TX,-36]],[[-2,-31],[68,-31]],[[TX,40],[-80,40]]];
 const onPath=(x,z,w=1.8)=>PATHS.some(P=>sd(x,z,P)<w);
 const NAX=z=>-86+3*Math.sin(z*.03);/* 나성 가운데 줄 x */
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=196+(r()*59|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[64,64]);
  const g=new THREE.PlaneGeometry(260,240,220,200);g.rotateX(-Math.PI/2);const p=g.attributes.position;const col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const sl=Math.abs(H(x+1,z)-H(x-1,z))+Math.abs(H(x,z+1)-H(x,z-1));
   if(onPath(x,z))c.set('#bba886').offsetHSL(0,0,(r()-.5)*.04);else if(x>-72&&x<-12&&z>-40&&z<36)c.set('#86a04e').offsetHSL(.01*(r()-.5),0,(r()-.5)*.04);else if(z<-72||x>80||x<-92)c.set(sl>1.2?'#5a6038':'#5e7036').offsetHSL(0,0,(r()-.5)*.05);else c.set('#7a984a').offsetHSL(.012*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m);if(!mini)fastGround(m,H,[130,120])}
 /* 왕릉 일곱 기(앞줄 하총 셋, 뒷줄 상총 셋, 동쪽 7호). 실제 봉분 지름 약 17~20m, 높이 4~5m */
 const MOUNDS=[[14,-44,8.5,'서하총'],[31,-42,9,'중하총'],[48,-41,9.5,'동하총'],[16,-64,8,'서상총'],[33,-63,8.5,'중상총'],[50,-62,8.5,'동상총'],[66,-51,7,'7호']];
 const MB=[];
 {const gt=new THREE.TextureLoader().load(new URL('../textures/photo/grass.jpg',import.meta.url).href);gt.colorSpace=THREE.SRGBColorSpace;gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(9,3);gt.anisotropy=8;const gm=M(0x8cb064,{roughness:1,map:gt});gm.userData.fin='photo';
  const prof=[];for(let i=0;i<=26;i++){const t=i/26;prof.push(new THREE.Vector2(t,Math.pow(1-t*t,1.35)))}prof.reverse();const LG=new THREE.LatheGeometry(prof,48);
  for(const[x,z,R]of MOUNDS){let lo=1e9;for(let k=0;k<16;k++){const a=k/16*Math.PI*2;lo=Math.min(lo,H(x+Math.cos(a)*R,z+Math.sin(a)*R))}const hh=R*.52;const m=new THREE.Mesh(LG,gm);m.scale.set(R,hh,R);m.position.set(x,lo-.25,z);m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m);MB.push(lo-.25);solids.push({cx:x,cz:z,r:R*.86,y0:lo-5,y1:lo+hh})}}
 /* 동하총 들머리(돌방으로 들어가는 연도 앞 돌문, 실제는 닫혀 있고 모형관에서 봄) */
 const DX=48,DZ=-41+9.5*.8;{const SM=stoneMat();const y=H(DX,DZ+1.5);const add=(w,h,d,x,yy,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),SM);b.position.set(x,yy,z);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b)};
  add(.55,2.1,3.2,DX-1.15,y+1.05,DZ);add(.55,2.1,3.2,DX+1.15,y+1.05,DZ);add(2.9,.5,3.4,DX,y+2.3,DZ);add(1.8,1.9,.26,DX,y+.95,DZ-.9);
  for(let k=0;k<4;k++)add(2.2,.16,.9,DX,H(DX,DZ+2.2+k*.95)+.06,DZ+2.2+k*.95)}
 /* 능산리 절터: 회랑 안에 중문·목탑·금당·강당 터(기단+주춧돌). 기단 위로 올라설 수 있음 */
 const PLATS=[];/* 12/08: 성돌 재질이 판자처럼 보여 → 화강암 결 */const SM=M(0xb2ac9e,{map:tex(256,256,(q,w,h)=>{q.fillStyle='#d8d4ca';q.fillRect(0,0,w,h);for(let i=0;i<7000;i++){const v=150+(r()*90|0);q.fillStyle=`rgba(${v},${v-4},${v-12},.5)`;q.fillRect(r()*w,r()*h,2,2)}q.strokeStyle='rgba(70,66,58,.45)';q.lineWidth=2;for(let y=0;y<h;y+=64){q.beginPath();q.moveTo(0,y);q.lineTo(w,y);q.stroke();for(let x=(y/64%2)*48;x<w;x+=96){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+64);q.stroke()}}},[1,1])});
 const plat=(x,z,w,d,h,nx,nz)=>{const y=H(x,z);const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),SM);b.position.set(x,y+h/2-.06,z);b.receiveShadow=b.castShadow=true;G.add(b);cam.push(b);PLATS.push([x-w/2,x+w/2,z-d/2,z+d/2,y+h-.06]);
  if(nx){const cs=new THREE.CylinderGeometry(.4,.48,.2,10);for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){const s=new THREE.Mesh(cs,SM);s.position.set(x-w/2+.9+(w-1.8)*i/nx,y+h+.04,z-d/2+.9+(d-1.8)*j/nz);s.castShadow=true;G.add(s)}}};
 plat(TX,26,13,7.5,.4,3,1);/* 중문 */plat(TX,6,11.8,11.8,.5,0,0);/* 목탑 */plat(TX,-11,21.6,16.2,.6,5,3);/* 금당 */plat(TX,-29,28,12.4,.5,7,2);/* 강당 */
 /* 회랑(동서남북, 남쪽 가운데는 중문) */for(const[x0,x1,z0,z1,n,m]of[[-70,-48.5,27,31,5,1],[-35.5,-14,27,31,5,1],[-70,-66,-36,27,1,15],[-18,-14,-36,27,1,15],[-70,-14,-40,-36,13,1]])plat((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,.3,n,m);
 /* 목탑 터: 가운데 심초석과 돌 사리감(높이 74cm, 앞에 둥근 감실) */{const y=H(TX,6)+.44;const s=new THREE.Mesh(new THREE.BoxGeometry(1.3,.3,1.3),SM);s.position.set(TX,y+.15,6);G.add(s);
  const ST=tex(128,192,(q,w,h)=>{q.fillStyle='#b4ae9e';q.fillRect(0,0,w,h);for(let i=0;i<500;i++){q.fillStyle=`rgba(${90+r()*60|0},${90+r()*60|0},${80+r()*50|0},.25)`;q.fillRect(r()*w,r()*h,2,2)}q.fillStyle='#3a362e';q.beginPath();q.moveTo(34,170);q.lineTo(34,80);q.arc(64,80,30,Math.PI,0);q.lineTo(94,170);q.fill();q.fillStyle='#5a5448';q.font='bold 13px serif';q.textAlign='center';q.fillText('百濟昌王',20,40);q.fillText('十三季',108,40)});
  const sm=M(0xb4ae9e);const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.74,.5),[sm,sm,sm,sm,new THREE.MeshStandardMaterial({map:ST,roughness:.9}),sm]);b.position.set(TX,y+.3+.37,6.2);b.castShadow=true;G.add(b);cam.push(b);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.06,.36,.18,4),sm);cap.rotation.y=Math.PI/4;cap.position.set(TX,y+.3+.74+.09,6.2);G.add(cap)}
 /* 목탑 상상선: 사라진 오층 목탑(높이 약 38m로 짐작)을 금빛 선으로만 세움 */let GH=null;if(!mini){GH=new THREE.Group();const LM=new THREE.LineBasicMaterial({color:0xffd890,transparent:true,opacity:.42,depthWrite:false});let y=H(TX,6)+.5,w=9.6;
  for(let i=0;i<5;i++){const hh=i?3.9:5.2;const bx=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,hh,w)),LM);bx.position.set(TX,y+hh/2,6);GH.add(bx);y+=hh;const rf=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.ConeGeometry(w*.95,1.6,4,1,true)),LM);rf.rotation.y=Math.PI/4;rf.position.set(TX,y+.4,6);GH.add(rf);y+=.9;w*=.86}
  const sp2=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(.18,.3,9,6,6)),LM);sp2.position.set(TX,y+4.5,6);GH.add(sp2);G.add(GH)}
 /* 공방터 물웅덩이(나무 테로 자리 표시)와 금동대향로(복제품 자리) */const PX=-63,PZ=-27;{const y=H(PX,PZ);const WM=M(0x6a4a2e);for(const[w,d,x,z]of[[3.2,.2,0,-1.5],[3.2,.2,0,1.5],[.2,3.2,-1.5,0],[.2,3.2,1.5,0]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.42,d),WM);b.position.set(PX+x,y+.2,PZ+z);b.castShadow=true;G.add(b)}
  const wt=new THREE.Mesh(new THREE.PlaneGeometry(2.8,2.8),M(0x3a4a3e,{roughness:.06,metalness:.35}));wt.rotation.x=-Math.PI/2;wt.position.set(PX,y+.3,PZ);G.add(wt);solids.push({x0:PX-1.7,x1:PX+1.7,z0:PZ-1.7,z1:PZ+1.7,y0:y-1,y1:y+.5});
  const QX=PX,QZ=PZ+3.6;const pd=new THREE.Mesh(new THREE.BoxGeometry(.9,1.0,.9),M(0x8a867c));pd.position.set(QX,y+.5,QZ);pd.castShadow=true;G.add(pd);cam.push(pd);const gl=new THREE.Mesh(new THREE.BoxGeometry(.96,.86,.96),new THREE.MeshStandardMaterial({color:0xddeeff,transparent:true,opacity:.14,roughness:.05,depthWrite:false}));gl.position.set(QX,y+1.44,QZ);G.add(gl);solids.push({cx:QX,cz:QZ,r:.7,y0:y-1,y1:y+1.9});
  if(!mini){const gl2=new GLTFLoader();const dr=new DRACOLoader();dr.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');gl2.setDRACOLoader(dr);gl2.load(new URL('../models/buyeo/hyangro.glb',import.meta.url).href,m=>{const o=m.scene;o.traverse(e=>{if(e.isMesh)e.castShadow=true});o.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o),s=b.getSize(new THREE.Vector3());const sc=.618/s.y;o.scale.setScalar(sc);o.position.set(QX-(b.min.x+b.max.x)/2*sc,y+1.02-b.min.y*sc,QZ-(b.min.z+b.max.z)/2*sc);G.add(o)})}}
 /* 나성: 흙을 다져 쌓은 둑(위 너비 약 4m, 높이 약 3.6m)에 바깥(서쪽)만 돌을 댐 */
 {const pts=[];for(let z=72;z>=-100;z-=4){const x=NAX(z);pts.push([x,z])}
  const gt=new THREE.TextureLoader().load(new URL('../textures/photo/grass.jpg',import.meta.url).href);gt.colorSpace=THREE.SRGBColorSpace;gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.anisotropy=8;const BM=M(0x8aa864,{roughness:1,map:gt});BM.userData.fin='photo';
  const rib=(prof,mat,uS)=>{const pos=[],uv=[],idx=[];let dist=0;for(let i=0;i<pts.length;i++){const[x,z]=pts[i];if(i)dist+=Math.hypot(x-pts[i-1][0],z-pts[i-1][1]);const y=H(x,z);prof.forEach(([u,v],j)=>{pos.push(x+u,y+v,z);uv.push(j*uS,dist/4)})}
   const n=prof.length;for(let i=0;i<pts.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+1,c2=a+n,d=c2+1;idx.push(a,c2,b,b,c2,d)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.material.side=THREE.DoubleSide;m.castShadow=m.receiveShadow=true;G.add(m);cam.push(m)};
  rib([[-3.6,3.5],[-1.8,3.7],[1.8,3.7],[4.5,2.2],[8.5,-.4]],BM,1.2);
  const ST=stoneMat().clone();rib([[-4.6,-.4],[-3.6,3.5]],ST,1);
  for(const[x,z]of pts)solids.push({cx:x,cz:z,r:3.6,y0:H(x,z)-2,y1:H(x,z)+4})}
 /* 길가 안내 비석 */{const st=(x,z,h,txt)=>{const ST=tex(96,384,(q,w,hh)=>{q.fillStyle='#8a867c';q.fillRect(0,0,w,hh);for(let i=0;i<400;i++){q.fillStyle=`rgba(${60+r()*60|0},${60+r()*60|0},${55+r()*60|0},.25)`;q.fillRect(r()*w,r()*hh,2,2)}q.fillStyle='#2a2620';q.font='bold 40px serif';q.textAlign='center';[...txt].forEach((ch,i)=>q.fillText(ch,w/2,52+i*46))});const b=new THREE.Mesh(new THREE.BoxGeometry(.7,h,.28),[M(0x8a867c),M(0x8a867c),M(0x8a867c),M(0x8a867c),new THREE.MeshStandardMaterial({map:ST,roughness:.9}),M(0x8a867c)]);const y=H(x,z);b.position.set(x,y+h/2+.3,z);b.castShadow=true;G.add(b);cam.push(b);const ba=new THREE.Mesh(new THREE.BoxGeometry(1.2,.3,.7),M(0x7a766c));ba.position.set(x,y+.15,z);G.add(ba);solids.push({cx:x,cz:z,r:.6,y0:y-1,y1:y+h+.4})};
  st(13.4,56,2.4,'扶餘王陵園');st(TX+5,36,2.0,'陵山里寺址')}
 /* 솔숲(능산 비탈·둘레) + 들 가장자리 활엽수 */
 const clear=(x,z)=>MOUNDS.some(([mx,mz,R])=>Math.hypot(x-mx,z-mz)<R+4)||x>-74&&x<-10&&z>-44&&z<38||onPath(x,z,4)||Math.abs(x-NAX(z))<7||Math.hypot(x-NAX(40)-7,z-40)<9||x>-2&&x<74&&z>-34&&z<-28||Math.abs(x-DX)<4&&z>DZ-2&&z<DZ+8;
 const PN=[];for(let i=0;i<2200&&PN.length<150;i++){const x=-112+r()*210,z=-108+r()*170;if(clear(x,z))continue;if(z>-24&&x>-74&&x<70)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
 if(!mini){const BL=[];for(const[x,z]of[[-34,66],[44,66],[-70,62],[74,40]]/* 12/08 들 안 나무는 걷어 냄(실제 트인 잔디밭) */){BL.push([x,H(x,z),z,1.2,2.6,[0x6e8a3a,0x7a9440,0x5e7a34][BL.length%3]])}try{plantBroad(G,BL,{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:-14,ax:132,az:120,rise:.5,hmax:44,dir:{x:0,z:-1},dirAmp:1.3,seed:567,trees:2600,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내 */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(13.6,52,3.2,'부여 왕릉원','사비 도읍(538~660) 때 백제 왕들의 무덤이에요(사적, 옛 이름 능산리 고분군). 2015년 유네스코 세계유산 백제역사유적지구가 됐어요. 간추려 지었어요.');
 sp(DX,DZ+5,2.6,'동하총','돌방 벽에 사신도가 그려진 무덤이에요. 동쪽 벽엔 청룡, 서쪽 백호, 남쪽 주작, 북쪽 현무, 천장엔 연꽃과 구름! 네 신령 동물을 제자리에 놓아 봐요.');
 sp(31,-31.4,2.4,'중하총','돌을 둥근 굴처럼 짜 맞춘 천장의 돌방무덤이에요. 앞줄 세 기를 하총, 뒷줄 세 기를 상총이라 불러요.');
 sp(TX+4,33.6,3,'능산리 절터','왕릉원 옆, 백제 왕실이 돌아가신 왕을 위해 세운 절(능사) 자리예요. 중문·목탑·금당·강당이 한 줄로 서 있었어요.');
 sp(TX+7,7,2.6,'목탑 터','이곳 목탑 터에서 「백제 창왕 13년(567)에 공주가 사리를 공양했다」고 새긴 돌 사리감이 나왔어요. 금빛 선은 사라진 오층 목탑을 그려 본 모습이에요.');
 sp(PX+3.4,PZ+3.6,2.6,'공방터 물웅덩이','1993년 이 공방터 물웅덩이 진흙 속에서 백제 금동대향로가 1,400년 만에 나왔어요(국보, 높이 61.8cm). 진흙 덕분에 녹슬지 않았대요.');
 sp(NAX(40)+7,40,2.8,'부여 나성','사비 도성 동쪽을 두른 바깥 성이에요. 흙을 다져 둑을 쌓고 바깥쪽에 돌을 댔어요. 왕릉원과 절은 성 바로 바깥에 있어요.');
 sp(-4,66,2.4,'발굴 탐지 자리','절터 둘레 흙 속에 백제 물건이 묻혀 있어요. 무이 탐지기로 찾아 봐요.');
 /* 사신도 제자리 놓기(12/08): 돌방을 위에서 본 그림. 나침반이 판마다 돌아감. 네 신령 동물(셋째 판엔 천장 연꽃까지)을 알맞은 벽에 놓기 */
 window.__NSSASIN=()=>{if(document.getElementById('nsP'))return;const ctx=window.__H3.ctx();
  const SA=[{k:'청룡',e:'🐉',d:'동'},{k:'백호',e:'🐅',d:'서'},{k:'주작',e:'🐦',d:'남'},{k:'현무',e:'🐢',d:'북'}];const DIRS=['북','동','남','서'];const ROT=[0,1,3];
  let round=0,wrong=0,sel=null,placed={},t0=performance.now()/1000,done=false;
  const d=document.createElement('div');d.id='nsP';d.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:#221d18;border:3px solid #c8a86a;border-radius:18px;padding:12px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#f0e8d8;width:min(92vw,420px);user-select:none";document.body.appendChild(d);
  const snd=(f,len,type='sine')=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.06,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const dirAt=p=>DIRS[(p-ROT[round]+4)%4];/* p: 0위 1오른쪽 2아래 3왼쪽 */
  const cards=()=>round===2?SA.concat([{k:'연꽃·구름',e:'🪷',d:'천장'}]):SA;
  const draw=()=>{const rot=ROT[round];const S=260;const posOf=p=>[[S/2,14],[S-14,S/2],[S/2,S-14],[14,S/2]][p];const south=[0,1,2,3].find(p=>dirAt(p)==='남');
   let h=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0d890">🧭 사신도 제자리 놓기 · ${round+1}/3판</b><div style="font-size:12px;margin:4px 0 8px">동하총 돌방을 위에서 본 그림이에요. 나침반 바늘(북)을 보고, 동물을 누른 뒤 알맞은 벽을 눌러요.${round===2?' 이번엔 천장 그림도!':''}</div>`;
   h+=`<div style="position:relative;width:${S}px;height:${S}px;margin:0 auto;background:#3a3026;border-radius:10px">`;
   h+=`<div style="position:absolute;left:34px;top:34px;width:${S-68}px;height:${S-68}px;background:#5a4a38;border:2px solid #8a7a60"></div>`;
   for(let p=0;p<4;p++){const[x,y]=posOf(p);const vert=p%2===1;const isS=p===south;const dd=dirAt(p);const got=Object.keys(placed).find(k=>placed[k]===dd);
    h+=`<div data-w="${p}" style="position:absolute;left:${x-(vert?16:70)}px;top:${y-(vert?70:16)}px;width:${vert?32:140}px;height:${vert?140:32}px;background:${got?'#6a5a3a':'#4a4036'};border:2px dashed ${got?'#f0d890':'#a8946c'};border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer">${got?SA.concat([{k:'연꽃·구름',e:'🪷'}]).find(o=>o.k===got).e:''}</div>`;
    if(isS){const[ex,ey]=[[S/2,34],[S-34,S/2],[S/2,S-34],[34,S/2]][p];h+=`<div style="position:absolute;left:${ex-18}px;top:${ey-9}px;width:36px;height:18px;font-size:10px;white-space:nowrap;text-align:center;color:#e8d8b8;pointer-events:none">입구</div>`}}
   if(round===2){const got=placed['연꽃·구름'];h+=`<div data-w="c" style="position:absolute;left:${S/2-34}px;top:${S/2-34}px;width:68px;height:68px;border-radius:50%;background:${got?'#6a5a3a':'#4a4036'};border:2px dashed ${got?'#f0d890':'#a8946c'};display:flex;align-items:center;justify-content:center;font-size:24px;cursor:pointer">${got?'🪷':'<span style=font-size:11px>천장</span>'}</div>`}
   h+=`<div style="position:absolute;right:-6px;top:-6px;width:46px;height:46px;border-radius:50%;background:#f0e8d8;transform:rotate(${rot*90}deg);display:flex;align-items:flex-start;justify-content:center"><span style="color:#b02a1a;font:bold 13px sans-serif;margin-top:2px">▲북</span></div></div>`;
   h+=`<div style="display:flex;gap:6px;justify-content:center;margin-top:10px;flex-wrap:wrap">`;for(const o of cards()){if(placed[o.k])continue;h+=`<button data-c="${o.k}" style="font:15px 'Do Hyeon',sans-serif;padding:6px 10px;border-radius:10px;border:2px solid ${sel===o.k?'#ffd870':'#8a7a5a'};background:${sel===o.k?'#5a4a2a':'#2e2820'};color:#f0e8d8">${o.e} ${o.k}</button>`}h+=`</div><div id="nsMsg" style="min-height:18px;font-size:12px;margin-top:6px;color:#f0c890"></div>`;
   d.innerHTML=h;d.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sel=b.dataset.c;draw()});d.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>put(sel,b.dataset.w))};
  const put=(k,w)=>{if(done||!k)return false;const o=cards().find(c=>c.k===k);if(!o||placed[k])return false;const dd=w==='c'?'천장':dirAt(+w);const msg=d.querySelector('#nsMsg');
   if(o.d===dd){placed[k]=dd;sel=null;snd(760,.22);draw();const left=cards().filter(c=>!placed[c.k]).length;if(!left){snd(1040,.35);if(round<2){setTimeout(()=>{round++;placed={};draw()},650)}else fin()}return true}
   wrong++;snd(200,.15,'triangle');if(msg)msg.textContent=`${o.k}는 ${dd==='천장'?'천장':dd+'쪽 벽'}이 아니에요. 나침반 바늘을 다시 봐요!`;return false};
  const fin=()=>{done=true;const t=performance.now()/1000-t0;const Q=Math.max(40,Math.min(100,Math.round(100-wrong*8-Math.max(0,t-70)*.4)));const st=Q>=85?3:Q>=60?2:1;try{ctx.done('nungsan_sasin',Q,'사신도 제자리 놓기')}catch(e){}window.__NSQ=Q;
   setTimeout(()=>{d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#f0d890">사신도를 다 제자리에 놓았어요!</b><div style="font-size:13px;margin:6px 0">동하총 돌방은 동쪽 벽에 청룡, 서쪽 백호, 남쪽 주작, 북쪽 현무가 무덤 주인을 지키고, 천장엔 연꽃과 구름이 피어 있어요. 틀린 횟수 ${wrong}번.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="nsX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#c8a86a;color:#221d18">닫기</button>`;d.querySelector('#nsX').onclick=()=>d.remove()},700)};
  draw();window.__NSG={put,get round(){return round},dirAt,get wrong(){return wrong}};try{ctx.say('네 신령 동물을 제자리에!',2.2)}catch(e){}};
 /* 발굴 탐지 */const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'연꽃무늬 수막새',h:'백제 절 지붕 처마 끝을 꾸미던 연꽃무늬 기와예요. 꽃잎 끝이 살짝 들려 부드러워요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.03,18),M(0x8a8478));c.rotation.x=Math.PI/2;g.add(c)})},
  {n:'금동 장식 조각',h:'공방에서 금동 물건을 만들다 남은 조각이에요. 향로를 만든 장인의 솜씨!',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusKnotGeometry(.04,.012,30,6),M(0xc8a040,{metalness:.8,roughness:.35})))})},
  {n:'유리구슬',h:'백제 공방에서 녹여 만든 작은 유리구슬이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),M(0x3a8aa8,{roughness:.1,metalness:.1,transparent:true,opacity:.85})))})},
  {n:'숫돌',h:'쇠 연장과 금속 장식을 갈던 공방의 숫돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.18,.05,.06),M(0x6a6658)))})}];
 window.__NSDIG=()=>{window.__DETECT&&window.__DETECT({key:'nungsan_dig',title:'능산리 발굴 탐지',emoji:'⛏️',bg:'#221d18',count:4,TL:150,cand:[[-4,64],[6,58],[-16,46],[-30,44],[-58,42],[-76,24],[-8,24],[-8,-10]],items:ITEMS,intro:'능산리 절터 둘레 흙 속에 백제 공방의 물건이 묻혀 있대요. 탐지기로 네 가지를 찾아 봐요!',okText:'능산리 절터 공방에서 백제 장인들이 금동대향로 같은 보물을 만들었어요.'})};
 let tt=0;const tick=(P,dt)=>{tt+=dt||.016;if(GH)GH.children.forEach(o=>o.material.opacity=.34+.12*Math.sin(tt*1.4))};
 const meta={quest:{t:'능산리 한 바퀴',d:'나성 둑을 보고, 능산리 절터에 들어가 공방터 물웅덩이와 목탑 터를 지나, 왕릉원 동하총 앞까지 가 보세요.',steps:[['부여 나성','부여 나성'],['능산리 절터','능산리 절터'],['공방터 물웅덩이','공방터 물웅덩이'],['목탑 터','목탑 터'],['동하총','동하총']]},
  title:'부여 왕릉원·능산리 절터',hint:'부여 왕릉원과 능산리 절터를 공개 사진·발굴 수치로 간추려 지었어요. 동하총 앞에서 사신도를 제자리에 놓아 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-3,sign:{x:16.6,z:60,lines:['부여 왕릉원 · 능산리 절터','사적 · 세계유산 백제역사유적지구','왕릉 일곱 기 · 능사 · 나성','간추려 지음']}},
  npc:[['science',[[4,60],[8,60],[8,64],[4,64]]]],bounds:[-100,92,-100,74],level:P=>P.x<-80?'부여 나성':P.x<-12&&P.z>-44?'능산리 절터':P.z<-28?'부여 왕릉원':'능산리',camCap:()=>Infinity,
  baseAt:(x,z)=>{for(const[x0,x1,z0,z1,y]of PLATS)if(x>x0&&x<x1&&z>z0&&z<z1)return y;return H(x,z)},fillAvoid:(x,z)=>z>-78/* 12/08 실제 왕릉원·절터는 트인 잔디밭, 나무는 뒤 능산 솔숲만 */||MOUNDS.some(([mx,mz,R])=>Math.hypot(x-mx,z-mz)<R+5)||Math.abs(x-NAX(z))<9,tick,
  mini:{S:1.1,ox:-6,oz:-14,draw(g,X,Z,S){g.fillStyle='#7a984a';g.fillRect(0,0,300,300);g.fillStyle='#5e7036';g.fillRect(0,0,300,Z(-72));g.fillStyle='#bba886';for(const P of PATHS)for(let i=0;i<P.length-1;i++){g.strokeStyle='#bba886';g.lineWidth=3*S;g.beginPath();g.moveTo(X(P[i][0]),Z(P[i][1]));g.lineTo(X(P[i+1][0]),Z(P[i+1][1]));g.stroke()}
   g.fillStyle='#8cb064';for(const[x,z,R]of MOUNDS){g.beginPath();g.arc(X(x),Z(z),R*S,0,7);g.fill()}g.fillStyle='#a8a090';for(const[x,z,w,d]of[[TX,26,13,7.5],[TX,6,11.8,11.8],[TX,-11,21.6,16.2],[TX,-29,28,12.4]])g.fillRect(X(x-w/2),Z(z-d/2),w*S,d*S);g.strokeStyle='#a8a090';g.lineWidth=2*S;g.strokeRect(X(-68),Z(-38),54*S,67*S);g.fillStyle='#6a8a4a';g.fillRect(X(-90),0,7*S,300);g.fillStyle='#3a4a3e';g.fillRect(X(PX-1.5),Z(PZ-1.5),3*S,3*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:10,z:68,yaw:Math.PI},size:{}},meta)}

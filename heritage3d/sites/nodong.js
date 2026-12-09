/* 철원 노동당사 마당(2026-12-09 새로 지음, 심플하게): 공개 사진·수치로 간추려 지음.
   1946년 광복 뒤 북한이 철원을 다스릴 때 지은 3층 콘크리트 건물(국가등록문화유산). 6·25 전쟁으로 지붕과 속이 다 타고
   벽만 남아, 총탄·포탄 자국이 그대로 있음. 앞 가운데 돌계단, 텅 빈 창들. 둘레는 철원 평야.
   놀이: 발굴 탐지(전쟁의 흔적 대신 평야 마을 물건). */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildNodong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1946);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.95},o));
 /* 낡은 콘크리트 결(얼룩·빗물 자국·총탄 자국) */const conc=(w,h)=>{const c=document.createElement('canvas');c.width=512;c.height=512;const q=c.getContext('2d');q.fillStyle='#a8a49a';q.fillRect(0,0,512,512);
  for(let i=0;i<2600;i++){const v=140+(r()*70|0);q.fillStyle=`rgba(${v},${v-4},${v-10},.35)`;q.fillRect(r()*512,r()*512,2+r()*4,2+r()*4)}
  for(let i=0;i<40;i++){const x=r()*512;const g=q.createLinearGradient(0,0,0,512);g.addColorStop(0,'rgba(60,56,50,.0)');g.addColorStop(.5,'rgba(60,56,50,.08)');g.addColorStop(1,'rgba(60,56,50,.0)');q.fillStyle=g;q.fillRect(x,r()*200,3+r()*8,200+r()*300)}
  for(let i=0;i<160;i++){const x=r()*512,y=r()*512,rr=1.5+r()*3.5;q.fillStyle='rgba(40,36,32,.85)';q.beginPath();q.arc(x,y,rr,0,7);q.fill();q.fillStyle='rgba(200,196,186,.6)';q.beginPath();q.arc(x+rr*.4,y+rr*.4,rr*1.6,0,7);q.globalCompositeOperation='destination-over';q.fill();q.globalCompositeOperation='source-over'}
  for(let i=0;i<10;i++){const x=r()*512,y=r()*512,rr=10+r()*18;q.fillStyle='rgba(70,64,56,.55)';q.beginPath();for(let k=0;k<12;k++){const a=k/12*Math.PI*2,d=rr*(.6+r()*.5);k?q.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d):q.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}q.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1);t.anisotropy=8;return t};
 const BOXG=(w,h,d)=>{const g=new THREE.BoxGeometry(w,h,d);const uv=g.attributes.uv,S=6;const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*dims[f][0]/S+(r()*.0),uv.getY(i)*dims[f][1]/S)}return g};
 let CT=null;
 /* 땅·평야 */{const g=new THREE.PlaneGeometry(300,300,100,100);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const fld=Math.abs(x)>40||z<-40;c.set(fld?((Math.floor(x/16)+Math.floor(z/12))%2?'#b8a050':'#a8984a'):'#7a8a4a').offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 노동당사: 폭 W·깊이 D·3층(층높이 FH), 벽 두께 T. 창은 뚫린 구멍 */const W=24,D=13,FH=4,NF=3,T=.5,BX=0,BZ=-8;const HT=FH*NF+.8;
 const wallM=(len)=>{if(!CT)CT=M(0xffffff,{map:conc(1,1)});return CT};
 /* 한 면을 창 구멍 있게 짓기: 길이 L을 칸 n으로 나눠 기둥(piers)과 창 위아래 벽(spandrels) */const facade=(cx,cz,ry,L,n,door)=>{const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=ry;G.add(g);const mat=wallM(L);const bay=L/n,pw=bay*.42,ww=bay-pw;
  for(let i=0;i<=n;i++){const x=-L/2+i*bay;const w=i===0||i===n?pw/2+T:pw;const b=new THREE.Mesh(BOXG(w,HT,T),mat);b.position.set(i===0?x+w/2-T/2:i===n?x-w/2+T/2:x,HT/2,0);b.castShadow=b.receiveShadow=true;g.add(b);cam.push(b)}
  for(let i=0;i<n;i++){const x=-L/2+i*bay+bay/2;for(let f=0;f<NF;f++){const isDoor=door&&f===0&&i===Math.floor(n/2);const sillH=isDoor?0:1.1;const top=f*FH+(f===0?.8:0);const sp=new THREE.Mesh(BOXG(ww,sillH+(f===0?.8:0)+.01,T),mat);sp.position.set(x,f*FH+(sillH+(f===0?.8:0))/2,0);if(sillH+(f===0?.8:0)>0)g.add(sp);const lint=new THREE.Mesh(BOXG(ww,1.1,T),mat);lint.position.set(x,(f+1)*FH+(f===NF-1?.8:0)-.55+(f===NF-1?0:0),0);g.add(lint)}}
  /* 처마 띠(윗단) */const cr=new THREE.Mesh(BOXG(L+.6,.5,T+.3),mat);cr.position.set(0,HT+.25,0);g.add(cr);return g};
 facade(BX,BZ+D/2,0,W,7,true);facade(BX,BZ-D/2,Math.PI,W,7,false);facade(BX-W/2,BZ,Math.PI/2,D,4,false);facade(BX+W/2,BZ,-Math.PI/2,D,4,false);
 /* 속: 바닥판 잔해·속벽 몇 개(무너진 층) */{const RM=M(0x8a857a);const fl=new THREE.Mesh(BOXG(W-1,.3,D-1),RM);fl.position.set(BX,.65,BZ);G.add(fl);for(let i=0;i<40;i++){const s=new THREE.Mesh(new THREE.DodecahedronGeometry(.3+r()*.7,0),RM);s.position.set(BX+(r()-.5)*(W-3),.9,BZ+(r()-.5)*(D-3));s.scale.y=.5;G.add(s)}
  const iw=new THREE.Mesh(BOXG(T,FH*2,D-1),wallM(D));iw.position.set(BX-3,FH+.8,BZ);G.add(iw);const iw2=new THREE.Mesh(BOXG(T,FH*1.3,D-1),wallM(D));iw2.position.set(BX+5,FH*.65+.8,BZ);G.add(iw2)}
 /* 앞 돌계단 */{const SM=M(0x9a958a);for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(6-i*.3,.16*(i+1),.5),SM);s.position.set(BX,.08*(i+1),BZ+D/2+2.6-i*.5);s.receiveShadow=true;G.add(s)}}
 /* 막이: 바깥벽 네 면(앞 가운데 문만 열림) */const bay=W/7;solids.push({x0:BX-W/2-.3,x1:BX-bay/2*.58,z0:BZ+D/2-.4,z1:BZ+D/2+.4,y0:-5,y1:20},{x0:BX+bay/2*.58,x1:BX+W/2+.3,z0:BZ+D/2-.4,z1:BZ+D/2+.4,y0:-5,y1:20},{x0:BX-W/2-.3,x1:BX+W/2+.3,z0:BZ-D/2-.4,z1:BZ-D/2+.4,y0:-5,y1:20},{x0:BX-W/2-.4,x1:BX-W/2+.4,z0:BZ-D/2,z1:BZ+D/2,y0:-5,y1:20},{x0:BX+W/2-.4,x1:BX+W/2+.4,z0:BZ-D/2,z1:BZ+D/2,y0:-5,y1:20});
 /* 안내판·나무 */if(!mini){try{plantBroad(G,[[-24,0,6,.9,4,0x56702e],[24,0,8,.9,4.2,0x5e7a34],[-30,0,-20,.9,4,0x56702e],[30,0,-22,.9,4.2,0x5e7a34]],{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:0,ax:130,az:130,rise:.3,hmax:36,dir:{x:0,z:-1},dirAmp:1.2,seed:1946,trees:2600,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(0,6,2.8,'노동당사','전쟁으로 벽만 남은 3층 건물이에요.');
 sp(8,6.4,2.2,'총탄 자국','벽에 남은 작은 구멍들은 전쟁의 흔적이에요.');
 sp(0,-6,2.4,'빈 건물 속','지붕과 층이 타서 하늘이 보여요.');
 sp(30,30,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'볍씨',h:'철원 평야에서 기르던 볍씨예요.',mk:mk(g=>{for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.012,6,4),M(0xc8a850));s.scale.set(1,1,2);s.position.set(i*.03,0,0);g.add(s)}})},
  {n:'단추',h:'옛 옷에 달던 단추예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.01,12),M(0x4a4440)))})},
  {n:'옹기 조각',h:'마을 부엌의 옹기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x5a3a28,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'옛날에 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__NODONGDIG=()=>{window.__DETECT&&window.__DETECT({key:'nodong_dig',title:'철원 평야 발굴 탐지',emoji:'⛏️',bg:'#26241e',count:4,TL:150,cand:[[30,30],[38,24],[24,38],[42,36],[-30,30],[-38,24]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'철원 평야는 쌀로 이름난 곳이에요.'})};
 const meta={quest:{t:'전쟁의 흔적',d:'노동당사를 둘러봐요.',steps:[['노동당사','노동당사'],['총탄 자국','총탄 자국'],['빈 건물 속','빈 건물 속']]},
  title:'철원 노동당사',hint:'계단을 올라 텅 빈 건물 속에 들어가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,sign:{x:8,z:34,lines:['철원 노동당사','전쟁의 흔적이 남은 건물']}},
  npc:[['science',[[-4,34],[-2,34],[-2,38],[-4,38]]]],bounds:[-70,70,-70,70],level:()=>'노동당사',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{if(Math.abs(x-BX)<W/2&&Math.abs(z-BZ)<D/2)return .8;if(Math.abs(x-BX)<3&&z>BZ+D/2&&z<BZ+D/2+2.9)return .8*Math.max(0,(BZ+D/2+2.9-z)/2.9);return 0},
  mini:{S:2.4,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#7a8a4a';g.fillRect(0,0,300,300);g.fillStyle='#a8a49a';g.fillRect(X(BX-W/2),Z(BZ-D/2),W*S,D*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:40,yaw:Math.PI},size:{}},meta)}

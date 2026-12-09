/* 단양 양방산 활공장(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   양방산(해발 약 664m) 꼭대기의 패러글라이딩 이륙장. 풀 덮인 이륙 비탈과 바람자루, 전망대, 발아래로 크게 굽이도는 남한강과 단양 읍내.
   크기는 화면에 맞게 줄였어요(산 높이 약 150m).
   놀이(새 방식): 패러글라이딩 — 날개를 펴고 비탈을 달려 이륙해, 강 위를 빙글빙글 돌며 내려가 강가에 내려앉아요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildYangbang(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1998);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const DROP=150;/* 꼭대기(0)에서 강가까지 */
 const RC=z=>-20+Math.sin((z+200)*.012)*70;/* 강 중심 x (z<-80) */
 const nz=(x,z)=>Math.sin(x*.023+z*.017)*8+Math.sin(x*.05-z*.04)*4;
 const H=(x,z)=>{if(z>-6)return Math.min(.6,(z+6)*.03);const u=Math.min(1,(-6-z)/170);let y=-DROP*(1-(1-u)*(1-u));y+=nz(x,z)*.5*Math.min(1,(-6-z)/40);const side=Math.max(0,Math.abs(x)-150)*.6;y=Math.min(30,y+side);if(z<-440)y=Math.max(y,Math.min(30,-DROP+(-440-z)*.9+nz(x,z)));if(z<-110&&z>-440){const rd=Math.abs(x-RC(z));if(rd<28)return -DROP-3;if(rd<44)y=Math.min(y,-DROP-3+(rd-28)*.3)}return y};
 {const g=new THREE.PlaneGeometry(1000,800,220,180);g.rotateX(-Math.PI/2);g.translate(0,0,-360);const p=g.attributes.position,col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const y=H(x,z);p.setY(k,y);const town=z<-150&&z>-330&&y<-DROP+6&&Math.abs(x-RC(z))>36&&Math.abs(x-RC(z))<80;c.set(y<-DROP-2?'#4a5a50':(town?'#a8a49c':(z>-6?(r()<.5?'#7a9a4a':'#86a452'):(r()<.5?'#3a5e2a':'#466a30')))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.CircleGeometry(585,96),M(0x3a6a6e,{roughness:.07,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.set(0,-DROP-1.2,0);G.add(w)}
 /* 읍내 집들 */{const N=mini?0:420;const B=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),M(0xffffff,{roughness:.6}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<6000&&n<N;i++){const z=-160-r()*170,side=r()<.5?-1:1;const x=RC(z)+side*(40+r()*36);const y=H(x,z);if(y>-DROP+6)continue;const h=3+r()*(r()<.1?14:5);o.position.set(x,y+h/2,z);o.scale.set(4+r()*4,h,4+r()*4);o.rotation.y=r()*.4;o.updateMatrix();B.setMatrixAt(n,o.matrix);c.set([0xe8e4dc,0xd0c8bc,0xc8d0d8,0xb84a3a,0x3a6aa8][Math.floor(r()*5)]);B.setColorAt(n++,c)}B.count=n;G.add(B)}
 /* 다리 */{const z0=-240;const x0=RC(z0);const br=new THREE.Mesh(new THREE.BoxGeometry(80,1.6,6),M(0xd8d4cc));br.position.set(x0,-DROP+3,z0);G.add(br);for(let k=-3;k<=3;k++){const p=new THREE.Mesh(new THREE.CylinderGeometry(1,1,6,8),M(0xc8c4bc));p.position.set(x0+k*11,-DROP,z0);G.add(p)}}
 /* 숲 */{const N=mini?0:4200;const FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<40000&&n<N;i++){const x=-300+r()*600,z=-10-r()*470;if(Math.abs(x)<22&&z>-60)continue;const y=H(x,z);if(y<-DROP+4)continue;const s=2.4+r()*2;o.position.set(x,y+s*.8,z);o.scale.set(s,s*1.2,s);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x2e5226,0x3a5e2c,0x4a6a30][Math.floor(r()*3)]);FO.setColorAt(n++,c)}FO.count=n;G.add(FO)}
 /* 이륙장 매트·전망대·바람자루 */{const mt=new THREE.Mesh(new THREE.PlaneGeometry(22,18),M(0x5a8a3a,{roughness:1}));mt.rotation.x=-Math.PI/2+Math.atan(.9)*0;mt.position.set(0,.02,-1);G.add(mt);const dk=new THREE.Mesh(new THREE.BoxGeometry(10,.5,6),M(0x8a7a64));dk.position.set(18,4.2,6);G.add(dk);for(const[x,z]of[[14,4],[22,4],[14,8],[22,8]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,4,8),M(0x6a5a4a));p.position.set(x,2,z);G.add(p)}}
 const WS=new THREE.Group();{const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,5,8),M(0xd8d8d4,{metalness:.4}));pole.position.y=2.5;WS.add(pole);const sock=new THREE.Mesh(new THREE.CylinderGeometry(.45,.2,2.4,12,1,true),M(0xf08020,{side:THREE.DoubleSide}));sock.rotation.x=Math.PI/2;sock.position.set(0,4.8,-1.2);WS.add(sock);for(let k=0;k<2;k++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.42-k*.12,.36-k*.12,.4,12,1,true),M(0xf8f8f4,{side:THREE.DoubleSide}));b.rotation.x=Math.PI/2;b.position.set(0,4.8,-.7-k*.9);WS.add(b)}WS.position.set(-10,0,2);G.add(WS)}
 /* 날아다니는 다른 패러글라이더 */const mkWing=(col)=>{const g=new THREE.Group();const wg=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.2,1.6,24,1,true,-1.1,2.2),M(col,{side:THREE.DoubleSide,roughness:.6}));wg.rotation.x=-Math.PI/2;wg.position.y=.9;g.add(wg);const pl=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.6,4,8),M(0x2a2a3a));pl.position.y=.2;g.add(pl);const lm=new THREE.LineBasicMaterial({color:0x888888});for(const sx of[-1,1]){const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.5,0),new THREE.Vector3(sx*3.4,3.2,0)]);g.add(new THREE.Line(lg,lm))}return g};
 const OTH=[];for(let i=0;i<4;i++){const g=mkWing([0x2a6ad8,0xf0c020,0x2aa86a,0xa040c0][i]);G.add(g);OTH.push({g,ph:i*1.6,R:30+i*12,cx:-30+i*20,cz:-120-i*30,h:-40-i*18})}
 const ME=mkWing(0xd8302a);ME.visible=false;G.add(ME);
 /* 놀이 */let st=0,T0=0,HOLD=0,said=0;const DUR=18;const LAND=new THREE.Vector3(RC(-200)+48,-DROP+1,-200);
 window.__YBGFLY=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;ME.visible=true;try{window.__H3.ctx().say('바람자루가 앞으로 불어요. 날개 펴고 달려요!',2.4)}catch(e){}};
 const path=t=>{if(t<.08){const u=t/.08;return new THREE.Vector3(0,.2+u*.3,4-u*12)}const u=(t-.08)/.92;const a=u*Math.PI*3.2;const R=40*(1-u*.4);const c=new THREE.Vector3(0,0,-8).lerp(LAND,u);return new THREE.Vector3(c.x+Math.sin(a)*R*Math.min(1,u*4)*(1-u),(-DROP+1)*Math.pow(u,1.6)+24*Math.sin(Math.min(1,u*3)*Math.PI/2)*(1-u),c.z-Math.cos(a)*R*Math.min(1,u*4)*(1-u)+R*Math.min(1,u*4)*(1-u))};
 const tick=(P,dt)=>{const now=performance.now()/1000;OTH.forEach(o=>{const a=now*.12+o.ph;o.g.position.set(o.cx+Math.cos(a)*o.R,o.h+Math.sin(now*.3+o.ph)*3,o.cz+Math.sin(a)*o.R);o.g.rotation.y=-a;o.g.rotation.z=.2});if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const t=Math.min(1,st/16);const p=path(t),q=path(Math.min(1,t+.005));ME.position.copy(p);const d=q.sub(p);ME.rotation.y=Math.atan2(d.x,d.z)+Math.PI;ME.rotation.z=t>.08&&t<.95?.25:0;
  if(st>2&&said<1){said=1;try{window.__H3.ctx().say('이륙! 발아래 남한강이 크게 굽이쳐요.',2.4)}catch(e){}}
  if(st>9&&said<2){said=2;try{window.__H3.ctx().say('빙글빙글 바람을 타고 내려가요. 저기가 단양 읍내예요.',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;ME.visible=false;try{window.__H3.ctx().say('강가에 사뿐히 착륙! 양방산은 우리나라에서 손꼽히는 패러글라이딩 명소예요.',5);window.__H3.ctx().done('yangbang_fly',100,'패러글라이딩')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:H(x,z),z,r:rr,t,h});
 sp(0,8,2.6,'양방산 활공장','패러글라이딩이 이륙하는 산꼭대기예요.');
 sp(-8,6,2.4,'패러글라이딩','날개 펴고 강 위로 날아올라요.');
 sp(16,12,2.4,'남한강','단양 읍내를 휘감아 도는 강이에요.');
 sp(10,18,2.2,'발굴 탐지 자리','산꼭대기 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'석회암 조각',h:'단양 산을 이룬 하얀 석회암이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.04),M(0xe0dcd0)))})},
  {n:'돌도끼',h:'남한강가 옛 사람이 쓰던 돌도끼예요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),M(0x6a6a62));m.scale.set(1,.35,.6);g.add(m)})},
  {n:'쇠 화살촉',h:'산성을 지키던 군사의 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.02,.1,3),M(0x5a4a3a,{metalness:.5})))})},
  {n:'토기 조각',h:'산마을 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x7a5a44,{side:THREE.DoubleSide})))})}];
 window.__YBGDIG=()=>{const X=10,Z=18;window.__DETECT&&window.__DETECT({key:'yangbang_dig',title:'양방산 꼭대기 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'단양 남한강가 수양개에서는 구석기 사람들의 돌연장이 많이 나왔어요.'})};
 const meta={quest:{t:'강 위 하늘',d:'활공장, 남한강, 비행.',steps:[['양방산 활공장','양방산 활공장'],['남한강','남한강'],['패러글라이딩','패러글라이딩']]},
  title:'단양 양방산 활공장',hint:'바람자루 옆에서 날아 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noRidge:true,noGrass:true,groundY:-160,sign:{x:-16,z:12,lines:['양방산 활공장','단양']}},
  npc:[['science',[[4,14],[5,14],[5,15],[4,15]]]],bounds:[-14,24,-2,24],level:()=>'양방산',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:.4,ox:0,oz:-150,draw(g,X,Z,S){g.fillStyle='#466a30';g.fillRect(0,0,300,300);g.strokeStyle='#3a6a6e';g.lineWidth=60*S;g.beginPath();for(let z=-120;z>-500;z-=10)g.lineTo(X(RC(z)),Z(z));g.stroke();g.fillStyle='#d8302a';g.beginPath();g.arc(X(0),Z(0),4,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:16,yaw:Math.PI},size:{}},meta)}

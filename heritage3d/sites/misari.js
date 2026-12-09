/* 하남 미사리 조정경기장(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   1986 아시안게임·1988 올림픽 조정·카누 경기를 하려고 한강 옆에 판 곧고 긴 물길(길이 약 2.2km, 폭 약 140m).
   물 위엔 레인을 나누는 부표 줄, 한쪽 둑엔 계단식 관람석과 결승 탑, 둑을 따라 나무 산책길이 이어져요.
   크기는 실제와 비슷하게(물길 폭 140m, 여덟 명이 타는 배 길이 약 17m).
   놀이(새 방식): 조정 경주 출발 — 배 네 척이 노를 맞춰 저으며 결승선까지 달려요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildMisari(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1988);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const WY=-1.4,ZN=-9,ZF=-149;/* 가까운 둑 물가 z=-9, 먼 둑 z=-149 */
 const H=(x,z)=>{if(z>ZN-.3)return Math.max(0,(z-40)*.1);if(z<ZF){const d=ZF-z;return Math.min(9,d*.5)-.6+(d>8?Math.sin(x*.05)*1.5+Math.sin(x*.13+z*.1)*1:0)}return -3};
 {const g=new THREE.PlaneGeometry(700,320,175,160);g.rotateX(-Math.PI/2);g.translate(0,0,-70);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const z=p.getZ(k),y=p.getY(k);c.set(y<-1?'#6a6458':(z>ZN&&z<ZN+6)?(r()<.5?'#9a968c':'#8e8a80'):z<ZF-6?(()=>{const x=p.getX(k);const f=Math.sin(x*.11)*Math.sin(z*.17)+.6*Math.sin(x*.043+z*.05);return f>.6?'#4e5a2a':f>0?'#2e4a22':f>-.6?'#3a5428':'#4a5626'})():(r()<.5?'#5a7a34':'#668436')).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 {const w=new THREE.Mesh(new THREE.PlaneGeometry(700,ZN-ZF+1),M(0x4a6a78,{roughness:.05,metalness:.35}));w.rotation.x=-Math.PI/2;w.position.set(0,WY,(ZN+ZF)/2);G.add(w)}
 /* 둑 콘크리트 물가 + 난간 */{const RM=M(0x5a6068,{metalness:.5,roughness:.4});const rl=new THREE.Mesh(new THREE.BoxGeometry(160,.06,.06),RM);rl.position.set(0,1.05,ZN+.9);G.add(rl);for(let x=-80;x<=80;x+=2){const p=new THREE.Mesh(new THREE.BoxGeometry(.05,1,.05),RM);p.position.set(x,.55,ZN+.9);G.add(p)}solids.push({x0:-350,x1:350,y0:0,y1:1.1,z0:ZN+.7,z1:ZN+1.1})}
 /* 레인 부표 줄: 작은 공을 줄줄이(인스턴스) */{const N=mini?0:1800;const B=new THREE.InstancedMesh(new THREE.SphereGeometry(.18,8,6),M(0xffffff,{roughness:.5}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let L=1;L<=12&&n<N;L++){const z=ZN-4-L*10;for(let x=-340;x<340&&n<N;x+=2.4){o.position.set(x,WY+.06,z);o.updateMatrix();B.setMatrixAt(n,o.matrix);c.set(Math.abs(x)%50<2.4?0xe84a2a:(x>0?0xf0d020:0xf4f4f0));B.setColorAt(n++,c)}}B.count=n;G.add(B)}
 /* 결승선 표시 + 결승 탑 */const FX=60;{const fl=new THREE.Mesh(new THREE.PlaneGeometry(.4,ZN-ZF),new THREE.MeshBasicMaterial({color:0xe84a2a,transparent:true,opacity:.6}));fl.rotation.x=-Math.PI/2;fl.position.set(FX,WY+.03,(ZN+ZF)/2);G.add(fl);const TW=M(0xd8d4cc,{roughness:.7}),GL=M(0x2a3a48,{roughness:.15,metalness:.5});const tw=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.6,14,8),M(0xb8b6b0,{roughness:.7}));tw.position.set(FX,7,ZN+6);G.add(tw);const cab=new THREE.Mesh(new THREE.CylinderGeometry(4.2,3.4,3.4,8),GL);cab.position.set(FX,15.6,ZN+6);G.add(cab);const cap=new THREE.Mesh(new THREE.CylinderGeometry(4.8,4.8,.5,8),M(0x8a8a86));cap.position.set(FX,17.6,ZN+6);G.add(cap);solids.push({x0:FX-2.6,x1:FX+2.6,y0:0,y1:18,z0:ZN+3.4,z1:ZN+8.6})}
 /* 계단식 관람석(둑 뒤) */{const SM=M(0x9a968e),SE=[0x3a6ab0,0x3a8a5a,0xd0a020];for(let k=0;k<9;k++){const st=new THREE.Mesh(new THREE.BoxGeometry(90,.45*(k+1),1.1),SM);st.position.set(-10,.225*(k+1),ZN+10+k*1.1);st.receiveShadow=true;G.add(st);if(!mini){const N=60;const sb=new THREE.InstancedMesh(new THREE.BoxGeometry(.45,.35,.45),M(SE[k%3],{roughness:.5}),N);const o=new THREE.Object3D();for(let i=0;i<N;i++){o.position.set(-54+i*1.5,.45*(k+1)+.18,ZN+10+k*1.1);o.updateMatrix();sb.setMatrixAt(i,o.matrix)}G.add(sb)}}solids.push({x0:-55,x1:35,y0:0,y1:4.5,z0:ZN+9.5,z1:ZN+20});
  const rfm=M(0xc8c6c0,{roughness:.6});const roof=new THREE.Mesh(new THREE.BoxGeometry(70,.35,8),rfm);roof.position.set(-10,9,ZN+16);roof.rotation.x=-.12;G.add(roof);for(let x=-42;x<=22;x+=16){const c=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,9),M(0x6a6e74,{metalness:.5}));c.position.set(x,4.5,ZN+19.5);G.add(c)}}
 /* 둑 나무 줄(둥근 잎덩이) + 먼 둑 숲 */{const N=mini?0:520;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.28,1,6),M(0x4a3a2c),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<4000&&n<N;i++){const far=false;const x=-340+r()*680,z=far?ZF-4-r()*30:ZN+22+r()*25;if(!far&&x>-60&&x<40)continue;const y=H(x,z),h=5+r()*5,s=2.4+r()*1.6;o.position.set(x,y+h/2,z);o.rotation.set(0,0,0);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,y+h+s*.3,z);o.scale.set(s,s*.8,s);o.rotation.y=r()*3;o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x3a5a28,0x4a6a2a,0x6a6a2a,0xa8702a][Math.floor(r()*4)]);FO.setColorAt(n,c);n++}TR.count=FO.count=n;G.add(TR,FO)}
 /* 여덟 명 조정 배 넷: 가는 배 + 노잡이 8 + 노 16 */const HULL=(()=>{const s=new THREE.Shape();s.moveTo(-8.6,0);s.quadraticCurveTo(0,.34,8.6,0);s.quadraticCurveTo(0,-.34,-8.6,0);return new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false,curveSegments:16})})();HULL.rotateX(Math.PI/2);
 const SKIN=M(0xd8b08a),SHIRT=[0xd03a3a,0x2a5ab0,0x2a8a4a,0xe8b020];const BOATS=[];
 for(let b=0;b<4;b++){const g=new THREE.Group();const hull=new THREE.Mesh(HULL,M([0xf0f0ec,0xe8c040,0x2a4a8a,0xc83a2a][b],{roughness:.3}));hull.scale.set(1,1,1.4);hull.position.y=.15;g.add(hull);const oars=[];for(let i=0;i<8;i++){const x=-6+i*1.55;const bd=new THREE.Mesh(new THREE.CylinderGeometry(.16,.18,.6,8),M(SHIRT[b]));bd.position.set(x,.55,0);g.add(bd);const hd=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),SKIN);hd.position.set(x,1,0);g.add(hd);const side=i%2?1:-1;const piv=new THREE.Group();piv.position.set(x+.2,.5,side*.25);const oar=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,3.6),M(0xe8e4d8));oar.position.z=side*1.7;piv.add(oar);const bl=new THREE.Mesh(new THREE.BoxGeometry(.45,.02,.22),M(SHIRT[b]));bl.position.z=side*3.4;piv.add(bl);g.add(piv);oars.push([piv,side])}const cox=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),SKIN);cox.position.set(7.2,.6,0);g.add(cox);const z=ZN-9-b*10;g.position.set(-150,WY,z);G.add(g);BOATS.push({g,oars,z,sp:1+[.03,-.02,.05,0][b]})}
 const pose=(B,t)=>{B.oars.forEach(([p,s])=>{const a=Math.sin(t);p.rotation.y=s*a*.55;p.rotation.x=s*(Math.cos(t)>0?-.12:.05)})};
 BOATS.forEach((B,i)=>{B.g.position.x=-24+i*7;pose(B,i)});
 let st=0,T0=0,HOLD=0,said=0;const DUR=16;
 window.__MSRRACE=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;try{window.__H3.ctx().say('준비… 출발! 노를 한꺼번에 맞춰 저어요!',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;if(!st){BOATS.forEach((B,i)=>{B.g.position.x=-24+i*7;pose(B,now*.6+i);B.g.position.y=WY+Math.sin(now+i)*.03});return}st=HOLD||Math.max(.001,(performance.now()-T0)/1000);
  BOATS.forEach((B,i)=>{const t=Math.max(0,st-1);const x=-110+t*t*.0+t*12*B.sp;B.g.position.x=Math.min(FX+30,x);pose(B,t*5.2*B.sp)});
  if(st>9&&said<1){said=1;const w=BOATS.reduce((a,b)=>b.sp>a.sp?b:a);try{window.__H3.ctx().say(['하얀','노란','파란','빨간'][BOATS.indexOf(w)]+' 배가 앞서요! 결승선까지 조금만!',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;try{window.__H3.ctx().say('결승! 1988 올림픽 조정 경기가 바로 이 물길에서 열렸어요.',5);window.__H3.ctx().done('misari_race',100,'조정 경주 출발')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-4,-6,2.6,'미사리 조정경기장','올림픽 조정 경기를 하려고 판 긴 물길이에요.');
 sp(8,-5.5,2.4,'조정 경주 출발','배 네 척이 노를 저어 달려요.');
 sp(22,-6,2.2,'결승 탑','결승선 기록을 재는 탑이에요.');
 sp(-16,-4,2.2,'발굴 탐지 자리','둑 옆 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'올림픽 배지',h:'1988 서울 올림픽 배지예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.004,14),M(0xd0a030,{metalness:.7})))})},
  {n:'빗살무늬 토기 조각',h:'미사리 선사 유적에서 나온 빗살무늬 토기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.08,.07,.05,10,1,true,0,1.6),M(0x8a6a4a,{side:THREE.DoubleSide})))})},
  {n:'노 손잡이',h:'오래 쓴 조정 노 손잡이예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.1,8),M(0x6a4a2a)))})},
  {n:'초시계',h:'경기 기록을 재던 초시계예요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.012,14),M(0x8a8a8a,{metalness:.6})))})}];
 window.__MSRDIG=()=>{const X=-16,Z=-4;window.__DETECT&&window.__DETECT({key:'misari_dig',title:'둑 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+.5],[X-1,Z+1],[X+1,Z-.5],[X+3,Z+1],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'이 둑 아래엔 신석기 시대 미사리 마을 터도 있어요.'})};
 const meta={quest:{t:'올림픽 물길',d:'물길, 경주, 탑.',steps:[['미사리 조정경기장','미사리 조정경기장'],['조정 경주 출발','조정 경주 출발'],['결승 탑','결승 탑']]},
  title:'하남 미사리 조정경기장',hint:'둑을 걸으며 긴 물길을 따라가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-8,sign:{x:-26,z:-5,lines:['미사리 조정경기장','하남']}},
  npc:[['science',[[2,-3],[3,-3],[3,-2],[2,-2]]]],bounds:[-60,70,-7.6,0.6],level:()=>'조정경기장',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>z>ZN?Math.max(0,H(x,z)):-1,
  mini:{S:1,ox:0,oz:-60,draw(g,X,Z,S){g.fillStyle='#5a7a34';g.fillRect(0,0,300,300);g.fillStyle='#4a6a78';g.fillRect(0,Z(ZF),300,(ZN-ZF)*S);g.fillStyle='#9a968e';g.fillRect(X(-55),Z(ZN+10),90*S,10*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:-3,yaw:Math.PI},size:{}},meta)}

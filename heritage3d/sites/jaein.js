/* 연천 재인폭포(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   한탄강 지질공원의 폭포. 용암이 식어 생긴 육각 기둥 모양 현무암(주상절리) 절벽이 말발굽처럼 둘러싸고,
   높이 약 18m 폭포가 에메랄드빛 소로 떨어져요. 옛날 줄타기 광대(재인)가 이 골짜기 위에 줄을 걸고 탔다는 이야기가 전해요.
   크기는 실제와 비슷하게(절벽 높이 약 20m, 소 지름 약 25m).
   놀이(새 방식): 재인 줄타기 — 광대가 부채를 들고 골짜기 위 줄을 건너요. 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
export function buildJaein(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1977);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const B=new THREE.Vector2(0,-32),BR=16,DEP=20;/* 말발굽 소 */
 const inG=(x,z)=>{const d=Math.hypot(x-B.x,z-B.y);if(d<BR)return d-BR;/* 아래쪽 협곡: +x 방향 */if(x>B.x&&Math.abs(z-B.y)<9)return Math.abs(z-B.y)-9;return Math.min(d-BR,x>B.x?Math.abs(z-B.y)-9:99)};
 const H=(x,z)=>{const e=inG(x,z);/* 위 시냇물 골 */const crk=(z<B.y-BR&&Math.abs(x-B.x)<3)?-.8:0;if(e<0)return -DEP;if(e<1.2)return -DEP+e/1.2*DEP;return crk+Math.sin(x*.05+z*.04)*.6};
 {const g=new THREE.PlaneGeometry(320,320,240,240);g.rotateX(-Math.PI/2);g.translate(40,0,-40);const p=g.attributes.position;for(let k=0;k<p.count;k++)p.setY(k,H(p.getX(k),p.getZ(k)));g.computeVertexNormals();const col=[],c=new THREE.Color();for(let k=0;k<p.count;k++){const y=p.getY(k);c.set(y<-DEP+.5?'#6a6458':(y<-1?'#3e3a36':(r()<.5?'#6a8240':'#5e7838'))).offsetHSL(0,0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 주상절리: 절벽 둘레를 가는 육각 기둥으로(꼭대기는 절벽 끝보다 낮게) */{const pts=[];for(let a=Math.PI*.08;a<Math.PI*1.92;a+=.026)pts.push([Math.cos(a),Math.sin(a),0]);const cyn=[];for(let x=B.x+BR*.96;x<190;x+=.7){cyn.push([x,B.y-9.25]);cyn.push([x,B.y+9.25])}
  const ALL=[];for(const[cx,sz]of pts)for(let k=0;k<3;k++)ALL.push([B.x+cx*(BR+.2-k*.32),B.y+sz*(BR+.2-k*.32),k]);for(const[x,z]of cyn)for(let k=0;k<3;k++)ALL.push([x,z+(z>B.y?-1:1)*k*.32,k]);
  const geo=new THREE.CylinderGeometry(.36,.36,1,6);const C=new THREE.InstancedMesh(geo,M(0xffffff,{roughness:.92}),ALL.length);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(const[x,z,k]of ALL){const top=-1-r()*2.6-k*(.4+r()*2.4);const h=DEP+top;o.position.set(x+(r()-.5)*.12,-DEP+h/2,z+(r()-.5)*.12);o.scale.set(1+(r()-.5)*.25,h,1+(r()-.5)*.25);o.rotation.set(0,r(),0);o.updateMatrix();C.setMatrixAt(n,o.matrix);c.set([0x3c3e42,0x4a4c50,0x34363a,0x56585c,0x5e6064][Math.floor(r()*5)]);C.setColorAt(n++,c)}C.count=n;G.add(C)}
 /* 소(에메랄드) + 아래 시냇물 */{const w=new THREE.Mesh(new THREE.CircleGeometry(BR-.5,40),M(0x2a8a7a,{roughness:.05,metalness:.25}));w.rotation.x=-Math.PI/2;w.position.set(B.x,-DEP+1.2,B.y);G.add(w);const s=new THREE.Mesh(new THREE.PlaneGeometry(180,16),M(0x3a7a72,{roughness:.06,metalness:.25}));s.rotation.x=-Math.PI/2;s.position.set(B.x+BR+88,-DEP+1.1,B.y);G.add(s)}
 /* 폭포: 뒤쪽 절벽(가장 먼 쪽 -z)에서 */const FW=new THREE.Vector3(B.x-1,0,B.y-BR+.2);const fallTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');q.fillStyle='rgba(220,236,240,.75)';q.fillRect(0,0,64,256);for(let i=0;i<70;i++){q.fillStyle=`rgba(255,255,255,${.3+Math.random()*.6})`;q.fillRect(Math.random()*64,Math.random()*256,1+Math.random()*3,20+Math.random()*60)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t})();
 {const f=new THREE.Mesh(new THREE.PlaneGeometry(3.4,DEP+1.2,1,8),new THREE.MeshStandardMaterial({map:fallTex,transparent:true,opacity:.92,roughness:.3,emissive:0x6a7a80,side:THREE.DoubleSide}));const p=f.geometry.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);p.setZ(k,Math.max(0,(.5-(y/(DEP+1.2)))*2.2))}f.position.set(FW.x,-DEP/2+.4,FW.z+.6);G.add(f);
  const foam=new THREE.Mesh(new THREE.CircleGeometry(3.4,24),new THREE.MeshStandardMaterial({color:0xe8f0f0,transparent:true,opacity:.7,roughness:.4}));foam.rotation.x=-Math.PI/2;foam.position.set(FW.x,-DEP+1.25,FW.z+3.4);G.add(foam)}
 /* 위 시냇물(폭포로 흘러드는) */{const s=new THREE.Mesh(new THREE.PlaneGeometry(4,120),M(0x4a7a7a,{roughness:.06,metalness:.25}));s.rotation.x=-Math.PI/2;s.position.set(FW.x,-.6,FW.z-60);G.add(s)}
 /* 전망 데크(앞 절벽 위) */{const dk=new THREE.Mesh(new THREE.BoxGeometry(14,.3,5),M(0x8a6a4a));dk.position.set(B.x,.15,B.y+BR+1.2);G.add(dk);const rl=new THREE.Mesh(new THREE.BoxGeometry(14,.08,.08),M(0x5a4636));rl.position.set(B.x,1.15,B.y+BR-1.2);G.add(rl);for(let x=-7;x<=7;x+=1.4){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.1,6),M(0x5a4636));p.position.set(B.x+x,.6,B.y+BR-1.2);G.add(p)}}
 /* 숲(위 평지) */{const N=mini?0:2200;const TR=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.24,1,6),M(0x5a4636),N),FO=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M(0xffffff,{roughness:.95}),N);const o=new THREE.Object3D(),c=new THREE.Color();let n=0;for(let i=0;i<40000&&n<N;i++){const x=-110+r()*300,z=-190+r()*220;if(inG(x,z)<3)continue;if(Math.abs(x-FW.x)<5&&z<FW.z)continue;if(Math.hypot(x,z-6)<16)continue;const h=2+r()*2,s=2+r()*1.4;o.position.set(x,h/2,z);o.scale.set(1,h,1);o.updateMatrix();TR.setMatrixAt(n,o.matrix);o.position.set(x,h+s*.6,z);o.scale.set(s*1.1,s,s*1.1);o.updateMatrix();FO.setMatrixAt(n,o.matrix);c.set([0x3a6a2c,0x4a7a34,0x5a7a30][Math.floor(r()*3)]);FO.setColorAt(n++,c)}TR.count=FO.count=n;G.add(TR,FO)}
 /* 줄타기 줄: 왼쪽 절벽 위 → 오른쪽 절벽 위 (소 위로) */const RA=new THREE.Vector3(B.x-BR-3,3.2,B.y-3),RB=new THREE.Vector3(B.x+BR+3,3.2,B.y-3);{for(const p of[RA,RB]){for(const s of[-1,1]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,3.6,8),M(0x6a4a2a));pole.position.set(p.x,1.8,p.z+s*.5);pole.rotation.x=s*.25;G.add(pole)}}const rope=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,RA.distanceTo(RB),6),M(0xc8b080));rope.position.copy(RA).add(RB).multiplyScalar(.5);rope.rotation.z=Math.PI/2;G.add(rope)}
 /* 재인(광대) */const AC=new THREE.Group();{const b=new THREE.Mesh(new THREE.CapsuleGeometry(.22,.6,4,10),M(0xf0ece0));b.position.y=.75;AC.add(b);const vest=new THREE.Mesh(new THREE.CylinderGeometry(.25,.27,.4,10),M(0x2a5ac8));vest.position.y=.9;AC.add(vest);const h=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),M(0xf0d0b0));h.position.y=1.38;AC.add(h);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.03,16),M(0x1a1a1a));hat.position.y=1.52;AC.add(hat);const hc=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.16,12),M(0x1a1a1a));hc.position.y=1.6;AC.add(hc);const fan=new THREE.Mesh(new THREE.CircleGeometry(.4,16,0,Math.PI),M(0xd83a2a,{side:THREE.DoubleSide}));fan.position.set(.55,1.25,0);fan.rotation.z=-.4;AC.add(fan);AC.userData.fan=fan;for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.CapsuleGeometry(.06,.45,4,6),M(0xf0ece0));a.position.set(s*.38,1.05,0);a.rotation.z=s*1.2;AC.add(a)}AC.visible=false;G.add(AC)}
 let st=0,T0=0,HOLD=0,said=0;const DUR=16;
 window.__JIFROPE=(off,hold)=>{HOLD=+hold||0;st=.001;T0=performance.now()-(+off||0)*1000;said=0;AC.visible=true;try{window.__H3.ctx().say('얼씨구~ 재인이 부채를 펴고 줄 위에 올랐어요!',2.4)}catch(e){}};
 const tick=(P,dt)=>{const now=performance.now()/1000;fallTex.offset.y=(now*1.6)%1;
  if(!st)return;st=HOLD||Math.max(.001,(performance.now()-T0)/1000);const u=Math.min(1,st/14);const p=RA.clone().lerp(RB,u);AC.position.set(p.x,p.y+.02+(Math.abs(Math.sin(st*3))<.15&&st>6&&st<8?.5:0),p.z);AC.rotation.y=Math.PI/2;AC.rotation.z=Math.sin(st*2.4)*.12;AC.userData.fan.rotation.z=-.4+Math.sin(st*3)*.4;
  if(st>5&&said<1){said=1;try{window.__H3.ctx().say('발아래 20m가 에메랄드빛 소예요. 흔들흔들~ 균형!',2.4)}catch(e){}}
  if(st>DUR&&!HOLD){st=0;AC.visible=false;try{window.__H3.ctx().say('무사히 건넜어요! 재인폭포는 옛 줄타기 광대 이야기에서 이름이 생겼어요.',5);window.__H3.ctx().done('jaein_rope',100,'재인 줄타기')}catch(e){}}};
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(-5,-8,2.4,'재인폭포','절벽 아래 에메랄드빛 소로 떨어지는 폭포예요.');
 sp(5,-8,2.4,'재인 줄타기','광대가 골짜기 위 줄을 건너요.');
 sp(-12,-4,2.2,'주상절리','용암이 식어 생긴 육각 기둥 바위예요.');
 sp(12,-4,2.2,'발굴 탐지 자리','절벽 위 흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'주먹도끼',h:'연천 전곡리 구석기 사람의 주먹도끼예요.',mk:mk(g=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.05,.12,5),M(0x8a7a62));m.scale.set(1,1,.5);g.add(m)})},
  {n:'현무암 조각',h:'용암이 식어 굳은 구멍 숭숭 돌이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.DodecahedronGeometry(.045),M(0x2e2a28)))})},
  {n:'부채 살',h:'줄타기 광대가 들던 부채의 대나무 살이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.006,.004,.14),M(0xb89a6a)))})},
  {n:'토기 조각',h:'한탄강가 옛 사람이 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.07,.05,12,1,true,0,2),M(0x6a5a4a,{side:THREE.DoubleSide})))})}];
 window.__JIFDIG=()=>{const X=12,Z=-4;window.__DETECT&&window.__DETECT({key:'jaein_dig',title:'절벽 위 탐지',emoji:'⛏️',bg:'#22201c',count:4,TL:150,cand:[[X,Z],[X+2,Z+1],[X-1,Z+2],[X+1,Z-1],[X+3,Z+2],[X-2,Z]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'연천 한탄강가 전곡리에서는 구석기 주먹도끼가 처음 나왔어요.'})};
 const meta={quest:{t:'말발굽 골짜기',d:'폭포, 주상절리, 줄타기.',steps:[['재인폭포','재인폭포'],['주상절리','주상절리'],['재인 줄타기','재인 줄타기']]},
  title:'연천 재인폭포',hint:'전망 데크에서 폭포를 내려다봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,noGrass:true,groundY:-24,sign:{x:-16,z:2,lines:['재인폭포','연천']}},
  npc:[['science',[[3,0],[4,0],[4,1],[3,1]]]],bounds:[-18,18,-12,6],level:()=>'재인폭포',camCap:()=>Infinity,fillAvoid:()=>true,tick,
  baseAt:(x,z)=>H(x,z),
  mini:{S:2,ox:0,oz:-20,draw(g,X,Z,S){g.fillStyle='#6a8240';g.fillRect(0,0,300,300);g.fillStyle='#2a8a7a';g.beginPath();g.arc(X(B.x),Z(B.y),BR*S,0,7);g.fill();g.fillRect(X(B.x),Z(B.y-9),300,18*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:4,yaw:Math.PI},size:{}},meta)}

/* 압각수(鴨脚樹): 청주 중앙공원 900살 은행나무. 2026-12-01.
   고증: 높이 23.5m, 지면 1.2m 높이 둘레 8.5m(국가유산청 자연유산위원회 2025-11 천연기념물 지정 가결 보도), 추정 수령 900년.
   1976 충청북도 기념물, 2026 천연기념물. 잎이 오리발을 닮아 압각수. 1390년(공양왕 2) 이색 등이 청주옥에 갇혔을 때 큰물이 나자 이 나무에 올라 살았고 왕이 무죄로 풀어 줌(한국민족문화대백과).
   2026 청주 야행 주제 「압각수의 사계」 → 나무 앞에 서면 봄·여름·가을·겨울이 차례로 지나감. 평소엔 가을(노란 잎).
   가지·잎 모양은 늙은 은행나무를 본떠 지음(줄기 굵기·높이만 기록 수치). */
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {mulb} from './sungnyemun.js';

export function buildApgaksu(G,S,spots,{AX=2,AZ=-30,TOUCH=false,mini=false}={}){
 const r=mulb(91),T=new THREE.Group();T.userData.grade='자료';T.position.set(AX,0,AZ);G.add(T);
 const H=23.5,R0=8.5/(2*Math.PI);/* 밑동 반지름 약 1.35m */
 /* 나무껍질: 세로로 깊게 갈라진 회갈색 */
 const bc=document.createElement('canvas');bc.width=256;bc.height=512;{const q=bc.getContext('2d');q.fillStyle='#6b5d4c';q.fillRect(0,0,256,512);for(let i=0;i<120;i++){const x=r()*256;q.strokeStyle=`rgba(${30+r()*30|0},${24+r()*20|0},${18+r()*14|0},${.4+r()*.5})`;q.lineWidth=2+r()*5;q.beginPath();q.moveTo(x,0);let xx=x;for(let y=0;y<=512;y+=32){xx+=(r()-.5)*10;q.lineTo(xx,y)}q.stroke()}for(let i=0;i<2500;i++){q.fillStyle=`rgba(${150+r()*60|0},${140+r()*50|0},${120+r()*40|0},${.08+r()*.15})`;q.fillRect(r()*256,r()*512,2+r()*4,1+r()*3)}}
 const bt=new THREE.CanvasTexture(bc);bt.colorSpace=THREE.SRGBColorSpace;bt.wrapS=bt.wrapT=THREE.RepeatWrapping;bt.anisotropy=8;
 const bark=new THREE.MeshStandardMaterial({map:bt,roughness:.95});bark.userData.fin=null;
 const tubes=[],tips=[];
 const tube=(pts,r0,r1,tw=1)=>{const c=new THREE.CatmullRomCurve3(pts);const n=Math.max(8,pts.length*6);const g=new THREE.TubeGeometry(c,n,1,12,false);const P=g.attributes.position,uv=g.attributes.uv;
  /* 반지름을 밑에서 끝으로 가늘게: TubeGeometry는 반지름 1로 만들고 마디마다 줄임 */const fr=c.computeFrenetFrames(n,false);for(let i=0;i<=n;i++){const t=i/n,rad=r0+(r1-r0)*Math.pow(t,.8),p=c.getPointAt(t);for(let j=0;j<=12;j++){const k=i*13+j;const v=new THREE.Vector3(P.getX(k),P.getY(k),P.getZ(k)).sub(p);const bump=1+.12*Math.sin(j*1.9+i*.7)*(r0>1?1:.4);v.multiplyScalar(rad*bump);P.setXYZ(k,p.x+v.x,p.y+v.y,p.z+v.z);uv.setXY(k,j/12*Math.max(1,rad*2.2)*tw,t*c.getLength()/3)}}g.computeVertexNormals();tubes.push(g);return c};
 /* 줄기: 밑동이 넓게 퍼진 굵은 몸, 위로 갈수록 가늘게 */
 const trunk=tube([new THREE.Vector3(0,-.3,0),new THREE.Vector3(.15,4,.1),new THREE.Vector3(-.2,9,.2),new THREE.Vector3(.1,15,-.1),new THREE.Vector3(.3,H-2.5,.2)],R0,.18,1.4);
 /* 뿌리 발: 밑동 둘레로 퍼진 굵은 뿌리 */for(let i=0;i<7;i++){const a=i/7*6.28+r()*.4,L=2.2+r()*1.4;tube([new THREE.Vector3(Math.cos(a)*.6,1.4,Math.sin(a)*.6),new THREE.Vector3(Math.cos(a)*(R0+.3),.35,Math.sin(a)*(R0+.3)),new THREE.Vector3(Math.cos(a)*(R0+L),-.15,Math.sin(a)*(R0+L))],.75,.12)}
 /* 큰 가지 일곱: 5~13m에서 비스듬히 위로 퍼짐 */
 const limbs=[];for(let i=0;i<8;i++){const y=5.5+i*1.15+r()*.6,a=i*2.4+r()*.5,el=.55+r()*.35,L=6+r()*3.5-(i>5?2:0);const sp=trunk.getPointAt(Math.min(.95,y/(H-2.5)));
  const d=new THREE.Vector3(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el));const p1=sp.clone().addScaledVector(d,L*.45);p1.y+=.6;const p2=sp.clone().addScaledVector(d,L);p2.y+=L*.25;
  const c=tube([sp,p1,p2],.62-i*.04,.1);limbs.push({c,a,L});tips.push(p2)
  /* 잔가지 셋 */for(let k=0;k<3;k++){const t=.45+k*.2,b=c.getPointAt(t);const a2=a+(r()-.5)*1.6,e2=.3+r()*.7,L2=2.2+r()*2.2;const q2=b.clone().add(new THREE.Vector3(Math.cos(a2)*L2,Math.sin(e2)*L2*.8+.4,Math.sin(a2)*L2));const mid=b.clone().lerp(q2,.5);mid.y+=.3;tube([b,mid,q2],.16,.05);tips.push(q2)}
  /* 유주(젖가지): 늙은 은행나무 아래 가지에 매달린 혹, 아래 가지 셋에만 */if(i<3){const b=c.getPointAt(.25);const len=.8+r()*1.2;tubes.push(new THREE.ConeGeometry(.22+r()*.12,len,10).rotateX(Math.PI).translate(b.x,b.y-len/2-.15,b.z))}}
 tips.push(trunk.getPointAt(1));for(let i=0;i<10;i++){const p=trunk.getPointAt(.75+i*.025);tips.push(p.clone().add(new THREE.Vector3((r()-.5)*3,1+r()*1.5,(r()-.5)*3)))}
 const wood=new THREE.Mesh(mergeGeometries(tubes.map(g=>g.index?g.toNonIndexed():g)),bark);wood.castShadow=!TOUCH;wood.receiveShadow=true;T.add(wood);
 /* 은행잎 무리: 부채꼴 잎을 그린 판을 가지 끝마다 공 모양으로 */
 const lc=document.createElement('canvas');lc.width=lc.height=256;{const q=lc.getContext('2d');for(let i=0;i<34;i++){const x=20+r()*216,y=20+r()*216,s=10+r()*12,a=r()*6.28;q.save();q.translate(x,y);q.rotate(a);const v=200+r()*55|0;q.fillStyle=`rgb(${v},${v},${v})`;q.beginPath();q.moveTo(0,0);q.lineTo(-s*.15,-s*.9);q.quadraticCurveTo(-s*1.1,-s*1.3,-s*.95,-s*1.75);q.quadraticCurveTo(0,-s*2.1,s*.95,-s*1.75);q.quadraticCurveTo(s*1.1,-s*1.3,s*.15,-s*.9);q.closePath();q.fill();q.strokeStyle='rgba(120,110,90,.6)';q.lineWidth=1;q.beginPath();q.moveTo(0,0);q.lineTo(0,-s*1.8);q.stroke();q.restore()}}
 const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;const leafM=new THREE.MeshStandardMaterial({map:lt,alphaTest:.45,side:THREE.DoubleSide,roughness:.8,color:0xf2c230});leafM.userData.fin=null;
 const NL=mini?0:2300,lg=new THREE.PlaneGeometry(1.7,1.7),leaves=new THREE.InstancedMesh(lg,leafM,Math.max(1,NL)),o=new THREE.Object3D();let k=0;
 for(let i=0;i<NL;i++){const tp=tips[i%tips.length];const rr=1.2+r()*1.6;const th=r()*6.28,ph=Math.acos(2*r()-1);o.position.set(tp.x+Math.sin(ph)*Math.cos(th)*rr,tp.y+Math.cos(ph)*rr*.75+.3,tp.z+Math.sin(ph)*Math.sin(th)*rr);o.rotation.set(r()*6.28,r()*6.28,r()*6.28);const s=.7+r()*.6;o.scale.set(s,s,s);o.updateMatrix();leaves.setMatrixAt(k++,o.matrix)}
 leaves.count=k;leaves.castShadow=!TOUCH;leaves.userData.grade='-';T.add(leaves);
 /* 떨어진 잎 깔개(가을 노랑, 겨울엔 눈) */
 const cc=document.createElement('canvas');cc.width=cc.height=1024;const cq=cc.getContext('2d');
 /* 12/26 낙엽 깔개: 한 색 판(형광 노랑·네모 점) → 가장자리로 갈수록 성기게, 잎 모양(부채꼴)을 돌려 흩뿌리고 갈색 섞음, 흙이 비침 */
 const paintCarpet=(base,cols)=>{const N=1024,C=N/2;cq.clearRect(0,0,N,N);const snow=/236,240,244/.test(base);
  const g=cq.createRadialGradient(C,C,40,C,C,C);const bc=snow?'236,240,244':'150,112,40';g.addColorStop(0,`rgba(${bc},${snow?.85:.55})`);g.addColorStop(.55,`rgba(${bc},${snow?.7:.35})`);g.addColorStop(1,`rgba(${bc},0)`);cq.fillStyle=g;cq.fillRect(0,0,N,N);
  const pal=snow?cols:['#e8b830','#d8a028','#c88a20','#f0c848','#b8782a','#a06a28','#e0b040','#8a6a30'];
  for(let i=0;i<9000;i++){const a=r()*6.283,d=Math.pow(r(),.75)*(C-6);if(r()>1.15-d/C)continue;const x=C+Math.cos(a)*d,y=C+Math.sin(a)*d,s=snow?(3+r()*5):(6+r()*7);cq.save();cq.translate(x,y);cq.rotate(r()*6.283);cq.globalAlpha=.75+r()*.25;cq.fillStyle=pal[(r()*pal.length)|0];
   if(snow){cq.beginPath();cq.arc(0,0,s,0,7);cq.fill()}else{cq.beginPath();cq.moveTo(0,s*.9);cq.lineTo(-s*.12,s*.2);cq.quadraticCurveTo(-s*1.05,-s*.2,-s*.75,-s*.85);cq.quadraticCurveTo(0,-s*.55,s*.75,-s*.85);cq.quadraticCurveTo(s*1.05,-s*.2,s*.12,s*.2);cq.closePath();cq.fill();cq.globalAlpha=.25;cq.strokeStyle='#6a4a18';cq.lineWidth=.8;cq.beginPath();cq.moveTo(0,s*.9);cq.lineTo(0,-s*.6);cq.stroke()}cq.restore()}
  cq.globalAlpha=1;carpetT.needsUpdate=true};
 const carpetT=new THREE.CanvasTexture(cc);carpetT.colorSpace=THREE.SRGBColorSpace;const carpet=new THREE.Mesh(new THREE.CircleGeometry(10,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:carpetT,transparent:true,roughness:1,depthWrite:false}));carpet.material.userData.fin=null;carpet.position.y=.07;carpet.receiveShadow=true;carpet.userData.grade='-';T.add(carpet);
 /* 떨어지는 잎(가을) */
 const NF=mini?0:70,fp=new Float32Array(NF*3),fv=[];for(let i=0;i<NF;i++){fp.set([(r()-.5)*16,2+r()*16,(r()-.5)*16],i*3);fv.push(.5+r()*.6)}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));const fm=new THREE.PointsMaterial({map:lt,size:.45,transparent:true,alphaTest:.4,color:0xf2c230,depthWrite:false});fm.userData.fin=null;const fall=new THREE.Points(fg,fm);fall.userData.grade='-';T.add(fall);
 /* 계절 */
 const SEAS=[{n:'봄',leaf:0xb6d86a,show:.55,carpet:null,fall:false},{n:'여름',leaf:0x4f8a32,show:1,carpet:null,fall:false},{n:'가을',leaf:0xf2c230,show:1,carpet:['rgba(214,168,40,.95)',['#f2c230','#f6d040','#e8b020','#d8a018','#c89a28']],fall:true},{n:'겨울',leaf:0xf2c230,show:0,carpet:['rgba(236,240,244,.9)',['#ffffff','#e8eef4','#dde6ee']],fall:false}];
 let cur=2,tgt=2,mix=1,timer=0;const colA=new THREE.Color(),colB=new THREE.Color();
 const apply=()=>{const A=SEAS[cur],B=SEAS[tgt];colA.setHex(A.leaf);colB.setHex(B.leaf);leafM.color.copy(colA).lerp(colB,mix);fm.color.copy(leafM.color);const sh=A.show+(B.show-A.show)*mix;leaves.visible=sh>.02;
  /* 잎 많고 적음: 보일 잎 수를 줄임 */leaves.count=Math.round(k*sh);const cs=mix>.5?B:A;carpet.visible=!!cs.carpet;fall.visible=cs.fall};
 paintCarpet(...SEAS[2].carpet);apply();
 S.push({cx:AX,cz:AZ,r:R0+.15,y0:-9,y1:H});
 /* 돌 울타리: 밑동 둘레 *//* 12/26 회색 네모 상자 → 다듬은 돌기둥(위가 둥근 팔각)에 굵은 새끼줄 */const rl=new THREE.MeshStandardMaterial({color:0x8e8678,roughness:.95});const rope=new THREE.MeshStandardMaterial({color:0x8a6a3a,roughness:1});const pg=new THREE.CylinderGeometry(.13,.16,.62,8);pg.translate(0,.31,0);const cap=new THREE.SphereGeometry(.13,8,6,0,6.283,0,1.6);for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const p=new THREE.Mesh(pg,rl);p.position.set(Math.cos(a)*5.6,0,Math.sin(a)*5.6);p.castShadow=!TOUCH;T.add(p);const c=new THREE.Mesh(cap,rl);c.position.set(Math.cos(a)*5.6,.62,Math.sin(a)*5.6);T.add(c);const a2=(i+.5)/20*Math.PI*2,ch=2*5.6*Math.sin(Math.PI/20);const rp=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,ch,5),rope);rp.position.set(Math.cos(a2)*5.6*Math.cos(Math.PI/20),.48,Math.sin(a2)*5.6*Math.cos(Math.PI/20));rp.rotation.z=Math.PI/2;rp.rotation.y=-a2-Math.PI/2;T.add(rp)}
 {const L=[];for(let i=0;i<20;i++){const a=i/20*Math.PI*2,b=(i+1)/20*Math.PI*2;L.push(Math.cos(a)*5.6,.5,Math.sin(a)*5.6,Math.cos(b)*5.6,.5,Math.sin(b)*5.6)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(L,3));T.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x6a6258})))}
 const SP={x:AX,y:0,z:AZ+7.4,r:2.6,t:'압각수',g:'자료',gs:'높이 23.5m·밑둘레 8.5m는 기록 수치(2025 국가유산청). 가지와 잎 모양은 늙은 은행나무를 본떠 지음',
  h:'청주 중앙공원에 있는 900살쯤 된 은행나무예요. 높이 23.5m, 둘레 8.5m로, 2026년 천연기념물이 되었어요. 잎이 오리발을 닮아 "압각수(鴨脚樹)"라고 불러요. 1390년 고려 공양왕 때 목은 이색 등 선비들이 억울하게 청주 감옥에 갇혔는데, 큰물이 지자 이 나무에 올라 목숨을 건졌어요. 왕은 하늘이 죄 없음을 보여 준 것이라며 이들을 풀어 주었대요. 이 자리에 서 있으면 봄·여름·가을·겨울이 차례로 지나가요.'};spots.push(SP);
 /* 바깥 숲·마을 나무가 900살 나무 둘레를 가리지 않게 처음 몇 초 동안 걷어 냄 */
 let tt=0,pass=0;const clear=()=>{const sc=G.parent;if(!sc)return;const m4=new THREE.Matrix4(),p=new THREE.Vector3(),q4=new THREE.Quaternion(),sv=new THREE.Vector3(),wp=new THREE.Vector3(),inv=new THREE.Matrix4();const near=(x,z)=>Math.hypot(x-AX,z-AZ)<15.5;
  sc.traverse(ob=>{let a=ob;while(a){if(a===T)return;a=a.parent}if(ob.isInstancedMesh&&ob!==leaves){inv.copy(ob.matrixWorld).invert();for(let i=0;i<ob.count;i++){ob.getMatrixAt(i,m4);m4.decompose(p,q4,sv);p.applyMatrix4(ob.matrixWorld);if(near(p.x,p.z)&&p.y<6&&sv.x>0){sv.set(0,0,0);m4.compose(p.applyMatrix4(inv),q4,sv);ob.setMatrixAt(i,m4);ob.instanceMatrix.needsUpdate=true}}}})};
 /* 계절 놀이(12/2): 계절이 바뀔 때마다 무이가 그 계절의 몸짓(봄 올려다보기, 여름 그늘에 앉아 졸기, 가을 낙엽 쓸기, 겨울 눈 속 깡충), 겨울엔 눈이 내림 */
 const ACT=['look_up','sit_doze','sweep','hop'];const act=n=>{try{window.__H3&&window.__H3.act(n,4.4)}catch(e){}};
 const NS2=mini?0:500,sg=new THREE.BufferGeometry(),sp=new Float32Array(NS2*3),sv2=new Float32Array(NS2);for(let i=0;i<NS2;i++){const a=r()*6.283,d=Math.sqrt(r())*13;sp[i*3]=AX+Math.cos(a)*d;sp[i*3+1]=r()*20;sp[i*3+2]=AZ+Math.sin(a)*d;sv2[i]=.7+r()*.8}sg.setAttribute('position',new THREE.BufferAttribute(sp,3));
 const smt=new THREE.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:0,depthWrite:false});smt.userData.fin=null;const snow=new THREE.Points(sg,smt);snow.userData.grade='-';snow.visible=false;G.add(snow);
 const tick=(dt,P)=>{if(pass<3){tt+=dt;if(tt>[1,4,9][pass]){pass++;try{clear()}catch(e){}}}
  const here=P&&Math.hypot(P.x-SP.x,P.z-SP.z)<SP.r+.6;
  if(here){timer+=dt;if(mix>=1&&timer>3.2){timer=0;cur=tgt;tgt=(tgt+1)%4;mix=0;if(SEAS[tgt].carpet)paintCarpet(...SEAS[tgt].carpet);act(ACT[tgt])}}else if(tgt!==2&&mix>=1){cur=tgt;tgt=2;mix=0;timer=0;paintCarpet(...SEAS[2].carpet)}
  if(mix<1){mix=Math.min(1,mix+dt/1.4);apply()}
  {const w=(cur===3?1-mix:0)+(tgt===3?mix:0);smt.opacity=.9*w;snow.visible=w>.02;if(snow.visible){const a=sg.attributes.position;for(let i=0;i<NS2;i++){let y=a.getY(i)-dt*sv2[i];if(y<.05)y=18+r()*2;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(tt*.9+i)*dt*.2)}a.needsUpdate=true}}
  if(fall.visible){const a=fg.attributes.position;for(let i=0;i<NF;i++){let y=a.getY(i)-dt*fv[i];if(y<.1)y=14+r()*6;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(tt*1.3+i)*dt*.3)}a.needsUpdate=true}tt+=0};
 return {tick,season:()=>SEAS[mix>.5?tgt:cur].n};
}

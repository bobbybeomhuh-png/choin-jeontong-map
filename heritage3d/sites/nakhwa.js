/* 부여 부소산성·낙화암 마당(2026-12-08 새로 지음): 공개 실측 3D(CC BY)가 없어 공개 사진·수치로 간추려 지음(높이·거리 줄임, 배치 어림).
   부소산성(사적, 세계유산 백제역사유적지구): 백제 사비 도읍의 뒷산을 두른 흙성(토성). 산 위로 오솔길과 솔숲.
   낙화암: 부소산 북쪽 백마강 쪽으로 깎아지른 바위 벼랑(실제 강물 위 약 40m). 백제가 무너질 때 궁녀들이 몸을 던졌다는 이야기가 전함.
   벼랑에 우암 송시열이 썼다는 '落花巖' 글씨가 붉게 새겨져 있음. 벼랑 위 육각 정자 백화정(1929), 벼랑 아래 강가에 고란사.
   백마강에는 누런 돛을 단 황포돛배가 오감. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad,tamePineRoots} from './treekit.js';
import {ringHills,fastGround} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildNakhwa(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(660);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 const sp=(x,z,rr,t,h,y=0)=>spots.push({x,y,z,r:rr,t,h});
 const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 /* 땅: 남쪽 비탈 → 산 위 평평한 등성이(높이 14) → 북쪽 낙화암 벼랑(z -25~-31) → 강가 띠(.6) → 백마강. x=38 둘레는 고란사로 내려가는 비탈길 */
 const TOP=14,RX=38;
 const lf=(x,z)=>{const f=ss((z+31)/6),rf=ss((z+36)/22),wr=1-ss((Math.abs(x-RX)-3)/3);return f*(1-wr)+rf*wr};
 const TW=14;/* 토성 z */const H=(x,z)=>{let h=.6+(TOP-.6+.7*Math.sin(x*.09)*Math.cos(z*.07))*lf(x,z);if(z>40)h=.6+(h-.6)*(1-ss((z-40)/34));if(z<-38)h=.6-2.6*ss((-38-z)/4);/* 토성: 등성이를 가로지르는 흙 둑(길 자리는 끊김) */const dz=Math.abs(z-TW);if(dz<4&&Math.abs(x-PATH(z))>3.2)h+=2.2*(1-ss(dz/4));return h};
 const PATH=z=>-3+Math.sin(z*.06)*4;const RAMP=(x,z)=>Math.abs(x-RX)<2.2&&z<-12&&z>-37;
 {const GT=tex(256,256,(q,w,h)=>{q.fillStyle='#fff';q.fillRect(0,0,w,h);for(let i=0;i<3000;i++){const v=200+(r()*55|0);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(r()*w,r()*h,2,2)}},[60,60]);
  const g=new THREE.PlaneGeometry(280,240,140,120);g.rotateX(-Math.PI/2);g.translate(0,0,0);const p=g.attributes.position;const col=[];const c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);const h=H(x,z);p.setY(k,h);const onP=(z>-22&&z<70&&Math.abs(x-PATH(z))<1.5)||(z>-16&&z<-8&&x>PATH(z)&&x<RX)||RAMP(x,z);const cliff=z>-32&&z<-24&&!(Math.abs(x-RX)<5);c.set(onP?'#9e8862':cliff?'#7a6a58':(z<-31&&z>-39)?'#a4987a':h>TOP-2?'#5f7a36':'#6e8a3e');col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:GT,vertexColors:true,roughness:1}));m.receiveShadow=true;m.userData.noPhoto=true;fastGround(m,H,[140,120]);G.add(m)}
 /* 백마강 */{const WT=tex(256,256,(q,w,h)=>{q.fillStyle='#4c7276';q.fillRect(0,0,w,h);for(let i=0;i<200;i++){q.strokeStyle=`rgba(220,240,240,${.03+r()*.07})`;q.lineWidth=1+r();const x=r()*w,y=r()*h;q.beginPath();q.moveTo(x,y);q.lineTo(x+12+r()*16,y);q.stroke()}},[16,6]);WT.wrapS=WT.wrapT=THREE.RepeatWrapping;
  const wv=new THREE.Mesh(new THREE.PlaneGeometry(420,170),new THREE.MeshStandardMaterial({map:WT,roughness:.1,metalness:.25,color:0x9ab4b4}));wv.rotation.x=-Math.PI/2;wv.position.set(0,.2,-38.5-85);G.add(wv);
  /* 강 건너 낮은 들 */const far=new THREE.Mesh(new THREE.PlaneGeometry(420,60),M(0x8a9a52,{roughness:1}));far.rotation.x=-Math.PI/2;far.position.set(0,.3,-150);G.add(far);
  solids.push({x0:-220,x1:220,y0:-3,y1:3,z0:-220,z1:-39.2})}
 /* 낙화암 벼랑: 큰 바위(실사 바위 결) 여러 겹, 고란사 비탈길 자리는 비움 */
 /* 12/25 실제 대조: 성벽 돌 사진+둥근 바위 더미라 장난감 돌무더기처럼 보임 → 바위벽 사진(rock_wall_02 CC0), 짙은 회갈색, 조금 더 세로로 선 바위 덩이 */{const RT=new THREE.TextureLoader().load(new URL('../textures/photo/rock.jpg',import.meta.url).href);RT.colorSpace=THREE.SRGBColorSpace;RT.wrapS=RT.wrapT=THREE.RepeatWrapping;RT.repeat.set(1,1.4);RT.anisotropy=8;const rm=new THREE.MeshStandardMaterial({map:RT,color:0xe2dbd0,roughness:.95});rm.userData.fin='photo';
  const VG=[0,1,2].map(s=>{const g=new THREE.IcosahedronGeometry(1,3);const pp=g.attributes.position;for(let k=0;k<pp.count;k++){const x=pp.getX(k),y=pp.getY(k),z=pp.getZ(k);const n=1+.16*Math.sin(x*5+z*3+s)+.1*Math.sin(y*8-x*4+s*2)+.05*Math.sin(z*13+y*11);pp.setXYZ(k,x*n,y*n,z*n*.7)}g.computeVertexNormals();return g});
  const LIST=[];for(let x=-72;x<72;x+=2.6+r()*1.6){if(Math.abs(x-RX)<5.5)continue;for(let L=0;L<4;L++){const y=1.2+L*3.4+r()*.8;if(y>TOP-.6)continue;const z=-30.5+L*1.35+(r()-.5)*.8;LIST.push([x+(r()-.5)*1.2,y,z,2.2+r()*1.6])}}
  for(let s=0;s<3;s++){const part=LIST.filter((_,i)=>i%3===s);const im=new THREE.InstancedMesh(VG[s],rm,part.length);const o=new THREE.Object3D();part.forEach(([x,y,z,k],i)=>{o.position.set(x,y,z);o.rotation.set((r()-.5)*.6,r()*6,(r()-.5)*.4);o.scale.set(k*1.15,k*1.2,k*.9);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=im.receiveShadow=true;G.add(im);cam.push(im)}
  /* 붉은 '落花巖' 새김 글씨(강가 바위) */const c=document.createElement('canvas');c.width=128;c.height=384;const q=c.getContext('2d');q.clearRect(0,0,128,384);q.fillStyle='rgba(176,40,30,.92)';q.font='bold 104px serif';q.textAlign='center';['落','花','巖'].forEach((t,i)=>q.fillText(t,64,108+i*120));const lt=new THREE.CanvasTexture(c);lt.colorSpace=THREE.SRGBColorSpace;const lb=new THREE.Mesh(new THREE.PlaneGeometry(1.1,3.3),new THREE.MeshStandardMaterial({map:lt,transparent:true,roughness:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));const fb=new THREE.Mesh(VG[1],rm);fb.scale.set(2.3,3.1,1.3);fb.position.set(-14,2.6,-32.9);fb.castShadow=fb.receiveShadow=true;G.add(fb);cam.push(fb);lb.position.set(-14,3.0,-34.35);lb.rotation.y=Math.PI;G.add(lb)}
 /* 백화정: 벼랑 끝 육각 정자 */const PX=-6,PZ=-22.5,PY=H(PX,PZ);
 {const g=new THREE.Group();g.position.set(PX,PY,PZ);const st=M(0x9a958a,{roughness:.9}),pil=M(0x8a3a26,{roughness:.7}),wd=M(0x6a4a30,{roughness:.8}),tile=M(0x45474d,{roughness:.75});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.6,.6,6),st);base.position.y=.3;g.add(base);const fl=new THREE.Mesh(new THREE.CylinderGeometry(3.05,3.05,.16,6),wd);fl.position.y=.9;g.add(fl);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const pl=new THREE.Mesh(new THREE.CylinderGeometry(.14,.16,2.9,10),pil);pl.position.set(Math.cos(a)*2.8,.9+1.45,Math.sin(a)*2.8);pl.castShadow=true;g.add(pl);solids.push({cx:PX+Math.cos(a)*2.8,cz:PZ+Math.sin(a)*2.8,r:.25,y0:PY,y1:PY+4});
   const a2=(i+.5)/6*Math.PI*2;if(i!==1){const rl=new THREE.Mesh(new THREE.BoxGeometry(2.6,.08,.08),wd);rl.position.set(Math.cos(a2)*2.45,1.5,Math.sin(a2)*2.45);rl.rotation.y=-a2+Math.PI/2;g.add(rl)}const bm=new THREE.Mesh(new THREE.BoxGeometry(2.9,.26,.22),M(0x3f6a5a));bm.position.set(Math.cos(a2)*2.42,3.62,Math.sin(a2)*2.42);bm.rotation.y=-a2+Math.PI/2;g.add(bm)}
  /* 지붕: 처마가 휘어 오른 육각 지붕 */const rg=new THREE.ConeGeometry(4.3,2.3,6,4,true);{const pp=rg.attributes.position;for(let k=0;k<pp.count;k++){const x=pp.getX(k),y=pp.getY(k),z=pp.getZ(k);const t=(1.15-y)/2.3;const rr=Math.hypot(x,z);if(rr>.01){const s=1+.06*t;pp.setXYZ(k,x*s,y-.55*Math.sin(t*Math.PI*.5)*(1-t)+.25*t*t,z*s)}}rg.computeVertexNormals()}const TT=tex(256,256,(q,w,h)=>{q.fillStyle='#55575c';q.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){q.fillStyle='#3e4045';q.fillRect(x,0,5,h);q.fillStyle='#6a6c70';q.fillRect(x+7,0,3,h)}for(let y=0;y<h;y+=22){q.fillStyle='rgba(30,30,34,.45)';q.fillRect(0,y,w,2)}},[6,2]);tile.map=TT;tile.color.set(0xffffff);const roof=new THREE.Mesh(rg,tile);roof.material.side=THREE.DoubleSide;roof.position.y=4.95;roof.rotation.y=Math.PI/6;roof.castShadow=true;g.add(roof);const fin=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),M(0x6a6058));fin.position.y=6.15;g.add(fin);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.42),new THREE.MeshStandardMaterial({map:tex(256,80,(q,w,h)=>{q.fillStyle='#2a2420';q.fillRect(0,0,w,h);q.fillStyle='#e8d8a8';q.font='bold 52px serif';q.textAlign='center';q.fillText('百花亭',w/2,58)},[1,1]),roughness:.8}));sign.position.set(0,3.35,2.62);g.add(sign);
  G.add(g);g.traverse(e=>{if(e.isMesh)cam.push(e)})}
 /* 고란사: 벼랑 아래 강가 작은 절 */const KX=22,KZ=-35.2;if(!mini){const h=buildHall({x:KX,z:KZ,ry:0,W:9,D:4.6,nx:3,nz:1,FY:1.0,PH:2.6,roof:'hip',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',mini,solids,light:false,roofScale:.9});G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)})}
 /* 황포돛배 */const BTS=[];{for(const[bx,bz,sc,v]of[[-30,-52,1.5,1.6],[40,-70,1.3,-1.2]]){const g=new THREE.Group();g.position.set(bx,.25,bz);g.scale.setScalar(sc);const hm=M(0x6a4a2e);const hb=new THREE.Mesh(new THREE.BoxGeometry(4.4,.55,1.4),hm);hb.position.y=.2;g.add(hb);for(const sx of[-1,1]){const tp=new THREE.Mesh(new THREE.ConeGeometry(.7,1.1,4),hm);tp.rotation.z=sx*Math.PI/2;tp.rotation.x=Math.PI/4;tp.scale.set(.6,1,1);tp.position.set(sx*2.7,.25,0);g.add(tp)}const ms=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,4.2,6),M(0x4a3420));ms.position.set(.3,2.5,0);g.add(ms);const sl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,3.1,4,2),new THREE.MeshStandardMaterial({color:0xd8a838,roughness:.85,side:THREE.DoubleSide}));sl.position.set(.32,2.7,0);sl.rotation.y=Math.PI/2;g.add(sl);for(let k=0;k<4;k++){const bt=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,2.45),M(0x5a4028));bt.position.set(.34,1.3+k*.95,0);g.add(bt)}g.userData={v,x0:bx,noBatch:true};G.add(g);BTS.push(g)}}
 /* 솔숲(실측 소나무) + 참나무 섞임, 길·정자·토성 길목 비움 */
 const clear=(x,z)=>Math.abs(x-PATH(z))<3||Math.hypot(x-PX,z-PZ)<7||(z>-17&&z<-7&&x>PATH(z)-2&&x<RX+2)||Math.abs(x-RX)<4.5&&z<-8||z<-26||Math.hypot(x-2,z-34)<10;
 {const P=[];for(let i=0;i<900&&P.length<110;i++){const x=-95+r()*190,z=-26+r()*96;if(clear(x,z))continue;if(P.some(([a,b])=>Math.hypot(x-a,z-b)<4.2))continue;P.push([x,z,7+r()*6])}
  /* 벼랑 끝 비스듬한 소나무 몇 */for(const x of[-30,-19,8,16,-44]){P.push([x,-25.6,6+r()*2,1])}
  if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);const TOUCH=matchMedia('(pointer:coarse)').matches;src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const [x,z,h,lean] of P){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,H(x,z)-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;if(lean)o.rotation.x=-.22;G.add(o)}});
  for(const [x,z] of P)solids.push({cx:x,cz:z,r:.45,y0:H(x,z)-1,y1:H(x,z)+9});
  const TL=[];for(let i=0;i<700&&TL.length<70;i++){const x=-95+r()*190,z=-22+r()*92;if(clear(x,z))continue;if(P.some(([a,b])=>Math.hypot(x-a,z-b)<3.5)||TL.some(t=>Math.hypot(x-t[0],z-t[2])<4))continue;TL.push([x,H(x,z)-.2,z,r()*6,1.1+r()*.6,[0x4c6a2e,0x557034,0x46642a][(r()*3)|0]])}plantBroad(G,TL)}
 /* 토성 안내 말뚝 */{const pm=M(0x7a5a3a);const pst=new THREE.Mesh(new THREE.BoxGeometry(.18,1.3,.18),pm);pst.position.set(PATH(TW)+3.6,H(PATH(TW)+3.6,TW+4.2)+.65,TW+4.2);G.add(pst)}
 /* 고란사 내려가는 돌계단(비탈길 위 디딤) */{const sm=M(0x9a948a,{roughness:.9});for(let z=-13;z>-36;z-=1.15){const s=new THREE.Mesh(new THREE.BoxGeometry(2.6,.18,.5),sm);s.position.set(RX,H(RX,z)+.05,z);s.receiveShadow=true;G.add(s)}}
 /* 볼거리 */
 sp(PATH(TW)+3.4,TW+4.6,2.6,'부소산성','백제 사비 도읍의 뒷산을 흙으로 쌓아 두른 산성이에요. 지금 밟고 넘는 낮은 둑이 1,400년 전 쌓은 흙성이에요.',H(0,TW+4.6)>0?0:0);
 sp(PX+4.6,PZ+4.2,2.8,'백화정','낙화암 벼랑 끝에 선 육각 정자예요(1929). 난간에 서면 발아래로 백마강이 굽이쳐 흘러요.');
 sp(PX-11,-24.4,2.4,'낙화암','백마강 쪽으로 깎아지른 바위 벼랑이에요. 백제가 무너질 때 궁녀들이 몸을 던졌다는 슬픈 이야기가 전해요. 벼랑에 붉은 落花巖 글씨가 새겨져 있어요.');
 sp(KX+7,-34.6,2.6,'고란사','낙화암 아래 강가 바위에 기대어 지은 작은 절이에요. 절 뒤 바위틈에 고란초가 자라고, 약수를 마시면 젊어진다는 이야기가 있어요.');
 sp(4,-36.8,2.4,'황포돛배','누런 돛을 단 나룻배예요. 옛날 백마강을 오가던 돛배를 본떠 지금도 구드래 나루에서 고란사까지 다녀요.');
 for(const s of spots)s.y=H(s.x,s.z)>1?0:0;
 if(!mini&&!opts.noRing)ringHills(G,{cx:0,cz:0,ax:132,az:118,rise:.4,hmax:36,dir:{x:0,z:1},dirAmp:1.2,seed:66,trees:2600,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 const baseAt=(x,z)=>H(x,z);
 const tick=(P,dt)=>{for(const b of BTS){b.position.x+=b.userData.v*(dt||.016);if(b.position.x>150)b.position.x=-150;if(b.position.x<-150)b.position.x=150;b.rotation.y=b.userData.v>0?0:Math.PI;b.position.y=.25+Math.sin(performance.now()/900+b.userData.x0)*.04}};
 /* 고란초 찾기(12/08): 고란사 뒤 바위벽 그림에서 고란초(외잎, 잎 뒤 노란 홀씨 점 두 줄) 다섯 포기를 찾아 눌러요. 비슷한 고사리·이끼는 헷갈리지 말기. 60초 */
 window.__NHGORAN=()=>{if(document.getElementById('nhP'))return;const H3=window.__H3,ctx=H3.ctx();
  const cv=document.createElement('canvas');cv.id='nhC';cv.style.cssText='position:fixed;inset:0;z-index:55;width:100%;height:100%;touch-action:none';document.body.appendChild(cv);const q=cv.getContext('2d');cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;
  const W=cv.width,Hh=cv.height,S=Math.min(W,Hh)/10;const GOAL=5,TL=60;let found=0,miss=0,done=false,t0=performance.now()/1000;const R=(a,b)=>a+Math.random()*(b-a);
  /* 바위벽: 틈 줄 + 식물 자리 */const crack=[];for(let i=0;i<9;i++){const y=R(.18,.9)*Hh;const pts=[];for(let x=-.05;x<=1.05;x+=.06)pts.push([x*W,y+R(-1,1)*S*.35]);crack.push(pts)}
  const items=[];const place=(type)=>{for(let k=0;k<60;k++){const x=R(.08,.92)*W,y=R(.2,.9)*Hh;if(items.every(o=>Math.hypot(o.x-x,o.y-y)>S*.9)){items.push({type,x,y,a:R(-.6,.6),s:R(.8,1.15),got:false});return}}};
  for(let i=0;i<GOAL;i++)place('goran');for(let i=0;i<9;i++)place('fern');for(let i=0;i<7;i++)place('moss');for(let i=0;i<4;i++)place('ivy');
  const d=document.createElement('div');d.id='nhP';d.style.cssText="position:fixed;right:12px;top:90px;z-index:60;background:#1e2620;border:3px solid #9ac070;border-radius:16px;padding:10px 14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#eef4e4;width:210px;user-select:none";document.body.appendChild(d);
  const info=()=>{const left=Math.max(0,Math.ceil(TL-(performance.now()/1000-t0)));d.innerHTML=`<b style="font:16px 'Do Hyeon',sans-serif;color:#c8e8a0">🌿 고란초 찾기</b><div style="font:18px 'Do Hyeon',sans-serif;margin:4px 0">${found} / ${GOAL}포기 · ${left}초</div><div style="font-size:12px">고란초는 갈라지지 않은 외잎이고, 잎 뒤에 노란 홀씨 점이 두 줄로 붙어 있어요</div>`};info();
  const snd=(f,len,type='sine')=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.05,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const tap=(cx,cy)=>{if(done)return;const X=cx*devicePixelRatio,Y=cy*devicePixelRatio;let best=null,bd=S*.7;for(const o of items){const dd=Math.hypot(o.x-X,o.y-Y);if(dd<bd&&!o.got){bd=dd;best=o}}if(!best)return;if(best.type==='goran'){best.got=true;found++;snd(660+found*60,.2);if(found>=GOAL)fin()}else{miss++;best.wrong=.6;snd(170,.25,'sawtooth')}info()};cv.onpointerdown=e=>tap(e.clientX,e.clientY);
  const cleanup=()=>cv.remove();
  const fin=()=>{if(done)return;done=true;cleanup();const ok=found>=GOAL;const el=performance.now()/1000-t0;const Q=ok?Math.max(60,Math.round(100-miss*8-Math.max(0,el-30)*.6)):Math.round(found/GOAL*60);const st=Q>=85?3:Q>=60?2:Q>0?1:0;try{ctx.done('nakhwa_goran',Q,'고란초 찾기')}catch(e){}window.__NHQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#c8e8a0">${ok?'고란초 다섯 포기를 다 찾았어요!':'고란초 '+found+'포기를 찾았어요'}</b><div style="font-size:13px;margin:4px 0">고란초는 고란사 뒤 그늘진 바위틈에서 자라 이름이 붙었어요. 백제 임금님께 고란사 약수를 떠 갈 때 이 잎을 띄워 진짜 약수임을 알렸다는 이야기가 전해요.</div><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="nhX" style="margin-top:6px;font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#9ac070;color:#1e2620">닫기</button>`;d.querySelector('#nhX').onclick=()=>d.remove()};
  const leaf=(o,col,len,wid)=>{q.fillStyle=col;q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(wid,-len*.5,0,-len);q.quadraticCurveTo(-wid,-len*.5,0,0);q.fill()};
  const loop=()=>{if(!d.isConnected){if(!done)cleanup();return}if(!done){const el=performance.now()/1000-t0;if(el>=TL){fin();return}if(Math.floor(el*4)%4===0)info();
    const g=q.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#5a564e');g.addColorStop(1,'#3e3a34');q.fillStyle=g;q.fillRect(0,0,W,Hh);q.strokeStyle='rgba(20,18,14,.7)';q.lineWidth=S*.06;for(const pts of crack){q.beginPath();pts.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.stroke()}
    for(const o of items){q.save();q.translate(o.x,o.y);q.rotate(o.a);q.scale(o.s,o.s);const L=S*.75;
     if(o.type==='goran'){for(const ang of[-.35,.1,.45]){q.save();q.rotate(ang);leaf(o,o.got?'#c8e070':'#4e8a3a',L,L*.16);q.fillStyle='#e0c040';for(let k=1;k<6;k++){q.beginPath();q.arc(L*.05,-L*k*.15,L*.022,0,7);q.fill();q.beginPath();q.arc(-L*.05,-L*k*.15,L*.022,0,7);q.fill()}q.restore()}if(o.got){q.strokeStyle='#ffe080';q.lineWidth=3;q.beginPath();q.arc(0,-L*.4,L*.6,0,7);q.stroke()}}
     else if(o.type==='fern'){q.strokeStyle='#3e7a30';q.lineWidth=L*.04;q.beginPath();q.moveTo(0,0);q.lineTo(0,-L);q.stroke();for(let k=1;k<9;k++){for(const sx of[-1,1]){q.save();q.translate(0,-L*k*.11);q.rotate(sx*1.1);leaf(o,'#4a8a34',L*.22,L*.05);q.restore()}}}
     else if(o.type==='moss'){q.fillStyle='#5a7a2e';for(let k=0;k<14;k++){q.beginPath();q.arc(R(-.3,.3)*L,R(-.3,0)*L,L*R(.06,.12),0,7);q.fill()}}
     else{for(const ang of[-.7,0,.7]){q.save();q.rotate(ang);q.fillStyle='#3a6a2a';q.beginPath();q.moveTo(0,0);q.lineTo(L*.2,-L*.35);q.lineTo(0,-L*.55);q.lineTo(-L*.2,-L*.35);q.fill();q.restore()}}
     if(o.wrong>0){o.wrong-=.016;q.strokeStyle='rgba(255,90,60,.9)';q.lineWidth=3;q.beginPath();q.arc(0,-L*.4,L*.6,0,7);q.stroke()}q.restore()}}
   requestAnimationFrame(loop)};loop();
  window.__NHG={get items(){return items},tap:(o)=>tap(o.x/devicePixelRatio,o.y/devicePixelRatio),get found(){return found}};try{ctx.say('바위틈에서 고란초를 찾아요!',2.2)}catch(e){}};
 const meta={quest:{t:'부소산성·낙화암 오르기',d:'흙성을 넘어 솔숲 길로 벼랑 끝 백화정에 오르고, 돌계단으로 고란사와 백마강까지 내려가 보세요.',steps:[['부소산성','부소산성'],['백화정','백화정'],['낙화암','낙화암'],['고란사','고란사'],['황포돛배','황포돛배']]},
  title:'부여 부소산성·낙화암',hint:'백제 사비 도읍 뒷산의 흙성을 넘어 솔숲 길로 낙화암 벼랑 끝 백화정에 올라 보세요. 돌계단으로 내려가면 강가에 고란사가 있어요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,sign:{x:PATH(48)+3.2,z:48,y:H(PATH(48)+3.2,48),lines:['부여 부소산성·낙화암','세계유산 백제역사유적지구','백화정 · 고란사 · 백마강','간추려 지음']}},
  npc:[['science',[[-1,30],[3,30],[3,24],[-1,24]]]],bounds:[-120,120,-38,90],level:P=>P.z<-30?'고란사 강가':P.z<-10?'낙화암':P.z<TW+3?'부소산 솔숲':'부소산성',camCap:()=>Infinity,baseAt,tick,
  mini:{S:1,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#6e8a3e';g.fillRect(0,0,300,300);g.fillStyle='#4c7276';g.fillRect(0,Z(-39),300,Z(-39)>0?Z(-39):0);g.fillStyle='#7a6a58';g.fillRect(0,Z(-31),300,6*S);g.fillStyle='#9e8862';for(let z=-22;z<70;z+=2)g.fillRect(X(PATH(z))-1,Z(z),3,2*S);g.fillStyle='#8a3a26';g.beginPath();g.arc(X(PX),Z(PZ),3*S,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:PATH(56),z:56,y:H(PATH(56),56),yaw:Math.PI},size:{}},meta)}

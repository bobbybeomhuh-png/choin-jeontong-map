/* 하동 평사리 최참판댁 마당(2026-12-09 새로 지음, 심플하게): 공개 사진으로 간추려 지음. 집은 한국문화정보원 실측 한옥 3D(CC BY, hanokkit).
   박경리 소설 「토지」의 무대. 악양 들판(평사리 무딤이들)을 내려다보는 언덕 위 기와집(솟을대문·사랑채·안채·별당과 연못), 아래로 초가 마을.
   들판 한가운데 소나무 두 그루 「부부송」. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {placeHanok,hanokWall} from './hanokkit.js';
import {buildHall} from './hallkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad,tamePineRoots} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {ringHills} from './ridgekit.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function buildChoechampan(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1969);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 땅: 집이 선 언덕(y=TY)에서 앞(+z)의 들판(y=0)으로 내려감 */const TY=4,ZE=18,BX=18,BZ=70;const H=(x,z)=>{if(z<ZE)return TY;if(z<ZE+14)return TY*(1-(z-ZE)/14);return 0};
 {const g=new THREE.PlaneGeometry(240,240,160,160);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);const fld=z>ZE+16&&Math.abs(x)<110;if(fld){const row=Math.floor((x+200)/14)+Math.floor(z/10);c.set(row%2?'#c8b050':'#b8a448').offsetHSL(0,0,(r()-.5)*.04)}else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 논두렁(가을 누런 들판 사이 둑) */{const DM=M(0x8a8458);for(let x=-108;x<=108;x+=14){const d=new THREE.Mesh(new THREE.BoxGeometry(.45,.18,90),DM);d.position.set(x,.1,ZE+16+45);G.add(d)}for(let z=ZE+20;z<=ZE+106;z+=10){const d=new THREE.Mesh(new THREE.BoxGeometry(216,.18,.45),DM);d.position.set(0,.1,z);G.add(d)}}
 /* 벼 포기(누렇게 익은 가을 들판) */if(!mini){const N=36000;/* 12/10: 뾰족 원뿔(가시밭처럼 보임) → 가는 줄기가 부채꼴로 서고 이삭이 고개 숙인 포기(십자 판 두 장 + 캔버스 그림) */const RC=document.createElement('canvas');RC.width=128;RC.height=160;{const q=RC.getContext('2d');const rr=mulb(77);q.lineCap='round';for(let k=0;k<16;k++){const a=(rr()-.5)*1.1,L=95+rr()*45,x0=64+(rr()-.5)*10;const x1=x0+Math.sin(a)*L*.55,y1=160-Math.cos(a)*L*.8;const g=200+(rr()*55|0);q.strokeStyle=`rgb(${g},${g},${g-30})`;q.lineWidth=2;q.beginPath();q.moveTo(x0,160);q.quadraticCurveTo(x0+Math.sin(a)*L*.3,160-L*.6,x1,y1);q.stroke();if(k%2===0){const dx=Math.sign(a||1)*(14+rr()*10);q.lineWidth=1.4;q.beginPath();q.moveTo(x1,y1);q.quadraticCurveTo(x1+dx*.7,y1-6,x1+dx,y1+16);q.stroke();for(let j=0;j<7;j++){const t=j/6;const gx=x1+dx*t,gy=y1-6*Math.sin(t*3.1)+16*t*t;q.fillStyle=`rgb(255,${235+(rr()*20|0)},170)`;q.beginPath();q.ellipse(gx,gy,2.6,1.6,.6,0,6.28);q.fill()}}}}const RT=new THREE.CanvasTexture(RC);RT.colorSpace=THREE.SRGBColorSpace;const pa=new THREE.PlaneGeometry(.55,.7);pa.translate(0,.35,0);const pb=pa.clone();pb.rotateY(Math.PI/2);const tg=mergeGeometries([pa,pb]);const im=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({map:RT,alphaTest:.45,side:THREE.DoubleSide,roughness:1}),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();let n=0;for(let i=0;i<N*3&&n<N;i++){const x=-90+r()*180,z=ZE+18+r()*84;if(Math.abs(x)<2.4)continue;if(Math.hypot(x-BX,z-BZ)<5)continue;if(((x+108)%14+14)%14<.6||((z-ZE-20)%10+10)%10<.6)continue;q.setFromEuler(new THREE.Euler((r()-.5)*.3,r()*3,(r()-.5)*.3));m4.compose(new THREE.Vector3(x,0,z),q,new THREE.Vector3(1,.8+r()*.5,1));im.setMatrixAt(n,m4);c.set(r()<.5?'#c8a840':'#b89a38').offsetHSL(0,0,(r()-.5)*.06);im.setColorAt(n,c);n++}im.count=n;im.receiveShadow=true;G.add(im)}
 /* 들판 가운데 길 */{const pm=M(0xb8a888);const pth=new THREE.Mesh(new THREE.PlaneGeometry(3,100),pm);pth.rotation.x=-Math.PI/2;pth.position.set(0,.2,ZE+60);G.add(pth)}
 /* 부부송: 들판 가운데 소나무 두 그루 */if(!mini){new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=true;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h,ry]of[[BX-2.2,BZ,13,0],[BX+2.4,BZ+.9,11.5,2.1]]){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,-.2-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=ry;G.add(o)}},undefined,()=>{})}solids.push({cx:BX-2.2,cz:BZ,r:.6,y0:-1,y1:20},{cx:BX+2.4,cz:BZ+.9,r:.6,y0:-1,y1:20});
 /* 기와집 마당 */const X0=-24,X1=24,ZF=ZE-4,ZB=-30;let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0,ZF-ZB),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,TY+.02,(ZF+ZB)/2);yd.receiveShadow=true;G.add(yd)}
 const lift=n0=>{for(let i=n0;i<solids.length;i++){const o=solids[i];if(o.y0!==undefined)o.y0+=TY;if(o.y1!==undefined)o.y1+=TY;else{o.y0=TY-1;o.y1=TY+4}}};
 const bh=spec=>{const n0=solids.length;const h=buildHall(Object.assign({mini,solids,light:false,bare:true,pillar:0x7a5a3a,bracket:'ik',roof:'gable',name:'',stairs:'none',roofScale:.78},spec));h.group.position.y+=TY;G.add(h.group);lift(n0);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 솟을대문 */bh({x:0,z:ZF,ry:0,W:16,D:3.2,nx:5,nz:1,FY:.3,PH:2.3,front:['wall','wall','open','wall','wall'],back:['wall','wall','open','wall','wall'],left:'wall',right:'wall'});bh({x:0,z:ZF,ry:0,W:3.4,D:3.6,nx:1,nz:1,FY:.3,PH:3.4,front:'open',back:'open',left:'open',right:'open',roofScale:.82});
 const W=(a,b,c,d,o={})=>hanokWall(G,solids,a,b,c,d,Object.assign({TOUCH},o));
 /* 담(높이 TY에 맞춰 올림) */const wStart=G.children.length,wS=solids.length;W(X0,ZF,-8.2,ZF,{extB:0});W(8.2,ZF,X1,ZF,{extA:0});W(X0,ZF,X0,ZB);W(X1,ZF,X1,ZB);W(X0,ZB,X1,ZB);W(-24,-6,-6,-6);W(6,-6,24,-6);lift(wS);
 /* 사랑채·안채·행랑 */placeHanok(G,solids,'sarang',-8,4,0,{TOUCH,y:TY});placeHanok(G,solids,'hall',0,-22,0,{TOUCH,y:TY});placeHanok(G,solids,'nongga',13,5,-Math.PI/2,{TOUCH,s:.7,y:TY});
 for(let i=wStart;i<G.children.length;i++){const c=G.children[i];if(c.position.y<TY*.5)c.position.y+=TY}
 /* 별당 연못 */{const w=new THREE.Mesh(new THREE.CircleGeometry(1,32),M(0x3a5658,{roughness:.06,metalness:.45}));w.rotation.x=-Math.PI/2;w.scale.set(4.5,3.2,1);w.position.set(-16,TY+.04,-14);G.add(w);solids.push({cx:-16,cz:-14,r:3.4,y0:-1,y1:TY+2})}
 /* 아래 초가 마을 */{const n0=solids.length;for(const[x,z,ry,k]of[[-40,6,.3,'choga1'],[-42,-16,-.2,'choga2'],[40,8,-.3,'choga1'],[44,-14,.2,'choga2']])placeHanok(G,solids,k,x,z,ry,{TOUCH,s:.85,y:TY})}
 /* 집 둘레 나무 + 지리산 */if(!mini){try{plantBroad(G,[[-34,TY,-10,1,4.6,0x56702e],[34,TY,-14,1,4.8,0x5e7a34],[-30,TY,10,.9,4.2,0x56702e]],{solids})}catch(e){}}
 ringHills(G,{cx:0,cz:30,ax:104,az:110,rise:.4,hmax:64,dir:{x:0,z:-1},dirAmp:1.6,seed:1969,trees:4200,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h,y=TY)=>spots.push({x,y,z,r:rr,t,h});
 sp(0,ZF+3.4,2.6,'최참판댁','소설 「토지」 속 최씨 집안의 집이에요.');
 sp(-6,-2,2.4,'안채','최씨 집안 여인들이 살던 안채예요.');
 sp(-16,-9.4,2.2,'별당 연못','작은 연못이 있는 조용한 뒤뜰이에요.');
 sp(BX,BZ+6,2.6,'부부송','들판 가운데 나란히 선 소나무 두 그루예요.',0);
 sp(-30,60,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.',0);
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'낫',h:'벼를 베던 낫이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.TorusGeometry(.06,.008,4,12,2.4),M(0x5a5652,{metalness:.6})))})},
  {n:'볍씨',h:'들판에 뿌리던 볍씨예요.',mk:mk(g=>{for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.012,6,4),M(0xc8a850));s.scale.set(1,1,2);s.position.set(i*.03,0,0);g.add(s)}})},
  {n:'백자 조각',h:'사랑채에서 쓰던 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.08,.05,12,1,true,0,2),M(0xe8e4d8,{side:THREE.DoubleSide})))})},
  {n:'엽전',h:'장터에서 쓰던 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__CHOEDIG=()=>{window.__DETECT&&window.__DETECT({key:'choechampan_dig',title:'평사리 발굴 탐지',emoji:'⛏️',bg:'#26241c',count:4,TL:150,cand:[[-30,60],[-40,70],[-24,76],[-46,58],[30,62],[40,74]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'평사리는 소설 「토지」의 무대예요.'})};
 const meta={quest:{t:'토지의 마을',d:'들판에서 최참판댁까지.',steps:[['부부송','부부송'],['최참판댁','최참판댁'],['안채','안채']]},
  title:'하동 평사리 최참판댁',hint:'들판 길을 따라 언덕 위 기와집까지 올라가 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-6,noGrass:true,sign:{x:5,z:96,lines:['하동 평사리 최참판댁','소설 「토지」의 무대']}},
  npc:[['science',[[-4,96],[-2,96],[-2,100],[-4,100]]]],bounds:[-80,80,-50,110],level:()=>'최참판댁',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>H(x,z),
  mini:{S:1.4,ox:0,oz:30,draw(g,X,Z,S){g.fillStyle='#c8b050';g.fillRect(0,0,300,300);g.fillStyle='#6e8a44';g.fillRect(0,0,300,Z(ZE+16));g.fillStyle='#c8b896';g.fillRect(X(X0),Z(ZB),(X1-X0)*S,(ZF-ZB)*S);g.fillStyle='#2e4a26';g.beginPath();g.arc(X(BX),Z(BZ),4,0,7);g.fill()}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:104,yaw:Math.PI},size:{}},meta)}

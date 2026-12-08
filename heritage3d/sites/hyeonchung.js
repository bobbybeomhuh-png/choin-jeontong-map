/* 아산 현충사 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   현충사(사적): 충무공 이순신을 모신 사당. 1706년 처음 세우고 1932년 국민 성금으로 다시 지음. 너른 잔디밭 끝 홍살문 → 긴 돌계단 위 본전.
   옆에 이순신이 혼인 뒤 살던 옛집과 앞마당 은행나무 두 그루, 무예를 닦던 활터. 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
export function buildHyeonchung(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1545);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 화강암 결(다른 장소와 같은 방식: 잡티+줄눈) */const gTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#b8b2a6';q.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=150+(r()*70|0);q.fillStyle=`rgba(${v},${v-4},${v-10},.5)`;q.fillRect(r()*256,r()*256,2,2)}q.strokeStyle='rgba(80,76,70,.45)';q.lineWidth=2;for(let y=0;y<256;y+=64){q.beginPath();q.moveTo(0,y);q.lineTo(256,y);q.stroke();for(let x=(y/64%2)*48;x<256;x+=96){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+64);q.stroke()}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();
 const GM=(rx,ry)=>{const t=gTex.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return M(0xd0cabe,{map:t})};
 const box=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b);return b};
 /* 참배길(흙길 → 돌계단) */const PM=M(0xcbbd9a);{const p=new THREE.Mesh(new THREE.PlaneGeometry(5,64),PM);p.rotation.x=-Math.PI/2;p.position.set(0,.03,10);p.receiveShadow=true;G.add(p)}
 /* 홍살문 */{const RM=M(0x9a2a1e,{roughness:.7});for(const x of[-3,3])box(.35,6.4,.35,x,3.2,30,RM);box(7.2,.3,.3,0,5.6,30,RM);box(7.2,.25,.25,0,4.9,30,RM);for(let i=-9;i<=9;i++)box(.07,1.6,.07,i*.33,5.6+.8,30,RM);solids.push({cx:-3,cz:30,r:.3,y0:-1,y1:7},{cx:3,cz:30,r:.3,y0:-1,y1:7})}
 /* 본전 축대+긴 돌계단(경사 위에 놓인 사당) */const TOPY=4.2,TZ0=-14,TZ1=-34;box(26,TOPY,20,0,TOPY/2,(TZ0+TZ1)/2,GM(6,1.2));/* 앞 벽은 계단 자리만 비움, 위는 baseAt로 걸음 */solids.push({x0:-13,x1:-3,z0:TZ0-.6,z1:TZ0+.2,y0:-1,y1:TOPY-.2},{x0:3,x1:13,z0:TZ0-.6,z1:TZ0+.2,y0:-1,y1:TOPY-.2});
 {const N=14,SD=.6;for(let i=0;i<N;i++){const h=TOPY*(i+1)/N;box(6,h,SD,0,h/2,TZ0+SD*(N-i)-SD/2,GM(1.5,.3))}}
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 const n0=solids.length;bh({x:0,z:-26,ry:0,W:11,D:7,nx:3,nz:2,FY:.8,PH:3.4,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});
 for(let i=n0;i<solids.length;i++){const s=solids[i];if(s.y0!=null){s.y0+=TOPY;s.y1+=TOPY}}G.children[G.children.length-1].position.y+=TOPY;
 /* 이순신 옛집(서쪽, 단청 없는 살림집) + 은행나무 두 그루 */bh({x:-30,z:-4,ry:Math.PI/2,W:10,D:5,nx:4,nz:2,FY:.5,PH:2.8,roof:'gable',name:'',pillar:0x7a5a3a,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:.92});
 if(!mini){try{plantBroad(G,[[-21,0,-9,1.6,7.5,0x9aa83a],[-21,0,1,1.6,7.2,0x9aa83a],[24,0,18,1.3,3,0x6e8a3a],[-14,0,24,1.3,3,0x7a9440],[16,0,-6,1.2,2.8,0x5e7a34]],{solids})}catch(e){}}
 /* 활터(동쪽): 사대와 과녁 */{box(4,.3,2,22,.15,6,GM(1,.5));const TM=M(0xf0ece0),BM=M(0x22385a);for(const x of[18,22,26]){box(1.8,2.6,.2,x,1.3,-22,TM);const c=new THREE.Mesh(new THREE.CircleGeometry(.5,24),M(0xc03020));c.position.set(x,1.5,-21.88);G.add(c);box(1.8,.4,.22,x,2.3,-22,BM)}}
 /* 둘레: 방화산 솔숲 */ringHills(G,{cx:0,cz:-6,ax:84,az:86,rise:.5,hmax:40,dir:{x:0,z:-1},dirAmp:2,seed:1545,trees:4000,treeCols:[0x34502a,0x3c5a2e,0x456232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(2.6,34,2.6,'홍살문','충무공을 모신 사당으로 들어가는 문이에요.');
 sp(3.6,-10,2.6,'본전','충무공 이순신의 영정을 모신 곳이에요.');
 sp(-24,-4,2.4,'옛집','이순신이 젊은 날 살던 집이에요.');
 sp(22,9,2.4,'활터','이순신이 활을 쏘며 무예를 닦던 곳이에요.');
 sp(-6,40,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'화살촉',h:'활터에서 쓰던 쇠 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.14,4),M(0x5a4a3a,{metalness:.5})))})},
  {n:'기와 조각',h:'옛집 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'백자 조각',h:'조선 사람들이 쓰던 흰 그릇 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0xeeeae0,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__HCDIG=()=>{window.__DETECT&&window.__DETECT({key:'hyeonchung_dig',title:'현충사 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[-6,40],[6,44],[-14,36],[14,38],[26,30],[-26,32]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'현충사는 충무공 이순신을 모신 사당이에요.'})};
 const meta={quest:{t:'현충사 둘러보기',d:'홍살문에서 활터까지.',steps:[['홍살문','홍살문'],['본전','본전'],['옛집','옛집'],['활터','활터']]},
  title:'아산 현충사',hint:'홍살문을 지나 돌계단을 올라 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:7,z:46,lines:['아산 현충사','충무공 이순신을 모신 사당']}},
  npc:[['science',[[-3,46],[-1,46],[-1,50],[-3,50]]]],bounds:[-60,60,-60,60],level:()=>'현충사',camCap:()=>Infinity,baseAt:(x,z)=>{if(Math.abs(x)<13&&z<TZ0&&z>TZ1)return TOPY;if(Math.abs(x)<3&&z>=TZ0&&z<TZ0+8.4)return TOPY*Math.min(1,(TZ0+8.4-z)/8.4);return 0},fillAvoid:()=>true,
  mini:{S:2,ox:0,oz:0,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#cbbd9a';g.fillRect(X(-2.5),Z(-22),5*S,64*S);g.fillStyle='#b8b2a6';g.fillRect(X(-13),Z(TZ1),26*S,20*S);g.fillStyle='#8a3a26';g.fillRect(X(-5.5),Z(-29.5),11*S,7*S);g.fillRect(X(-32.5),Z(-9),5*S,10*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:52,yaw:Math.PI},size:{}},meta)}

/* 여수 진남관 마당(2026-12-08 새로 지음, 심플하게): 공개 사진으로 간추려 지음.
   진남관(국보): 전라좌수영 객사. 1599년 지음(1718 다시 지음). 정면 15칸·측면 5칸, 기둥 68개가 받치는 벽 없는 큰 마루, 팔작지붕. 남아 있는 옛 단층 목조 건물 가운데 가장 큼.
   언덕 위 높은 돌 기단, 아래로 여수 앞바다. 마당에 왜군 눈을 속이려 세웠다는 돌사람(석인). 놀이: 발굴 탐지. */
import * as THREE from 'three';
import {mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {yardMat} from './yardkit.js';
import {plantBroad} from './treekit.js';
export function buildJinnam(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1599);
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 땅: 언덕 마당(y0), 남쪽(+z) z>44부터 내리막 → 여수 앞바다, 북쪽 뒤 종고산 */const DROP=44;
 const H=(x,z)=>{if(z>DROP){const t=Math.min(1,(z-DROP)/50);return -9*t*t*(3-2*t)+.4*Math.sin(x*.07)}if(z<-40){const t=Math.min(1,(-40-z)/60);return 26*t*t*(1+.15*Math.sin(x*.05))}return 0};
 {const g=new THREE.PlaneGeometry(300,300,180,180);g.rotateX(-Math.PI/2);g.translate(0,0,20);const p=g.attributes.position,col=[],c=new THREE.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);if(z<-44)c.set('#3e5a2e').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);else if(z>DROP+2&&Math.abs(x)>8)c.set('#6a7e44').offsetHSL(0,0,(r()-.5)*.05);else c.set('#6e8a44').offsetHSL(.01*(r()-.5),0,(r()-.5)*.05);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;G.add(m)}
 /* 바다 */{const sea=new THREE.Mesh(new THREE.PlaneGeometry(4000,3000),M(0x2f5a78,{roughness:.12,metalness:.3}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-7.6,1600);G.add(sea)}
 /* 아래 마을 지붕들(바다 쪽 내리막) */{const RM=[M(0x5a5e66),M(0x8a5a44),M(0x6a7076),M(0xa89a86)];for(let i=0;i<90;i++){const x=-130+r()*260,z=DROP+14+r()*70;if(Math.abs(x)<10&&z<DROP+30)continue;const w=4+r()*6,d=4+r()*5,h=2.5+r()*3;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(0xd8d2c6));b.position.set(x,H(x,z)+h/2,z);b.rotation.y=r()*.3;G.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(w+.4,.3,d+.4),RM[i%4]);t.position.set(x,H(x,z)+h+.15,z);t.rotation.y=b.rotation.y;G.add(t)}}
 /* 마당 */let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(80,60),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,14);yd.receiveShadow=true;G.add(yd)}
 /* 화강암 장대석 */const gTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#b4aea2';q.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=148+(r()*70|0);q.fillStyle=`rgba(${v},${v-4},${v-10},.5)`;q.fillRect(r()*256,r()*256,2,2)}q.strokeStyle='rgba(78,74,68,.5)';q.lineWidth=2;for(let y=0;y<256;y+=64){q.beginPath();q.moveTo(0,y);q.lineTo(256,y);q.stroke();for(let x=(y/64%2)*80;x<256;x+=160){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+64);q.stroke()}}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();
 const GM=(rx,ry)=>{const t=gTex.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return M(0xd0cabe,{map:t})};
 const box=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;G.add(b);cam.push(b);return b};
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 /* 진남관 기단(높은 장대석) + 가운데 돌계단 */const TOPY=2.2,HZ=-14,BW=60,BD=24,SW=10,SN=7,SD=.5;
 box(BW,TOPY,BD,0,TOPY/2,HZ,GM(11,.8));box(BW+.6,.12,BD+.6,0,TOPY+.06,HZ,M(0xbab4a8));
 for(let i=0;i<SN;i++){const h=TOPY*(i+1)/SN;box(SW,h,SD,0,h/2,HZ+BD/2+SD*(SN-i)-SD/2,GM(2,.25))}
 const BZ1=HZ+BD/2;solids.push({x0:-BW/2,x1:-SW/2,z0:BZ1-.6,z1:BZ1+.2,y0:-1,y1:TOPY-.2},{x0:SW/2,x1:BW/2,z0:BZ1-.6,z1:BZ1+.2,y0:-1,y1:TOPY-.2},{x0:-BW/2-.3,x1:-BW/2+.3,z0:HZ-BD/2,z1:BZ1,y0:-1,y1:TOPY-.2},{x0:BW/2-.3,x1:BW/2+.3,z0:HZ-BD/2,z1:BZ1,y0:-1,y1:TOPY-.2},{x0:-BW/2,x1:BW/2,z0:HZ-BD/2-.3,z1:HZ-BD/2+.3,y0:-1,y1:TOPY-.2});
 /* 진남관: 15×5칸, 사방 트인 마루 */const HW=54,HD=18,HFY=.7;const n0=solids.length;
 bh({x:0,z:HZ,ry:0,W:HW,D:HD,nx:15,nz:5,FY:HFY,PH:5,roof:'hip',name:'鎭南館',pillar:0x8a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',inner:true,floor:true,stairs:'front',roofScale:1.1});
 G.children[G.children.length-1].position.y+=TOPY;
 {const keep=[];for(let i=n0;i<solids.length;i++){const s=solids[i];if(s.r!=null&&s.r<.6){s.y0=(s.y0??-1)+TOPY;s.y1=(s.y1??6)+TOPY;keep.push(s)}}solids.length=n0;solids.push(...keep)}
 /* 망해루(2층 누문, 마당 앞 내리막 끝) */const ZM=36;bh({x:0,z:ZM,ry:0,W:9.4,D:5.4,nx:3,nz:2,FY:.4,PH:2.8,loft:{h:2.8,stone:true},roof:'hip',name:'望海樓',pillar:0x9a3a26,bracket:'ik',front:'open',back:'open',left:'open',right:'open',rail:true,stairs:'none'});
 /* 돌사람(석인): 마당 서쪽, 두 손 모은 문인 모양 */const SX=-16,SZ=10;{const SM=M(0x9a958a,{roughness:.95});const body=new THREE.Mesh(new THREE.CylinderGeometry(.42,.55,1.7,10),SM);body.position.set(SX,.85,SZ);body.castShadow=true;G.add(body);cam.push(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),SM);head.scale.set(1,1.15,.95);head.position.set(SX,2.0,SZ);G.add(head);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.28,.3,.3,10),SM);hat.position.set(SX,2.45,SZ);G.add(hat);const hands=new THREE.Mesh(new THREE.BoxGeometry(.36,.3,.2),SM);hands.position.set(SX,1.15,SZ+.45);G.add(hands);solids.push({cx:SX,cz:SZ,r:.6,y0:-1,y1:3})}
 /* 마당 가 나무 */if(!mini){try{plantBroad(G,[[-36,0,6,1.1,5,0x56702e],[36,0,4,1.1,5,0x5e7a34],[-30,0,32,.9,4,0x56702e]],{solids})}catch(e){}}
 /* 내리막 끝 난간(마당 밖 못 감) */for(let x=-44;x<=44;x+=2.4){if(Math.abs(x)<6)continue;solids.push({x0:x-1.3,x1:x+1.3,z0:DROP-.3,z1:DROP+.3,y0:-5,y1:6})}{const RM=M(0x8a8478);for(let x=-44;x<=44;x+=2.4){if(Math.abs(x)<6)continue;const p=new THREE.Mesh(new THREE.BoxGeometry(.14,1,.14),RM);p.position.set(x,.5,DROP);G.add(p)}}
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h,y=0)=>spots.push({x,y,z,r:rr,t,h});
 sp(2.6,ZM+5,2.6,'망해루','바다를 바라보는 이층 누문이에요.');
 sp(3,HZ+5,3.4,'진남관','기둥 68개가 받치는 아주 큰 마루예요.',TOPY+HFY);
 sp(SX+2.4,SZ+2,2.2,'돌사람','적의 눈을 속이려 세웠다는 돌사람이에요.');
 sp(14,26,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'화살촉',h:'수군이 쓰던 쇠 화살촉이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.ConeGeometry(.03,.14,4),M(0x5a4a3a,{metalness:.5})))})},
  {n:'포탄 조각',h:'판옥선 화포에서 쏘던 쇠 탄환이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),M(0x3a3632,{metalness:.5,roughness:.6})))})},
  {n:'기와 조각',h:'객사 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'상평통보',h:'조선 후기의 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__JNDIG=()=>{window.__DETECT&&window.__DETECT({key:'jinnam_dig',title:'진남관 발굴 탐지',emoji:'⛏️',bg:'#22261e',count:4,TL:150,cand:[[14,26],[22,22],[-22,24],[26,30],[-12,32],[30,16]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'진남관은 전라좌수영의 객사예요.'})};
 const onHall=(x,z)=>Math.abs(x)<HW/2+.3&&z>HZ-HD/2-.3&&z<HZ+HD/2+.3;
 const meta={quest:{t:'진남관 둘러보기',d:'망해루에서 진남관 마루까지.',steps:[['망해루','망해루'],['돌사람','돌사람'],['진남관','진남관']]},
  title:'여수 진남관',hint:'돌계단을 올라 진남관 마루를 걸어 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,noHills:true,groundY:-12,sign:{x:8,z:40,lines:['여수 진남관','전라좌수영 객사']}},
  npc:[['science',[[-6,38],[-4,38],[-4,41],[-6,41]]]],bounds:[-50,50,-40,DROP-1],level:()=>'진남관',camCap:()=>Infinity,fillAvoid:()=>true,
  baseAt:(x,z)=>{if(onHall(x,z))return TOPY+HFY;if(Math.abs(x)<BW/2&&z<BZ1&&z>HZ-BD/2)return TOPY;if(Math.abs(x)<SW/2&&z>=BZ1&&z<BZ1+SN*SD)return TOPY*Math.min(1,(BZ1+SN*SD-z)/(SN*SD));return Math.max(0,H(x,z))},
  mini:{S:2.4,ox:0,oz:4,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#2f5a78';g.fillRect(0,Z(DROP+30),300,300);g.fillStyle='#c8b896';g.fillRect(X(-40),Z(-16),80*S,60*S);g.fillStyle='#b8b2a6';g.fillRect(X(-BW/2),Z(HZ-BD/2),BW*S,BD*S);g.fillStyle='#8a3a26';g.fillRect(X(-HW/2),Z(HZ-HD/2),HW*S,HD*S);g.fillRect(X(-4.7),Z(ZM-2.7),9.4*S,5.4*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:42,yaw:Math.PI},size:{}},meta)}

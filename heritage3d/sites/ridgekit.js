/* 둘레 산자락(2026-12-07): 장소 둘레가 끝없는 민 잔디밭이던 것을, 걸어 다니는 마당 바깥부터 숲 덮인 구릉·산으로 감싼다.
   장소 파일이 하나씩 켜서 쓴다(바다·강가 장소는 켜지 않음). 높이 함수 H(x,z)를 돌려주므로 성벽 같은 것을 능선에 얹을 수 있다.
   o: cx,cz(가운데), ax,az(평지 타원 반지름), rise(바깥 1m당 오르는 높이), hmax(최고 높이), dir({x,z} 더 높은 쪽), dirAmp(그쪽을 몇 배 높게),
      peaks([[x,z,높이,반지름],...] 따로 솟은 봉우리), size(판 크기), seed, trees(나무 수), skip(x,z)=>참이면 나무 안 심음, block(참이면 산자락 발치에서 못 지나감), solids(장소 solids 배열) */
import * as THREE from 'three';
import {plantBroad} from './treekit.js';
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296};
export function ringHills(G,o={}){const cx=o.cx||0,cz=o.cz||0,ax=o.ax||120,az=o.az||110,rise=o.rise??.32,hmax=o.hmax??38,dir=o.dir||{x:0,z:-1},dA=o.dirAmp??1.6,peaks=o.peaks||[],SZ=o.size||760,sd=o.seed||7;
 const dl=Math.hypot(dir.x,dir.z)||1,dx=dir.x/dl,dz=dir.z/dl,R=Math.min(ax,az);
 const H=(x,z)=>{const u=(x-cx)/ax,v=(z-cz)/az,th=Math.atan2(v,u),d=Math.hypot(u,v)/(1+.16*Math.sin(3*th+sd)+.09*Math.sin(5*th-sd*1.3)+.05*Math.sin(9*th+sd*2));/* 둘레가 고른 타원(그릇)처럼 보이지 않게 들쭉날쭉 */const m=(d-1)*R;if(m<=0&&!peaks.length)return 0;
  const face=Math.max(0,(u*dx+v*dz)/(d||1));const top=hmax*(1+(dA-1)*face);let h=m>0?Math.min(top,m*rise+m*m*.0016):0;
  for(const[px,pz,ph,pr]of peaks){const q=Math.hypot(x-px,z-pz)/pr;if(q<2.2)h=Math.max(h,ph*Math.exp(-q*q*1.3))}
  if(h<=0)return 0;const n=3.2*Math.sin(x/23+sd)*Math.cos(z/19-sd*.7)+2.1*Math.sin(x/9.7+z/12.3+sd)+1.1*Math.sin(x/4.1-z/5.3);return Math.max(0,h+n*Math.min(1,h/9))};
 const seg=Math.round(SZ/2.6);const g=new THREE.PlaneGeometry(SZ,SZ,seg,seg);g.rotateX(-Math.PI/2);g.translate(cx,0,cz);
 {const pa=g.attributes.position,cc=[];const lo=new THREE.Color(o.lo??0x66773c),mid=new THREE.Color(o.mid??0x55602f),hi=new THREE.Color(o.hi??0x3a4526),t=new THREE.Color();
  for(let i=0;i<pa.count;i++){const y=H(pa.getX(i),pa.getZ(i));pa.setY(i,y-.06);const k=Math.min(1,y/30);t.copy(lo).lerp(mid,Math.min(1,k*2)).lerp(hi,Math.max(0,k*2-1));cc.push(t.r,t.g,t.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));g.computeVertexNormals();
  /* 평지(높이 0)만 있는 삼각형은 지워 원래 땅이 보이게 */const ix=g.index.array,keep=[];for(let i=0;i<ix.length;i+=3){if(pa.getY(ix[i])>.02||pa.getY(ix[i+1])>.02||pa.getY(ix[i+2])>.02)keep.push(ix[i],ix[i+1],ix[i+2])}g.setIndex(keep)}
 const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#888';q.fillRect(0,0,256,256);for(let i=0;i<4000;i++){const v=110+Math.random()*70|0;q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(Math.random()*256,Math.random()*256,2,2)}
 const T=new THREE.CanvasTexture(c);T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(SZ/8,SZ/8);T.colorSpace=THREE.SRGBColorSpace;
 const hill=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:T,vertexColors:true,roughness:1}));hill.receiveShadow=true;hill.userData.ringHills=1;/* 12/08: 곧게 아래로 쏘는 광선(빈 땅 채우기·바닥 찾기)은 삼각형 17만 개를 다 뒤지지 않고 높이 식으로 바로 답함(방화수류정 로딩 185초→) */{const base=THREE.Mesh.prototype.raycast;const nv=new THREE.Vector3();hill.raycast=function(rc,out){const d=rc.ray.direction,or=rc.ray.origin;if(d.y>-.999||Math.abs(or.x-cx)>SZ/2||Math.abs(or.z-cz)>SZ/2)return base.call(this,rc,out);const x=or.x,z=or.z,y=H(x,z)-.06;if(y<=.02)return;const dist=or.y-y;if(dist<rc.near||dist>rc.far)return;const e=.8;nv.set(H(x-e,z)-H(x+e,z),2*e,H(x,z-e)-H(x,z+e)).normalize();out.push({distance:dist,point:new THREE.Vector3(x,y,z),object:this,face:{a:0,b:0,c:0,normal:nv.clone(),materialIndex:0},faceIndex:0})}}G.add(hill);
 /* 숲: 소나무 짙은 초록 많이, 참나무·단풍 조금. 마루 쪽일수록 빽빽 */
 {const TL=[],rr=mulb(sd*977+13),GC=o.treeCols||[0x3a5428,0x435c2c,0x34502a,0x4d6232,0x6a5a34,0x7a5a36],N=o.trees??3600;
  for(let i=0;i<N*7&&TL.length<N;i++){const x=cx+(rr()-.5)*SZ*.94,z=cz+(rr()-.5)*SZ*.94;const y=H(x,z);if(y<1.4)continue;if(o.skip&&o.skip(x,z,y))continue;if(rr()>.55+Math.min(.45,y/18))continue;TL.push([x,y-.3,z,rr()*6,1.1+rr()*1.1,GC[(rr()*GC.length)|0]])}
  plantBroad(G,TL,{chunk:40})}
 /* 산자락 발치 막이: 타원 둘레를 따라 작은 상자 벽(산 속으로 걸어 들어가 땅 밑에 묻히지 않게) */
 if(o.block&&o.solids){const f=o.block===true?1.0:o.block;const n=Math.ceil(2*Math.PI*Math.max(ax,az)*f/6);for(let k=0;k<n;k++){const a=k/n*Math.PI*2;const w=f*(1+.16*Math.sin(3*a+sd)+.09*Math.sin(5*a-sd*1.3)+.05*Math.sin(9*a+sd*2));const x=cx+Math.cos(a)*ax*w,z=cz+Math.sin(a)*az*w;o.solids.push({x0:x-4,x1:x+4,y0:-2,y1:80,z0:z-4,z1:z+4})}}
 return H}

/* 12/08 공용: 높이 식 H(x,z)로 만든 땅판은 곧게 아래로 쏘는 광선에 식으로 바로 답함(빈 땅 채우기 광선 수천 번이 삼각형을 다 뒤지던 것). 다른 방향 광선은 원래대로. */
export function fastGround(mesh,H,half){const base=THREE.Mesh.prototype.raycast;const hx=half[0],hz=half[1],ox=mesh.position.x,oz=mesh.position.z;mesh.raycast=function(rc,out){const d=rc.ray.direction,or=rc.ray.origin;if(d.y>-.999||Math.abs(or.x-ox)>hx||Math.abs(or.z-oz)>hz)return base.call(this,rc,out);const x=or.x,z=or.z,y=H(x,z)+mesh.position.y;const dist=or.y-y;if(dist<rc.near||dist>rc.far)return;const e=.6;const n=new THREE.Vector3(H(x-e,z)-H(x+e,z),2*e,H(x,z-e)-H(x,z+e)).normalize();out.push({distance:dist,point:new THREE.Vector3(x,y,z),object:this,face:{a:0,b:0,c:0,normal:n,materialIndex:0},faceIndex:0})};return mesh}

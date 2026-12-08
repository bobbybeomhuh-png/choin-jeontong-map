/* 청주 초정행궁 마당(2026-12-08 새로 지음, 심플하게): 공개 사진(2020년 복원)으로 간추려 지음.
   초정행궁: 세종이 1444년 눈병을 고치려 초정 약수(톡 쏘는 탄산 광천수) 곁에 행궁을 짓고 두 번 120여 일 머문 곳. 2020년 청주시가 복원.
   놀이: 약수 따르기(누르고 있으면 물이 차오름, 금 줄에서 손 떼기, 새 방식), 발굴 탐지. */
import * as THREE from 'three';
import {tex,mulb} from './sungnyemun.js';
import {buildHall} from './hallkit.js';
import {hanokWall} from './hanokkit.js';
import {yardMat} from './yardkit.js';
import {tamePineRoots,plantBroad} from './treekit.js';
import {ringHills} from './ridgekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function buildChojeong(opts={}){const mini=!!opts.mini;const G=new THREE.Group();const solids=[],cam=[],spots=[];const r=mulb(1444);const TOUCH=matchMedia('(pointer:coarse)').matches;
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o));
 /* 마당(흙) */let YM;try{YM=yardMat()}catch(e){YM=M(0xc8b896)}{const yd=new THREE.Mesh(new THREE.PlaneGeometry(44,46),YM);yd.rotation.x=-Math.PI/2;yd.position.set(0,.02,-6);yd.receiveShadow=true;G.add(yd)}
 /* 담장(앞 가운데 대문 자리 비움) */const X0=-22,X1=22,ZF=17,ZB=-29;
 hanokWall(G,solids,X0,ZF,-4.6,ZF,{TOUCH,extB:0});hanokWall(G,solids,4.6,ZF,X1,ZF,{TOUCH,extA:0});hanokWall(G,solids,X0,ZF,X0,ZB,{TOUCH});hanokWall(G,solids,X1,ZF,X1,ZB,{TOUCH});hanokWall(G,solids,X0,ZB,X1,ZB,{TOUCH});
 const bh=spec=>{const h=buildHall(Object.assign({mini,solids,light:false},spec));G.add(h.group);h.group.traverse(e=>{if(e.isMesh)cam.push(e)});return h};
 bh({x:0,z:ZF,ry:0,W:9.2,D:3.6,nx:3,nz:1,FY:.4,PH:3.4,roof:'gable',name:'',pillar:0x8a3a26,bracket:'ik',bare:true,front:['wall','open','wall'],back:['wall','open','wall'],left:'wall',right:'wall',stairs:'none',roofScale:.9});
 bh({x:0,z:-18,ry:0,W:14,D:8,nx:5,nz:3,FY:.9,PH:3.6,roof:'hip',name:'',pillar:0x8a3a26,bracket:'ik',front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:1});/* 침전 */
 bh({x:-13,z:-4,ry:Math.PI/2,W:10,D:5.5,nx:4,nz:2,FY:.6,PH:3,roof:'gable',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'door',back:'wall',left:'wall',right:'wall',stairs:'front',roofScale:.92});/* 편전 */
 /* 약수 우물 정자(담 밖 동쪽): 사각 우물 + 맑은 물 + 올라오는 거품 */const WX=34,WZ=4;let BUB=null;
 {const SM=M(0xb8b2a4);for(const[w,d,x,z]of[[2.4,.3,0,-1.05],[2.4,.3,0,1.05],[.3,2.4,-1.05,0],[.3,2.4,1.05,0]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,1.1,d),SM);b.position.set(WX+x,.55,WZ+z);b.castShadow=true;G.add(b)}
  const wt=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.8),M(0x7ab0b8,{roughness:.04,metalness:.2,transparent:true,opacity:.85}));wt.rotation.x=-Math.PI/2;wt.position.set(WX,.95,WZ);G.add(wt);solids.push({x0:WX-1.3,x1:WX+1.3,z0:WZ-1.3,z1:WZ+1.3,y0:-1,y1:1.2});
  if(!mini){const n=40,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=WX+(Math.random()-.5)*1.6;pos[i*3+1]=.95+Math.random()*.2;pos[i*3+2]=WZ+(Math.random()-.5)*1.6}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));BUB=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.06,transparent:true,opacity:.8}));G.add(BUB)}
  const h=bh({x:WX,z:WZ,ry:0,W:4.4,D:4.4,nx:1,nz:1,FY:.2,PH:2.8,roof:'hip',name:'',pillar:0x7a5030,bracket:'ik',bare:true,front:'open',back:'open',left:'open',right:'open',stairs:'none',roofScale:.95})}
 /* 둘레 솔숲·느티나무 */if(!mini){try{plantBroad(G,[[30,0,20,1.4,3,0x6e8a3a],[-30,0,22,1.3,2.8,0x7a9440],[40,0,-12,1.3,2.8,0x5e7a34]],{solids})}catch(e){}}
 const PN=[];for(let i=0;i<1500&&PN.length<80;i++){const x=-90+r()*180,z=-90+r()*170;if(x>-30&&x<46&&z>-38&&z<60)continue;if(PN.some(([a,b])=>Math.hypot(x-a,z-b)<4.6))continue;PN.push([x,z,8+r()*6])}
 if(!mini)new GLTFLoader().load(new URL('../models/misc/pine_lo.glb',import.meta.url).href,m=>{const src=tamePineRoots(m.scene);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,z,h]of PN){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,-.3-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.7+z*.3;G.add(o)}});
 for(const[x,z]of PN)solids.push({cx:x,cz:z,r:.45,y0:-1,y1:9});
 ringHills(G,{cx:4,cz:0,ax:110,az:100,rise:.45,hmax:40,dir:{x:0,z:-1},dirAmp:1.4,seed:1444,trees:2000,treeCols:[0x3a5428,0x435c2c,0x4d6232],lo:0x6a7a3c,block:true,solids});
 /* 안내(심플: 넷, 한 문장) */const sp=(x,z,rr,t,h)=>spots.push({x,y:0,z,r:rr,t,h});
 sp(3,22,2.6,'초정행궁','세종이 눈병을 고치려 머문 행궁이에요.');
 sp(3.4,-11.4,2.6,'침전','세종이 머물며 쉬던 집이에요.');
 sp(30.4,4,2.4,'초정 약수','톡 쏘는 탄산 약수예요. 세종께 약수를 따라 올려 봐요!');
 sp(-6,34,2.4,'발굴 탐지 자리','흙 속 옛 물건을 찾아 봐요.');
 /* 약수 따르기(12/08): 누르고 있으면 잔에 약수가 차오름, 금 줄에 맞춰 손을 뗌. 다섯 잔(잔마다 금 줄 높이 다름) */
 window.__CJPOUR=()=>{if(document.getElementById('cjwP'))return;const ctx=window.__H3.ctx();const LV=[.5,.7,.4,.8,.6];let k=0,lv=0,hold=false,sum=0,done=false,res='',last=performance.now();
  const d=document.createElement('div');d.id='cjwP';d.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:#1e2a2a;border:3px solid #9ac8c0;border-radius:18px;padding:14px;text-align:center;font:14px 'Gowun Dodum',sans-serif;color:#eef6f4;width:min(90vw,300px);user-select:none;touch-action:none";document.body.appendChild(d);
  d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#cfeee8">💧 약수 따르기 <span id="cjwK"></span></b><div style="font-size:12px;margin:4px 0 10px">누르고 있다가 금 줄에서 손을 떼요</div><div id="cjwCup" style="position:relative;width:120px;height:150px;margin:0 auto;border:4px solid #e8e2d4;border-top:0;border-radius:0 0 30px 30px;overflow:hidden;background:#2a3a3a"><div id="cjwW" style="position:absolute;left:0;right:0;bottom:0;height:0;background:linear-gradient(#bfe8f0,#7ab0b8)"></div><div id="cjwL" style="position:absolute;left:-4px;right:-4px;height:4px;background:#f0c040"></div></div><div id="cjwR" style="min-height:20px;margin-top:8px;font:15px 'Do Hyeon',sans-serif;color:#ffd870"></div><button id="cjwB" style="margin-top:6px;font:16px 'Do Hyeon',sans-serif;padding:10px 26px;border:0;border-radius:12px;background:#9ac8c0;color:#1e2a2a">꾹 눌러 따르기</button>`;
  const W=d.querySelector('#cjwW'),L=d.querySelector('#cjwL'),R=d.querySelector('#cjwR'),B=d.querySelector('#cjwB'),K=d.querySelector('#cjwK');
  const set=()=>{K.textContent=`${Math.min(k+1,5)}/5`;L.style.bottom=`calc(${LV[k]*100}% - 2px)`};set();
  const snd=(f,len=.2)=>{try{const AC=ctx.ac();if(!AC)return;const s=AC.currentTime,o=AC.createOscillator(),gg=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f,s);gg.gain.setValueAtTime(.06,s);gg.gain.exponentialRampToValueAtTime(.0001,s+len);o.connect(gg).connect(ctx.out()||AC.destination);o.start(s);o.stop(s+len+.02)}catch(e){}};
  const start=e=>{if(done||hold)return;e&&e.preventDefault();hold=true;lv=0;R.textContent=''};
  const stop=()=>{if(!hold||done)return;hold=false;const err=Math.abs(lv-LV[k]);const qv=Math.max(0,1-err/.25);sum+=qv;R.textContent=err<.03?'딱 맞아요!':err<.08?'좋아요':lv>LV[k]?'넘쳤어요':'모자라요';snd(qv>.8?880:qv>.5?660:300);k++;if(k>=5)setTimeout(fin,700);else setTimeout(()=>{lv=0;W.style.height='0';set()},700)};
  B.onpointerdown=start;addEventListener('pointerup',stop);const kd=e=>{if(e.code==='Space'){e.preventDefault();if(e.type==='keydown'&&!e.repeat)start();if(e.type==='keyup')stop()}};addEventListener('keydown',kd);addEventListener('keyup',kd);
  const fin=()=>{done=true;removeEventListener('pointerup',stop);removeEventListener('keydown',kd);removeEventListener('keyup',kd);const Q=Math.max(30,Math.round(sum/5*100));const st=Q>=85?3:Q>=60?2:1;try{ctx.done('chojeong_pour',Q,'약수 따르기')}catch(e){}window.__CJQ=Q;
   d.innerHTML=`<b style="font:17px 'Do Hyeon',sans-serif;color:#cfeee8">세종께 약수를 올렸어요!</b><div style="font:18px 'Do Hyeon',sans-serif;color:#ffd870;margin:8px 0">${'★'.repeat(st)}${'☆'.repeat(3-st)} ${Q}점</div><button id="cjwX" style="font:14px 'Do Hyeon',sans-serif;padding:6px 14px;border:0;border-radius:10px;background:#9ac8c0;color:#1e2a2a">닫기</button>`;d.querySelector('#cjwX').onclick=()=>d.remove()};
  const loop=()=>{if(!document.getElementById('cjwP')||done)return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(hold){lv=Math.min(1.05,lv+dt*.42);W.style.height=Math.min(100,lv*100)+'%'}requestAnimationFrame(loop)};loop();
  window.__CJG={get lv(){return lv},get target(){return LV[k]},start,stop,get k(){return k}};try{ctx.say('약수를 따라요!',2)}catch(e){}};
 const mk=fn=>()=>{const g=new THREE.Group();fn(g);return g};
 const ITEMS=[
  {n:'분청사기 조각',h:'세종 때 즐겨 쓰던 분청사기 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.1,.05,12,1,true,0,2),M(0x9a9a88,{side:THREE.DoubleSide})))})},
  {n:'기와 조각',h:'행궁 지붕을 덮던 기와 조각이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,10,1,true,0,1.6),M(0x5a5a58,{side:THREE.DoubleSide})))})},
  {n:'놋 숟가락',h:'옛사람들이 쓰던 놋쇠 숟가락이에요.',mk:mk(g=>{g.add(new THREE.Mesh(new THREE.BoxGeometry(.03,.01,.2),M(0xc8a050,{metalness:.8,roughness:.3})))})},
  {n:'조선통보',h:'세종 때 만든 엽전이에요.',mk:mk(g=>{const c=new THREE.Mesh(new THREE.TorusGeometry(.05,.018,6,16),M(0x7a6a3a,{metalness:.6}));c.rotation.x=Math.PI/2;g.add(c)})}];
 window.__CJWDIG=()=>{window.__DETECT&&window.__DETECT({key:'chojeong_dig',title:'초정행궁 발굴 탐지',emoji:'⛏️',bg:'#1e2a2a',count:4,TL:150,cand:[[-6,34],[6,30],[-14,28],[14,40],[26,26],[-24,30]],items:ITEMS,intro:'흙 속 옛 물건 네 가지를 찾아 봐요!',okText:'초정행궁은 세종이 약수로 눈병을 고치던 곳이에요.'})};
 let tt=0;const tick=(P,dt)=>{tt+=dt||.016;if(BUB){const a=BUB.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+(dt||.016)*.3;if(y>1.15)y=.95;a.setY(i,y)}a.needsUpdate=true}};
 const meta={quest:{t:'초정행궁 둘러보기',d:'대문에서 약수까지.',steps:[['초정행궁','초정행궁'],['침전','침전'],['초정 약수','초정 약수']]},
  title:'청주 초정행궁',hint:'약수 우물에서 약수를 따라 봐요.',
  ibl:true,env:{plaza:null,beds:false,trees:false,treeAvoid:()=>true,sign:{x:7,z:26,lines:['청주 초정행궁','세종이 머문 약수 행궁']}},
  npc:[['science',[[-3,26],[-1,26],[-1,30],[-3,30]]]],bounds:[-60,60,-60,60],level:()=>'초정행궁',camCap:()=>Infinity,fillAvoid:(x,z)=>x>-24&&x<40&&z>-31&&z<19,tick,
  mini:{S:2.2,ox:6,oz:0,draw(g,X,Z,S){g.fillStyle='#7a944a';g.fillRect(0,0,300,300);g.fillStyle='#c8b896';g.fillRect(X(X0),Z(ZB),44*S,46*S);g.strokeStyle='#5a4a3a';g.lineWidth=2;g.strokeRect(X(X0),Z(ZB),44*S,46*S);g.fillStyle='#8a3a26';g.fillRect(X(-7),Z(-22),14*S,8*S);g.fillRect(X(-15.75),Z(-9),5.5*S,10*S);g.fillStyle='#7ab0b8';g.fillRect(X(WX-1.2),Z(WZ-1.2),2.4*S,2.4*S)}}};
 return Object.assign({group:G,solids,cam,spots,spawn:{x:0,z:34,yaw:Math.PI},size:{}},meta)}

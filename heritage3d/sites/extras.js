/* 거점별 덧붙이기(퀄리티 2차): 실측 소나무·초가(한국문화정보원 KCISA, CC BY), 시장 거리, 거점마다 대표 소품.
   갱신 2026-11-12. index.html이 공통 바탕(envkit) 다음에 부른다. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {koreanBell} from './bellkit.js';
import {peony,flowerBed} from './vernacular.js';
import {plantBroad,tamePineRoots,leafTexture,leafCloudGeo} from './treekit.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {tex,noise,mulb,materials,hipRoof} from './sungnyemun.js';
import {buildMarket} from './market.js';
import {COURTS} from './envkit.js';
import {placeHanok,footOf,thatchify} from './hanokkit.js';
import {buildHall} from './hallkit.js';
const U=p=>new URL('../models/'+p+'.glb',import.meta.url).href;
const gl=new GLTFLoader();{const d=new DRACOLoader();d.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');gl.setDRACOLoader(d)}
const CACHE={};function getModel(p,cb){if(!CACHE[p])CACHE[p]=new Promise(res=>gl.load(U(p),m=>{if(/pine/.test(p))m.scene.traverse(e=>{if(e.isMesh&&e.material&&!Array.isArray(e.material)&&/leaf|leaves/i.test(e.material.name||''))e.material.color.set(0x7e9168)});/* 12/07 소쇄원 흰 꽃나무처럼 보이던 소나무: 불러올 때 원본 솔잎을 한 번에 짙은 녹색으로(복제해 쓰는 곳 모두 적용) *//* 11/29: 초가 지붕 볏짚 사진 결(hanokkit과 같게) */if(/choga/.test(p))try{thatchify(m.scene)}catch(e){}res(m.scene)},undefined,()=>res(null)));CACHE[p].then(s=>s&&cb(s))}
/* 초가: [종류 1|2, x, z, ry]  1=ㄱ자 집(약 15x14m), 2=일자 집(약 23x7m) */
const SITES={
 wolji:{village:false,pines:[[-40,30,10],[40,30,9],[-42,-36,10],[40,-36,11]],fx:[]},
 myeoncheon:{village:false,pines:[],fx:[]},
 chiljang:{village:false,pines:[],fx:[]},
 hwangto:{village:false,pines:[],fx:[]},
 manhae:{village:false,pines:[],fx:[]},
 chilbaek:{village:false,pines:[],fx:[]},
 imgo:{village:false,pines:[],fx:[]},
 hoguk:{village:false,pines:[],fx:[]},
 tongil:{village:false,pines:[],fx:[]},
 ycyongmun:{village:false,pines:[],fx:[]},
 tando:{village:false,pines:[],fx:[]},
 daedun:{village:false,pines:[],fx:[]},
 ilbungsa:{village:false,pines:[],fx:[]},
 baeksu:{village:false,pines:[],fx:[]},
 botapsa:{village:false,pines:[],fx:[]},
 sangjokam:{village:false,pines:[],fx:[]},
 gangcheon:{village:false,pines:[],fx:[]},
 misari:{village:false,pines:[],fx:[]},
 apap:{village:false,pines:[],fx:[]},
 peacedam:{village:false,pines:[],fx:[]},
 winetunnel:{village:false,pines:[],fx:[]},
 dongpirang:{village:false,pines:[],fx:[]},
 mpgatbawi:{village:false,pines:[],fx:[]},
 seonyudo:{village:false,pines:[],fx:[]},
 maemi:{village:false,pines:[],fx:[]},
 spacewalk:{village:false,pines:[],fx:[]},
 ganwol:{village:false,pines:[],fx:[]},
 halla:{village:false,pines:[],fx:[]},
 junam:{village:false,pines:[],fx:[]},
 boriam:{village:false,pines:[],fx:[]},
 jaein:{village:false,pines:[],fx:[]},
 ptport:{village:false,pines:[],fx:[]},
 budae:{village:false,pines:[],fx:[]},
 yuldong:{village:false,pines:[],fx:[]},
 gcybridge:{village:false,pines:[],fx:[]},
 gybridge:{village:false,pines:[],fx:[]},
 maegoe:{village:false,pines:[],fx:[]},
 sbsup:{village:false,pines:[],fx:[]},
 muanlotus:{village:false,pines:[],fx:[]},
 sjlake:{village:false,pines:[],fx:[]},
 hdzip:{village:false,pines:[],fx:[]},
 yangbang:{village:false,pines:[],fx:[]},
 cpcable:{village:false,pines:[],fx:[]},
 mukho:{village:false,pines:[],fx:[]},
 taejongdae:{village:false,pines:[],fx:[]},
 jangsaengpo:{village:false,pines:[],fx:[]},
 namsantower:{village:false,pines:[],fx:[]},
 wolmido:{village:false,pines:[],fx:[]},
 gwangalli:{village:false,pines:[],fx:[]},
 tyluge:{village:false,pines:[],fx:[]},
 suncheonman:{village:false,pines:[],fx:[]},
 sanmak:{village:false,pines:[],fx:[]},
 semiwon:{village:false,pines:[],fx:[]},
 cheongsando:{village:false,pines:[],fx:[]},
 jusanji:{village:false,pines:[],fx:[]},
 railbike:{village:false,pines:[],fx:[]},
 naerin:{village:false,pines:[],fx:[]},
 dakgalbi:{village:false,pines:[],fx:[]},
 jeongdongjin:{village:false,pines:[],fx:[]},
 odongdo:{village:false,pines:[],fx:[]},
 sheepfarm:{village:false,pines:[],fx:[]},
 gamcheon:{village:false,pines:[],fx:[]},
 ecorium:{village:false,pines:[],fx:[]},
 hapfilm:{village:false,pines:[],fx:[]},
 gujibong:{village:false,pines:[],fx:[]},
 guriforge:{village:false,pines:[],fx:[]},
 hanbit:{village:false,pines:[],fx:[]},
 gwacheonsci:{village:false,pines:[],fx:[]},
 sujongsa:{village:false,pines:[],fx:[]},
 achimgoyo:{village:false,pines:[],fx:[]},
 gwangokji:{village:false,pines:[],fx:[]},
 donghaksa:{village:false,pines:[],fx:[]},
 cheoljjuk:{village:false,pines:[],fx:[]},
 dutayeon:{village:false,pines:[],fx:[]},
 pyeonbaek:{village:false,pines:[],fx:[]},
 pungsuwon:{village:false,pines:[],fx:[]},
 ingak:{village:false,pines:[],fx:[]},
 imsil:{village:false,pines:[],fx:[]},
 gatbawi:{village:false,pines:[],fx:[]},
 daehye:{village:false,pines:[],fx:[]},
 wollyu:{village:false,pines:[],fx:[]},
 jukbang:{village:false,pines:[],fx:[]},
 buncheon:{village:false,pines:[],fx:[]},
 busodamak:{village:false,pines:[],fx:[]},
 gyeonghwa:{village:false,pines:[],fx:[]},
 artvalley:{village:false,pines:[],fx:[]},
 seorak:{village:false,pines:[],fx:[]},
 purple:{village:false,pines:[],fx:[]},
 cheonjang:{village:false,pines:[],fx:[]},
 nami:{village:false,pines:[],fx:[]},
 minsok:{village:false,pines:[],fx:[]},
 jajak:{village:false,pines:[],fx:[]},
 deogyu:{village:false,pines:[],fx:[]},
 jangho:{village:false,pines:[],fx:[]},
 daecheon:{village:false,pines:[],fx:[]},
 hajodae:{village:false,pines:[],fx:[]},
 baram:{village:false,pines:[],fx:[]},
 gyeongam:{village:false,pines:[],fx:[]},
 eunhaeng:{village:false,pines:[],fx:[]},
 nodong:{village:false,pines:[],fx:[]},
 haemaji:{village:false,pines:[],fx:[]},
 naro:{village:false,pines:[],fx:[]},
 dogil:{village:false,pines:[],fx:[]},
 sinduri:{village:false,pines:[],fx:[]},
 choechampan:{village:false,pines:[],fx:[]},
 songso:{village:false,pines:[],fx:[]},
 daepo:{village:false,pines:[],fx:[]},
 cheonje:{village:false,pines:[],fx:[]},
 sille:{village:false,pines:[],fx:[]},
 auraji:{village:false,pines:[],fx:[]},
 dongnip:{village:false,pines:[],fx:[]},
 chaeseok:{village:false,pines:[],fx:[]},
 juheul:{village:false,pines:[],fx:[]},
 nojeok:{village:false,pines:[],fx:[]},
 jinnam:{village:false,pines:[],fx:[]},
 chusa:{village:false,pines:[],fx:[]},
 geumseong:{village:false,pines:[],fx:[]},
 homigot:{village:false,pines:[],fx:[]},
 tongjeyeong:{village:false,pines:[],fx:[]},
 jindosea:{village:false,pines:[],fx:[]},
 daewangam:{village:false,pines:[],fx:[]},
 hyeonchung:{village:false,pines:[],fx:[]},
 chojeong:{village:false,pines:[],fx:[]},
 seokjang:{village:false,pines:[],fx:[]},
 manbok:{village:false,pines:[],fx:[]},
 seokchon:{village:false,pines:[],fx:[]},
 gameun:{village:false,pines:[],fx:[]},
 myeonang:{village:false,pines:[],fx:[]},
 jebiwon:{village:false,pines:[],fx:[]},
 nungsan:{village:false,pines:[],fx:[]},
 heunginji:{village:false,pines:[],fx:[]},
 yangjugwana:{village:false,pines:[],fx:[]},
 kyoryong:{village:false,pines:[],fx:[]},
 sikyeong:{village:false,pines:[],fx:[]},
 magok:{village:false,pines:[],fx:[]},
 jeongbuk:{village:false,pines:[],fx:[]},
 banghwa:{village:false,pines:[],fx:[]},
 woryeong:{village:false,pines:[],fx:[]},
 nakhwa:{village:false,pines:[],fx:[]},
 gwanbang:{village:false,pines:[],fx:[]},
 gyeongpo:{village:false,pines:[],fx:[]},
 tangeum:{village:false,pines:[],fx:[]},
 dodam:{village:false,pines:[],fx:[]},
 myeongok:{village:false,pines:[],fx:[]},
 unhyeon:{village:false,pines:[],fx:[]},
 sangdang:{village:false,pines:[],fx:[]},
 jeongnim:{village:false,pines:[],fx:[]},
 seyeon:{village:false,pines:[],fx:[]},
 nogu:{village:false,pines:[],fx:[]},
 cheongnyeong:{village:false,pines:[],fx:[]},
 namgye:{village:false,pines:[],fx:[]},
 wanggok:{village:false,pines:[],fx:[]},
 myeongjae:{village:false,pines:[],fx:[]},
 samnyeon:{village:false,pines:[],fx:[]},
 museom:{village:false,pines:[],fx:[]},
 deoksu:{village:false,pines:[],fx:[]},
 yeongok:{village:false,pines:[],fx:[]},
 pyochung:{village:false,pines:[],fx:[]},
 gwallyong:{village:false,pines:[],fx:[]},
 goun:{village:false,pines:[],fx:[]},
 bomun:{village:false,pines:[],fx:[]},
 yongju:{village:false,pines:[],fx:[]},
 muryang:{village:false,pines:[],fx:[]},
 silleuk:{village:false,pines:[],fx:[]},
 ssangbong:{village:false,pines:[],fx:[]},
 jikji:{village:false,pines:[],fx:[]},
 dogap:{village:false,pines:[],fx:[]},
 muwi:{village:false,pines:[],fx:[]},
 donghwa:{village:false,pines:[],fx:[]},
 seongyo:{village:false,pines:[],fx:[]},
 sangwon:{village:false,pines:[],fx:[]},
 hyangil:{village:false,pines:[],fx:[]},
 mihwang:{village:false,pines:[],fx:[]},
 seonggyun:{village:false,pines:[],fx:[]},
 baegyang:{village:false,pines:[],fx:[]},
 silsang:{village:false,pines:[],fx:[]},
 gaesim:{village:false,pines:[],fx:[]},
 geumsansa:{village:false,pines:[],fx:[]},
 geonbong:{village:false,pines:[],fx:[]},
 namsa:{village:false,pines:[],fx:[]},
 ssanggye:{village:false,pines:[],fx:[]},
 changdeok:{village:false,pines:[],fx:[]},
 oksan:{village:false,pines:[],fx:[]},
 bulguk:{village:false,pines:[],fx:[]},
 changgyeong:{village:false,pines:[],fx:[]},
 unju:{village:false,pines:[],fx:[]},
 songgwang:{village:false,pines:[],fx:[]},
 beomeo:{village:false,pines:[],fx:[]},
 daeheung:{village:false,pines:[],fx:[]},
 byeongsan:{village:false,pines:[],fx:[]},
 jeondeung:{village:false,pines:[],fx:[]},
 gwangseong:{village:false,pines:[],fx:[]},
 wanggung:{village:false,pines:[],fx:[]},
 yangnim:{village:false,pines:[],fx:[]},
 pungyeong:{village:false,pines:[],fx:[]},
 dongcheon:{village:false,pines:[],fx:[]},
 daegwallyeong:{village:false,pines:[],fx:[]},
 yonggung:{village:false,pines:[],fx:[]},
 dolmunhwa:{village:false,pines:[],fx:[]},
 yukdupum:{village:false,pines:[],fx:[]},
 oreung:{village:false,pines:[],fx:[]},
 dure:{village:false,pines:[],fx:[]},
 persia:{village:false,pines:[],fx:[]},
 bodhgaya:{village:false,pines:[],fx:[]},
 heohwang:{village:false,pines:[],fx:[]},
 hwanggeum:{village:false,pines:[],fx:[]},
 shosoin:{village:false,pines:[],fx:[]},
 chowon:{village:false,pines:[],fx:[]},
 jikjiparis:{village:false,pines:[],fx:[]},
 tongsinsa:{village:false,pines:[],fx:[]},
 changan:{village:false,pines:[],fx:[]},
 yurigil:{village:false,pines:[],fx:[]},
 asuka:{village:false,pines:[],fx:[]},
 afrasiab:{village:false,pines:[],fx:[]},
 hoian:{village:false,pines:[],fx:[]},
 badagun:{village:false,pines:[],fx:[]},
 jian:{village:false,pines:[],fx:[]},
 dunhuang:{village:false,pines:[],fx:[]},
 segye:{village:false,pines:[],fx:[]},
 bukchon:{village:false,pines:[],fx:[]},
 anyang:{village:false,pines:[],fx:[]},
 bucheon:{village:false,pines:[],fx:[]},
 yeongyang:{village:false,pines:[],fx:[]},
 uljin:{village:false,pines:[],fx:[]},
 uiwang:{village:false,pines:[],fx:[]},
 dokdo:{village:false,pines:[],fx:[]},
 yangjusandae:{village:false,pines:[],fx:[]},
 hanam:{village:false,pines:[],fx:[]},
 gwangmyeong:{village:false,pines:[],fx:[]},
 ansan:{village:false,pines:[],fx:[]},
 cheonan:{village:false,pines:[],fx:[]},
 yongin:{village:false,pines:[],fx:[]},
 seogwipo:{village:false,pines:[],fx:[]},
 changnyeong:{village:false,pines:[],fx:[]},
 uiryeong:{village:false,pines:[],fx:[]},
 hamyang:{village:false,pines:[],fx:[]},
 yeongcheon:{village:false,pines:[],fx:[]},
 chilgok:{village:false,pines:[],fx:[]},
 bonghwa:{village:false,pines:[],fx:[]},
 jindo:{village:false,pines:[],fx:[]},
 gokseong:{village:false,pines:[],fx:[]},
 gurye:{village:false,pines:[],fx:[]},
 goheung:{village:false,pines:[],fx:[]},
 wanju:{village:false,pines:[],fx:[]},
 sunchang:{village:false,pines:[],fx:[]},
 boryeong:{village:false,pines:[],fx:[]},
 okcheon:{village:false,pines:[],fx:[]},
 jincheon:{village:false,pines:[],fx:[]},
 jecheon:{village:false,pines:[],fx:[]},
 donghae:{village:false,pines:[],fx:[]},
 hwacheon:{village:false,pines:[],fx:[]},
 sokcho:{village:false,pines:[],fx:[]},
 hongcheon:{village:false,pines:[],fx:[]},
 pocheon:{village:false,pines:[],fx:[]},
 osan:{village:false,pines:[],fx:[]},
 anseong:{village:false,pines:[],fx:[]},
 incheon:{village:false,pines:[],fx:[]},
 paju:{village:false,pines:[],fx:[]},
 sinan:{village:false,pines:[],fx:[]},
 hampyeong:{village:false,pines:[],fx:[]},
 dangjin:{village:false,pines:[],fx:[]},
 sejong:{village:false,pines:[],fx:[]},
 yangpyeong:{village:false,pines:[],fx:[]},
 geumsan:{village:false,pines:[],fx:[]},
 yeongdong:{village:false,pines:[],fx:[]},
 yeongdeok:{village:false,pines:[],fx:[]},
 yecheon:{village:false,pines:[],fx:[]},
 cheongdo:{village:false,pines:[],fx:[]},
 uiseong:{village:false,pines:[],fx:[]},
 cheorwon:{village:false,pines:[],fx:[]},
 samcheok:{village:false,pines:[],fx:[]},
 gamyeong:{village:false,pines:[],fx:[]},
 geoje:{village:false,pines:[],fx:[]},
 seongsan:{village:false,pines:[],fx:[]},
 namhae:{village:false,pines:[],fx:[]},
 wolnam:{village:false,pines:[],fx:[]},
 boseong:{village:false,pines:[],fx:[]},
 sosu:{village:false,pines:[],fx:[]},
 wando:{village:false,pines:[],fx:[]},
 yangdong:{village:false,pines:[],fx:[]},
 yeongam:{village:false,pines:[],fx:[]},
 muryeong:{village:false,pines:[],fx:[]},
 gunsan:{village:false,pines:[],fx:[]},
 gochangdol:{village:false,pines:[],fx:[]},
 haengju:{village:false,pines:[],fx:[]},
 nabawi:{village:false,pines:[],fx:[]},
 yunggeon:{village:false,pines:[],fx:[]},
 malisan:{village:false,pines:[],fx:[]},
 donggu:{village:false,pines:[],fx:[]},
 dodong:{village:false,pines:[],fx:[]},
 nonsan:{village:false,pines:[],fx:[]},
 pungnam:{village:false,pines:[],fx:[]},
 jangseong:{village:false,pines:[],fx:[]},
 dongnae:{village:false,pines:[],fx:[]},
 jeongeup:{village:false,pines:[],fx:[]},
 dosan:{village:false,pines:[],fx:[]},
 cheoram:{village:false,pines:[],fx:[]},
 seocheon:{village:false,pines:[],fx:[]},
 taean:{village:false,pines:[],fx:[]},
 sancheong:{village:false,pines:[],fx:[]},
 sangju:{village:false,pines:[],fx:[]},
 pohang:{village:false,pines:[],fx:[]},
 usuyeong:{village:false,pines:[],fx:[]},
 naeso:{village:false,pines:[],fx:[]},
 byeokgol:{village:false,pines:[],fx:[]},
 chungju:{village:false,pines:[],fx:[]},
 ulleung:{village:false,pines:[],fx:[]},
 naksan:{village:false,pines:[],fx:[]},
 cheongpyeong:{village:false,pines:[],fx:[]},
 jeongok:{village:false,pines:[],fx:[]},
 namhan:{village:false,pines:[],fx:[]},
 oeam:{village:false,pines:[],fx:[]},
 beopju:{village:false,pines:[],fx:[]},
 naganeup:{village:false,pines:[],fx:[]},
 tongdo:{village:false,pines:[],fx:[]},
 miryang:{village:false,pines:[],fx:[]},
 chojijin:{village:false,pines:[],fx:[]},
 gimhae:{village:false,pines:[],fx:[]},
 goryeong:{village:false,pines:[],fx:[]},
 daegu:{village:false,pines:[],fx:[]},
 hwasun:{village:false,pines:[],fx:[]},
 bangudae:{village:false,pines:[],fx:[]},
 gochang:{village:false,pines:[],fx:[]},
 mireuk:{village:false,pines:[],fx:[]},
 jumak:{village:false,pines:[],fx:[]},
 jeonju:{village:false,pines:[],fx:[]},
 woljeong:{village:false,pines:[],fx:[]},
 daegak:{village:false,pines:[],fx:[]},
 geumoreum:{village:false,pines:[],fx:[]},
 seondol:{village:false,pines:[],fx:[]},
 sinbok:{village:false,pines:[],fx:[]},
 seoseok:{village:false,pines:[],fx:[]},
 godal:{village:false,pines:[],fx:[]},
 gulsan:{village:false,pines:[],fx:[]},
 daechon:{village:false,pines:[],fx:[]},
 pasa:{village:false,pines:[],fx:[]},
 juwang:{village:false,pines:[],fx:[]},
 mugi:{village:false,pines:[],fx:[]},
 bangcho:{village:false,pines:[],fx:[]},
 beopcheon:{village:false,pines:[],fx:[]},
 maisan:{village:false,pines:[],fx:[]},
 kimyusin:{village:false,pines:[],fx:[]},
 gyeongdeok:{village:false,pines:[],fx:[]},
 heungdeok:{village:false,pines:[],fx:[]},
 goseong:{village:false,pines:[],fx:[]},
 mudeung:{village:false,pines:[],fx:[]},
 jangan:{village:false,pines:[],fx:[]},
 paldal:{village:false,pines:[],fx:[]},
 seongdeok:{village:false,pines:[],fx:[]},
 inwang:{village:false,pines:[],fx:[]},
 changwon:{village:false,pines:[],fx:[]},
 seoulstation:{village:false,pines:[],fx:[]},
 haenggung:{village:false,pines:[],fx:[]},
 jejumok:{village:false,pines:[],fx:[]},
 chunyanggyo:{village:false,pines:[],fx:[]},
 namwon:{village:false,pines:[[-38,30,10],[38,30,9],[-40,-30,10],[38,-30,10]],fx:[]},
 haenyeo:{village:false,pines:[[-40,30,9],[40,30,10]],fx:[]},
 soswae:{village:false,pines:[[-40,38,10],[40,38,9],[-42,-36,10],[40,-34,11]],fx:[]},
 seongeup:{village:false,pines:[[-40,36,10],[40,36,9],[-42,-34,10],[42,-34,11]],fx:[]},
 hahoe:{village:false,pines:[[-25,-6,10],[-21,-13,11],[-27,1,9],[-16,-18,10],[-23,-17,9],[-13,-22,9]],chogas:[[1,-23,8,Math.PI/2],[2,23,10,-Math.PI/2],[2,-14,20.5,0],[1,22,-26,0]],fx:[]},
 ondal:{village:false,pines:[[-34,22,10],[34,22,11],[-36,-28,10],[36,-28,10]],fx:[]},
 gongsan:{village:false,pines:[[-36,20,10],[36,22,11],[-38,-26,10],[38,-28,10]],fx:[]},
 hoeamsa:{village:false,pines:[[-34,20,10],[34,22,11],[-36,-28,10],[36,-30,10]],fx:[]},
 jongmyo:{village:false,pines:[[-54,30,10],[54,30,11],[-56,-34,10],[56,-36,10],[30,40,9],[-30,42,10],[-70,26,10],[-130,-10,11]],fx:[]},
 hanyang:{village:false,pines:[[-50,10,11],[52,-6,10],[-54,-30,10],[50,-40,11],[-48,40,9],[48,42,10]],fx:['drumu','jeongnyo']},
 minhwa:{pines:[[-28,26,9],[27,24,10],[-30,-26,10],[28,-28,9]],chogas:[[1,-40,4,Math.PI/2],[2,40,-6,Math.PI/2],[1,-36,38,0],[2,34,36,0]],fx:['peony']},
 gangjin:{pines:[[-34,30,9],[33,28,10],[-36,-30,10]],chogas:[[2,-44,0,Math.PI/2],[1,40,4,-Math.PI/2],[2,44,40,Math.PI/2]],fx:['onggi']},
 icheon:{pines:[[-34,30,9],[33,28,10],[-36,-30,10]],chogas:[[2,-44,0,Math.PI/2],[1,40,4,-Math.PI/2],[2,44,40,Math.PI/2]],fx:['onggi']},
 buyeo:{pines:[[-46,20,10],[46,24,9],[-48,-20,11],[48,-30,10],[0,-50,10]],chogas:[[2,-60,30,Math.PI/2],[1,58,40,0]]},
 jinju:{pines:[[-28,30,9],[28,30,10],[-30,6,10]],fx:['uigisa']},
 tongyeong:{pines:[[-28,24,9],[28,26,10]],market:[{x:-25,z0:-2,z1:22,face:1,k:4}],fx:['gongbang']},
 gangneung:{pines:[[-40,10,11],[34,20,10],[-44,-24,10]],chogas:[[2,-52,12,Math.PI/2],[1,40,-6,-Math.PI/2]],fx:['baerong','yulgok']},
 yeongju:{pines:[[-32,8,10],[32,6,11],[-34,-26,10],[34,-28,9]],fx:['anyang','bell']},
 yesan:{pines:[[-30,10,10],[30,12,9],[-30,-24,10],[30,-26,11]],fx:['bell2']},
 naju:{pines:[[-40,20,10],[40,26,9],[-42,-40,10]],chogas:[[2,-52,30,Math.PI/2],[1,52,30,0]],fx:['dig']},
 mungyeong:{pines:[[-36,26,10],[36,24,9],[-38,-30,10]],chogas:[[1,-46,6,Math.PI/2],[2,44,-4,Math.PI/2],[2,-44,38,Math.PI/2]],fx:['racks','onggi']},
 village:{village:false,pines:[[-24,22,9],[24,24,10],[-26,-20,10],[26,-22,9]]}};
/* 11/28: 자로 그은 계곡·냇물 판(길고 좁은 물빛 PlaneGeometry) → 굽이치는 띠. 다리·징검다리처럼 물을 가로지르는 것 근처는 곧게 둠. 모든 장소 공통 */
function meanderStreams(scene,SITE){try{if(["changdeok","changgyeong","deoksu","hanyang","jongmyo","gyeongbok","haenggung"].includes(SITE))return 0;/* 궁궐 금천·옥천은 돌로 쌓은 곧은 수로 */scene.updateMatrixWorld(true);const V=THREE.Vector3,L0=[];scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry||o.geometry.type!=='PlaneGeometry'||o.userData.noMeander)return;const m=o.material;if(!m||Array.isArray(m)||!m.color||m.map||m.transparent&&m.opacity<.5)return;const c=m.color;if(!(c.b>c.r+.06&&c.b>=c.g-.05))return;if(Math.abs(Math.abs(o.rotation.x)-Math.PI/2)>.02||Math.abs(o.rotation.y)>.001||Math.abs(o.rotation.z)>.001)return;const P=o.geometry.parameters,sc=o.getWorldScale(new V());const W=P.width*sc.x,H=P.height*sc.y,L=Math.max(W,H),w=Math.min(W,H);if(L<50||w>9||L/w<8)return;L0.push(o)});
 if(!L0.length)return 0;const all=[];scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry)all.push(o)});const bb=new THREE.Box3(),inv=new THREE.Matrix4(),cv=new V(),sz=new V();
 for(const o of L0){const P=o.geometry.parameters,alongX=P.width>=P.height,Lg=alongX?P.width:P.height,wg=alongX?P.height:P.width;inv.copy(o.matrixWorld).invert();const wy=new V().setFromMatrixPosition(o.matrixWorld).y;const br=[];
  for(const e of all){if(e===o)continue;bb.setFromObject(e);bb.getSize(sz);if(sz.x>40&&sz.z>40)continue;if(bb.max.y<wy+.05||bb.min.y>wy+4)continue;bb.getCenter(cv);const lc=cv.clone().applyMatrix4(inv);const t=alongX?lc.x:lc.y,u=alongX?lc.y:lc.x;if(Math.abs(t)>Lg/2+2||Math.abs(u)>wg/2+4)continue;const span=Math.min(sz.x,sz.z);if(span>14)continue;br.push(t)}
  const A=Math.min(4.2,wg*.7+1.2),ph=(o.position.x*.13+o.position.z*.07)%6.28;const pos=[],idx=[];let k=0;for(let t=-Lg/2;t<=Lg/2+.01;t+=2){let f=1;for(const b of br)f=Math.min(f,Math.max(0,Math.min(1,(Math.abs(t-b)-4)/10)));const off=(Math.sin(t*.045+ph)*A+Math.sin(t*.13+ph*2)*A*.3)*f,hw=wg/2*(1+.15*Math.sin(t*.21+ph)*f);
   if(alongX)pos.push(t,off-hw,0,t,off+hw,0);else pos.push(off-hw,t,0,off+hw,t,0);if(k>0){const a=(k-1)*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}k++}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();if(g.attributes.normal.getZ(0)<0){g.index.array.reverse();g.computeVertexNormals()}const uv=[];for(let i=0;i<pos.length;i+=3)uv.push(pos[i]/8,pos[i+1]/8);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));o.geometry=g;o.userData.meandered=br.length}
 return L0.length}catch(e){console.warn('물길 굽이',e);return 0}}
export function buildExtras(scene,SITE,EV,SOL,TOUCH,SPOTS,SB){try{window.__MEANDER=meanderStreams(scene,SITE)}catch(e){}/* 11/23: 목록에 없는 마당도 빈 땅 채우기는 돌게 */const C=SITES[SITE]||{village:false,fx:[]};const G=new THREE.Group();scene.add(G);const r=mulb(SITE.length*31+7);const MT=materials();
 const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o));
 const box=(w,h,d,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.castShadow=b.receiveShadow=true;return b};
 const S=(x0,x1,y0,y1,z0,z1)=>SOL.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),y0,y1,z0:Math.min(z0,z1),z1:Math.max(z0,z1)});
 const hit=(x,z,rr)=>SOL.some(s=>s.r?Math.hypot(x-s.cx,z-s.cz)<s.r+rr:(x>s.x0-rr&&x<s.x1+rr&&z>s.z0-rr&&z<s.z1+rr));
 /* 소나무 */if(C.pines){const P=C.pines.filter(([x,z])=>!hit(x,z,.8));getModel('misc/pine_lo',src=>{tamePineRoots(src);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;if(/leaf|leaves/i.test(e.material.name||'')){e.material=e.material.clone();e.material.color.set(0x7e9168)/* 12/07 소쇄원 등: 흰 잎 그대로라 흰 꽃나무처럼 보이던 소나무 → 다른 곳과 같은 짙은 솔잎 */}e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const [x,z,h] of P){const o=src.clone();const sc=h/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=x*.37+z;G.add(o)}});for(const [x,z] of P)SOL.push({cx:x,cz:z,r:.5,y0:-9,y1:20})}
 /* 초가 */if(C.chogas){for(const [k,x,z,ry] of C.chogas){const w=k===1?14:22.6,d=k===1?13.4:6.8;const ax=Math.abs(Math.sin(ry))>.5;const hw=(ax?d:w)/2,hd=(ax?w:d)/2;if(hit(x,z,0)&&SOL.some(s=>!s.r&&x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1))continue;
   getModel('misc/choga'+k,src=>{const o=src.clone();o.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;e.receiveShadow=true}});o.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(o);const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;o.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);g.add(o);G.add(g)});S(x-hw,x+hw,-9,6,z-hd,z+hd)}}
 /* 한옥 마을(2026-11-14): 담 바깥 세 면에 공개 3D 한옥을 두르고, 담 안 넓게 빈 곳에 한두 채. 의뢰 지점·시작 자리·무이 걷는 길은 피한다 */
 if(C.village!==false){const CT=COURTS[SITE];if(CT){const gx=CT.gx!=null?CT.gx:(CT.x0+CT.x1)/2;const NPCS=((SB&&SB.npc)||[]).map(n=>n[1]).filter(Boolean);const SPT=(SPOTS||[]).concat(SB&&SB.spawn?[{x:SB.spawn.x,z:SB.spawn.z,r:6}]:[]);
  const segD=(px,pz,a,b)=>{const ax=a[0],az=a.length>2?a[2]:a[1],bx=b[0],bz=b.length>2?b[2]:b[1];const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz||1;let t=((px-ax)*vx+(pz-az)*vz)/L;t=Math.max(0,Math.min(1,t));return Math.hypot(px-ax-vx*t,pz-az-vz*t)};
  const free=(x,z,w,d,m)=>{const x0=x-w/2-m,x1=x+w/2+m,z0=z-d/2-m,z1=z+d/2+m;if(SOL.some(s=>s.r?(s.cx>x0-s.r&&s.cx<x1+s.r&&s.cz>z0-s.r&&s.cz<z1+s.r&&s.y1>0):(s.x1>x0&&s.x0<x1&&s.z1>z0&&s.z0<z1&&s.y1>0)))return false;if(SPT.some(p=>p.x>x0-(p.r||2)-1.5&&p.x<x1+(p.r||2)+1.5&&p.z>z0-(p.r||2)-1.5&&p.z<z1+(p.r||2)+1.5))return false;
   for(const P of NPCS)for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];const cx=Math.max(x0,Math.min(x1,0)),_=cx;for(const[px,pz]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1],[x,z]])if(segD(px,pz,a,b)<1.2)return false;const ax=a[0],az=a.length>2?a[2]:a[1];if(ax>x0&&ax<x1&&az>z0&&az<z1)return false}return true};
  const KINDS=C.vk||['choga1','sarang','choga2','nongga','choga1','hall','choga2','sarang'];let ki=(SITE.length*3)%KINDS.length;const put=[];
  const side=(axis,fixed,from,to,ry,dir)=>{let t=from;let tries=0;while((dir>0?t<to:t>to)&&tries++<24){const k=KINDS[ki%KINDS.length];const[w,d]=footOf(k,ry);const along=axis==='z'?d:w,across=axis==='z'?w:d;const c=fixed+Math.sign(fixed-(axis==='z'?(CT.x0+CT.x1)/2:(CT.z0+CT.z1)/2))*(across/2);const pos=axis==='z'?[c,t+dir*along/2]:[t+dir*along/2,c];
    if(axis==='x'&&Math.abs(pos[0]-gx)<(along/2+(CT.gate||6)/2+5)){t+=dir*4;continue}
    if(free(pos[0],pos[1],w,d,1)){placeHanok(G,SOL,k,pos[0],pos[1],ry,{TOUCH});put.push(k);ki++;t+=dir*(along+3.5+r()*3)}else t+=dir*3}};
  const gap=6+(CT.wall==='fort'?2:0);const zEnd=CT.noBack?CT.z0+2:CT.z0-14;side('z',CT.x0-gap,CT.z1+4,zEnd,Math.PI/2,-1);side('z',CT.x1+gap,CT.z1+4,zEnd,-Math.PI/2,-1);if(!CT.noFront)side('x',CT.z1+gap,CT.x0-gap,CT.x1+gap,Math.PI,1);
  /* 담 안: 마당 가장자리 쪽 빈 곳 */const NIN=C.vin!=null?C.vin:(CT.wall==='none'?0:2);let nin=0;if(NIN){const cand=[];for(let x=CT.x0+3;x<=CT.x1-3;x+=2)for(let z=CT.z0+3;z<=CT.z1-3;z+=2)cand.push([x,z,Math.min(x-CT.x0,CT.x1-x,z-CT.z0)]);cand.sort((a,b)=>a[2]-b[2]);
   for(const k of['nongga','sarang','nongga']){if(nin>=NIN)break;for(const[x,z]of cand){const ry=(x-CT.x0<CT.x1-x)?Math.PI/2:-Math.PI/2;const near=Math.min(x-CT.x0,CT.x1-x)<Math.min(z-CT.z0,99);const R2=near?ry:0;const[w,d]=footOf(k,R2);if(x-w/2<CT.x0+1.2||x+w/2>CT.x1-1.2||z-d/2<CT.z0+1.2||z+d/2>CT.z1-8)continue;if(Math.abs(x-gx)<w/2+6&&z+d/2>CT.z1-14)continue;if(free(x,z,w,d,2.2)){placeHanok(G,SOL,k,x,z,R2,{TOUCH});nin++;put.push('in:'+k);break}}}}
  G.userData.village=put}}
 /* 시장 */if(C.market){const rows=C.market.slice();rows.carts=[];buildMarket(G,SOL,[],rows,{seed:SITE.length})}
 const fx=new Set(C.fx||[]);const spots=[];
 const pav=(x,z,W,D,PH,FY,col=0x8a3a2a)=>{G.add(buildHall({x,z,W,D,nx:Math.max(1,Math.round(W/3.6)),nz:1,FY,PH,roof:'hip',pillar:col,bracket:'ik',front:'open',left:'open',right:'open',back:'open',solids:SOL,light:false,plain:true,roofScale:.7}).group)};
 const bellPav=(x,z)=>{pav(x,z,4.4,4.4,3.6,.5);const bell=koreanBell(1.3);bell.position.set(x,1.85,z);G.add(bell);spots.push({x:x,y:0,z:z+4,r:2.2,t:'범종각',h:'절에서 새벽과 저녁에 종을 쳐 하루를 열고 닫아요. 종소리가 골짜기를 따라 멀리 퍼져요. (본떠 지음)'})};
 /* 한양: 드므(방화수 그릇)와 정료대(횃불 받침) */if(fx.has('drumu')){for(const [x,z] of[[-16,-24],[16,-24]]){if(hit(x,z,.9))continue;const d=new THREE.Mesh(new THREE.LatheGeometry([[.001,0],[.55,0],[.75,.15],[.8,.6],[.85,.7],[.001,.7]].map(([a,b])=>new THREE.Vector2(a,b)),24),M(0x3a4a3a,{metalness:.6,roughness:.4}));d.position.set(x,.3,z);d.castShadow=true;G.add(d);const st=box(1.4,.3,1.4,M(0xa8a196));st.position.set(x,.15,z);G.add(st);const w=new THREE.Mesh(new THREE.CircleGeometry(.75,20).rotateX(-Math.PI/2),M(0x506a78,{roughness:.05,metalness:.3}));w.position.set(x,.95,z);G.add(w);SOL.push({cx:x,cz:z,r:.85,y0:-9,y1:1.2})}
   spots.push({x:16,y:0,z:-21.6,r:1.8,t:'드므',h:'궁궐 전각 둘레에 놓은 넓은 쇠 그릇이에요. 물을 담아 두면 불귀신이 제 얼굴을 보고 놀라 달아난다고 믿었고, 실제로 불을 끄는 물로도 썼어요.'})}
 if(fx.has('jeongnyo')){for(const [x,z] of[[-8,8],[8,8]]){if(hit(x,z,.6))continue;/* 정료대: 두 단 받침 + 팔각 돌기둥 + 위 네모 불판(턱) + 관솔 장작 + 흔들리는 불꽃 */const sm=M(0xa8a196),sd=M(0x948d80);const b0=box(1.1,.18,1.1,sd);b0.position.set(x,.09,z);G.add(b0);const b1=box(.8,.16,.8,sm);b1.position.set(x,.26,z);G.add(b1);const p=new THREE.Mesh(new THREE.CylinderGeometry(.18,.26,1.25,8),sm);p.position.set(x,.96,z);p.castShadow=true;G.add(p);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.34,.2,.14,8),sm);cap.position.set(x,1.65,z);G.add(cap);const top=box(.9,.1,.9,sd);top.position.set(x,1.76,z);G.add(top);for(const [dx,dz,w,d] of[[0,.42,.9,.06],[0,-.42,.9,.06],[.42,0,.06,.9],[-.42,0,.06,.9]]){const r=box(w,.12,d,sm);r.position.set(x+dx,1.85,z+dz);G.add(r)}
   const lg=M(0x5a3a22);for(let k=0;k<6;k++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.6,5),lg);l.position.set(x,1.92+Math.floor(k/2)*.07,z);l.rotation.set(Math.PI/2,k*.9,0);G.add(l)}
   const fm=new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}),fm2=new THREE.MeshBasicMaterial({color:0xffe08a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false});const fire=new THREE.Group();fire.position.set(x,2,z);G.add(fire);const fl=[];for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.16-k*.02,.55+k*.08,7),k%2?fm2:fm);c.position.set(Math.cos(k*1.7)*.1,.3,Math.sin(k*1.7)*.1);fire.add(c);fl.push(c)}const ph=x*.7;fl[0].onBeforeRender=()=>{const t=performance.now()/1000;fl.forEach((c,k)=>{c.scale.set(1,.8+Math.sin(t*9+k*2+ph)*.25,1);c.rotation.z=Math.sin(t*5+k)*.12})};SOL.push({cx:x,cz:z,r:.45,y0:-9,y1:2})}
   spots.push({x:8,y:0,z:10.4,r:1.6,t:'정료대',h:'밤에 관솔(송진 많은 소나무)을 태워 궁궐 마당을 밝히던 돌 받침이에요. 경복궁 근정전 앞에도 남아 있어요.'})}
 /* 영월: 모란 화단 */if(fx.has('peony')){const x=-10,z=6;/* 모란 화단: 공 모양 꽃 대신 흙 화단 + 나무 테 + 겹꽃잎 모란 포기(공용 vernacular.js) */const bed=flowerBed(7,3);bed.position.set(x,0,z);G.add(bed);for(let i=0;i<18;i++){const px=x-3+(i%6)*1.2+(r()-.5)*.3,pz=z-.85+Math.floor(i/6)*.85+(r()-.5)*.2;const pp=peony([0xd83a5a,0xf28fb0,0xf6f2e8,0xb02a4a][i%4],r);pp.position.set(px,.18,pz);pp.scale.setScalar(1.1+r()*.3);G.add(pp)}S(x-3.5,x+3.5,-9,.6,z-1.5,z+1.5);spots.push({x:x,y:0,z:z+2.6,r:2,t:'모란 화단',h:'모란은 "꽃 중의 왕"이라 부귀를 뜻해요. 민화 모란도에 그려진 그 꽃을 마당에 심었어요.'})}
 /* 강진·이천·문경: 옹기 무더기 */if(fx.has('onggi')){const jm=M(0x5a3420,{roughness:.35});for(const [cx,cz] of[[-34,14],[32,-14]]){if(hit(cx,cz,2))continue;for(let i=0;i<14;i++){const s=.5+r()*.5;const j=new THREE.Mesh(new THREE.LatheGeometry([[.001,0],[.3,0],[.5,.35],[.55,.7],[.36,1.05],[.28,1.1],[.001,1.1]].map(([a,b])=>new THREE.Vector2(a,b)),14),jm);j.scale.setScalar(s);j.position.set(cx+(i%5)*1.1-2.2,0,cz+Math.floor(i/5)*1.2-1.2);j.castShadow=!TOUCH;G.add(j)}S(cx-3,cx+3,-9,1.2,cz-2,cz+2)}}
 /* 진주: 군막과 의기사 */if(fx.has('tents')){for(const [x,z] of[[-24,24],[22,26]]){if(hit(x,z,2.5))continue;const t=new THREE.Mesh(new THREE.ConeGeometry(2.6,3,4,1,true),M(0xe8e0cc,{side:THREE.DoubleSide}));t.rotation.y=Math.PI/4;t.position.set(x,1.5,z);t.castShadow=true;G.add(t);const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.8),M(0xc8342c,{side:THREE.DoubleSide}));fl.position.set(x+.6,3.6,z);G.add(fl);SOL.push({cx:x,cz:z,r:2,y0:-9,y1:3})}}
 if(fx.has('uigisa')){const x=-22,z=-4;if(!hit(x,z,3)){pav(x,z,5,3.6,2.8,.6);const wall=box(5,2.6,.2,M(0xefe6d2));wall.position.set(x,1.9,z-1.8);G.add(wall);spots.push({x:x,y:0,z:z+3.4,r:2,t:'의기사',h:'논개의 넋을 기리는 사당이에요. 촉석루 옆에 있어요. (본떠 지음)'})}}
 /* 통영: 12공방 안내 */if(fx.has('gongbang'))spots.push({x:-21,y:0,z:10,r:3.8,t:'12공방 거리',h:'통제영에는 갓, 소반, 나전, 부채, 칠기를 만드는 공방 열두 곳(12공방)이 있었어요. 수군 살림에 쓰던 물건을 만들다 통영 공예로 이름났어요. (본떠 지음)'});
 /* 강릉: 배롱나무(분홍 꽃)와 율곡송 */if(fx.has('baerong')){{const TL=[],PK=[0xf07ab0,0xf59ac8,0xe865a0];for(const [x,z] of[[4,14],[-20,-6],[16,6]]){if(hit(x,z,1.5))continue;TL.push([x,0,z,r()*6,.62,PK[TL.length%3]])}plantBroad(G,TL)}spots.push({x:4,y:0,z:16.4,r:1.8,t:'배롱나무',h:'여름 내내 백일 동안 분홍 꽃이 핀다고 "목백일홍"이라고도 해요. 오죽헌 별당 옆 배롱나무는 600년 넘은 나무로 유명해요.'})}
 /* 영주: 안양루(전망대 위 누각), 범종각 */if(fx.has('anyang')){const x=0,z=14;for(const sx of[-1,1])for(const sz of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,3.4,10),M(0x8a3a2a));c.position.set(x+sx*4.6,.5+1.7,z+sz*1.7);c.castShadow=true;G.add(c);SOL.push({cx:x+sx*4.6,cz:z+sz*1.7,r:.28,y0:-9,y1:9})}const rf=hipRoof(MT,6.2,3,3.4,4.05,6.3,.5,.2,{plain:true,rs:.55});rf.position.set(x,0,z);rf.traverse(o=>{if(o.isMesh)o.castShadow=!TOUCH});G.add(rf);
  const cv=document.createElement('canvas');cv.width=512;cv.height=150;const q=cv.getContext('2d');q.fillStyle='#2a1a10';q.fillRect(0,0,512,150);q.strokeStyle='#d8a838';q.lineWidth=8;q.strokeRect(6,6,500,138);q.fillStyle='#f2d27a';q.textAlign='center';q.font='bold 90px "Noto Serif KR",serif';q.fillText('安養樓',256,110,480);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;const pl=new THREE.Mesh(new THREE.PlaneGeometry(2,.6),new THREE.MeshBasicMaterial({map:t}));pl.position.set(x,3.6,z-1.79);pl.rotation.y=Math.PI;G.add(pl);/* 현판 뒤판: 뒤에서 보면 글씨가 거꾸로 비치지 않게 나무판 */const bp=new THREE.Mesh(new THREE.BoxGeometry(2.06,.66,.06),M(0x3a2414));bp.position.set(x,3.6,z-1.74);G.add(bp);
  spots.push({x:x+3,y:.5,z:z,r:2,t:'안양루',h:'무량수전 앞 누각으로, 이름은 "극락으로 들어가는 문"이라는 뜻이에요. 누각 난간에 서면 소백산 줄기가 한눈에 들어와요. (본떠 지음)'})}
 if(fx.has('bell')&&!hit(19,2,3.5))bellPav(19,2);if(fx.has('bell2')&&!hit(17,8,3.5))bellPav(17,8);
 /* 나주: 발굴 천막과 유물 정리대 */if(fx.has('dig')){const x=-16,z=6;if(!hit(x,z,3.5)){const t=box(7,.06,5,M(0xe8e0cc));t.position.set(x,3,z);G.add(t);for(const sx of[-1,1])for(const sz of[-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,3,6),M(0x8a8a8a));p.position.set(x+sx*3.3,1.5,z+sz*2.3);G.add(p);SOL.push({cx:x+sx*3.3,cz:z+sz*2.3,r:.1,y0:-9,y1:3})}
   const tb=box(4,.08,1.4,M(0x8a6a44));tb.position.set(x,.85,z);G.add(tb);for(const sx of[-1,1])for(const sz of[-1,1]){const l=box(.08,.8,.08,M(0x6b4a2e));l.position.set(x+sx*1.9,.42,z+sz*.6);G.add(l)}S(x-2,x+2,-9,.9,z-.7,z+.7);
   const pm=M(0x8a6a50,{roughness:.9});for(let i=0;i<5;i++){const s=.6+r()*.4;const j=new THREE.Mesh(new THREE.LatheGeometry([[.001,0],[.1,0],[.2,.12],[.22,.25],[.15,.36],[.16,.4],[.001,.4]].map(([a,b])=>new THREE.Vector2(a,b)),12),pm);j.scale.setScalar(s);j.position.set(x-1.5+i*.75,.89,z-.2);G.add(j)}for(let i=0;i<20;i++){const sh=box(.12+r()*.1,.02,.1+r()*.08,pm);sh.position.set(x-1.6+r()*3.2,.9,z+.3+r()*.3);sh.rotation.y=r()*3;G.add(sh)}
   const sv=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.15,20,1,true),M(0x6b4a2e,{side:THREE.DoubleSide}));sv.position.set(x+3.6,.6,z+1.6);G.add(sv);
   spots.push({x:x,y:0,z:z+2.4,r:2,t:'유물 정리대',h:'발굴한 토기 조각은 씻고 말린 뒤 어디서 나왔는지 번호를 붙여 정리해요. 깨진 조각을 맞춰 원래 모양을 되살리는 일도 여기서 시작돼요. (본떠 지음)'})}}
 /* 문경: 사발 말리는 덕(선반) */if(fx.has('racks')){for(const [x,z] of[[-22,10],[-22,15]]){if(hit(x,z,3))continue;const wd=M(0x8a6a44);for(const sx of[-1,1]){const p=box(.1,1.6,.1,wd);p.position.set(x+sx*2.8,.8,z);G.add(p)}for(let lv=0;lv<3;lv++){const sh=box(5.8,.05,.6,wd);sh.position.set(x,.4+lv*.5,z);G.add(sh);for(let i=0;i<9;i++){const bw=new THREE.Mesh(new THREE.LatheGeometry([[.001,0],[.06,0],[.12,.05],[.15,.11],[.001,.04]].map(([a,b])=>new THREE.Vector2(a,b)),12),M(0xd8c8a8,{side:THREE.DoubleSide}));bw.position.set(x-2.6+i*.65,.43+lv*.5,z);G.add(bw)}}S(x-3,x+3,-9,1.6,z-.4,z+.4)}}
 /* 새 지점을 사이트 목록에 합침 */if(SPOTS)SPOTS.push(...spots);
 /* 11/23 빈 땅 채우기(전수 확인: 빈 풀밭이 없게). C.fill===false면 끔 */if(C.fill!==false&&SB&&!SB.noFill&&SITE!=='worldmap')setTimeout(()=>{try{fillEmpty(scene,G,SITE,SOL,SPOTS,SB,TOUCH)}catch(e){console.warn('fill',e)}},2200);
 G.userData.spots=spots;return G}

/* 빈 풀밭 채우기(2026-11-23): 위에서 아래로 광선을 쏴 '맨 풀밭'인 칸만 골라, 숲(넓은잎나무·소나무)·떨기나무·들꽃·풀포기로 채운다.
   남겨 두는 곳: 들어오는 자리·안내 자리 둘레, 들어오는 자리→안내 자리 길, 동행 걷는 길, 건물·바위 둘레, 물, 포장 마당. 들어오는 자리→안내 자리에는 흙길을 깐다. */
let GRASSTEX=null;function grassTex(){if(GRASSTEX)return GRASSTEX;/* 11/28: 가는 풀잎 여러 겹·실제 풀빛(노랗고 마른 잎 섞임) */const c=document.createElement('canvas');c.width=128;c.height=128;const q=c.getContext('2d');const rr=mulb(77);for(let i=0;i<90;i++){const x=4+rr()*120,h=40+rr()*84,l=(rr()-.5)*26,dry=rr()<.22;const g=dry?[170+rr()*40,158+rr()*30,96+rr()*20]:[92+rr()*40,128+rr()*45,52+rr()*25];q.strokeStyle=`rgb(${g[0]|0},${g[1]|0},${g[2]|0})`;/* 11/29 실사 대조: 1px 안팎 가는 잎은 밉맵에서 투명(검정) 가장자리와 섞여 가까이서 검은 칼날처럼 보임 → 잎을 두 배 굵게·한 톤 밝게 */q.lineWidth=1.9+rr()*1.9;q.beginPath();q.moveTo(x,128);q.quadraticCurveTo(x+l*.25,128-h*.55,x+l,128-h);q.stroke()}GRASSTEX=new THREE.CanvasTexture(c);GRASSTEX.colorSpace=THREE.SRGBColorSpace;return GRASSTEX}
export function grassTexX(){return grassTex()}
/* 바람: 높이에 비례해 살랑(인스턴스 위치별 위상) */const WIND={value:0};let _wt=false;export function windify(m){if(!_wt){_wt=true;const tk=()=>{WIND.value=performance.now()/1000;requestAnimationFrame(tk)};requestAnimationFrame(tk)}m.onBeforeCompile=sh=>{sh.uniforms.uWind=WIND;/* 11/29 실사 대조: 양면 풀잎 판 뒷면은 법선이 아래로 뒤집혀 검게 보임 → 앞뒤 모두 위쪽 법선 그대로(풀잎은 빛이 비쳐 양쪽 다 밝음) */sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace(/normal \*= faceDirection;/g,''));sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uWind;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 ip=vec3(0.);\n#ifdef USE_INSTANCING\nip=instanceMatrix[3].xyz;\n#endif\nfloat k=max(0.,position.y)*1.4;float w=sin(uWind*1.7+ip.x*.35+ip.z*.27)*.5+sin(uWind*2.9+ip.x*.9)*.25;transformed.x+=w*k*.18;transformed.z+=w*k*.08;}')};m.userData.fin=null;m.customProgramCacheKey=()=>'wind';return m}
let BUSHTEX=null;function bushTex(){if(BUSHTEX)return BUSHTEX;const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');const rr=mulb(33);for(let i=0;i<120;i++){const x=10+rr()*108,y=10+rr()*108,a=rr()*6.28,l=5+rr()*6,v=170+(rr()*80|0);q.save();q.translate(x,y);q.rotate(a);q.fillStyle=`rgb(${v},${v},${v})`;q.beginPath();q.ellipse(0,0,l,l*.5,0,0,7);q.fill();q.restore()}BUSHTEX=new THREE.CanvasTexture(c);BUSHTEX.colorSpace=THREE.SRGBColorSpace;return BUSHTEX}
let DIRTTEX=null;function dirtTex(){if(DIRTTEX)return DIRTTEX;const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');const rr=mulb(91);q.fillStyle='#b49c74';q.fillRect(0,0,128,128);for(let i=0;i<700;i++){const v=140+(rr()*70|0);q.fillStyle=`rgba(${v},${v-18|0},${v-46|0},.5)`;q.fillRect(rr()*128,rr()*128,1+rr()*3,1+rr()*3)}DIRTTEX=new THREE.CanvasTexture(c);DIRTTEX.colorSpace=THREE.SRGBColorSpace;DIRTTEX.wrapS=DIRTTEX.wrapT=THREE.RepeatWrapping;return DIRTTEX}
function fillEmpty(scene,G,SITE,SOL,SPOTS,SB,TOUCH){const BD=SB.bounds||[-40,40,-40,40];const r=mulb(SITE.length*53+11);const seed=SITE.length*1.7;
 const sp=SB.spawn||{x:0,z:0};const SPT=(SPOTS||[]).filter(p=>p&&isFinite(p.x)&&isFinite(p.z));
 const segD=(px,pz,ax,az,bx,bz)=>{const vx=bx-ax,vz=bz-az,L=vx*vx+vz*vz||1;let t=((px-ax)*vx+(pz-az)*vz)/L;t=Math.max(0,Math.min(1,t));return Math.hypot(px-ax-vx*t,pz-az-vz*t)};
 const inB=(x,z)=>x>BD[0]&&x<BD[1]&&z>BD[2]&&z<BD[3];
 /* 둘러보는 길: 들어오는 자리에서 가장 가까운 안내 자리로, 거기서 또 가장 가까운 곳으로 차례로 잇는다 */const SEG=[];{let cx=sp.x,cz=sp.z;const left=SPT.filter(p=>Math.hypot(p.x-sp.x,p.z-sp.z)<90).slice();while(left.length){let bi=0,bd=1e9;left.forEach((p,i)=>{const d=Math.hypot(p.x-cx,p.z-cz);if(d<bd){bd=d;bi=i}});const p=left.splice(bi,1)[0];if(bd>1.5)SEG.push([cx,cz,p.x,p.z]);cx=p.x;cz=p.z}}
 const keep=(x,z,m=0)=>{if(Math.hypot(x-sp.x,z-sp.z)<7+m)return true;for(const p of SPT){if(Math.hypot(x-p.x,z-p.z)<(p.r||2.5)+4.5+m)return true;}for(const g of SEG)if(segD(x,z,g[0],g[1],g[2],g[3])<2.6+m)return true;
  for(const n of(SB.npc||[])){const P=n[1]||[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if(segD(x,z,a[0],a[a.length-1],b[0],b[b.length-1])<1.8+m)return true}}
  for(const s of SOL){if(s.r!=null&&s.cx!=null){if(Math.hypot(x-s.cx,z-s.cz)<s.r+1.4+m)return true}else if(s.x0!=null&&x>s.x0-1.4-m&&x<s.x1+1.4+m&&z>s.z0-1.4-m&&z<s.z1+1.4+m&&s.y1>0)return true}return false};
 const rc=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0),o3=new THREE.Vector3();rc.camera=new THREE.PerspectiveCamera();/* 스프라이트(이름표)가 광선 검사에서 카메라를 찾다 멈추던 문제 */
 const hidden=o=>{for(let q=o;q;q=q.parent)if(q.visible===false)return true;return false};
 /* 땅 판정(11/23 넓힘): 처음 맞는 것이 '크고(가로·세로 40m 넘게) 거의 위를 보는 면'이면 땅. 그 높이를 돌려줌(지형 높낮이 따라 심기). 물빛·숨은 놀이판·높은 물건이면 null */const BIG=new Map();const big=o=>{const g=o.geometry;if(!g)return false;if(BIG.has(g.uuid))return BIG.get(g.uuid);if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,sx=(bb.max.x-bb.min.x)*Math.abs(o.matrixWorld.elements[0]||1),sz=Math.max((bb.max.z-bb.min.z),(bb.max.y-bb.min.y))*Math.max(Math.abs(o.matrixWorld.elements[10]||0),Math.abs(o.matrixWorld.elements[9]||0),1e-3);const v=(o.isInstancedMesh?false:(sx>40&&sz>40));BIG.set(g.uuid,v);return v};const nrm=new THREE.Vector3();
 /* 12/08 곧은 아래 광선 가속: 삼각형 1만5천 개 넘는 큰 덩어리(실측 스캔 등)는 가로세로 격자 칸에 삼각형을 나눠 두고, 곧게 아래로 쏘는 광선은 그 칸 삼각형만 검사(답은 똑같이 정확). 마이산 로딩 235초가 여기서 걸렸음 */
 {const t0=performance.now();let nacc=0;scene.updateMatrixWorld(true);scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.userData.__vacc||!o.geometry||!o.geometry.attributes.position)return;if(o.raycast!==THREE.Mesh.prototype.raycast)return;const g=o.geometry,pa=g.attributes.position,ix=g.index?g.index.array:null;const nt=(ix?ix.length:pa.count)/3|0;if(nt<15000)return;
  const nv=pa.count,W=new Float32Array(nv*3),v=new THREE.Vector3(),mw=o.matrixWorld;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<nv;i++){v.fromBufferAttribute(pa,i).applyMatrix4(mw);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z;if(v.x<x0)x0=v.x;if(v.x>x1)x1=v.x;if(v.z<z0)z0=v.z;if(v.z>z1)z1=v.z}
  const N=Math.min(400,Math.max(8,Math.ceil(Math.sqrt(nt/6)))),sx=(x1-x0)/N||1,sz=(z1-z0)/N||1;const T=k=>ix?ix[k]:k;const cnt=new Int32Array(N*N+1);const span=(t,f)=>{const a=T(t*3),b=T(t*3+1),c=T(t*3+2);const ax=Math.min(W[a*3],W[b*3],W[c*3]),bx=Math.max(W[a*3],W[b*3],W[c*3]),az=Math.min(W[a*3+2],W[b*3+2],W[c*3+2]),bz=Math.max(W[a*3+2],W[b*3+2],W[c*3+2]);const i0=Math.max(0,Math.floor((ax-x0)/sx)),i1=Math.min(N-1,Math.floor((bx-x0)/sx)),j0=Math.max(0,Math.floor((az-z0)/sz)),j1=Math.min(N-1,Math.floor((bz-z0)/sz));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)f(j*N+i)};
  for(let t=0;t<nt;t++)span(t,c=>cnt[c+1]++);for(let c=0;c<N*N;c++)cnt[c+1]+=cnt[c];const fill=cnt.slice(0,N*N),L=new Int32Array(cnt[N*N]);for(let t=0;t<nt;t++)span(t,c=>{L[fill[c]++]=t});
  const base=THREE.Mesh.prototype.raycast,side=(Array.isArray(o.material)?o.material[0]:o.material)?.side??THREE.FrontSide,inv=new THREE.Matrix3().getNormalMatrix(mw).invert();
  o.raycast=function(rc,out){const d=rc.ray.direction,or=rc.ray.origin;if(d.y>-.999||mw!==this.matrixWorld)return base.call(this,rc,out);if(!this.matrixWorld.equals(MW0))return base.call(this,rc,out);const i=Math.floor((or.x-x0)/sx),j=Math.floor((or.z-z0)/sz);if(i<0||j<0||i>=N||j>=N)return;const px=or.x,pz=or.z;
   for(let k=cnt[j*N+i];k<cnt[j*N+i+1];k++){const t=L[k],a=T(t*3),b=T(t*3+1),c=T(t*3+2);const ax=W[a*3],az=W[a*3+2],bx=W[b*3],bz=W[b*3+2],cx=W[c*3],cz=W[c*3+2];const den=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(Math.abs(den)<1e-12)continue;const l1=((bz-cz)*(px-cx)+(cx-bx)*(pz-cz))/den,l2=((cz-az)*(px-cx)+(ax-cx)*(pz-cz))/den,l3=1-l1-l2;if(l1<-1e-6||l2<-1e-6||l3<-1e-6)continue;
    const ux=bx-ax,uy=W[b*3+1]-W[a*3+1],uz=bz-az,vx=cx-ax,vy=W[c*3+1]-W[a*3+1],vz=cz-az;let ny=uz*vx-ux*vz;if(side===THREE.FrontSide&&ny<=0)continue;if(side===THREE.BackSide&&ny>=0)continue;const y=l1*W[a*3+1]+l2*W[b*3+1]+l3*W[c*3+1];const dist=or.y-y;if(dist<rc.near||dist>rc.far)continue;
    const n=new THREE.Vector3(uy*vz-uz*vy,ny,ux*vy-uy*vx).applyMatrix3(inv).normalize();out.push({distance:dist,point:new THREE.Vector3(px,y,pz),object:this,face:{a,b,c,normal:n,materialIndex:0},faceIndex:t})}};
  const MW0=mw.clone();o.userData.__vacc=1;nacc++});window.__VACC=[nacc,Math.round(performance.now()-t0)]}
 const RJ=window.__FILLRJ={};
 const ground=(x,z)=>{/* 12/08: 장소가 비워 두고 싶은 곳(능선 잔디 등) */if(SB.fillAvoid&&SB.fillAvoid(x,z)){RJ.avoid=(RJ.avoid||0)+1;return null}rc.set(o3.set(x,80,z),down);rc.far=120;const hs=rc.intersectObject(scene,true);for(const h of hs){const o=h.object;if(o.isSprite||o.isPoints||o.isLine||o.isLineSegments)continue;if(o.userData.noFill){RJ.nofill=(RJ.nofill||0)+1;return null}/* 11/28: 모래톱처럼 풀 안 심을 바닥 표시 */const mt=Array.isArray(o.material)?o.material[0]:o.material;if(hidden(o)){if(big(o))continue;RJ.hid=(RJ.hid||0)+1;return null}if(mt&&(mt.opacity<.6||mt.visible===false||mt.colorWrite===false))continue;const c=mt&&mt.color;if(c&&c.b>c.r+.06&&c.b>=c.g&&big(o)&&h.point.y>.2&&!(o.geometry&&o.geometry.type==='PlaneGeometry'))continue;if(c&&c.b>c.r+.06&&c.b>=c.g){RJ.blue=(RJ.blue||0)+1;return null}if(!big(o)){RJ.small=(RJ.small||0)+1;RJ.ex=RJ.ex||o.geometry.type+':'+(o.name||'');return null}if(h.face){nrm.copy(h.face.normal).transformDirection(o.matrixWorld);if(Math.abs(nrm.y)<.8){RJ.tilt=(RJ.tilt||0)+1;return null}}if(c&&c.g<c.b){RJ.gb=(RJ.gb||0)+1;return null}if(mt&&mt.name==='yard')return null;/* 11/28: 사진 마감된 포장 마당·박석·흙마당(finish ph_yard/ph_bakseok) 위엔 풀포기·덤불 안 심음 */if(mt&&mt.userData&&/yard|bakseok/.test(mt.userData.fin||'')){RJ.paved=(RJ.paved||0)+1;return null}if(c&&c.r>c.g&&c.r-c.b>.12&&c.r>.2){/* 흙빛·모래빛: 80m 넘는 넓은 바닥만 마른 땅으로(작은 것은 포장 마당) */const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox;if(Math.max(bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z)>80){DRY=true;return h.point.y}return null}DRY=false;return h.point.y}return null};let DRY=false;
 /* 11/28: 숲을 큰 덩어리로(주기 길게) — 고르게 흩은 공원 느낌 대신 숲·트인 풀밭이 번갈아 */const fld=(x,z)=>Math.sin(x*.05+seed)*Math.cos(z*.06-seed*.7)+.55*Math.sin(x*.12-z*.1+seed*2.3)+.2*Math.sin(x*.31+z*.27);
 const TL=[],PN=[],BU=[],FL=[],GR=[],RK=[],DG=[];/* 11/28: 잘 깎은 잔디 공원(고분군)은 풀포기·들꽃·덤불을 깔지 않음 */const CITY=['sungnyemun','deoksu','unhyeon','bukchon','incheon','gunsan','changgyeong','haemi'/* 성 밖도 트인 잔디(사진) */].includes(SITE);/* 11/28 실제 대조: 도심 한가운데라 둘레에 숲이 없음(숭례문 앞은 잔디·광장) */const OPEN=['sungnyemun','sangdang','haemi','gochang','gyeongju','samnyeon','gongsan','seongsan'/* 11/28: 일출봉 앞은 트인 풀밭(오름 초지) */].includes(SITE);/* 11/28 실제 대조: 성문 앞·성 안이 탁 트인 잔디밭인 곳 — 안쪽엔 나무를 심지 않음 */const MOWN=['gyeongju','oreung','goryeong','gimhae','kimyusin','donggu','yunggeon','malisan','paju'].includes(SITE);const CLEAR={suwon:(x,z)=>z<-2&&z>-70&&Math.abs(x)<120||z>=-2&&z<12&&Math.abs(x)<110/* 12/07 성벽 안쪽 순성길 띠도 트인 잔디 */,namwon:(x,z)=>!inB(x,z)&&((x*7.3+z*3.1)%11+11)%11>1.2/* 12/07 광한루원: 마당 밖 16m 띠가 빽빽한 네모 숲 벽 → 실제처럼 트인 잔디에 드문드문 나무 */};const tree=[];const far=(x,z,d)=>tree.every(([a,b])=>Math.hypot(a-x,b-z)>d);
 const span=Math.max(BD[1]-BD[0],BD[3]-BD[2]);const step=Math.max(3,span/70),M2=16;
 for(let x=BD[0]-M2;x<=BD[1]+M2;x+=step)for(let z=BD[2]-M2;z<=BD[3]+M2;z+=step){const jx=x+(r()-.5)*step*.8,jz=z+(r()-.5)*step*.8;const inside=inB(jx,jz);if(keep(jx,jz))continue;const gy=ground(jx,jz);if(gy==null||gy<-1||gy>12)continue;
  const f=fld(jx,jz);
  /* 12/07 실제 대조: 성벽 둘레는 트인 잔디 비탈(화성 장안문 앞·성벽 안쪽 띠에 나무가 벽에 붙어 있던 것) */if(CLEAR[SITE]&&CLEAR[SITE](jx,jz)){if(r()<.2)GR.push([jx,jz,gy]);continue}
  if(DRY&&inside){if(f>.55&&far(jx,jz,6)&&!keep(jx,jz,1.2)&&SPT.every(p=>segD(jx,jz,sp.x,sp.z,p.x,p.z)>3.8)){TL.push([jx,gy,jz,r()*6.28,.7+r()*.3,[0x8a9a50,0x7a8a48][(r()*2)|0]]);tree.push([jx,jz]);SOL.push({cx:jx,cz:jz,r:.45,y0:0,y1:6})}else if(f>-.2&&!keep(jx,jz,.6)){BU.push([jx,gy,jz,r()*6.28,.2+r()*.12,[0x9a9a5a,0xa8a060,0x8a8a50][(r()*3)|0]]);if(r()<.35)RK.push([jx+(r()-.5)*2,gy,jz+(r()-.5)*2,.25+r()*.5])}else{for(let k=0;k<3;k++)DG.push([jx+(r()-.5)*2.6,jz+(r()-.5)*2.6,gy]);if(r()<.3)RK.push([jx,gy,jz,.2+r()*.4])}continue}
  if(!inside&&CITY){continue}if(!inside){if(far(jx,jz,3.4)){(r()<.35&&PN.length<40?PN:TL).push([jx,gy,jz,r()*6.28,.9+r()*.5,[0x5a8a46,0x4f7f40,0x6a9450][(r()*3)|0]]);tree.push([jx,jz])}continue}
  if(OPEN&&inside){if(r()<.25)GR.push([jx,jz,gy]);continue}if(f>.3&&far(jx,jz,f>.8?2.6:3.4)&&!keep(jx,jz,1.2)&&SPT.every(p=>segD(jx,jz,sp.x,sp.z,p.x,p.z)>3.8)){(r()<.3&&PN.length<80?PN:TL).push([jx,gy,jz,r()*6.28,.8+r()*.45,[0x5a8a46,0x4f7f40,0x6a9450,0x7a9a4a][(r()*4)|0]]);tree.push([jx,jz]);SOL.push({cx:jx,cz:jz,r:.45,y0:0,y1:6})}
  else if(f>-.05&&r()<.7&&!keep(jx,jz,.6)){BU.push([jx,gy,jz,r()*6.28,.26+r()*.14,[0x3f6a36,0x4a7a3c,0x557a3a][(r()*3)|0]]);if(r()<.5)FL.push([jx+(r()-.5)*2,jz+(r()-.5)*2,gy])}
  else{FL.push([jx,jz,gy]);GR.push([jx+(r()-.5)*2.6,jz+(r()-.5)*2.6,gy])}}
 if(MOWN){GR.length=0;FL.length=0;BU.length=0;DG.length=0}/* 11/28: 초원(나무 없는 풀밭)·사막(풀도 없음) — 실제 사진처럼 */if(['chowon'].includes(SITE)){TL.length=0;PN.length=0;BU.length=0}if(['heohwang'].includes(SITE)){/* 모래사장 위 풀포기 없앰(모래 땅=DRY) */const sandy=([x,z])=>{ground(x,z);return DRY};for(const A of[GR,FL,DG]){const keepA=A.filter(e=>!sandy([e[0],e[1]]));A.length=0;A.push(...keepA)}{const kb=BU.filter(e=>!sandy([e[0],e[2]]));BU.length=0;BU.push(...kb)}}if(['dunhuang','afrasiab','persia'].includes(SITE)){TL.length=0;PN.length=0;BU.length=0;GR.length=0;FL.length=0;DG.length=0}const o=new THREE.Object3D(),col=new THREE.Color();if(TL.length)plantBroad(G,TL,{shadow:!TOUCH,chunk:40});if(BU.length){/* 떨기나무: 줄기 없는 잎 판 덩어리 */const rr=mulb(5),parts=[];for(let i=0;i<16;i++){const u=rr()*6.28,v=rr()*1.3,R=.55+rr()*.45;const g=new THREE.PlaneGeometry(.9,.9);g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rr()*3,rr()*3,rr()*3)));g.translate(Math.cos(u)*Math.sin(v)*R*1.2,.35+Math.cos(v)*R*.7,Math.sin(u)*Math.sin(v)*R*1.2);parts.push(g.toNonIndexed())}/* 11/28: 납작한 판 묶음(위에서 보면 스티커) 대신 둥근 잎 무더기 */const bg=leafCloudGeo(150,.42).clone().scale(.62,.5,.62).translate(0,.42,0);const im=new THREE.InstancedMesh(bg,new THREE.MeshStandardMaterial({map:leafTexture(),alphaTest:.45,side:THREE.DoubleSide,roughness:.9,vertexColors:true}),BU.length);BU.forEach(([x,y,z,ry,sc,hex],i)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(sc*4.2);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.setHex(hex).offsetHSL(0,-.08,.02))});im.castShadow=!TOUCH;G.add(im)}
 if(PN.length)getModel('misc/pine_lo',s0=>{if(!s0)return;const src=s0.clone(true);tamePineRoots(src);src.traverse(e=>{if(e.isMesh){e.castShadow=!TOUCH;if(/leaf|leaves/i.test(e.material.name||'')){e.material=e.material.clone();e.material.color.set(0x7e9168)/* 12/07 소쇄원 등: 흰 잎 그대로라 흰 꽃나무처럼 보이던 소나무 → 다른 곳과 같은 짙은 솔잎 */}e.material.side=THREE.DoubleSide}});src.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(src),sz=b.getSize(new THREE.Vector3());for(const[x,y,z,ry,s]of PN){const o=src.clone();const sc=(7+s*4)/sz.y;o.scale.setScalar(sc);o.position.set(x-(b.min.x+b.max.x)/2*sc,y-b.min.y*sc,z-(b.min.z+b.max.z)/2*sc);o.rotation.y=ry;G.add(o)}});
 /* 풀포기·들꽃: 십자 판 */const cross=(w,h)=>{const a=new THREE.PlaneGeometry(w,h).translate(0,h/2,0),b=a.clone().rotateY(Math.PI/2);const g=new THREE.BufferGeometry();const m=[a,b].map(x=>x.toNonIndexed());const pos=new Float32Array(m[0].attributes.position.count*6),uv=new Float32Array(m[0].attributes.uv.count*4);pos.set(m[0].attributes.position.array,0);pos.set(m[1].attributes.position.array,m[0].attributes.position.array.length);uv.set(m[0].attributes.uv.array,0);uv.set(m[1].attributes.uv.array,m[0].attributes.uv.array.length);g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.computeVertexNormals();return g};

 {const keep=GR.filter((_,i)=>i%5<2);GR.length=0;GR.push(...keep)}/* 11/28: 트인 풀밭에 별 모양 풀포기가 색종이처럼 흩뿌려 보이던 것 — 다섯에 둘만 */if(GR.length){/* 11/28: 십자 두 장은 위에서 짙은 별 모양 → 세 장으로 퍼진 포기, 땅색에 가깝게 */const tri=(w,h)=>{const L=[0,1,2].map(k=>new THREE.PlaneGeometry(w,h).translate(0,h/2,0).rotateY(k*Math.PI/3).toNonIndexed());for(const g of L){g.deleteAttribute('normal')}const g=mergeGeometries(L);g.computeVertexNormals();return g};/* 11/29: 밝은 연두 큰 포기가 사진 풀밭 위에 스티커처럼 → 낮고 넓게 퍼진 풀, 땅 풀빛에 맞춤 */const gmt=new THREE.MeshStandardMaterial({map:grassTex(),alphaTest:.4,side:THREE.DoubleSide,roughness:1});gmt.color.setRGB(2.1,2.05,1.5);/* 11/29 실사 대조: 그림 자체가 짙어 잔디 위 짙은 별 덩이(스티커) → 둘레 풀빛과 같은 밝기 */const im=new THREE.InstancedMesh(tri(1.1,.34),windify(gmt),GR.length);GR.forEach(([x,z,y],i)=>{o.position.set(x,y||0,z);o.rotation.set(0,r()*3,0);o.scale.setScalar(.6+r()*.6);o.updateMatrix();im.setMatrixAt(i,o.matrix)});G.add(im)}
 if(FL.length){/* 11/29: 막대 사탕(굵은 공+곧은 막대) → 작은 접시꼴 꽃잎 머리, 낮고 드문 들꽃, 바랜 색 */const N=FL.length*2;const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.034,.008,.016,7),new THREE.MeshStandardMaterial({roughness:.8}),N);const st=new THREE.InstancedMesh(new THREE.CylinderGeometry(.012,.012,.34,4).translate(0,.17,0),new THREE.MeshStandardMaterial({color:0x4a7a34}),N);const FC=[0xeae6d6,0xe6cf6a,0xb8a0c4,0xeee8d8,0xd8c060,0xe0d8e8];let i=0;for(const[x,z,y0]of FL){const yy=y0||0;const fc=FC[(r()*FC.length)|0];for(let k=0;k<2;k++){const px=x+(r()-.5)*1.4,pz=z+(r()-.5)*1.4,h=.1+r()*.16;o.position.set(px,yy,pz);o.rotation.set(0,0,0);o.scale.set(1,h/.34,1);o.updateMatrix();st.setMatrixAt(i,o.matrix);o.position.set(px,yy+h,pz);o.scale.setScalar(1);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.setHex(fc));i++}}G.add(im,st)}
 /* 마른 땅: 돌·마른 풀 */if(RK.length){const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0x9a9284,roughness:.95,flatShading:true}),RK.length);RK.forEach(([x,y,z,s2],i)=>{o.position.set(x,y+s2*.25,z);o.rotation.set(r()*3,r()*3,r()*3);o.scale.set(s2*(1+r()*.5),s2*.55,s2);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=!TOUCH;im.receiveShadow=true;G.add(im)}if(DG.length){const im=new THREE.InstancedMesh(cross(1.1,.6),new THREE.MeshStandardMaterial({map:grassTex(),alphaTest:.4,side:THREE.DoubleSide,roughness:1,color:0xd8c890}),DG.length);DG.forEach(([x,z,y],i)=>{o.position.set(x,y||0,z);o.rotation.set(0,r()*3,0);o.scale.setScalar(.7+r()*.9);o.updateMatrix();im.setMatrixAt(i,o.matrix)});G.add(im)}
 /* 흙길: 둘러보는 길(SEG) — 11/28: 숭례문은 실제로 잔디밭+포장길뿐이라 흙길 안 깖. 12/10: 장소가 noTourPath 주면 안 깖(양떼목장은 자체 흙길) */if(SITE!=='sungnyemun'&&!(SB&&SB.noTourPath))try{const DM=new THREE.MeshStandardMaterial({map:dirtTex(),roughness:1,color:0xd0c0a0,polygonOffset:true,polygonOffsetFactor:-2});const jt=new THREE.CircleGeometry(.9,16);/* 11/29: 길이 연못·물 위를 곧게 가로질러 물 위에 베이지 띠(월지) → 물(baseAt<-.2) 구간은 끊고 마른 땅 구간만 깖 */const wet=(x,z)=>{try{return !!(SB.baseAt&&SB.baseAt(x,z)<-.2)}catch(e){return false}};for(const[ax0,az0,bx0,bz0]of SEG){const L0=Math.hypot(bx0-ax0,bz0-az0);if(L0>45)continue;const n=Math.max(2,Math.ceil(L0/.5));const runs=[];let st=-1;for(let i=0;i<=n;i++){const t=i/n,w=wet(ax0+(bx0-ax0)*t,az0+(bz0-az0)*t);if(!w&&st<0)st=i;if((w||i===n)&&st>=0){const e=w?i-1:i;if(e>st)runs.push([st/n,e/n]);st=-1}}for(const[t0,t1]of runs){const ax=ax0+(bx0-ax0)*t0,az=az0+(bz0-az0)*t0,bx=ax0+(bx0-ax0)*t1,bz=az0+(bz0-az0)*t1;const L=Math.hypot(bx-ax,bz-az);if(L<.4)continue;const m=new THREE.Mesh(new THREE.PlaneGeometry(1.8,L),DM);m.rotation.set(-Math.PI/2,0,0);m.receiveShadow=true;const g=new THREE.Group();g.add(m);g.position.set((ax+bx)/2,.028,(az+bz)/2);g.rotation.y=Math.atan2(bx-ax,bz-az);G.add(g);for(const[x,z]of[[ax,az],[bx,bz]]){const c=new THREE.Mesh(jt,DM);c.rotation.x=-Math.PI/2;c.position.set(x,.029,z);G.add(c)}}}}catch(e){}
 G.userData.fill={trees:TL.length,pines:PN.length,bush:BU.length,flowers:FL.length,grass:GR.length,rocks:RK.length,dry:DG.length};window.__FILL=G.userData.fill}

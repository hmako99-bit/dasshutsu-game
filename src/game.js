/* ===== もちもの（3D） ===== */
const ITEM={
key:['小さなかぎ',g=>{const m=BR();to(g,.085,.022,m,0,.16,0);cy(g,.018,.018,.28,m,0,-.05,0,14);to(g,.024,.01,m,0,.07,0).rotation.x=PI/2;for(const y of[-.17,-.12])bx(g,.08,.03,.02,m,.045,y,0,.004)}],
batt:['でんち',g=>{cy(g,.07,.07,.2,P('#23262c',.3,.4),0,-.05,0);cy(g,.0705,.0705,.09,P('#e0892c',.25,.8),0,.09,0);cy(g,.028,.028,.03,ST(),0,.15,0)}],
light:['ふしぎなライト',g=>{const q=G(g);q.rotation.z=.8;cy(q,.045,.045,.26,P('#5a2f8a',.25,.6),0,-.08,0);cy(q,.085,.05,.09,ST(),0,.09,0);cy(q,.075,.075,.012,new T3.MeshBasicMaterial({color:new T3.Color('#a78bff').multiplyScalar(2)}),0,.137,0);bx(q,.02,.06,.02,P('#ff5a4a',.3),0,-.03,.045,.006)}],
match:['マッチ',g=>{bx(g,.26,.07,.18,P('#c8372b',.6),0,-.04,0);bx(g,.262,.045,.12,P('#f0d8a0',.7),0,-.04,0);for(let i=0;i<3;i++){const q=G(g,-.05+i*.05,.02,0);q.rotation.z=.3-i*.3;bx(q,.012,.2,.012,P('#ecd5a5',.8),0,.09,0,.003);sp(q,.014,P('#c8372b',.6),0,.195,0,1,1.4,1)}}],
ice:['こおり',g=>{bx(g,.26,.26,.26,P('#bfe9ff',.04,.1,{a:.5}),0,0,0,.045,3);const q=G(g);q.scale.setScalar(.55);q.rotation.z=.6;ITEM.key[1](q)}],
ikey:['かぎ',g=>ITEM.key[1](g)],
can:['空のじょうろ',g=>{const m=P('#3a9a8a',.28,.5);la(g,[[0,-.12],[.11,-.12],[.12,-.1],[.1,.1],[.085,.1],[.1,-.09],[0,-.1]],m,0,0,0);const s=cy(g,.014,.022,.24,m,.17,.03,0,12);s.rotation.z=-.9;const r=cy(g,.045,.015,.04,m,.27,.115,0,18);r.rotation.z=-.9;to(g,.085,.013,m,-.09,.03,0).scale.set(1,1.15,1)}],
water:['水入りじょうろ',g=>{ITEM.can[1](g);cy(g,.094,.094,.01,P('#3aa8ff',.03,.2),0,.06,0);for(let i=0;i<3;i++)sp(g,.016,P('#7accff',.03,.1),.3+i*.02,.06-i*.05,0,1,1.4,1)}],
fuse:['ヒューズ',g=>{cy(g,.05,.05,.2,P('#f6ead0',.2),0,0,0);for(const s of[-1,1])cy(g,.056,.056,.07,BR(),0,s*.12,0)}],
card:['カードキー',g=>{const q=G(g);q.rotation.z=.2;bx(q,.34,.22,.012,P('#1f6fa8',.25,.3),0,0,0,.006);bx(q,.06,.05,.004,BR(),-.09,.03,.008,.002);bx(q,.341,.035,.013,P('#e8eef0',.3),0,-.06,0,.004)}]};
const icons={};let envI;
function icon(id){if(icons[id])return icons[id];const s=new T3.Scene(),keep=sc,g=G(s);ITEM[id][1](g);g.rotation.set(.25,-.45,0);sc=keep;s.environment=envI;const l=new T3.DirectionalLight('#fff',4);l.position.set(1,2,2);s.add(l);const c=new T3.PerspectiveCamera(28,1,.1,5);c.position.z=1;const N=160,rt=new T3.WebGLRenderTarget(N,N,{samples:4}),b=new Uint8Array(N*N*4);ren.setClearColor(0,0);ren.setRenderTarget(rt);ren.clear();ren.render(s,c);ren.readRenderTargetPixels(rt,0,0,N,N,b);ren.setRenderTarget(null);ren.setClearColor(0,1);rt.dispose();const im=new ImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,j=((N-1-y)*N+x)*4;for(let k=0;k<3;k++)im.data[i+k]=255*Math.pow(b[j+k]/255,.4545);im.data[i+3]=b[j+3]}return icons[id]=im}
const cg=G(cam,0,0,-.62),cl=new T3.PointLight('#fff0d8',0,0,2);cl.position.set(.25,.35,.1);cam.add(cl);let showT=0;
function show(id){while(cg.children.length)cg.remove(cg.children[0]);ITEM[id][1](cg);cg.traverse(o=>{o.castShadow=false});showT=2.6;snd('item')}

/* ===== 音 ===== */
let ac,mute=false;
function snd(k){if(mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const N={tap:[[520,0,.06,.05]],item:[[659,0,.12,.1],[880,.09,.14,.1],[1319,.18,.35,.1]],open:[[180,0,.12,.14],[240,.1,.16,.12],[523,.22,.3,.08]],no:[[196,0,.16,.1],[147,.13,.28,.1]],key:[[760,0,.05,.06]],click:[[1200,0,.03,.08],[300,.02,.05,.1]],clear:[[523,0,.2,.1],[659,.14,.2,.1],[784,.28,.2,.1],[1047,.42,.8,.12],[1319,.42,.8,.07]],water:[[900,0,.05,.05],[700,.07,.06,.05],[1000,.14,.05,.05],[800,.22,.08,.05]]}[k];N.forEach(([f,t,d,v])=>{const o=ac.createOscillator(),g=ac.createGain(),T=ac.currentTime+t;o.type=k==='no'||k==='click'?'square':'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+.008);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g).connect(ac.destination);o.start(T);o.stop(T+d+.02)})}catch(e){}}

/* ===== ゲーム ===== */
let st=0,at=0,f={},v={},entry='',goal='',t0=0,playing=false,fc=null,yaw=0,pit=-.06,yT=0,pT=-.06,findT=0,fade=0,fadeT=1,white=0,whiteT=0,turnN=0;
const say=t=>$('panel').innerHTML=`<div>${t}</div>`;
const LK=n=>`<div class="big">${entry.padEnd(n,'□')}</div><div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`;
let padN=0,padT='';
function pad(n,t,g,keep){if(!keep)entry='';padN=n;padT=t;goal=g;say(`<div>${t}</div>${LK(n)}`);layout()}
const give=(k,id,m)=>{f[k]=1;show(id);say(m)};
const later=(ms,fn)=>{const n=turnN;setTimeout(()=>{if(n===turnN)fn()},ms)};
const STAGE=[
{name:'ひみつの へや',sub:'夕日の さす ふるい おやしき',ac:'#f0b45c',rooms:[['s1','おやしき']],
 init(){v={n:[R(2,7),R(2,7),R(2,7)],t:[1,2,3,4,5,7,8,9,10,11][R(0,9)]};f={}},intro:'気が つくと、かぎの かかった へやに いた。あやしい ところを タップして しらべよう。',
 bag:()=>[f.key&&!f.light&&'key',f.batt&&!f.light&&'batt',f.light&&(f.batt?['light','ひかるライト']:['light','ライト（でんちなし）'])],
 act:{
 rug(){if(f.key)return say('もう なにも ない。');give('key','key','じゅうたんをめくると… 小さなかぎがあった！')},
 plant(){if(f.batt)return say('土があるだけだ。');give('batt','batt','土の中に でんちがうまっていた！')},
 desk(){if(f.light)return say('ひきだしは空っぽ。');if(!f.key){snd('no');return say('ひきだしには かぎがかかっている。')}snd('open');give('light','light',f.batt?'かぎが あいた！ ふしぎな ライトだ。でんちを 入れると ひかった！':'かぎがあいた！ ふしぎなライトが入っていた。でも でんちがない。')},
 paint(){if(!(f.light&&f.batt))return say('ただの 山の え…？ よく見ると、うっすら なにか かいて あるような。');if(!f.lit)snd('item');f.lit=1;say('ライトで てらすと 文字が うかんだ！<br><b>「本の かずを かぞえよ」<br>みどり → 赤 → 青</b>')},
 shelf(){say('いろごとに 本が ならんでいる。なんさつ あるかな？')},
 mirror(){say('かがみの 中に、とけいが うつっている！<br><b>かがみの 中の じこくが ほんとうだ</b>')},
 clock(){say(`とけいは ${12-v.t}じで とまっている。<br>でも、この じこくは <b>にせもの</b>みたい… かがみで 見ると？`)},
 safe(){if(f.open)return say(MEMO);pad(3,'きんこの 3つの すうじは？','safe')},
 door(){if(!f.open){snd('no');return say('とけいの かぎが ついている。ヒントが まだ足りない。')}timePad(12)}},
 code:g=>g==='safe'?''+v.n[2]+v.n[0]+v.n[1]:'',
 hint:()=>!f.key?'足もとの じゅうたんが すこし ずれて いるような…':!f.batt?'つくえの上の うえきばち。土の 中が あやしい。':!f.light?'小さな かぎは、つくえの ひきだしに あいそうだ。':!f.lit?'ひかる ライトで 山の えを てらして みよう。':!f.open?'本だなの 本を みどり・赤・青の じゅんに かぞえて、きんこへ。':'かがみを タップして、うつった とけいを 見よう。ドアの とけいを それと おなじ かたちに すれば いいよ。'},
{name:'3つの へや',sub:'よるの 本の へや・キッチン・花の へや',ac:'#8fd07a',rooms:[['s2a','本の へや'],['s2b','キッチン'],['s2c','花の へや']],
 init(){v={v:[R(3,7),R(2,7),R(3,8),R(3,7)]};f={}},intro:'3つの へやを いったり きたりして、本の へやの 出口の かぎを あけよう。',
 bag:()=>[f.match&&!f.key&&'match',f.ice&&'ice',f.key&&!f.can&&'ikey',f.can&&!f.bloom&&(f.water?'water':'can')],
 act:{
 sofa(){if(f.match)return say('もう なにも ない。');give('match','match','クッションの下に マッチがあった！')},
 fridge(){f.fopen=1;if(f.ice||f.key)return say('ぎゅうにゅうと くだものしか ない。');give('ice','ice','こおりの かたまりを 見つけた。中で なにか ひかっている…')},
 stove(){if(f.ice&&!f.key){if(!f.match){snd('no');return say('火をつけるものがない。')}f.flame=1;f.ice=0;f.key=1;show('ikey');later(4500,()=>f.flame=0);return say('マッチで火をつけた。こおりがとけて かぎが出てきた！')}say('ふつうの こんろだ。')},
 box(){if(f.can)return say('空っぽだ。');if(!f.key){snd('no');return say('どうぐばこには かぎがかかっている。')}snd('open');give('can','can','中に じょうろ！ でも水が入っていない。')},
 tap(){if(f.can&&!f.water&&!f.bloom){f.water=1;f.run=1;later(2500,()=>f.run=0);show('water');snd('water');return say('じょうろに 水を入れた。')}say('水が ぽたぽた おちている。')},
 pot(){if(f.water){f.water=0;f.bloom=1;snd('item')}if(f.bloom)return say('わあ、花が さいた！ <b>花は ぜんぶで いくつ</b> さいている？');say('小さな めが 出ている。のどが かわいて いそうだ。')},
 cup(){say('きれいな おさらが ならんでいる。ぜんぶで なんまい？')},
 clock(){say(`とけいは ちょうど ${v.v[2]-2}じを さしている。`)},
 note(){say('はりがみ：<br><b>「本の へやの とけいは 2じかん おくれている」</b>')},
 sw(){f.dark=!f.dark;snd('click');say(f.dark?'でんきを けした。まっくらだ。どこかで なにかが ひかるかも？':'でんきを つけた。')},
 sky(){say(f.dark?'くらやみの 中、ほしが ひかっている！ いくつ ある？':'まどの そとは よく見えない。へやの あかりが まぶしい せいかな。')},
 paint(){say('<b>ほし → 花 → とけい → おさら</b><br>ほし・花・おさらは いくつ あるか かぞえる。とけいは なんじか 見る。')},
 door(){pad(4,'かぎが かかっている。4つの すうじは？','door')}},
 code:()=>''+v.v[3]+v.v[0]+v.v[2]+v.v[1],
 hint:()=>!f.match?'本の へやの ソファ、クッションの 下に なにか ある？':!f.ice&&!f.key?'キッチンの れいぞうこを あけて みよう。':!f.key?'こおりは こんろの火で とかせそうだ。':!f.can?'かぎは 花の へやの どうぐばこに あいそうだ。':!f.water&&!f.bloom?'じょうろに キッチンの じゃぐちで 水を 入れよう。':!f.bloom?'花の へやの 小さな めに 水を あげよう。':'ドアの ばんごうは、ほしの かず → 花の かず → ほんとうの じこく → おさらの かず。ほしは でんきを けすと 花の へやの 上に 見える。とけいは 2じかん たそう。'},
{name:'うみの きち',sub:'まっくらに なった うみの そこ',ac:'#5fd6e0',rooms:[['s3a','うんてんしつ'],['s3b','きかいしつ'],['s3c','じっけんしつ']],
 init(){v={h:[1,2,3].map(a=>[Math.random(),a]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),fish:R(3,8),jel:R(2,6),box:R(2,6),g:R(1,8)};f={seq:[],turn:[0,0,0]}},intro:'うみの きちの でんきが きえた！ でんきを なおして だっしゅつ しよう。',
 bag:()=>[f.got&&!f.power&&'fuse',f.card&&'card'],
 act:{
 locker(){if(f.got)return say('からっぽだ。');give('got','fuse','ロッカーの中に ヒューズがあった！')},
 panel(){if(f.power)return say('でんきは ちゃんと ついている。');if(!f.got){snd('no');return say('でんきの はこの ヒューズが 1本 ぬけている。')}f.power=1;snd('open');say('ヒューズを 入れた。きちに あかりが もどった！')},
 tanks(){say(f.power?'3つの タンクだ。水の たかさが ちがう。':'くらくて いろが よく見えない…')},
 valve(i){if(!f.power)return say('くらくて バルブの いろが わからない。');if(f.card)return say('もう あいている。');f.turn[i]++;snd('click');f.seq.push(i);const ok=[0,1,2].sort((a,b)=>v.h[a]-v.h[b]);
  if(f.seq.some((x,k)=>x!==ok[k])){f.seq=[];later(500,()=>{f.turn=[0,0,0];snd('no')});return say('プシュー… もとに もどった。じゅんばんが ちがうようだ。')}
  if(f.seq.length<3)return say(['赤い','青い','きいろい'][i]+' バルブを まわした。カチッ。');give('card','card','パイプの 中から カードキーが おちてきた！')},
 v0(){this.valve(0)},v1(){this.valve(1)},v2(){this.valve(2)},
 memo(){say('メモ：<br><b>「水の すくない タンクから じゅんに あけよ」</b>')},
 safe(){if(!f.card){snd('no');return say('カードを 入れる 口が ある。')}if(!f.sopen)snd('open');f.sopen=1;say('ノートが 入っていた。<br><b>「とびらの ばんごうは はこ → さかな → メーター → クラゲ」</b>')},
 window(){say(f.power?'まどの そとを さかなが およいでいる。なんびき いる？':'まっくらな うみだ。')},
 jelly(){say(f.power?'クラゲが ふわふわ している。なんびき いる？':'なにか ういているが、くらくて 見えない。')},
 gauge(){say('メーターの はりは いくつを さしているかな？')},
 crate(){say('にもつの はこが つんである。なんこ ある？')},
 door(){if(!f.power){snd('no');return say('でんきが なくて ばんごうが おせない。')}pad(4,'4つの すうじを 入れよう。','door')}},
 code:()=>''+v.box+v.fish+v.g+v.jel,
 hint:()=>!f.got?'じっけんしつの ロッカーを あけて みよう。':!f.power?'ヒューズは きかいしつの でんきの はこに 入れよう。':!f.card?'じっけんしつの タンクを 見て、水の すくない いろから きかいしつの バルブを まわそう。':!f.sopen?'カードキーは うんてんしつの きんこに つかえそうだ。':'はこと メーターは きかいしつ、さかなは うんてんしつの まど、クラゲは じっけんしつ。じゅんばんに かぞえよう。'}];
const MEMO='中の メモ：<br><b>「ドアの とけいを、ほんとうの じこくに あわせよ」</b>';
/* ドアの とけい：数字をタップすると はりが動く */
let tp=12;
function timePad(h,m){tp=h;say(`<div>${m||'すうじを タップして、はりを あわせよう。'}</div><div class="dial"><span style="transform:rotate(${h*30}deg)"></span><em></em>${[...Array(12)].map((_,i)=>{const a=(i+1)*PI/6;return`<button data-t="${i+1}" aria-label="${i+1}じ" style="left:${50+Math.sin(a)*39}%;top:${50-Math.cos(a)*39}%"${i+1===h?' class="on"':''}>${i+1}</button>`}).join('')}</div><div class="ch one"><button data-ok="1">${h}じに する</button></div>`);layout()}
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!playing||st)return;if(b.dataset.t){snd('click');timePad(+b.dataset.t)}else if(b.dataset.ok){if(tp===v.t)win1();else{snd('no');timePad(tp,tp===12-v.t?'それは にせものの じこく。かがみの 中は なんじ？':'ちがうみたい。かがみの とけいを もういちど 見よう。')}}});
function press(k){if(!goal||!playing)return;snd('key');entry+=k;if(entry.length<padN)return pad(padN,padT,goal,1);
 if(entry!==STAGE[st].code(goal)){snd('no');return pad(padN,'ちがうようだ…',goal)}
 const g=goal;goal='';if(g==='box'){f.key=1;show('tkey');say('カチャッ！ <b>でんしゃの かぎ</b>を みつけた！<br>うんてんハンドルを タップして しゅっぱつだ！');bag();layout()}else if(g==='safe'){f.open=1;snd('open');say('カチャリ。きんこが あいた！ '+MEMO)}else win1()}
function win1(){f.out=1;playing=false;snd('open');if(st<3)say('かぎが あいた！');$('tools').hidden=true;const s=Math.round((performance.now()-t0)/1000);try{const b=JSON.parse(localStorage.escape3d||'{}');b[st]=Math.min(b[st]||1e9,s);localStorage.escape3d=JSON.stringify(b)}catch(e){}
 const Wt=st>2?3300:0;later(1700+Wt,()=>{if(fc)fc.go=1;whiteT=1;snd('clear')});later(3600+Wt,()=>{$('clear').querySelector('h2').textContent=STAGE[st].end||(st>2?'じけん かいけつ！':'だっしゅつ せいこう');$('hud').hidden=true;$('clear').hidden=false;$('ctime').textContent=`${STAGE[st].name}　${Math.floor(s/60)}ふん${s%60}びょう`;$('next').hidden=st>=STAGE.length-1;$('next').textContent=st<STAGE.length-1?`つぎは「${STAGE[st+1].name}」`:'';$(st<STAGE.length-1?'next':'again').focus()})}
let bagS='';
function bag(){const a=STAGE[st].bag().filter(Boolean).map(x=>Array.isArray(x)?x:[x,ITEM[x][0]]),s=JSON.stringify(a);if(s===bagS)return;bagS=s;const b=$('bag');b.replaceChildren(...a.map(([id,n])=>{const d=document.createElement('div'),c=document.createElement('canvas');c.width=c.height=160;c.getContext('2d').putImageData(icon(id),0,0);d.append(c,n);return d}));b.className=a.length?'':'none';layout()}
function touch(g){if(!playing)return;idle=0;const u=g.userData,near=!u.to||(fc&&fc.g.userData.id===u.to);goal='';snd('tap');focus(g);STAGE[st].act[near?u.id:u.to]();bag();layout()}

/* ===== 部屋の出し入れ ===== */
const pm=new T3.PMREMGenerator(ren);
function boxOf(g,out){out.makeEmpty();const b=new T3.Box3(),m=new T3.Matrix4();g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh&&!o.count)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){m.copy(o.matrixWorld);if(o.isInstancedMesh){const q=new T3.Matrix4();o.getMatrixAt(i,q);m.multiply(q)}out.union(b.copy(o.geometry.boundingBox).applyMatrix4(m))}})}
function load(i){
 if(room){room.rt.forEach(r=>r.dispose());room.env&&room.env.dispose();sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.shadow)o.shadow.dispose()})}
 at=i;sc=new T3.Scene();sc.background=new T3.Color('#000');room={up:[],an:[],gl:[],ob:[],rt:[],lit:()=>1,e:1,n:.2,tn:[1,1,1]};fc=null;goal='';sd=4242+st*100+i;
 BUILD[STAGE[st].rooms[i][0]]();sc.add(cam);
 /* しらべる場所のしるし */
 room.mk=G();sc.updateMatrixWorld(true);const bb=new T3.Box3();room.hit=[];
 room.ob.forEach(g=>{const u=g.userData;boxOf(g,bb);u.c=bb.getCenter(V());u.s=bb.getSize(V());const n=V(Math.sin(u.a),0,Math.cos(u.a)),d=Math.abs(n.x)>.5?u.s.x:u.s.z,y=u.fy??u.c.y;u.n=n;u.d=d;u.w=u.fw??(Math.abs(n.x)>.5?u.s.z:u.s.x);u.h=u.fh??(u.f0?1.1:u.s.y);u.p=V(u.c.x,y,u.c.z);const q=new T3.Mesh(new T3.BoxGeometry(u.s.x+.16,u.s.y+.16,u.s.z+.16));q.position.copy(u.c);q.visible=false;q.userData=u;q.g=g;q.updateMatrixWorld();room.hit.push(q);
  const s=new T3.Sprite(new T3.SpriteMaterial({map:PIC.ring(),transparent:true,depthTest:false,depthWrite:false}));s.position.copy(u.p).addScaledVector(n,d/2+.04);if(u.f&&u.id==='rug')s.position.y=.1;if(u.id==='sky')s.position.y=TOP-.15;if(u.my)s.position.y=u.my;s.scale.setScalar(.1);s.renderOrder=9;room.mk.add(s);
  const t=dyn(512,112,(x)=>{x.font='700 58px '+FM;const w=x.measureText(u.name).width+56;x.fillStyle='rgba(20,10,14,.85)';x.beginPath();x.roundRect?x.roundRect(256-w/2,6,w,100,50):x.rect(256-w/2,6,w,100);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(u.name,256,58)}),b=new T3.Sprite(new T3.SpriteMaterial({map:t,transparent:true,depthTest:false,depthWrite:false}));b.position.copy(s.position);b.position.y+=.17;b.scale.set(1.05,.23,1);b.renderOrder=10;room.mk.add(b);u.dot=s;u.lab=b});
 room.mk.traverse(o=>o.raycast=()=>{});
 /* 部屋そのものを映りこみに使う */
 room.bake=1;room.gl.forEach(q=>q(1));room.up.forEach(q=>q(0,1));room.mk.visible=false;const ch=cam.parent;sc.remove(cam);sc.position.y=-1.5;sc.updateMatrixWorld(true);ren.shadowMap.needsUpdate=true;let e=pm.fromScene(sc,.02,.1,40);sc.environment=e.texture;ren.shadowMap.needsUpdate=true;const e2=pm.fromScene(sc,.0,.1,40);sc.environment=e2.texture;e.dispose();room.env=e2;envI=envI||pm.fromScene(sc,.04,.1,40).texture;sc.position.y=0;sc.add(cam);room.mk.visible=true;room.bake=0;sc.updateMatrixWorld(true);
 room.ms=new Set();sc.traverse(o=>{if(o.material&&o.material.isMeshStandardMaterial)room.ms.add(o.material)});
 room.l=room.lit();room.app=-1;ren.shadowMap.needsUpdate=true;yaw=yT=0;pit=pT=-.06;
 const q=mFi.uniforms;q.e.value=room.e;q.tn.value.set(...room.tn);
 $('spots').replaceChildren(...room.ob.map(g=>{const b=document.createElement('button');b.textContent=g.userData.name;b.onclick=()=>touch(g);return b}));
 $('nav').querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-current',k===i));
}
function go(i,fn){if(fadeT===0)return;fadeT=0;const n=turnN;setTimeout(()=>{if(n!==turnN)return;load(i);fn&&fn();fadeT=1;clock.getDelta()},330)}
function begin(s,data){turnN++;st=s;const S=STAGE[s];if(data&&!(s===0&&!data.v.t)){f=data.f;v=data.v}else S.init();bagS='-';t0=performance.now()-(data?.ms||0);document.documentElement.style.setProperty('--ac',S.ac);$('name').textContent=S.name;idle=0;$('find').textContent=s>2?'虫めがね':'さがす';$('rd').hidden=!(s>2&&'speechSynthesis' in window);
 $('nav').innerHTML=S.rooms.length>1?S.rooms.map((r,i)=>`<button data-r="${i}">${r[1]}</button>`).join(''):'';
 fadeT=1;whiteT=0;showT=0;go(data?data.at:0,()=>{white=0;$('title').hidden=$('clear').hidden=true;$('hud').hidden=false;$('tools').hidden=false;playing=true;bag();say(S.intro);layout()})}
function title(){turnN++;playing=false;whiteT=0;showT=0;let b={};try{b=JSON.parse(localStorage.escape3d||'{}')}catch(e){}
 $('list').innerHTML=STAGE.map((s,i)=>`<button data-s="${i}"><span>${s.name}</span><small>${s.sub}</small><i>${b[i]?`クリア ${Math.floor(b[i]/60)}ふん${b[i]%60}びょう`:'あそぶ'}</i></button>`).join('');
 st=0;STAGE[0].init();fadeT=1;go(0,()=>{white=0;$('hud').hidden=$('clear').hidden=true;$('title').hidden=false;layout()})}

/* ===== カメラと操作 ===== */
let off=0,area=1;
function layout(){if($('hud').hidden){off=0;area=1}else{const a=$('top').getBoundingClientRect().bottom,b=$('bot').getBoundingClientRect().top;area=clamp((b-a)/VH,.3,1);off=(a+b)/2-VH/2}}
let offC=0;
function focus(g){if(g.userData.to)g=room.ob.find(o=>o.userData.id===g.userData.to);fc={g,go:0};$('back').hidden=false;const u=g.userData;if(u.dyn){fc.dyn=u.dyn;const q=u.dyn();fc.pos=V(...q[0]);fc.look=V(...q[1]);return}if(u.f){fc.pos=V(...u.f.slice(0,3));fc.look=V(...u.f.slice(3));return}
 const v2=Math.tan((cam.aspect<1?64:54)*PI/360),dv=u.h*1.18/(2*v2*area),dh=u.w*1.15/(2*v2*cam.aspect),D=clamp(Math.max(dv,dh)+u.d/2,.75,5.4);fc.look=u.p.clone();fc.pos=u.p.clone().addScaledVector(u.n,D);fc.pos.y=clamp(u.p.y+D*(u.up??.1),.5,2.75);fc.n=u.n;fc.pos.x=clamp(fc.pos.x,-H+.15,H-.15);fc.pos.z=clamp(fc.pos.z,-H+.15,H-.15)}
function unfocus(){if(!fc)return;const d=fc.look.clone().sub(fc.pos);if(!fc.g.userData.f)yT=yaw=Math.atan2(-d.x,-d.z);pT=pit=-.06;fc=null;goal='';$('back').hidden=true}
let fovC=64;const qT=new T3.Quaternion(),mT=new T3.Matrix4(),eT=new T3.Euler(0,0,0,'YXZ'),pV=V(),UP=V(0,1,0);let first=true;
function camera(dt,t){
 {const F=fc&&!fc.go&&fc.g.userData.fov||(cam.aspect<1?64:54);fovC=first?F:fovC+(F-fovC)*Math.min(1,dt*5);cam.fov=fovC}
 if(fc){if(fc.dyn){const q=fc.dyn();fc.pos.set(...q[0]);fc.look.set(...q[1])}pV.copy(fc.pos);const l=fc.look.clone();if(fc.go){pV.copy(fc.look).addScaledVector(fc.g.userData.n,-.2);pV.y=1.5;l.copy(pV).addScaledVector(fc.g.userData.n,-3)}mT.lookAt(pV,l,UP);qT.setFromRotationMatrix(mT)}
 else{if(!playing&&!calm&&!$('title').hidden)yT=Math.sin(t*.12)*.55;yaw+=(yT-yaw)*Math.min(1,dt*9);pit+=(pT-pit)*Math.min(1,dt*9);eT.set(pit,yaw,0);qT.setFromEuler(eT);pV.set(Math.sin(yaw)*1.75,1.62+(calm?0:Math.sin(t*.9)*.008),Math.cos(yaw)*1.75)}
 const k=first?1:1-Math.exp(-dt*(fc?fc.go?1.6:4.2:7));cam.position.lerp(pV,k);cam.quaternion.slerp(qT,k);first=false;offC+=(off-offC)*Math.min(1,dt*8);cam.setViewOffset(VW,VH,0,-offC,VW,VH)}
const ray=new T3.Raycaster(),hud=$('c');let dn=null;
hud.addEventListener('pointerdown',e=>{try{hud.setPointerCapture(e.pointerId)}catch(_){}dn={x:e.clientX,y:e.clientY,m:0,id:e.pointerId}});
hud.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id||!playing)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.m+=Math.abs(dx)+Math.abs(dy);dn.x=e.clientX;dn.y=e.clientY;if(dn.m<10)return;if(fc)unfocus();yT+=dx*.0062;pT=clamp(pT+dy*.004,-.75,.95)});
hud.addEventListener('pointercancel',()=>dn=null);
hud.addEventListener('pointerup',e=>{const p=dn;dn=null;if(!p||p.m>=10||!playing)return;const g=pick(e.clientX,e.clientY);if(g)touch(g);else if(fc){unfocus();layout()}});
function pick(x,y){ray.setFromCamera({x:x/VW*2-1,y:1-y/VH*2},cam);const up=o=>{while(o&&!o.userData.id)o=o.parent;return o};
 const cgv=cg.visible;const h=ray.intersectObjects(sc.children.filter(o=>o!==cam),true).filter(a=>a.object.visible&&!(a.object.material.transparent&&!up(a.object)));let g=h[0]&&up(h[0].object);if(g)return g;const b=ray.intersectObjects(room.hit).filter(a=>!h[0]||a.distance<h[0].distance+.1).sort((a,b)=>a.object.userData.s.length()-b.object.userData.s.length())[0];return b&&b.object.g}
const turn=d=>{unfocus();yT+=d};
$('lf').onclick=()=>turn(PI/4);$('rt').onclick=()=>turn(-PI/4);$('back').onclick=()=>{unfocus();say('ほかの ところも しらべて みよう。');layout()};
$('find').onclick=()=>{unfocus();findT=6;idle=0;say(st>2?'虫めがねで みると… <b>足あとが ひかっている！</b><br>なまえの ある ところを しらべよう。':'しらべられる ところに 名まえが 出ているよ。見まわして みよう。');layout()};
$('hint').onclick=()=>{goal='';idle=0;say((st>2?'':'ヒント：')+STAGE[st].hint());layout()};
$('menu').onclick=title;$('home').onclick=title;$('again').onclick=()=>begin(st);$('next').onclick=()=>begin(st+1);
$('snd').onclick=e=>{mute=!mute;e.currentTarget.textContent=mute?'音なし':'音あり';e.currentTarget.setAttribute('aria-pressed',!mute)};
$('list').onclick=e=>{const b=e.target.closest('[data-s]');if(b){snd('tap');begin(+b.dataset.s)}};
$('nav').onclick=e=>{const b=e.target.closest('[data-r]');if(!b||!playing||+b.dataset.r===at)return;const i=+b.dataset.r;idle=0;snd('tap');if(f.seq&&f.seq.length<3){f.seq=[];f.turn=[0,0,0]}f.fopen=0;$('back').hidden=true;go(i,()=>{say(STAGE[st].rooms[i][1]+'に きた。');layout()})};
$('panel').onclick=e=>{const b=e.target.closest('[data-k]');if(b)press(b.dataset.k)};
addEventListener('keydown',e=>{if(!playing)return;if(e.key==='ArrowLeft')turn(PI/8);else if(e.key==='ArrowRight')turn(-PI/8);else if(e.key==='Escape')$('back').click();else if(/^\d$/.test(e.key))press(e.key)});
addEventListener('resize',()=>size());

/* ===== 毎フレーム ===== */
let slow=0,fr=0,ft=0;
function tick(dt,t){
 fade+=(fadeT-fade)*Math.min(1,dt*(fadeT?4:14));white+=(whiteT-white)*Math.min(1,dt*(whiteT?1.9:5));mFi.uniforms.fd.value=fade;mFi.uniforms.wh.value=white*white;
 const L1=room.lit();room.l+=(L1-room.l)*Math.min(1,dt*5);if(Math.abs(L1-room.l)<.002)room.l=L1;const k=room.l;if(room.app!==k){room.gl.forEach(q=>q(k));room.app=k;room.ms.forEach(m=>m.envMapIntensity=mix(room.n,1,k))}
 room.up.forEach(q=>q(dt,t));sc.traverse(o=>{if(o.isPointLight&&o.base!==undefined)o.intensity=o.base*o.fl});
 room.an.forEach(a=>{const g=a.tg();if(a.v!==g){a.v+=(g-a.v)*Math.min(1,dt*a.k);if(Math.abs(g-a.v)<.002)a.v=g;a.ap(a.v);ren.shadowMap.needsUpdate=true}});
 findT=Math.max(0,findT-dt);room.ob.forEach(g=>{const u=g.userData,vis=playing&&!fc&&!u.nm&&cam.position.distanceTo(u.dot.position)>1.3;u.dot.visible=vis;u.dot.material.opacity=(findT?.95:.34+.16*Math.sin(t*2.4));u.lab.visible=vis&&findT>0});
 tick4(dt,t);
 if(showT>0){showT-=dt;const a=2.6-showT,s=Math.min(1,a*3.5)*Math.min(1,Math.max(0,showT)*4);cg.visible=true;cg.scale.setScalar(Math.max(.001,s*.55));cg.rotation.y=calm?-.4:a*2.4-.6;cg.rotation.x=.15;cg.position.y=-offC/VH*.77;cl.intensity=s*1.1}else{cg.visible=false;cl.intensity=0}
 camera(dt,t)}
function loop(){requestAnimationFrame(loop);if(document.hidden||!room)return;const raw=clock.getDelta(),dt=Math.min(.05,raw),t=clock.elapsedTime;tick(dt,t);frameOut(t);
 /* 重い端末では解像度を自動で下げる */
 if(raw<.5&&fadeT===1){ft+=raw;if(++fr===50){const a=ft/fr;if(a>.03&&pr>1){pr=Math.max(1,pr-.35);size()}fr=0;ft=0}}}
function boot(d){size();d=d&&d.playing?d:null;const run=()=>{if(d)begin(d.st,d);else title();setTimeout(()=>{$('load').style.opacity=0;$('load').style.pointerEvents='none'},500);loop()};fadeT=1;let r=0;const o=()=>{if(!r){r=1;run()}};(document.fonts?Promise.all([document.fonts.load('700 40px "Kaisei Decol"','あ本見'),document.fonts.load('700 40px "Zen Maru Gothic"','あ本見')]):Promise.resolve()).then(o,o);setTimeout(o,2500)}

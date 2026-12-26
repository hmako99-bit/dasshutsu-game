/* ===== ステージ4：たんていくんと 電車きち ===== */
const pick1=a=>a[R(0,a.length-1)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const fit=(w,h)=>{const q=Math.tan((cam.aspect<1?64:54)*PI/360);return Math.max(h/(2*q*area),w/(2*q*cam.aspect))};
const SC=['あか','あお'],SCc=['#e0322e','#2468e0'],FT=['まる','さんかく'],FD=['さかな','りんご'],AN=['ねこ','うさぎ','くま','ペンギン'];
function gen4(h){const q=h?pick1([[3,3],[5,5],[20,-2],[18,-3],[4,3]]):pick1([[2,2],[1,2],[4,2],[10,2]]);
 const rows=[...Array(5)].map((_,r)=>{const ok=q[0]+q[1]*r,o=new Set();while(o.size<2){const x=ok+pick1([-3,-2,-1,1,2,3]);if(x>0&&x!==ok&&x!==ok+q[1]&&x!==ok-q[1])o.add(x)}return shuf([ok,...o])});
 const j=h?[0,1,2].map(()=>{const t=R(11,18);return{t,a:R(Math.max(2,t-9),9)}}):shuf([2,3,4,5,6,7,8]).slice(0,3).map(a=>({t:10,a}));
 let w;if(h){w=shuf([5,7,8,9,11,12,13,14,15,16,17]).slice(0,4).map(n=>{const b=R(2,Math.min(8,n-1));return Math.random()<.5&&n+b<=20?[n,`${n+b}-${b}`]:[n,`${n-b}+${b}`]})}else w=shuf([...Array(20)].map((_,i)=>i+1)).slice(0,4).map(n=>[n,''+n]);
 const c=[R(0,1),R(0,1),R(0,1)],s=shuf([c,...[0,1,2].map(k=>c.map((x,i)=>i===k?1-x:x))]);
 const a=R(4,9),b=R(Math.max(2,11-a),9);
 return{q,rows,j,w,c,s,cu:s.indexOf(c),code:h?a+b:R(10,19),neon:h?`${a}+${b}`:null}}

/* 登場人物 */
const nr=g=>{g.traverse(o=>o.raycast=()=>{});return g};
function limb(g,x,y,z,l,r,m,end){const p=G(g,x,y,z);put(p,new T3.CapsuleGeometry(r,l,6,14),m,0,-l/2,0);if(end)end(p,-l-r*.6);return p}
function tantei(par){const g=G(par),sk=P('#f3c5a0',.6),jk=P('#3f6b4f',.75,0,{t:'cloth',b:.001}),ht=P('#9a6a3c',.8,0,{t:'cloth',b:.001}),hr=P('#2a1a14',.7),pn=P('#33405c',.8);
 const b=G(g,0,.42,0);put(b,new T3.CapsuleGeometry(.115,.16,8,20),jk,0,.09,0);for(let i=0;i<3;i++)sp(b,.012,BR(),0,.02+i*.07,.117);const sf=to(b,.085,.034,P('#f08a24',.8),0,.235,0);sf.rotation.x=PI/2;bx(b,.055,.16,.025,P('#f08a24',.8),.05,.14,.115,.01);
 const h=G(b,0,.39,0);sp(h,.16,sk,0,0,0,1,.95,.95);sp(h,.166,hr,0,.02,-.022,1.02,1,.98);for(const s of[-1,1]){sp(h,.02,P('#1a1210',.15),s*.058,-.005,.146,1,1.35,.6);sp(h,.006,P('#ffffff',.1),s*.058+.007,.008,.158);sp(h,.022,P('#f0957f',.8),s*.1,-.05,.12,1,.6,.4);sp(h,.03,sk,s*.158,-.01,0,.6,1,.8)}const mo=to(h,.028,.006,P('#8a3a30',.6),0,-.045,.146,PI);mo.rotation.z=PI;
 const cap=put(h,new T3.SphereGeometry(.18,28,14,0,PI*2,0,PI/2),ht,0,.045,-.005);cap.scale.y=.85;for(const s of[-1,1]){const br=sp(h,.11,ht,0,.05,s*.15,1.15,.13,.85);br.rotation.x=s*.22;const fl=sp(h,.07,ht,s*.145,.105,0,.35,1,.9)}sp(h,.025,P('#f08a24',.8),0,.205,0);
 const hand=(p,y)=>sp(p,.034,sk,0,y,0),shoe=(p,y)=>bx(p,.075,.055,.13,P('#e8e2d4',.6),0,y,.025,.022,2);
 return{g,b,h,al:limb(b,-.135,.2,0,.2,.036,jk,hand),ar:limb(b,.135,.2,0,.2,.036,jk,hand),ll:limb(g,-.06,.36,0,.22,.045,pn,shoe),lr:limb(g,.06,.36,0,.22,.045,pn,shoe)}}
function fishy(g,x,y,z,s=1){const q=G(g,x,y,z),m=P('#5aa7d8',.25,.3);q.scale.setScalar(s);sp(q,.1,m,0,0,0,1.35,.75,.4);const t=put(q,new T3.ConeGeometry(.07,.1,3),m,-.16,0,0);t.rotation.z=-PI/2;t.scale.z=.3;sp(q,.017,P('#ffffff',.2),.08,.02,.035);sp(q,.01,P('#111111',.2),.085,.02,.048);return q}
function appley(g,x,y,z,s=1){const q=G(g,x,y,z);q.scale.setScalar(s);sp(q,.09,P('#e02c2c',.2),0,0,0,1.05,.95,1.05);cy(q,.006,.008,.05,P('#5a3a1c',.8),0,.1,0,8);const l=sp(q,.03,P('#4fae4a',.5),.03,.11,0,1.3,.3,.7);l.rotation.z=.4;return q}
function animal(par,k,a,sign){const g=G(par),fur=P(['#f0a24a','#f4efe8','#8a5a38','#26375c'][k],.85),be=P(['#fff0dc','#ffffff','#d9b48c','#ffffff'][k],.85),bk=P('#161212',.2);
 const bd=sp(g,.2,fur,0,.33,0,1,1.3,.9);sp(g,.15,be,0,.31,.062,1,1.35,.9);const h=G(g,0,.73,0);sp(h,.2,fur,0,0,0,1.08,.95,.95);
 if(k===3)sp(h,.155,be,0,-.03,.065,1.1,.95,.85);else sp(h,.085,be,0,-.055,.15,1.15,.75,.8);
 for(const s of[-1,1]){sp(h,.026,bk,s*.078,.02,k===3?.187:.178,1,1.35,.5);sp(h,.008,P('#ffffff',.1),s*.078+.009,.036,.198);
  if(k===0){const e=put(h,new T3.ConeGeometry(.075,.13,4),fur,s*.125,.18,0);e.rotation.z=-s*.25;for(const y of[-.03,-.065]){const w=cy(h,.003,.003,.13,P('#ffffff',.5),s*.15,y,.15,6);w.rotation.z=PI/2+s*(y+.05)*3}}
  if(k===1){const e=sp(h,.055,fur,s*.085,.29,0,.8,2.7,.5);e.rotation.z=-s*.14;sp(h,.035,P('#f5a9b5',.8),s*.087,.29,.02,.8,3,.4).rotation.z=-s*.14}
  if(k===2){sp(h,.065,fur,s*.155,.155,0,1,1,.6);sp(h,.04,be,s*.155,.155,.025,1,1,.5)}
  const ar=sp(g,.055,fur,s*.2,.4,.07,.8,1.9,.8);ar.rotation.z=s*.5;ar.rotation.x=-.6;sp(g,.075,k===3?P('#f0a020',.6):fur,s*.095,.04,.06,1,.5,1.35)}
 if(k===3){const b=put(h,new T3.ConeGeometry(.045,.09,4),P('#f0a020',.5),0,-.03,.23);b.rotation.x=PI/2;b.scale.z=.6}else sp(h,.024,P(k===1?'#f08a9a':'#2a1a18',.3),0,-.025,.215,1.2,.8,.7);
 const cm=P('#1f3f6b',.6);cy(h,.13,.125,.075,cm,0,.185,0);const cp=cy(h,.17,.14,.045,cm,0,.235,0);sp(h,.13,cm,0,.17,.075,1.05,.12,1);sp(h,.022,BR(),0,.19,.13);
 const sm=P(SCc[a[0]],.8,0,{t:'cloth',b:.0015}),s=to(g,.135,.048,sm,0,.545,.0);s.rotation.x=PI/2;bx(g,.085,.23,.04,sm,.09,.42,.185,.015,2);
 (a[2]?appley:fishy)(g,-.17,.42,.24,1.05);
 if(sign){const q=G(g,0,0,.5);bx(q,.4,.36,.03,W('#8a5a34'),0,.2,0);const t=pl(q,.35,.31,PM(img('shoe'+a[1],350,310,(x)=>{x.fillStyle='#fff8e6';x.fillRect(0,0,350,310);x.fillStyle='#3a2a20';x.font='700 44px '+FM;x.textAlign='center';x.fillText('くつの うら',175,60);x.fillStyle='#6a4a34';mark(x,175,185,85,a[1])})),0,.2,.018);q.rotation.x=-.25}
 on((d,t)=>{if(!calm){h.rotation.z=Math.sin(t*1.3+k*2)*.05;h.rotation.y=Math.sin(t*.7+k)*.12;bd.scale.y=1.3+Math.sin(t*2+k)*.02}});return{g,h}}
function mark(x,X,Y,r,k){x.beginPath();if(k){x.moveTo(X,Y-r);x.lineTo(X+r,Y+r*.8);x.lineTo(X-r,Y+r*.8);x.closePath()}else x.arc(X,Y,r,0,7);x.fill()}
const plate=(t,bg='#ffffff',fg='#22182a',w=256,h=256,fs=150,round)=>dyn(w,h,x=>{x.fillStyle=bg;if(round){x.beginPath();x.arc(w/2,h/2,w/2,0,7);x.fill()}else x.fillRect(0,0,w,h);x.fillStyle=fg;x.font=`700 ${fs}px ${FM}`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+fs*.04)});
/* 虫めがねで見える足あと */
function trail(pts){const m=new T3.MeshBasicMaterial({map:img('paw',128,128,x=>{x.fillStyle='#fff';x.beginPath();x.ellipse(64,82,30,25,0,0,7);x.fill();for(const[a,b]of[[28,50],[50,28],[78,28],[100,50]]){x.beginPath();x.ellipse(a,b,11,14,0,0,7);x.fill()}}),color:new T3.Color('#7dfff0').multiplyScalar(2.2),transparent:true,opacity:0,depthWrite:false});const c=new T3.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1]))),n=9;for(let i=0;i<n;i++){const p=c.getPoint(i/(n-1)),q=c.getTangent(i/(n-1)),o=pl(sc,.24,.24,m,p.x+q.z*(i%2?.1:-.1),.03,p.z-q.x*(i%2?.1:-.1));o.rotation.set(-PI/2,0,Math.atan2(-q.x,-q.z));o.renderOrder=2;o.raycast=()=>{}}on((d,t)=>m.opacity+=((findT>0?.75+.25*Math.sin(t*5):0)-m.opacity)*Math.min(1,d*5))}
const lamp4=(x,z,c)=>{const g=G(sc,x,0,z);cy(g,.012,.012,.5,DK(),0,TOP-.25,0,8);la(g,[[.3,0],[.27,.07],[.09,.17],[.05,.24]],P(c,.3,.3,{d:1}),0,TOP-.72,0);sp(g,.075,glow('#fff0d0',6),0,TOP-.68,0)};
const HX=[-.62,0,.62],HY=r=>1.02+r*.46,okc=r=>v.rows[r].indexOf(v.q[0]+v.q[1]*r);

Object.assign(BUILD,{
s4a(){
 shell({wall:P('#f3ead8',.7,0,{t:'plaster',b:.002}),floor:P('#b98a5c',.4,0,{t:'plank',b:.003}),ceil:P('#dfe4e6',.9,0,{t:'plaster'}),trim:P('#3d4a55',.5)});room.e=.95;
 for(const x of[-1.7,1.7])lamp4(x,-.2,'#f2b632');light('#fff0dc',34,34,0,2.5,.3,{s:1});light('#fff4e6',9,9,0,1.6,1.4);
 for(let k=0;k<3;k++){const m=P(['#2b6fb8','#2560a4','#2b6fb8'][k],.7,0,{t:'cloth',b:.002});bx(sc,2.3,.22,1.7,m,-2.33+k*2.33,.11,-2.6,.07,3)}
 let g=obj('wall','ボルダリングの かべ',0,0,0,{fy:1.7,dyn:()=>{const y=clamp(HY(Math.min(f.cl||0,4))+.12,1.3,2.55),D=clamp(fit(f.cl?1.8:2.3,1.55),2.2,4.6);return[[.0,y-.12,-H+.3+D],[0,y,-H+.1]]}});
 /* 三角パネルのかべ */
 {const cs=['#ef7b45','#f4c95d','#3aa6a0','#f7f0e0','#e05a5a','#2f5d8a'];for(let i=0;i<7;i++)for(let r=0;r<3;r++)for(const s of[0,1]){const x0=-H+i,y0=.2+r*1.05,sh=new T3.Shape(),fl=(i+r)%2,q=fl?(s?[[0,0],[1,0],[1,1.05]]:[[0,0],[1,1.05],[0,1.05]]):(s?[[0,0],[1,0],[0,1.05]]:[[1,0],[1,1.05],[0,1.05]]);q.forEach((p,k)=>sh[k?'lineTo':'moveTo'](x0+p[0]*.992+.004,y0+p[1]*.992));const e=put(g,new T3.ExtrudeGeometry(sh,{depth:.1,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),P(cs[(i*2+r*3+s*2)%6],.75,0),0,0,0);e.position.z=-.02+((i+r+s)%3)*.012}}
 const hold=(p,x,y,z,s,c,k)=>{const ge=new T3.IcosahedronGeometry(.12,3),a=ge.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i),Z=a.getZ(i),w=1+.16*Math.sin(X*31+k)+.12*Math.cos(Y*27+k*2)+.1*Math.sin(Z*22+k);a.setXYZ(i,X*w*1.2,Y*w*.95,Z*w*.85)}ge.computeVertexNormals();const o=put(p,ge,P(c,.72),x,y,z);o.scale.setScalar(s);return o};
 const hc=['#8b3fc0','#1f9a5a','#d8307a','#1c78d0','#e2461f'];sd=77;
 v.rows.forEach((row,r)=>row.forEach((n,c)=>{const o=obj('h'+r+c,n+'の ホールド',0,HX[c]+((r*7+c*5)%3-1)*.05,.08,{to:'wall',nm:1});hold(o,0,HY(r),.07,1.28,hc[(r+c*2)%5],r*3+c);const t=put(o,new T3.CircleGeometry(.115,32),new T3.MeshStandardMaterial({map:plate(n,'#fffdf5','#22182a',256,256,150,1),roughness:.6,transparent:true}),0,HY(r)+.01,.25);t.castShadow=false}));
 for(let i=0;i<20;i++){const x=(i%2?1:-1)*rr(1.25,3.3);hold(g,x,rr(.5,3.1),.12,rr(.5,.95),hc[i%5],i)}
 /* てっぺん */
 bx(g,1.7,.05,.36,W('#8a5a34'),0,3.19,.25,.01);const bl=la(g,[[0,.14],[.03,.13],[.05,.06],[.09,0],[.085,0],[0,.03]],BR(),.55,3.03,.42);
 const k=tantei(g),HP=r=>r<1?[-.98,.22,.5]:[HX[okc(r-1)]+(((r-1)*7+okc(r-1)*5)%3-1)*.05,HY(r-1)-.86,.3];nr(k.g);k.g.rotation.y=PI;let cur=0;
 an(()=>f.cl||0,q=>{const a=Math.floor(q),b=Math.min(5,Math.ceil(q)),t=q-a,A=HP(a),B=HP(b);k.g.position.set(mix(A[0],B[0],t),mix(A[1],B[1],t),mix(A[2],B[2],t));const u=Math.min(1,q),sw=Math.sin(q*PI);k.al.rotation.z=-u*(2.7-.5*sw);k.ar.rotation.z=u*(2.7+.0*sw)-u*.5*sw;k.ll.rotation.z=-u*(.35+.4*Math.abs(sw));k.lr.rotation.z=u*(.35+.2*Math.abs(sw));k.h.rotation.x=-.35*u-.1},3.2);
 on((d,t)=>{const s=room.slip>0?(room.slip-=d):0;k.b.rotation.z=s>0?Math.sin(s*28)*.22*s:0});
 /* まわり */
 g=at0(L);{win(g,1.5,1.4,1.5,2,PIC.sunset(),1.4,0,P('#f7f2e6',.4));bx(g,2.2,.07,.45,W('#b07a48'),-1.2,.48,.35,.02,2);for(const x of[-2.1,-.3])bx(g,.08,.45,.4,DK(),x,.23,.35);const s=G(g,-1.6,.52,.35);for(const q of[-.09,.09]){bx(s,.11,.07,.27,P('#e2461f',.5),q,.035,0,.03,2);bx(s,.1,.07,.11,P('#22242a',.6),q,.09,-.07,.03,2)}const c=la(g,[[0,0],[.09,0],[.1,.18],[.11,.19],[.09,.19],[.085,.03]],P('#3aa6a0',.9,0,{t:'cloth',d:1}),-.8,.52,.35);sp(g,.08,P('#ffffff',1),-.8,.66,.35,1,.5,1);blob(g,2.8,1.1,-1.2,.3)}
 g=at0(Rt);{pl(g,1.5,1.05,PM(img('post',900,630,(x,w,h)=>{x.fillStyle='#1f3a5c';x.fillRect(0,0,w,h);x.fillStyle='#f4c95d';x.beginPath();x.arc(690,190,95,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(60,630);x.lineTo(360,130);x.lineTo(660,630);x.fill();x.fillStyle='#8fb6d8';x.beginPath();x.moveTo(360,130);x.lineTo(660,630);x.lineTo(400,630);x.fill();x.fillStyle='#ef7b45';x.font='700 84px '+FM;x.fillText('のぼろう！',430,560)})),-1.3,1.95,.04);frame(g,1.5,1.05,-1.3,1.95,W('#8a5a34'),.05,.04);for(let i=0;i<4;i++){const y=.35+i*.5;bx(g,1.5,.05,.35,W('#b07a48'),1.4,y,.2);for(let q=0;q<3;q++){const c=hc[(i+q)%5];hold(g,.95+q*.45,y+.13,.2,.85,c,i*3+q)}}for(const x of[.65,2.15])bx(g,.05,2,.35,DK(),x,1,.2);blob(g,2,1,1.4,.2)}
 g=at0(Bk);{for(const s of[-1,1]){pot(G(g,s*2.7,0,.5),.24,.38,P('#3aa6a0',.4),0,0,0);bush(g,s*2.7,.33,.5,20,1,'#2f8a45',{w:.12,t:.12,d:1.1})}bx(g,2.4,1.5,.05,P('#2a4a40',.9),0,1.8,.03);frame(g,2.4,1.5,0,1.8,W('#8a5a34'),.06,.04);pl(g,2.3,1.4,PM(img('case',1150,700,(x,w,h)=>{x.fillStyle='#2a4a40';x.fillRect(0,0,w,h);x.fillStyle='#fff8e0';x.textAlign='center';x.font='700 74px '+FM;x.fillText('きえた さいしゅうでんしゃの かぎ',w/2,120);x.font='700 60px '+FM;x.fillStyle='#ffd766';x.fillText('はんにんを みつけよう！',w/2,220);['けいと','くつあと','たべもの'].forEach((s,i)=>{x.strokeStyle='#fff8e0';x.lineWidth=6;x.setLineDash([18,12]);x.strokeRect(100+i*335,290,280,240);x.setLineDash([]);x.fillStyle='#fff8e0';x.font='700 120px '+FM;x.fillText('？',240+i*335,450);x.font='700 52px '+FM;x.fillText(s,240+i*335,610)})}),.9),0,1.8,.06)}
 trail([[0,1.6],[.5,.6],[-.3,-.4],[0,-1.5]]);dust(50,'#fff2da')},

s4b(){
 const art=img('graf',2048,980,(x,w,h)=>{x.fillStyle='#2b2f5a';x.fillRect(0,0,w,h);const c=['#ff5a5f','#ffc93c','#2ec4b6','#ff8fab','#5b8def','#9b5de5'];for(let i=0;i<34;i++){x.fillStyle=c[i%6];x.globalAlpha=.9;x.beginPath();const X=rnd()*w,Y=rnd()*h,r=rr(60,210);if(i%3)x.arc(X,Y,r,0,7);else for(let k=0;k<10;k++){const a=k*PI/5,q=k%2?r*.5:r;x.lineTo(X+Math.cos(a)*q,Y+Math.sin(a)*q)}x.fill()}x.globalAlpha=1;x.lineCap='round';for(let i=0;i<12;i++){x.strokeStyle=c[(i*5+1)%6];x.lineWidth=rr(12,36);x.beginPath();let X=rnd()*w,Y=rnd()*h;x.moveTo(X,Y);x.bezierCurveTo(X+300,Y-250,X+200,Y+300,X+560,Y+rr(-90,90));x.stroke()}x.font='700 330px '+FM;x.textAlign='center';x.lineJoin='round';x.strokeStyle='#17183a';x.lineWidth=56;x.strokeText('JUMP!',w/2,430);x.strokeStyle='#fff';x.lineWidth=26;x.strokeText('JUMP!',w/2,430);x.fillStyle='#ffc93c';x.fillText('JUMP!',w/2,430);speck(x,w,h,30000,.05,3)});
 shell({wall:P('#c9bfb2',.8,0,{t:'plaster',b:.004}),floor:P('#8f959c',.55,0,{t:'plaster',b:.004}),ceil:P('#5a6470',.8,0,{t:'metal',b:.006}),trim:P('#2b2f38',.5)});room.e=1.02;
 light('#fff0e0',34,34,0,2.5,.4,{s:1});light('#ffe9f4',9,9,0,1.6,1.4);for(const x of[-1.7,1.7])lamp4(x,.2,'#2ec4b6');
 const X=[-1.65,-.55,.55,1.65],YT=.62,Z=1.1;let sx=X[Math.min(3,f.sk||0)];
 let g=at0(0);pl(g,H*2,TOP-.1,PM(art,.8),0,TOP/2,.01);
 g=obj('track','ジャンプだい',0,0,0,{fy:1.2,dyn:()=>{const D=clamp(fit(2.1,1.75),2.6,4.4),x=clamp(sx+.35,-1.3,1.3);return[[x-.15,1.75,-H+Z+D],[x,1.05,-H+Z]]}});
 const wd=W('#d09a5c',.45),st=P('#ff5a5f',.45);X.forEach((x,i)=>{bx(g,.5,YT,.95,P(['#2f5d8a','#3aa6a0','#8b3fc0','#e0a020'][i],.6),x,YT/2,Z,.02);bx(g,.56,.05,1.0,wd,x,YT,Z,.012);for(const s of[-1,1])cy(g,.014,.014,1,ST(),x+s*.28,YT+.02,Z,10).rotation.x=PI/2;if(i){const s=pl(g,.36,.2,new T3.MeshStandardMaterial({map:plate('ぜんぶで '+v.j[i-1].t,'#fffdf5','#22182a',360,200,60),roughness:.6}),x,.49,Z+.486)}});
 {const s=new T3.Shape();s.moveTo(-.85,0);s.lineTo(0,0);s.absarc(0,.85,.85,-PI/2,-PI,true);s.lineTo(-.95,.85);s.lineTo(-.95,0);const e=put(g,new T3.ExtrudeGeometry(s,{depth:.95,bevelEnabled:false,curveSegments:24}),wd,X[0]-.28,YT-.02,Z-.475);bx(g,.95,YT,.95,P('#2f5d8a',.6),X[0]-.73,YT/2,Z)}
 {const n=230,im=new T3.InstancedMesh(rbox(.17,.17,.17,.03),P('#ffffff',.9),n),m=new T3.Matrix4(),e=new T3.Euler(),q=new T3.Quaternion();for(let i=0;i<n;i++){q.setFromEuler(e.set(rnd()*3,rnd()*3,rnd()*3));m.compose(V(rr(-1.5,2.6),rr(.05,.26),Z+rr(-.33,.33)),q,V(1,1,1));im.setMatrixAt(i,m);im.setColorAt(i,new T3.Color(['#5b8def','#2ec4b6','#ffc93c','#ff8fab'][i%4]))}im.frustumCulled=false;im.castShadow=im.receiveShadow=true;g.add(im);bx(g,4.3,.34,.05,P('#22262e',.7),.55,.17,Z+.47);bx(g,.05,.34,1,P('#22262e',.7),2.7,.17,Z)}
 {const q=G(g,X[3]+.12,YT+.02,Z-.3);cy(q,.012,.012,.75,ST(),0,.37,0,10);pl(q,.34,.22,P('#ff5a5f',.7,0,{d:1}),.17,.63,0);const w=pl(g,.2,.2,new T3.MeshBasicMaterial({map:img('fm'+v.c[1],128,128,x=>{x.fillStyle='#fff';mark(x,64,66,46,v.c[1])}),color:new T3.Color('#ff9a3a').multiplyScalar(1.8),transparent:true,depthWrite:false}),X[3]-.05,YT+.03,Z+.25);w.rotation.x=-PI/2;on(()=>w.visible=!!f.foot)}
 /* たんていくんとスケボー */
 const k=tantei(g),r=G(k.g,0,.04,0),dk=bx(r,.62,.025,.17,P('#e2461f',.4),0,.055,0,.012,2);for(const s of[-1,1]){const t=bx(r,.12,.02,.16,P('#e2461f',.4),s*.34,.075,0,.008);t.rotation.z=s*.35}const wh=G(r);for(const a of[-.2,.2])for(const b of[-.07,.07]){const w=cy(wh,.034,.034,.035,P('#fff2c8',.4),a,.018,b,18);w.rotation.x=PI/2}an(()=>f.wheel?1:0,q=>{wh.visible=q>.5;r.position.y=q>.5?.035:.0},9);
 nr(k.g);for(const l of[k.ll,k.lr,k.b])l.position.y+=.12;k.b.rotation.y=.6;k.h.rotation.y=.5;k.ll.position.x=-.12;k.lr.position.x=.12;k.ll.rotation.z=-.12;k.lr.rotation.z=.12;k.al.rotation.z=-1.1;k.ar.rotation.z=1.1;
 room.jump=(d)=>{const a=f.sk||0,x0=X[a],x1=X[a+1]+(d?Math.sign(d)*(.4+Math.min(Math.abs(d),6)*.035):0);room.j={t:0,x0,x1,ok:!d}};
 on((d,t)=>{const j=room.j;let y=YT+.02,x=X[Math.min(3,f.sk||0)],rz=0;if(j){j.t+=d;const p=j.t/1.25;if(p<.28){const q=p/.28;x=j.x0-.5*Math.sin(q*PI);y+=.18*Math.sin(q*PI);rz=-.35*Math.sin(q*PI)}else if(p<1){const q=(p-.28)/.72;x=mix(j.x0,j.x1,q);y+=.75*Math.sin(q*PI)-(j.ok?0:.42*q*q);rz=.3*Math.cos(q*PI)}else if(j.ok){x=j.x1;room.j=null;jumped(true)}else{x=j.x1;y=.22+.05*Math.sin(Math.min(1,(p-1)*2)*PI);rz=.5;if(!j.d){j.d=1;jumped(false)}if(p>2.1)room.j=null}ren.shadowMap.needsUpdate=true}sx+=(x-sx)*Math.min(1,d*3.5);k.g.position.set(x,y,Z);k.g.rotation.z=rz;k.al.rotation.z=-1.1+(j?-.7*Math.abs(Math.sin(j.t*4)):0);k.ar.rotation.z=1.1+(j?.7*Math.abs(Math.sin(j.t*4)):0)});
 /* まわり */
 const board=(p,x,y,z,c)=>{const q=G(p,x,y,z);bx(q,.2,.78,.025,P(c,.35),0,0,0,.012,2);for(const s of[-1,1])for(const e of[-1,1]){const w=cy(q,.032,.032,.035,P('#fff2c8',.4),s*.07,e*.24,.05,16);w.rotation.z=PI/2}};
 g=at0(L);['#ff5a5f','#ffc93c','#2ec4b6','#5b8def','#9b5de5'].forEach((c,i)=>board(g,-1.2+i*.6,2,.05,c));bx(g,3.2,.06,.1,W('#8a5a34'),0,1.5,.05);bx(g,2.4,.45,.5,P('#ffc93c',.6),0,.23,.35,.05,3);blob(g,3,1.2,0,.3);
 g=at0(Rt);{pl(g,2.2,1.2,glow('#ffffff',1.1,1.1,img('neon4',880,480,(x,w,h)=>{x.fillStyle='#14142a';x.fillRect(0,0,w,h);x.textAlign='center';x.lineWidth=9;x.font='700 150px '+FM;for(const[c,b]of[['#ff5aa8',40],['#ffd0e8',0]]){x.shadowColor=x.strokeStyle=c;x.shadowBlur=b;x.strokeText('SK8',w/2,210);}x.shadowColor=x.fillStyle='#5af0e0';x.shadowBlur=30;x.font='700 84px '+FM;x.fillText('スケボーひろば',w/2,370)})),0,2.05,.04);frame(g,2.2,1.2,0,2.05,DK(),.06,.04);for(const x of[-1.1,0,1.1]){const q=G(g,x,0,.5);put(q,new T3.ConeGeometry(.13,.45,24),P('#ff6a20',.5),0,.25,0);bx(q,.34,.04,.34,P('#ff6a20',.5),0,.02,0);cy(q,.075,.098,.08,P('#ffffff',.5),0,.24,0)}}
 g=at0(Bk);{for(const s of[-1,1]){const h=new T3.Shape();h.moveTo(0,0);h.lineTo(1.2,0);h.lineTo(1.2,1);h.quadraticCurveTo(1.1,.12,0,.02);const e=put(g,new T3.ExtrudeGeometry(h,{depth:1.1,bevelEnabled:false,curveSegments:20}),wd,s*1.9,0,.1);e.scale.x=s;}pl(g,1.7,1.1,PM(PIC.mount()),0,2,.04);frame(g,1.7,1.1,0,2,P('#ff5a5f',.5),.06,.04)}
 trail([[0,1.7],[-.7,.8],[.2,0],[-.4,-1]]);dust(40,'#ffe8f4')},

s4c(){
 shell({wall:P('#ffffff',.9,0,{t:'brick',b:.012}),floor:P('#9a958c',.65,0,{t:'stone',b:.012}),ceil:P('#48525a',.8,0,{t:'metal',b:.006}),trim:P('#2b3a36',.5)});room.e=1.05;
 for(const x of[-1.75,0,1.75])bx(sc,.14,.2,H*2,P('#2f4a44',.45,.5),x,TOP-.1,0);for(const x of[-1.7,1.7])lamp4(x,0,'#2f6a52');light('#ffeeda',40,40,0,2.45,.3,{s:1});light('#fff0e0',11,11,0,1.6,1.4);light('#fff0e0',7,7,0,1.6,-1.2);
 const rail=(p,x0,x1,y,z)=>{for(const s of[-1,1])bx(p,x1-x0,.035,.03,ST(),(x0+x1)/2,y+.035,z+s*.15,.006);for(let x=x0+.08;x<x1;x+=.2)bx(p,.09,.03,.46,W('#5a3a24'),x,y+.0,z,.006)};
 let g=obj('yard','でんしゃの つみき',0,0,0,{dyn:()=>{const D=clamp(fit(3.35,2.1),3.4,5.6);return[[0,1.75,-H+1+D],[0,1.0,-H+1]]}});
 bx(g,3.3,.72,.62,P('#3d5a6a',.6),.25,.36,.42,.02);rail(g,-1.4,1.9,.74,.42);bx(g,3.9,.14,.66,P('#5a6066',.9,0,{t:'stone',b:.01}),0,.07,1.3);rail(g,-1.95,1.95,.16,1.3);
 const wheels=(p,m)=>{for(const x of[-.18,.18])for(const z of[-.15,.15]){const w=cy(p,.055,.055,.03,m,x,.055,z,20);w.rotation.x=PI/2}};
 /* 先頭車 */
 {const e=G(g,-1.6,.2,1.3),r=P('#e0322e',.25,.1);wheels(e,DK());bx(e,.6,.36,.36,r,0,.27,0,.07,3);bx(e,.605,.05,.365,P('#fff6e4',.3),0,.18,0,.01);for(const s of[-1,1])bx(e,.34,.13,.01,P('#9fd4e8',.1,.3),.05,.34,s*.18,.02);bx(e,.01,.15,.26,P('#9fd4e8',.1,.3),-.3,.34,0,.02);for(const z of[-.1,.1])sp(e,.028,glow('#fff2c0',4),-.3,.2,z);bx(e,.3,.03,.2,DK(),.05,.465,0);nr(e)}
 const wc=['#2468e0','#1f9a5a','#e8a020','#8b3fc0'],DX=i=>-.98+i*.64,SX=i=>-.72+i*.64;
 v.w.forEach(([n,t],i)=>{const o=obj('w'+i,t+'の しゃりょう',0,0,0,{to:'yard',nm:1}),e=G(o),m=P(wc[i],.28,.1);wheels(e,DK());bx(e,.58,.36,.36,m,0,.27,0,.05,3);bx(e,.585,.04,.365,P('#fff6e4',.3),0,.13,0,.01);bx(e,.5,.03,.28,P('#d9dee2',.4,.3),0,.46,0);const q=new T3.MeshStandardMaterial({map:plate(t,'#fffdf5','#22182a',420,230,t.length>3?132:170),roughness:.6});pl(e,.46,.25,q,0,.3,.184).castShadow=false;
  const cb=cy(e,.008,.008,3,DK(),0,2,0,8),mg=cy(e,.1,.12,.06,P('#d8372b',.3,.4),0,.52,0,20);an(()=>{const p=(f.tr||[]).indexOf(i);return p<0?0:1},k=>{const p=Math.max(0,(f.tr||[]).indexOf(i)),u=clamp((k-.25)/.5,0,1),y=Math.sin(Math.min(1,k)*PI)*.75;e.position.set(mix(SX(i),DX(p),u),mix(.78,.2,clamp((k-.45)/.55,0,1))+y,mix(.42,1.3,u));cb.visible=mg.visible=k>.02&&k<.98},1.5);on((d,t)=>{const s=room.sh===i&&room.sk>0?(room.sk-=d):0;e.rotation.z=s>0?Math.sin(s*30)*.08:0});
 });
 {const o=obj('lever','レバーの だい',0,2.35,.75,{fw:1});bx(o,.5,.12,.5,P('#e8b020',.5),0,.06,0,.02);bx(o,.24,.55,.24,DK(),0,.38,0,.03,2);sp(o,.03,glow('#ffffff',.6),0,.6,.12);const p=G(o,0,.6,0);cy(p,.022,.022,.5,ST(),0,.28,0,12);sp(p,.06,P('#e0322e',.25),0,.56,0);an(()=>f.sw?1:0,k=>{p.visible=k>.03;p.rotation.z=mix(.6,-.6,k)},3);const lm=new T3.MeshBasicMaterial();sp(o,.04,lm,0,.5,.13);on(()=>lm.color.set(f.sw?'#39ff88':'#ff4030').multiplyScalar(3));blob(o,1,1)}
 {const fd=G(g,DX(3),.72,1.3);(v.c[2]?appley:fishy)(fd,0,0,0,1.3);nr(fd);on((d,t)=>{fd.visible=!!f.food;fd.position.y=.86+Math.sin(t*2)*.03;fd.rotation.y=calm?0:t})}
 /* 信号 */
 for(const s of[-1,1]){const q=G(g,s*3.05,0,.4);cy(q,.04,.05,2.3,DK(),0,1.15,0);bx(q,.26,.66,.14,DK(),0,2.3,0,.05,3);['#ff4030','#ffc030','#39ff88'].forEach((c,i)=>{const m=new T3.MeshBasicMaterial();sp(q,.065,m,0,2.5-i*.2,.07,1,1,.5);on(()=>m.color.set(c).multiplyScalar((f.food?i===2:f.sw?i===1:i===0)?3:.08))})}
 /* 4人の駅員 */
 g=at0(Bk);bx(g,4.4,.22,1.25,P('#b9b2a4',.7,0,{t:'stone',b:.008}),0,.11,.62,.03,2);bx(g,4.4,.02,.12,P('#f2c230',.6),0,.225,1.12,.005);pl(g,2.6,.5,PM(img('eki',1040,200,(x,w,h)=>{x.fillStyle='#fffdf5';x.fillRect(0,0,w,h);x.fillStyle='#2468e0';x.fillRect(0,150,w,50);x.fillStyle='#22182a';x.font='700 92px '+FM;x.textAlign='center';x.fillText('でんしゃきち えき',w/2,110)})),0,2.35,.05);frame(g,2.6,.5,0,2.35,DK(),.05,.05);
 v.s.forEach((a,i)=>{const x=-1.32+i*.88,o=obj('s'+i,AN[i],Bk,x,.45,{fw:.95,fh:1.5,fy:.92,up:.12}),q=animal(o,i,a,1);q.g.position.y=.22;
  const cr=G(o,0,1.45,.1),rm=P('#e0322e',.4);for(const s of[-1,1]){const b=bx(cr,.07,.36,.04,rm,0,0,0,.01);b.rotation.z=s*PI/4}an(()=>(f.no||[]).includes(i)?1:0,k=>{cr.visible=k>.02;cr.scale.setScalar(k||.01);q.g.position.z=-k*.12},6);
  const st=G(o,0,1.62,.1);sp(st,.05,glow('#ffd23f',4),0,0,0);on((d,t)=>{st.visible=!!f.solved&&i===v.cu;if(f.solved&&i===v.cu&&!calm)q.g.position.y=.22+Math.abs(Math.sin(t*4))*.05})});
 /* 大きな電車の顔 */
 g=at0(Rt);{const r=P('#1f8a6a',.22,.15),c=P('#fff3dc',.25);bx(g,2.7,2.5,.8,c,0,1.5,.3,.22,4);bx(g,2.72,.75,.82,r,0,.72,.3,.12,3);bx(g,2.2,.95,.05,P('#1a2a34',.05,.5),0,1.95,.7,.1,3);bx(g,.05,.95,.06,c,0,1.95,.72);bx(g,1,.22,.05,DK(),0,2.58,.7);pl(g,.9,.17,glow('#ffffff',1.6,1.6,img('yuki',540,102,(x)=>{x.fillStyle='#120c06';x.fillRect(0,0,540,102);x.fillStyle='#ffa630';x.font='700 70px '+FM;x.textAlign='center';x.fillText('さいしゅう',270,76)})),0,2.58,.73);for(const s of[-1,1]){disc(g,.14,.06,ST(),s*.95,.9,.72);disc(g,.11,.07,glow('#fff4d0',3.2),s*.95,.9,.725)}bx(g,2.2,.25,.2,DK(),0,.3,.75,.05,2);rail(g,-1,1,0,1.1);blob(g,3.6,2,0,.5);nr(g)}
 g=at0(L);{win(g,1.6,1.6,-1.6,2,PIC.sunset(),1.4,0,P('#2f4a44',.5));win(g,1.6,1.6,1.6,2,PIC.sunset(),1.4,0,P('#2f4a44',.5));disc(g,.34,.07,DK(),0,2.4,.05);disc(g,.3,.02,PM(PIC.face(1),.5),0,2.4,.09).rotation.y=PI/2;bx(g,1.6,.8,.5,W('#8a5a34'),0,.4,.3);bx(g,1.7,.05,.6,W('#a8693a'),0,.82,.32);for(let i=0;i<5;i++){const w=cy(g,.016,.02,.34,ST(),-.5+i*.24,1.25,.05,10)}bx(g,.44,.2,.24,P('#e0322e',.3,.3),-.4,.95,.32,.02,2);blob(g,2.3,1.3,0,.3)}
 trail([[0,1.5],[.6,.6],[-.3,-.2],[.2,-1.1]]);dust(70,'#ffe8c8')},

s4d(){
 shell({wall:P('#f4eedd',.4,0),floor:P('#7f8a90',.5,0,{t:'plaster',b:.002}),ceil:P('#f6f3ea',.6,0),trim:P('#c9d0d4',.3,.7)});room.e=.85;
 for(const x of[-1.5,1.5]){bx(sc,.3,.04,5.6,P('#ffffff',.3),x,TOP-.03,.4);bx(sc,.2,.02,5.4,glow('#fff6e4',3),x,TOP-.055,.4)}light('#fff4e4',30,30,0,2.6,.6,{s:1});light('#fff4e4',7,7,0,1.7,1.5);
 let g=at0(0);const tr={value:0},sp0={v:0},wm=sh(`uniform float tr,sp;void main(){vec2 p=(u-.5)*vec2(3.4,1.);p.y+=.08;float r=max(length(p*vec2(.75,1.)),.012),d=.42/r,a=atan(p.y,p.x);float ring=smoothstep(.86,.97,fract(d*.55+tr*.6));float lt=smoothstep(.75,.95,fract(d*.3+tr*.33))*smoothstep(.12,.02,abs(abs(a-.0)-.62));lt+=smoothstep(.75,.95,fract(d*.3+tr*.33))*smoothstep(.12,.02,abs(abs(a)-2.52));vec3 c=vec3(.05,.055,.085)*(.5+n(vec2(a*6.,d*3.+tr*3.)))*min(1.,r*3.)+ring*vec3(.07,.075,.1)*min(1.,r*2.5);c+=lt*vec3(3.,2.1,1.)*min(1.,r*3.);float rl=smoothstep(.03,.0,abs(abs(p.x)+p.y*.75-.015))*step(p.y,0.);c+=rl*vec3(.3,.33,.4);float ex=smoothstep(.05+sp*sp*.9,.0,r-.03-sp*sp*.75);c=mix(c,vec3(3.,2.7,2.),ex*min(1.,.25+sp));gl_FragColor=vec4(c*k,1.);}`);wm.uniforms.tr=tr;wm.uniforms.sp={value:0};on(d=>{if(f.out){sp0.v=Math.min(1,sp0.v+d*.24)}tr.value+=(f.out?sp0.v*9:0)*d;wm.uniforms.sp.value=sp0.v;if(f.out&&!calm)cam.position.y+=Math.sin(tr.value*7)*.0035});
 pl(g,5.6,1.65,wm,0,2.05,.02);frame(g,5.6,1.65,0,2.05,P('#1f8a6a',.3,.2),.1,.06);for(const x of[-1.15,1.15])bx(g,.09,1.65,.09,P('#1f8a6a',.3,.2),x,2.05,.06);
 {const c=P('#33434a',.45,.3);bx(g,5.4,.85,.75,c,0,.43,.45,.05,3);const t=G(g,0,.93,.52);t.rotation.x=.3;bx(t,5.4,.07,.85,P('#26343a',.4,.3),0,0,0,.03,2);for(let i=0;i<3;i++){const q=G(t,1.0+i*.42,.045,-.05);q.rotation.x=-PI/2;disc(q,.17,.03,ST(),0,0,0);const o=disc(q,.15,.035,PM(img('mt'+i,256,256,(x)=>{x.fillStyle='#f8f4e6';x.fillRect(0,0,256,256);x.translate(128,128);x.fillStyle='#22182a';for(let k=0;k<=10;k++){x.save();x.rotate((k-5)*.45);x.fillRect(-3,-112,6,k%5?16:28);x.restore()}x.save();x.rotate(-1.4+i*.6);x.fillStyle='#e0322e';x.fillRect(-4,-90,8,100);x.restore()}),.4),0,0,.004);o.rotation.y=PI/2}for(let i=0;i<12;i++)cy(t,.028,.03,.035,glow(['#ff5140','#ffc23a','#3affa0','#4ab0ff'][i%4],1.6),-2.3+(i%6)*.13,.05,-.15+Math.floor(i/6)*.17,14);blob(g,6,1.6,0,.5)}
 {const o=obj('drive','うんてんハンドル',0,.45,.55,{f:[0,1.75,.9,0,1.75,-3.4]}),b=G(o,0,.97,.05);bx(b,.3,.1,.3,DK(),0,0,0,.03,2);const p=G(b,0,.05,0);cy(p,.03,.03,.2,ST(),0,.1,0,14);const h=cy(p,.04,.04,.32,P('#e0322e',.25),0,.21,0,18);h.rotation.z=PI/2;an(()=>f.out?1:0,k=>p.rotation.x=mix(-.5,.6,k),3)}
 {const o=obj('box','かぎの はこ',0,-.95,.5,{fw:.8,fh:.75,up:.5}),m=P('#e8b020',.3,.4),q=G(o,0,.98,.1);bx(q,.5,.3,.03,m,0,.15,-.17);bx(q,.5,.03,.34,m,0,.015,0);for(const s of[-1,1])bx(q,.03,.3,.34,m,s*.235,.15,0);bx(q,.5,.3,.03,m,0,.15,.17);bx(q,.17,.13,.015,DK(),0,.15,.19);pl(q,.14,.06,glow('#7dffb0',1.3),0,.17,.2);const l=G(q,0,.3,-.17);bx(l,.52,.05,.38,m,0,.02,.17,.015,2);an(()=>f.key?1:0,k=>l.rotation.x=-k*1.7,4)}
 /* うんてんせき */
 const E=[1.75,1.35,1.0],C=[.25,2.12,-3.3];{const o=obj('seat','うんてんせき',0,1.75,4.55,{f:[...E,...C]}),m=P('#2468b8',.7,0,{t:'cloth',b:.002});cy(o,.05,.05,.35,ST(),0,.2,0);cy(o,.24,.26,.04,DK(),0,.02,0);bx(o,.55,.14,.52,m,0,.44,0,.06,3);bx(o,.52,.6,.12,m,0,.8,.3,.06,3);blob(o,1,1)}
 /* ここから見ると数字になるネオン */
 {const SG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'},w=.46,hh=.84,S={a:[-w/2,hh/2,w/2,hh/2],b:[w/2,hh/2,w/2,0],c:[w/2,0,w/2,-hh/2],d:[-w/2,-hh/2,w/2,-hh/2],e:[-w/2,0,-w/2,-hh/2],f:[-w/2,hh/2,-w/2,0],g:[-w/2,0,w/2,0]};
  const str=v.neon||''+v.code,cs=['#ff5aa8','#ffd23f','#4ae0ff','#7dff8a'];let q=0;[...str].forEach((ch,i)=>{const cx=(i-(str.length-1)/2)*.72,L4=ch==='+'?[[-.18,0,.18,0],[0,-.18,0,.18]]:[...SG[ch]].map(s=>S[s]);L4.forEach(([a,b,c,d])=>{const s=[.42,.86,.6,.95,.5,.74,.36,.68][q%8],len=Math.hypot(c-a,d-b),P0=[C[0]+cx+(a+c)/2,C[1]+(b+d)/2,C[2]],W0=P0.map((p,k)=>E[k]+(p-E[k])*s);const m=put(sc,new T3.CapsuleGeometry(.034,Math.max(.01,len-.05),6,12),glow(cs[i%4],2.1),...W0);m.scale.setScalar(s);if(Math.abs(c-a)>Math.abs(d-b))m.rotation.z=PI/2;const cw=cy(sc,.003,.003,TOP-W0[1],P('#8a949a',.4,.5),W0[0],(TOP+W0[1])/2,W0[2],6);cw.castShadow=false;nr(m);nr(cw);q++})})}
 /* 客席 */
 for(const a of[L,Rt]){g=at0(a);const m=P('#3a7a4a',.85,0,{t:'cloth',b:.002});bx(g,3.6,.18,.55,m,a===L?-.6:.6,.45,.35,.06,3);bx(g,3.6,.55,.14,m,a===L?-.6:.6,.8,.1,.06,3);bx(g,3.6,.32,.42,P('#c9d0d4',.3,.6),a===L?-.6:.6,.2,.3);for(const x of[-1.7,0,1.7]){const sm=sh(`uniform float tr;void main(){float q=fract(u.x*1.2+tr*.9);vec3 c=vec3(.035,.04,.06)*(.6+n(vec2(u.x*14.+tr*12.,u.y*8.)));c+=smoothstep(.06,.0,abs(q-.5))*smoothstep(.25,.05,abs(u.y-.75))*vec3(2.2,1.6,.8);gl_FragColor=vec4(c*k,1.);}`);sm.uniforms.tr=tr;pl(g,1.35,1.05,sm,x,1.85,.02);frame(g,1.35,1.05,x,1.85,P('#c9d0d4',.3,.7),.06,.04)}const br=cy(g,.018,.018,6,ST(),0,2.65,.75,12);br.rotation.z=PI/2;for(let i=0;i<8;i++){const q=G(g,-2.5+i*.7,2.65,.75);bx(q,.03,.26,.01,P('#e8e2d4',.6),0,-.14,0,.003);const r=to(q,.075,.013,P('#ffffff',.4),0,-.33,0);on((d,t)=>q.rotation.x=calm?0:Math.sin(t*1.6+i)*(f.out?.16:.04))}}
 g=at0(Bk);{bx(g,1.2,2.4,.08,P('#1f8a6a',.3,.2),0,1.2,.04,.02);bx(g,.8,1,.03,P('#1a2a34',.05,.5),0,1.7,.08,.05,2);bx(g,.05,.3,.05,ST(),.45,1.1,.1);for(const s of[-1,1])bx(g,1.8,.35,.5,P('#3a7a4a',.85,0,{t:'cloth',b:.002}),s*1.95,.3,.35,.06,3);const ps=G(g);v.s.forEach((a,i)=>{const q=animal(ps,i,a);q.g.position.set([-2.35,-1.5,1.5,2.35][i],.42,.42)});an(()=>f.solved?1:0,k=>ps.visible=k>.5,9)}
 trail([[0,.2],[.6,.6],[1.2,.9],[1.7,1.2]]);dust(30,'#fff4e0')}
});
/* もちもの */
Object.assign(ITEM,{
 wheel:['しゃりん',g=>{for(const s of[-1,1]){const w=cy(g,.09,.09,.08,P('#fff2c8',.35),s*.09,0,s*.04);w.rotation.x=PI/2;const c=cy(g,.035,.035,.085,ST(),s*.09,0,s*.04);c.rotation.x=PI/2}}],
 yarn0:['あかい けいと',g=>yarn(g,0)],yarn1:['あおい けいと',g=>yarn(g,1)],
 foot0:['まるの くつあと',g=>foot(g,0)],foot1:['さんかくの くつあと',g=>foot(g,1)],
 food0:['さかな',g=>fishy(g,.02,0,0,1.25)],food1:['りんご',g=>appley(g,0,-.01,0,1.5)],
 lever:['レバー',g=>{const q=G(g);q.rotation.z=.6;cy(q,.022,.022,.28,ST(),0,-.03,0);sp(q,.06,P('#e0322e',.25),0,.13,0)}],
 tkey:['でんしゃの かぎ',g=>ITEM.key[1](g)]});
const yarn=(g,c)=>{const m=P(SCc[c],.8);sp(g,.1,m,0,0,0);for(let i=0;i<9;i++){const r=to(g,.1,.012,m,0,0,0);r.rotation.set(i*.9,i*1.7,0)}tube(g,[[.08,-.06,.03],[.15,-.12,.04],[.1,-.16,.02],[.19,-.17,0]],.01,m)};
const foot=(g,k)=>{bx(g,.3,.3,.015,P('#fff6e0',.8),0,0,0,.005);const o=k?put(g,new T3.CircleGeometry(.1,3),P('#6a4a34',.8),0,-.02,.012):put(g,new T3.CircleGeometry(.095,36),P('#6a4a34',.8),0,0,.012);if(k)o.rotation.z=PI/2};

/* すすみぐあい → つぎに しらべる場所 */
const n4=()=>!f.wheel?[0,'wall',f.hard?`${v.q[0]}、${v.q[0]+v.q[1]}、${v.q[0]+2*v.q[1]}… いくつずつ かわっている？`:`${v.q[0]}の つぎは ${v.q[0]+2}。2ずつ ふえる かずを さがそう。`]
:!f.foot?[1,'track',(j=>f.hard?`${j.a}に いくつ たすと ${j.t}に なるかな？ まず 10を つくって みよう。`:`ブロックの しろい ところを かぞえると、あと いくつか わかるよ。`)(v.j[f.sk||0])]
:!f.sw?[2,'lever','しゃこの きいろい だいに、レバーを つけて みよう。']
:!f.food?[2,'yard',f.hard?'けいさんした こたえが いちばん ちいさい しゃりょうから えらぼう。':'いちばん ちいさい かずの しゃりょうから えらぼう。']
:!f.solved?[2,'s'+[0,1,2,3].find(i=>!(f.no||[]).includes(i)),`はんにんは「${SC[v.c[0]]}い マフラー」「${FT[v.c[1]]}の くつ」「${FD[v.c[2]]}」。3つとも あう えきいんは だれ？`]
:!f.key?(f.seen?[3,'box',f.hard?'ひかる ぼうが、すわると しきに みえたね。こたえを はこに いれよう。':'すわって みえた すうじを、きいろい はこに いれよう。']:[3,'seat','うんてんせきに すわって、まえを みて みよう。']):[3,'drive','かぎは もう ある。うんてんハンドルを タップ！'];
const seq=()=>[0,1].map(i=>v.q[0]+v.q[1]*i).join(' → ');
const climbTxt=()=>{const c=f.cl||0,d=[...Array(c)].map((_,i)=>v.q[0]+v.q[1]*i);return c<2?(f.hard?`<b>${seq()} → ？</b><br>きまりを みつけて、じゅんばんに のぼろう。`:`<b>${seq()} → ${v.q[0]+4} …</b><br>2ずつ ふえる じゅんばんに のぼろう。`):`<b>${d.join(' → ')} → ？</b><br>つぎは どれ？`};
function jumpTxt(m){const j=v.j[f.sk||0];say(`${m||'ぴったり とべる かずは どれ？'}<div class="eq">${j.a} ＋ <u>？</u> ＝ ${j.t}</div>${f.hard?'':`<div class="ten">${[...Array(10)].map((_,i)=>`<i class="${i<j.a?'on':''}"></i>`).join('')}</div>`}<div class="keys n9">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>`);layout()}
function jumped(ok){if(st!==3)return;const j=v.j[f.sk||0];if(!ok){const s=j.a+room.jn;snd('no');return jumpTxt(`${j.a}＋${room.jn}は ${s}。${s<j.t?'ちょっと たりない！':'とびすぎた！'}`)}
 f.sk=(f.sk||0)+1;if(f.sk<3){snd('open');return jumpTxt(`ぴったり！ あと ${3-f.sk}かい。`)}
 f.foot=1;show('foot'+v.c[1]);say(`だいせいこう！ <b>${FT[v.c[1]]}の くつあと</b>を みつけた！<br>となりに レバーも おちていた。`);later(2700,()=>show('lever'));bag();layout()}
function suspect(i){const a=v.s[i],T=`<b>${AN[i]}の えきいん</b><br>${SC[a[0]]}い マフラー・${FT[a[1]]}の くつ・${FD[a[2]]}`;
 if(f.solved)return say(i===v.cu?`${AN[i]}「かぎは うんてんせきの はこの なか。いすに すわると、ひみつの ばんごうが みえるよ」`:`${AN[i]}「たんていくん、さすが！」`);
 if(!f.food)return say(T+'<br>てがかりを 3つ あつめてから すいりしよう。');
 say(T+`<div class="ch"><button data-x="${i}">ちがう</button><button data-a="${i}">はんにんだ！</button></div>`)}
const diff=i=>{const a=v.s[i],k=[0,1,2].find(q=>a[q]!==v.c[q]);return[`マフラーの いろが ちがう`,`くつの かたちが ちがう`,`もっている たべものが ちがう`][k]};
STAGE.push({nx:n4,name:'でんしゃきち',sub:'たんていくんの じけん（小学1年から）',ac:'#ffc83d',rooms:[['s4a','かべ'],['s4b','スケボー'],['s4c','しゃこ'],['s4d','でんしゃ']],
 init(){f={cl:0,sk:0,tr:[],no:[]};v=gen4(0)},
 intro:'<b>さいしゅうでんしゃの かぎが きえた！</b><br>たんていくん、はんにんを みつけて！<div class="ch"><button data-h="0">ふつう<small>10までの かず</small></button><button data-h="1">はかせ<small>20までの けいさん</small></button></div>',
 bag:()=>[f.wheel&&!f.foot&&'wheel',f.yarn&&!f.solved&&'yarn'+v.c[0],f.foot&&!f.solved&&'foot'+v.c[1],f.foot&&!f.sw&&'lever',f.food&&!f.solved&&'food'+v.c[2],f.key&&'tkey'],
 act:{wall(){say(f.wheel?'てっぺんまで のぼった！ つぎは スケボーの へやへ。':climbTxt())},
 track(){if(!f.wheel){snd('no');return say('スケボーの しゃりんが ない！ かべの てっぺんに あるかも。')}if(f.foot)return say('3かいとも ぴったり とべた！ つぎは しゃこへ。');if(!room.j)jumpTxt()},
 lever(){if(f.sw)return say('レバーは もう うごかした。');if(!f.foot){snd('no');return say('レバーが はずれている。どこかに ないかな？')}f.sw=1;snd('open');say('レバーを つけて ガチャン！ クレーンが うごきだした。<br>しゃりょうを <b>ちいさい じゅん</b>に つなごう。')},
 yard(){say(f.food?'ぜんぶ つながった！ つぎは えきいんを しらべよう。':!f.sw?'しゃりょうが ばらばら。きいろい だいの レバーが うごけば…':'しゃりょうを <b>ちいさい じゅん</b>に タップしよう。')},
 seat(){f.seen=1;say(f.hard?'うんてんせきに すわった。ばらばらの ひかりが… <b>しきに みえる！</b>':'うんてんせきに すわった。ばらばらの ひかりが… <b>すうじに みえる！</b>')},
 box(){if(f.key)return say('はこは からっぽだ。');if(!f.solved){snd('no');return say('ばんごうの かぎが かかった はこ。はんにんが しっているかも。')}pad(2,'はこの ばんごうは？','box')},
 drive(){if(!f.key){snd('no');return say('かぎが ないと うごかない。')}say('しゅっぱつ しんこう！');win1()}},
 code:()=>''+v.code,hint:()=>'あいぼう：'+n4()[2]});
const A4=STAGE[3].act;
for(let r=0;r<5;r++)for(let c=0;c<3;c++)A4['h'+r+c]=()=>{if(f.wheel)return A4.wall();const n=v.rows[r][c],k=f.cl;if(r<k)return say(climbTxt());if(r>k){room.slip=.5;return say('まだ てが とどかない。<b>したの だん</b>から のぼろう。')}
 if(c!==okc(k)){room.slip=.8;snd('no');return say(`つるっ！ ${n}じゃ ないみたい。<br>${climbTxt()}`)}
 f.cl++;snd('item');if(f.cl<5)return say(climbTxt());f.wheel=f.yarn=1;say(`てっぺんに とうちゃく！ スケボーの しゃりんと、<br><b>${SC[v.c[0]]}い けいと</b>を みつけた！`);later(900,()=>show('wheel'));later(3700,()=>show('yarn'+v.c[0]))};
for(let i=0;i<4;i++){A4['s'+i]=()=>suspect(i);A4['w'+i]=()=>{if(!f.sw||f.food||f.tr.includes(i))return A4.yard();const left=v.w.map((w,k)=>[w[0],k]).filter(w=>!f.tr.includes(w[1])).sort((a,b)=>a[0]-b[0]);
 if(left[0][1]!==i){room.sh=i;room.sk=.6;snd('no');return say('もっと ちいさい かずが あるよ。')}
 f.tr=[...f.tr,i];snd('click');if(f.tr.length<4)return say(`${v.w[i][1]}${f.hard?`＝${v.w[i][0]}`:''}、せいかい！ つぎに ちいさいのは？`);f.food=1;later(2300,()=>show('food'+v.c[2]));say(`ぜんぶ つながった！ さいごの しゃりょうに<br><b>${FD[v.c[2]]}</b>が おちていた！ すいりの じかんだ。`)}}
let idle=0;
$('panel').addEventListener('click',e=>{if(st!==3||!playing)return;const b=e.target.closest('button');if(!b)return;const D=b.dataset;idle=0;
 if(D.h!==undefined){if(f.cl)return;const h=+D.h;snd('tap');f={cl:0,sk:0,tr:[],no:[],hard:h};v=gen4(h);go(0,()=>{unfocus();say(`${h?'はかせコース！':'ふつうコース！'} てがかりを 3つ さがそう。<br>まずは <b>ボルダリングの かべ</b>を タップ！`);layout()})}
 if(D.n!==undefined&&!room.j&&room.jump&&!f.foot){const j=v.j[f.sk];room.jn=+D.n;snd('key');say(`${j.a} ＋ ${D.n}… ジャンプ！`);layout();room.jump(j.a+room.jn-j.t)}
 if(D.x!==undefined){const i=+D.x;if(i===v.cu){snd('no');say(`あいぼう：まって！ ${AN[i]}は てがかりに 3つとも あって いるよ。`)}else{if(!f.no.includes(i))f.no.push(i);snd('click');say(`${AN[i]}は ${diff(i)}。はんにんじゃ ない！<br>のこりは <b>${4-f.no.length}にん</b>。`)}layout()}
 if(D.a!==undefined){const i=+D.a;if(i!==v.cu){snd('no');say(`あいぼう：${AN[i]}は ${diff(i)}よ。もういちど かんがえよう。`)}else{f.solved=1;snd('clear');say(`<b>はんにんは きみだ！</b><br>${AN[i]}「ごめんなさい… でんしゃを うんてん してみたかったの。かぎは うんてんせきの はこに あるよ。いすに すわって みてね」`)}bag();layout()}});
/* よみあげ */
const rd=$('rd');rd.onclick=()=>{try{const u=new SpeechSynthesisUtterance([...$('panel').firstChild.childNodes].map(n=>n.classList?.contains('keys')||n.classList?.contains('ch')?'':n.textContent).join('、').replace(/[□？]+/g,'なに').replace(/→/g,'、').replace('＋','たす').replace('＝','は'));u.lang='ja-JP';u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
function tick4(dt,t){if(st<3||!playing){$('nav').querySelector('.pu')?.classList.remove('pu');return}idle+=dt;const q=STAGE[st].nx(),go4=idle>22;$('nav').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('pu',go4&&i===q[0]&&i!==at));room.ob.forEach(g=>{const u=g.userData,o=go4&&at===q[0]&&u.id===q[1];u.dot.scale.setScalar(o?.24+.07*Math.sin(t*5):.1);if(o)u.dot.material.opacity=1})}

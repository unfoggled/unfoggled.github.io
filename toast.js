// Toast: one small robot who plays on the home page. His poses are pictures of the 3D model from the films.
(function(){
// Each sheet: frames per row, frame size, pixels per robot unit, and where his feet are in the frame.
var SH={play:{c:8,w:384,h:432,u:200,x:192,y:408},nod:{c:7,w:322,h:494,u:260,x:161,y:478},nap:{c:6,w:458,h:556,u:260,x:229,y:530}},
still=matchMedia('(prefers-reduced-motion:reduce)').matches,FT=70;
function R(a,b){for(var o=[];a<=b;a++)o.push(a);return o}
function any(a){return a[Math.random()*a.length|0]}
var WAVE=R(0,7),WOB=R(8,15),SIT=R(16,23),DANCE=R(24,31),RUN=R(32,39),PANIC=R(40,47),CR=[48],UP=[49],TUCK=[50],SQ=[51],ST=[52],RIGHT=[55],LEFT=[56],BLINK=[53,54,53],SB=[57];

function Actor(host,btn,o){
var A=this,c=btn.querySelector('canvas'),g=c.getContext('2d'),q=[],s=null,t0=0,from,raf=0,on=false,ready=false,left=o.sheets.length,last='',paused=0,W=400,H=450,FX=200,FY=420;
c.width=W;c.height=H;A.host=host;A.btn=btn;A.at=o.at;A.rot=0;A.flip=false;A.pos=null;
var im={};
function load(){if(A.asked)return;A.asked=1;o.sheets.forEach(function(k){var i=im[k]=new Image();i.onload=function(){if(!--left){ready=true;wake()}};i.src='/toast-'+k+'.webp'})}
function unit(){return typeof o.unit==='function'?o.unit():o.unit}
function draw(sh,f){var id=sh+f;if(id===last)return;last=id;var S=SH[sh],k=200/S.u;g.clearRect(0,0,W,H);g.drawImage(im[sh],f%S.c*S.w,(f/S.c|0)*S.h,S.w,S.h,FX-S.x*k,FY-S.y*k,S.w*k,S.h*k)}
function place(){var k=unit()/200,p=A.pos;btn.style.width=W*k+'px';btn.style.height=H*k+'px';btn.style.transform='translate('+(p[0]-FX*k)+'px,'+(p[1]-FY*k)+'px) rotate('+A.rot+'deg)'+(A.flip?' scaleX(-1)':'')}
function next(n){s=q.shift();if(!s){q=o.idle(A);s=q.shift()}t0=n;from=A.at;if(s.flip!=null)A.flip=s.flip;if(s.on)s.on(A)}
function frame(n){raf=0;if(!on||document.hidden)return;if(paused){t0+=n-paused;paused=0}
if(!s)next(n);while(n-t0>=s.t){if(s.to)A.at=s.to;A.rot=0;if(s.end)s.end(A);next(t0+s.t);if(n-t0>4000)t0=n}
var k=Math.min(1,(n-t0)/s.t),e=s.ease==='in'?k*k:s.ease==='out'?1-(1-k)*(1-k):s.ease==='io'?k*k*(3-2*k):k,a=from(),b=(s.to||from)();
A.pos=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*e-(s.arc||0)*unit()*4*k*(1-k)];A.rot=(s.rot||0)*k;
draw(s.sh||'play',s.f[s.once?Math.min(s.f.length-1,k*s.f.length|0):((n-t0)/(s.ft||FT)|0)%s.f.length]);place();if(o.each)o.each(A,n);raf=requestAnimationFrame(frame)}
function wake(){if(!ready||!on)return;if(!A.started){A.started=1;btn.classList.add('live');if(still){A.at=o.rest.at;A.pos=A.at();draw(o.rest.sh||'play',o.rest.f);place();return}q=o.first(A)}
if(still)return;if(!raf)raf=requestAnimationFrame(frame)}
A.play=function(x){q=x;s=null};A.busy=function(){return q.length>1};
btn.onclick=function(){if(still||!A.started)return;var x=o.tap(A);if(x){A.play(x);wake()}};
if(!('IntersectionObserver' in window))return;
new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting)load()},{rootMargin:'500px'}).observe(host);
new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;if(on)wake();else paused=performance.now()},{threshold:o.see||.2}).observe(o.watch||host);
document.addEventListener('visibilitychange',function(){if(document.hidden)paused=performance.now();else wake()});
addEventListener('resize',function(){if(A.started&&still){A.pos=A.at();place()}});
}

// 1. The U is his playground.
var uw=document.querySelector('.uw');if(uw){
var svg=uw.querySelector('.u'),eyes=svg.querySelector('.eyes'),ex=0,ey=0,
K=function(){return svg.clientWidth/300},P=function(x,y){return function(){return [x*K(),y*K()]}},
spot={l:P(55,9),r:P(245,9),in:P(150,268),sky:P(150,-330)},side='l',
squash=function(){if(svg.animate)svg.animate([{transform:'none'},{transform:'scale(1.035,.94)'},{transform:'scale(.985,1.02)'},{transform:'none'}],{duration:620,easing:'ease-out'})},
other=function(){return side==='l'?'r':'l'},
land=[{f:SQ,t:110},{f:CR,t:90}],
leap=function(to,arc,o){return [{f:CR,t:150},{f:UP.concat(TUCK,TUCK,TUCK,UP),once:1,t:o&&o.t||740,to:spot[to],arc:arc,rot:o&&o.rot||0,end:function(){if(to==='in')squash();else side=to}}].concat(land)},
bounce=function(h,rot){return [{f:UP.concat(TUCK,TUCK,TUCK,UP),once:1,t:760,arc:h,rot:rot||0,end:squash},{f:SQ,t:100}]},
hop=function(){return leap(other(),.42)},
sit=function(ms){return [{f:SIT,t:ms*.55,ft:125},{f:SB,t:130},{f:SIT,t:ms*.45,ft:125}]},
tricks={
flip:function(){return leap('in',.35).concat(bounce(.55),bounce(.95,360),leap(other(),.75),[{f:WAVE,t:1120}])},
dance:function(){return [{f:DANCE,t:2700,ft:84}]},
wobble:function(){return hop().concat([{f:WOB,t:1800,ft:82},{f:BLINK,once:1,t:260},{f:WAVE,t:1120}])},
wave:function(){return [{f:WAVE,t:1680}]}},prev='';
new Actor(uw,uw.querySelector('.to'),{sheets:['play'],unit:function(){return 104*K()},at:spot.sky,see:.3,rest:{at:spot.r,f:16},
first:function(){return [{f:TUCK,t:650,to:spot.in,ease:'in',on:function(){uw.classList.add('watch')},end:squash},{f:SQ,t:120}].concat(bounce(.5),[{f:UP.concat(TUCK,TUCK,TUCK,UP),once:1,t:700,to:spot.l,arc:.7,end:function(){side='l'}}],land,[{f:WOB,t:1300,ft:80},{f:WAVE,t:1680}],leap('r',.42),[{f:DANCE,t:2020,ft:84}],sit(9000))},
idle:function(){var k;do k=any(['flip','dance','wobble','wave']);while(k===prev);prev=k;return tricks[k]().concat(sit(11000+Math.random()*7000))},
tap:function(A){if(A.at===spot.in||A.at===spot.sky||A.rot)return null;var k;do k=any(['flip','flip','dance','wobble']);while(k===prev);prev=k;return tricks[k]()},
each:function(A){var k=K(),dx=(A.pos[0]/k-150)/95,dy=(A.pos[1]/k-130)/120;ex+=(Math.max(-1,Math.min(1,dx))*13-ex)*.06;ey+=((dy<0?-15:4)-ey)*.06;eyes.style.transform='translate('+ex+'px,'+ey+'px)'}});
}

// 2. He nods at everything, thinks again, then spots a bug and chases it. Then it chases him.
var pl=document.querySelector('.yard');if(pl){
var b1=pl.querySelector('.ty'),b2=pl.querySelector('.tc'),bug=pl.querySelector('.bug'),bs=null,
top=function(b,x){return function(){return [b.offsetLeft+(typeof x==='function'?x(b.offsetWidth):x),b.offsetTop+3]}},
home=top(b1,function(w){return Math.max(60,w*.08)}),L=top(b2,46),Rr=top(b2,function(w){return w-46}),
run=function(){return Math.max(900,b2.offsetWidth*2.3)},
go=function(a,b,ms,back,ease){return function(){bs={a:a,b:b,t:performance.now(),ms:ms,back:back,ease:ease};bug.classList.add('on')}},
b0=top(b2,function(w){return w*.3}),bR=top(b2,function(w){return w-10}),bRt=top(b2,function(w){return w-104}),bL=top(b2,112),bOut=top(b2,function(w){return w*.55}),
chase=function(at){var o=[];if(at!==L)o.push({f:at===home?CR:ST,t:200},{f:UP.concat(TUCK,TUCK,UP),once:1,t:680,to:L,ease:'in',arc:at===home?.5:.5},{f:SQ,t:130});
return o.concat([{f:RIGHT,t:750,flip:false,on:go(b0,b0,1)},{f:CR,t:160},{f:RUN,t:run(),to:Rr,ft:48,flip:false,on:go(b0,bR,run()*.86)},
{f:SQ,t:140},{f:RIGHT,t:380,flip:true,on:go(bR,bRt,520,true)},{f:UP,t:240,flip:false,arc:.3},
{f:PANIC,t:run()*.86,to:L,ft:42,flip:true,on:go(bRt,bL,run()*.9,true)},{f:RIGHT,t:420,flip:false},{f:UP,t:300,arc:.45},{f:CR,t:180,on:go(bL,bOut,1100)},
{f:RIGHT,t:900},{f:ST,t:300,on:function(){bug.classList.remove('on')}},{f:BLINK,once:1,t:240},{f:WAVE,t:1680}])},
N=function(f,t,x){var o={sh:'nod',f:f,t:t,once:1};for(var k in x)o[k]=x[k];return o};
new Actor(pl,pl.querySelector('.to'),{sheets:['play','nod'],unit:function(){return innerWidth<821?64:76},at:home,see:.45,rest:{at:home,f:18,sh:'nod'},
first:function(){return [{sh:'nod',f:R(0,5),t:1500,ft:72},N([6,7],160),N([7],800),N([8],90),{sh:'nod',f:R(9,16),t:1250,ft:74},N([17,18],160),N([18],900),{f:RIGHT,t:650,on:go(b0,b0,1)}].concat(chase(home))},
idle:function(){return [{f:ST,t:1600+Math.random()*2600},{f:BLINK,once:1,t:230}].concat(Math.random()<.35?[{f:any([RIGHT,LEFT]),t:800}]:[])},
tap:function(A){return A.at===L&&!A.busy()?chase(L):null},
each:function(A,n){if(!bs)return;var k=Math.min(1,(n-bs.t)/bs.ms),a=bs.a(),b=bs.b(),z=k<1?Math.sin(n/38)*2:0;bug.style.transform='translate('+(a[0]+(b[0]-a[0])*k-17)+'px,'+(a[1]-24-Math.abs(z))+'px) rotate('+z*2+'deg)'+(bs.back?' scaleX(-1)':'')}});
}

// 3. Asleep on the edge of the footer until somebody taps him.
var wh=document.querySelector('.who .to');if(wh){
var w=wh.parentNode,seat=function(){return [w.clientWidth-(innerWidth<821?74:120),w.clientHeight+24]},nap=[{sh:'nap',f:[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7],t:1680}],Z=function(f,t,x){var o={sh:'nap',f:f,t:t,once:1};for(var k in x)o[k]=x[k];return o},zz=w.querySelector('.zz');
new Actor(w,wh,{sheets:['nap'],unit:92,at:seat,see:.5,rest:{at:seat,f:0,sh:'nap'},first:function(){zz.classList.add('on');return nap.slice()},idle:function(){zz.classList.add('on');return nap.slice()},
tap:function(){zz.classList.remove('on');return [Z([8],80),Z([9],460,{arc:.42}),Z([10],130),Z([11],90),{sh:'nap',f:R(12,19),t:1680},Z([20],900),Z([21,22,21],240),Z([20],1000),Z([21],200),Z([22],420),Z([23],160)]}});
}
})();

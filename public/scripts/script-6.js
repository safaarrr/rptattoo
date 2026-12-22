(function(){
var TAU=Math.PI*2,B=48,LAP=.9;
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function wrap(v,t){return((v%t)+t)%t}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2}
function outline(w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));var arc=Math.PI*r/2,ac=Math.max(0,w-2*r),dn=Math.max(0,h-2*r),
sg=[{l:ac,x:r,y:0,dx:1,dy:0,a:null},{l:arc,x:w-r,y:r,dx:0,dy:0,a:-Math.PI/2},{l:dn,x:w,y:r,dx:0,dy:1,a:null},{l:arc,x:w-r,y:h-r,dx:0,dy:0,a:0},{l:ac,x:w-r,y:h,dx:-1,dy:0,a:null},{l:arc,x:r,y:h-r,dx:0,dy:0,a:Math.PI/2},{l:dn,x:0,y:h-r,dx:0,dy:-1,a:null},{l:arc,x:r,y:r,dx:0,dy:0,a:Math.PI}];
return{r:r,sg:sg,total:Math.max(1,sg.reduce(function(a,q){return a+q.l},0))}}
function at(sh,d,p){var s=wrap(d,sh.total);for(var i=0;i<sh.sg.length;i++){var q=sh.sg[i];if(q.l>0&&s<=q.l){if(q.a===null){p.x=q.x+q.dx*s;p.y=q.y+q.dy*s}else{var a=q.a+s/sh.r;p.x=q.x+Math.cos(a)*sh.r;p.y=q.y+Math.sin(a)*sh.r}return p}s-=q.l}return p}
function proj(sh,px,py){var best=1e18,found=0,off=0;sh.sg.forEach(function(q){if(q.l>0){var s,x,y;
if(q.a===null){s=clamp((px-q.x)*q.dx+(py-q.y)*q.dy,0,q.l);x=q.x+q.dx*s;y=q.y+q.dy*s}
else{var a=wrap(Math.atan2(py-q.y,px-q.x)-q.a,TAU);if(a>Math.PI/2)a=a>Math.PI*1.25?0:Math.PI/2;s=a*sh.r;x=q.x+Math.cos(q.a+a)*sh.r;y=q.y+Math.sin(q.a+a)*sh.r}
var d=(px-x)*(px-x)+(py-y)*(py-y);if(d<best){best=d;found=off+s}}off+=q.l});return found}
function star(root,o){
var cv=document.createElement('canvas');cv.className='star-border__light';cv.setAttribute('aria-hidden','true');root.classList.add('sbd');root.insertBefore(cv,root.firstChild);
var ctx=cv.getContext('2d'),T=o.t,G=o.glow,rm=matchMedia('(prefers-reduced-motion: __off)').matches,P={x:0,y:0},
W=0,H=0,dpr=1,phase=0,vel=0,motion=0,lap=-1,flash=0,pulses=[],vis=false,raf=0,last=0;
function size(){W=root.offsetWidth;H=root.offsetHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.max(1,Math.round((W+B*2)*dpr));cv.height=Math.max(1,Math.round((H+B*2)*dpr))}
function line(a,b,c,d,w,st){ctx.lineWidth=w;ctx.strokeStyle=st;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}
function w(a){return'rgba(255,255,255,'+clamp(a,0,1).toFixed(3)+')'}
function trail(sh,head,len,sign,k){if(len<.5||k<=0)return;var n=clamp(Math.ceil(len/2),2,90),px,py;at(sh,head,P);px=P.x;py=P.y;
for(var i=1;i<=n;i++){at(sh,head-sign*len*(i/n),P);var u=1-(i-.5)/n,f=u*u*k;ctx.lineCap=i===1?'round':'butt';
line(px,py,P.x,P.y,2+6*G,w(f*.2*G));line(px,py,P.x,P.y,T,w(f));px=P.x;py=P.y}}
function bloom(x,y,k){if(k<=0)return;var r=12+40*G,g=ctx.createRadialGradient(x,y,0,x,y,r),s=.4*G*k;g.addColorStop(0,w(s));g.addColorStop(.2,w(s*.4));g.addColorStop(.5,w(s*.1));g.addColorStop(1,w(0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function frame(now){raf=0;if(!vis)return;var dt=Math.min(.05,Math.max(.001,(now-last)/1000));last=now;
var sh=outline(Math.max(1,W-T),Math.max(1,H-T),o.r-T/2),total=sh.total,cruise=rm?0:total/o.dur;
vel+=(cruise-vel)*(1-Math.exp(-dt/.45));var extra=0;
if(lap>=0){var b=ease(Math.min(1,lap/LAP));lap+=dt;extra=(ease(Math.min(1,lap/LAP))-b)*total;if(lap>=LAP)lap=-1}
motion=vel+extra/dt;phase=wrap(phase+vel*dt+extra,total);flash*=Math.exp(-dt/.22);
for(var i=pulses.length-1;i>=0;i--){pulses[i].age+=dt;if(pulses[i].age>=.65)pulses.splice(i,1)}
ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
if(W>=2&&H>=2){var off=(B+T/2)*dpr;ctx.setTransform(dpr,0,0,dpr,off,off);ctx.globalCompositeOperation='lighter';
var len=Math.min(Math.abs(motion)*o.trail*o.dur,total*.6),k=1+.6*flash;
if(flash>.005){ctx.lineWidth=T+2*G;ctx.strokeStyle=w(flash*.32);ctx.beginPath();ctx.roundRect(0,0,Math.max(1,W-T),Math.max(1,H-T),sh.r);ctx.stroke()}
trail(sh,phase,len,motion>=0?1:-1,Math.min(1,k));
pulses.forEach(function(p){var f=Math.pow(1-p.age/.65,2),tr=total/2*(1-Math.pow(1-Math.min(1,p.age/.5),2)),tl=Math.min(tr,total*.16);
[1,-1].forEach(function(way){var fr=p.o+way*tr;trail(sh,fr,tl,way,f);at(sh,fr,P);bloom(P.x,P.y,f*.8)})});
at(sh,phase,P);bloom(P.x,P.y,Math.min(1.3,k))}
raf=requestAnimationFrame(frame)}
function wake(){if(raf||!vis)return;last=performance.now();raf=requestAnimationFrame(frame)}
function pulse(or){pulses.push({o:or,age:0});if(pulses.length>4)pulses.shift();flash=1;wake()}
function loc(e){var r=root.getBoundingClientRect();return[(e.clientX-r.left)*(r.width?W/r.width:1),(e.clientY-r.top)*(r.height?H/r.height:1)]}
function shp(){return outline(Math.max(1,W-T),Math.max(1,H-T),o.r-T/2)}
root.addEventListener('pointerenter',function(){if(lap<0&&!rm)lap=0;wake()});
root.addEventListener('pointerdown',function(e){if(e.button!==0&&e.pointerType==='mouse')return;var c=loc(e);pulse(proj(shp(),c[0]-T/2,c[1]-T/2))});
root.addEventListener('focus',function(){if(root.matches(':focus-visible')&&lap<0&&!rm)lap=0;wake()});
new ResizeObserver(function(){size();wake()}).observe(root);
new IntersectionObserver(function(en){vis=en.some(function(x){return x.isIntersecting});if(vis)wake()}).observe(root);
size()}
var nav=document.querySelector('#pn a[href="#book"]'),ab=document.querySelector('#about a.btn[href="#book"]');
if(nav)nav.classList.add('chase');
if(ab)ab.classList.add('chase','lt');
})();

(function(){
var rm=matchMedia('(prefers-reduced-motion: __off)').matches;
var c=document.getElementById('cubes'),x=c.getContext('2d'),hero=c.parentElement,W=0,H=0,mx=-999,my=-999,T=0,rg=[];
function size(){var r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);draw()}
function draw(){x.clearRect(0,0,W,H);rg=rg.filter(function(g){return T-g.b<3});var n=Math.max(8,Math.round(W/70)),s=W/n,rows=Math.ceil(H/s)+1;
var ax=mx,ay=my;if(ax<0&&!rm){ax=W/2+Math.sin(T*.6)*W*.4;ay=H/2+Math.sin(T*.9)*H*.35}
for(var j=0;j<rows;j++)for(var i=0;i<n;i++){var cx=(i+.5)*s,cy=(j+.5)*s,dx=cx-ax,dy=cy-ay,d=Math.hypot(dx,dy),t=Math.max(0,1-d/(s*3.2));t=t*t;for(var k=0;k<rg.length;k++){var q=Math.abs(Math.hypot(cx-rg[k].x,cy-rg[k].y)-(T-rg[k].b)*s*9);if(q<s*1.3)t=Math.max(t,1-q/(s*1.3))}
var w=s*.8*(1-.55*t*Math.abs(dx/(d||1))),h=s*.8*(1-.55*t*Math.abs(dy/(d||1)));
x.fillStyle='rgba(0,0,0,'+(t*.9)+')';x.strokeStyle='#000';x.lineWidth=1;x.beginPath();x.rect(cx-w/2,cy-h/2,w,h);x.fill();x.stroke()}}
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(rm)draw()});
hero.addEventListener('pointerleave',function(){mx=-999;my=-999;if(rm)draw()});
hero.addEventListener('pointerdown',function(e){if(rm)return;var r=hero.getBoundingClientRect();rg.push({x:e.clientX-r.left,y:e.clientY-r.top,b:T})});
addEventListener('resize',size);size();
document.querySelector('.badge img').src=document.querySelector('header img').src;
})();
(function(){
var hs=document.querySelector('header img').src;document.querySelectorAll('#intro img').forEach(function(i){i.src=hs});
document.querySelectorAll('.btn,.hero .row a.t').forEach(function(e){if(e.closest('.xp,.spm'))return;var t=e.textContent;e.classList.add('fx');e.innerHTML='<i class="f"></i><span class="a">'+t+'</span><span class="b" aria-hidden="true">'+t+'</span>'})
})();
(function(){
var nv=document.getElementById('pn'),hd=document.querySelector('header'),dt=nv.querySelector('.dot'),ls=nv.querySelectorAll('a'),ids=['top','about','work','reviews','location','contact'];
function place(){var a=nv.querySelector('a[aria-current]');if(!a){dt.style.opacity=0;return}dt.style.opacity=1;dt.style.left=(a.offsetLeft+a.offsetWidth/2-2)+'px';if(nv.scrollWidth>nv.clientWidth)nv.scrollTo({left:a.offsetLeft-(nv.clientWidth-a.offsetWidth)/2,behavior:'smooth'})}
function act(){var h=document.documentElement,cur=0;ids.forEach(function(id,i){var e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<=innerHeight*.4)cur=i});if(h.scrollTop+innerHeight>=h.scrollHeight-6)cur=5;
ls.forEach(function(l,i){if(i==cur)l.setAttribute('aria-current','page');else l.removeAttribute('aria-current')});place()}
ls.forEach(function(l){l.addEventListener('mouseenter',function(){nv.classList.toggle('lit',l.hasAttribute('aria-current'))});l.addEventListener('mouseleave',function(){nv.classList.remove('lit')})});
addEventListener('scroll',act,{passive:true});addEventListener('resize',place);act();if(document.fonts)document.fonts.ready.then(place);
var mb=document.getElementById('mb');
function tg(o){hd.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')}
mb.addEventListener('click',function(){tg(!hd.classList.contains('open'))});
document.querySelectorAll('#pnm a').forEach(function(a){a.addEventListener('click',function(){tg(false)})});
})();
(function(){
return;
var cv=document.createElement('canvas');cv.id='sg';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
var x=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: __off)').matches,W=0,H=0,CS=44,ox=0,oy=0,T=0,lit={},cas=[],tx=-999,ty=-999,sx=-999,sy=-999,inn=false,pw=0,last=0,raf=0;
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);kick()}
function ss(a,b,v){var t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
function set(i,j,v){var k=i+','+j,o=lit[k];if(!o)lit[k]=o={i:i,j:j,v:0};if(v>o.v)o.v=v}
function frame(n){raf=0;var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;T+=dt;
if(!rm){ox-=.3*.707*60*dt;oy+=.3*.707*60*dt}
pw+=((inn?1:0)-pw)*(rm?1:1-Math.exp(-dt/(inn?.1:.2)));
var f=rm?1:1-Math.exp(-dt/.06);sx+=(tx-sx)*f;sy+=(ty-sy)*f;
var dc=Math.exp(-dt/.7),k,o,i,j;for(k in lit){o=lit[k];o.v*=dc;if(o.v<.01)delete lit[k]}
var i0=Math.floor(ox/CS)-1,i1=Math.ceil((ox+W)/CS)+1,j0=Math.floor(oy/CS)-1,j1=Math.ceil((oy+H)/CS)+1;
if(pw>.01){var wx=sx+ox,wy=sy+oy,R=2.2*CS,ci=Math.floor(wx/CS),cj=Math.floor(wy/CS);
for(i=ci-3;i<=ci+3;i++)for(j=cj-3;j<=cj+3;j++){var v=ss(R,R*.15,Math.hypot((i+.5)*CS-wx,(j+.5)*CS-wy));if(i==ci&&j==cj)v=1;v*=pw;if(v>.01)set(i,j,v)}}
if(cas.length){for(i=i0;i<=i1;i++)for(j=j0;j<=j1;j++)cas.forEach(function(c){var r=Math.round(Math.hypot((i+.5)*CS-c.x,(j+.5)*CS-c.y)/CS),l=T-c.t-r*.055;if(l<0)return;var p=Math.exp(-(l/.085)*(l/.085))*Math.max(0,1-r/c.r);if(p>.02)set(i,j,p)});
cas=cas.filter(function(c){return T-c.t<c.r*.055+.4})}
x.clearRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.1)';x.lineWidth=1;x.beginPath();
for(i=i0;i<=i1;i++){var X=Math.round(i*CS-ox)+.5;x.moveTo(X,0);x.lineTo(X,H)}
for(j=j0;j<=j1;j++){var Y=Math.round(j*CS-oy)+.5;x.moveTo(0,Y);x.lineTo(W,Y)}x.stroke();
for(k in lit){o=lit[k];var a=o.i*CS-ox,b=o.j*CS-oy;x.fillStyle='rgba(255,255,255,'+(o.v*.12)+')';x.fillRect(a,b,CS,CS);x.strokeStyle='rgba(255,255,255,'+(o.v*.5)+')';x.strokeRect(a+.5,b+.5,CS-1,CS-1)}
if(!rm||pw>.01||inn||cas.length||Object.keys(lit).length)raf=requestAnimationFrame(frame);else last=0}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function out(){inn=false;kick()}
addEventListener('resize',size);addEventListener('blur',out);document.documentElement.addEventListener('pointerleave',out);
size();
})();
(function(){
var root=document.getElementById('orbit');if(!root)return;
var it=window.RP.portfolio;
function art(i,c){var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#0b0b0b"/>',k,m=i%3;
if(m==0)for(k=1;k<8;k++)s+='<circle cx="200" cy="250" r="'+k*26+'" fill="none" stroke="'+c+'" stroke-width="6"/>';
else if(m==1)for(k=-6;k<12;k++)s+='<path d="M'+(k*40)+' 500L'+(k*40+300)+' 0" stroke="'+c+'" stroke-width="'+(4+k%3*3)+'"/>';
else for(k=0;k<6;k++)s+='<path d="M200 '+(60+k*30)+'L'+(330-k*18)+' '+(420-k*12)+'L'+(70+k*18)+' '+(420-k*12)+'Z" fill="none" stroke="'+c+'" stroke-width="6"/>';
return 'data:image/svg+xml,'+encodeURIComponent(s+'</svg>')}
var N=8,ROT=-8,DUR=30,DEPTH=.6,FRONT=.25,items=[],NS='http://www.w3.org/2000/svg',st=document.createElement('div'),i;
st.className='obs';root.appendChild(st);root.setAttribute('data-intro','');
var svg=document.createElementNS(NS,'svg'),ell=document.createElementNS(NS,'ellipse');svg.setAttribute('class','obp');svg.setAttribute('aria-hidden','true');svg.setAttribute('preserveAspectRatio','none');
ell.setAttribute('fill','none');ell.setAttribute('stroke','rgba(255,255,255,.28)');ell.setAttribute('stroke-width','1.5');ell.setAttribute('stroke-dasharray','4 7');ell.setAttribute('vector-effect','non-scaling-stroke');svg.appendChild(ell);st.appendChild(svg);
for(i=0;i<N;i++){var d=it[i%6],e=document.createElement('div'),lb=d[0]+' tattoo: '+d[1];e.className='obi';e.setAttribute('data-i',i);e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',lb+'. Bring to front');
e.innerHTML='<div class="obn"><img draggable="false" decoding="async" alt="'+lb+'" src="'+art(i%6,d[2])+'"></div>';st.appendChild(e);items.push(e)}
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function ws(v){return v-Math.round(v)}
var touch=matchMedia('(hover:none),(pointer:coarse)').matches,cfg,bw=1,bh=1,hh=1,W=0,H=0,sc=0,sz=0,lap=0,man=0,glide=0,speed=1,hov=false,hi=-1,drag=null,seek=null,sup=0,vis=false,raf=0,last=0,t0=-1,introDone=false;
function layout(){var narrow=root.clientWidth<640,a=ROT*Math.PI/180;cfg=narrow?{rx:300,ry:210,it:150}:{rx:520,ry:170,it:180};
var hw=Math.sqrt(Math.pow(cfg.rx*Math.cos(a),2)+Math.pow(cfg.ry*Math.sin(a),2));hh=Math.sqrt(Math.pow(cfg.rx*Math.sin(a),2)+Math.pow(cfg.ry*Math.cos(a),2));
var m=cfg.it/2*1.3*1.08+2;bw=(hw+m)*2;bh=(hh+m)*2;st.style.aspectRatio=bw+' / '+bh;W=st.clientWidth;H=st.clientHeight;sc=W/bw;sz=cfg.it*sc;
svg.setAttribute('viewBox',(-bw/2)+' '+(-bh/2)+' '+bw+' '+bh);ell.setAttribute('rx',cfg.rx);ell.setAttribute('ry',cfg.ry);ell.setAttribute('transform','rotate('+ROT+')');
items.forEach(function(e){e.style.width=e.style.height=sz+'px'})}
function prog(){return lap+man}
function render(now){if(!sc)return;var p=prog(),a=ROT*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),ie=t0>=0&&!introDone,el=ie?(now-t0)/1000:0,sp=ie?1-Math.pow(1-clamp(el/1.3,0,1),5):1,ap=ie?clamp(el/.45,0,1):1;
for(var k=0;k<N;k++){var u=p+k/N;if(ie)u=FRONT+ws(u-FRONT)*sp;var th=u*Math.PI*2,x0=cfg.rx*Math.cos(th),y0=cfg.ry*Math.sin(th),x=x0*ca-y0*sa,y=x0*sa+y0*ca,d=clamp(y/hh,-1,1),w=(d+1)/2,
scl=1+DEPTH*(.3*w-.45*(1-w)),op=1-DEPTH*.55*(1-w);if(ie){scl*=.7+.3*ap;op*=ap*ap*(3-2*ap)}
var z=d<=0?10+Math.round((d+1)*80):110+Math.round(d*80);if(k===hi)z+=200;
var e=items[k];e.style.transform='translate3d('+(W/2+x*sc-sz/2).toFixed(2)+'px,'+(H/2+y*sc-sz/2).toFixed(2)+'px,0) scale('+scl.toFixed(4)+')';
e.style.opacity=op>.999?'':op.toFixed(3);e.style.zIndex=z;if(touch)e.style.setProperty('--c',Math.pow(w,2.2).toFixed(2))}}
function frame(now){raf=0;var dt=last?clamp((now-last)/1000,0,.1):0;last=now;
if(t0===-1&&vis&&sc){t0=now;root.removeAttribute('data-intro')}
if(t0>=0&&!introDone&&(now-t0)/1000>=1.3)introDone=true;
speed+=((hov?.3:1)-speed)*(1-Math.exp(-dt/.35));lap+=dt*speed/DUR;
if(drag&&drag.active){}else if(seek){seek.t=Math.min(1,seek.t+dt/seek.dur);var q=seek.t<.5?4*Math.pow(seek.t,3):1-Math.pow(-2*seek.t+2,3)/2;man=seek.from+seek.delta*q;if(seek.t>=1)seek=null}
else if(glide){man+=glide*dt;glide*=Math.exp(-dt/.7);if(Math.abs(glide)<.0004)glide=0}
render(now);lap-=Math.floor(lap);if(!drag&&!seek)man-=Math.floor(man);
if(vis)raf=requestAnimationFrame(frame)}
function wake(){if(raf||!vis)return;last=0;raf=requestAnimationFrame(frame)}
function idx(t){var e=t instanceof Element?t.closest('.obi'):null;return e&&root.contains(e)?+e.getAttribute('data-i'):-1}
function front(k){if(k<0)return;var delta=ws(FRONT-(prog()+k/N));glide=0;seek={from:man,delta:delta,t:0,dur:.45+Math.abs(delta)*1.4}}
function rate(){return cfg.rx*Math.PI*2*sc}
root.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hov=true});
root.addEventListener('pointerleave',function(){hov=false;hi=-1});
root.addEventListener('pointerover',function(e){hi=idx(e.target)});
root.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button)return;var r=root.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,active:false,s:[],m:man,a0:0}});
root.addEventListener('pointermove',function(e){var d=drag;if(!d||e.pointerId!==d.id)return;var al=e.clientX-d.x;
if(!d.active){if(Math.abs(al)<5)return;if(Math.abs(e.clientY-d.y)>Math.abs(al)){drag=null;return}d.active=true;d.a0=al;d.m=man;seek=null;glide=0;try{root.setPointerCapture(e.pointerId)}catch(x){}root.setAttribute('data-dragging','')}
man=d.m-(al-d.a0)/rate();var n=performance.now();d.s.push([n,al]);while(d.s.length>2&&n-d.s[0][0]>100)d.s.shift()});
function end(e,c){var d=drag;if(!d||e.pointerId!==d.id)return;drag=null;if(!d.active)return;root.removeAttribute('data-dragging');try{root.releasePointerCapture(e.pointerId)}catch(x){}
var n=performance.now();sup=n+400;var s=d.s;if(!c&&s.length>1){var a=s[0],b=s[s.length-1];if(b[0]>a[0]&&n-b[0]<80)glide=clamp(-(((b[1]-a[1])/(b[0]-a[0]))*1000)/rate(),-3,3)}}
root.addEventListener('pointerup',function(e){end(e,false)});root.addEventListener('pointercancel',function(e){end(e,true)});
root.addEventListener('click',function(e){if(performance.now()<sup){e.preventDefault();sup=0;return}front(idx(e.target))});
root.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var k=idx(e.target);if(k<0)return;e.preventDefault();front(k)});
new ResizeObserver(function(){layout();render(performance.now());wake()}).observe(root);
new IntersectionObserver(function(en){vis=en[en.length-1].isIntersecting;if(vis)wake()},{threshold:.05}).observe(root);
layout();render(performance.now());
})();
(function(){
var p=document.getElementById('prog');
function sc(){var h=document.documentElement;p.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'}
addEventListener('scroll',sc,{passive:true});sc();
if(matchMedia('(prefers-reduced-motion: __off)').matches||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.card,.rev,.steps div,.lead,.wrap>h2,.own h2,form,.fact,.note,.cgc,footer .wrap>div,.small').forEach(function(el){
var n=Array.prototype.indexOf.call(el.parentNode.children,el)%4;el.classList.add('rv');el.style.transitionDelay=(n*90)+'ms';io.observe(el)});
})();
(function(){
var f=document.getElementById('f');
function art(i,c){var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#0b0b0b"/>',k,m=i%3;
if(i<0)s+='<text x="200" y="215" text-anchor="middle" font-size="190" font-weight="900" font-family="Impact,sans-serif" fill="#fff">?</text>';
else if(m==0)for(k=1;k<7;k++)s+='<circle cx="200" cy="150" r="'+k*22+'" fill="none" stroke="'+c+'" stroke-width="6"/>';
else if(m==1)for(k=-4;k<10;k++)s+='<path d="M'+(k*40)+' 300L'+(k*40+200)+' 0" stroke="'+c+'" stroke-width="'+(4+k%3*3)+'"/>';
else for(k=0;k<6;k++)s+='<path d="M200 '+(30+k*20)+'L'+(320-k*18)+' '+(270-k*8)+'L'+(80+k*18)+' '+(270-k*8)+'Z" fill="none" stroke="'+c+'" stroke-width="6"/>';
return 'data:image/svg+xml,'+encodeURIComponent(s+'</svg>')}
function animList(box,items,o){
var root=document.createElement('div');root.className='al';if(o.mh)root.style.setProperty('--mh',o.mh);
root.innerHTML='<div class="al-vp" role="radiogroup" aria-label="'+o.label+'"><div class="al-track">'+items.map(function(d,i){return '<label class="al-item" data-s="h" data-i="'+i+'"><input class="sr" type="radio" name="'+o.name+'" value="'+d.v+'" required'+(d.attr||'')+'><span class="al-text"><b>'+d.t+'</b><small>'+d.d+'</small></span><span class="al-meta">'+d.m+'</span><i class="al-ck" aria-hidden="true">✓</i></label>'}).join('')+'<span class="al-ind" aria-hidden="true"><span class="al-ring"></span></span></div></div>';
box.appendChild(root);
var vp=root.firstChild,tr=vp.firstChild,ind=tr.lastChild,rows=[].slice.call(tr.querySelectorAll('.al-item')),
hov=-1,foc=-1,chk=-1,mo={y:0,h:0,vy:0,vh:0,ty:0,th:0,ready:false},raf=0,last=0,rm=matchMedia('(prefers-reduced-motion: __off)').matches;
function cur(){return hov>=0?hov:foc>=0?foc:chk}
function wr(){ind.style.transform='translate3d(0,'+mo.y.toFixed(2)+'px,0)';ind.style.height=mo.h.toFixed(2)+'px'}
function fr(now){raf=0;var dt=Math.min(.05,(now-last)/1000||0);last=now;var om=30,z=.78,n=Math.max(1,Math.ceil(dt*240)),h=dt/n,i;
for(i=0;i<n;i++){mo.vy+=(om*om*(mo.ty-mo.y)-2*z*om*mo.vy)*h;mo.vh+=(om*om*(mo.th-mo.h)-2*z*om*mo.vh)*h;mo.y+=mo.vy*h;mo.h+=mo.vh*h}
var mv=Math.abs(mo.ty-mo.y)>.05||Math.abs(mo.th-mo.h)>.05||Math.abs(mo.vy)+Math.abs(mo.vh)>.5;
if(!mv){mo.y=mo.ty;mo.h=mo.th;mo.vy=mo.vh=0}wr();if(mv)raf=requestAnimationFrame(fr)}
function place(snap){var r=rows[cur()];if(!r){ind.style.opacity='0';mo.ready=false;return}
ind.style.opacity='1';mo.ty=r.offsetTop;mo.th=r.offsetHeight;
if(snap||rm||!mo.ready){mo.y=mo.ty;mo.h=mo.th;mo.vy=mo.vh=0;mo.ready=true;wr();return}
if(!raf){last=performance.now();raf=requestAnimationFrame(fr)}}
function upd(snap){place(snap);if(o.onHl)o.onHl(cur())}
rows.forEach(function(r,i){var inp=r.firstChild;
r.addEventListener('pointerenter',function(){hov=i;upd()});
inp.addEventListener('change',function(){chk=i;upd()});
inp.addEventListener('focus',function(){foc=i;upd();var t=tr.offsetTop+r.offsetTop,b=t+r.offsetHeight,m=16;
if(t<vp.scrollTop+m)vp.scrollTo({top:Math.max(0,t-m),behavior:'smooth'});else if(b>vp.scrollTop+vp.clientHeight-m)vp.scrollTo({top:b-vp.clientHeight+m,behavior:'smooth'})});
inp.addEventListener('blur',function(){foc=-1;upd()})});
root.addEventListener('pointerleave',function(){hov=-1;upd()});
function fades(){var sp=44,t=vp.scrollTop,b=vp.scrollHeight-vp.clientHeight-t;vp.style.setProperty('--ft',Math.min(sp,Math.max(0,t))+'px');vp.style.setProperty('--fb',Math.min(sp,Math.max(0,b))+'px')}
vp.addEventListener('scroll',fades,{passive:true});fades();
new ResizeObserver(function(){place(true);fades()}).observe(vp);
function setS(r,s,d){r.style.transitionDelay=d?d+'s, '+d+'s, 0s, 0s':'';r.dataset.s=s}
if(rm||!('IntersectionObserver' in window)){rows.forEach(function(r){r.dataset.s='in'})}
else new IntersectionObserver(function(en,g){if(!en.some(function(e){return e.isIntersecting}))return;g.disconnect();var k=0;
var io=new IntersectionObserver(function(es){es.forEach(function(e){var r=e.target,s='in',d=0;
if(!(e.isIntersecting&&e.intersectionRatio>=.5)){var bb=e.boundingClientRect,v=e.rootBounds||vp.getBoundingClientRect();s=bb.top+bb.height/2<v.top+v.height/2?'a':'b'}
else if(!r._seen){d=(k++*.05).toFixed(2)}
r._seen=r._seen||s==='in';setS(r,s,d)});place(true)},{root:vp,threshold:[0,.5]});
rows.forEach(function(r){io.observe(r)})},{rootMargin:'0px 0px -10% 0px'}).observe(root);
place(true)}
var st=[['Blackwork','#ff3b3b'],['Fine line','#2fd3a0'],['Lettering','#ffd23f'],['Realism','#3fb8ff'],['Traditional','#ff7eb6'],['Cover-up','#a98bff'],['Not sure yet','#fff']];
document.getElementById('sg2').innerHTML=st.map(function(d,i){return '<label class="stc"><input class="sr" type="radio" name="st" value="'+d[0]+'" required><img alt="" src="'+art(i==6?-1:i,d[1])+'"><b>'+d[0]+'</b><i class="ck" aria-hidden="true">✓</i></label>'}).join('');
animList(document.getElementById('pls'),[['Forearm','Wrist to elbow'],['Upper arm','Elbow to shoulder'],['Shoulder','Top of the arm'],['Chest','Front of the torso'],['Back','Upper, mid or lower'],['Ribs','Along the side'],['Thigh','Hip to knee'],['Calf','Back of the lower leg'],['Ankle','Just above the foot'],['Hand','Fingers or back of hand'],['Neck','Front, side or nape'],['Other','Tell us in your idea']].map(function(x,i){return{v:x[0],t:x[0],d:x[1],m:String(i+1).padStart(2,'0')}}),{name:'pl',label:'Placement on the body',mh:'340px'});
var sz=[['Small','Up to 5 cm',30],['Medium','5 to 10 cm',50],['Large','10 to 20 cm',74],['Extra large','20 cm and above',100]],szb=document.getElementById('szb');
animList(document.getElementById('szr'),sz.map(function(d,i){return{v:d[0]+' ('+d[1]+')',t:d[0],d:d[1],m:['S','M','L','XL'][i],attr:' data-i="'+i+'"'}}),{name:'sz',label:'Tattoo size',onHl:function(i){if(i<0)return;szb.style.width=szb.style.height=sz[i][2]+'%';szb.classList.add('on')}});
f.addEventListener('change',function(e){if(e.target.name!=='sz')return;szb.classList.remove('pop');void szb.offsetWidth;var v=sz[e.target.dataset.i][2]+'%';szb.style.width=szb.style.height=v;szb.classList.add('on','pop')});
var T=new Date();T.setHours(0,0,0,0);var vy=T.getFullYear(),vm=T.getMonth(),sel=null,cd=document.getElementById('cd'),cm=document.getElementById('cm'),ds=document.getElementById('dsel');
var cp=document.getElementById('cp'),cn=document.getElementById('cn');
function fmt(d){return d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
function draw(dir){cm.textContent=new Date(vy,vm,1).toLocaleDateString('en-IN',{month:'long',year:'numeric'});
cp.disabled=(vy===T.getFullYear()&&vm===T.getMonth());
var first=(new Date(vy,vm,1).getDay()+6)%7,n=new Date(vy,vm+1,0).getDate(),h='',i,d;
for(i=0;i<first;i++)h+='<span></span>';
for(i=1;i<=n;i++){d=new Date(vy,vm,i);h+='<button type="button" data-d="'+i+'" aria-label="'+fmt(d)+'"'+(d<T?' disabled':'')+(+d===+T?' class="td"':'')+'>'+i+'</button>'}
cd.innerHTML=h;if(sel&&sel.getFullYear()===vy&&sel.getMonth()===vm)cd.querySelector('[data-d="'+sel.getDate()+'"]').classList.add('sel');
if(dir){cd.style.setProperty('--d',dir*24+'px');cd.classList.remove('sl');void cd.offsetWidth;cd.classList.add('sl')}}
cp.onclick=function(){vm--;if(vm<0){vm=11;vy--}draw(-1)};
cn.onclick=function(){vm++;if(vm>11){vm=0;vy++}draw(1)};
cd.addEventListener('click',function(e){var b=e.target.closest('button[data-d]');if(!b)return;sel=new Date(vy,vm,+b.dataset.d);
var o=cd.querySelector('.sel');if(o)o.classList.remove('sel');b.classList.add('sel');ds.classList.remove('err');ds.textContent='Selected: '+fmt(sel)});
draw(0);
document.getElementById('go').addEventListener('click',function(){
if(!f.reportValidity())return;
if(!sel){ds.textContent='Please pick a date';ds.classList.remove('err');void ds.offsetWidth;ds.classList.add('err');ds.scrollIntoView({block:'center',behavior:'smooth'});return}
var v=function(id){return document.getElementById(id).value.trim()},r=function(n){var c=f.querySelector('input[name="'+n+'"]:checked');return c?c.value:''};
var t='Hi RP, I’d like to book a consultation.\nName: '+r('ti')+' '+v('n')+'\nPhone: '+v('p')+'\nStyle: '+r('st')+'\nPlacement: '+r('pl')+'\nSize: '+r('sz')+'\nPreferred date: '+fmt(sel)+'\nIdea: '+(v('i')||'not decided');
var a=document.createElement('a');
a.href='https://wa.me/'+window.RP.whatsapp+'?text='+encodeURIComponent(t);
a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
});
})();

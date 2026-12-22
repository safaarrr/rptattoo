(function(){
var box=document.getElementById('cu');if(!box)return;
var T=[1,0,0],cols=[],run=false,started=false,rm=matchMedia('(prefers-reduced-motion: __off)').matches;
function ease(t){return 1-Math.pow(1-t,3)}
var seq='';for(var k=0;k<4;k++)seq+='0123456789'.replace(/\d/g,'<i>$&</i>');
T.forEach(function(d,i){var c=document.createElement('span');c.className='cud';c.setAttribute('aria-hidden','true');c.innerHTML='<span class="strip">'+seq+'</span>';box.appendChild(c);cols.push({el:c.firstChild,d:d,rank:T.length-1-i})});
var pl=document.createElement('span');pl.className='plus';pl.setAttribute('aria-hidden','true');pl.textContent='+';box.appendChild(pl);
function set(c,pos){c.p=pos;var d=c.el.children,a=Math.floor(pos),t=pos-a,w=d[a].offsetWidth,n=(d[a+1]||d[a]).offsetWidth;
c.el.parentNode.style.width=(w+(n-w)*t)+'px';c.el.style.transform='translateY('+(-pos*1.2)+'em)'}
function refit(){cols.forEach(function(c){set(c,c.p||0)})}
if(document.fonts)document.fonts.ready.then(refit);addEventListener('resize',refit);
function fin(){cols.forEach(function(c){set(c,c.d)})}
function go(replay){if(run)return;if(rm){fin();return}run=true;started=true;var t0=performance.now(),dur=2000,st=70,ok=true;
var info=cols.map(function(c,i){var turns=Math.max(1,3-c.rank);return{c:c,base:replay?c.d:0,delta:(replay?0:c.d)+10*turns,delay:i*st}});
(function f(now){var done=true;info.forEach(function(o){var u=Math.min(1,Math.max(0,(now-t0-o.delay)/dur));if(u<1)done=false;set(o.c,o.base+o.delta*ease(u))});
if(done){run=false;cols.forEach(function(c){set(c,c.d)})}else requestAnimationFrame(f)})(t0)}
cols.forEach(function(c){set(c,0)});
new IntersectionObserver(function(en,io){if(en[0].isIntersecting){io.disconnect();go(false)}},{threshold:.4}).observe(box);
box.parentNode.addEventListener('pointerenter',function(){if(started)go(true)});
})();

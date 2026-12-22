(function(){
var rm=matchMedia('(prefers-reduced-motion: __off)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var hd=document.querySelector('header'),bg=document.querySelector('.hero-bg'),hero=document.querySelector('.hero'),tk=false;
function on(){tk=false;var y=scrollY;hd.classList.toggle('sc',y>16);if(!rm&&bg&&y<hero.offsetHeight*1.2)bg.style.setProperty('--py',(y*.2).toFixed(1)+'px')}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(on)}},{passive:true});on();
if(fine)document.querySelectorAll('.btn,.soc a').forEach(function(b){
b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.22).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.32).toFixed(1)+'px'});
b.addEventListener('pointerleave',function(){b.style.translate=''})});
document.addEventListener('pointerdown',function(e){if(e.button)return;var b=document.createElement('i');b.className='inkb';b.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';document.body.appendChild(b);
var an=b.animate([{transform:'translate('+e.clientX+'px,'+e.clientY+'px) scale(.3)',opacity:.9},{transform:'translate('+e.clientX+'px,'+e.clientY+'px) scale(4.5)',opacity:0}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});an.onfinish=function(){b.remove()}},{passive:true});
})();

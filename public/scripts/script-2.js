(function(){
if(matchMedia('(prefers-reduced-motion: __off)').matches||!Element.prototype.animate)return;
var pt=document.getElementById('pt'),tx=pt.firstElementChild,busy=false,E='cubic-bezier(.76,0,.24,1)';
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href^="#"]');
if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
var id=a.getAttribute('href').slice(1),el=document.getElementById(id);
if(!el)return;
e.preventDefault();if(busy)return;busy=true;
var s=a.querySelector('.a'),name=((s?s.textContent:(a.getAttribute('data-l')||a.getAttribute('aria-label')||a.textContent))||'').trim()||'Home';
pt.getAnimations().concat(tx.getAnimations()).forEach(function(x){x.cancel()});
tx.textContent=name;pt.style.visibility='visible';
var inn=pt.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:600,easing:E,fill:'forwards'});
tx.animate([{transform:'translateY(70px)',opacity:0},{transform:'none',opacity:1}],{duration:600,delay:220,easing:E,fill:'both'});
inn.onfinish=function(){
el.scrollIntoView({behavior:'instant',block:'start'});
try{history.replaceState(null,'','#'+id)}catch(x){}
setTimeout(function(){
var out=pt.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:650,easing:E,fill:'forwards'});
tx.animate([{transform:'none',opacity:1},{transform:'translateY(-70px)',opacity:0}],{duration:420,easing:E,fill:'forwards'});
out.onfinish=function(){pt.style.visibility='hidden';busy=false}
},380)
}
});
})();

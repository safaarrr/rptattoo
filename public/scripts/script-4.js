(function(){
var secs=document.querySelectorAll('section:not(.hero)');
function rnd(a,b){return a+Math.random()*(b-a)}
secs.forEach(function(sec){
var g=document.createElement('div');g.className='gfx';g.setAttribute('aria-hidden','true');
for(var i=0;i<9;i++){var e=document.createElement('i'),k=i%4,z=rnd(10,34);
e.className=['d','r','f d','d'][k];e.style.cssText='left:'+rnd(2,96).toFixed(1)+'%;width:'+z.toFixed(0)+'px;height:'+z.toFixed(0)+'px;animation-duration:'+rnd(14,30).toFixed(1)+'s;animation-delay:-'+rnd(0,24).toFixed(1)+'s;--sw:'+rnd(-60,60).toFixed(0)+'px';
if(k==2){e.style.width=e.style.height=(z/3+4).toFixed(0)+'px'}
g.appendChild(e)}
sec.insertBefore(g,sec.firstChild)});
function rise(){secs.forEach(function(sec){sec.querySelector('.gfx').style.setProperty('--rise',(sec.offsetHeight+100)+'px')})}
rise();addEventListener('resize',rise);addEventListener('load',rise);
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})});secs.forEach(function(x){io.observe(x)})}
})();

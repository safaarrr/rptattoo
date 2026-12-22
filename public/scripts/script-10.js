(function(){
var rows=document.querySelectorAll('.styles>div');
if(!rows.length)return;
var D={
'Blackwork':{v:'Blackwork',d:'Solid black fills, bold geometry and heavy contrast. The ink sits deep, so it stays strong as it ages. Great for statement pieces, patterns and large areas.',b:'Best for: bold designs, patterns and large pieces'},
'Fine line':{v:'Fine line',d:'Delicate single-needle lines for small, detailed pieces. Clean and light on the skin, with a soft, elegant look.',b:'Best for: small, minimal and detailed designs'},
'Realism':{v:'Realism',d:'Portraits, animals and objects shaded to look photographed. Needs a clear reference photo and a little more time in the chair.',b:'Best for: portraits, pets and lifelike subjects'},
'Lettering':{v:'Lettering',d:'Names, quotes and scripts in custom hand-drawn type. We draw the letters for you instead of using a standard font.',b:'Best for: names, dates, quotes and scripts'},
'Traditional':{v:'Traditional',d:'Thick outlines and a limited palette that ages well. Classic images like roses, daggers and eagles, done the old-school way.',b:'Best for: classic flash and bold colour'},
'Cover-ups':{v:'Cover-up',d:'Rework an old tattoo into something you are proud of. We look at the old piece first and design around it so the new one covers it well.',b:'Best for: old, faded or unwanted tattoos'}
};
var hv={classList:{remove:function(){}}},md=document.getElementById('spm');
var items=[];
rows.forEach(function(r){
var n=r.querySelector('h3'),pp=r.querySelector('p');if(!n)return;
var k=n.textContent.trim(),o=D[k]||{v:k,d:pp?pp.textContent:'',b:''};
r.setAttribute('tabindex','0');r.setAttribute('role','button');r.setAttribute('aria-label',k+', open details');
items.push({r:r,k:k,o:o});
});
function fill(it){
hv.querySelector('h4').textContent=it.k;hv.querySelector('p').textContent=it.o.d;hv.querySelector('small').textContent='Click for more';
}
var tx=0,ty=0,cx=0,cy=0,raf=0,active=false;
function loop(){
cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;
hv.style.left=cx+'px';hv.style.top=cy+'px';
if(active||Math.abs(tx-cx)>.5||Math.abs(ty-cy)>.5)raf=requestAnimationFrame(loop);else raf=0}
function place(e){
var w=hv.offsetWidth||320,h=hv.offsetHeight||160;
var x=e.clientX+22,y=e.clientY+18;
if(x+w>innerWidth-12)x=e.clientX-w-22;
if(y+h>innerHeight-12)y=innerHeight-h-12;
tx=Math.max(8,x);ty=Math.max(8,y);
if(!raf)raf=requestAnimationFrame(loop)}
items.forEach(function(it){
it.r.addEventListener('click',function(){openM(it)});
it.r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openM(it)}});
});
var cur=null,last=null;
function openM(it){
cur=it;last=it.r;active=false;document.getElementById('spt').textContent=it.k;document.getElementById('spi').innerHTML=it.r.querySelector('.sgi').innerHTML;document.getElementById('spn').textContent=it.r.querySelector('.sgx').textContent;
document.getElementById('spd').textContent=it.o.d;
document.getElementById('spf').textContent=it.o.b;
md.classList.add('on');document.getElementById('spb').focus()}
function closeM(){md.classList.remove('on');if(last)try{last.focus({preventScroll:true})}catch(e){}}
document.getElementById('spx').addEventListener('click',closeM);
document.getElementById('spc').addEventListener('click',closeM);
md.addEventListener('click',function(e){if(e.target===md)closeM()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&md.classList.contains('on'))closeM()});
document.getElementById('spb').addEventListener('click',function(){
if(!cur)return;
var f=document.getElementById('f');
var inp=f&&f.querySelector('input[name="st"][value="'+cur.o.v+'"]');
if(inp){inp.checked=true;inp.dispatchEvent(new Event('change',{bubbles:true}))}
md.classList.remove('on');
var b=document.getElementById('book');if(b)b.scrollIntoView({behavior:'smooth',block:'start'})});
window.addEventListener('scroll',function(){if(active){active=false;hv.classList.remove('on')}},{passive:true});
})();

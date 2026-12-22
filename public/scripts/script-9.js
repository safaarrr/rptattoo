(function(){
var f=document.getElementById('f'),book=document.getElementById('book'),xp=document.getElementById('xp');
if(!f||!book||!xp)return;
var sent=false,shown=false,seen=false,pending=null,bypass=false;
function style(){var c=f.querySelector('input[name="st"]:checked');return c?c.value:''}
function active(){return !!style()&&!sent}
f.addEventListener('change',function(e){if(e.target&&e.target.name==='st')shown=false;sent=false});
f.addEventListener('input',function(){sent=false});
var go=document.getElementById('go');if(go)go.addEventListener('click',function(){sent=true});
function open(next){
pending=next||null;shown=true;
document.getElementById('xpm').textContent='You picked '+style()+' but your booking request has not been sent yet. Do you want to finish it?';
xp.classList.add('show');document.getElementById('xpb').focus()}
function close(){xp.classList.remove('show')}
document.getElementById('xpb').addEventListener('click',function(){close();pending=null;book.scrollIntoView({behavior:'smooth',block:'start'})});
document.getElementById('xpl').addEventListener('click',function(){
close();var a=pending;pending=null;
if(a){bypass=true;a.click();bypass=false}});
xp.addEventListener('click',function(e){if(e.target===xp){close();pending=null}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&xp.classList.contains('show')){close();pending=null}});
// leaving via a link to another part of the page or another site
document.addEventListener('click',function(e){
if(bypass||!active())return;
var a=e.target.closest&&e.target.closest('a[href]');
if(!a||e.defaultPrevented)return;
var h=a.getAttribute('href')||'';
if(h==='#book'||h==='#'||h.indexOf('javascript:')===0||h.indexOf('mailto:')===0||h.indexOf('tel:')===0)return;
if(book.contains(a))return;
e.preventDefault();e.stopImmediatePropagation();open(a)
},true);
// scrolling away from the booking form
if('IntersectionObserver' in window){
new IntersectionObserver(function(en){
var v=en[0].isIntersecting;
if(v){seen=true;return}
if(seen&&!shown&&active()&&!xp.classList.contains('show')){seen=false;open(null)}
},{threshold:0}).observe(book)}
// closing the tab, refreshing or going to another site
window.addEventListener('beforeunload',function(e){if(active()){e.preventDefault();e.returnValue=''}});
})();

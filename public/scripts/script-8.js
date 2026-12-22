(function(){
var K='rp_reviews_v1',list=document.querySelector('#reviews .revs'),f=document.getElementById('rf');
if(!list||!f)return;
var rating=0,saved=[];
try{saved=JSON.parse(localStorage.getItem(K)||'[]');if(!Array.isArray(saved))saved=[]}catch(e){saved=[]}
function stars(n){return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)}
function card(r){
var d=document.createElement('div');d.className='rev';
var st=document.createElement('div');st.className='st';st.setAttribute('role','img');st.setAttribute('aria-label',r.r+' out of 5 stars');st.textContent=stars(r.r);
var p=document.createElement('p');p.textContent='\u201C'+r.t+'\u201D';
var w=document.createElement('div'),b=document.createElement('b'),e=document.createElement('em'),sp=document.createElement('span');
b.textContent=r.n;e.className='rs';e.textContent=stars(r.r);sp.textContent=r.s;
w.appendChild(b);w.appendChild(e);w.appendChild(sp);
d.appendChild(st);d.appendChild(p);d.appendChild(w);return d}
saved.forEach(function(r){list.insertBefore(card(r),list.firstChild)});
var bs=document.querySelectorAll('#rstars button');
function setR(v){rating=v;bs.forEach(function(b){var n=+b.dataset.v;b.classList.toggle('on',n<=v);b.setAttribute('aria-checked',n===v?'true':'false')})}
bs.forEach(function(b){b.addEventListener('click',function(){setR(+b.dataset.v)})});
var er=document.getElementById('rfe');
f.addEventListener('submit',function(e){
e.preventDefault();
var n=document.getElementById('rn').value.trim(),t=document.getElementById('rt').value.trim(),s=document.getElementById('rs').value;
if(!n){er.textContent='Please enter your name.';return}
if(!rating){er.textContent='Please choose a star rating.';return}
if(t.length<10){er.textContent='Please write a few words about your experience.';return}
er.textContent='';
var r={n:n,s:s,t:t,r:rating};
list.insertBefore(card(r),list.firstChild);
saved.push(r);
try{localStorage.setItem(K,JSON.stringify(saved))}catch(x){}
f.reset();setR(0);
er.style.color='#0a7a2f';er.textContent='Thank you! Your review has been posted.';
setTimeout(function(){er.textContent='';er.style.color=''},4000);
});
})();

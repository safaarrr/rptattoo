(function(){var box=document.getElementById('gs');if(!box)return;var c=box.children,n=0,t=0,vis=false;
function show(i){n=i;[].forEach.call(c,function(e,k){e.classList.remove('on');e.classList.toggle('done',k<i)});void box.offsetWidth;c[i].classList.add('on');
clearTimeout(t);if(vis)t=setTimeout(function(){show((n+1)%c.length)},2600)}
[].forEach.call(c,function(e,k){e.addEventListener('click',function(){show(k)});e.addEventListener('focus',function(){show(k)})});
if('IntersectionObserver' in window)new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis)show(0);else clearTimeout(t)},{threshold:.2}).observe(box);else{vis=true;show(0)}})();

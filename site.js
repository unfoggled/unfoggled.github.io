// Clicking a film plays it here. Nothing loads from YouTube until then.
document.addEventListener('click',function(e){var a=e.target.closest('a.play');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.id+'?autoplay=1&rel=0';f.title='Film';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;a.replaceWith(f)});
// A thin line at the top shows how far down the page you are. A button in the corner goes back up.
(function(){var d=document,r=d.documentElement,p=d.createElement('div'),b=d.createElement('button'),q=0;p.className='prog';p.setAttribute('aria-hidden','true');p.innerHTML='<i></i>';b.className='up';b.type='button';b.setAttribute('aria-label','Back to top');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';d.body.append(p,b);
function f(){q=0;var m=r.scrollHeight-innerHeight,y=Math.max(0,scrollY);p.firstChild.style.transform='scaleX('+(m>0?Math.min(1,y/m):0)+')';b.classList.toggle('on',y>500)}
function s(){if(!q)q=requestAnimationFrame(f)}
addEventListener('scroll',s,{passive:true});addEventListener('resize',s);if(window.ResizeObserver)new ResizeObserver(s).observe(d.body);
b.addEventListener('click',function(){scrollTo(0,0);var h=d.querySelector('.mark');if(h)h.focus({preventScroll:true})});f()})();

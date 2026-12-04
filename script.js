// Carousel
const t=document.getElementById('track'),step=()=>t.querySelector('.slide').offsetWidth+22;
document.getElementById('next').onclick=()=>t.scrollBy({left:step(),behavior:'smooth'});
document.getElementById('prev').onclick=()=>t.scrollBy({left:-step(),behavior:'smooth'});

// Flip cards (tap/keyboard)
document.querySelectorAll('.flip').forEach(f=>{
  f.addEventListener('click',()=>f.classList.toggle('on'));
  f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('on')}});
});

// Count-up numbers and chart bars when scrolled into view
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function count(el){
  const end=parseFloat(el.dataset.count),dec=+(el.dataset.dec||0),pre=el.dataset.prefix||'',suf=el.dataset.suffix||'';
  if(reduce){el.textContent=pre+end.toFixed(dec)+suf;return}
  const t0=performance.now(),d=1400;
  (function tick(n){const p=Math.min((n-t0)/d,1),e=1-Math.pow(1-p,3);
    el.textContent=pre+(end*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(tick)})(t0);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;io.unobserve(e.target);
  if(e.target.dataset.count)count(e.target);else e.target.classList.add('in');
}),{threshold:.35});
document.querySelectorAll('[data-count],#chart').forEach(el=>io.observe(el));

// Hero bubbles
(function(){
  const box=document.getElementById('bubbles');
  if(!box||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  for(let i=0;i<22;i++){
    const b=document.createElement('i'),z=6+Math.random()*20;
    b.style.cssText=`left:${Math.random()*100}%;width:${z}px;height:${z}px;animation-duration:${7+Math.random()*9}s;animation-delay:${-Math.random()*14}s`;
    box.appendChild(b);
  }
})();

// Mobile menu
(function(){
  const nav=document.querySelector('nav'),btn=document.getElementById('menu');
  if(!btn)return;
  const set=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu')};
  btn.addEventListener('click',()=>set(!nav.classList.contains('open')));
  nav.querySelectorAll('li a').forEach(a=>a.addEventListener('click',()=>set(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
})();

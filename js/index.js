(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// split headings into words
$$('.split').forEach(el=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3&&c.textContent.trim()){const f=document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
        const w=document.createElement('span');w.className='w';const i=document.createElement('i');i.textContent=t;w.appendChild(i);f.appendChild(w)});
      n.replaceChild(f,c)}else if(c.nodeType===1)walk(c)})};
  walk(el);el.querySelectorAll('.w>i').forEach((i,k)=>i.style.transitionDelay=(k*0.05)+'s');
});
// reveals
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.split,.clipin').forEach(el=>io.observe(el));
// counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.count,p=el.dataset.prefix||'',s=el.dataset.suffix||'';let t0;
  const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/1400),v=Math.round(end*(1-Math.pow(1-k,3)));el.textContent=p+v+s;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);cio.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>cio.observe(el));
// nav
const nav=$('#nav');$('#burger').onclick=()=>$('#links').classList.toggle('open');
$$('#links a').forEach(a=>a.addEventListener('click',()=>$('#links').classList.remove('open')));
// scroll engine
const hero=$('.hero'),hm=$('#heroMedia'),hc=$('#heroCopy');
const homes=$('#homes'),track=$('#homesTrack'),bar=$('#homesBar');
const steps=$('#steps'),fill=$('#stepsFill'),stepEls=$$('.step');
const par=$$('[data-speed]'),ways=$$('.way');
const mobile=()=>innerWidth<=980;
function sizeHomes(){ if(mobile()){homes.style.height='';return} homes.style.height=(track.scrollWidth-innerWidth+innerHeight*1.15)+'px' }
function frame(){
  const y=scrollY,vh=innerHeight;
  $('#progress').style.transform=`scaleX(${y/(document.documentElement.scrollHeight-vh)})`;
  nav.classList.toggle('solid',y>60);
  if(reduce)return;
  // hero: video insets into a framed card, copy lifts away
  const hp=Math.min(1,Math.max(0,y/(hero.offsetHeight-vh)));
  const ins=hp*7;hm.style.clipPath=`inset(${ins}% ${ins*1.4}% ${ins}% ${ins*1.4}% round ${hp*14}px)`;
  hm.style.transform=`scale(${1+hp*.06})`;
  hc.style.transform=`translateY(${-hp*140}px)`;hc.style.opacity=1-hp*1.3;
  // parallax
  par.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;const c=r.top+r.height/2-vh/2;el.style.transform=`translate3d(0,${c*+el.dataset.speed}px,0)`});
  // stacked cards: earlier cards shrink as the next slides over
  if(!mobile())ways.forEach((w,i)=>{const nx=ways[i+1];if(!nx){w.style.transform='';return}const r=nx.getBoundingClientRect();const k=Math.min(1,Math.max(0,1-(r.top-120)/vh));w.style.transform=`scale(${1-k*.05})`;w.style.filter=`brightness(${1-k*.35})`});
  // homes horizontal
  if(!mobile()){const r=homes.getBoundingClientRect(),len=homes.offsetHeight-vh,p=Math.min(1,Math.max(0,-r.top/len));const dist=track.scrollWidth-innerWidth+innerWidth*.08;track.style.transform=`translate3d(${-p*dist}px,0,0)`;bar.style.transform=`scaleX(${p})`}
  else{track.style.transform='';}
  // process line
  const sr=steps.getBoundingClientRect(),sp=Math.min(1,Math.max(0,(vh*.6-sr.top)/sr.height));fill.style.transform=`scaleY(${sp})`;
  stepEls.forEach(s=>{s.classList.toggle('on',s.getBoundingClientRect().top<vh*.6)});
}
let ticking=false;addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{frame();ticking=false})}},{passive:true});
addEventListener('resize',()=>{sizeHomes();frame()});addEventListener('load',()=>{sizeHomes();frame()});
if(mobile()){track.style.overflowX='auto';track.style.scrollSnapType='x mandatory';$$('.home').forEach(h=>h.style.scrollSnapAlign='center')}
sizeHomes();frame();
// lite youtube
$$('.yt').forEach(b=>b.addEventListener('click',()=>{if(b.querySelector('iframe'))return;const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`;f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;b.appendChild(f)}));
})();

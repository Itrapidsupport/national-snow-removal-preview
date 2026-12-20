(()=>{
const d=document,h=d.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const SDA=window.CSS&&CSS.supports('animation-timeline: view()');if(!SDA)h.classList.add('no-sda');
const B=h.dataset.base||'/';
// menu
const mb=d.querySelector('.menu-btn');
mb&&mb.addEventListener('click',()=>{const o=h.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o)});
d.querySelectorAll('.mnav a').forEach(a=>a.addEventListener('click',()=>{h.classList.remove('menu-open');mb&&mb.setAttribute('aria-expanded',false)}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('menu-open')){h.classList.remove('menu-open');mb.setAttribute('aria-expanded',false);mb.focus()}});
// mobile sticky CTA after hero
const mc=d.querySelector('.mob-cta');if(mc){addEventListener('scroll',()=>mc.classList.toggle('on',scrollY>innerHeight*.7),{passive:true})}
// split headings
d.querySelectorAll('.split').forEach(el=>{if(RM)return;let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=d.createElement('span');w.className='wd';const s=d.createElement('span');s.style.setProperty('--i',i++);s.textContent=t;w.append(s);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(el)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
d.querySelectorAll('.split,[data-count]'+(SDA?'':',.rv')).forEach(el=>io.observe(el));
function count(el){const to=+el.dataset.count;if(RM){el.textContent=to;return}const t0=performance.now(),dur=1800;const f=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
// magnetic buttons
if(FINE&&!RM)d.querySelectorAll('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
// snowfall canvas (after load + idle)
function snow(cv){const ctx=cv.getContext('2d');let W,H,dpr=Math.min(devicePixelRatio||1,2),fl=[],wind=0,tw=0,run=true;
 const N=()=>Math.round(Math.min(260,W*H/9000));
 function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);while(fl.length<N())fl.push(mk(true));fl.length=N()}
 function mk(any){const z=Math.random();return{x:Math.random()*W,y:any?Math.random()*H:-10,z,r:.6+z*2.6,v:.35+z*1.4,s:Math.random()*6.28,o:.25+z*.6}}
 size();addEventListener('resize',size,{passive:true});
 if(FINE)cv.parentElement.addEventListener('pointermove',e=>{tw=(e.clientX/innerWidth-.5)*2.2},{passive:true});
 new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)requestAnimationFrame(tick)}).observe(cv);
 function tick(){if(!run)return;wind+=(tw-wind)*.02;ctx.clearRect(0,0,W,H);
  for(const p of fl){p.s+=.01+p.z*.01;p.y+=p.v;p.x+=Math.sin(p.s)*.4*p.z+wind*p.z;if(p.y>H+6||p.x<-20||p.x>W+20)Object.assign(p,mk(false),{x:Math.random()*W});
   ctx.globalAlpha=p.o;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle='#fff';ctx.fill()}
  requestAnimationFrame(tick)}
 cv.style.opacity=0;cv.style.transition='opacity 1.6s';requestAnimationFrame(()=>{cv.style.opacity=1;tick()})}
const startSnow=()=>{if(RM)return;d.querySelectorAll('canvas.snow').forEach(snow)};
// live Brampton weather (Open-Meteo, no key)
function wx(){const el=d.querySelector('.storm .wx');if(!el)return;
 fetch('https://api.open-meteo.com/v1/forecast?latitude=43.7315&longitude=-79.7624&current=temperature_2m,snowfall,weather_code&timezone=America%2FToronto').then(r=>r.json()).then(j=>{const c=j.current;if(!c)return;const code=c.weather_code;
  const w=code>=71&&code<=77||code==85||code==86?'Snow':code>=61&&code<=67||code>=80&&code<=82?'Rain':code>=51&&code<=57?'Drizzle':code>=45&&code<=48?'Fog':code<=1?'Clear':code<=3?'Cloudy':'';
  el.innerHTML=`<span aria-hidden="true">${w==='Snow'?'❄':'•'}</span> Brampton now <b>${Math.round(c.temperature_2m)}°C</b>${w?' · '+w:''}`;el.title='Live conditions from Open-Meteo'}).catch(()=>{})}
const idle=f=>('requestIdleCallback' in window)?requestIdleCallback(f,{timeout:2500}):setTimeout(f,1200);
addEventListener('load',()=>idle(()=>{startSnow();wx();
 if(FINE&&!RM){const s=d.createElement('script');s.src=B+'js/lenis.min.js';s.onload=()=>{const l=new Lenis({lerp:.11,anchors:false});const raf=t=>{l.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)};d.head.append(s)}}));
// interactive map
const map=d.querySelector('.map');
if(map){const cities=[...map.querySelectorAll('.city')],pn=d.querySelector('.panel'),data=JSON.parse(d.getElementById('mapdata').textContent);
 const show=k=>{const c=data[k];cities.forEach(x=>x.classList.toggle('on',x.dataset.k===k));pn.querySelector('h3').textContent=c.name;pn.querySelector('.ty').textContent=c.type;pn.querySelector('.ds').textContent=c.desc;
  pn.querySelector('.links').innerHTML=c.links.map(l=>`<li><a href="${l[1]}">${l[0]}<span aria-hidden="true">→</span></a></li>`).join('')};
 cities.forEach(c=>{c.addEventListener('click',()=>show(c.dataset.k));c.addEventListener('mouseenter',()=>FINE&&show(c.dataset.k));c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(c.dataset.k)}})});
 d.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{d.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;
  cities.forEach(c=>c.classList.toggle('dim',f!=='all'&&!c.classList.contains(f)));const first=cities.find(c=>f==='all'||c.classList.contains(f));first&&show(first.dataset.k)}));
 show('brampton')}
// faq tabs
d.querySelectorAll('.tabs').forEach(t=>{const bs=[...t.querySelectorAll('button')];bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);d.getElementById(x.getAttribute('aria-controls')).hidden=!on})}))});
// multi-step quote form (preview: nothing is sent)
d.querySelectorAll('form.form').forEach(f=>{const fs=[...f.querySelectorAll('.fs')],bars=[...f.querySelectorAll('.steps i')],prev=f.querySelector('[data-prev]'),next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),err=f.querySelector('.err');let i=0;
 const valid=()=>{const cur=fs[i];if(!cur)return true;for(const el of cur.querySelectorAll('[required]')){if(el.type==='radio'){if(!cur.querySelector(`[name="${el.name}"]:checked`)){err.textContent='Please choose an option.';return false}}else if(!el.checkValidity()){err.textContent=(el.labels&&el.labels[0]?el.labels[0].textContent.replace(' *',''):'This field')+': please check this field.';el.focus();return false}}err.textContent='';return true};
 const go=n=>{i=n;fs.forEach((x,k)=>x.classList.toggle('on',k===i));bars.forEach((x,k)=>x.classList.toggle('on',k<=i));if(prev)prev.hidden=i===0;if(next)next.hidden=i===fs.length-1;if(sub)sub.hidden=fs.length>1&&i!==fs.length-1;const lg=fs[i].querySelector('legend');lg&&lg.focus&&(lg.tabIndex=-1,i&&lg.focus())};
 if(fs.length>1)go(0);
 next&&next.addEventListener('click',()=>{if(valid())go(i+1)});prev&&prev.addEventListener('click',()=>go(i-1));
 f.addEventListener('input',()=>{if(err.textContent)valid()});
 f.addEventListener('submit',e=>{e.preventDefault();if(!valid())return;f.querySelector('.body').hidden=true;const dn=f.querySelector('.done');dn.classList.add('on');dn.tabIndex=-1;dn.focus()})});
})();

(function(){
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const DESK=matchMedia('(min-width:900px)');
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="rgba(14,23,20,.12)"/></svg><svg class="on" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#FBBC04"/></svg>';
const small=n=>Array.from({length:n},()=>'<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#FBBC04"/></svg>').join('');
if($('#heroStars'))$('#heroStars').innerHTML=small(5);
if($('#bigStars'))$('#bigStars').innerHTML=Array.from({length:5},(_,i)=>`<span class="st" style="--i:${i}">${STAR}</span>`).join('');

/* split words */
$$('[data-split]').forEach(el=>{
  const base=+(el.dataset.delay||0); let i=0;
  el.querySelectorAll('span,b').forEach(part=>{
    const words=part.textContent.trim().split(/\s+/);
    part.innerHTML=words.map(w=>`<span class="w" style="--i:${i++};--d:${base}ms"><span>${w}</span></span>`).join(' ');
  });
});
/* hero text in straight away, no loading screen */
requestAnimationFrame(()=>{document.body.classList.add('go');$$('.hero [data-split]').forEach(e=>e.classList.add('in'))});

/* reviews: real client quotes. Add Kilkenny, Carlow and Laois reviews as they come in */
const RV=[
 ['Natalia and Patrick Lynch','County Kildare','#3f7a64','We were consistently impressed by their ability to deliver the project on time and within budget.','Full house renovation and kitchen extension'],
 ['Joe and Sharon Costello','Dublin','#4a6a8d','Our project manager was so helpful and took all our ideas on board.','Home extension and renovation'],
 ['Luan and Mia','Dublin 14','#8d6e4a','We could not be happier with the result!','Extension and renovation']
];
const track=$('#rvTrack'),dotsEl=$('#rvDots');let rvUpdate=()=>{};
if(track){
  track.innerHTML=RV.map(([n,m,c,t,tag])=>`<article class="rv"><div class="rv-h"><span class="av" style="background:${c}">${n[0]}</span><div class="who"><b>${n}</b><span>${m}</span></div></div>
<div class="s5">${small(5)}</div><p>"${t}"</p><div class="tag"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>${tag}</div></article>`).join('');
  dotsEl.innerHTML=RV.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('');
  let rvIdx=0,rvAuto=true;const cards=$$('.rv',track);
  rvUpdate=function(){
    if(DESK.matches){cards.forEach(c=>{c.style.transform='';c.style.opacity=''});return}
    const mid=track.scrollLeft+track.clientWidth/2;let best=0,bd=1e9;
    cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=i}
      const k=Math.min(1,d/c.offsetWidth);c.style.transform=`scale(${1-k*.05})`;c.style.opacity=1-k*.45});
    rvIdx=best;$$('i',dotsEl).forEach((d,i)=>d.classList.toggle('on',i===best));
  };
  track.addEventListener('scroll',()=>requestAnimationFrame(rvUpdate),{passive:true});
  ['touchstart','pointerdown'].forEach(e=>track.addEventListener(e,()=>rvAuto=false,{passive:true}));
  setInterval(()=>{if(!rvAuto||DESK.matches)return;const r=track.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;
    const n=(rvIdx+1)%cards.length;track.scrollTo({left:cards[n].offsetLeft-(track.clientWidth-cards[n].offsetWidth)/2,behavior:'smooth'})},4800);
  rvUpdate();
}

/* FAQ accordions */
$$('.faq-q').forEach(q=>q.addEventListener('click',()=>{const it=q.parentNode,open=!it.classList.contains('open');
  it.classList.toggle('open',open);q.setAttribute('aria-expanded',open)}));

/* reveal observer */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');countUp(e.target);io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
$$('[data-r],[data-split],.rv-top').forEach(el=>{if(!el.closest('.hero'))io.observe(el)});
function countUp(root){
  const els=root.matches('[data-count]')?[root]:$$('[data-count]',root);
  els.forEach(el=>{if(el._done)return;el._done=1;const to=+el.dataset.count,dec=+(el.dataset.dec||0),t0=performance.now(),D=1600;
    (function f(t){const k=Math.max(0,Math.min(1,(t-t0)/D)),e=1-Math.pow(1-k,4);el.textContent=(to*e).toFixed(dec);if(k<1)requestAnimationFrame(f)})(t0)});
}

/* scroll engine: the page is a rounded sheet that slides up over the hero photo and widens as you scroll */
const prog=$('#prog'),hero=$('#top'),media=$('#heroMedia'),heroC=$('#heroC'),sheet=$('#sheet'),dock=$('#dock'),quote=$('#quote'),procLine=$('#procLine'),proc=$('#proc');
const psteps=$$('.pstep'),pimgs=$$('.pimg');
function onScroll(){
  const y=scrollY,H=innerHeight,doc=document.documentElement.scrollHeight-H;
  if(prog)prog.style.transform=`scaleX(${doc>0?y/doc:0})`;
  const p=Math.min(1,y/(H*.55));
  if(sheet){if(p<1){const side=(DESK.matches?18:10)*(1-p),r=26*(1-p*.7);sheet.style.clipPath=`inset(0 ${side}px 0 ${side}px round ${r}px ${r}px 0 0)`}else sheet.style.clipPath='none'}
  const hp=Math.min(1,y/H);
  if(hero)hero.style.visibility=y>H*1.3?'hidden':'visible';
  if(media)media.style.transform=`scale(${1+hp*.08})`;
  if(heroC){heroC.style.transform=`translateY(${hp*-50}px)`;heroC.style.opacity=1-hp*1.5}
  let qIn=false;if(quote){const q=quote.getBoundingClientRect();qIn=q.top<H*.6&&q.bottom>H*.3}
  if(dock)dock.classList.toggle('show',y>H*.75&&!qIn);
  if(proc){const pr=proc.getBoundingClientRect();const k=Math.max(0,Math.min(1,(H*.7-pr.top)/pr.height));procLine.style.transform=`scaleY(${k})`;
    psteps.forEach(s=>{const r=s.getBoundingClientRect();s.classList.toggle('lit',r.top<H*.7)})}
  $$('.pimg').forEach(el=>{const r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>H)return;const c=(r.top+r.height/2-H/2)/H;el.style.transform=`translateY(${c*-9}%)`});
}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{onScroll();tick=false})}},{passive:true});
addEventListener('resize',()=>{onScroll();rvUpdate()});onScroll();

/* menu */
const tgl=o=>document.body.classList.toggle('menu-open',o);
if($('#menuBtn')){$('#menuBtn').onclick=()=>tgl(true);$('#menuClose').onclick=()=>tgl(false);$$('#menu a').forEach(a=>a.addEventListener('click',()=>tgl(false)))}

/* quote form: two steps with a 3D flip */
const state={};let cur=1,busy=false;
const bar=$$('#stepsBar i'),backBtn=$('#backBtn'),stepNo=$('#stepNo');
const hook=n=>{if(window.onFormStep)window.onFormStep(n)};
function goStep(n,instant){
  if(n===cur||busy)return;const from=$(`.qstep[data-step="${cur}"]`),to=$(`.qstep[data-step="${n}"]`),dir=n>cur?1:-1;
  const fin=()=>{from.classList.remove('on');to.classList.add('on');cur=n;
    if(!instant)to.animate([{transform:`rotateY(${dir*-75}deg) translateZ(-60px)`,opacity:0},{transform:'none',opacity:1}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
    busy=false;after()};
  busy=true;
  if(instant){fin();return}
  from.animate([{transform:'none',opacity:1},{transform:`rotateY(${dir*75}deg) translateZ(-60px)`,opacity:0}],{duration:300,easing:'cubic-bezier(.5,0,.75,0)'}).onfinish=fin;
}
function after(){
  bar.forEach((b,i)=>b.classList.toggle('on',i<Math.min(cur,2)));
  backBtn.classList.toggle('show',cur===2);
  stepNo.textContent=cur<3?`STEP ${cur} OF 2`:'SENT';
  hook(cur);
  if(cur===2){$('#summary').innerHTML=['type'].filter(k=>state[k]).map(k=>`<span>${state[k]}</span>`).join('')}
  if(cur===3){setTimeout(()=>$('#done').classList.add('show'),50)}
}
$$('.tiles').forEach(g=>{
  const key=g.dataset.key;
  $$('.tile',g).forEach(t=>{
    t.addEventListener('click',()=>{
      $$('.tile',g).forEach(x=>x.classList.remove('sel'));t.classList.add('sel');state[key]=t.dataset.v;
      const s=+g.closest('.qstep').dataset.step;hook('pick');
      setTimeout(()=>goStep(s+1),480);
    });
    t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      t.style.setProperty('--ry',`${x*14}deg`);t.style.setProperty('--rx',`${y*-14}deg`)});
    ['pointerleave','pointerup','pointercancel'].forEach(ev=>t.addEventListener(ev,()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}));
  });
});
if(backBtn)backBtn.onclick=()=>goStep(cur-1);
$$('.fld input').forEach(i=>i.addEventListener('input',()=>i.parentNode.classList.remove('err')));
const form=$('#qForm');
if(form)form.addEventListener('submit',e=>{
  e.preventDefault();let ok=true;
  [['fName',v=>v.trim().length>1],['fPhone',v=>v.replace(/\D/g,'').length>=9],['fEmail',v=>!v.trim()||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())]].forEach(([id,fn])=>{const el=$('#'+id),bad=!fn(el.value);el.parentNode.classList.toggle('err',bad);if(bad)ok=false});
  if(!ok){form.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:320});return}
  const nm=$('#fName').value.trim().split(' ')[0];
  $('#doneTxt').textContent=`Thanks ${nm}. We will ring you back to talk it through and arrange a site visit.`;
  /* TODO before go-live: send this lead to Mark (email / CRM webhook). Name and phone are required, email is optional.
     const lead={type:state.type,name:$('#fName').value,phone:$('#fPhone').value,town:$('#fPost').value,email:$('#fEmail').value,note:$('#fNote').value,page:location.pathname}; */
  goStep(3);
  setTimeout(()=>{const b=$('.qbox');scrollTo({top:b.getBoundingClientRect().top+scrollY-20,behavior:'smooth'})},320);
});
/* any "start a project like this" link can preselect a job type */
$$('[data-type]').forEach(a=>a.addEventListener('click',()=>{const t=a.dataset.type;state.type=t;goStep(1,true);
  $$('.qstep[data-step="1"] .tile').forEach(x=>x.classList.toggle('sel',x.dataset.v===t));setTimeout(()=>goStep(2),900)}));
window.BB={goStep,state};
})();
/* photo lightbox + our work filter */
(function(){
  const links=[...document.querySelectorAll('a[data-lb]')];if(!links.length)return;
  const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><p></p><button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button>';
  document.body.appendChild(lb);const im=lb.querySelector('img'),cp=lb.querySelector('p');let list=[],i=0;
  const show=k=>{i=(k+list.length)%list.length;const a=list[i];im.src=a.href;im.alt=a.dataset.cap||'';cp.textContent=a.dataset.cap||''};
  const close=()=>{lb.classList.remove('open');document.body.style.overflow=''};
  links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const g=a.closest('.lb-group');
    list=[...(g||document).querySelectorAll('a[data-lb]')].filter(x=>!x.classList.contains('hide'));show(list.indexOf(a));lb.classList.add('open');document.body.style.overflow='hidden'}));
  lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>show(i-1);lb.querySelector('.nx').onclick=()=>show(i+1);
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  let sx=null;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
  lb.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(i+(d<0?1:-1));sx=null});
  document.querySelectorAll('.wk-filter button').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.wk-filter button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;
    document.querySelectorAll('.masonry .wk').forEach(w=>w.classList.toggle('hide',f!=='all'&&w.dataset.g!==f))}));
})();

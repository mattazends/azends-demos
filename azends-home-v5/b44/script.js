/* eslint-disable */
export function runHomeScript(){
document.documentElement.classList.add('js');
const stop=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const mq=matchMedia('(max-width:860px)'),MOB=mq.matches;
const fine=matchMedia('(pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ac=new AbortController(),sg=ac.signal;let alive=true,lenis=null;
mq.addEventListener('change',()=>location.reload(),{signal:sg});
const CASE='https://azendsmarketing.com/start#result-';
const I={
ads:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 13V8M8 13V3M13 13V6"/></svg>',
search:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="7" cy="7" r="4"/><path d="M10.2 10.2 13.5 13.5"/></svg>',
pound:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.6C10.4 3.4 9.4 2.8 8.2 2.8 6.6 2.8 5.6 4 5.6 5.6c0 2.2 1 3.2 0 7.4h6M4 8.6h5"/></svg>',
up:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>',
call:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3.5c0 5.2 4.3 9.5 9.5 9.5l.9-2.6-2.6-1.3-1.2 1.2C8 9.600 6.400 8 5.700 6.400l1.200-1.200L5.600 2.600z"/></svg>',
cal:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2.5" y="3.5" width="11" height="10" rx="2"/><path d="M2.500 7h11M5.500 2v3M10.500 2v3"/></svg>',
site:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="3" width="12" height="10" rx="2"/><path d="M2 6.500h12"/></svg>'};
const CARDS=[
{id:'ads39',ic:'amber',icon:'ads',k:'Google Ads',t:'233 leads',s:'Extension company',col:0,val:233,cs:'ads-39k'},
{id:'seo19',ic:'green',icon:'search',k:'Google Search',t:'19.3K clicks',s:'Painting and decorating',col:1,val:19.3,cs:'seo-19k'},
{id:'ads12',ic:'amber',icon:'ads',k:'Google Ads',t:'115 leads',s:'Trade company',col:0,val:115,cs:'ads-12k'},
{id:'site',ic:'ink',icon:'site',k:'Website',t:'Live',s:'in under a week',col:2,val:1},
{id:'seo7',ic:'blue',icon:'up',k:'Avg. position',big:'3.9',s:'Interiors company',col:1,val:7.84,cs:'seo-7k'},
{id:'call',dk:1,ic:'paper',icon:'call',k:'Missed call',t:'Texted back',s:'Automatically',col:2,val:1},
{id:'ads24',ic:'coral',icon:'ads',k:'Leads',big:'202',s:'General construction',col:0,val:202,cs:'ads-24k'},
{id:'book',ic:'green',icon:'cal',k:'Booking',dash:'Tap to book',col:2,val:1}];
const byId=Object.fromEntries(CARDS.map(c=>[c.id,c]));
function makeCard(c,cls){const el=document.createElement(c.cs?'a':'div');el.className='g'+(c.dk?' dk':'')+(cls?' '+cls:'');if(c.cs){el.href=CASE+c.cs;el.target='_blank';el.rel='noopener';el.title='Open the full breakdown'}
el.innerHTML='<div class="gi"><div class="gh"><span class="ic '+c.ic+'">'+I[c.icon]+'</span><span class="k">'+c.k+'</span></div>'+(c.dash?'<div class="dash">'+c.dash+'</div>':(c.big?'<div class="big">'+c.big+'</div>':'<div class="t">'+c.t+'</div>')+'<div class="s">'+c.s+'</div>')+'</div>';return el}
const RES=[
{id:'ads39',k:'Google Ads',who:'Extension company',big:'233 leads.',d:'Extension company. £39.2K on Google Ads at £168 a lead.',st:[['Leads','233'],['Cost per lead','£168'],['Clicks','8.52K'],['Ad spend','£39.2K']],wh:[860,124]},
{id:'seo19',k:'Google Search',who:'Painting and decorating',big:'19.3K clicks.',d:'Painting and decorating company. Three months of Google search.',st:[['Clicks','19.3K'],['Impressions','312K'],['Avg. position','4.5'],['Period','3 months']],wh:[860,261]},
{id:'ads24',k:'Google Ads',who:'General construction',big:'202 leads.',d:'General construction company. £24.9K on Google Ads at £123 a lead.',st:[['Leads','202'],['Cost per lead','£123'],['Clicks','7.22K'],['Ad spend','£24.9K']],wh:[860,159]},
{id:'seo7',k:'Google Search',who:'Interiors company',big:'7.84K clicks.',d:'Interiors company. Three months of Google search.',st:[['Clicks','7.84K'],['Impressions','117K'],['Avg. position','3.9'],['Period','3 months']],wh:[860,259]},
{id:'ads12',k:'Google Ads',who:'Trade company',big:'115 leads.',d:'Trade company. $12.7K on Google Ads at $2.95 a click.',st:[['Leads','115'],['Cost per click','$2.95'],['Impressions','223K'],['Ad spend','$12.7K']],wh:[860,130]}];
const stephd=$('.stephd'),slotEl=$('#slot'),segBox=$('.segs');
RES.forEach((r,n)=>{const c=byId[r.id];stephd.insertAdjacentHTML('beforeend','<div class="sh'+(n?'':' on')+'"><b>'+r.big+'</b><span>'+r.d+'</span></div>');segBox.insertAdjacentHTML('beforeend','<i><b></b></i>');
slotEl.insertAdjacentHTML('beforeend','<a class="panel p-res" href="'+CASE+c.cs+'" target="_blank" rel="noopener"><div class="gh"><span class="ic '+c.ic+'">'+I[c.icon]+'</span><span class="k">'+r.k+' · '+r.who+'</span></div><div class="phd"><b>'+r.big+'</b><span>'+r.d+'</span></div><div class="shot"><img src="https://azendsmarketing.com/start-results/'+c.cs+'.webp" width="'+r.wh[0]+'" height="'+r.wh[1]+'" alt="'+r.k+' screenshot, '+r.who.toLowerCase()+'"></div><div class="grid">'+r.st.map(x=>'<div><span class="mono">'+x[0]+'</span><b>'+x[1]+'</b></div>').join('')+'</div><div class="ok">Real account, name hidden<i>Open →</i></div></a>')});
$$('[data-cards]').forEach(b=>b.dataset.cards.split(',').forEach(id=>b.appendChild(makeCard(byId[id],'st'))));

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.wr').forEach(e=>io.observe(e));

/* faq */
$$('.qa button').forEach(b=>b.addEventListener('click',()=>{const q=b.parentNode,was=q.classList.contains('open');$$('.qa').forEach(x=>x.classList.remove('open'));if(!was)q.classList.add('open')}));

/* reels */
const REELS=[['ae3ca171c8bf0be425a2944ab62580d1_azends-reel-1','522K views'],['1e0f311348c83ef702d9a0ebb480f9ac_azends-reel-2','60K views'],['6fd7e49f178cc44540568b26182285e8_azends-reel-3','34K views'],['831ef51a596c52801cc34c9a1bf2d523_azends-reel-4','7K views']];
const reels=$('#reels');
REELS.forEach(r=>{const d=document.createElement('div');d.className='reel';d.innerHTML='<video muted loop playsinline preload="none" data-src="https://media.base44.com/videos/public/69a770705e267451b2ad174f/'+r[0]+'.mp4"></video><span class="snd">♪</span><span class="mono v">'+r[1]+'</span>';reels.appendChild(d)});
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else{v.pause();v.muted=true;v.parentNode.classList.remove('loud')}}),{threshold:.5});
$$('.reel video').forEach(v=>{vio.observe(v);v.parentNode.addEventListener('click',()=>{const on=v.muted;$$('.reel video').forEach(o=>{o.muted=true;o.parentNode.querySelector('.snd').textContent='♪'});v.muted=!on;if(on){v.play().catch(()=>{});v.parentNode.querySelector('.snd').textContent='■'}})});

/* results q and a */
const QA=[
{q:'What did £39K of ads bring in?',a:'<u>233 qualified leads</u> for an extension company, at <u>£168 a lead</u>, from £39.2K of Google Ads.',src:['ads39']},
{q:'How fast can search move?',a:'<u>19.3K clicks</u> from Google in three months for a painting and decorating company, at an average position of <u>4.5</u>.',src:['seo19']},
{q:'What does a lead cost?',a:'<u>£123</u> for general construction. <u>£168</u> for extensions. Both from Google Ads.',src:['ads24','ads39']},
{q:'What is the total so far?',a:'<u>550 qualified leads</u> across three ad accounts, and <u>27.1K clicks</u> from Google across two sites.',src:['ads39','ads24','ads12','seo19','seo7']}];
const ans={on:false,src:[],i:-1};let askTok=0,asked=false;
const chips=$('#chips'),askq=$('#askq'),answer=$('#answer'),readfrom=$('#readfrom'),msrc=$('#m-src');
QA.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x.q;b.addEventListener('click',()=>ask(i));chips.appendChild(b)});
$('#askgo').addEventListener('click',()=>ask((ans.i+1)%QA.length));
function words(html){let n=0,out='';html.split(/(<u>.*?<\/u>)/).forEach(part=>{const u=part.startsWith('<u>'),txt=u?part.slice(3,-4):part;txt.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){out+=' ';return}out+='<span style="transition-delay:'+(n++*45)+'ms">'+(u?'<u>'+w+'</u>':w)+'</span>'})});return out}
function ask(i){asked=true;const tok=++askTok,x=QA[i];ans.on=false;ans.i=i;readfrom.classList.remove('on');answer.classList.remove('go');
$$('button',chips).forEach((b,n)=>b.classList.toggle('on',n===i));askq.textContent='';let n=0;
(function type(){if(tok!==askTok)return;askq.textContent=x.q.slice(0,++n);if(n<x.q.length)setTimeout(type,reduce?0:26);else setTimeout(show,220)})();
function show(){if(tok!==askTok)return;answer.innerHTML=words(x.a);void answer.offsetWidth;answer.classList.add('go');ans.src=x.src;ans.on=true;readfrom.classList.add('on');
if(MOB){msrc.innerHTML='';x.src.forEach(id=>msrc.appendChild(makeCard(byId[id],'st')))}}}

/* nav */
const nav=$('#nav'),navSecs=$$('[data-nav]'),darks=$$('[data-dark]'),links=$$('.links a');
function navState(){let cur='';const vh=innerHeight;navSecs.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<vh*.5&&r.bottom>vh*.5)cur=s.dataset.nav});links.forEach(a=>a.classList.toggle('on',a.dataset.s===cur));
nav.classList.toggle('dk',darks.some(s=>{const r=s.getBoundingClientRect();return r.top<32&&r.bottom>32}))}

/* phone: sheet + simple state */
const system=$('#system'),results=$('#results');
function destroy(){alive=false;ac.abort();io.disconnect();vio.disconnect();if(lenis)lenis.destroy();$$('.g').forEach(e=>e.remove());['#reels','#chips','.stephd','#slot','.segs','#m-src','#answer','#askq'].forEach(q=>{const e=$(q);if(e)e.innerHTML=''})}
if(MOB){
const heroEl=$('#hero');let hp0=-1;
const upd=()=>{const r=system.getBoundingClientRect();system.style.setProperty('--sh',clamp((innerHeight-84-r.top)/(innerHeight*.5)).toFixed(3));const hp=reduce?0:+clamp(scrollY/(innerHeight*.82)).toFixed(3);if(hp!==hp0){hp0=hp;heroEl.style.setProperty('--hp',hp)}navState()};
addEventListener('scroll',upd,{passive:true,signal:sg});addEventListener('resize',upd,{signal:sg});upd();
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting&&!asked){ask(0);o.disconnect()}},{threshold:.1,rootMargin:'0px 0px 20% 0px'}).observe($('.ask'));
return destroy}

/* ---------- desktop engine ---------- */
function startLenis(){if(!alive||lenis||!fine||reduce||!window.Lenis||/nolenis/.test(location.search))return;lenis=new window.Lenis({lerp:.1});window.__lenis=lenis}
startLenis();window.__azhLenis=startLenis;
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();const y=t.id==='top'?0:t.getBoundingClientRect().top+scrollY+(t.id==='system'?innerHeight*.9:0);lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:'smooth'})}));

const who=$('.who'),fig2=$('#fig2'),slot=$('#slot'),tray=$('#tray'),piles=$$('.pile'),rowslot=$('#rowslot'),srcslot=$('#srcslot'),board=$('#channels'),endS=$('#end'),panels=$$('.panel'),shs=$$('.sh'),segs=$$('.segs i'),stepno=$('#stepno'),cnts=$$('[data-cnt]');
const AR=944/1040;let vw=innerWidth,vh=innerHeight;
const OX=[-.47,-.67,-.77,-.50,.03,.47,.60,.50],OY=[-.42,-.12,.18,.43,.52,.24,-.11,-.45],OR=[-5,3,-4,5,-3,4,-5,6];
const ORD=[0,1,6,5,4,2,3,7],RANK=[0,0,2,1,1,0,1,2],COLN=[3,2,3],JX=[-.06,.07,-.03],JR=[-3,3,-2];
const DOCK=RES.map(r=>r.id),NS=RES.length;
const cast=$('#cast');
const C=CARDS.map((c,i)=>({c,i,el:cast.appendChild(makeCard(c)),key:'hero',from:null,t0:0,done:true,pose:null}));
let fr,f2,step=0,dockOK=false;
function orbit(cd,f,sc){const cw=f.width*.215*(sc||1);return{x:f.left+f.width*(.5+OX[cd.i]),y:f.top+f.height*(.5+OY[cd.i]),w:cw,h:cw*.8,r:OR[cd.i],u:cw/10,o:1}}
function station(cd){const k=cd.key,i=cd.i;let r,w,h;
if(k==='hero'){const cw=fr.width*.16;return{x:fr.left+fr.width*(.5+OX[i]*.35),y:fr.top+fr.height*(.5+OY[i]*.35),w:cw,h:cw*.8,r:0,u:cw/10,o:0}}
if(k==='orbit')return orbit(cd,fr);
if(k==='end')return orbit(cd,f2,1.02);
if(k==='dock'){r=slot.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,r:0,u:parseFloat(getComputedStyle(slot).fontSize),o:1}}
if(k==='tray'){r=tray.getBoundingClientRect();w=Math.min(112,r.width/4.4);h=w*.8;const o=ORD[i];return{x:r.left+w/2+o*(r.width-w)/7,y:r.top+r.height/2+(o%2?7:-7),w,h,r:(o-3.5)*2.2,u:w/10,o:1}}
if(k==='board'){r=piles[cd.c.col].getBoundingClientRect();const j=RANK[i],n=COLN[cd.c.col];w=Math.min(r.width*.76,140);h=w*.8;const st=Math.min((r.height-h)/Math.max(n-1,1),h*.66),y0=r.top+(r.height-(h+st*(n-1)))/2+h/2;return{x:r.left+r.width/2+JX[j]*r.width,y:y0+st*j,w,h,r:JR[j],u:w/10,o:1}}
if(k==='src'){r=srcslot.getBoundingClientRect();const n=ans.src.length,j=ans.src.indexOf(cd.c.id);w=Math.min(r.width/(1+(n-1)*.6),134);h=w*.8;return{x:r.left+w/2+j*w*.6,y:r.top+r.height/2+(j%2?7:-5),w,h,r:(j-(n-1)/2)*4,u:w/10,o:1}}
r=rowslot.getBoundingClientRect();const cell=r.width/8;w=Math.min(cell*.8,134);h=w*.8;return{x:r.left+cell*(i+.5),y:r.top+r.height/2+(i%2?8:-8),w,h,r:OR[i]*.5,u:w/10,o:ans.on?.3:1}}
function direct(y){const bR=board.getBoundingClientRect(),rR=results.getBoundingClientRect(),eR=endS.getBoundingClientRect(),sR=slot.getBoundingClientRect();
if(eR.top<vh*.85&&rR.bottom<0)return C.map(()=>'end');
if(rR.top<vh*.62)return C.map(cd=>ans.on&&ans.src.includes(cd.c.id)?'src':'row');
if(bR.top<vh*.62){const p=clamp(-bR.top/(bR.height-vh));return C.map(cd=>p>.05+.8*ORD[cd.i]/8?'board':'tray')}
if(y<30)return C.map(()=>'hero');
dockOK=sR.top<vh*.86;return C.map(cd=>dockOK&&cd.c.id===DOCK[step]?'dock':'orbit')}
function stage(y){const a=ease(clamp(y/(vh*.85))),fw=Math.min(vh*.8,vw*.39),hw=fw*.62,w=mix(hw,fw,a),hx=vw*.5-hw*.52,hy=vh-hw*AR*.9,fx=vw*.362-fw/2,fy=(vh-fw*AR)/2+vh*.04;
who.style.width=w.toFixed(1)+'px';who.style.transform='translate3d('+mix(hx,fx,a).toFixed(1)+'px,'+mix(hy,fy,a).toFixed(1)+'px,0)';who.style.opacity=mix(.3,1,clamp(y/(vh*.4))).toFixed(3)}
function frame(now){if(!alive)return;if(lenis)lenis.raf(now);const y=scrollY;vw=innerWidth;vh=innerHeight;stage(y);fr=who.getBoundingClientRect();f2=fig2.getBoundingClientRect();
const sT=system.getBoundingClientRect(),p1=clamp(-sT.top/(sT.height-vh));step=Math.min(NS-1,Math.floor(p1*NS));
shs.forEach((s,k)=>s.classList.toggle('on',k===step));segs.forEach((s,k)=>s.style.setProperty('--f',clamp(p1*NS-k).toFixed(3)));stepno.textContent='0'+(step+1);
const keys=direct(y);let ready=-1;const sum=[0,0,0];
C.forEach((cd,n)=>{const k=keys[n];if(k!==cd.key){cd.from=cd.pose||station(cd);const stag=(k==='board'||k==='dock'||cd.key==='dock')?0:(k==='src'?0:ORD[n]*40);cd.key=k;cd.t0=now+stag;cd.done=false;cd.el.classList.remove('docked')}
const tg=station(cd);let p=tg;if(!cd.done&&cd.from){const t=clamp((now-cd.t0)/(reduce?1:880)),e=ease(t),f=cd.from;p={x:mix(f.x,tg.x,e),y:mix(f.y,tg.y,e)-Math.sin(Math.PI*e)*18,w:mix(f.w,tg.w,e),h:mix(f.h,tg.h,e),r:mix(f.r,tg.r,e)+Math.sin(Math.PI*e)*4,u:mix(f.u,tg.u,e),o:mix(f.o,tg.o,e)};if(t>=1){cd.done=true;cd.from=null;p=tg}}
cd.pose=p;const el=cd.el.style;if(p.y<-260||p.y>vh+260||p.o<.01){el.visibility='hidden'}else{el.visibility='';el.transform='translate3d('+(p.x-p.w/2).toFixed(1)+'px,'+(p.y-p.h/2).toFixed(1)+'px,0) rotate('+p.r.toFixed(2)+'deg)';el.width=p.w.toFixed(1)+'px';el.height=p.h.toFixed(1)+'px';el.fontSize=p.u.toFixed(2)+'px';el.opacity=p.o.toFixed(3)}
if(cd.key==='dock'&&cd.done){cd.el.classList.add('docked');ready=DOCK.indexOf(cd.c.id)}
if(cd.key==='board'&&(cd.done||now-cd.t0>520))sum[cd.c.col]+=cd.c.val});
panels.forEach((p,k)=>p.classList.toggle('on',k===ready));
const bIn=board.getBoundingClientRect();if(bIn.top<vh&&bIn.bottom>0){const t=[String(Math.round(sum[0])),sum[1]?sum[1].toFixed(1)+'K':'0',String(sum[2])];cnts.forEach((c,k)=>{if(c.textContent!==t[k])c.textContent=t[k]})}
const rR=results.getBoundingClientRect();if(!asked&&rR.top<-(rR.height-vh)*.16)ask(0);
navState();ink(now);requestAnimationFrame(frame)}

/* ink trail + ring */
const cv=$('#ink'),cx=cv.getContext('2d'),ring=$('#ring');let pts=[],live=false,mx=-99,my=-99,rx=0,ry=0;const INK=fine&&!reduce;
function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener('resize',size,{signal:sg});
if(INK){addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;const l=pts[pts.length-1];if(!l||Math.hypot(l.x-mx,l.y-my)>3)pts.push({x:mx,y:my,t:performance.now()});if(pts.length>90)pts.shift();ring.classList.add('on')},{passive:true,signal:sg});
document.addEventListener('pointerover',e=>ring.classList.toggle('big',!!e.target.closest('a,button,.reel')),{signal:sg});document.addEventListener('pointerleave',()=>ring.classList.remove('on'),{signal:sg})}
function ink(now){if(!INK)return;rx+=(mx-rx)*.22;ry+=(my-ry)*.22;ring.style.transform='translate3d('+rx.toFixed(1)+'px,'+ry.toFixed(1)+'px,0)';
const L=760;while(pts.length&&now-pts[0].t>L)pts.shift();if(pts.length<2){if(live){cx.clearRect(0,0,cv.width,cv.height);live=false}return}
live=true;cx.clearRect(0,0,cv.width,cv.height);cx.strokeStyle=cx.fillStyle='#fff';cx.lineCap='round';cx.lineJoin='round';
for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=1-(now-b.t)/L;cx.lineWidth=Math.max(1,64*l*l);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}

requestAnimationFrame(frame);
return destroy})();
if(!window.Lenis){var ls=document.createElement('script');ls.src='/home-v5/lenis.min.js';ls.onload=function(){window.__azhLenis&&window.__azhLenis()};document.head.appendChild(ls)}
return function(){try{stop()}catch(e){}document.documentElement.classList.remove('js')}}

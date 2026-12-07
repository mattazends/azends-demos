(function(){
  var tour=document.querySelector('.tour');if(!tour)return;
  var stage=tour.querySelector('.tstage'),scenes=[].slice.call(tour.querySelectorAll('.tscene')),cards=[].slice.call(tour.querySelectorAll('.tcard')),steps=[].slice.call(tour.querySelectorAll('.tsteps button')),hint=tour.querySelector('.thint');
  var N=scenes.length,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  // place pins in image pixel space (object-fit: cover aware)
  function layout(){
    var w=stage.clientWidth,h=stage.clientHeight;
    scenes.forEach(function(sc){
      var iw=+sc.dataset.w,ih=+sc.dataset.h,s=Math.max(w/iw,h/ih);
      var pins=[].slice.call(sc.querySelectorAll('.tpin')),px=pins.map(function(p){return +p.dataset.x/100}),py=pins.map(function(p){return +p.dataset.y/100});
      var spanX=px.length?Math.max.apply(0,px)-Math.min.apply(0,px):0,spanY=py.length?Math.max.apply(0,py)-Math.min.apply(0,py):0,m=44;
      // shrink (instead of cropping) when the pins would not all fit
      if(spanX*iw*s>w-2*m)s=Math.min(s,(w-2*m)/(spanX*iw));
      if(spanY*ih*s>h-2*m)s=Math.min(s,(h-2*m)/(spanY*ih));
      var dw=iw*s,dh=ih*s;
      var cx=px.length?(Math.min.apply(0,px)+Math.max.apply(0,px))/2*dw:dw/2,cy=py.length?(Math.min.apply(0,py)+Math.max.apply(0,py))/2*dh:dh/2;
      var ox=dw>w?clamp(w/2-cx,w-dw,0):(w-dw)/2,oy=dh>h?clamp(h/2-cy,h-dh,0):(h-dh)/2;
      var im=sc.querySelector('img.main');im.style.width=dw+'px';im.style.height=dh+'px';im.style.left=ox+'px';im.style.top=oy+'px';
      sc._map=function(x,y){return [ox+x/100*dw,oy+y/100*dh]};
      pins.forEach(function(p){var xy=sc._map(+p.dataset.x,+p.dataset.y);p.style.left=xy[0]+'px';p.style.top=xy[1]+'px';p.classList.toggle('l',xy[0]>w*.6)});
      if(sc.dataset.zx){var z=sc._map(+sc.dataset.zx,+sc.dataset.zy);sc.style.transformOrigin=z[0]+'px '+z[1]+'px'}
    });
    frame();
  }
  var last=-1;
  function frame(){
    var r=tour.getBoundingClientRect(),total=tour.offsetHeight-innerHeight;
    var p=clamp(-r.top/total,0,1)*N;                  // 0..N
    var idx=Math.min(N-1,Math.floor(p)),t=p-idx;      // scene + local progress
    scenes.forEach(function(sc,i){
      var op=0,sc1=1;
      if(i===idx){
        var z=(i<N-1)?ease(clamp((t-.74)/.26,0,1)):0;  // zoom out of this scene near its end
        op=1-z;sc1=1+z*(reduce?0:2.6);
      }else if(i===idx+1){
        var z2=ease(clamp((t-.74)/.26,0,1));
        op=z2;sc1=1.14-.14*z2;
      }
      sc.style.opacity=op;sc.style.transform='scale('+sc1+')';
      sc.style.zIndex=i===idx?2:1;
      var pins=sc.querySelectorAll('.tpin');
      pins.forEach(function(pn,k){pn.classList.toggle('on',i===idx&&t>.06+k*.1&&t<.8)});
    });
    var show=idx;
    if(show!==last){
      cards.forEach(function(c,i){c.classList.toggle('on',i===show)});
      steps.forEach(function(b,i){b.classList.toggle('on',i===show)});
      last=show;
    }
    // list rows light up with their pins
    var lis=cards[idx].querySelectorAll('.tlist li');
    lis.forEach(function(li,k){li.classList.toggle('on',t>.06+k*.1||!li.dataset.pin)});
    steps.forEach(function(b,i){var f=i<idx?1:i===idx?clamp(t/.8,0,1):0;b.querySelector('i').style.transform='scaleX('+f+')'});
    if(hint)hint.style.opacity=p<.08?1:0;
  }
  var tick=false;
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;frame()})}},{passive:true});
  addEventListener('resize',layout);
  scenes.forEach(function(sc){var im=sc.querySelector('img');if(im&&!im.complete)im.addEventListener('load',layout)});
  layout();
  // step buttons jump to that room
  steps.forEach(function(b,i){b.addEventListener('click',function(){var total=tour.offsetHeight-innerHeight;scrollTo({top:tour.getBoundingClientRect().top+scrollY+total*((i+.35)/N),behavior:'smooth'})})});
  // hover list row <-> pin
  cards.forEach(function(c,i){c.querySelectorAll('.tlist li').forEach(function(li){var k=li.dataset.pin;if(!k)return;var pin=scenes[i].querySelector('.tpin[data-k="'+k+'"]');
    li.addEventListener('mouseenter',function(){pin.classList.add('hi');li.classList.add('hi')});li.addEventListener('mouseleave',function(){pin.classList.remove('hi');li.classList.remove('hi')});
    pin.addEventListener('mouseenter',function(){pin.classList.add('hi');li.classList.add('hi')});pin.addEventListener('mouseleave',function(){pin.classList.remove('hi');li.classList.remove('hi')});
    pin.addEventListener('click',function(){location.href=li.querySelector('a').href});
  })});
  // quote for this room
  tour.querySelectorAll('.tcta button').forEach(function(b){b.addEventListener('click',function(){
    var picks=b.dataset.pick.split('|');
    if(window.fgPick){window.fgPick(picks);return}
    var qq=document.getElementById('qq');if(!qq)return;
    qq.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('on',picks.indexOf(c.textContent.trim())>-1)});
    qq.scrollIntoView({behavior:'smooth',block:'center'});qq.classList.remove('flash');void qq.offsetWidth;qq.classList.add('flash');
  })});
})();

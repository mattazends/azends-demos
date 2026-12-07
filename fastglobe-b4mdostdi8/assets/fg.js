(function(){
  var qq=document.getElementById('qq');
  // chips toggle
  document.querySelectorAll('.qq .chip').forEach(function(c){c.addEventListener('click',function(){c.classList.toggle('on')})});
  // file label
  document.querySelectorAll('.qq .drop input').forEach(function(inp){var lab=inp.parentElement.querySelector('span'),o=lab.textContent;inp.addEventListener('change',function(){var n=inp.files.length;lab.textContent=n?n+' file'+(n>1?'s':'')+' attached':o;inp.parentElement.classList.toggle('has',!!n)})});
  // submit
  if(qq){
    qq.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,first=null;
      qq.querySelectorAll('[required]').forEach(function(f){var bad=!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value));f.classList.toggle('err',bad);if(bad&&!first)first=f;if(bad)ok=false});
      if(!ok){first.focus();return}
      var v=function(n){var x=qq.querySelector('[name='+n+']');return x?x.value.trim():''};
      var com=!!qq.querySelector('[name=company]');
      var jobs=[].map.call(qq.querySelectorAll('.chip.on'),function(c){return c.textContent}).join(', ');
      var data=com?{'Type':'Commercial','Name':v('name'),'Company':v('company'),'Email':v('email'),'Phone':v('phone'),'Site location':v('site'),'The work':v('work')}
        :{'Type':'Domestic','Job':jobs||'Not picked','Name':v('name'),'Phone':v('phone'),'Email':v('email'),'Postcode':v('postcode')};
      if(window.fgSend)fgSend((com?'Commercial enquiry: ':'Quote request: ')+data.Name+(com?' ('+data.Company+')':' '+data.Postcode),data,[].slice.call(qq.querySelectorAll('input[type=file]')));
      qq.classList.add('sent')});
    qq.querySelectorAll('input,textarea').forEach(function(f){f.addEventListener('input',function(){f.classList.remove('err')})});
  }
  // any "#qq" link: scroll to the card and highlight it
  document.querySelectorAll('a[href="#qq"]').forEach(function(a){a.addEventListener('click',function(ev){if(!qq)return;ev.preventDefault();qq.scrollIntoView({behavior:'smooth',block:'center'});qq.classList.remove('flash');void qq.offsetWidth;qq.classList.add('flash');setTimeout(function(){var f=qq.querySelector('input:not([type=file])');if(f&&innerWidth>760)f.focus({preventScroll:true})},700)})});
  // mobile bar hides while the quote card is on screen
  var mbar=document.querySelector('.mbar');
  if(mbar&&qq&&'IntersectionObserver' in window){new IntersectionObserver(function(es){mbar.classList.toggle('hide',es[0].isIntersecting)},{threshold:.05}).observe(qq)}
})();

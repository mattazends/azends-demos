/* Fastglobe form sender: emails every enquiry to the office inbox (no CRM).
   Reply to the email and it goes straight back to the customer. */
(function(){
  var TO='hello@fastglobe.co.uk';
  var AUTO="Thanks for getting in touch with Fastglobe Mastics. We've got your details and one of the team will be in touch shortly. Need us sooner? Call 01708 523921.";
  window.fgSend=function(subject,data,files){
    var f=document.createElement('form'),ifr=document.createElement('iframe'),id='fgs'+Date.now();
    ifr.name=id;ifr.style.display='none';document.body.appendChild(ifr);
    f.action='https://formsubmit.co/'+TO;f.method='POST';f.target=id;f.style.display='none';
    var has=files&&files.some(function(i){return i&&i.files&&i.files.length});
    if(has)f.enctype='multipart/form-data';
    function add(k,v){if(v==null||v==='')return;var i=document.createElement('input');i.type='hidden';i.name=k;i.value=v;f.appendChild(i)}
    add('_subject',subject);add('_template','table');add('_captcha','false');
    Object.keys(data).forEach(function(k){add(k,data[k])});
    var em=data['Email'];if(em){add('_replyto',em);add('_autoresponse',AUTO)}
    add('Page',location.href.split('#')[0]);
    if(has){files.forEach(function(src){if(!src||!src.files||!src.files.length)return;
      try{var dt=new DataTransfer();for(var n=0;n<src.files.length;n++)dt.items.add(src.files[n]);
        var i=document.createElement('input');i.type='file';i.name='attachment';i.multiple=true;i.files=dt.files;f.appendChild(i)}catch(e){}})}
    document.body.appendChild(f);f.submit();
    setTimeout(function(){f.remove();ifr.remove()},60000);
  };
})();

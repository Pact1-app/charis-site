(function(){
  var FORM_ENDPOINT='https://formsubmit.co/ajax/charisholdingsllc@gmail.com';
  var header=document.querySelector('[data-header]');
  var onScroll=function(){header&&header.classList.toggle('scrolled',window.scrollY>8)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var btn=document.querySelector('[data-menu]'),nav=document.querySelector('[data-nav]');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');document.body.style.overflow='';btn.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){btn.click()}});
  }

  var labels={seller:'Seller lead (cash offer request)',guest:'Midterm rental inquiry',investor:'Investor / multifamily lead',contact:'Website contact message',deal_alert:'Deal list signup'};
  document.querySelectorAll('[data-lead-form]').forEach(function(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var status=form.querySelector('.form-status');status.className='form-status';
      if(!form.checkValidity()){status.textContent='Please fill in the required fields.';status.classList.add('err');var bad=form.querySelector(':invalid');bad&&bad.focus();return}
      var fd=new FormData(form);if(fd.get('company_website')){return}
      var type=form.getAttribute('data-lead-form');
      var data={_subject:'New '+(labels[type]||'website lead')+' - '+(fd.get('name')||''),_template:'table',_captcha:'false','Lead type':labels[type]||type,'Page':location.pathname,'Submitted':new Date().toLocaleString()};
      fd.forEach(function(v,k){if(k!=='company_website'&&v)data[k.replace(/_/g,' ')]=v});
      if(fd.get('email'))data._replyto=fd.get('email');
      var b=form.querySelector('button[type=submit]');b.disabled=true;var t=b.textContent;b.textContent='Sending...';
      var ctl=window.AbortController?new AbortController():null;var tm=setTimeout(function(){ctl&&ctl.abort()},15000);
      var fallback=function(){var body=Object.keys(data).filter(function(k){return k.charAt(0)!=='_'}).map(function(k){return k+': '+data[k]}).join('\n');var href='mailto:charisholdingsllc@gmail.com?subject='+encodeURIComponent(data._subject)+'&body='+encodeURIComponent(body);status.classList.add('err');status.innerHTML='Our form service did not respond. <a class="btn btn-primary" style="margin:.5rem 0;display:inline-flex" href="'+href+'">Send this request by email</a><br>Or call or text <a href="tel:+19374794016">(937) 479-4016</a>.';location.href=href};
      fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data),signal:ctl?ctl.signal:undefined})
        .then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)==='false')throw new Error(j.message||'failed');return j})})
        .then(function(){clearTimeout(tm);form.classList.add('done');status.classList.add('ok');status.textContent=type==='deal_alert'?'You are on the list. Watch your inbox for off-market deals.':'Thank you. We received your request and will reach out soon, usually within one business day.';try{window.gtag&&gtag('event','generate_lead',{lead_type:type})}catch(_){}})
        .catch(function(){clearTimeout(tm);if(!form._fb){form._fb=1;fallback();return}status.classList.add('err');status.innerHTML='Something went wrong sending your request. Please call or text <a href="tel:+19374794016">(937) 479-4016</a> or email <a href="mailto:charisholdingsllc@gmail.com">charisholdingsllc@gmail.com</a>.'})
        .finally(function(){b.disabled=false;b.textContent=t});
    });
  });

  if(/[?&]sent=1/.test(location.search)){var f0=document.querySelector('[data-lead-form] .form-status');if(f0){f0.classList.add('ok');f0.textContent='Thank you. We received your request and will reach out soon, usually within one business day.';f0.scrollIntoView({block:'center'})}}
  var filters=document.querySelectorAll('[data-filter]');
  filters.forEach(function(f){f.addEventListener('click',function(){var c=f.getAttribute('data-filter');filters.forEach(function(x){x.classList.toggle('on',x===f)});document.querySelectorAll('[data-cat]').forEach(function(it){it.hidden=!(c==='All'||it.getAttribute('data-cat')===c)})})});
  var lb=document.querySelector('[data-lightbox]');
  if(lb&&lb.showModal){
    document.querySelectorAll('.m-open').forEach(function(b){b.addEventListener('click',function(){lb.querySelector('img').src=b.getAttribute('data-full');lb.querySelector('img').alt=b.getAttribute('data-cap');lb.querySelector('p').textContent=b.getAttribute('data-cap');lb.showModal()})});
    lb.addEventListener('click',function(e){if(e.target===lb||e.target.hasAttribute('data-lb-close'))lb.close()});
  }

  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var els=document.querySelectorAll('.section-head,.svc,.post,.steps li,.pillars>div,.card,.split>*,.m-item,.amen>div');
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');io.observe(el)}});
  }
})();

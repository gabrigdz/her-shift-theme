/* Her Shift v2 motion: Lenis smooth scroll, GSAP ScrollTrigger moments, reveal. Reduced motion = static. */
(function(){
  var d=document,root=d.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
  /* center-aware yellow bar */
  $$('main h2').forEach(function(h){if(getComputedStyle(h).textAlign==='center')h.classList.add('v-c')});
  function revealAll(){$$('[data-v-rv]').forEach(function(e){e.classList.add('is-in')})}
  if(reduce){revealAll();$$('[data-v-count]').forEach(function(e){e.textContent=e.getAttribute('data-v-count')});return}
  /* reveal */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -10% 0px'});
    $$('[data-v-rv]').forEach(function(el,i){el.style.transitionDelay=(el.parentElement&&el.parentElement.children.length>1?Math.min(Array.prototype.indexOf.call(el.parentElement.children,el),4)*80:0)+'ms';io.observe(el)});
  } else revealAll();
  setTimeout(revealAll,6000);
  var G=window.gsap,ST=window.ScrollTrigger,L=window.Lenis;
  var lenis=null;
  if(L){
    lenis=new L({lerp:.1,smoothWheel:true,autoRaf:!(G&&ST)});
    window.hsLenis=lenis;
    $$('.hs-drawer__bd,.hs-drawer,[data-lenis-prevent]').forEach(function(e){e.setAttribute('data-lenis-prevent','')});
    var ov=d.querySelector('.hs-ov');
    if(ov&&'MutationObserver' in window){new MutationObserver(function(){ov.classList.contains('is-on')?lenis.stop():lenis.start()}).observe(ov,{attributes:true,attributeFilter:['class']})}
    $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var t=d.querySelector(id);if(!t)return;e.preventDefault();var dr=a.closest('dialog');if(dr&&dr.open&&dr.close)dr.close();lenis.scrollTo(t,{offset:-72,onComplete:function(){history.replaceState(null,'',id)}})})});
  }
  if(!G||!ST)return;
  G.registerPlugin(ST);
  if(lenis){lenis.on('scroll',ST.update);G.ticker.add(function(t){lenis.raf(t*1000)});G.ticker.lagSmoothing(0)}
  /* parallax photos */
  $$('[data-v-par]').forEach(function(w){var img=w.querySelector('img');if(!img)return;
    G.fromTo(img,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:w,start:'top bottom',end:'bottom top',scrub:true}})});
  /* night line fill: pinned on desktop, scrubbed in place on phones */
  var mm=G.matchMedia();
  $$('[data-v-night]').forEach(function(sec){
    var fill=sec.querySelector('[data-v-fill]'),stops=$$('[data-v-stop]',sec),line=sec.querySelector('.v-night__line');
    if(!fill||!line)return;
    sec.style.setProperty('--p-fill',0);
    function upd(s){var p=s.progress;line.style.setProperty('--p-fill',p);
      stops.forEach(function(st,i){st.classList.toggle('is-on',p>=(stops.length>1?i/(stops.length-1):0)-.02)})}
    mm.add('(min-width: 990px)',function(){ST.create({trigger:sec,start:'top 70%',end:'bottom 60%',scrub:.6,onUpdate:upd})});
    mm.add('(max-width: 989px)',function(){ST.create({trigger:line,start:'top 75%',end:'bottom 55%',scrub:.6,onUpdate:upd})});
  });
  /* photo reveal: the frame opens upward as it enters */
  $$('.v-who .v-ph, .v-steps .v-ph, .v-truth__media .v-ph, .v-promise__media .v-ph, .v-feature__media .v-ph').forEach(function(ph){
    G.fromTo(ph,{clipPath:'inset(16% 0% 0% 0% round 20px)'},{clipPath:'inset(0% 0% 0% 0% round 20px)',duration:1.1,ease:'power3.out',scrollTrigger:{trigger:ph,start:'top 88%',once:true}});
  });
  /* promise counter */
  $$('[data-v-count]').forEach(function(el){var n=parseInt(el.getAttribute('data-v-count'),10)||0,o={v:0};el.textContent='0';
    ST.create({trigger:el,start:'top 85%',once:true,onEnter:function(){G.to(o,{v:n,duration:1.6,ease:'power3.out',onUpdate:function(){el.textContent=Math.round(o.v)}})}})});
  /* headlines stay static so they are always readable */
  window.addEventListener('load',function(){ST.refresh()});
})();

/* v7: swipe carousels + product-card plan picker */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-v-car]').forEach(function(c){
    var t=c.querySelector('[data-v-car-track]');if(!t)return;
    t.setAttribute('data-lenis-prevent-horizontal','');
    var prev=c.querySelector('[data-v-car-prev]'),next=c.querySelector('[data-v-car-next]');
    function step(){var k=t.firstElementChild;if(!k)return t.clientWidth;var g=parseFloat(getComputedStyle(t).columnGap)||16;return k.getBoundingClientRect().width+g;}
    function sync(){var max=t.scrollWidth-t.clientWidth-2;c.classList.toggle('is-static',max<=0);
      if(prev)prev.disabled=t.scrollLeft<=2;if(next)next.disabled=t.scrollLeft>=max;}
    function go(d){t.scrollBy({left:d*step(),behavior:reduce?'auto':'smooth'});}
    if(prev)prev.addEventListener('click',function(){go(-1)});
    if(next)next.addEventListener('click',function(){go(1)});
    t.addEventListener('scroll',function(){window.requestAnimationFrame(sync)},{passive:true});
    window.addEventListener('resize',sync);sync();
  });
  document.querySelectorAll('[data-v-pc]').forEach(function(card){
    var btn=card.querySelector('[data-hs-add]'),pr=card.querySelector('[data-v-pc-price]'),
        cm=card.querySelector('[data-v-pc-cmp]'),pm=card.querySelector('[data-v-pc-pm]');
    card.querySelectorAll('.v-plan input').forEach(function(r){
      r.addEventListener('change',function(){
        if(!r.checked)return;
        if(btn)btn.setAttribute('data-hs-add',r.value);
        if(pr)pr.textContent=r.dataset.price;
        if(cm)cm.textContent=r.dataset.cmp||'';
        if(pm)pm.textContent=r.dataset.note||'';
      });
    });
  });
})();

/* v9: swipe feedback — active card full size, neighbours slightly scaled, dots */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('[data-v-car-track]').forEach(function(t){
    var kids=Array.prototype.slice.call(t.children);if(kids.length<2)return;
    var dots=document.createElement('div');dots.className='v-car__dots';dots.setAttribute('aria-hidden','true');
    kids.forEach(function(){dots.appendChild(document.createElement('span'))});
    t.parentNode.insertBefore(dots,t.nextSibling);
    var ticking=false;
    function upd(){ticking=false;var r=t.getBoundingClientRect(),c=r.left+parseFloat(getComputedStyle(t).scrollPaddingLeft||0),best=0,bd=1e9;
      kids.forEach(function(k,i){var kr=k.getBoundingClientRect(),dist=Math.abs(kr.left-c),p=Math.min(dist/kr.width,1);
        if(window.innerWidth<990){k.style.transform='scale('+(1-p*.05).toFixed(3)+')';k.style.opacity=(1-p*.25).toFixed(2)}else{k.style.transform='';k.style.opacity=''}
        if(dist<bd){bd=dist;best=i}});
      Array.prototype.forEach.call(dots.children,function(d,i){d.classList.toggle('is-on',i===best)});}
    t.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});
    window.addEventListener('resize',upd);upd();
  });
})();

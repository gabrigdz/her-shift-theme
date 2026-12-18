(function(){
  var g=document.querySelector('.pd-gal');if(!g)return;
  var imgs=[].slice.call(g.querySelectorAll('.t-gal__slide>img'));if(!imgs.length)return;
  var lb=document.createElement('div');lb.className='hs-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Product images');
  var tr=document.createElement('div');tr.className='hs-lb__tr';
  imgs.forEach(function(im){var s=document.createElement('div');s.className='hs-lb__s';var b=document.createElement('img');b.alt=im.alt||'';b.loading='lazy';b.dataset.src=(im.currentSrc||im.src).replace(/width=\d+/,'width=2000');s.appendChild(b);tr.appendChild(s)});
  var x=document.createElement('button');x.className='hs-lb__x';x.type='button';x.setAttribute('aria-label','Close');x.textContent='×';
  var n=document.createElement('span');n.className='hs-lb__n';
  var ap=document.createElement('button');ap.className='hs-lb__a hs-lb__a--p';ap.type='button';ap.setAttribute('aria-label','Previous image');ap.textContent='‹';
  var an=document.createElement('button');an.className='hs-lb__a hs-lb__a--n';an.type='button';an.setAttribute('aria-label','Next image');an.textContent='›';
  lb.appendChild(tr);lb.appendChild(x);lb.appendChild(n);if(imgs.length>1){lb.appendChild(ap);lb.appendChild(an)}document.body.appendChild(lb);
  var cur=0,last=null;
  function load(){[].forEach.call(tr.querySelectorAll('img'),function(b){if(!b.src)b.src=b.dataset.src})}
  function idx(){return Math.round(tr.scrollLeft/tr.clientWidth)}
  function cnt(){n.textContent=(idx()+1)+' / '+imgs.length}
  function go(i){tr.scrollTo({left:i*tr.clientWidth,behavior:'smooth'})}
  function open(i){last=document.activeElement;load();lb.classList.add('is-on');document.documentElement.style.overflow='hidden';tr.scrollLeft=i*tr.clientWidth;cnt();x.focus()}
  function close(){lb.classList.remove('is-on');document.documentElement.style.overflow='';if(last)last.focus()}
  imgs.forEach(function(im,i){im.addEventListener('click',function(){open(i)})});
  tr.addEventListener('scroll',cnt,{passive:true});
  x.addEventListener('click',close);ap.addEventListener('click',function(){go(Math.max(0,idx()-1))});an.addEventListener('click',function(){go(Math.min(imgs.length-1,idx()+1))});
  lb.addEventListener('click',function(e){if(e.target.classList.contains('hs-lb__s'))close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('is-on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')an.click();if(e.key==='ArrowLeft')ap.click()});
})();

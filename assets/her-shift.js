(function(){
'use strict';
var C=window.HS_CFG||{};var $=function(s,c){return (c||document).querySelector(s)};var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
function money(cents){var f=C.moneyFormat||'${{amount}}';var v=(cents/100).toFixed(2);var parts=v.split('.');var withC=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',')+'.'+parts[1];var noD=Math.round(cents/100).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');return f.replace(/\{\{\s*amount_no_decimals\s*\}\}/,noD).replace(/\{\{\s*amount_with_comma_separator\s*\}\}/,v.replace('.',',')).replace(/\{\{\s*amount\s*\}\}/,withC)}
window.HS={money:money};
/* drawers */
var ov=$('.hs-ov');
function openD(id){var d=document.getElementById(id);if(!d)return;$$('.hs-drawer.is-open').forEach(function(x){x.classList.remove('is-open')});d.classList.add('is-open');d.setAttribute('aria-hidden','false');ov&&ov.classList.add('is-on');document.documentElement.style.overflow='hidden';var f=d.querySelector('button,a,input');f&&setTimeout(function(){f.focus()},50)}
function closeD(){$$('.hs-drawer.is-open').forEach(function(x){x.classList.remove('is-open');x.setAttribute('aria-hidden','true')});ov&&ov.classList.remove('is-on');document.documentElement.style.overflow=''}
document.addEventListener('click',function(e){var o=e.target.closest('[data-hs-open]');if(o){e.preventDefault();var id=o.getAttribute('data-hs-open');openD(id);if(id==='HsCart')refresh();return}if(e.target.closest('[data-hs-close]')||e.target===ov){e.preventDefault();closeD()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeD()});
/* cart */
function api(url,body){return fetch(url,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','Accept':'application/json'},body:body?JSON.stringify(body):undefined}).then(function(r){return r.json().then(function(j){if(!r.ok)throw j;return j})})}
function add(items){return api((C.routes&&C.routes.add)||'/cart/add.js',{items:items}).then(function(){return refresh(true)})}
function change(key,q){return api((C.routes&&C.routes.change)||'/cart/change.js',{id:key,quantity:q}).then(syncGifts).then(function(c){render(c);return c})}
function getCart(){return api((C.routes&&C.routes.cart)||'/cart.js')}
function refresh(open){return getCart().then(syncGifts).then(function(c){render(c);if(open)openD('HsCart');return c})}
/* Free gifts of the Clock-In and Clock-Out packages (HS_CFG.gifts, biggest package first). Keeps the gift lines equal to the
   package in the cart. The $0 price comes from an automatic Shopify discount. Two different packages in one cart
   get the gifts of the bigger one, because Shopify applies only one of the two discounts then. */
function isGift(it){return !!(it.properties&&it.properties._gift)}
var giftsOff=false;
function giftDiff(c){
 var want={};
 if(!giftsOff)(C.gifts||[]).some(function(p){var q=0;c.items.forEach(function(it){if(!isGift(it)&&p.v.indexOf(it.variant_id)>-1)q+=it.quantity});if(!q)return false;p.g.forEach(function(id){want[id]=q});return true});
 var upd={},n=0;
 c.items.forEach(function(it){if(!isGift(it))return;var w=want[it.variant_id]||0;delete want[it.variant_id];if(it.quantity!==w){upd[it.key]=w;n++}});
 var add=Object.keys(want).map(function(id){return{id:parseInt(id,10),quantity:want[id],properties:{_gift:'1'}}});
 return{upd:n?upd:null,add:add};
}
function applyGifts(c){
 var d=giftDiff(c);if(!d.upd&&!d.add.length)return Promise.resolve(c);
 var p=d.upd?api((C.routes&&C.routes.update)||'/cart/update.js',{updates:d.upd}):Promise.resolve();
 return p.then(function(){return d.add.length?api((C.routes&&C.routes.add)||'/cart/add.js',{items:d.add}):null}).then(getCart).then(function(x){x._synced=true;return x});
}
/* Shopify may put the discount on a shaker she buys on top instead of on the gift line. Same total, so only
   count a gift as charged when fewer units are free than there are gifts. */
function giftCharged(c){
 return c.items.some(function(g){if(!isGift(g)||!g.final_line_price)return false;var off=0,need=0;
  c.items.forEach(function(it){if(it.variant_id!==g.variant_id)return;off+=it.original_line_price-it.final_line_price;if(isGift(it))need+=it.original_line_price});
  return off<need});
}
/* Then show the free price on the gift line and the paid price on the line she bought. */
function moveFree(c){
 c.items.forEach(function(g){if(!isGift(g)||!g.final_line_price)return;
  c.items.forEach(function(it){if(isGift(it)||it.variant_id!==g.variant_id)return;var m=Math.min(g.final_line_price,it.original_line_price-it.final_line_price);it.final_line_price+=m;g.final_line_price-=m})});
}
function syncGifts(c){
 if(!(C.gifts&&C.gifts.length)&&!c.items.some(isGift))return c;
 return applyGifts(c).then(function(x){
  /* never charge for a gift: if the discount is off, take the gifts out again */
  if(giftCharged(x)){giftsOff=true;return applyGifts(x)}
  return x}).then(function(x){if(x._synced&&document.querySelector('.p-cart'))location.reload();return x}).catch(function(){return getCart()});
}
HS.add=add;HS.refresh=refresh;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function render(c){
 moveFree(c);
 var gn=0;c.items.forEach(function(it){if(isGift(it))gn+=it.quantity});var cnt=c.item_count-gn;
 $$('[data-hs-count]').forEach(function(el){el.textContent=cnt;el.setAttribute('data-n',cnt)});
 var box=$('#HsCart');if(!box)return;
 var list=$('[data-hs-items]',box),empty=$('[data-hs-empty]',box),ft=$('[data-hs-ft]',box);
 var thr=parseInt(C.freeShip||0,10)*100;var bar=$('[data-hs-shipbar]',box),msg=$('[data-hs-shipmsg]',box);
 if(thr>0&&bar){var pct=Math.min(100,c.total_price/thr*100);bar.style.width=pct+'%';msg.innerHTML=c.total_price>=thr?esc(C.t.shipDone):esc(C.t.shipAway).replace('[x]','<b>'+money(thr-c.total_price)+'</b>')}
 if(!c.item_count){list.innerHTML='';empty.hidden=false;ft.hidden=true}else{empty.hidden=true;ft.hidden=false;
  list.innerHTML=c.items.map(function(it){var cmp=it.original_line_price>it.final_line_price?'<s>'+money(it.original_line_price)+'</s>':'';var v=(it.variant_title&&it.variant_title!=='Default Title')?it.variant_title:'';var sp=it.selling_plan_allocation?it.selling_plan_allocation.selling_plan.name:'';
  var img=it.image?'<img src="'+it.image.replace(/(\.[a-z]+)(\?|$)/i,'$1$2')+(it.image.indexOf('?')>-1?'&':'?')+'width=200" alt="" loading="lazy">':'';
  if(isGift(it))return '<li class="hs-item hs-item--gift"><span class="hs-item__img">'+img+'</span><div><span class="hs-item__t">'+esc(it.product_title)+(it.quantity>1?' &times; '+it.quantity:'')+'</span><div class="hs-item__p"><b class="hs-free">FREE</b><s>'+money(it.original_line_price)+'</s></div></div></li>';
  return '<li class="hs-item"><a class="hs-item__img" href="'+it.url+'">'+img+'</a><div><div class="hs-item__top"><a class="hs-item__t" href="'+it.url+'">'+esc(it.product_title)+'</a><button class="hs-rm" data-hs-rm="'+it.key+'">'+esc(C.t.remove)+'</button></div>'+(v?'<div class="hs-item__v">'+esc(v)+'</div>':'')+(sp?'<div class="hs-item__v">'+esc(sp)+'</div>':'')+'<div class="hs-item__p">'+money(it.final_line_price)+cmp+'</div><div class="hs-qty"><button aria-label="-" data-hs-q="'+it.key+'" data-q="'+(it.quantity-1)+'">&minus;</button><span>'+it.quantity+'</span><button aria-label="+" data-hs-q="'+it.key+'" data-q="'+(it.quantity+1)+'">+</button></div></div></li>'}).join('');
  var sub=$('[data-hs-sub]',box);sub&&(sub.textContent=money(c.total_price));
  var sv=c.original_total_price-c.total_price;$$('[data-hs-cmpsave]',box).forEach(function(){});
  var cs=0;c.items.forEach(function(it){if(it.compare_at_price){}});
  var savEl=$('[data-hs-save]',box);if(savEl){var s=0;c.items.forEach(function(i){var ca=(i.properties&&0)||0});var tot=0;c.items.forEach(function(i){if(i._cmp)tot+=i._cmp});}
  var addon=$('[data-hs-addon]',box);if(addon){var vid=addon.getAttribute('data-variant');var inCart=c.items.some(function(i){return String(i.variant_id)===vid||String(i.product_id)===addon.getAttribute('data-product')});addon.hidden=inCart||c.item_count===0}
 }
 var chk=$('[data-hs-checkout]',box);chk&&(chk.innerHTML=esc(C.t.checkout)+' &middot; '+money(c.total_price));
}
document.addEventListener('click',function(e){var q=e.target.closest('[data-hs-q]');if(q){e.preventDefault();change(q.getAttribute('data-hs-q'),parseInt(q.getAttribute('data-q'),10));return}var r=e.target.closest('[data-hs-rm]');if(r){e.preventDefault();change(r.getAttribute('data-hs-rm'),0);return}
 var a=e.target.closest('[data-hs-add]');if(a){e.preventDefault();a.classList.add('is-load');add([{id:parseInt(a.getAttribute('data-hs-add'),10),quantity:1}]).catch(function(err){alert((err&&err.description)||'Error')}).finally(function(){a.classList.remove('is-load')})}});
/* countdown */
function pad(n){return n<10?'0'+n:''+n}
function tick(){var now=Date.now();$$('[data-hs-cd]').forEach(function(el){var end=Date.parse(el.getAttribute('data-hs-cd'));if(isNaN(end))return;var d=Math.max(0,end-now);var dd=Math.floor(d/864e5),h=Math.floor(d%864e5/36e5),m=Math.floor(d%36e5/6e4),s=Math.floor(d%6e4/1e3);var b=el.querySelectorAll('b');if(b.length===4){b[0].textContent=dd+'d';b[1].textContent=pad(h)+'h';b[2].textContent=pad(m)+'m';b[3].textContent=pad(s)+'s'}else if(b.length===3){var H=dd*24+h;b[0].textContent=pad(H);b[1].textContent=pad(m);b[2].textContent=pad(s)}if(d<=0){var hide=el.closest('[data-hs-cd-hide]');hide&&(hide.hidden=true)}})}
tick();setInterval(tick,1000);
/* ETA */
$$('[data-hs-eta]').forEach(function(el){var p=el.getAttribute('data-hs-eta').split('-');var a=parseInt(p[0],10)||3,b=parseInt(p[1],10)||7;function add(n){var d=new Date();var k=0;while(k<n){d.setDate(d.getDate()+1);var w=d.getDay();if(w!==0&&w!==6)k++}return d}var o={month:'short',day:'numeric'};el.textContent=add(a).toLocaleDateString('en-US',o)+' – '+add(b).toLocaleDateString('en-US',o)});
/* tabs (shift selector, ingredients) */
document.addEventListener('click',function(e){var t=e.target.closest('[data-hs-tab]');if(!t)return;var g=t.closest('[data-hs-tabs]');var id=t.getAttribute('data-hs-tab');$$('[data-hs-tab]',g).forEach(function(b){b.setAttribute('aria-selected',b===t?'true':'false')});$$('[data-hs-panel]',g).forEach(function(p){p.hidden=p.getAttribute('data-hs-panel')!==id})});
/* scroller arrows */
document.addEventListener('click',function(e){var a=e.target.closest('[data-hs-scroll]');if(!a)return;var tr=document.getElementById(a.getAttribute('aria-controls'));if(!tr)return;var c=tr.firstElementChild;var w=c?c.getBoundingClientRect().width+14:300;tr.scrollBy({left:a.getAttribute('data-hs-scroll')==='prev'?-w:w,behavior:'smooth'})});
/* gallery */
$$('[data-hs-gal]').forEach(function(g){var tr=$('.hs-gal__track',g);var dots=$$('.hs-gal__nav i',g),th=$$('.hs-thumb',g);if(!tr)return;function set(i){dots.forEach(function(d,k){d.classList.toggle('is-on',k===i)});th.forEach(function(d,k){d.classList.toggle('is-on',k===i)})}tr.addEventListener('scroll',function(){var i=Math.round(tr.scrollLeft/tr.clientWidth);set(i)},{passive:true});th.forEach(function(t,k){t.addEventListener('click',function(){tr.scrollTo({left:k*tr.clientWidth,behavior:'smooth'});set(k)})})});
/* PDP */
$$('[data-hs-pdp]').forEach(function(root){
 var data;try{data=JSON.parse($('[data-hs-json]',root).textContent)}catch(e){return}
 var variants=data.variants,planIdx=data.planOption,sel={};
 var cur=variants.filter(function(v){return v.id===data.selected})[0]||variants[0];cur.options.forEach(function(o,i){sel[i]=o});
 var plans=$$('.hs-plan',root),idIn=$('[name=id]',root),spIn=$('[name=selling_plan]',root),sub=$('[data-hs-subtog]',root),addon=$('[data-hs-addon-v]',root);
 var atc=$$('[data-hs-atc]'),sticky=$('.hs-sticky');
 if(plans.length&&!plans.some(function(p){return p.classList.contains('is-on')}))plans[0].classList.add('is-on');
 function onPlan(){return plans.filter(function(p){return p.classList.contains('is-on')})[0]}
 var p0=onPlan();if(p0){if(planIdx>-1)sel[planIdx]=p0.getAttribute('data-value');if(sub)sub.checked=p0.getAttribute('data-sub')==='1'}
 function find(){return variants.filter(function(v){return v.options.every(function(o,i){return sel[i]===o})})[0]}
 function update(){var v=find(),pl=onPlan();
  if(!v){atc.forEach(function(b){b.disabled=true;$('[data-hs-atc-t]',b).textContent=C.t.unavailable});return}
  idIn.value=v.id;var price=v.price,cmp=v.compare_at_price||0;
  if(sub&&sub.checked&&v.sp){spIn.value=v.sp.id;price=v.sp.price;if(cmp<v.price)cmp=v.price}else if(spIn){spIn.value=''}
  var days=pl?parseInt(pl.getAttribute('data-days'),10)||30:30;
  var total=price,totalCmp=cmp>price?cmp:price,ad=0;
  if(addon&&addon.checked){ad=parseInt(addon.getAttribute('data-price'),10)||0;total+=ad;totalCmp+=ad}
  atc.forEach(function(b){b.disabled=!v.available;$('[data-hs-atc-t]',b).innerHTML=v.available?esc(C.t.add)+' &middot; '+money(total):esc(C.t.soldout)});
  $$('[data-hs-sum-p]',root).forEach(function(el){el.innerHTML=(cmp>price?'<s>'+money(cmp)+'</s>':'')+'<strong>'+money(price)+'</strong>'});
  $$('[data-hs-sum-l]',root).forEach(function(el){el.textContent=(pl?pl.getAttribute('data-label'):'')+(v.options.length>1&&planIdx>-1?' · '+v.options.filter(function(o,i){return i!==planIdx}).join(' · '):'')});
  $$('[data-hs-sum-gifts]',root).forEach(function(el){el.hidden=!(pl&&pl.getAttribute('data-gifts')==='1')});
  $$('[data-hs-sum-addon]',root).forEach(function(el){if(addon&&addon.checked){el.hidden=false;el.textContent=addon.getAttribute('data-title')+' · '+money(ad)}else el.hidden=true});
  $$('[data-hs-sum-save]',root).forEach(function(el){if(totalCmp>total){el.hidden=false;el.textContent=C.t.save.replace('[x]',money(totalCmp-total)).replace('[p]',Math.round((totalCmp-total)/totalCmp*100))}else el.hidden=true});
  if(sticky){var sp=$('[data-hs-sticky-p]',sticky);sp&&(sp.textContent=(pl?pl.getAttribute('data-label')+' · ':'')+money(price))}
  if(history.replaceState){try{var u=new URL(location.href);u.searchParams.set('variant',v.id);history.replaceState({},'',u.toString())}catch(e){}}
  $$('[data-hs-opt]',root).forEach(function(inp){var i=parseInt(inp.getAttribute('data-hs-opt'),10);var t={};for(var k in sel)t[k]=sel[k];t[i]=inp.value;var ok=variants.some(function(x){return x.options.every(function(o,j){return t[j]===o})&&x.available});inp.disabled=!ok&&!inp.checked})
 }
 plans.forEach(function(p){p.addEventListener('click',function(e){if(e.target.tagName==='INPUT')return;plans.forEach(function(x){x.classList.toggle('is-on',x===p);var r=$('input',x);r&&(r.checked=x===p)});if(planIdx>-1)sel[planIdx]=p.getAttribute('data-value');if(sub)sub.checked=p.getAttribute('data-sub')==='1';update()})});
 $$('[data-hs-opt]',root).forEach(function(inp){inp.addEventListener('change',function(){sel[parseInt(inp.getAttribute('data-hs-opt'),10)]=inp.value;update()})});
 addon&&addon.addEventListener('change',function(){addon.closest('.hs-addon2').classList.toggle('is-on',addon.checked);update()});
 var form=$('form[data-hs-form]',root);
 function submit(e){e&&e.preventDefault();atc.forEach(function(x){x.classList.add('is-load')});var item={id:parseInt(idIn.value,10),quantity:1};if(spIn&&spIn.value)item.selling_plan=parseInt(spIn.value,10);var items=[item];if(addon&&addon.checked)items.push({id:parseInt(addon.getAttribute('data-hs-addon-v'),10),quantity:1});add(items).then(function(){atc.forEach(function(x){var t=$('[data-hs-atc-t]',x);var o=t.innerHTML;t.textContent=C.t.added;setTimeout(function(){t.innerHTML=o},1800)})}).catch(function(err){alert((err&&err.description)||'Could not add to cart')}).finally(function(){atc.forEach(function(x){x.classList.remove('is-load')})})}
 form&&form.addEventListener('submit',submit);
 var st=$('[data-hs-sticky-btn]');st&&st.addEventListener('click',function(e){e.preventDefault();submit()});
 update();
 if(sticky&&'IntersectionObserver' in window){var main=$('.hs-atc',root);new IntersectionObserver(function(en){sticky.classList.toggle('is-on',!en[0].isIntersecting&&en[0].boundingClientRect.top<0)}).observe(main)}
});
/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.hs-rv').forEach(function(el){io.observe(el)})}else{$$('.hs-rv').forEach(function(el){el.classList.add('is-in')})}
/* newsletter: native form */
document.addEventListener('shopify:section:load',function(){location.reload()});
refresh(false).catch(function(){});
})();

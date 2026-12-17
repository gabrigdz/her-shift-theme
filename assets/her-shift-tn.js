(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
/* tooltips */
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-t-tip]');
 if(b){e.preventDefault();e.stopPropagation();var p=b.parentNode.querySelector('.t-tip__panel');var open=p.hidden;$$('.t-tip__panel').forEach(function(x){x.hidden=true});p.hidden=!open;return}
 if(!e.target.closest('.t-tip__panel'))$$('.t-tip__panel').forEach(function(x){x.hidden=true});
 var d=e.target.closest('[data-t-dialog]');if(d){e.preventDefault();var dl=document.getElementById(d.getAttribute('data-t-dialog'));dl&&dl.showModal&&dl.showModal()}
 var x=e.target.closest('[data-t-dclose]');if(x){x.closest('dialog').close()}
 var g=e.target.closest('[data-t-gal]');if(g){var tr=g.closest('.t-gal').querySelector('.t-gal__track');tr.scrollBy({left:(g.getAttribute('data-t-gal')==='p'?-1:1)*tr.clientWidth,behavior:'smooth'})}
 var n=e.target.closest('[data-t-next]');if(n){var t=document.getElementById(n.getAttribute('data-t-next'));if(t){var c=t.firstElementChild;t.scrollBy({left:c?c.getBoundingClientRect().width+12:240,behavior:'smooth'})}}
 var hn=e.target.closest('[data-t-node]');if(hn){setHow(hn.closest('.t-how'),parseInt(hn.getAttribute('data-t-node'),10))}
});
document.addEventListener('click',function(e){var d=e.target;if(d.tagName==='DIALOG'&&d.classList.contains('t-dialog'))d.close()});
/* gallery counter */
$$('.t-gal').forEach(function(g){var tr=$('.t-gal__track',g),c=$('[data-t-count]',g);if(!tr||!c)return;tr.addEventListener('scroll',function(){c.textContent=Math.round(tr.scrollLeft/tr.clientWidth)+1},{passive:true})});
/* winners progress */
$$('[data-t-prog]').forEach(function(bar){var t=document.getElementById(bar.getAttribute('data-t-prog'));if(!t)return;function u(){var m=t.scrollWidth-t.clientWidth;var r=m>0?t.scrollLeft/m:1;bar.style.width=Math.max(20,Math.min(100,(t.clientWidth/t.scrollWidth)*100+r*(100-(t.clientWidth/t.scrollWidth)*100)))+'%'}t.addEventListener('scroll',u,{passive:true});u()});
/* how-to timeline */
function setHow(root,i){if(!root)return;var nodes=$$('[data-t-node]',root);nodes.forEach(function(n,k){n.classList.toggle('is-on',k<=i)});var line=$('.t-how__line',root);line&&line.style.setProperty('--p',(nodes.length>1?i/(nodes.length-1)*100:0)+'%')}
$$('.t-how').forEach(function(r){setHow(r,0)});
/* video cards play */
document.addEventListener('click',function(e){var m=e.target.closest('[data-t-play]');if(!m)return;var v=m.querySelector('video');if(!v)return;if(v.paused){v.play();m.classList.add('is-playing')}else{v.pause();m.classList.remove('is-playing')}});
/* add-on button text */
document.addEventListener('change',function(e){if(e.target.matches('[data-hs-addon-v]')){var w=e.target.closest('.t-addon');w&&w.classList.toggle('is-on',e.target.checked);var b=w&&w.querySelector('.t-addon__btn');b&&(b.textContent=e.target.checked?'Added':'Add to order')}});
})();
(function(){var t=document.querySelector('.t-ann__track');if(!t)return;var s=t.querySelectorAll('span');if(s.length<2)return;t.classList.add('is-rot');var i=0;s[0].classList.add('is-on');setInterval(function(){s[i].classList.remove('is-on');i=(i+1)%s.length;s[i].classList.add('is-on')},4000)})();

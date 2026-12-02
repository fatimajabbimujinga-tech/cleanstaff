(function(){
  var h=document.querySelector('.site-header');
  var onScroll=function(){if(h){h.classList.toggle('scrolled',window.scrollY>8)}};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Fermer':'Menu'})}
  document.querySelectorAll('.has-sub>button').forEach(function(btn){
    btn.addEventListener('click',function(e){var li=btn.parentElement;var o=li.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');e.stopPropagation()})
  });
  document.addEventListener('click',function(){document.querySelectorAll('.has-sub.open').forEach(function(li){li.classList.remove('open')})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.has-sub.open').forEach(function(li){li.classList.remove('open')});if(m)m.classList.remove('open')}});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -60px 0px'});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}
  var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear()}
})();

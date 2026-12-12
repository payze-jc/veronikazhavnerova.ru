(function(){
  document.documentElement.classList.add('js');
  function init(){
    var b=document.querySelector('[data-share]');
    if(b&&navigator.share){b.hidden=false;b.addEventListener('click',function(){navigator.share({title:document.title,url:location.href}).catch(function(){});});}
    var t=document.getElementById('nav-toggle'), nav=document.getElementById('nav-menu'), hdr=document.getElementById('site-header');
    if(!t||!nav||!hdr) return;
    t.hidden=false;
    var mq=window.matchMedia('(max-width: 900px)');
    function isOpen(){return t.getAttribute('aria-expanded')==='true';}
    function setOpen(o,focusBtn){
      t.setAttribute('aria-expanded',o?'true':'false');
      hdr.classList.toggle('nav-open',o);
      if(!o&&focusBtn) t.focus();
    }
    t.addEventListener('click',function(){setOpen(!isOpen());});
    nav.addEventListener('click',function(e){ if(e.target.closest('a')&&isOpen()) setOpen(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&isOpen()) setOpen(false,true); });
    document.addEventListener('click',function(e){ if(isOpen()&&!hdr.contains(e.target)) setOpen(false); });
    document.addEventListener('focusin',function(e){ if(isOpen()&&!hdr.contains(e.target)) setOpen(false); });
    var onMq=function(){ if(!mq.matches&&isOpen()) setOpen(false); };
    if(mq.addEventListener) mq.addEventListener('change',onMq); else mq.addListener(onMq);
    // подсветка текущего раздела
    var links=[].slice.call(nav.querySelectorAll('a[href^="#"]'));
    var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1));});
    var ticking=false;
    function spy(){
      ticking=false;
      var y=hdr.getBoundingClientRect().bottom+24, cur=-1;
      for(var i=0;i<secs.length;i++){ if(secs[i]&&secs[i].getBoundingClientRect().top<=y) cur=i; }
      if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2) cur=secs.length-1;
      if(window.scrollY<40) cur=-1;
      links.forEach(function(a,i){ if(i===cur) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
      hdr.classList.toggle('is-scrolled',window.scrollY>8);
    }
    window.addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(spy);} },{passive:true});
    window.addEventListener('resize',spy);
    spy();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

(function(){
  var root=document.documentElement;
  var btns=document.querySelectorAll('.lsw button');
  function set(l){
    root.lang=l;
    btns.forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});
    try{localStorage.setItem('cvcec-lang',l)}catch(e){}
  }
  var sv=null;try{sv=localStorage.getItem('cvcec-lang')}catch(e){}
  set(sv==='en'||sv==='vi'?sv:(root.lang||'vi'));
  btns.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.l)})});

  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});

  var nums=document.querySelectorAll('[data-n]');
  function count(el){
    var t=+el.dataset.n,plus=el.dataset.plus?'+':'',d=1100,s=null;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=t+plus;return}
    function f(ts){if(!s)s=ts;var p=Math.min((ts-s)/d,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)))+(p===1?plus:'');if(p<1)requestAnimationFrame(f)}
    requestAnimationFrame(f);
  }
  if('IntersectionObserver' in window&&nums.length){
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})},{threshold:.5});
    nums.forEach(function(n){io2.observe(n)});
  }

  var items=[].slice.call(document.querySelectorAll('[data-lb]')),cur=0;
  var lb=document.getElementById('lb');
  if(lb&&items.length){
    var li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
    var show=function(i){
      cur=(i+items.length)%items.length;
      var f=items[cur],im=f.querySelector('img'),cp=f.querySelector('figcaption .'+root.lang)||f.querySelector('figcaption');
      li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=cp?cp.textContent:im.alt;
      lb.classList.add('on');lb.setAttribute('aria-hidden','false');
    };
    var hide=function(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true')};
    items.forEach(function(f,i){f.addEventListener('click',function(){show(i)})});
    lb.querySelector('.x').addEventListener('click',hide);
    lb.querySelector('.pv').addEventListener('click',function(){show(cur-1)});
    lb.querySelector('.nx').addEventListener('click',function(){show(cur+1)});
    lb.addEventListener('click',function(e){if(e.target===lb)hide()});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  }
})();

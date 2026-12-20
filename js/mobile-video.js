(function(){try{var m=window.matchMedia('(max-width:700px)');var cards=document.querySelectorAll('.mvid');if(!cards.length)return;
function setup(){if(!m.matches)return;cards.forEach(function(c){if(c.dataset.ok)return;c.dataset.ok=1;var v=c.querySelector('video'),b=c.querySelector('.mvs'),pl=c.querySelector('.mvp');
v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
var loading=false;function go(){var p=v.play();if(p&&p.catch)p.catch(function(){c.classList.add('tap')})}
function load(){if(v.dataset.ready||loading)return;loading=true;
/* iPhone Safari needs Range support from the server for video; load the small file whole and play it from memory instead */
fetch(v.dataset.src).then(function(r){return r.blob()}).then(function(bl){v.src=URL.createObjectURL(bl);v.dataset.ready=1;v.load();if(c.dataset.vis==='1')go()}).catch(function(){v.src=v.dataset.src;v.dataset.ready=1;go()})}
v.addEventListener('playing',function(){c.classList.remove('tap')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){c.dataset.vis='1';if(!v.dataset.ready){load()}else{go()}}else{c.dataset.vis='0';v.pause()}})},{threshold:.35});io.observe(c);
c._load=load;c.addEventListener('click',function(){if(c.classList.contains('tap')||v.paused){v.muted=false;b.textContent='Sound on';b.classList.add('on');if(!v.dataset.ready){load()}else{go()}return}
v.muted=!v.muted;b.textContent=v.muted?'Tap for sound':'Sound on';b.classList.toggle('on',!v.muted)})})}
setup();window.addEventListener('load',function(){setTimeout(function(){cards.forEach(function(c){if(c._load)c._load()})},300)});if(m.addEventListener)m.addEventListener('change',setup)}catch(e){}})();

/*1.2.2.0*/

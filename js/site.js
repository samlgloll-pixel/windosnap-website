(function(){var r=document.documentElement,d=document,K="ws-mode5",mq=null;
try{mq=matchMedia("(prefers-color-scheme: dark)")}catch(e){}
function get(){var v=null;try{v=localStorage.getItem(K)}catch(e){}return(v==="system"||v==="light"||v==="dark"||v==="oled")?v:"light"}
function apply(m){var t=m==="system"?(mq&&mq.matches?"dark":"light"):(m==="light"?"light":"dark");r.setAttribute("data-theme",t);if(m==="oled")r.setAttribute("data-oled","1");else r.removeAttribute("data-oled");r.setAttribute("data-mode",m)}
apply(get());
if(mq&&mq.addEventListener)mq.addEventListener("change",function(){if(get()==="system")apply("system")});
function go(){var m=d.getElementById("mode");
if(m){var pop=d.createElement("div");pop.className="thmpop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Theme");
pop.innerHTML='<div class="thmlab">THEME</div><div class="thmseg" role="radiogroup"><button type="button" data-m="system">System</button><button type="button" data-m="light">Light</button><button type="button" data-m="dark">Dark</button><button type="button" data-m="oled">OLED</button></div>';
m.parentNode.style.position="relative";m.parentNode.appendChild(pop);m.setAttribute("aria-haspopup","dialog");m.setAttribute("aria-label","Theme");
function mark(){var c=get();pop.querySelectorAll("button").forEach(function(b){var on=b.dataset.m===c;b.setAttribute("aria-checked",on?"true":"false");b.setAttribute("role","radio");b.className=on?"on":""})}
mark();
m.onclick=function(e){e.stopPropagation();pop.hidden=!pop.hidden;mark()};
pop.onclick=function(e){e.stopPropagation();var b=e.target.closest("button");if(!b)return;var v=b.dataset.m;try{localStorage.setItem(K,v)}catch(x){}apply(v);mark()};
d.addEventListener("click",function(){pop.hidden=true});d.addEventListener("keydown",function(e){if(e.key==="Escape")pop.hidden=true})}
var tabs=d.querySelectorAll("#tabs button"),big=d.getElementById("big"),cap=d.getElementById("capt");
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.setAttribute("aria-selected","false")});b.setAttribute("aria-selected","true");big.src=b.dataset.i;cap.innerHTML="<b>"+b.dataset.t+"</b> "+b.dataset.d}})}

function fit(){d.querySelectorAll(".lap-screen").forEach(function(sc){var w=+sc.dataset.w,h=+sc.dataset.h,f=sc.querySelector("iframe");if(!f||!sc.clientWidth)return;var k=sc.clientWidth/w;f.style.width=w+"px";f.style.height=h+"px";f.style.transform="scale("+k+")";if(!f.src&&f.dataset.src&&window.innerWidth>700)f.src=f.dataset.src})}
function boot(){go();fit();addEventListener("resize",fit)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot()})();

/*1.2.2.0*/

(function(){var r=document.documentElement,d=document,K="ws-theme3";
try{var t=localStorage.getItem(K);if(t==="dark"||t==="light")r.setAttribute("data-theme",t);else r.setAttribute("data-theme","light")}catch(e){r.setAttribute("data-theme","light")}
function go(){var m=d.getElementById("mode");if(m)m.onclick=function(){var n=r.getAttribute("data-theme")==="dark"?"light":"dark";r.setAttribute("data-theme",n);try{localStorage.setItem(K,n)}catch(e){}};
var tabs=d.querySelectorAll("#tabs button"),big=d.getElementById("big"),cap=d.getElementById("capt");
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.setAttribute("aria-selected","false")});b.setAttribute("aria-selected","true");big.src=b.dataset.i;cap.innerHTML="<b>"+b.dataset.t+"</b> "+b.dataset.d}})}

function fit(){d.querySelectorAll(".lap-screen").forEach(function(sc){var w=+sc.dataset.w,h=+sc.dataset.h,f=sc.querySelector("iframe");if(!f||!sc.clientWidth)return;var k=sc.clientWidth/w;f.style.width=w+"px";f.style.height=h+"px";f.style.transform="scale("+k+")";if(!f.src&&f.dataset.src&&window.innerWidth>700)f.src=f.dataset.src})}
function boot(){go();fit();addEventListener("resize",fit)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",boot);else boot()})();

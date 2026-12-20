(function(){var d=document,r=d.documentElement,k='ws-theme2',t='dark';
try{if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)t='light';}catch(e){}
try{var v=localStorage.getItem(k);if(v==='light'||v==='dark')t=v;}catch(e){}
r.setAttribute('data-theme',t);
try{var mq=window.matchMedia('(prefers-color-scheme: light)');var fn=function(){var st=null;try{st=localStorage.getItem(k);}catch(e){}if(st!=='light'&&st!=='dark')r.setAttribute('data-theme',mq.matches?'light':'dark');};if(mq.addEventListener)mq.addEventListener('change',fn);}catch(e){}
function ready(){var a=d.querySelector('.navr2 .navdl')||d.querySelector('.navbuy');if(!a||d.getElementById('thm'))return;
var b=d.createElement('button');b.type='button';b.id='thm';b.className='thm';
b.innerHTML='<svg class="tmoon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13.5A8.5 8.5 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5z"/></svg><svg class="tsun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
function lab(){var l=r.getAttribute('data-theme')==='light';b.setAttribute('aria-label',l?'Switch to black theme':'Switch to white theme');b.title=b.getAttribute('aria-label');}
lab();b.addEventListener('click',function(){var n=r.getAttribute('data-theme')==='light'?'dark':'light';r.setAttribute('data-theme',n);try{localStorage.setItem(k,n);}catch(e){}lab();});
a.parentNode.insertBefore(b,a);}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',ready);else ready();})();

/* v2 */

/*1.2.2.0*/

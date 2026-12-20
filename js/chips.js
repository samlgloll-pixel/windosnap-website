(function(){var els=document.querySelectorAll('#fstrip .fs');if(!els.length)return;
els.forEach(function(el,k){var w=el.getAttribute('data-w').split('|'),b=el.querySelector('b'),i=0;
function go(){i=(i+1)%w.length;el.classList.add('out');setTimeout(function(){b.textContent=w[i];el.classList.remove('out')},320)}
setTimeout(function(){setInterval(go,3000)},k*700)})})();
/* v1 */

/*1.2.2.0*/

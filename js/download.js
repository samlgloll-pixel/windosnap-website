(function(){var t={x64:["/Get-Windosnap-64bit.exe","Windows 10/11 \xB7 64-bit \xB7 v1.2.2.0 \xB7 1.3 MB"],x86:["/Get-Windosnap.exe","Windows 10/11 \xB7 32-bit \xB7 v1.2.2.0 \xB7 1.3 MB"]},e=document.getElementById("os"),n=document.getElementById("dlgo"),a=document.getElementById("dlinfo"),i=document.getElementById("dlos");if(!e||!n)return;function d(){var u=t[e.value]||t.x64;n.href=u[0],a.textContent=u[1]}e.addEventListener("change",d);var o=navigator.userAgent||"";/Windows/i.test(o)?/Win64|x64|WOW64|ARM64/i.test(o)||(e.value="x86"):i&&(i.hidden=!1),d()})();

/*1.2.2.0*/

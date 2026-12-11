(function(){
 const gc=()=>{const h=(location.hash||'').replace(/^#(prof|projo).*/,'#prof');let n=0;(function t(){if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'/carreaux/'+h});else if(n++<20)setTimeout(t,500)})()};
 gc();addEventListener('hashchange',gc);
 if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;const f=document.querySelector('footer');if(f&&!document.getElementById('instB')){f.insertAdjacentHTML('beforeend','<p style="margin-top:12px"><button type="button" class="btn ghost" id="instB">Installer Carreaux sur cet appareil</button></p>');document.getElementById('instB').onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;const b=document.getElementById('instB');if(b)b.remove()}}});
})();

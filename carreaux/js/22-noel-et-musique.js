var xLast=-1e9;function xFlake(x,y){if(Math.abs(y-xLast)<22||matchMedia('(pointer:coarse)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;xLast=y;const pl=document.getElementById('scrollPl');if(!pl)return;const e=document.createElement('span');e.className='xfl';e.textContent=Math.random()<.5?'❄\uFE0E':'•';e.style.left=x+'px';e.style.top=y+'px';e.style.setProperty('--dx',(Math.random()*30-15).toFixed(0)+'px');pl.appendChild(e);setTimeout(()=>e.remove(),1900)}
if(XMAS){document.body.classList.add('noel');const bs=document.querySelector('.brand svg');if(bs)bs.insertAdjacentHTML('beforeend','<path d="M50 15 L76 20 L74 -8 Z" fill="#D23C3C"/><path d="M49 14 L77 19.5" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="74" cy="-8" r="4.5" fill="#fff"/>');const b=document.createElement('div');b.className='xsnow';b.setAttribute('aria-hidden','true');let h='';for(let i=0;i<46;i++){const sz=6+Math.random()*11,du=9+Math.random()*9;h+=`<i style="left:${(Math.random()*100).toFixed(1)}%;font-size:${sz.toFixed(0)}px;animation-duration:${du.toFixed(1)}s;animation-delay:-${(Math.random()*du).toFixed(1)}s;--dx:${(Math.random()*60-30).toFixed(0)}px">${i%3?'•':'❄\uFE0E'}</i>`}b.innerHTML=h;document.body.appendChild(b);document.body.insertAdjacentHTML('beforeend','<div class="xbank" aria-hidden="true"></div>');const tp=document.querySelector('header.top');if(tp){const C=['#FF4D4D','#FFE53D','#5EE0A8','#7FB2FF','#FFB347'];let h='';const n=Math.max(14,Math.round(innerWidth/38));for(let i=0;i<n;i++)h+=`<i style="--b:${C[i%5]};animation-delay:${(i*7/n).toFixed(2)}s"></i>`;tp.insertAdjacentHTML('beforeend',`<div class="xlights" aria-hidden="true">${h}</div>`)}
const fly=()=>{if(!document.querySelector('.hero')||document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='xsleigh';d.setAttribute('aria-hidden','true');
d.innerHTML='<svg viewBox="0 0 260 60" width="260" height="60" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#D23C3C" stroke-width="3"><path d="M8 46 L70 46 Q82 46 80 36"/><path d="M22 40 L20 46 M58 40 L58 46"/></g><path d="M14 22 L62 26 Q72 26 72 18 L76 20 Q76 40 62 40 L16 40 Z" fill="#D23C3C" stroke="var(--ink)" stroke-width="2"/><rect x="24" y="14" width="14" height="10" rx="1.5" fill="#FFE53D" stroke="var(--ink)" stroke-width="1.5"/><rect x="40" y="10" width="12" height="14" rx="1.5" fill="#5EE0A8" stroke="var(--ink)" stroke-width="1.5"/><path d="M76 24 Q130 10 180 24" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="3 4"/><g transform="translate(180 8)"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" stroke="var(--ink)" stroke-width="2.6"/><path d="M40 6 L54 9 L52 -6 Z" fill="#D23C3C"/><circle cx="52" cy="-6" r="2.6" fill="#fff"/></g></svg>';
document.body.appendChild(d);setTimeout(()=>d.remove(),16500)};

}

/* ---- sons & musique (générés, aucun fichier) ---- */
(function(){
let AC=null,M=null,dl=null,mus=false,timer=null,nextT=0,bar=0;
const P=(k,d)=>{try{const v=localStorage.getItem('carreaux-'+k);return v===null?d:v==='1'}catch(e){return d}};
const W=(k,v)=>{try{localStorage.setItem('carreaux-'+k,v?'1':'0')}catch(e){}};
let sfx=P('sfx',true),musOn=P('mus',true);
function ctx(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();M=AC.createGain();M.gain.value=.9;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;M.connect(lp);lp.connect(AC.destination);
  dl=AC.createDelay(1.5);dl.delayTime.value=.42;const fb=AC.createGain();fb.gain.value=.38;const wet=AC.createGain();wet.gain.value=.32;dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(lp)}
  if(AC.state==='suspended')AC.resume();return AC}
const hz=m=>440*Math.pow(2,(m-69)/12);
function note(m,t,v,dur,bus){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),g2=AC.createGain();o.type='sine';o2.type='triangle';o.frequency.value=hz(m);o2.frequency.value=hz(m)*2;g2.gain.value=.12;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(bus||M);g.connect(dl);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05)}
/* progression douce : Cmaj7 Am7 Fmaj7 G6, une mesure lente par accord */
const CH=[[48,[60,64,67,71,74]],[45,[60,64,67,69,72]],[41,[60,64,65,69,72]],[43,[62,64,67,71,74]]];
let MB=null;
function sched(){while(nextT<AC.currentTime+1.2){const [bs,tones]=CH[bar%4],B=.82;
  note(bs,nextT,.16,5.5,MB);if(Math.random()<.5)note(bs+12,nextT+B*4,.08,4,MB);
  let last=-1;for(let i=0;i<8;i++){if(Math.random()<(i===0?.6:.32)){let k;do{k=Math.floor(Math.random()*tones.length)}while(k===last&&tones.length>1);last=k;note(tones[k]+(Math.random()<.22?12:0),nextT+i*B+Math.random()*.04,.07+Math.random()*.04,3.2,MB)}}
  nextT+=B*8;bar++;if(bar%16===0)nextT+=B*4}}
function startMus(){if(!ctx())return;if(!MB){MB=AC.createGain();MB.connect(M)}MB.gain.cancelScheduledValues(AC.currentTime);MB.gain.setValueAtTime(0,AC.currentTime);MB.gain.linearRampToValueAtTime(.55,AC.currentTime+2);nextT=AC.currentTime+.2;clearInterval(timer);timer=setInterval(sched,300);sched();mus=true}
function stopMus(){if(!AC||!MB)return;MB.gain.cancelScheduledValues(AC.currentTime);MB.gain.setValueAtTime(MB.gain.value,AC.currentTime);MB.gain.linearRampToValueAtTime(0,AC.currentTime+.8);clearInterval(timer);mus=false}
function tn(type,f,t,v,dur,a=.008){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(M);o.start(t);o.stop(t+dur+.05)}
function okSnd(k,big){const t=AC.currentTime+.01;
  if(k==='clochette'){(big?[84,88,91]:[88,91]).forEach((m,i)=>{tn('sine',hz(m),t+i*.11,.11,1.6);tn('sine',hz(m)*2.76,t+i*.11,.03,.7)});return}
  if(k==='piano'){(big?[72,76,79,84]:[76,79]).forEach((m,i)=>{tn('triangle',hz(m),t+i*.09,.13,1.1,.004);tn('sine',hz(m)*2,t+i*.09,.04,.5,.004)});return}
  if(k==='xylo'){(big?[79,83,86,91]:[84,88]).forEach((m,i)=>{tn('sine',hz(m),t+i*.07,.16,.35,.002);tn('sine',hz(m)*4,t+i*.07,.03,.08,.002)});return}
  if(k==='retro'){(big?[72,76,79,84,88]:[76,84]).forEach((m,i)=>tn('square',hz(m),t+i*.06,.035,.09,.002));return}
  if(k==='harpe'){(big?[67,71,74,79,83,86,91]:[72,76,79,84]).forEach((m,i)=>{tn('triangle',hz(m),t+i*.045,.09,1.3,.003)});return}
  const seq=big?[76,79,84,88]:[79,86];seq.forEach((m,i)=>note(m,t+i*.085,.13,big?1.4:.9));if(XMAS)note(96,t+seq.length*.085,.04,.6)}
window.sfxOk=function(big){if(!sfx||!ctx())return;okSnd(window.SNDK||'doux',big)};
window.sfxTry=function(k){if(!ctx())return;okSnd(k,true)};
window.sfxPage=function(){if(!sfx||!ctx())return;const t=AC.currentTime+.01,sr=AC.sampleRate,n=Math.floor(sr*.55),buf=AC.createBuffer(1,n,sr),d=buf.getChannelData(0);
  let lp=0,cr=0;for(let i=0;i<n;i++){const e=i/n;
    const sw=e<.78?Math.pow(Math.sin(Math.PI*e/.78),1.6):0; /* glissement du papier */
    if(Math.random()<.004)cr=1;cr*=.993; /* petits craquements */
    const w=Math.random()*2-1;lp=lp*.9+w*.1;
    const fl=e>.66?Math.sin(Math.PI*Math.min(1,(e-.66)/.34))*.35:0; /* la page se pose, en douceur */
    d[i]=w*sw*(.35+.65*cr)+lp*fl}
  const src=AC.createBufferSource();src.buffer=buf;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.setValueAtTime(900,t);hp.frequency.linearRampToValueAtTime(2000,t+.38);hp.frequency.linearRampToValueAtTime(500,t+.5);
  const sh=AC.createBiquadFilter();sh.type='lowpass';sh.frequency.value=5500;const g=AC.createGain();g.gain.value=.085;src.connect(hp);hp.connect(sh);sh.connect(g);g.connect(M);src.start(t)};
addEventListener('hashchange',()=>{if(/^#(niveau|lecon|cours|chap)-/.test(location.hash))sfxPage()});
window.sfxKo=function(){if(!sfx||!ctx())return;const t=AC.currentTime+.01;note(55,t,.08,.35);note(52,t+.12,.07,.45)};
const _aw=award;award=function(ok,b){const r=_aw(ok,b);ok?sfxOk(combo>=5&&combo%5===0):sfxKo();return r};
const bar0=document.createElement('div');bar0.className='sndbar';
bar0.innerHTML=`<button type="button" id="bMus" title="Musique douce" aria-label="Musique douce">${dsn('note')}</button><button type="button" id="bSfx" title="Sons de réussite" aria-label="Sons de réussite"></button>`;
document.body.appendChild(bar0);
const bm=bar0.querySelector('#bMus'),bs=bar0.querySelector('#bSfx');
const paint=()=>{bm.classList.toggle('on',musOn);bs.classList.toggle('on',sfx);bm.setAttribute('aria-pressed',musOn);bs.setAttribute('aria-pressed',sfx);bs.innerHTML=dsn(sfx?'cloche':'cloche0')};paint();
bm.onclick=()=>{musOn=!musOn;W('mus',musOn);musOn?startMus():stopMus();paint()};
bs.onclick=()=>{sfx=!sfx;W('sfx',sfx);paint();if(sfx)sfxOk()};
if(musOn){const EV=['pointerdown','keydown','touchstart'],go=()=>{if(musOn&&!mus)startMus();if(AC&&AC.state==='running')EV.forEach(e=>removeEventListener(e,go,true))};EV.forEach(e=>addEventListener(e,go,true));try{startMus();if(AC.state!=='running'){stopMus();mus=false}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!AC)return;document.hidden?AC.suspend():AC.resume()});
})();


/* ===================== espace prof : fiches imprimables ===================== */
const PALN=['','Bronze','Argent','Or','Diamant'];
function skillsOf(c){return c.skills||[{id:'gen',t:c.title,g:(r,l)=>c.gen(r)}]}
function paperQ(q){const d=document.createElement('div');let body='';
  if(q.type==='cloze'){d.innerHTML=q.lines.map(l=>`<div class="rl">${l.join('')}</div>`).join('');
    d.querySelectorAll('.blank').forEach(el=>{const sp2=document.createElement('span');if(el.tagName==='SELECT'){sp2.className='pbl wide';sp2.innerHTML='…………………………… <small>('+[...el.options].slice(1).map(o=>o.textContent).join(' / ')+')</small>'}else{sp2.className='pbl';sp2.textContent='…………'}el.replaceWith(sp2)});body=`<div class="redac-p">${d.innerHTML}</div>`}
  else if(q.type==='choice')body=`<div class="opts-p">${q.choices.map(c=>`<span>☐ ${c}</span>`).join('')}</div>`;
  else body=`<p class="ans-p">Réponse : ………………………</p>`;
  return body}
function filledQ(q){const d=document.createElement('div');d.innerHTML=q.lines.map(l=>`<div class="rl">${l.join('')}</div>`).join('');
  d.querySelectorAll('.blank').forEach(el=>{const b=q.blanks[+el.dataset.i],s2=document.createElement('b');s2.className='fillc';s2.textContent=b.k==='num'?numD(b.a):b.a;el.replaceWith(s2)});return`<div class="redac-p">${d.innerHTML}</div>`}
function renderProfFiches(){
  const st={level:'4e',chs:[],pals:[1,2,3],n:10,versions:2,title:'',bareme:true,showLvl:false,seed:Math.random().toString(36).slice(2,7).toUpperCase()};
  app.innerHTML=`<a class="crumb" href="#">Accueil</a>${profTabs('fiches')}<section class="prof-ui card"><h1>Espace prof : fiches d'exercices</h1>
  <p class="hint">Choisis un niveau, des chapitres et des paliers. Chaque tirage produit des sujets différents et leur corrigé détaillé. Note le code de la fiche pour la régénérer à l'identique plus tard.</p>
  <div class="pf-grid">
   <label>Niveau <select id="pf-lv">${LEVELS.map(l=>`<option value="${l.id}">${l.label}</option>`).join('')}</select></label>
   <label>Nombre d'exercices <select id="pf-n">${[2,3,4,5,6,8,10].map(n=>`<option ${n===4?'selected':''}>${n}</option>`).join('')}</select></label>
   <label>Questions par exercice <select id="pf-sub">${[1,2,3,4,5,6].map(n=>`<option ${n===4?'selected':''}>${n}</option>`).join('')}</select></label>
   <label>Versions <select id="pf-v"><option value="1">1 sujet</option><option value="2" selected>2 sujets (A/B)</option><option value="3">3 sujets</option></select></label>
   <label>Code de la fiche <input id="pf-seed" maxlength="12" autocomplete="off"></label>
  </div>
  <label class="pf-t">Titre <input id="pf-title" maxlength="80"></label>
  <fieldset><legend>Chapitres</legend><div id="pf-chs" class="pf-checks"></div></fieldset>
  <fieldset><legend>Paliers (du plus facile au plus difficile dans la fiche)</legend><div class="pf-checks">${[1,2,3,4].map(p=>`<label><input type="checkbox" name="pal" value="${p}" ${p<4?'checked':''}> ${PALN[p]}</label>`).join('')}</div></fieldset>
  <div class="pf-checks"><label><input type="checkbox" id="pf-bar" checked> Barème sur 20</label><label><input type="checkbox" id="pf-lvl"> Afficher la difficulté (★) aux élèves</label></div>
  <p class="err" id="pf-err"></p>
  <div class="row"><button class="btn" id="pf-go" type="button">Générer la fiche</button><button class="btn ghost" id="pf-new" type="button">Nouveau tirage</button><button class="btn ghost" id="pf-print" type="button">Imprimer / PDF</button></div>
  <p class="hint" id="pf-ph" style="margin-top:10px"></p></section><div id="pf-out"></div>`;
  const lv=$('#pf-lv'),chs=$('#pf-chs');$('#pf-seed').value=st.seed;lv.value=st.level;
  const fillCh=()=>{const L=LEVELS.find(l=>l.id===lv.value);chs.innerHTML=L.chapters.filter(c=>c.gen).map((c,i)=>`<label><input type="checkbox" name="ch" value="${c.id}" ${i===0?'checked':''}> ${L.chapters.indexOf(c)+1}. ${c.title}</label>`).join('')};
  fillCh();lv.onchange=fillCh;
  const go=()=>{const o={level:lv.value,chs:[...document.querySelectorAll('input[name=ch]:checked')].map(x=>x.value),pals:[...document.querySelectorAll('input[name=pal]:checked')].map(x=>+x.value),n:+$('#pf-n').value,sub:+$('#pf-sub').value,versions:+$('#pf-v').value,bareme:$('#pf-bar').checked,showLvl:$('#pf-lvl').checked,seed:($('#pf-seed').value.trim()||'X').toUpperCase()};
    if(!o.chs.length||!o.pals.length){$('#pf-err').textContent='Coche au moins un chapitre et un palier.';return}$('#pf-err').textContent='';
    const L=LEVELS.find(l=>l.id===o.level);o.title=$('#pf-title').value.trim()||(o.chs.length===1?`Interrogation : ${L.chapters.find(c=>c.id===o.chs[0]).title}`:`Interrogation de ${L.label}`);
    $('#pf-out').innerHTML=buildSheet(o);
    $('#pf-out').querySelectorAll('.sub-q').forEach(e=>{if(e.querySelector('.dv'))dvArrows(e)});
    $('#pf-ph').textContent=`Fiche générée : ${o.versions} sujet${o.versions>1?'s':''} de ${o.n} exercices de ${o.sub} questions, puis ${o.versions>1?'les corrigés':'le corrigé'}. Code : ${o.seed}.`;
    $('#pf-out').scrollIntoView({behavior:'smooth',block:'start'})};
  $('#pf-go').onclick=go;
  $('#pf-new').onclick=()=>{$('#pf-seed').value=Math.random().toString(36).slice(2,7).toUpperCase();go()};
  $('#pf-print').onclick=()=>{if(!$('#pf-out').innerHTML)go();try{window.print()}catch(e){}
    $('#pf-ph').textContent='Si la fenêtre d\'impression ne s\'ouvre pas (c\'est le cas dans l\'aperçu Claude), ouvre le fichier du site sur ton ordinateur ou dans ton navigateur, puis Ctrl + P (ou Cmd + P) et « Enregistrer en PDF ».'};
}

/* ===================== exercices à plusieurs questions ===================== */
const LET='abcdefgh';
function makeExercises(r,chs,pals,nEx,nSub){
  const pool=shuf(r,chs.flatMap(c=>skillsOf(c).map(s=>({c,s})))),out=[];
  for(let i=0;i<nEx;i++){const {c,s}=pool[i%pool.length],l=pals[Math.floor(i*pals.length/nEx)],subs=[];let hasCloze=false;
    for(let j=0;j<nSub;j++){CUR=[];let q=s.g(r,l);let tries=0;
      while((q.type==='cloze'&&hasCloze||subs.some(p=>p.text===q.text))&&tries<8){CUR=[];q=(s.g0&&q.type==='cloze')?s.g0(r,l):s.g(r,Math.max(2,l));tries++}
      if(q.type==='cloze')hasCloze=true;subs.push(q)}
    out.push({c,s,l,subs})}
  return out}
const subQ=(q,j,n)=>`<div class="sub-q">${n>1?`<span class="sq-l">${LET[j]})</span>`:''}<div class="sq-b"><div class="q-text">${q.text}</div>${q.visual||''}${paperQ(q)}</div></div>`;
const subC=(q,j,n)=>`<div class="sub-q">${n>1?`<span class="sq-l">${LET[j]})</span>`:''}<div class="sq-b"><div class="q-text small">${q.text}</div>${q.type==='cloze'?`<p class="cr-h">Rédaction attendue :</p>${filledQ(q)}<div class="explain">${fmtExplain(q.explain)}</div>`:`<div class="explain">${fmtExplain(q.explain)}</div><p class="cr-ans">Réponse : <b>${q.display}</b></p>`}</div></div>`;
function buildSheet(o){
  const L=LEVELS.find(l=>l.id===o.level),chs=L.chapters.filter(c=>o.chs.includes(c.id)),S1=[],C1=[];
  for(let v=0;v<o.versions;v++){
    const r=mulberry(hashStr(o.seed+'|'+v)),exs=makeExercises(r,chs,o.pals,o.n,o.sub),V=o.versions>1?` – Sujet ${'ABC'[v]}`:'',pts=Math.round(20/o.n*100)/100;
    const head=`<div class="sh-head"><h1>${esc(o.title)}${V}</h1><div class="sh-id"><span>Nom : ……………………………</span><span>Prénom : ……………………………</span><span>Classe : ${L.label} ……</span><span>Date : ……………</span></div>${o.bareme?`<p class="sh-note">Note : ……… / 20</p>`:''}</div>`;
    S1.push(`<section class="sheet${v?' pb':''}">${head}${exs.map((e,i)=>`<div class="ex-item"><p class="ex-h"><b>Exercice ${i+1}</b>${o.showLvl?` <span class="lv-t">${'★'.repeat(e.l)}</span>`:''} <span class="lv-t">${e.s.t}</span>${o.bareme?` <span class="pts">(${dec(pts)} pt${pts>1?'s':''})</span>`:''}</p>${e.subs.map((q,j)=>subQ(q,j,e.subs.length)).join('')}${e.l>=3?'<div class="draft"></div>':''}</div>`).join('')}</section>`);
    C1.push(`<section class="sheet pb corr"><div class="sh-head"><h1>Corrigé${V} : ${esc(o.title)}</h1><p class="sh-code">Code de la fiche : ${esc(o.seed)}</p></div>${exs.map((e,i)=>`<div class="ex-item"><p class="ex-h"><b>Exercice ${i+1}</b> <span class="lv-t">${e.s.t}, palier ${PALN[e.l]}</span></p>${METH[e.c.id+'/'+e.s.id]?`<p class="cr-m"><b>Méthode :</b> ${METH[e.c.id+'/'+e.s.id]}</p>`:''}${e.subs.map((q,j)=>subC(q,j,e.subs.length)).join('')}</div>`).join('')}</section>`);
  }
  return S1.join('')+C1.join('')}
/* ---------- fiche d'entraînement en PDF (avion + traînée de M. Thyes) ---------- */
let FPFONT=null;
async function fpFonts(){if(FPFONT!==null)return FPFONT;FPFONT='';
 try{const css=await (await fetch('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Kalam:wght@700&family=Instrument+Serif&display=swap')).text();
  const blocks=css.split('/*').filter(b=>/^\s*latin \*\//.test(b));let out='';
  for(const b of blocks){const m=b.match(/url\((https:[^)]+)\)/);if(!m)continue;const buf=await (await fetch(m[1])).arrayBuffer();let bin='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=8192)bin+=String.fromCharCode.apply(null,u.subarray(i,i+8192));
   out+=b.slice(b.indexOf('@font-face')).replace(m[0],`url(data:font/woff2;base64,${btoa(bin)})`)}
  FPFONT=out}catch(e){FPFONT=''}return FPFONT}
const FPTR={};
async function fpTrail(k,col,first){const key=k+col+first;if(FPTR[key])return FPTR[key];
 const im=new Image();im.src=`lib/trail/t${k}.png`;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');
 x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);if(first)x.clearRect(0,0,c.width,112);
 return FPTR[key]=c.toDataURL('image/png')}
const FPPLANE=c=>`<g transform="translate(199.6,13.5) rotate(-4)" fill="none" stroke="${c}" stroke-width=".55" stroke-linejoin="round"><path d="M0 -7.5 L-5.2 5.5 L0 2.2 Z" fill="#fff"/><path d="M0 -7.5 L5.2 5.5 L0 2.2 Z" fill="#fff"/><path d="M0 -7.5 L1.4 6.8 L0 2.2"/></g>`;
const LVN=l=>/^\d+e$/.test(l)?l.replace('e','ème'):l==='2de'?'2nde':l;
function fpAsk(go){document.body.insertAdjacentHTML('beforeend',`<div class="hg-modal" role="dialog" aria-modal="true" aria-labelledby="fpT"><div class="hg-mbox"><h2 id="fpT">Télécharger la fiche</h2><p>Tu veux la correction à la fin du PDF ?</p><div class="row"><button type="button" class="btn" id="fpY">Avec la correction</button><button type="button" class="btn ghost" id="fpN">Sans la correction</button></div></div></div>`);
 const M=document.querySelector('.hg-modal'),close=()=>M.remove();M.onclick=e=>{if(e.target===M)close()};$('#fpY').onclick=()=>{close();go(true)};$('#fpN').onclick=()=>{close();go(false)};setTimeout(()=>$('#fpY').focus(),30)}
const fpTxt=t=>t.replace(/Complète la rédaction( pour)?/g,(m,p)=>p?'Rédige la solution pour':'Rédige la solution').replace(/\s*Rédige les \d étapes sur ton[^.]*\.?/,'').replace(/\s*Complète la rédaction en \d étapes\.?/,' Rédige-le en 4 étapes.');
const fpSz=(v,mw=230,mh=125)=>v.replace(/<svg([^>]*?)viewBox="([-\d.]+)[ ,]+([-\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)"/g,(m,pre,x,y,w,h)=>{let W=mw,H=W*h/w;if(H>mh){H=mh;W=H*w/h}return`<svg${pre}style="width:${W.toFixed(0)}px;height:${H.toFixed(0)}px" viewBox="${x} ${y} ${w} ${h}"`});
const fpQ=(q,j,n)=>`<div class="fq">${n>1?`<b class="fl">${LET[j]})</b>`:''}<div class="fb"><div class="ft">${fpTxt(q.text)}</div>${q.visual?`<div class="fv">${fpSz(q.visual)}</div>`:''}${q.type==='choice'?`<div class="fo">${q.choices.map(c=>`<span>☐ ${c}</span>`).join('')}</div>`:''}</div></div>`;
const fpC=(q,j,n)=>`<div class="fq fc">${n>1?`<b class="fl">${LET[j]})</b>`:''}<div class="fb">${q.type==='cloze'?filledQ(q):`<div class="explain">${fmtExplain(q.explain)}</div><p class="fa">Réponse : <b>${q.display}</b></p>`}</div></div>`;
async function fichePDF(L,ch,exs,lvl,corr){toast('Fabrication du PDF…');
 try{const col=chCol(L,ch),n=CN[L.id]&&CN[L.id][ch.id],font=await fpFonts();
  const box=document.createElement('div');box.style.cssText='position:fixed;left:-3000px;top:0;width:794px;pointer-events:none';document.body.appendChild(box);
  const pages=[];const newPage=()=>{const p=document.createElement('div');p.className='ev-page fp-page';p.style.setProperty('--c',col);p.innerHTML='<div class="fp-in"></div>';box.appendChild(p);pages.push(p);return p.firstChild};
  let cur=newPage();const LIM=1123-2*45,over=()=>cur.scrollHeight>LIM;
  const el=h=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;return e};
  const put=e=>{cur.appendChild(e);e.querySelectorAll('.fq').forEach(q=>{if(q.querySelector('.dv'))dvArrows(q)});if(over()&&cur.children.length>1){cur.removeChild(e);cur=newPage();cur.appendChild(e)}return!over()};
  const head=t=>`<div class="fp-h"><div class="fp-top"><span>${t} ${LVN(L.label)}${n?' · Chapitre '+n:''}</span><span>Nom : ………………………… Classe : ………</span></div><h1><span>${esc(ch.title)}</span></h1></div>`;
  const block=(e,i,f,c)=>{const hd=`<p class="fp-eh"><b>${i+1}</b>${e.s.t}${c&&METH[ch.id+'/'+e.s.id]?`<span class="fp-m">${METH[ch.id+'/'+e.s.id]}</span>`:''}</p>`,cls=c&&e.subs.some(q=>q.type==='cloze')?'fg one':'fg';
   let g=el(`<div class="fp-ex">${hd}<div class="${cls}"></div></div>`);cur.appendChild(g);
   const items=e.subs.map((q,j)=>f(q,j,e.subs.length));
   for(let k=0;k<items.length;k+=cls==='fg'?2:1){const row=items.slice(k,k+(cls==='fg'?2:1)).map(el);row.forEach(x=>g.lastChild.appendChild(x));g.querySelectorAll('.fq').forEach(q=>{if(q.querySelector('.dv')&&!q.dataset.dv){q.dataset.dv=1;dvArrows(q)}});
    if(over()){row.forEach(x=>g.lastChild.removeChild(x));if(!g.lastChild.children.length)cur.removeChild(g);cur=newPage();g=el(`<div class="fp-ex${k&&g.isConnected?' fp-cont':''}">${k&&g.isConnected?'':hd}<div class="${cls}"></div></div>`);cur.appendChild(g);row.forEach(x=>g.lastChild.appendChild(x))}}};
  put(el(head("Fiche d'exercices")));
  exs.forEach((e,i)=>block(e,i,fpQ,false));
  if(corr){cur=newPage();put(el(head('Corrigé')));exs.forEach((e,i)=>block(e,i,fpC,true))}
  for(let k=0;k<pages.length;k++){const tr=await fpTrail(k%3+1,col,k===0);pages[k].insertAdjacentHTML('beforeend',`<img class="fp-tr" src="${tr}" alt=""><svg class="fp-pl" viewBox="0 0 210 297">${k===0?FPPLANE(col):''}</svg>${pages.length>1?`<p class="fp-pn">${k+1}/${pages.length}</p>`:''}`)}
  PDFCSS=(await pageCSS())+font;
  const imgs=[];for(const p of pages)imgs.push(await domShot(p,794,1123,2.2));box.remove();PDFCSS=null;
  await savePDF(makePDF(imgs,0),`Fiche ${L.label} - ${ch.title}${corr?' (avec correction)':''}.pdf`)}
 catch(e){console.log(e);toast('Le PDF n\'a pas pu être fabriqué ici.')}}
function renderFeuille(L,ch,lvl,n,skid){
  const key=L.id+'/'+ch.id,b=S.best[key]||0,maxL=ch.skills?4:1;lvl=Math.min(lvl||(ch.skills?Math.min(4,b+1):1),maxL);n=n||3;skid=skid||'';
  const one=ch.skills&&skid?ch.skills.find(s=>s.id===skid):null,exs=makeExercises(Math.random,[one?{...ch,skills:[one]}:ch],[lvl],n,4);
  app.innerHTML=`<a class="crumb" href="#lecon-${L.id}-${ch.id}">Retour au chapitre</a>
  <section class="card fe-ui"><h1>Feuille d'entraînement</h1><p class="hint">${ch.title}. Fais les exercices sur ton cahier, en écrivant tes calculs en colonnes comme en contrôle. Ensuite, ouvre la correction de chaque exercice et indique combien de questions tu as réussies : tes jauges et tes révisions se mettent à jour.</p>
  <div class="row fe-opts">${ch.skills?`<label>Palier <select id="fe-l">${[1,2,3,4].filter(p=>p<=maxL).map(p=>`<option value="${p}" ${p===lvl?'selected':''}>${PALN[p]}</option>`).join('')}</select></label>`:''}
  ${ch.skills&&ch.skills.length>1?`<label>Notion <select id="fe-s"><option value="">Toutes les notions</option>${ch.skills.map(s=>`<option value="${s.id}" ${s.id===skid?'selected':''}>${s.t}</option>`).join('')}</select></label>`:''}
  <label>Exercices <select id="fe-n">${[2,3,4,5].map(x=>`<option ${x===n?'selected':''}>${x}</option>`).join('')}</select></label>
  <button class="btn ghost" id="fe-new" type="button">Nouvelle feuille</button><button class="btn" id="fe-pdf" type="button">Télécharger en PDF</button></div><p class="hint" style="margin-top:6px">Le PDF se fait sur le cahier : les énoncés, puis la correction si tu la veux.</p></section>
  <div class="fe-list">${exs.map((e,i)=>`<article class="card fe-item" data-i="${i}"><p class="ex-h"><b>Exercice ${i+1}</b> <span class="lv-t">${e.s.t}</span></p>${e.subs.map((q,j)=>subQ(q,j,e.subs.length)).join('')}
   <details class="fe-corr"><summary>Voir la correction de l'exercice ${i+1}</summary>${METH[ch.id+'/'+e.s.id]?`<p class="cr-m"><b>Méthode :</b> ${METH[ch.id+'/'+e.s.id]}</p>`:''}${e.subs.map((q,j)=>subC(q,j,e.subs.length)).join('')}
   <div class="fe-self"><span>Combien de questions as-tu réussies ?</span><div class="fe-btns">${Array.from({length:e.subs.length+1},(_,k)=>`<button class="btn ${k===e.subs.length?'':'ghost'}" type="button" data-k="${k}">${k}/${e.subs.length}</button>`).join('')}</div></div>${repLink(e.subs[0])}</details></article>`).join('')}</div>
  <p class="hint fe-sum" id="fe-sum"></p>`;
  app.querySelectorAll('.sub-q').forEach(el=>{if(el.querySelector('.dv'))dvArrows(el)});
  let done=0,good=0,tot=0;combo=0;
  app.querySelectorAll('.fe-self').forEach(box=>box.querySelectorAll('button').forEach(bt=>bt.onclick=()=>{
    const e=exs[+box.closest('.fe-item').dataset.i],k=+bt.dataset.k,n2=e.subs.length;let g=0;
    for(let j=0;j<n2;j++){const ok=j<k;if(ch.skills){const kk=skKey(L,ch,e.s);updMastery(kk,ok,lvl);schedRev(kk,ok,lvl)}g+=award(ok,5*(lvl-1))}
    done++;good+=k;tot+=n2;
    box.innerHTML=k===n2?`<span class="stamp ok" style="font-size:1.6rem">Bravo !</span><span class="gain">+${g} XP</span>`:`<span class="fe-ko">${k}/${n2} : relis la correction des questions ratées. Cette compétence reviendra dans tes révisions demain.${g?` +${g} XP`:''}</span>`;
    if(done===exs.length){$('#fe-sum').textContent=`Feuille terminée : ${good} questions réussies sur ${tot}.`;S.feN=(S.feN||0)+1;save();checkBadges()}}));
  const re=()=>renderFeuille(L,ch,+(($('#fe-l')||{}).value||1),+$('#fe-n').value,($('#fe-s')||{}).value||'');
  $('#fe-new').onclick=re;$('#fe-pdf').onclick=()=>fpAsk(c=>fichePDF(L,ch,exs,lvl,c));$('#fe-n').onchange=re;if($('#fe-l'))$('#fe-l').onchange=re;if($('#fe-s'))$('#fe-s').onchange=re;window.scrollTo(0,0);
}

/* ---------- paliers et compétences : vues ---------- */
const PAL=[null,{nm:'Bronze',c:'#D9955F',d:'Appliquer le cours'},{nm:'Argent',c:'#B7BFCB',d:'Aller plus loin'},{nm:'Or',c:'#F2C14E',d:'Problèmes et cas difficiles'},{nm:'Diamant',c:'#5ED3E6',d:'Le plus exigeant, sans faute'}];
const maxP=c=>c.skills?4:3;
const DIA=`<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1h8l3.5 4.5L8 15 .5 5.5z" fill="currentColor" stroke="var(--ink)" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const pal=(c,b)=>stars(Math.min(b,3))+(c.skills?`<span class="dia ${b>=4?'on':''}" aria-label="${b>=4?'Diamant validé':'Diamant non validé'}">${DIA}</span>`:'');
const skKey=(L,ch,s)=>L.id+'/'+ch.id+'/'+s.id;
const mastery=k=>(S.sk&&S.sk[k])||0;
const mLabel=m=>m===0?'Pas commencé':m<40?'En cours':m<70?'Bases acquises':m<100?'Solide':'Maîtrisé';
function updMastery(k,ok,L){S.sk=S.sk||{};const m=S.sk[k]||0,cap=[0,35,60,85,100][L];S.sk[k]=ok?Math.max(m,Math.min(cap,m+[0,15,15,15,20][L])):Math.max(0,m-10)}

/* ---------- révisions espacées ---------- */
const addDays=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d+n)).toISOString().slice(0,10)};
function findSk(k){const [lid,cid,sid]=k.split('/'),L=LEVELS.find(l=>l.id===lid),ch=L&&L.chapters.find(c=>c.id===cid),sk=ch&&ch.skills&&ch.skills.find(s=>s.id===sid);return sk?{L,ch,sk}:null}
function schedRev(k,ok,lvl){
  S.rev=S.rev||{};const r=S.rev[k];
  if(!ok){S.rev[k]={due:addDays(today(),1),step:0,lvl:r?Math.min(r.lvl,lvl):lvl};return}
  if(r&&r.due<=today()){if(r.step>=2)delete S.rev[k];else{r.step++;r.due=addDays(today(),[1,3,7][r.step])}}
}
const dueList=()=>Object.entries(S.rev||{}).filter(([k,v])=>v.due<=today()&&findSk(k)).map(([k])=>k);
const frDate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})};

/* ---------- pas deux fois la même question dans une série ---------- */
const qKey=q=>hashStr((q.text||'')+(q.visual||'')+(q.lines?q.lines.flat().join(''):'')+(q.choices?q.choices.slice().sort().join('|'):''));
/* tire une question absente de vu ; à partir d'une même graine et d'un même vu, le tirage est le même (reprise d'une série) */
function neuve(gen,seed,vu){let q,k;for(let t=0;t<25;t++){q=gen(mulberry(seed+t*7919));k=qKey(q);if(!vu.includes(k))break}vu.push(k);return q}
/* la correction d'une question, repliée ; r = {q,ok,v}, t = titre, s = notion */
const corrItem=(r,t,s,open)=>`<details class="ci"${open?' open':''}><summary><span class="mk ${r.ok?'ok':'ko'}">${r.ok?'✓':'✗'}</span><span>${t}<small>${s}</small></span></summary><div class="ci-in"><div class="q-text small">${SAN(r.q.text)}</div>${r.q.visual||''}${r.q.type==='cloze'?`<p class="cr-h">Rédaction attendue :</p>${filledQ(r.q)}`:`<p>Ta réponse : <strong class="${r.ok?'okc':'koc'}">${r.q.type==='choice'?SAN(r.v):esc(r.v)}</strong>${r.ok?'':`<br>Bonne réponse : <strong class="okc">${SAN(r.q.display)}</strong>`}</p>`}<div class="explain">${r.q.meth?`<p class="meth"><b>La méthode</b>${r.q.meth}</p>`:''}${fmtExplain(SAN(r.q.explain))}</div>${repLink(r.q)}</div></details>`;

/* ---------- série interrompue : gardée sur l'appareil jusqu'au soir ---------- */
const SRK='carreaux-serie',srSeed=()=>Math.floor(Math.random()*2**31);
function srGet(){try{const s=JSON.parse(localStorage.getItem(SRK));return s&&s.d===today()?s:null}catch(e){return null}}
function srPut(s){s.d=today();try{localStorage.setItem(SRK,JSON.stringify(s))}catch(e){}}
function srDel(){try{localStorage.removeItem(SRK)}catch(e){}}
/* ce qu'on peut reprendre : {L,ch,t (titre),n (réponses données),N,go} ou null */
function srInfo(){
  const s=srGet();if(!s)return null;const L=LEVELS.find(l=>l.id===s.l),ch=L&&L.chapters.find(c=>c.id===s.c);if(!L||(s.k!=='sujet'&&!ch))return null;
  const n=s.k==='redac'?s.i:s.res.length,N=s.k==='skill'||s.k==='redac'?5:s.items.length;if(!n)return null;
  const t=s.k==='sujet'?SJN(L):s.k==='exam'?'Contrôle blanc':s.k==='redac'?'Rédiger':s.mode.skill?(ch.skills.find(x=>x.id===s.mode.skill)||{}).t:'Palier '+PAL[s.lvl].nm;
  return{L,ch,t,n,N,go:()=>s.k==='sujet'?startSujet(L,s):s.k==='exam'?startExam(L,ch,s):s.k==='redac'?startRedac(L,ch,s):startSkillSession(L,ch,s.mode,s)};
}
const srWhere=x=>x.n<x.N?`question ${x.n+1} sur ${x.N}`:'résultat à découvrir';
function srCard(L,ch){const x=srInfo();if(!x||x.L!==L||(x.ch||null)!==(ch||null))return'';
  return`<section class="card sr-card" style="--c:${L.hex}"><div><b>Tu t'es arrêté en route</b><p>${x.t} : ${srWhere(x)}</p></div><button class="btn" type="button" id="srGo">Reprendre</button></section>`}
function srBind(){const b=$('#srGo');if(b)b.onclick=()=>{const x=srInfo();x?x.go():route()}}

/* ---------- série de questions générique (révisions, contrôle) ---------- */
function runSet(o){
  const sr=o.sr,R=o.reprise;combo=0;const res=R?R.res.map((r,k)=>({...r,it:o.items[k]})):[];let i=res.length,gained=R?R.gained:0;const N=o.items.length;
  if(sr&&!R){sr.sd=o.items.map(srSeed);sr.res=[];sr.gained=0;srPut(sr)}
  app.innerHTML=`<section class="session"><div class="sess-top"><button class="quit" type="button" id="quit">Quitter</button><h1>${o.title}</h1>${o.tag||''}</div>
  <div class="segs" style="grid-template-columns:repeat(${N},1fr)">${'<i></i>'.repeat(N)}</div><div class="combo" id="combo" aria-live="polite">${o.exam?'Contrôle : la correction arrive à la fin.':''}</div><div class="card" id="qh"></div></section>`;
  $('#quit').onclick=o.quit;window.scrollTo(0,0);
  const segs=[...app.querySelectorAll('.segs i')];
  const vu=res.map(r=>qKey(r.q));
  segs.forEach((s,k)=>{if(res[k])s.classList.add(o.exam?'done':res[k].ok?'ok':'ko')});
  function next(){
    if(i>=N){keyHandler=null;srDel();return o.done(res,gained)}
    segs.forEach((s,k)=>s.classList.toggle('cur',k===i));
    $('#combo').textContent=o.exam?`Question ${i+1} sur ${N}. La correction arrive à la fin.`:(combo>=3?`Série de ${combo} : bonus +5 XP`:'');
    const it=o.items[i],q=neuve(it.gen,sr?sr.sd[i]:srSeed(),vu);
    mountQ($('#qh'),q,{exam:o.exam,onAnswer(ok,v){res.push({q,ok,v,it});segs[i].classList.remove('cur');segs[i].classList.add(o.exam?'done':ok?'ok':'ko');
        const k=skKey(it.L,it.ch,it.sk);updMastery(k,ok,it.lvl);schedRev(k,ok,it.lvl);const g=award(ok,5*(it.lvl-1));gained+=g;i++;if(sr){sr.res.push({q,ok,v});sr.gained=gained;srPut(sr)}return g},
      nextLabel:i<N-1?'Question suivante':(o.exam?'Voir ma note et la correction':'Voir mon résultat'),onNext:next});
  }
  next();
}
function startReview(){S.revN=(S.revN||0)+1;save();setTimeout(checkBadges,50);
  const keys=shuf(Math.random,dueList()).slice(0,5);if(!keys.length){location.hash='';return route()}
  const items=keys.map(k=>{const f=findSk(k),lvl=S.rev[k].lvl;return{...f,lvl,gen:()=>f.sk.g(Math.random,lvl)}});
  runSet({title:'Mes révisions',items,quit:()=>{location.hash='';route()},done(res,gained){
    const good=res.filter(r=>r.ok).length,left=dueList().length;save();
    app.innerHTML=`<section class="card results"><h1>${good} sur ${res.length}</h1><p>+${gained} XP. Les compétences réussies reviendront dans quelques jours pour vérifier que tu les as retenues. Celles ratées reviennent demain.</p>
    ${res.map(r=>`<p class="rv-line"><span class="mk ${r.ok?'ok':'ko'}">${r.ok?'✓':'✗'}</span><span>${r.it.sk.t}<small>${r.it.ch.title}, ${r.it.L.label}</small></span></p>`).join('')}
    <div class="row">${left?`<button class="btn" type="button" id="more">Continuer (${left} restante${left>1?'s':''})</button>`:''}<a class="btn ${left?'ghost':''}" href="#">Retour à l'accueil</a></div></section>`;
    const m=$('#more');if(m)m.onclick=startReview;window.scrollTo(0,0);}});
}

/* ---------- contrôle blanc ---------- */
function startExam(L,ch,R){
  const sks=R?R.items.map(id=>ch.skills.find(s=>s.id===id)):shuf(Math.random,ch.skills),lv=[1,1,1,2,2,2,2,3,3,3];
  const items=lv.map((lvl,i)=>{const sk=sks[i%sks.length];return{L,ch,sk,lvl,gen:r=>(sk.g0||sk.g)(r,lvl)}});
  runSet({title:`Contrôle : ${ch.title}`,tag:`<span class="ptag" style="--pc:var(--ink)">/20</span>`,items,exam:true,reprise:R,sr:R||{k:'exam',l:L.id,c:ch.id,items:items.map(x=>x.sk.id)},quit:()=>{location.hash='lecon-'+L.id+'-'+ch.id;route()},
    done(res,gained){
      const good=res.filter(r=>r.ok).length,note=good*2,key=L.id+'/'+ch.id;S.exams=S.exams||{};const prev=S.exams[key];S.exams[key]=Math.max(prev||0,note);
      if(note>=16)unlock('note');if(note===20)unlock('parfait');save();checkBadges();
      const msg=note>=16?'Excellent travail.':note>=12?'C\'est solide. Regarde les erreurs ci-dessous.':note>=8?'Les bases sont là. Retravaille les compétences ratées.':'Reprends le cours et les paliers Bronze, puis réessaie.';
      app.innerHTML=`<section class="card results exam-res"><p class="note-big"><b>${note}</b>/20</p><h1>${msg}</h1><p>${good} bonne${good>1?'s':''} réponse${good>1?'s':''} sur 10, +${gained} XP.${prev!=null?` Meilleure note : ${S.exams[key]}/20.`:''} Les compétences ratées sont ajoutées à tes révisions.</p>
      <h2 class="h2s" style="text-align:left">La correction</h2>
      <div class="corr-list">${res.map((r,n)=>corrItem(r,`Question ${n+1}`,r.it.sk.t)).join('')}</div>
      <div class="row"><button class="btn" type="button" id="again">Refaire un contrôle</button><a class="btn ghost" href="#lecon-${L.id}-${ch.id}">Retour au chapitre</a></div></section>`;
      $('#again').onclick=()=>startExam(L,ch);window.scrollTo(0,0);}});
}

/* ---------- sujet blanc / brevet blanc ---------- */
const SJN=L=>L.id==='3e'?'Brevet blanc':'Sujet blanc';
function sujetCard(L){const b=(S.sujets||{})[L.id];
 return`<section class="card exam-card sujet-card" style="--c:${L.hex}"><h2 class="h2s" style="margin-top:0">${SJN(L)}</h2><p>${L.id==='3e'?'Un sujet difficile façon brevet':'Un sujet difficile'} : 5 exercices de 5 chapitres différents, 4 questions chacun, au niveau Or et Diamant, avec les exercices complets en priorité. Correction à la fin, note sur 100.</p>${b!=null?`<p class="best">Ton meilleur score : <b>${b}/100</b></p>`:''}<button class="btn" type="button" id="sujetGo">Lancer le ${SJN(L).toLowerCase()}</button></section>`}
function startSujet(L,rep){
 const R=Math.random,chs=rep?rep.chs.map(id=>L.chapters.find(c=>c.id===id)):shuf(R,ready(L).filter(c=>c.skills&&c.skills.length)).slice(0,5),items=[];
 const seens=chs.map((c,e)=>new Set(rep?rep.res.slice(e*4,e*4+4).map(r=>r.q.text):[]));
 chs.forEach((ch,e)=>{const ex=ch.skills.filter(s=>s.id==='exo'),oth=shuf(R,ch.skills.filter(s=>s.id!=='exo')),seq=[...ex.slice(0,1),...oth];
  const lv=[3,3,4,4],seen=seens[e];
  for(let i=0;i<4;i++){const sv=rep&&rep.items[e*4+i],sk=sv?ch.skills.find(s=>s.id===sv[0]):seq[i%seq.length],lvl=sv?sv[1]:sk.id==='exo'?pick(R,[3,4]):lv[i];
   items.push({L,ch,sk,lvl,ex:e+1,gen(r){let q,t=0;do{CUR=[];q=sk.g(r,lvl);t++}while(seen.has(q.text)&&t<8);seen.add(q.text);return q}})}});
 const nm=SJN(L);
 runSet({title:nm,tag:`<span class="ptag" style="--pc:var(--ink)">/100</span>`,items,exam:true,reprise:rep,sr:rep||{k:'sujet',l:L.id,chs:chs.map(c=>c.id),items:items.map(x=>[x.sk.id,x.lvl])},quit:()=>{location.hash='niveau-'+L.id;route()},
  done(res,gained){
   const good=res.filter(r=>r.ok).length,note=good*5,key=L.id;S.sujets=S.sujets||{};const prev=S.sujets[key];S.sujets[key]=Math.max(prev||0,note);
   if(note>=80)unlock('sujet');save();checkBadges();
   const msg=note>=80?'Excellent, tu es prêt.':note>=60?'C\'est solide. Regarde les erreurs ci-dessous.':note>=40?'Les bases sont là, les questions difficiles résistent encore.':'Sujet exigeant : reprends les paliers Or des chapitres ratés, puis réessaie.';
   const blocks=chs.map((ch,e)=>{const rs=res.filter(r=>r.it.ex===e+1),p=rs.filter(r=>r.ok).length*5;
    return`<h3 class="sj-ex">Exercice ${e+1} : ${ch.title} <small>${p}/20</small></h3><div class="corr-list">${rs.map((r,n)=>corrItem(r,`Question ${n+1}`,r.it.sk.t)).join('')}</div>`}).join('');
   app.innerHTML=`<section class="card results exam-res"><p class="note-big"><b>${note}</b>/100</p><h1>${msg}</h1><p>${good} bonne${good>1?'s':''} réponse${good>1?'s':''} sur 20, +${gained} XP.${prev!=null?` Meilleur score : ${S.sujets[key]}/100.`:''} Les compétences ratées sont ajoutées à tes révisions.</p>
   <h2 class="h2s" style="text-align:left">La correction</h2>${blocks}
   <div class="row"><button class="btn" type="button" id="again">Nouveau sujet</button><a class="btn ghost" href="#niveau-${L.id}">Retour au cahier</a></div></section>`;
   $('#again').onclick=()=>startSujet(L);window.scrollTo(0,0)}});
}

/* ---------- mode projection (prof) ---------- */
const PJ={lv:'4e',ch:'',sk:'',pal:2,fmt:'q',nsub:3,light:false,hist:[],i:-1,step:0,timer:0,tid:null};
function pjBlank(html){const d=document.createElement('div');d.innerHTML=html;d.querySelectorAll('.blank').forEach(el=>{const s=document.createElement('span');s.className='pj-blank';el.replaceWith(s)});return d.innerHTML}
function pjQ(q,j,n){
 const lab=n>1?`<span class="pj-l">${LET[j]})</span>`:'';
 let body=`<div class="pj-text">${q.text}</div>${q.visual?`<div class="pj-vis">${q.visual}</div>`:''}`;
 if(q.type==='cloze')body+=`<div class="pj-cloze">${pjBlank(q.lines.map(l=>`<div class="rl">${l.join('')}</div>`).join(''))}</div>`;
 if(q.type==='choice')body+=`<ol class="pj-ch">${q.choices.map(c=>`<li data-a="${c===q.answer?1:0}">${c}</li>`).join('')}</ol>`;
 const ans=q.type==='cloze'?`<div class="pj-cloze">${filledQ(q)}</div>`:q.type==='choice'?'':`<p class="pj-ans">${q.display}</p>`;
 return`<div class="pj-q">${lab}<div class="pj-b">${body}<div class="pj-rep">${ans}</div><div class="pj-cor">${q.meth?`<p class="cr-m"><b>Méthode :</b> ${q.meth}</p>`:''}<div class="explain">${fmtExplain(q.explain)}</div></div></div></div>`}
function pjNew(){
 const L=LEVELS.find(l=>l.id===PJ.lv),ch=L.chapters.find(c=>c.id===PJ.ch);if(!ch)return;
 const sks=PJ.sk?ch.skills.filter(s=>s.id===PJ.sk):ch.skills,R=Math.random;let item;
 if(PJ.fmt==='q'){const s=pick(R,sks);CUR=[];item={t:s.t,qs:[s.g(R,PJ.pal)]}}
 else{const ex=makeExercises(R,[{...ch,skills:sks}],[PJ.pal],1,PJ.nsub)[0];item={t:ex.s.t,qs:ex.subs}}
 item.title=`${L.label} · ${ch.title}`;PJ.hist=PJ.hist.slice(0,PJ.i+1);PJ.hist.push(item);PJ.i=PJ.hist.length-1;PJ.step=0;pjShow()}
function pjShow(){const it=PJ.hist[PJ.i],st=$('#pj-stage');if(!it){st.innerHTML='<p class="pj-empty">Choisis un chapitre puis lance une question.</p>';return}
 st.innerHTML=`<p class="pj-meta">${esc(it.title)} <span>${it.t}, palier ${PALN[PJ.pal]}</span></p>${it.qs.map((q,j)=>pjQ(q,j,it.qs.length)).join('')}`;
 st.querySelectorAll('.pj-q').forEach(e=>{if(e.querySelector('.dv'))dvArrows(e)});pjStep();$('#pj-n').textContent=`${PJ.i+1} / ${PJ.hist.length}`}
function pjStep(){const st=$('#pj-stage');st.classList.toggle('s1',PJ.step>=1);st.classList.toggle('s2',PJ.step>=2);
 $('#pj-rep').textContent=PJ.step>=1?'Masquer la réponse':'Afficher la réponse';$('#pj-cor').textContent=PJ.step>=2?'Masquer la correction':'Afficher la correction'}
function pjTimer(sec){clearInterval(PJ.tid);const el=$('#pj-time');if(!sec){el.textContent='';el.classList.remove('on');return}let t=sec;el.classList.add('on');
 const f=()=>{el.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;el.classList.toggle('end',t<=0);if(t<=0)clearInterval(PJ.tid);t--};f();PJ.tid=setInterval(f,1000)}
function renderProjo(lv,ch){
 if(!profOk())return profLock(()=>renderProjo(lv,ch));
 if(lv)PJ.lv=lv;if(ch)PJ.ch=ch;const L0=LEVELS.find(l=>l.id===PJ.lv)||LEVELS[0];if(!L0.chapters.some(c=>c.id===PJ.ch&&c.skills))PJ.ch=L0.chapters.find(c=>c.skills).id;
 app.innerHTML=`<a class="crumb" href="#">Accueil</a>${profTabs('projo')}<section class="pj${PJ.light?' light':''}" id="pj">
 <div class="pj-bar">
  <select id="pj-lv" aria-label="Niveau">${LEVELS.map(l=>`<option value="${l.id}">${l.label}</option>`).join('')}</select>
  <select id="pj-ch" aria-label="Chapitre"></select><select id="pj-sk" aria-label="Compétence"></select>
  <select id="pj-pal" aria-label="Palier">${[1,2,3,4].map(p=>`<option value="${p}">${PALN[p]}</option>`).join('')}</select>
  <select id="pj-fmt" aria-label="Format"><option value="q">Une question</option><option value="e2">Exercice en 2 questions</option><option value="e3">Exercice en 3 questions</option><option value="e4">Exercice en 4 questions</option></select>
  <select id="pj-tm" aria-label="Minuteur"><option value="0">Sans minuteur</option><option value="30">30 s</option><option value="60">1 min</option><option value="120">2 min</option><option value="300">5 min</option><option value="600">10 min</option></select>
  <button class="btn ghost" type="button" id="pj-theme">${PJ.light?'Fond sombre':'Fond clair'}</button><button class="btn ghost" type="button" id="pj-fs">Plein écran</button></div>
 <div class="pj-stage" id="pj-stage"></div>
 <div class="pj-ctl"><button class="btn ghost" type="button" id="pj-prev" aria-label="Précédente">←</button><span id="pj-n" class="pj-n"></span><button class="btn" type="button" id="pj-rep"></button><button class="btn ghost" type="button" id="pj-cor"></button><button class="btn" type="button" id="pj-next">Nouvelle question</button><span id="pj-time" class="pj-time"></span></div>
 <p class="pj-keys">Clavier : Espace ou → nouvelle question, ← précédente, R réponse, C correction, F plein écran.</p></section>`;
 const lvS=$('#pj-lv'),chS=$('#pj-ch'),skS=$('#pj-sk');lvS.value=PJ.lv;$('#pj-pal').value=PJ.pal;$('#pj-fmt').value=PJ.fmt==='q'?'q':'e'+PJ.nsub;
 const fillCh=()=>{const L=LEVELS.find(l=>l.id===PJ.lv);chS.innerHTML=L.chapters.filter(c=>c.skills).map(c=>`<option value="${c.id}">${L.chapters.indexOf(c)+1}. ${c.title}</option>`).join('');if(!L.chapters.some(c=>c.id===PJ.ch&&c.skills))PJ.ch=chS.options[0].value;chS.value=PJ.ch;fillSk()};
 const fillSk=()=>{const ch=LEVELS.find(l=>l.id===PJ.lv).chapters.find(c=>c.id===PJ.ch);skS.innerHTML=`<option value="">Toutes les compétences</option>`+ch.skills.map(s=>`<option value="${s.id}">${s.t}</option>`).join('');if(!ch.skills.some(s=>s.id===PJ.sk))PJ.sk='';skS.value=PJ.sk};
 fillCh();
 const nxt=()=>{pjNew();pjTimer(+$('#pj-tm').value)};
 lvS.onchange=()=>{PJ.lv=lvS.value;fillCh();nxt()};chS.onchange=()=>{PJ.ch=chS.value;PJ.sk='';fillSk();nxt()};skS.onchange=()=>{PJ.sk=skS.value;nxt()};
 $('#pj-pal').onchange=e=>{PJ.pal=+e.target.value;nxt()};$('#pj-fmt').onchange=e=>{const v=e.target.value;PJ.fmt=v==='q'?'q':'e';if(v!=='q')PJ.nsub=+v.slice(1);nxt()};
 $('#pj-tm').onchange=e=>pjTimer(+e.target.value);
 $('#pj-theme').onclick=e=>{PJ.light=!PJ.light;$('#pj').classList.toggle('light',PJ.light);e.target.textContent=PJ.light?'Fond sombre':'Fond clair'};
 $('#pj-fs').onclick=()=>{const p=$('#pj');try{document.fullscreenElement?document.exitFullscreen():p.requestFullscreen&&p.requestFullscreen()}catch(e){}};
 $('#pj-next').onclick=nxt;$('#pj-prev').onclick=()=>{if(PJ.i>0){PJ.i--;PJ.step=0;pjShow()}};
 $('#pj-rep').onclick=()=>{PJ.step=PJ.step>=1?0:1;pjStep()};$('#pj-cor').onclick=()=>{PJ.step=PJ.step>=2?1:2;pjStep()};
 keyHandler=null;document.onkeydown=null;
 const kh=e=>{if(!$('#pj')){document.removeEventListener('keydown',kh);return}if(e.target.matches('select,input'))return;const k=e.key.toLowerCase();
  if(k===' '||k==='arrowright'){e.preventDefault();nxt()}else if(k==='arrowleft')$('#pj-prev').click();else if(k==='r')$('#pj-rep').click();else if(k==='c')$('#pj-cor').click();else if(k==='f')$('#pj-fs').click()};
 document.addEventListener('keydown',kh);
 if(PJ.hist.length&&PJ.hist[PJ.i]&&PJ.hist[PJ.i].title.endsWith(LEVELS.find(l=>l.id===PJ.lv).chapters.find(c=>c.id===PJ.ch).title))pjShow();else nxt();
}

/* ---------- signaler une erreur ---------- */
const REPORT_MAIL='kilian.thyes.maths@gmail.com';
function plainQ(h){const d=document.createElement('div');d.innerHTML=String(h||'');d.querySelectorAll('svg').forEach(e=>e.remove());d.querySelectorAll('.fr').forEach(f=>{const [a,b]=f.children;f.replaceWith(`(${a?a.textContent:''})/(${b?b.textContent:''})`)});d.querySelectorAll('select,input').forEach(e=>e.replaceWith(' … '));d.querySelectorAll('sup').forEach(e=>e.replaceWith('^'+e.textContent));d.querySelectorAll('p,div,br,li').forEach(e=>e.append(' '));return d.textContent.replace(/\s+/g,' ').trim()}
function repLink(q){try{const src=(q.src||'').split('/'),L=LEVELS.find(l=>l.chapters.some(c=>c.id===src[0])),ch=L&&L.chapters.find(c=>c.id===src[0]),sk=ch&&ch.skills&&ch.skills.find(s=>s.id===src[1]);
 const where=ch?`${L.label}, ${ch.title}${sk?', '+sk.t:''}${src[2]?', palier '+PALN[+src[2]]:''}`:'';
 const ans=q.type==='cloze'?q.blanks.map(b=>b.k==='num'?numD(b.a):b.a).join(' ; '):plainQ(q.display);
 const body=`Bonjour M. Thyes,\n\nJe pense qu'il y a une erreur dans cette question.\n\nOù : ${where}\nÉnoncé : ${plainQ(q.text)}${q.type==='cloze'?'\nRédaction : '+plainQ(q.lines.map(l=>l.join('')).join(' / ')):''}\nRéponse attendue par le site : ${ans}\n\nMa réponse : \nCe qui me semble faux : \n\n${S.name?S.name:''}`;
 const sub=`Carreaux : erreur signalée${ch?' ('+L.label+', '+ch.title+')':''}`;
 return`<div class="report"><a href="mailto:${REPORT_MAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body.slice(0,1800))}" target="_blank" rel="noopener">Signaler une erreur dans cette question</a><div class="rep-alt" hidden><p>Si ta messagerie ne s'ouvre pas, envoie ce message à <b>${REPORT_MAIL}</b> :</p><textarea readonly rows="6">${esc(body)}</textarea></div></div>`}catch(e){return''}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.report a');if(!a)return;const alt=a.parentNode.querySelector('.rep-alt');if(alt){alt.hidden=false;const t=alt.querySelector('textarea');setTimeout(()=>{t.focus();t.select()},50)}});

/* chemins : points précalculés une fois (getPointAtLength est très lent sur téléphone) */
function PTAB(P,st=2){const d=P.getAttribute('d')||'',tk=d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g)||[];
 if(tk.some(t=>/[A-Za-z]/.test(t)&&!/[MLC]/.test(t))){const len=P.getTotalLength(),n=Math.max(1,Math.ceil(len/st)),xs=new Float32Array(n+1),ys=new Float32Array(n+1);for(let i=0;i<=n;i++){const p=P.getPointAtLength(Math.min(len,i*st));xs[i]=p.x;ys[i]=p.y}return{len,st,n,xs,ys}}
 /* chemin simple (M, L, C absolus) : échantillonnage maison, bien plus rapide que getPointAtLength */
 const px=[],py=[];let k=0,c='',x=0,y=0;const num=()=>+tk[k++];
 while(k<tk.length){if(/[MLC]/.test(tk[k]))c=tk[k++];if(c==='M'){x=num();y=num();px.push(x);py.push(y);c='L'}else if(c==='L'){x=num();y=num();px.push(x);py.push(y)}else if(c==='C'){const a=num(),b=num(),e=num(),f=num(),g=num(),h=num(),m=Math.max(8,Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(e-a,f-b)+Math.hypot(g-e,h-f))/1.5));
   for(let i=1;i<=m;i++){const t=i/m,u=1-t;px.push(u*u*u*x+3*u*u*t*a+3*u*t*t*e+t*t*t*g);py.push(u*u*u*y+3*u*u*t*b+3*u*t*t*f+t*t*t*h)}x=g;y=h}else k++}
 const cum=[0];for(let i=1;i<px.length;i++)cum.push(cum[i-1]+Math.hypot(px[i]-px[i-1],py[i]-py[i-1]));const len=cum[cum.length-1],n=Math.max(1,Math.ceil(len/st)),xs=new Float32Array(n+1),ys=new Float32Array(n+1);
 let q=0;for(let i=0;i<=n;i++){const l=Math.min(len,i*st);while(q<cum.length-2&&cum[q+1]<l)q++;const s0=cum[q+1]-cum[q]||1,u=(l-cum[q])/s0;xs[i]=px[q]+(px[q+1]-px[q])*u;ys[i]=py[q]+(py[q+1]-py[q])*u}
 return{len,st,n,xs,ys}}
function PAT(T,l){const f=Math.max(0,Math.min(T.n,l/T.st)),i=Math.floor(f),j=Math.min(T.n,i+1),u=f-i;return{x:T.xs[i]+(T.xs[j]-T.xs[i])*u,y:T.ys[i]+(T.ys[j]-T.ys[i])*u}}
function PTRAIL(T,a,b,step){let s='';for(let l=Math.max(0,a);l<b;l+=step){const p=PAT(T,l);s+=(s?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}return s}

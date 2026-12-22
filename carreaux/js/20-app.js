/* ---------- automatismes : un chapitre par niveau ---------- */
const AUTO={
 '6e':['auto6',88,[['Calcul mental',['operations6/addsub','operations6/mult','operations6/prio','entiers6/ecrire']],['Nombres décimaux',['decimaux6/rangs','decimaux6/comparer','decimaux6/arrondi']],['Division',['division6/eucl','division6/divis','division6/decimale']],['Fractions',['fractions/egal','fractions/quantite','fractions/comparer']],['Proportionnalité et durées',['prop6/quatrieme','prop6/reconnaitre','prop6/durees']],['Grandeurs et mesures',['aires6/perim','aires6/aire','volumes6/unites']]]],
 '5e':['auto5',89,[['Calcul et priorités',['calcul5/prio','calcul5/distrib','calcul5/divis']],['Nombres relatifs',['relatifs/comparer','relatifs/addsub']],['Fractions',['fractions5/comparer','fractions5/addsub','fractions5/quantite']],['Calcul littéral',['litteral5/calc','carres5/carre','litteral5/dev']],['Proportionnalité et pourcentages',['prop5/quatrieme','prop5/pct']],['Statistiques et probabilités',['stats5/moy','stats5/freq','probas5/proba']]]],
 '4e':['auto4',90,[['Nombres relatifs',['relatifs4/mult','relatifs4/ecrit','relatifs4/prio']],['Fractions',['fractions4/add','fractions4/mult','fractions4/div']],['Puissances',['puissances/calc','puissances/regles','puissances/sci']],['Calcul littéral et équations',['litteral/reduire','litteral/dev','equations/resoudre']],['Proportionnalité et pourcentages',['proportionnalite/tableau','proportionnalite/pct']],['Statistiques et probabilités',['stats/moy','stats/med','probas/simple']]]],
 '3e':['auto3',91,[['Calcul numérique',['fractions4/add','fractions4/mult','puissances/regles','puissances3/rac']],['Calcul littéral',['litteral3/dev','litteral3/fact','litteral/calc']],['Équations',['equations/resoudre','equations3/prod','equations3/carre']],['Fonctions',['affines3/image','affines3/coef','fonctions3/image']],['Pourcentages et évolutions',['prop3/pct','prop3/cm','affines3/lin']],['Statistiques et probabilités',['stats/med','stats3/etendue','probas/simple']]]],
 '2de':['auto2',92,[['Calcul numérique',['racines2/puis','racines2/rac','racines2/frac']],['Calcul littéral',['litteral2/dev','litteral2/fact','litteral2/subst']],['Équations et inéquations',['equations2/eq1','equations2/prod','equations2/ineq']],['Fonctions',['fonctions2/image','fonctions2/antec','reference2/affine']],['Proportions et évolutions',['evol2/cm','evol2/succ','evol2/prop']],['Repérage, statistiques, probabilités',['vecteurs2/calc','droites2/eqd','stats2/moy','probas2/p']]]],
 '1re':['auto1',93,[['Calcul numérique',['racines2/puis','racines2/frac','racines2/rac']],['Calcul algébrique',['litteral2/dev','litteral2/fact','litteral2/subst']],['Équations et inéquations',['equations2/eq1','equations2/ineq','degre1/delta']],['Proportions et évolutions',['evol2/cm','evol2/succ','evol2/prop']],['Fonctions et représentations',['fonctions2/image','fonctions2/antec','reference2/affine','droites2/eqd']],['Suites, probabilités, statistiques',['suites1/arith','suites1/geom','probas2/p','condi1/arbre','stats2/moy']]]]};
const AUTOSRC=k=>{const [c,s]=k.split('/');for(const L of LEVELS)for(const ch of L.chapters)if(ch.id===c&&ch.skills){const sk=ch.skills.find(x=>x.id===s);if(sk)return sk}return null};
LEVELS.forEach(L=>{const A=AUTO[L.id];if(!A)return;const [id,n,th]=A;
 L.chapters.push({id,n,title:'Automatismes',auto:true,skills:th.map(([t,keys],i)=>({id:'a'+(i+1),t,g(r,Lv){
  const srcs=keys.map(k=>[k,AUTOSRC(k)]).filter(x=>x[1]);
  for(let tr=0;tr<8;tr++){const [k,s]=pick(r,srcs),l=Lv===1?1:Lv===2?pick(r,[1,2]):Lv===3?2:pick(r,[2,3]);CUR=[];
   const q=(l===1&&s.g0?s.g0:s.g).call(s,r,l);if(q&&q.type!=='cloze'){if(q.meth===undefined)q.meth=METH[k]||'';return q}}
  const [k,s]=srcs[0];return s.g.call(s,r,2)}}))})});
const AUTOL=(L,items)=>`<p class="sub">Les réflexes à avoir sans réfléchir, et sans calculatrice.</p><div class="rule">Une question, une réponse courte. Calcule de tête ou avec un brouillon, jamais à la calculatrice.</div><p>Ce que tu dois savoir faire vite en ${L} :</p><ul>${items.map(t=>`<li>${t}</li>`).join('')}</ul><p class="tip">Coup de pouce : un peu chaque jour vaut mieux que beaucoup une fois. Le palier Diamant, c'est le niveau « automatisme acquis ».</p>`;
LEVELS.forEach(L=>{const A=AUTO[L.id];if(A)LESSONS[A[0]]=AUTOL(L.id==='1re'?'1re (et pour la partie automatismes de l\'épreuve anticipée de maths)':L.label,A[2].map(x=>x[0]))});

{const ex=pbModel(PB6.courses(mulberry(7),true)),M4=`<p class="sub">Résoudre un problème en 4 étapes, toujours dans le même ordre.</p>
<div class="pmodel"><p class="m m1">${ST(1,'On cherche')}… ce que demande la question (avec les mots de l'énoncé).</p><p class="m m2">${ST(2,'On note')}une lettre, puis ce qu'elle représente, avec l'unité.</p><p class="m m3">${ST(3,'Calcul')}le calcul, écrit en colonnes, en commençant par la lettre.</p><p class="m m4">${ST(4,'Phrase réponse')}une phrase qui répond à la question, avec l'unité.</p></div>
<h3>Exemple rédigé</h3><p>${PB6.courses(mulberry(7),true).en} ${PB6.courses(mulberry(7),true).q}</p>${ex}
<p class="tip">Coup de pouce : relis la question avant d'écrire « On cherche ». Ta phrase réponse doit répondre exactement à cette question.</p>`;
 ['problemes6','problemes5','problemes4','problemes3'].forEach(k=>LESSONS[k]=M4)}
LEVELS.forEach(L=>L.chapters.forEach(c=>{if(/^problemes/.test(c.id))c.skills.forEach(s=>METH[c.id+'/'+s.id]='Les 4 étapes : 1) On cherche… 2) On note une lettre et ce qu\'elle représente. 3) Le calcul, en colonnes. 4) La phrase réponse, avec l\'unité.')}));
const tidyM=t=>t.replace(/(^|[\s(>−])1(?=[a-z](?![a-zàâéèêëîïôöûüç’']))/g,'$1').replace(/([+−×÷]) −(\d+(?:,\d+)?)(?![\d,]*\s*[a-zA-Zπ√(])/g,'$1 (−$2)');
LEVELS.forEach(L=>L.chapters.forEach(c=>{if(c.skills&&!c.gen)c.gen=r=>pick(r,c.skills).g(r,ri(r,1,2))}));
const ready=L=>L.chapters.filter(c=>c.gen);
LEVELS.forEach(L=>L.chapters.forEach(ch=>{if(!ch.skills)return;ch.skills.forEach(sk=>{const f=D4[ch.id+'/'+sk.id];if(!f)return;const g=sk.g;sk.g=function(r,Lv){return Lv===4?f(r):g.call(this,r,Lv)}})}));
LEVELS.forEach(L=>L.chapters.forEach(ch=>{if(!ch.skills)return;ch.skills.forEach(sk=>{const g=sk.g,k=ch.id+'/'+sk.id;sk.g=function(r,l){const q=g.call(this,r,l);if(q){if(q.meth===undefined)q.meth=METH[k]||'';if(!q.src)q.src=k+'/'+l;if(!q._t){q._t=1;['text','explain'].forEach(f=>{if(typeof q[f]==='string')q[f]=tidyM(q[f])})}}return q}})}));

const BADGES=[
 {id:'premier',g:'1',c:'var(--c6)',t:'Premier pas',d:'Réussir une première question'},
 {id:'defi',g:'!',c:'var(--c3)',t:'Défi relevé',d:'Réussir un défi du jour'},
 {id:'serie5',g:'5',c:'var(--c5)',t:'En feu',d:'5 bonnes réponses d\'affilée'},
 {id:'parfait',g:'✓',c:'var(--c4)',t:'Sans faute',d:'5 sur 5 à un entraînement'},
 {id:'regulier',g:'3j',c:'var(--red)',t:'Régulier',d:'Venir 3 jours de suite'},
 {id:'explorateur',g:'4',c:'var(--ink)',t:'Explorateur',d:'S\'entraîner dans 4 cahiers différents'},
 {id:'collection',g:'10',c:'var(--c6)',t:'Collectionneur',d:'Au moins 1 étoile dans 10 chapitres'},
 {id:'or',g:'★',c:'#F2C14E',t:'Médaille d\'or',d:'Valider un palier Or'},
 {id:'note',g:'16',c:'var(--c4)',t:'Bon contrôle',d:'16/20 ou plus à un contrôle blanc'},
 {id:'diamant',g:'◆',c:'#5ED3E6',t:'Diamant',d:'Valider un palier Diamant (sans faute)'},
 {id:'serie10',g:'10',c:'var(--c5)',t:'En feu x2',d:'10 bonnes réponses d\'affilée'},
 {id:'serie20',g:'20',c:'var(--red)',t:'Inarrêtable',d:'20 bonnes réponses d\'affilée'},
 {id:'q100',g:'100',c:'var(--c6)',t:'Centurion',d:'100 bonnes réponses au total'},
 {id:'q500',g:'500',c:'var(--c4)',t:'Machine à calcul',d:'500 bonnes réponses au total'},
 {id:'q1000',g:'1k',c:'#F2C14E',t:'Légende',d:'1 000 bonnes réponses au total'},
 {id:'regulier7',g:'7j',c:'var(--red)',t:'Une semaine',d:'Venir 7 jours de suite'},
 {id:'regulier30',g:'30j',c:'var(--c3)',t:'Un mois entier',d:'Venir 30 jours de suite'},
 {id:'defi10',g:'10!',c:'var(--c3)',t:'Accro aux défis',d:'Réussir 10 défis du jour'},
 {id:'or5',g:'5★',c:'#F2C14E',t:'Cinq fois l\'or',d:'Palier Or dans 5 chapitres'},
 {id:'diamant3',g:'3◆',c:'#5ED3E6',t:'Collection de diamants',d:'Palier Diamant dans 3 chapitres'},
 {id:'cahier',g:'✓✓',c:'var(--c6)',t:'Cahier complet',d:'Au moins Bronze dans tous les chapitres d\'un cahier'},
 {id:'redac',g:'✎',c:'var(--pen)',t:'Rédacteur',d:'Réussir 5 rédactions ou exercices complets sans faute'},
 {id:'feuille',g:'F',c:'var(--c2)',t:'Studieux',d:'Terminer 3 feuilles d\'entraînement'},
 {id:'revision',g:'↻',c:'var(--c1)',t:'Mémoire d\'éléphant',d:'Faire 5 séances de révision'},
 {id:'note20',g:'20/20',c:'#F2C14E',t:'Copie parfaite',d:'20/20 à un contrôle blanc'},
 {id:'lycee',g:'2de',c:'var(--c2)',t:'Le grand saut',d:'S\'entraîner dans un cahier de lycée'},
 {id:'xp1000',g:'XP',c:'var(--c4)',t:'Mille XP',d:'Gagner 1 000 XP'},
 {id:'weekend',g:'WE',c:'var(--c5)',t:'Week-end studieux',d:'S\'entraîner un samedi ou un dimanche'},
 {id:'pilote',g:'✈\uFE0E',c:'var(--ink)',t:'Pilote',d:'Faire faire un looping à l\'avion de l\'accueil'}
,
 {id:'sujet',g:'80',c:'#F2C14E',t:'Sujet maîtrisé',d:'80/100 ou plus à un brevet blanc ou un sujet blanc'}];
BADGES.push({id:'noel',g:'❄\uFE0E',c:'#D23C3C',t:'Esprit de Noël',d:'Ouvrir les 18 cases du calendrier de l\'Avent'});
function checkBadges(){const b=S.best||{},v=Object.values(b),U=(c,id)=>{if(c&&!S.badges.includes(id))unlock(id)};
 U(v.some(x=>x>=3),'or');U(v.some(x=>x>=4),'diamant');U(v.filter(x=>x>0).length>=10,'collection');U((S.played||[]).length>=4,'explorateur');U(Object.values(S.exams||{}).some(n=>n>=16),'note');U((S.okN||0)>=1||v.length>0,'premier');
 U(combo>=10,'serie10');U(combo>=20,'serie20');U((S.okN||0)>=100,'q100');U((S.okN||0)>=500,'q500');U((S.okN||0)>=1000,'q1000');
 U(S.streak>=7,'regulier7');U(S.streak>=30,'regulier30');U((S.defiN||0)>=10,'defi10');U((S[avKey()]||[]).length>=AVN,'noel');
 U(v.filter(x=>x>=3).length>=5,'or5');U(v.filter(x=>x>=4).length>=3,'diamant3');
 U(LEVELS.some(L=>{const r=ready(L);return r.length>=5&&r.every(c=>(b[L.id+'/'+c.id]||0)>0)}),'cahier');
 U((S.exoN||0)>=5,'redac');U((S.feN||0)>=3,'feuille');U((S.revN||0)>=5,'revision');
 U(Object.values(S.exams||{}).some(n=>n>=20),'note20');U((S.played||[]).some(p=>p==='2de'||p==='1re'),'lycee');U(S.xp>=1000,'xp1000');
 const d=new Date().getDay();U((d===0||d===6)&&S.lastDay===today(),'weekend')}

/* ---------- sauvegarde locale ---------- */
const KEY='carreaux-v1';
let S={name:'',xp:0,streak:0,lastDay:'',best:{},sk:{},badges:[],defiDay:'',defiOk:false,played:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof cxSync==='function')cxSync()};

/* ---------- code de sauvegarde ---------- */
function b5to36(s){let n=0n;for(const c of s)n=n*5n+BigInt(+c);return n.toString(36)}
function b36to5(s){let n=0n;for(const c of s.toLowerCase()){const v=parseInt(c,36);if(isNaN(v))throw 0;n=n*36n+BigInt(v)}return n===0n?'':n.toString(5)}
const B32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function b32e(bytes){let bits=0,val=0,o='';for(const b of bytes){val=((val<<8)|b)&0xFFFFF;bits+=8;while(bits>=5){o+=B32[(val>>>(bits-5))&31];bits-=5}}if(bits)o+=B32[(val<<(5-bits))&31];return o}
function b32d(s){let bits=0,val=0;const o=[];for(const ch of s){const i=B32.indexOf(ch);if(i<0)throw new Error('c');val=((val<<5)|i)&0xFFFF;bits+=5;if(bits>=8){o.push((val>>>(bits-8))&255);bits-=8}}return new Uint8Array(o)}
const ALLCH=()=>LEVELS.flatMap(L=>L.chapters.filter(c=>c.gen).map(c=>({k:L.id+'/'+c.id,n:c.n})));
const dayNum=s=>{if(!s)return 0;const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
const numDay=n=>{if(!n)return'';const d=new Date(n*864e5);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')};
function makeCode(){
  const ch=ALLCH(),max=Math.max(...ch.map(c=>c.n));let st='';
  for(let n=1;n<=max;n++){const c=ch.find(x=>x.n===n);st+=c?(S.best[c.k]||0):0}
  const st36=st.replace(/0+$/,'')?b5to36([...st].reverse().join('')):'';
  const bm=BADGES.reduce((m,b,i)=>m|(S.badges.includes(b.id)?1<<i:0),0),pm=LEVELS.reduce((m,L,i)=>m|(S.played.includes(L.id)?1<<i:0),0);
  const hg=hgPack3(),body=b32e(new TextEncoder().encode(['2',S.name,S.xp,S.streak,dayNum(S.lastDay),st36,bm,pm].join('|')))+(hg?'UUU'+hg:''),ck=hashStr(body)%1024;
  return body+B32[ck>>5]+B32[ck&31];
}
function readCode(raw){
  const s=raw.toUpperCase().replace(/[\s-]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');
  if(s.length<6)return null;const body=s.slice(0,-2),ck=hashStr(body)%1024;
  if(s.slice(-2)!==B32[ck>>5]+B32[ck&31])return null;
  const bp=body.split('U'),main=bp[0],hgp=bp.length===4?'3'+bp[3]:bp.length===3?'2'+bp[2]:bp[1];let p;try{p=new TextDecoder('utf-8',{fatal:true}).decode(b32d(main)).split('|')}catch(e){return null}
  let hgs='';if(hgp)hgs='#'+hgp;else if(p.length===9&&p[0]==='3'){hgs=p.pop();p[0]='2'}
  if(p.length===8&&p[0]==='2'){p.shift();try{p[4]=p[4]?[...b36to5(p[4])].reverse().join(''):''}catch(e){return null}}
  else if(p.length!==7)return null;
  const [name,xp,streak,day,st,bm,pm]=p,ch=ALLCH(),best={};
  [...st].forEach((d,i)=>{const c=ch.find(x=>x.n===i+1);if(c&&+d>0)best[c.k]=Math.min(4,+d)});
  return{name:name.slice(0,18),xp:+xp||0,streak:+streak||0,lastDay:numDay(+day),best,
    badges:BADGES.filter((b,i)=>+bm&(1<<i)).map(b=>b.id),played:LEVELS.filter((L,i)=>+pm&(1<<i)).map(L=>L.id),hg:hgs};
}
function restoreFrom(c){
  if(c.name)S.name=c.name;
  S.xp=Math.max(S.xp,c.xp);
  if(!S.lastDay||c.lastDay>S.lastDay){S.lastDay=c.lastDay;S.streak=c.streak}
  for(const k in c.best)S.best[k]=Math.max(S.best[k]||0,c.best[k]);
  c.badges.forEach(b=>{if(!S.badges.includes(b))S.badges.push(b)});
  c.played.forEach(p=>{if(!S.played.includes(p))S.played.push(p)});
  if(c.hg){const h=c.hg.startsWith('#3')?hgUnpack3(c.hg.slice(2)):c.hg.startsWith('#2')?hgUnpack2(c.hg.slice(2)):c.hg[0]==='#'?hgUnpack(c.hg.slice(1)):hgDec(c.hg);if(h&&h.spent>=(HG().spent||0)){S.hg=h;try{applySkin()}catch(e){}}}
  S.sk=S.sk||{};LEVELS.forEach(L=>L.chapters.forEach(ch=>{if(!ch.skills)return;const b=S.best[L.id+'/'+ch.id]||0;ch.skills.forEach(sk=>{const k=skKey(L,ch,sk);S.sk[k]=Math.max(S.sk[k]||0,[0,20,40,65,90][b])})}));
  save();
}
const fmtCode=c=>c.match(/.{1,4}/g).join(' ');
function saveHTML(){
  return`${typeof cxOn==='function'&&cxOn()?'<section class="sec" id="classe"><div class="card cx-card" id="cxCard"></div></section>':''}<section class="sec" id="sauvegarde"><h2>Garde ta progression</h2><div class="card save">
  <p>Ta progression est enregistrée sur cet appareil. Garde ce code dans tes notes ou en photo : il te permet de retrouver ton niveau, tes étoiles et tes badges sur un autre téléphone, ou si ton navigateur est effacé.</p>
  <div class="code" id="code">${fmtCode(makeCode())}</div>
  <button class="btn ghost" id="copy" type="button">Copier mon code</button>
  <form id="restore" class="restore"><label for="rc">Tu as déjà un code ? Entre-le ici.</label><div class="row"><input id="rc" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn" type="submit">Récupérer ma progression</button></div><p class="err" id="rerr" aria-live="polite"></p></form>
  </div></section>`;
}
function bindSave(){
  $('#copy').onclick=()=>{const c=makeCode();
    const sel=()=>{const rg=document.createRange();rg.selectNodeContents($('#code'));const s=getSelection();s.removeAllRanges();s.addRange(rg);toast('Code sélectionné : copie-le')};
    try{navigator.clipboard.writeText(fmtCode(c)).then(()=>toast('Code copié'),sel)}catch(e){sel()}};
  $('#restore').onsubmit=e=>{e.preventDefault();const c=readCode($('#rc').value);
    if(!c){$('#rerr').textContent='Ce code ne fonctionne pas. Vérifie chaque caractère, puis réessaie.';return}
    restoreFrom(c);renderMe();renderHome();toast('Progression récupérée');};
}

/* ---------- progression ---------- */
let combo=0;
const $=(s,el=document)=>el.querySelector(s);
const app=$('#app');
function shownStreak(){return(S.lastDay===today()||S.lastDay===yesterday())?S.streak:0}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2800)}
function unlock(id){if(S.badges.includes(id))return;S.badges.push(id);const b=BADGES.find(x=>x.id===id);(unlock.q=unlock.q||[]).push(b.t);clearTimeout(unlock.h);unlock.h=setTimeout(()=>{const q=unlock.q;unlock.q=[];toast(q.length>1?`Nouveaux badges : ${q.join(', ')}`:'Nouveau badge : '+q[0])},60);save()}
function touchStreak(){const t=today();if(S.lastDay===t)return;S.streak=S.lastDay===yesterday()?S.streak+1:1;S.lastDay=t;if(S.streak>=3)unlock('regulier')}
function award(ok,bonus=0){
  if(!ok){combo=0;save();return 0}
  combo++;const g=10+(combo>=3?5:0)+bonus;S.xp+=g;S.okN=(S.okN||0)+1;touchStreak();unlock('premier');if(combo>=5)unlock('serie5');checkBadges();save();renderMe();return g;
}
const FLAME=`<svg width="16" height="20" viewBox="0 0 16 20" aria-hidden="true"><path d="M8 1c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z" fill="var(--c5)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
function renderMe(){
  const lvl=Math.floor(S.xp/100)+1,p=S.xp%100,st=shownStreak();
  $('#me').innerHTML=`${S.name?`<span class="me-name">${esc(S.name)}${TTL()?' · '+esc(TTL()):''}</span>`:''}
  <span class="pill" title="Jours d'affilée"><span class="flame ${st?'':'off'}">${FLAME}</span>${st}</span>
  <span class="pill" title="${S.xp} XP">Niv. ${lvl}<span class="bar"><i style="width:${p}%"></i></span></span>
  <a class="pill cr-pill" href="#hangar" title="Tes crédits : ouvre ton hangar"><span aria-hidden="true">✦</span>${Math.max(0,credits())}</a>
  <button type="button" class="burger-b" id="burgerB" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mpanel"><span></span></button>`;renderNav();renderBnav();
}
const stars=(n,max=3)=>`<span class="stars" aria-label="${n} étoile${n>1?'s':''} sur ${max}">${Array.from({length:max},(_,i)=>`<span class="st ${i<n?'on':''}">★</span>`).join('')}</span>`;

/* ---------- vérification ---------- */
function check(q,v){
  if(q.type==='choice')return v===q.answer;
  const s=String(v).replace(/[−–—‒﹣－]/g,'-').replace(/,/g,'.').replace(/\s/g,'').replace(/^\+/,'').replace(/\.$/,'');
  if(q.type==='frac'){
    if(/^-?\d+\.\d+$/.test(s))return !q.irreducible&&Math.abs(parseFloat(s)-q.answer[0]/q.answer[1])<1e-9;
    const m=s.match(/^(-?\d+)(?:\/(-?\d+))?$/);if(!m)return false;
    const n=+m[1],d=m[2]===undefined?1:+m[2];if(d===0)return false;
    if(n*q.answer[1]!==d*q.answer[0])return false;
    return !q.irreducible||gcd(n,d)===1;
  }
  const fm=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);if(fm&&+fm[2]!==0)return Math.abs(fm[1]/fm[2]-q.answer)<1e-9;
  if(!/^-?(\d+(\.\d*)?|\.\d+)$/.test(s))return false;
  return Math.abs(parseFloat(s)-q.answer)<1e-9;
}
function selOk(b,v){if(v==='')return false;return b.o?b.o[+v]===b.a:v===b.a}


/* ---------- nettoyage d'affichage des écritures mathématiques ---------- */
function SAN(h){if(h==null)return h;return String(h).split(/(<[^>]+>)/).map(t=>t.startsWith('<')?t:t
  .replace(/(^|[\s(\[=;:×÷,{])-(?=[\d(√a-zα-ω])/g,'$1−')
  .replace(/\+ −\s?/g,'− ')
  .replace(/(^|[\s(=+−])1([xyh])(?![a-zA-Z0-9,])/g,'$1$2')
  .replace(/(^|[\s(=])0[xy] \+ /g,'$1').replace(/(^|[\s(=])0[xy] − /g,'$1−')
  .replace(/(^|[^\d,])1 (rose|élève|bouquet|séance|bille|personne|place|tulipe|boule|partie)s\b/g,'$11 $2').replace(/\bde arêtes/g,'d\'arêtes').replace(/\bd'sommets/g,'de sommets')
).join('')}
/* ---------- composant question ---------- */
let keyHandler=null;
document.addEventListener('keydown',e=>{
  if(!keyHandler||e.target.matches('input,select,summary'))return;
  if(e.target.closest&&e.target.closest('button,a')&&(e.key==='Enter'||e.key===' '))return;
  keyHandler(e);
});
const KEYS=['7','8','9','del','4','5','6','−','1','2','3','/','0',',','ok'];
const DEL=`<svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M8 2h15a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8L1 10z" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/><path d="M12 6l8 8M20 6l-8 8" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/></svg>`;
const PRAISE=['Bravo !','Exact !','Bien joué !','Parfait !','Yes !'];
function mountQ(host,q,o){
  let val='',done=false;const isC=q.type==='choice',isZ=q.type==='cloze';
  if(isC){const keep=[],seen=new Map();q.choices.forEach(c=>{const k=SAN(c).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();if(seen.has(k)){if(c===q.answer)keep[seen.get(k)]=c}else{seen.set(k,keep.length);keep.push(c)}});q=Object.assign({},q,{choices:keep})}
  const body=isC?`<div class="choices">${q.choices.map((c,i)=>`<button type="button" class="choice" data-i="${i}">${SAN(c)}</button>`).join('')}</div>`
    :isZ?`<form class="redac" novalidate>${q.lines.map(l=>`<div class="rl">${SAN(l.join(''))}</div>`).join('')}<p class="cl-msg" aria-live="polite"></p><button class="btn" type="submit">Valider ma rédaction</button></form>`
    :`<div class="slot" aria-label="Ta réponse"><span class="val"></span><span class="caret"></span></div>
  <div class="pad">${KEYS.map(k=>`<button type="button" class="key ${k==='ok'?'ok':''} ${k==='del'?'del':''}" data-k="${k}" aria-label="${k==='del'?'Effacer':k==='ok'?'Valider':k}">${k==='ok'?'Valider':k==='del'?DEL:k}</button>`).join('')}</div>`;
  host.innerHTML=`<div class="q"><div class="q-text">${SAN(q.text)}</div>${q.visual||''}${body}<div class="fb" aria-live="polite"></div></div>`;
  const qEl=$('.q',host),slot=$('.val',host),fb=$('.fb',host);
  function after(ok,g,wrong){
    if(o.exam){fb.innerHTML=`<p class="corr">Réponse enregistrée.</p><button type="button" class="btn next">${o.nextLabel||'Question suivante'}</button>`;const nb=$('.next',fb);nb.onclick=o.onNext;keyHandler=e=>{if(e.key==='Enter'){e.preventDefault();o.onNext()}};setTimeout(()=>nb.scrollIntoView({block:'nearest'}),60);return}
    qEl.classList.add(ok?'is-ok':'is-ko');if(ok&&isZ){S.exoN=(S.exoN||0)+1;save();checkBadges()}if(ok){fxFly(combo>0&&combo%5===0?'star':'swoosh');setTimeout(()=>fxBurst(),380)}
    const corr=`<div class="explain">${q.meth?`<p class="meth"><b>La méthode</b>${q.meth}</p>`:''}${fmtExplain(SAN(q.explain))}</div>`;
    fb.innerHTML=ok?`<span class="stamp ok">${PRAISE[Math.floor(Math.random()*PRAISE.length)]}</span><span class="gain">+${g} XP</span><details class="see"><summary>Voir la correction</summary>${corr}</details>`
      :`<span class="stamp ko">Pas tout à fait</span>${wrong}${corr}`;
    if(o.after)fb.insertAdjacentHTML('beforeend',o.after);
    fb.insertAdjacentHTML('beforeend',repLink(q));
    if(o.nextLabel){
      fb.insertAdjacentHTML('beforeend',`<button type="button" class="btn next">${o.nextLabel}</button>`);
      const nb=$('.next',fb);nb.onclick=o.onNext;
      keyHandler=e=>{if(e.key==='Enter'){e.preventDefault();o.onNext()}};
      setTimeout(()=>nb.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),60);
    }else keyHandler=null;
  }
  function press(k){
    if(done)return;
    if(k==='del')val=val.slice(0,-1);else if(k==='ok')return submit(val);else if(val.length<10)val+=k;
    slot.textContent=val;
  }
  function submit(v){
    if(!v){const t=$('.slot',host);t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake');return}
    done=true;const ok=check(q,v);const g=o.onAnswer(ok,v);
    if(isC)host.querySelectorAll('.choice').forEach(b=>{b.disabled=true;const c=q.choices[+b.dataset.i];if(o.exam){if(c===v)b.classList.add('picked')}else if(c===q.answer)b.classList.add('right');else if(c===v)b.classList.add('wrong')});
    else $('.pad',host).classList.add('locked');
    after(ok,g,`<p class="corr">La bonne réponse : <strong>${SAN(q.display)}</strong></p>`);
  }
  if(isZ){
    keyHandler=null;const form=$('form.redac',host);
    form.onsubmit=e=>{e.preventDefault();if(done)return;
      const els=[...form.querySelectorAll('.blank')];
      if(els.some(el=>!el.value.trim())){$('.cl-msg',host).textContent='Complète toutes les cases avant de valider.';form.classList.remove('shake');void form.offsetWidth;form.classList.add('shake');return}
      done=true;let good=0;$('.cl-msg',host).textContent='';
      els.forEach(el=>{const b=q.blanks[+el.dataset.i],ok=b.k==='num'?check({type:'num',answer:b.a},el.value.trim()):selOk(b,el.value);if(ok)good++;el.disabled=true;if(o.exam)return;el.classList.add(ok?'good':'bad');
        if(!ok)el.insertAdjacentHTML('afterend',`<span class="fix">${b.k==='num'?numD(b.a):SAN(b.a)}</span>`)});
      const ok=good===els.length,g=o.onAnswer(ok,els.map(e=>e.value).join(' ; '));form.querySelector('button[type=submit]').remove();
      after(ok,g,`<p class="corr">${good} case${good>1?'s':''} juste${good>1?'s':''} sur ${els.length}. La bonne réponse est en vert à côté de chaque case fausse.</p>`);
    };
  }else{
    host.querySelectorAll('.key').forEach(b=>b.onclick=()=>press(b.dataset.k));
    host.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{if(!done)submit(q.choices[+b.dataset.i])});
    keyHandler=e=>{
      if(done)return;
      if(isC){const i=parseInt(e.key,10)-1;if(q.choices[i]!=null)submit(q.choices[i]);return}
      const k=e.key;
      if(/^[0-9]$/.test(k))press(k);else if(k==='-'||k==='−')press('−');else if(k===','||k==='.')press(',');
      else if(k==='/')press('/');else if(k==='Backspace'){e.preventDefault();press('del')}else if(k==='Enter'){e.preventDefault();press('ok')}
    };
  }
  if(q.after)q.after(host);
}

/* ---------- vues ---------- */
const AV0=8,AVN=18,AVE=['cadeau','renne','bonhomme','cloche','chaussette','biscuit','etoile','sapin','bougie','bonbon','flocon','echarpe','bonnet','luge','chocolat','noeud','etoile','cupcake','note'];
function aventOn(){const d=new Date();return d.getMonth()===11&&d.getDate()<=25}
function avKey(){return'av'+new Date().getFullYear()}

/* ---- problèmes de Noël (calendrier) : [tierMin,tierMax,gen] ---- */
const XQ=[
[0,1,r=>{const n=ri(r,6,12),p=ri(r,12,25);return Q(`Un lutin prépare ${n} plateaux de ${p} biscuits de Noël. Combien de biscuits en tout ?`,n*p,rows([`${n} × ${p}`,'=',n*p]))}],
[0,1,r=>{const a=ri(r,15,45)/10,b=ri(r,105,295)/100;return Q(`On accroche bout à bout une guirlande de ${dec(a)} m et une guirlande de ${dec(b)} m. Quelle est la longueur totale, en m ?`,+(a+b).toFixed(2),rows([`${dec(a)} + ${dec(b)}`,'=',dec(a+b)]))}],
[0,1,r=>{const k=ri(r,5,9),q=ri(r,8,15);return Q(`${k*q} chocolats sont partagés équitablement entre ${k} lutins. Combien chacun en reçoit-il ?`,q,rows([`${k*q} ÷ ${k}`,'=',q]))}],
[0,1,r=>{const d=pick(r,[3,4,5]),nn=ri(r,1,d-1),t=d*ri(r,8,20);return Q(`Le Père Noël a déjà livré ${fr(nn,d)} de ses ${t} cadeaux de la rue. Combien de cadeaux a-t-il livrés ?`,t/d*nn,rows([`${t} ÷ ${d}`,'=',t/d],[`${t/d} × ${nn}`,'=',t/d*nn]))}],
[0,0,r=>{const L=ri(r,3,6),l=ri(r,2,L-1);return Q(`Le tapis rouge au pied du sapin est un rectangle de ${L} m sur ${l} m. Quelle est son aire, en m² ?`,L*l,rows([`${L} × ${l}`,'=',L*l]))}],
[1,2,r=>{const p0=pick(r,[4,6,8]),p1=pick(r,[6,10,12,2].filter(x=>x!==p0)),g=ri(r,2,6)*p0*5;return Q(`Pour une bûche de Noël pour ${p0} personnes, il faut ${g} g de sucre. Combien de grammes pour ${p1} personnes ?`,g/p0*p1,rows([`${g} ÷ ${p0}`,'=',g/p0],[`${g/p0} × ${p1}`,'=',g/p0*p1]))}],
[1,3,r=>{const P=ri(r,4,16)*5,x=pick(r,[10,20,25,30,40]);return Q(`Un jeu de société coûte ${P} €. Il est soldé de ${x} % pour Noël. Quel est son nouveau prix, en € ?`,+(P*(100-x)/100).toFixed(2),rows([`${P} × ${dec(x/100)}`,'=',dec(P*x/100)],[`${P} ${M} ${dec(P*x/100)}`,'=',dec(P*(100-x)/100)]))}],
[1,3,r=>{const t=pick(r,[2,3,4,5]),v=ri(r,9,30)*10;return Q(`Le traîneau parcourt ${v*t} km en ${t} h. Quelle est sa vitesse moyenne, en km/h ?`,v,rows([`${v*t} ÷ ${t}`,'=',v]))}],
[1,2,r=>{const a=ri(r,4,15),b=ri(r,a+2,a+14);return Q(`Au pôle Nord, il fait ${M}${a} °C à minuit. À midi, la température a augmenté de ${b} °C. Quelle température fait-il à midi, en °C ?`,b-a,rows([`${M}${a} + ${b}`,'=',n2s(b-a)]))}],
[1,3,r=>{const pr=pick(r,[2,3,4]),sap=ri(r,18,35),x=ri(r,6,15);return Q(`Léo achète un sapin à ${sap} € et des boules à ${pr} € l'une. Il paie ${sap+pr*x} € en tout. On note x le nombre de boules. Combien de boules a-t-il achetées ?`,x,rows([`${pr}x + ${sap}`,'=',sap+pr*x],[`${pr}x`,'=',pr*x],['x','=',`${pr*x} ÷ ${pr}`],['x','=',x]))}],
[2,3,r=>{const [a,b,c]=pick(r,[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);return Q(`Pour décorer le toit, une échelle de ${c} m est posée contre le mur. Son pied est à ${a} m du mur, le sol est horizontal et le mur vertical. À quelle hauteur arrive le haut de l'échelle, en m ?`,b,`Le triangle est rectangle, on utilise le théorème de Pythagore :`+rows([`h² + ${a}²`,'=',`${c}²`],['h²','=',`${c*c} ${M} ${a*a}`],['h²','=',b*b],['h','=',b]))}],
[2,3,r=>{const rr=ri(r,2,9),v=ri(r,2,9),t=rr+v,g=gcd(rr,t);return FQ(`Dans la hotte, il y a ${rr} paquets rouges et ${v} paquets verts. On en tire un au hasard. Quelle est la probabilité qu'il soit rouge ?`,[rr/g,t/g],`Il y a ${t} paquets dont ${rr} rouges : la probabilité est ${fr(rr,t)}${g>1?` = ${fr(rr/g,t/g)}`:''}.`)}],
[2,3,r=>{const f0=pick(r,[10,12,15,20]),h=ri(r,3,9),k=pick(r,[3,4,5,6]);return Q(`Louer un traîneau coûte ${f0} € plus ${k} € par heure. On note f(h) le prix pour h heures. Combien coûtent ${h} heures, en € ?`,f0+k*h,rows(['f(h)','=',`${k}h + ${f0}`],[`f(${h})`,'=',`${k} × ${h} + ${f0}`],[`f(${h})`,'=',f0+k*h]))}],
[2,3,r=>{const n=ri(r,2,6),e=9;const per=Math.round(n*1e9/86400);return Q(`Le Père Noël doit livrer ${n} × 10<sup>${e}</sup> cadeaux en 24 h, soit 86 400 s. Combien de cadeaux par seconde ? (arrondi à l'unité)`,per,rows([`${n} × 10<sup>${e}</sup> ÷ 86 400`,'≈',per]))}],
[3,3,r=>{const k=pick(r,[2,3,4]),a=ri(r,3,8);return Q(`Une boule de Noël a un rayon de ${a} cm. Une grosse boule a un rayon ${k} fois plus grand. Par combien son volume est-il multiplié ?`,k**3,`Quand les longueurs sont multipliées par ${k}, les volumes sont multipliés par ${k}³ :`+rows([`${k}³`,'=',k**3]))}],
];
function xmasQ(r,tier){const ok=XQ.filter(x=>tier>=x[0]&&tier<=x[1]);return pick(r,ok)[2](r)}
function aventQ(day,t){const r=mulberry(hashStr(avKey()+'-'+day+'-'+t));const pd=S.played||[];const pl=LEVELS.filter(L=>pd.includes(L.id));const L=LEVELS.find(l=>l.id===NIV())||(pl.length?pick(r,pl):LEVELS[0]);const tier=Math.min(3,LEVELS.indexOf(L));return{L,ch:{title:'Problème de Noël'},q:xmasQ(r,tier)}}
function renderAvent(open){
  const box=$('#defi'),D=new Date().getDate(),k=avKey();S[k]=S[k]||[];S.avT=S.avT||{};const done=S[k];
  let cells='';for(let d=AV0;d<=25;d++){const ok=done.includes(d),fut=d>D,cls=ok?'ok':fut?'lock':d===D?'now':'late';
    cells+=`<button type="button" class="av-c ${cls}${open===d?' sel':''}" data-d="${d}" ${ok||fut?'disabled':''} aria-label="Case du ${d} décembre${ok?', ouverte':fut?', pas encore disponible':''}"><b>${d}</b>${ok?`<em class="av-e">${dsn(AVE[d%AVE.length])}</em>`:d===25?'<i>★</i>':''}</button>`}
  const full=done.length>=AVN;
  const msg=D<AV0?`<p class="av-note">Le calendrier ouvre le ${AV0} décembre : une case par jour jusqu'au 25.</p>`:full?`<p class="av-note"><b>Bravo, calendrier complet !</b> La traînée Guirlande t'attend dans le hangar.</p>`:`<p class="av-note">Clique sur la case du jour. Tu as raté un jour ? La case reste ouverte, tu peux la rattraper jusqu'au 25.</p>`;
  box.innerHTML=`<div class="defi-head"><h2>Calendrier de l'Avent</h2><span class="tag" style="--c:#D23C3C">${done.length} / ${AVN} cases</span></div>
  <p class="av-intro">Une question par jour, du ${AV0} au 25 décembre, +5 crédits par case. Ouvre les ${AVN} cases et tu gagnes la <b>traînée Guirlande</b> pour ton avion (et le Traîneau en bonus).</p>
  <div class="av-grid">${cells}</div>${msg}<div id="dq"></div>`;
  box.onclick=e=>{const c=e.target.closest('.av-c');if(c&&!c.disabled)return renderAvent(+c.dataset.d);if(e.target.id==='avBack')renderAvent()};
  if(!open)return;
  const t=S.avT[open]||0,{L,ch,q}=aventQ(open,t);combo=0;
  $('#dq').insertAdjacentHTML('beforebegin',`<p class="av-q"><b>Case du ${open} décembre</b> · ${esc(ch.title)}, ${L.label}</p>`);
  mountQ($('#dq'),q,{onAnswer(ok){S.avT[open]=t+1;const g=award(ok,10);if(ok){if(!done.includes(open))done.push(open);S.defiN=(S.defiN||0)+1;checkBadges();setTimeout(()=>toast(done.length>=AVN?'Calendrier complet : traînée Guirlande débloquée !':'Case ouverte : +5 crédits ✦'),700)}save();return g},
    after:`<p style="margin:12px 0 0"><button type="button" class="btn ghost" id="avBack">${'Retour au calendrier'}</button> <span class="hint">Raté ? Rouvre la case pour une autre question.</span></p>`});
}
function defiOfDay(){
  const r=mulberry(hashStr(today()));const L=LEVELS.find(l=>l.id===NIV())||LEVELS[0];const ch=pick(r,ready(L));return{L,ch,q:ch.gen(r)};
}
/* ---------- icônes au trait (même famille que l'avion) ---------- */
const ICO={home:'<path d="M4 11l8-6 8 6v8h-5v-5h-6v5H4z"/>',grid:'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
 plane:'<path d="M3 12l18-7-7 16-2.5-6.5z"/><path d="M11.5 14.5L21 5"/>',me:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.8 3.6-5.5 7-5.5s6.2 1.7 7 5.5"/>',
 excl:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.3v.2"/>',spark:'<path d="M12 3l1.8 5.6L19.5 10l-5.7 1.6L12 17l-1.8-5.4L4.5 10l5.7-1.4z"/>',
 redo:'<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M19.5 4v4h-4"/>',play:'<path d="M8 5.5l10.5 6.5L8 18.5z"/>',tree:'<path d="M12 3l5 7h-3l4 6H6l4-6H7z"/><path d="M12 16v4"/>',
 chart:'<path d="M4 19h16"/><path d="M6 16l4-5 3 3 5-7"/>',medal:'<circle cx="12" cy="14" r="5"/><path d="M8.5 4h7l-2 5.5h-3z"/>',
 group:'<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.5"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M14.5 15.2c2.6-.5 5 .9 5.8 3.8"/>',
 save:'<path d="M12 4v10M8 10l4 4 4-4"/><path d="M5 17v2h14v-2"/>',mail:'<rect x="3.5" y="6" width="17" height="12" rx="1.5"/><path d="M4 7l8 6 8-6"/>',
 pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',book:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>'};
const ic=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICO[k]}</svg>`;
const cxIn=()=>typeof CX!=='undefined'&&!!CX.token;
const NIV=()=>{const c=cxIn()&&CX.classes&&CX.classes[0];const id=S.niv||(c&&c.niveau)||S.lastL||'';return LEVELS.find(l=>l.id===id&&ready(l).length)?id:''};
const PARENTS=`<p class="pa-line">Parent d'élève ? Une question : écrivez-moi à <a href="mailto:kilian.thyes.maths@gmail.com?subject=${encodeURIComponent("[Carreaux] Message d'un parent")}">kilian.thyes.maths@gmail.com</a></p>`;
const SKY=`<div class="hero-sky" id="heroSky" aria-hidden="true"><svg><path class="hs-trail" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round" opacity=".38"/><g class="hs-plane"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="none" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.4"/></g></svg></div>`;

/* ---------- premier passage ---------- */
function renderAccueil(){
  const on=typeof cxOn==='function'&&cxOn();
  app.innerHTML=`<section class="hero hero-s">${SKY}<div><h1>Bienvenue sur Carreaux !</h1><p class="sig">Le site de maths de M. Thyes</p>
    <p class="sky-hint">Psst : l'avion suit ta souris ou ton doigt. Touche le ciel pour un looping.</p><p class="lead">Une seule question pour commencer :</p></div></section>
  <section class="sec onb">
    ${on?`<details class="card onb-c" open><summary><b>Je suis dans une classe de M. Thyes</b><span>J'entre le code donné en classe : mes devoirs et ma progression me suivent sur tous mes appareils.</span></summary><div id="cxCard" data-onb="1"></div></details>`:''}
    <details class="card onb-c" ${on?'':'open'}><summary><b>Je viens juste m'entraîner</b><span>Je choisis mon niveau, sans compte.</span></summary>
      <form id="nameForm" class="cx-form"><label>Ton prénom ou ton pseudo<input id="nm" maxlength="18" autocomplete="off" required></label>
      <div class="lab-s">Ton niveau</div><div class="lv-pick">${LEVELS.filter(l=>ready(l).length).map((L,i)=>`<label class="lv-o" style="--c:${L.hex}"><input type="radio" name="lv" value="${L.id}" ${i===0?'required':''}><span>${L.label}</span></label>`).join('')}</div>
      <button class="btn" type="submit">C'est parti</button><small class="hint">Ton prénom reste sur ton appareil.</small></form></details>
    ${PARENTS}</section>`;
  $('#nameForm').onsubmit=e=>{e.preventDefault();const v=$('#nm').value.trim(),l=app.querySelector('input[name=lv]:checked');if(!v||!l)return;S.name=v;S.niv=l.value;S.lastL=l.value;save();renderMe();renderHome();window.scrollTo(0,0)};
  if(typeof cxHome==='function')cxHome();
  homeSky();
}

/* ---------- accueil : à faire + mes chapitres ---------- */
/* un chapitre a-t-il déjà été travaillé, même sans palier validé ? */
function essaye(e,k){e=e||{};if(k.split('/').length>2)return((e.nv||{})[k]||0)>0||((e.tent||{})[k]||0)>0||((e.sk||{})[k]||0)>0||!!(e.rev||{})[k];return((e.best||{})[k]||0)>0||((e.tent||{})[k]||0)>0||Object.entries(e.sk||{}).some(([s,v])=>v>0&&s.startsWith(k+'/'))||Object.keys(e.rev||{}).some(s=>s.startsWith(k+'/'))}
/* un devoir porte sur un chapitre (« 5e/relatifs ») ou sur une notion (« 5e/relatifs/addsub ») */
function cible(k){const [l,c,s]=String(k).split('/'),L=LEVELS.find(x=>x.id===l),ch=L&&L.chapters.find(x=>x.id===c&&x.gen),sk=ch&&s?(ch.skills||[]).find(x=>x.id===s):null;return ch&&(!s||sk)?{L,ch,sk}:{}}
const atteint=(e,k)=>((e&&(k.split('/').length>2?e.nv:e.best)||{})[k])||0;
function todoItems(){
  const it=[],td=today();
  if(cxIn())(CX.devoirs||[]).forEach(d=>{const {L,ch,sk}=cible(d.chap);if(!ch)return;
    const b=atteint(S,d.chap),ok=b>=d.etoiles,e=d.echeance&&String(d.echeance).slice(0,10),late=!ok&&e&&e<td;
    const when=e?new Date(e+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):'';
    it.push({k:ok?'check':'excl',cls:ok?'t-done':late?'t-late':'t-dv',t:`Devoir : ${esc(sk?sk.t:ch.title)} ${'★'.repeat(Math.min(d.etoiles,3))}${d.etoiles===4?' ◆':''}`,
      s:ok?'Fait, bravo !':`${sk?esc(ch.title)+' · ':''}${when?(late?'était pour '+when:'pour '+when):''}${when?' · ':''}${b?`il te manque ${d.etoiles-b} étoile${d.etoiles-b>1?'s':''}`:essaye(S,d.chap)?'déjà essayé, retente ta chance':'pas encore commencé'}${d.consigne?' · '+esc(d.consigne):''}`,
      href:sk&&!ok?`#notion-${L.id}-${ch.id}-${sk.id}-${d.etoiles}`:`#lecon-${L.id}-${ch.id}`,ok})});
  if(aventOn()){const D=new Date().getDate(),done=(S[avKey()]||[]).includes(D);it.push({k:done?'check':'tree',cls:done?'t-done':'t-av',t:'Calendrier de l\'Avent',s:done?`case du ${D} ouverte, à demain !`:`la case du ${D} t'attend · +5 crédits`,btn:'defi',ok:done})}
  else{const done=S.defiDay===td;it.push({k:done?'check':'spark',cls:done?'t-done':'t-df',t:'Défi du jour',s:done?(S.defiOk?'réussi, à demain !':'raté, un nouveau défi demain'):'une question · +5 crédits',btn:'defi',ok:done})}
  const due=dueList();if(due.length){const n=[...new Set(due.map(k=>findSk(k).sk.t))];it.push({k:'redo',cls:'t-rv',t:`À revoir : ${due.length} compétence${due.length>1?'s':''}`,s:esc(n.slice(0,2).join(', '))+(n.length>2?'…':''),btn:'rv'})}
  const L=LEVELS.find(l=>l.id===S.lastL),ch=L&&L.chapters.find(c=>c.id===S.lastCh&&c.gen);
  const sr=srInfo();if(sr)it.unshift({k:'play',cls:'t-rs',t:`Reprendre : ${sr.ch?esc(sr.ch.title):sr.t}`,s:`${sr.ch?sr.t+' · ':''}${srWhere(sr)}`,btn:'sr'});
  if(ch&&!(sr&&sr.ch===ch)&&!it.some(x=>x.href===`#lecon-${L.id}-${ch.id}`))it.push({k:'play',cls:'t-rs',t:`Reprendre : ${esc(ch.title)}`,s:`cahier de ${L.label}`,href:`#lecon-${L.id}-${ch.id}`});
  return it.sort((a,b)=>(a.ok?1:0)-(b.ok?1:0));
}
function todoHTML(){
  return todoItems().map(x=>{const inner=`<span class="td-i ${x.cls}">${ic(x.k)}</span><span class="td-t"><b>${x.t}</b><small>${x.s}</small></span><span class="td-go" aria-hidden="true">›</span>`;
    return x.href?`<a class="td ${x.ok?'ok':''}" href="${x.href}">${inner}</a>`:`<button type="button" class="td ${x.ok?'ok':''}" data-act="${x.btn}">${inner}</button>`}).join('');
}
function bindTodo(){
  app.querySelectorAll('.td[data-act]').forEach(b=>b.onclick=()=>{if(b.dataset.act==='rv')return startReview();if(b.dataset.act==='sr'){const x=srInfo();return x?x.go():route()}const w=$('#defiWrap');if(!w)return;w.hidden=!w.hidden;if(!w.hidden){renderDefi();w.scrollIntoView({behavior:'smooth',block:'start'})}});
}
function chapsHTML(L){
  const chs=L.chapters,go=chs.filter(c=>c.gen),started=go.filter(c=>(S.best[L.id+'/'+c.id]||0)>0).length;
  return`<section class="sec" style="--c:${L.hex}"><div class="ch-h"><h2>Mes chapitres de ${L.label}</h2><a class="lnk" href="#niveau-${L.id}">Le cahier complet ›</a></div>
  <div class="ch-bar"><i style="width:${go.length?Math.round(100*started/go.length):0}%"></i></div><p class="hint">${started} chapitre${started>1?'s':''} commencé${started>1?'s':''} sur ${go.length}</p>
  <div class="ch-list">${chs.map((c,i)=>{const b=S.best[L.id+'/'+c.id]||0;return c.gen?`<a class="ch-r" href="#lecon-${L.id}-${c.id}"><span class="ch-n">${i+1}</span><span class="ch-t">${esc(c.title)}</span>${pal(c,b)}</a>`:`<div class="ch-r off"><span class="ch-n">${i+1}</span><span class="ch-t">${esc(c.title)}</span><small>bientôt</small></div>`}).join('')}</div></section>`;
}
function renderHome(){
  if(!S.name&&!cxIn())return renderAccueil();
  const id=NIV(),L=LEVELS.find(l=>l.id===id),cls=cxIn()&&CX.classes&&CX.classes.length?CX.classes.map(c=>c.nom).join(', '):'';
  const top=`<section class="hero hero-s">${SKY}<div><h1>Salut ${esc(S.name||(cxIn()&&CX.prenom)||'')}${TTL()?`<span class="me-ttl">${esc(TTL())}</span>`:''} !</h1>
    <a class="lv-chip" href="#cahiers">${cls?esc(cls)+' · ':''}${L?`cahier de ${L.label} · changer`:'choisis ton niveau'}</a>
    <p class="sky-hint">Psst : l'avion suit ta souris ou ton doigt. Touche le ciel pour un looping.</p></div></section>
  <section class="sec"><h2>À faire aujourd'hui</h2><div class="todo" id="todo">${todoHTML()}</div><div id="defiWrap" class="defi-wrap" hidden><div class="card defi" id="defi"></div></div></section>`;
  if(L){
    renderLevel(L);
    const cr=app.querySelector('.crumb');if(cr)cr.remove();
    app.insertAdjacentHTML('afterbegin',top+'<div class="home-lvl"></div>');
  }else app.innerHTML=top+`<section class="sec"><h2>Choisis ton niveau</h2><div class="lv-pick">${LEVELS.filter(l=>ready(l).length).map(l=>`<button type="button" class="lv-o" data-l="${l.id}" style="--c:${l.hex}"><span>${l.label}</span></button>`).join('')}</div></section>`;
  bindTodo();
  app.querySelectorAll('button.lv-o').forEach(b=>b.onclick=()=>{S.niv=b.dataset.l;save();renderHome()});
  homeSky();
  if(L){if(!flightMap(L)){levelMap(L);scrollPlane()}}
  setTimeout(()=>{const n=S.badges.length;checkBadges();if(S.badges.length!==n)renderHome()},400);
}

/* ---------- choisir son cahier ---------- */
function renderCahiers(){
  app.innerHTML=`<a class="crumb" href="#">Accueil</a><section class="sec" id="cahiers"><svg class="rt-svg" aria-hidden="true"><path class="rt-trail" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round" opacity="0"/><g class="rt-plane"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="none" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.8"/></g></svg><span class="rt-lab" aria-hidden="true"></span><h1>Choisis ton cahier</h1><p class="hint">Celui que tu choisis s'affiche sur ton accueil.</p><div class="cyc"><h3>Collège</h3><span>de la 6e à la 3e</span></div><div class="covers">${LEVELS.filter(L=>L.cycle!=='lycee').map(coverHTML).join('')}</div><div class="cyc"><h3>Lycée</h3><span>seconde et spé maths de première</span></div><div class="covers">${LEVELS.filter(L=>L.cycle==='lycee').map(coverHTML).join('')}</div></section>`;
  app.querySelectorAll('#cahiers a[href^="#niveau-"]').forEach(a=>a.addEventListener('click',()=>{S.niv=a.getAttribute('href').slice(8);save()}));
  homeRoute();
}

/* ---------- Moi ---------- */
function renderMoi(){
  const nb=S.badges.length,cls=cxIn()&&CX.classes&&CX.classes.length?CX.classes.map(c=>c.nom).join(', '):'',on=typeof cxOn==='function'&&cxOn();
  const row=(href,k,t,s)=>`<a class="td" href="${href}"><span class="td-i">${ic(k)}</span><span class="td-t"><b>${t}</b><small>${s}</small></span><span class="td-go" aria-hidden="true">›</span></a>`;
  app.innerHTML=`<section class="sec moi"><h1>Moi</h1><p class="hint">${esc(S.name||'')}${cls?' · '+esc(cls):''} · niveau ${Math.floor(S.xp/100)+1} · ${S.xp} XP</p>
   <div class="todo">${row('#bilan','chart','Mon bilan','mes points forts, ce que je dois revoir')}${row('#m-badges','medal','Mes badges',`${nb} sur ${BADGES.length}`)}
   ${on?row('#classe','group','Ma classe',cxIn()?esc(cls)+' · rejoindre un autre groupe':'rejoindre ma classe avec le code de M. Thyes'):''}
   ${row('#sauvegarde','save','Ma sauvegarde',cxIn()?'enregistrée en ligne':'mon code pour changer d\'appareil')}${row('#m-nom','pen','Mon prénom',esc(S.name||'à choisir'))}${row('#m-contact','mail','Une erreur ? Une idée ?','écrire à M. Thyes')}</div></section>
  <section class="sec" id="m-badges"><h2>Mes badges <small>${nb} / ${BADGES.length}</small></h2><div class="badges">${BADGES.map(b=>{const has=S.badges.includes(b.id);return`<div class="badge ${has?'':'locked'}" style="--bc:${b.c}"><span class="disc" aria-hidden="true">${b.g}</span><b>${b.t}</b><span>${b.d}</span></div>`}).join('')}</div></section>
  ${saveHTML()}
  <section class="sec" id="m-nom"><h2>Mon prénom</h2><form id="nameForm" class="card cx-form"><label>Prénom ou pseudo<input id="nm" maxlength="18" autocomplete="off" value="${esc(S.name||'')}" required></label><button class="btn ghost" type="submit">Enregistrer</button></form></section>
  <section class="card contact" id="m-contact"><div><h2>Une erreur ? Une idée ?</h2><p>Une correction fausse, un exercice mal posé, une idée pour le site : écris-moi, je lis tout.</p></div><div class="cta-row"><a class="btn ghost" href="mailto:kilian.thyes.maths@gmail.com?subject=${encodeURIComponent('[Carreaux] Erreur')}">Signaler une erreur</a><a class="btn ghost" href="mailto:kilian.thyes.maths@gmail.com?subject=${encodeURIComponent('[Carreaux] Idée')}">Proposer une idée</a></div></section>`;
  app.querySelectorAll('.moi a.td[href^="#m-"],.moi a.td[href="#classe"],.moi a.td[href="#sauvegarde"]').forEach(a=>a.onclick=e=>{e.preventDefault();const el=$(a.getAttribute('href'));if(el)el.scrollIntoView({behavior:'smooth'})});
  $('#nameForm').onsubmit=e=>{e.preventDefault();const v=$('#nm').value.trim();if(!v)return;S.name=v;save();renderMe();toast('Prénom enregistré')};
  bindSave();if(typeof cxHome==='function')cxHome();
}

/* ---------- barre du bas (téléphone) ---------- */
function renderBnav(){
  let n=document.getElementById('bnav');if(!n){n=document.createElement('nav');n.id='bnav';n.setAttribute('aria-label','Navigation principale');document.body.appendChild(n);document.body.classList.add('has-bnav')}
  const h=location.hash.slice(1),id=NIV(),cur=!h?'a':/^(niveau|lecon|notion|cours|cahiers|projo)/.test(h)?'c':h==='hangar'?'h':/^(moi|bilan|classe|sauvegarde)$/.test(h)?'m':'';
  if(/^prof/.test(h)||(!S.name&&!cxIn()&&!h)){n.hidden=true;return}n.hidden=false;
  n.innerHTML=[['a','#','home','Accueil'],['c',id?'#niveau-'+id:'#cahiers','grid','Chapitres'],['h','#hangar','plane','Hangar'],['m','#moi','me','Moi']].map(([k,href,i,t])=>`<a href="${href}" class="${cur===k?'on':''}" ${cur===k?'aria-current="page"':''}>${ic(i)}<span>${t}</span></a>`).join('');
}

/* ---------- l'avion de l'accueil ---------- */
function homeSky(){const box=$('#heroSky');if(!box)return;const svg=box.querySelector('svg'),T=box.querySelector('.hs-trail'),G=box.querySelector('.hs-plane');
 let W=1,H=1;const size=()=>{const r=box.getBoundingClientRect();W=r.width;H=r.height;svg.setAttribute('viewBox',`0 0 ${W} ${H}`)};size();
 const sc=()=>W<700?.42:.58,tr=(x,y,a)=>G.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${sc()}) translate(-40 -20)`);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){tr(W*.62,H*.18,-16);return}
 let p={x:-70,y:H*.62},v={x:160,y:-55},pts=[],tgt=null,tT=0,loop=0,t=0,last=0;
 const onMove=e=>{const r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(y>=-40&&y<=r.height+120){tgt={x:Math.max(20,Math.min(r.width-20,x)),y:Math.max(20,Math.min(r.height-20,y))};tT=performance.now()}};
 const onDown=e=>{if(e.target.closest('a,button,input,select,form,label,.card'))return;const r=box.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom)return;onMove(e);if(loop<=0){loop=1.15;if(!S.badges.includes('pilote'))setTimeout(()=>unlock('pilote'),1200)}};
 const onTouch=e=>{const t=e.touches&&e.touches[0];if(t)onMove(t)};addEventListener('pointermove',onMove,{passive:true});addEventListener('touchmove',onTouch,{passive:true});addEventListener('pointerdown',onDown,{passive:true});addEventListener('resize',size);
 function fr(ts){if(!document.body.contains(box)){removeEventListener('pointermove',onMove);removeEventListener('touchmove',onTouch);removeEventListener('pointerdown',onDown);removeEventListener('resize',size);return}
  const dt=Math.min(.05,last?(ts-last)/1000:.016);last=ts;t+=dt;const S=W<700?115:165,chase=tgt&&ts-tT<2600;
  if(loop>0){const w=-2*Math.PI/1.15*dt,c=Math.cos(w),s=Math.sin(w);v={x:v.x*c-v.y*s,y:v.x*s+v.y*c};loop-=dt}
  else{const g=chase?tgt:{x:W*(.5+.43*Math.sin(t*.2)),y:H*(.48+.36*Math.sin(t*.31+1))},dx=g.x-p.x,dy=g.y-p.y,d=Math.hypot(dx,dy)||1,k=chase?2.6:1.1;
   v.x+=(dx/d*S-v.x)*k*dt;v.y+=(dy/d*S-v.y)*k*dt;const n=Math.hypot(v.x,v.y)||1;v.x=v.x/n*S;v.y=v.y/n*S}
  p.x+=v.x*dt;p.y+=v.y*dt;
  const L=pts[pts.length-1];if(!L||Math.hypot(p.x-L[0],p.y-L[1])>5){pts.push([p.x,p.y]);if(pts.length>90)pts.shift()}
  T.setAttribute('d',pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(''));
  tr(p.x,p.y,Math.atan2(v.y,v.x)*180/Math.PI);requestAnimationFrame(fr)}
 requestAnimationFrame(fr)}
function homeRoute(){const sec=$('#cahiers');if(!sec)return;const svg=sec.querySelector('.rt-svg'),T=svg.querySelector('.rt-trail'),G=svg.querySelector('.rt-plane'),lab=sec.querySelector('.rt-lab'),covers=[...sec.querySelectorAll('.cover')];if(!covers.length)return;
 const home=S.lastL||'6e',spot=c=>{const a=sec.getBoundingClientRect(),b=c.getBoundingClientRect();return{x:b.right-a.left-34,y:b.top-a.top+26}};
 let cur=covers.find(c=>c.dataset.l===home)||covers[0],P=spot(cur),anim=0;const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 lab.textContent=S.lastL?'Tu es ici':'Choisis ta destination';
 const place=(q,a=-14)=>G.setAttribute('transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(.42) translate(-40 -20)`);
 const showLab=()=>{lab.style.opacity=cur.dataset.l===home?1:0;lab.style.transform=`translate(${P.x-118}px,${P.y-40}px) rotate(-4deg)`};
 const size=()=>{const a=sec.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${a.width} ${a.height}`);svg.setAttribute('width',a.width);svg.setAttribute('height',a.height);if(!anim){P=spot(cur);place(P);showLab()}};
 const bz=(a,c,b,t)=>({x:(1-t)*(1-t)*a.x+2*(1-t)*t*c.x+t*t*b.x,y:(1-t)*(1-t)*a.y+2*(1-t)*t*c.y+t*t*b.y});
 function fly(c){if(c===cur)return;const A=P,B=spot(c),C={x:(A.x+B.x)/2,y:Math.min(A.y,B.y)-80};cur=c;lab.style.opacity=0;cancelAnimationFrame(anim);
  if(red){P=B;place(B);showLab();return}
  const t0=performance.now(),D=Math.min(950,450+Math.hypot(B.x-A.x,B.y-A.y));
  const step=ts=>{const u=Math.min(1,(ts-t0)/D),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,q=bz(A,C,B,e),q2=bz(A,C,B,Math.min(1,e+.02)),ang=u<1?Math.atan2(q2.y-q.y,q2.x-q.x)*180/Math.PI:-14;
   P=q;place(q,u>.92?ang+(-14-ang)*(u-.92)/.08:ang);let d='';for(let k=0;k<=28;k++){const w=bz(A,C,B,e*k/28);d+=(k?'L':'M')+w.x.toFixed(1)+' '+w.y.toFixed(1)}
   T.setAttribute('d',d);T.setAttribute('opacity',(.5*(1-Math.max(0,u-.55)/.45)).toFixed(2));
   if(u<1)anim=requestAnimationFrame(step);else{anim=0;P=B;place(B);showLab()}};anim=requestAnimationFrame(step)}
 covers.forEach(c=>{c.addEventListener('mouseenter',()=>fly(c));c.addEventListener('focus',()=>fly(c))});
 sec.addEventListener('mouseleave',()=>{const h=covers.find(c=>c.dataset.l===home)||covers[0];fly(h)});
 size();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(size)).observe(sec);addEventListener('load',size)}

/* ---------- l'avion qui fête les réussites ---------- */
function fxFly(kind){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;let fx=$('#fxSky');
 if(!fx){document.body.insertAdjacentHTML('beforeend',`<svg id="fxSky" aria-hidden="true"><path class="fx-route" fill="none" stroke="none"/><path class="fx-trail" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="2 8" stroke-linecap="round"/><g class="fx-plane"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="none" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.4"/></g></svg>`);fx=$('#fxSky')}
 const W=innerWidth,H=innerHeight,R=fx.querySelector('.fx-route'),T=fx.querySelector('.fx-trail'),G=fx.querySelector('.fx-plane');fx.setAttribute('viewBox',`0 0 ${W} ${H}`);
 let d,D,sc;
 if(kind==='star'){const cx=W/2,cy=H*.42,r=Math.min(W,H)*.24,P=[0,2,4,1,3,0].map(k=>{const a=-Math.PI/2+k*2*Math.PI/5;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]});
  d=`M${-60} ${cy+r} C${W*.15} ${cy+r} ${P[0][0]-r} ${P[0][1]+r*.4} ${P[0][0]} ${P[0][1]}`+P.slice(1).map(q=>` L${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('')+` C${cx+r*.6} ${cy-r*1.6} ${W*.85} ${cy-r*1.2} ${W+80} ${cy-r*1.4}`;D=3000;sc=W<600?.5:.62}
 else{const y=H*(W<600?.22:.3),cx=W*.5,L=W<600?34:46;d=`M-60 ${y+30} C${W*.2} ${y+30} ${W*.3} ${y} ${cx} ${y} C${cx+L*1.4} ${y} ${cx+L*1.4} ${y-2*L} ${cx} ${y-2*L} C${cx-L*1.4} ${y-2*L} ${cx-L*1.4} ${y} ${cx} ${y} C${W*.7} ${y} ${W*.8} ${y-40} ${W+60} ${y-70}`;D=1700;sc=W<600?.42:.5}
 R.setAttribute('d',d);const TB=PTAB(R,2),len=TB.len,t0=performance.now();fx.style.opacity=1;fx.classList.add('on');cancelAnimationFrame(fx._a);
 const step=ts=>{const u=Math.min(1,(ts-t0)/D),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,l=len*e,p=PAT(TB,l),q=PAT(TB,Math.min(len,l+2)),a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
  G.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${sc}) translate(-40 -20)`);
  T.setAttribute('d',PTRAIL(TB,0,l-10,Math.max(4,len/220)));
  if(u<1)fx._a=requestAnimationFrame(step);else{fx.style.opacity=0;setTimeout(()=>{if(fx.style.opacity==='0')fx.classList.remove('on')},900)}};fx._a=requestAnimationFrame(step)}
/* ---------- carte de voyage d'un cahier ---------- */

/* ---- carte de vol : chaque cahier en carte de navigation ---- */
const FVCOL={"3e-1":"#5363C6","3e-2":"#B842D7","3e-3":"#3A92DF","3e-4":"#DF3F3B","3e-5":"#3ADFCE","3e-6":"#59C05D","3e-7":"#DF963A","3e-8":"#774ECA","3e-9":"#DF3A76","3e-10":"#3ACDDF","3e-11":"#8EC157","3e-12":"#DF613A","3e-13":"#44D4C7","3e-14":"#599FC0","1re-1":"#E83838","1re-10":"#E8307D","1re-11":"#D84848","1re-12":"#46D3C1","1re-2":"#2E93EA","1re-3":"#5363C6","1re-4":"#26F2D9","1re-5":"#59C059","1re-6":"#F85E20","1re-7":"#B046D3","1re-8":"#6E4FC9","1re-9":"#22D3F6","2de-1":"#2E93EA","2de-10":"#6E4FC9","2de-11":"#22D3F6","2de-12":"#E8307D","2de-13":"#D94040","2de-14":"#E83838","2de-15":"#46D3C1","2de-2":"#B046D3","2de-3":"#F85E20","2de-4":"#59C059","2de-5":"#E83838","2de-6":"#26F2D9","2de-7":"#5363C6","2de-8":"#85C059","2de-9":"#F99320","4e-1":"#9459C0","4e-10":"#408CD9","4e-11":"#E63274","4e-12":"#F8BB20","4e-13":"#E868A8","4e-14":"#E83838","4e-2":"#49CF96","4e-3":"#E85858","4e-4":"#3F6DD9","4e-5":"#F8A848","4e-6":"#B8B8B4","4e-7":"#C05959","4e-8":"#38E8E8","4e-9":"#ABC94F","5e-1":"#3F6DD9","5e-10":"#E63274","5e-11":"#F8BB20","5e-12":"#D94848","5e-13":"#E868A8","5e-14":"#C27F5E","5e-15":"#5868C8","5e-2":"#9459C0","5e-3":"#49CF96","5e-4":"#E85858","5e-5":"#F8A848","5e-6":"#C05959","5e-7":"#38E8E8","5e-8":"#ABC94F","5e-9":"#408CD9","6e-1":"#3DCDDC","6e-10":"#B674E7","6e-11":"#F8A848","6e-12":"#97C059","6e-13":"#F86363","6e-14":"#5959C0","6e-2":"#59C0C0","6e-3":"#C653AF","6e-4":"#F7BA21","6e-5":"#3CDDAF","6e-6":"#4BCD68","6e-7":"#E23670","6e-8":"#4868E8","6e-9":"#C08259"};
function chCol(L,c){const n=CN[L.id]&&CN[L.id][c.id];return(n&&FVCOL[L.id+'-'+n])||L.hex}
function fvRand(seed){let x=hashStr(seed)>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return((x>>>0)%10000)/10000}}
function fvBlob(r,cx,cy,R){const n=13,ps=[];for(let k=0;k<n;k++){const a=2*Math.PI*k/n,rr=R*(1+(r()-.5)*.42);ps.push([cx+rr*Math.cos(a),cy+rr*.72*Math.sin(a)])}
  let d=`M${ps[0][0].toFixed(0)} ${ps[0][1].toFixed(0)}`;for(let i=1;i<=n;i++){const p0=ps[(i-1)%n],p1=ps[i%n],p2=ps[(i+1)%n],pm=ps[(i-2+n)%n];d+=` C${(p0[0]+(p1[0]-pm[0])/6).toFixed(0)} ${(p0[1]+(p1[1]-pm[1])/6).toFixed(0)} ${(p1[0]-(p2[0]-p0[0])/6).toFixed(0)} ${(p1[1]-(p2[1]-p0[1])/6).toFixed(0)} ${p1[0].toFixed(0)} ${p1[1].toFixed(0)}`}return d+'Z'}
function fvCurve(p){if(p.length<2)return'';let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(0)} ${(b[1]+(c[1]-a[1])/6).toFixed(0)} ${(c[0]-(e[0]-b[0])/6).toFixed(0)} ${(c[1]-(e[1]-b[1])/6).toFixed(0)} ${c[0].toFixed(0)} ${c[1].toFixed(0)}`}return d}
function flightMap(L){
  const ol=app.querySelector('.chaps.map');if(!ol)return false;let mode='carte';try{mode=localStorage.getItem('carreaux-vue')||'carte'}catch(e){}
  const sw=document.createElement('div');sw.className='vue-sw';sw.setAttribute('role','group');sw.setAttribute('aria-label','Affichage des chapitres');
  sw.innerHTML=`<button type="button" data-v="carte" aria-pressed="${mode==='carte'}">Carte de vol</button><button type="button" data-v="liste" aria-pressed="${mode!=='carte'}">Liste</button>`;
  ol.before(sw);sw.onclick=e=>{const v=e.target.dataset.v;if(!v||v===mode)return;try{localStorage.setItem('carreaux-vue',v)}catch(_){}const y=scrollY;route();scrollTo(0,y)};
  if(mode!=='carte')return false;
  const ns=app.querySelector('.next-stop');if(ns)ns.remove();
  const ch=L.chapters.map((c,i)=>{const b=S.best[L.id+'/'+c.id]||0,play=!!c.gen,cours=!play&&hasCours(L,c),mx=play?maxP(c):0;
    return{c,i,b,mx,play,full:play&&b>=mx,href:play?`#lecon-${L.id}-${c.id}`:cours?`#cours-${L.id}-${c.id}`:'',col:chCol(L,c)}});
  let cur=ch.findIndex(x=>x.play&&x.b===0);if(cur<0)cur=ch.findIndex(x=>x.play&&!x.full);if(cur<0)cur=-1;
  const pl=ch.filter(x=>x.play),nFull=pl.filter(x=>x.full).length,got=pl.reduce((a,x)=>a+Math.min(x.b,x.mx),0),mxA=pl.reduce((a,x)=>a+x.mx,0),C=ch[cur];
  const wrap=document.createElement('section');wrap.className='fv';wrap.style.setProperty('--c',L.hex);
  wrap.innerHTML=`<div class="fv-map"><svg class="fv-svg" aria-hidden="true"></svg><div class="fv-labs"></div></div>
  <aside class="fv-log"><div class="fv-lh"><h2>Journal de bord</h2><span>vol n° ${L.label}</span></div>${S.name?`<p class="fv-s" style="margin:-6px 0 0">Pilote : ${esc(S.name)}${TTL()?', '+esc(TTL()):''}</p>`:''}
  ${C?`<div class="fv-sec"><span class="fv-k">Prochaine escale</span><a class="fv-next" href="${C.href}">${C.c.title}</a><span class="fv-s">Escale ${C.i+1} sur ${ch.length}, ${C.b?`palier ${PAL[Math.min(4,C.b+1)].nm} à valider`:'pas encore commencée'}</span></div>`:`<div class="fv-sec"><span class="fv-k">Voyage terminé</span><span class="fv-next">Toutes les escales sont validées. Bravo !</span></div>`}
  <div class="fv-nums"><div><b>${nFull}</b><i> / ${pl.length}</i><span>escale${nFull>1?'s':''} validée${nFull>1?'s':''}</span></div><div><b>${got}</b><i> / ${mxA}</i><span>paliers ★</span></div></div>
  ${C?`<a class="btn fv-go" href="${C.href}">${C.b||cur>0?'Reprendre le vol':'Décoller'}</a>`:''}
  <div class="fv-leg"><span class="fv-k">Légende</span>
  <span><svg width="18" height="18" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="var(--ink)"/></svg>Escale validée, tous les paliers</span>
  <span><svg width="18" height="18" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M9 3 A6 6 0 0 1 9 15Z" fill="var(--ink)"/></svg>Escale commencée</span>
  <span><svg width="18" height="18" aria-hidden="true"><path d="M9 3 L15 9 L9 15 L3 9Z" fill="none" stroke="var(--soft)" stroke-width="1.3"/></svg>Escale pas encore survolée</span>
  <span><svg width="18" height="18" aria-hidden="true"><circle cx="4" cy="9" r="3" style="fill:${ch[0].col}"/><circle cx="10" cy="9" r="3" style="fill:${(ch[1]||ch[0]).col}"/><circle cx="16" cy="9" r="3" style="fill:${(ch[2]||ch[0]).col}"/></svg>Couleur du cours du chapitre</span>
  <span><svg width="26" height="10" aria-hidden="true"><line x1="2" y1="5" x2="24" y2="5" style="stroke:var(--c)" stroke-width="2.4" stroke-dasharray="1 6" stroke-linecap="round"/></svg>Trajet déjà parcouru</span></div></aside>`;
  ol.replaceWith(wrap);
  const map=wrap.querySelector('.fv-map'),svg=wrap.querySelector('.fv-svg'),labs=wrap.querySelector('.fv-labs');let P=[],PA=[0,0,0];
  const fvPos=()=>{const v=S.fvLast&&S.fvLast[L.id];return v>=0&&v<ch.length?v:cur},fvTr=a=>`translate(${a[0].toFixed(1)} ${a[1].toFixed(1)}) rotate(${a[2].toFixed(1)})`;
  const lay=()=>{if(!wrap.isConnected)return;const W=map.clientWidth,sm=W<620,r=fvRand('fv'+L.id),pts=[];let H;
    if(sm){ch.forEach((x,i)=>pts.push([i%2?84:40,64+i*96]));H=64+ch.length*96}
    else{const cols=[.17,.5,.83],rh=200;ch.forEach((x,i)=>{const row=Math.floor(i/3),k=i%3,c=row%2?2-k:k;pts.push([Math.round(W*(cols[c]+(r()-.5)*.06)),Math.round(130+row*rh+(r()-.5)*44)])});H=130+Math.ceil(ch.length/3)*200-30}
    map.style.height=H+'px';svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    let g='';const nb=Math.max(2,Math.ceil(ch.length/4));for(let b=0;b<nb;b++){const cx=W*(.15+r()*.7),cy=H*(b+.5)/nb,R=(sm?130:Math.min(260,W*.24))*(.7+r()*.5);for(let k=1;k<=4;k++)g+=`<path d="${fvBlob(r,cx,cy,R*k/4)}"/>`}
    const st=Math.round(sm?97:120);let grat='';for(let x=st;x<W;x+=st)grat+=`<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`;for(let y=st;y<H;y+=st)grat+=`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    const upto=cur<0?pts.length-1:cur;let wp='';
    ch.forEach((x,i)=>{const [px,py]=pts[i],c=x.col;
      wp+=x.full?`<circle cx="${px}" cy="${py}" r="9" style="fill:${c}" stroke="var(--paper)" stroke-width="2"/><circle cx="${px}" cy="${py}" r="13.5" fill="none" style="stroke:${c}" stroke-width="1.4"/>`
      :x.b>0?`<circle cx="${px}" cy="${py}" r="9" fill="var(--paper)" style="stroke:${c}" stroke-width="2"/><path d="M${px} ${py-9} A9 9 0 0 1 ${px} ${py+9} Z" style="fill:${c}"/>`
      :i===cur?`<circle cx="${px}" cy="${py}" r="9" fill="var(--paper)" style="stroke:${c}" stroke-width="2.2"/><circle cx="${px}" cy="${py}" r="3.2" style="fill:${c}"/><circle class="fv-pulse" cx="${px}" cy="${py}" r="20" fill="none" style="stroke:${c}" stroke-opacity=".6" stroke-dasharray="2 4"/>`
      :`<path d="M${px} ${py-9} L${px+9} ${py} L${px} ${py+9} L${px-9} ${py} Z" fill="var(--paper)" stroke="var(--soft)" stroke-width="1.4" ${x.play?'':'stroke-dasharray="2 2"'}/><circle cx="${px}" cy="${py}" r="3.2" style="fill:${c}" ${x.play?'':'opacity=".45"'}/>`});
    P=pts;const pk=fvPos();let plane='';if(pk>=0){const a=pts[pk],b=pts[pk+1]||[a[0]+40,a[1]+30],ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;PA=[a[0],a[1]-26,ang];plane=`<g class="fv-plane" transform="${fvTr(PA)}"><g transform="scale(.42) translate(-40 -20)"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="var(--paper)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${XMAS?'<path d="M40 6 L54 9 L52 -8 Z" fill="#D23C3C"/><circle cx="52" cy="-8" r="3" fill="#fff"/>':''}</g></g>`}
    const cx=W-(sm?40:62),cy=sm?40:62,R=sm?22:30;
    svg.innerHTML=`<g class="fv-rel">${g}</g><g class="fv-grat">${grat}</g><path class="fv-all" d="${fvCurve(pts)}"/>${upto>0?`<path class="fv-halo" d="${fvCurve(pts.slice(0,upto+1))}"/><path class="fv-done" d="${fvCurve(pts.slice(0,upto+1))}"/>`:''}${wp}${plane}
      <g class="fv-rose" transform="translate(${cx} ${cy})"><circle r="${R}"/><circle r="${R*.62}" stroke-dasharray="1 3"/><path d="M0 ${-R-8} L${R*.16} 0 L0 ${R+8} L${-R*.16} 0Z M${-R-8} 0 L0 ${R*.16} L${R+8} 0 L0 ${-R*.16}Z"/></g><text x="${cx}" y="${cy-R-12}" class="fv-n">N</text>`;
    labs.innerHTML=ch.map((x,i)=>{const [px,py]=pts[i],stt=x.full?'validée':x.b>0?'en cours':i===cur?'prochaine escale':x.play?'':x.href?'cours seulement':'bientôt',
      stars=x.play?'★'.repeat(Math.min(x.b,x.mx))+'☆'.repeat(Math.max(0,x.mx-x.b)):'',tag=x.href?'a':'div',
      pos=sm?`left:${px+24}px;top:${py-16}px;max-width:${W-px-34}px`:`left:${px}px;top:${py+18}px;transform:translateX(-50%);text-align:center;align-items:center`;
      return(x.full?`<span class="fv-stamp" style="left:${Math.max(6,px-50)}px;top:${Math.max(6,py-58)}px">VALIDÉE</span>`:'')+`<${tag} class="fv-l${x.b>0||i===cur?' on':''}${x.play?'':' off'}" ${x.href?`href="${x.href}"`:''} style="${pos}"><span class="fv-e">Escale ${i+1}${stt?' · '+stt:''}</span><span class="fv-t">${x.c.title}</span>${stars?`<span class="fv-st${x.b?' got':''}" aria-label="${x.b} palier${x.b>1?'s':''} sur ${x.mx}">${stars}</span>`:''}</${tag}>`}).join('');
  };
  labs.addEventListener('click',e=>{const a=e.target.closest('a.fv-l');if(!a||e.metaKey||e.ctrlKey)return;const i=[...labs.querySelectorAll('.fv-l')].indexOf(a),G=svg.querySelector('.fv-plane');if(i<0)return;
   try{S.fvLast=S.fvLast||{};S.fvLast[L.id]=i;save()}catch(_){}
   if(!G||!P[i]||matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();
   const A=PA.slice(),B=[P[i][0],P[i][1]-26],d=Math.hypot(B[0]-A[0],B[1]-A[1]),ang=d<2?A[2]:Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI,T=Math.min(900,350+d*.9),t0=performance.now();
   let da=((ang-A[2]+540)%360)-180;
   const step=t=>{const k=Math.min(1,(t-t0)/T),q=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,lift=Math.sin(Math.PI*q)*Math.min(60,d*.25);
    G.setAttribute('transform',fvTr([A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q-lift,A[2]+da*Math.min(1,k*3)]));
    if(k<1)requestAnimationFrame(step);else setTimeout(()=>{location.hash=a.getAttribute('href')},120)};requestAnimationFrame(step)});
  let lw=0;const ro=new ResizeObserver(()=>{if(!wrap.isConnected)return ro.disconnect();const w=map.clientWidth;if(w!==lw){lw=w;lay()}});ro.observe(map);lay();lw=map.clientWidth;return true;
}
function nextStop(L){const rc=ready(L),nx=rc.find(c=>!(S.best[L.id+'/'+c.id]>0))||rc.find(c=>(S.best[L.id+'/'+c.id]||0)<maxP(c));
 if(!rc.length)return'';if(!nx)return`<p class="next-stop">Tous les chapitres sont validés au maximum : voyage terminé, bravo !</p>`;
 const i=L.chapters.indexOf(nx)+1,b=S.best[L.id+'/'+nx.id]||0;return`<a class="next-stop" href="#lecon-${L.id}-${nx.id}" style="--c:${L.hex}"><span class="ns-k">Prochaine escale</span><span class="ns-t">Chapitre ${i} : ${nx.title}</span><span class="ns-p">${b?`Palier ${PAL[Math.min(4,b+1)].nm} à valider`:'Pas encore commencé'}</span></a>`}
function levelMap(L){const ol=$('.chaps.map');if(!ol)return;const svg=ol.querySelector('.map-svg'),A=svg.querySelector('.mp-all'),Dn=svg.querySelector('.mp-done'),dots=svg.querySelector('.mp-dots'),G=svg.querySelector('.mp-plane');
 const lis=[...ol.querySelectorAll('li')],rc=ready(L),nx=rc.find(c=>!(S.best[L.id+'/'+c.id]>0))||rc.find(c=>(S.best[L.id+'/'+c.id]||0)<maxP(c)),ni=nx?L.chapters.indexOf(nx):-1;let anim=0;
 function draw(first){const a=ol.getBoundingClientRect();svg.setAttribute('width',a.width);svg.setAttribute('height',a.height);svg.setAttribute('viewBox',`0 0 ${a.width} ${a.height}`);
  const P=lis.map((li,i)=>{const b=li.getBoundingClientRect();return[i%2?20:10,b.top-a.top+b.height/2]});if(!P.length)return;
  const seg=(i)=>{const [x0,y0]=P[i],[x1,y1]=P[i+1],m=(y1-y0)/2;return` C${x0} ${(y0+m).toFixed(1)} ${x1} ${(y1-m).toFixed(1)} ${x1} ${y1.toFixed(1)}`};
  let all=`M${P[0][0]} ${P[0][1].toFixed(1)}`;for(let i=0;i<P.length-1;i++)all+=seg(i);A.setAttribute('d',all);
  const last=ni>=0?ni:P.length-1;let dn=`M${P[0][0]} ${P[0][1].toFixed(1)}`;for(let i=0;i<last;i++)dn+=seg(i);Dn.setAttribute('d',last>0?dn:'');
  dots.innerHTML=lis.map((li,i)=>i===ni?'':li.dataset.st==='done'?`<circle cx="${P[i][0]}" cy="${P[i][1]}" r="5" fill="var(--c)"/>`:`<circle cx="${P[i][0]}" cy="${P[i][1]}" r="4.5" fill="var(--paper)" stroke="${li.dataset.st==='soon'?'var(--rule)':'var(--soft)'}" stroke-width="1.4"/>`).join('');
  if(ni<0){G.style.display='none';return}
  const to=P[ni],pl=(x,y,ang)=>G.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(.36) translate(-40 -20)`);
  if(!first||ni===0||matchMedia('(prefers-reduced-motion:reduce)').matches){pl(to[0],to[1],90);return}
  const fromI=ni-1,tmp=document.createElementNS('http://www.w3.org/2000/svg','path');tmp.setAttribute('d',`M${P[fromI][0]} ${P[fromI][1]}`+seg(fromI));svg.appendChild(tmp);const len=tmp.getTotalLength(),t0=performance.now()+250;
  const step=ts=>{const u=Math.max(0,Math.min(1,(ts-t0)/900)),e=1-Math.pow(1-u,3),p=tmp.getPointAtLength(len*e),q=tmp.getPointAtLength(Math.min(len,len*e+2)),ang=u<1?Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI:90;pl(p.x,p.y,ang);if(u<1)anim=requestAnimationFrame(step);else{anim=0;tmp.remove()}};anim=requestAnimationFrame(step)}
 draw(true);if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(!document.body.contains(ol)){ro.disconnect();return}if(!anim)draw(false)});ro.observe(ol)}}

/* téléchargement des PDF via la capacité « downloads » */
let DLNS;const getDL=async()=>{if(DLNS!==undefined)return DLNS;try{DLNS=(window.claude&&claude.use)?await claude.use('downloads'):null}catch(e){DLNS=null}return DLNS};
setTimeout(()=>{getDL()},800);
document.addEventListener('click',async e=>{const a=e.target.closest&&e.target.closest('a[data-pdf]');if(!a)return;if(!(window.claude&&claude.use))return;e.preventDefault();
 const ns=await Promise.race([getDL(),new Promise(r=>setTimeout(()=>r(null),2500))]);if(!ns){const w=window.open(a.href,'_blank');if(!w)location.href=a.href;return}
 try{toast('Préparation du PDF…');const r=await fetch(a.getAttribute('href'));if(!r.ok)throw{code:'fetch'};const blob=await r.blob();
  const fn=a.dataset.pdf.replace(/[\/\\:*?"<>|]/g,'-');await ns.save({filename:fn,data:blob});toast('PDF enregistré')}
 catch(err){const c=err&&err.code;toast(c==='declined'?'Téléchargement annulé':c==='host_unavailable'?'Ouvre le site dans un navigateur pour télécharger le PDF':c==='rate_limited'?'Une fenêtre est déjà ouverte, réessaie dans un instant':'Le PDF n\'a pas pu être téléchargé ici')}},true);

/* ---------- Espace prof : mot de passe + suivi de classe ---------- */
const PROF_H=1027348691,profOk=()=>{try{return localStorage.getItem('carreaux_prof')==='1'}catch(e){return!!window._profOk}};
const profTabs=on=>`<div class="c-seg prof-tabs"><a href="#prof" class="${on==='fiches'?'on':''}">Fiches d'exercices</a>${typeof cxOn==='function'&&cxOn()?`<a href="#prof-suivi" class="${on==='suivi'?'on':''}">Classes en ligne</a>`:''}<a href="#prof-classe" class="${on==='classe'?'on':''}">Suivi par codes</a><a href="#prof-eval" class="${on==='eval'?'on':''}">Évaluations</a><a href="#prof-diapos" class="${on==='diapos'?'on':''}">Diaporamas</a><a href="#projo" class="${on==='projo'?'on':''}">Projection</a></div>`;
function profLock(next){app.innerHTML=`<a class="crumb" href="#">Accueil</a><section class="card prof-ui" style="max-width:520px"><h1>Espace prof</h1><p class="hint">Cet espace est réservé à M. Thyes : il contient les corrigés des fiches.</p>
 <form id="pfLock" class="restore"><label for="pfPw">Mot de passe</label><div class="row"><input id="pfPw" type="password" autocomplete="current-password"><button class="btn" type="submit">Entrer</button></div><p class="err" id="pfErr"></p></form></section>`;
 $('#pfLock').onsubmit=e=>{e.preventDefault();if(hashStr('carreaux|'+$('#pfPw').value.trim().toLowerCase())===PROF_H){try{localStorage.setItem('carreaux_prof','1')}catch(e){window._profOk=1}next()}else{$('#pfErr').textContent='Mot de passe incorrect.';$('#pfPw').select()}};$('#pfPw').focus()}
/* diaporamas de cours : cours/diapos/<niveau>-<n°>.json, lus par cours/diapos/index.html (réservés au mode prof) */
const DIAPOS={'6e':[['Nombres entiers','Ishango, Uruk, Machu Picchu, Xi’an'],['Nombres décimaux','Samarcande, Bruges, Gwalior, Athènes, Dunkerque'],['Opérations','Tombouctou, Thèbes, Bagdad, Rouen'],['Division','Alexandrie, Chichén Itzá, Méroé, Potosí, Saint-Pétersbourg'],['Fractions','Fès, Crémone, Tenochtitlan, Groenland, Éléphantine'],['Droites, segments, cercles','Nazca, Mostar, Fujian'],['Perpendiculaires et parallèles','Mohenjo-daro, Timgad, Andrézieux, Corinthe'],['Angles','Jaipur, Dahchour, Île de Hven, Île de Pâques'],['Triangles et quadrilatères','Salar d’Uyuni, Grandes Plaines, Göbekli Tepe, Pays ndébélé'],['Symétrie axiale','Kyoto, Michoacán, Vaux-le-Vicomte, Hokkaidō, Îles Diomède'],['Périmètres et aires','Carthage, Banaue'],['Solides et volumes','Shibam, Constantinople'],['Proportionnalité','Zanzibar, La Ciotat, Allée des baobabs, Babylone'],['Tableaux et diagrammes','Ellis Island, Patagonie, Svalbard']],'5e':[['Priorités et divisibilité','Ur, Kourou, Lavaux, Persépolis, Guérande'],['Les nombres relatifs','Oïmiakon, La mer Morte, Greenwich, La vallée de la Mort, La baie de Fundy, Spearfish'],['Les fractions','Naples, Château-d’Œx, Le lac Titicaca, Le lac Baïkal'],['Carrés et cubes','Teotihuacan, Bruxelles, Budapest, Délos'],['Calcul littéral et équations','Fontenay-le-Comte, L’Aconcagua, Bran, Karakorum, Darjeeling, Khiva'],['Angles et parallélisme','Cordouan, L’Oural, Cyrène, Carnac'],['Les triangles','Les Bermudes, Le Cervin, La Laponie, Siwa, Mascate'],['Les parallélogrammes','Madrid, Roberval, Les îles Féroé, La Bavière, Luoping'],['La symétrie centrale','Milford Sound, Hama, Atrani, Altenbourg, Kinderdijk'],['Solides et volumes','Berne, Valréas, Meteor Crater, Bandiagara, Le Gouffre d’Enfer'],['La proportionnalité','Almaty, Vienne, Bonneville, Saint-Dié'],['En fonction de…','Cannes, Barcelone, Descartes, L’Atacama'],['Les statistiques','Olympie, Istanbul, Cherrapunji'],['Les probabilités','Shahr-e Sokhteh, Gênes, Hald'],['Pensée informatique','Turin, Bletchley Park, Sanlúcar']],'4e':[['Les Nombres relatifs','Antarctique, Fosse des Mariannes, Népal, Tokyo'],['Les Fractions','Le Caire, Agra, Uluru, Islande'],['Les Puissances','Agra, Mont Fuji, Syracuse, Grande Barrière, New York, La Lune'],['L\'Arithmétique','Londres, Appalaches, Göttingen, Pays-Bas'],['Les Expressions littérales','New York, Cap Canaveral, Grand Canyon, San Francisco, Hawaï'],['Les Équations','Pont d’Arc, Chamonix, Huelgoat, Mont-Saint-Michel, Provence'],['Angles et parallélisme','Le stade, Les rails, Les crassiers'],['Le Théorème de Pythagore','Samos, Crotone, Rome, Venise, Pise'],['Le Théorème de Thalès','Milet, Gizeh, Marseille, Le Pilat'],['Translations et rotations','Grenade, La Mancha, Lisbonne'],['Pyramides et cônes','Paris, Auvergne, Cappadoce'],['La Proportionnalité','Sahara, Népal, Grande Barrière, Hong Kong, Australie, Mont Fuji'],['Les Statistiques','Londres, Stonehenge, Édimbourg, Loch Ness, Chaussée des Géants'],['Les Probabilités','Les crassiers, La vogue, Le Pilat, Châteaucreux']]};
function renderProfDiapos(){if(!profOk())return profLock(renderProfDiapos);
 app.innerHTML=`<a class="crumb" href="#">Accueil</a>${profTabs('diapos')}<section class="prof-ui card"><h1>Diaporamas de cours</h1>
 <p class="hint">Un clic ou la flèche → fait avancer. F : plein écran. B : écran noir. Les élèves ne voient pas cette page, seulement les chapitres marqués « ouvert aux élèves », sur la page du chapitre.</p>
 ${Object.entries(DIAPOS).map(([n,l])=>`<h2 class="h2s">${n.replace('e','ème')}</h2><ol class="dpo">${l.map(([t,v],k)=>`<li><a href="cours/diapos/?d=${n}-${k+1}"><b>${k+1}. ${t}</b><small>${v}${DIAPOS_ELEVES[n+'-'+(k+1)]?' · <strong>ouvert aux élèves</strong>'+(DIAPOS_ELEVES[n+'-'+(k+1)].escales?' (début du chapitre)':''):''}</small></a></li>`).join('')}</ol>`).join('')}</section>`}
function renderProf(){if(!profOk())return profLock(renderProf);renderProfFiches()}
function parseCodes(txt){const out=[],seen={};txt.split(/\n+/).map(l=>l.trim()).filter(Boolean).forEach(line=>{const t=line.split(/\s+/);let c=null;
  for(let k=t.length;k>=1&&!c;k--){c=readCode(t.slice(t.length-k).join(''))}
  if(!c){out.push({bad:line});return}const key=(c.name||'?').toLowerCase();if(seen[key]!==undefined){const o=out[seen[key]];if(c.xp>o.xp)out[seen[key]]=c;return}seen[key]=out.length;out.push(c)});return out}
function renderProfClasse(){if(!profOk())return profLock(renderProfClasse);
 let saved='';try{saved=localStorage.getItem('carreaux_classe')||''}catch(e){}
 app.innerHTML=`<a class="crumb" href="#">Accueil</a>${profTabs('classe')}<section class="prof-ui card"><h1>Suivi de classe</h1>
 <p class="hint">Demande à tes élèves leur code de sauvegarde (en bas de l'accueil), par exemple sur le Digipad. Colle-les ici, un par ligne, avec ou sans le prénom devant. Rien n'est envoyé : tout reste sur cet appareil.</p>
 <textarea id="pcCodes" rows="6" placeholder="Léa : 69Y7 RC3W 61Y3 0Z3W 61Y3 06A&#10;Tom 4KJ2 …" style="width:100%;font:inherit;padding:10px;border:1px solid var(--rule);border-radius:3px;background:var(--card2);color:var(--ink)">${esc(saved)}</textarea>
 <div class="pf-grid" style="align-items:end"><label>Niveau<select id="pcL">${LEVELS.map(L=>`<option value="${L.id}" ${L.id===(S.pcL||'4e')?'selected':''}>${L.label}</option>`).join('')}</select></label><button class="btn" id="pcGo" type="button">Afficher le tableau</button></div></section>
 <div id="pcOut"></div>`;
 const go=()=>{const txt=$('#pcCodes').value;try{localStorage.setItem('carreaux_classe',txt)}catch(e){}S.pcL=$('#pcL').value;const L=LEVELS.find(l=>l.id===S.pcL),chs=ready(L),rows=parseCodes(txt),ok=rows.filter(r=>!r.bad),bad=rows.filter(r=>r.bad);
  if(!ok.length){$('#pcOut').innerHTML=`<p class="hint">Aucun code valide pour l'instant.${bad.length?` ${bad.length} ligne(s) non reconnue(s).`:''}</p>`;return}
  const dots=b=>b?`<span class="pc-b pc-${b}" title="${PAL[b].nm}">${b===4?'◆':'★'.repeat(b)}</span>`:'<span class="pc-b pc-0">·</span>';
  const tdy=dayNum(today());
  const avg=chs.map(c=>{const k=L.id+'/'+c.id,n=ok.filter(r=>(r.best[k]||0)>0).length;return Math.round(100*n/ok.length)});
  const low=chs.map((c,i)=>[avg[i],c]).filter(x=>x[0]<50).sort((a,b)=>a[0]-b[0]).slice(0,3);
  $('#pcOut').innerHTML=`<section class="card prof-ui pc-card"><h2 class="h2s" style="margin-top:0">${esc(L.full||'Cahier de '+L.label)} : ${ok.length} élève${ok.length>1?'s':''}</h2>
   ${low.length?`<p class="hint">Chapitres les moins travaillés : ${low.map(([p,c])=>`<b>${esc(c.title)}</b> (${p} %)`).join(', ')}.</p>`:''}
   <div class="c-tw"><table class="c-tab pc-tab"><tr><td>Élève</td><td>Dernière activité</td><td>XP</td>${chs.map((c,i)=>`<td title="${esc(c.title)}">${L.chapters.indexOf(c)+1}</td>`).join('')}</tr>
   ${ok.sort((a,b)=>a.name.localeCompare(b.name)).map(r=>{const d=dayNum(r.lastDay),ago=d?tdy-d:null;return`<tr><td><b>${esc(r.name||'?')}</b></td><td class="${ago!=null&&ago>7?'koc':''}">${ago==null?'jamais':ago===0?'aujourd\'hui':ago===1?'hier':`il y a ${ago} j`}</td><td>${r.xp}</td>${chs.map(c=>`<td>${dots(r.best[L.id+'/'+c.id]||0)}</td>`).join('')}</tr>`}).join('')}
   <tr class="pc-avg"><td>Élèves ayant commencé</td><td></td><td></td>${avg.map(p=>`<td>${p} %</td>`).join('')}</tr></table></div>
   <p class="hint">Les numéros sont ceux des chapitres (survole-les pour voir le titre). ★ Bronze, ★★ Argent, ★★★ Or, ◆ Diamant. En rouge : pas d'activité depuis plus d'une semaine.${bad.length?` ${bad.length} ligne(s) non reconnue(s) : vérifie le code.`:''}</p></section>`};
 $('#pcGo').onclick=go;$('#pcL').onchange=go;if(saved)go()}
function renderDefi(){
  if(aventOn())return renderAvent();
  const box=$('#defi');const {L,ch,q}=defiOfDay();
  const head=`<div class="defi-head"><h2>Défi du jour</h2><span class="tag" style="--c:${L.hex}">${ch.title}, ${L.label}</span></div>`;
  if(S.defiDay===today()){
    box.innerHTML=head+`<div class="defi-done"><span class="stamp ${S.defiOk?'ok':'ko'}">${S.defiOk?'Défi réussi':'Raté pour aujourd\'hui'}</span><p>Un nouveau défi t'attend demain.</p><p>En attendant, entraîne-toi dans un cahier.</p></div>`;return;
  }
  box.innerHTML=head+'<div id="dq"></div>';combo=0;
  mountQ($('#dq'),q,{onAnswer(ok){S.defiDay=today();S.defiOk=ok;const g=award(ok,10);if(ok){unlock('defi');S.defiN=(S.defiN||0)+1;if(XMAS)S.noelN=(S.noelN||0)+1;checkBadges();setTimeout(()=>toast('Défi réussi : +5 crédits ✦'),700)}save();return g},
    after:`<p style="color:var(--soft);margin:12px 0 0">Reviens demain pour le prochain défi.</p>`});
}
function coverHTML(L){
  const rc=ready(L);const got=rc.reduce((s,c)=>s+(S.best[L.id+'/'+c.id]||0),0),mx=rc.reduce((s,c)=>s+maxP(c),0);
  return`<a class="cover" data-l="${L.id}" href="#niveau-${L.id}" style="--c:${L.hex}" aria-label="Cahier de ${L.label}">
    <span class="label"><span class="subj">Mathématiques</span><span class="lv">${L.label}</span>${L.sub?`<span class="sb">${L.sub}</span>`:''}<span class="nm">${S.name?esc(S.name):''}</span></span>
    <span class="cover-foot"><span class="cbar"><i style="width:${Math.round(100*got/mx)}%"></i></span>★ ${got} / ${mx}<br>${rc.length} chapitre${rc.length>1?'s':''} prêt${rc.length>1?'s':''}</span></a>`;
}
function renderLevel(L){
  const rc=ready(L),got=rc.reduce((s,c)=>s+(S.best[L.id+'/'+c.id]||0),0),mx=rc.reduce((s,c)=>s+maxP(c),0);
  app.innerHTML=`<a class="crumb" href="#">Tous les cahiers</a>
  <section class="lvl-head" style="--c:${L.hex}"><div class="lvl-big">${L.label}</div><div><h1>${L.full||'Cahier de '+L.label}</h1><p>${L.note||`${rc.length} chapitre${rc.length>1?'s':''} prêt${rc.length>1?'s':''}. Les autres arrivent bientôt.`}</p><div class="lvl-prog"><span class="cbar"><i style="width:${Math.round(100*got/mx)}%"></i></span><span>★ ${got} / ${mx} paliers validés</span></div></div></section>
  ${srCard(L)}${nextStop(L)}<ol class="chaps map" style="--c:${L.hex}"><svg class="map-svg" aria-hidden="true"><path class="mp-all" fill="none" stroke="var(--soft)" stroke-width="1.4" stroke-dasharray="2 7" stroke-linecap="round" opacity=".5"/><path class="mp-done" fill="none" stroke="var(--c)" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/><g class="mp-dots"></g><g class="mp-plane"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="none" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.6"/></g></svg>${L.chapters.map((c,i)=>c.gen
    ?`<li data-st="${(S.best[L.id+'/'+c.id]||0)>0?'done':'todo'}"><a class="chap" href="#lecon-${L.id}-${c.id}"><span class="chap-n">${i+1}</span><span class="chap-t">${c.title}</span>${pal(c,S.best[L.id+'/'+c.id]||0)}</a></li>`
    :hasCours(L,c)?`<li data-st="soon"><a class="chap" href="#cours-${L.id}-${c.id}"><span class="chap-n">${i+1}</span><span class="chap-t">${c.title}</span><span class="soon-tag">cours</span></a></li>`:`<li data-st="soon"><div class="chap soon"><span class="chap-n">${i+1}</span><span class="chap-t">${c.title}</span><span class="soon-tag">bientôt</span></div></li>`).join('')}</ol>${sujetCard(L)}`;srBind();const sg=$('#sujetGo');if(sg)sg.onclick=()=>startSujet(L);
}
function renderLesson(L,ch){
  if(ch.skills)return renderChapter(L,ch);
  const b=S.best[L.id+'/'+ch.id]||0;
  app.innerHTML=`<a class="crumb" href="#niveau-${L.id}">Cahier de ${L.label}</a>
  <div class="cta-row" style="margin-top:6px"><button class="btn ghost" id="go1" type="button">Passer directement aux exercices</button></div>
  <article class="card lesson"><h1>${ch.title}</h1>${LESSONS[ch.id]}</article>
  <div class="cta-row"><button class="btn big" id="go" type="button">Je m'entraîne : 5 questions</button><button class="btn ghost" id="feuille" type="button">Feuille d'entraînement</button>${b?`<span class="best">Ton record : ${stars(b)}</span>`:''}</div>`;
  $('#feuille').onclick=()=>renderFeuille(L,ch);
  $('#go').onclick=$('#go1').onclick=()=>startSession(L,ch);
}
function startSession(L,ch){
  combo=0;const res=[];let i=0,gained=0;
  app.innerHTML=`<section class="session"><div class="sess-top"><button class="quit" type="button" id="quit">Quitter</button><h1>${ch.title}</h1></div>
  <div class="segs">${'<i></i>'.repeat(5)}</div><div class="combo" id="combo" aria-live="polite"></div><div class="card" id="qh"></div></section>`;
  $('#quit').onclick=()=>{location.hash='lecon-'+L.id+'-'+ch.id;route()};
  window.scrollTo(0,0);
  const segs=[...app.querySelectorAll('.segs i')];
  function next(){
    if(i>=5)return finish();
    segs.forEach((s,k)=>s.classList.toggle('cur',k===i));
    $('#combo').textContent=combo>=3?`Série de ${combo} : bonus +5 XP`:'';
    mountQ($('#qh'),ch.gen(Math.random),{
      onAnswer(ok){res.push(ok);segs[i].classList.remove('cur');segs[i].classList.add(ok?'ok':'ko');const g=award(ok);gained+=g;i++;return g},
      nextLabel:i<4?'Question suivante':'Voir mon résultat',onNext:next});
  }
  function finish(){
    keyHandler=null;
    const good=res.filter(Boolean).length,s=good===5?3:good===4?2:good===3?1:0,k=L.id+'/'+ch.id;
    S.best[k]=Math.max(S.best[k]||0,s);if(!S.played.includes(L.id))S.played.push(L.id);save();
    if(good===5)unlock('parfait');if(S.played.length>=4)unlock('explorateur');if(Object.values(S.best).filter(v=>v>0).length>=10)unlock('collection');
    const msg=good===5?'Sans faute !':good===4?'Très bien !':good===3?'Pas mal du tout':'Continue, ça va venir';
    app.innerHTML=`<section class="card results">${stars(s)}<h1>${msg}</h1><p>${good} bonne${good>1?'s':''} réponse${good>1?'s':''} sur 5, et +${gained} XP.</p>
    <div class="row"><button class="btn" type="button" id="again">Recommencer</button><a class="btn ghost" href="#niveau-${L.id}">Retour au cahier ${L.label}</a></div></section>`;
    $('#again').onclick=()=>startSession(L,ch);window.scrollTo(0,0);
  }
  next();
}
function route(){
  keyHandler=null;app.classList.remove('has-plane');const h=location.hash.slice(1);let m;
  if(h==='bilan'){renderMe();return renderBilan()}
  if(h==='prof'){renderMe();return renderProf()}
  if(h==='prof-diapos'){renderMe();return renderProfDiapos()}
  if(h==='prof-classe'){renderMe();return renderProfClasse()}
  if(h==='prof-suivi'){renderMe();if(typeof renderProfSuivi!=='function')return renderHome();return renderProfSuivi()}
  if(h==='prof-eval'){renderMe();if(!profOk())return profLock(renderProfEval);return renderProfEval()}
  if(h==='projo'){renderMe();return renderProjo()}
  if(h==='hangar'){renderMe();return renderHangar()}
  if(h==='moi'||h==='classe'||h==='sauvegarde'){renderMe();renderMoi();if(h!=='moi')setTimeout(()=>{const el=$('#'+h);if(el)el.scrollIntoView()},30);return}
  if(h==='cahiers'){renderMe();return renderCahiers()}
  if((m=h.match(/^projo-(\w+)-(\w+)$/))){renderMe();return renderProjo(m[1],m[2])}
  if((m=h.match(/^cours-(\w+)-(\w+)(?:-\w+)?$/))){const L=LEVELS.find(l=>l.id===m[1]);const ch=L&&L.chapters.find(c=>c.id===m[2]);if(ch&&hasCours(L,ch)){if(ch.skills){location.hash='#lecon-'+L.id+'-'+ch.id;return}S.lastL=L.id;save();renderMe();renderCours(L,ch);return}}
  if((m=h.match(/^niveau-(\w+)$/))){const L=LEVELS.find(l=>l.id===m[1]);if(L){S.lastL=L.id;save();renderMe();renderLevel(L);if(flightMap(L))return;levelMap(L);return scrollPlane()}}
  if((m=h.match(/^notion-(\w+)-(\w+)-(\w+)-([1-4])$/))){const {L,ch,sk}=cible(m.slice(1,4).join('/'));if(sk){S.lastL=L.id;S.lastCh=ch.id;save();renderMe();
    const x=srInfo(),y=srGet();if(x&&x.ch===ch&&y.k==='skill'&&y.mode.skill===sk.id&&y.lvl===+m[4])return x.go();
    return startSkillSession(L,ch,{skill:sk.id,lvl:+m[4]})}}
  if((m=h.match(/^lecon-(\w+)-(\w+)$/))){const L=LEVELS.find(l=>l.id===m[1]);const ch=L&&L.chapters.find(c=>c.id===m[2]&&c.gen);if(ch){S.lastL=L.id;S.lastCh=ch.id;save();renderMe();renderLesson(L,ch);return scrollPlane()}}
  renderMe();renderHome();
}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);route()});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h===location.hash||(h==='#'&&!location.hash.slice(1))){e.preventDefault();window.scrollTo(0,0);route()}});
/* avion qui descend le long des pages de cahier, au rythme du défilement */
const scrollPlane=(()=>{let P,T,G,tab=[],len=0,ro,raf=0,top0=0,sc=2.6,lastHi=-1;
  function build(){const box=document.getElementById('scrollSky');if(!box)return;const W=app.clientWidth,H=app.scrollHeight;box.style.height=H+'px';
    const svg=box.querySelector('svg');svg.setAttribute('width',W);svg.setAttribute('height',H);const pl=document.getElementById('scrollPl');pl.style.height=H+'px';const s2=pl.querySelector('svg');s2.setAttribute('width',W);s2.setAttribute('height',H);
    const sm=W<560,xs=sm?[W-8,W-22]:[W-16,W-50],step=240;let d=`M${sm?W-15:W-34} 10`,y=10,i=0;while(y<H-40){const ny=Math.min(H-20,y+step),x0=xs[i%2],x1=xs[(i+1)%2];d+=` C${x0} ${y+step*.45} ${x1} ${ny-step*.45} ${x1} ${ny}`;y=ny;i++}
    P.setAttribute('d',d);len=P.getTotalLength();tab=[];for(let l=0;l<=len;l+=6){const pt=P.getPointAtLength(l);tab.push([l,pt.x,pt.y])}top0=app.getBoundingClientRect().top+scrollY;sc=W<560?1.5:2.6;lastHi=-1;upd()}
  function update(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;upd()})}
  function upd(){if(!document.getElementById('scrollSky')||!tab.length)return;const top=top0,target=scrollY+innerHeight*.55-top;
    let lo=0,hi=tab.length-1;if(target<=tab[0][2]){hi=0}else{while(lo<hi){const m=(lo+hi)>>1;if(tab[m][2]<target)lo=m+1;else hi=m}}
    const [l,x,y]=tab[hi],q=P.getPointAtLength(Math.min(len,l+3)),a=Math.atan2(q.y-y,q.x-x)*180/Math.PI;
    G.setAttribute('transform',`translate(${x} ${y}) rotate(${a}) scale(${sc})`);if(hi===lastHi)return;if(XMAS&&window.xFlake)xFlake(x,y);
    lastHi=hi;let d='';for(let k=0;k<hi-2;k++)d+=(k?'L':'M')+tab[k][1].toFixed(1)+' '+tab[k][2].toFixed(1);T.setAttribute('d',d)}
  addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});addEventListener('resize',()=>requestAnimationFrame(build));
  return function(){app.classList.add('has-plane');app.insertAdjacentHTML('afterbegin',`<div id="scrollSky" class="scroll-sky" aria-hidden="true"><svg><path class="ss-trail" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-dasharray="3 8" stroke-linecap="round" opacity=".32"/><path class="ss-path" fill="none" stroke="none"/></svg></div><div id="scrollPl" class="scroll-pl" aria-hidden="true"><svg><g class="ss-plane"><g transform="translate(13 0) scale(.3) translate(-75.2 -20)"><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="none" stroke="var(--ink)" stroke-linejoin="round" stroke-linecap="round" stroke-width="5"/></g></g></svg></div>`);
    const box=document.getElementById('scrollSky'),pl=document.getElementById('scrollPl');P=box.querySelector('.ss-path');T=box.querySelector('.ss-trail');G=pl.querySelector('.ss-plane');if(XMAS)G.insertAdjacentHTML('beforeend','<g class="xhat"><path d="M-3.4 -3.6 L4.4 -3.6 L1.2 -11.5 Z" fill="#D23C3C"/><rect x="-4" y="-4.8" width="9" height="2.2" rx="1.1" fill="#fff"/><circle cx="1.2" cy="-11.5" r="1.5" fill="#fff"/></g>');
    if(ro)ro.disconnect();if(window.ResizeObserver){ro=new ResizeObserver(()=>requestAnimationFrame(build));[...app.children].forEach(c=>{if(c!==box&&c!==pl)ro.observe(c)})}
    requestAnimationFrame(build)}})();
/* avion en papier qui traverse la barre du haut */
(function(){const svg=document.getElementById('skysvg');if(!svg)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){svg.style.display='none';return}
  const P=document.getElementById('skyPath'),T=document.getElementById('skyTrail'),G=document.getElementById('skyPlane');let W=0,len=0,t0=0,TB=null;
  const build=()=>{W=svg.clientWidth||window.innerWidth;const lx=W*.55;
    P.setAttribute('d',`M-40 46 C${W*.15} 54 ${W*.3} 22 ${lx-40} 36 C${lx-10} 44 ${lx+30} 40 ${lx+26} 18 C${lx+22} 8 ${lx-10} 12 ${lx-4} 26 C${lx+4} 44 ${W*.8} 40 ${W+40} 20`);TB=PTAB(P,2);len=TB.len};
  build();addEventListener('resize',build);
  const DUR=9000,FADE=1500,PAUSE=7000;let idle=0;
  function frame(ts){if(!t0)t0=ts;const e=ts-t0,cyc=DUR+FADE+PAUSE,k=e%cyc;
    if(k<DUR){const u=k/DUR,l=len*(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2),p=PAT(TB,l),q=PAT(TB,Math.min(len,l+2)),a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
      G.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)})`);G.style.opacity=1;
      T.setAttribute('d',PTRAIL(TB,0,l-14,5));T.style.opacity=.45;idle=0}
    else if(k<DUR+FADE){T.style.opacity=.45*(1-(k-DUR)/FADE);G.style.opacity=0}
    else if(!idle){T.setAttribute('d','');G.style.opacity=0;idle=1}
    requestAnimationFrame(frame)}
  requestAnimationFrame(frame)})();
try{applySkin();document.querySelectorAll(`path[d="${PLP}"]`).forEach(skinPlane)}catch(e){}
/* ---------- vraies racines carrées : √ suivi d'une barre au-dessus du radicande ---------- */
const RAD_RS='<svg class="rs" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.3 12.2 L2.8 10.6 L5.3 19.4 L9.3 0.45 L10.4 0.45" vector-effect="non-scaling-stroke"/></svg>';
const RAD_P=/√\(((?:[^()]|\([^()]*\))*)\)|√(\d+(?:[,.]\d+)?|[a-zA-Zα-ωΔ](?![a-zA-Zàâéèêëîïôöûüç]))/g;
function radDOM(root){try{if(!root||!root.querySelectorAll)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.indexOf('√')<0||n.parentNode.closest('svg,script,style,textarea,code,pre,.rad,option,select,math-field,.ML__keyboard')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),ns=[];
 while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const t=n.nodeValue;RAD_P.lastIndex=0;if(!RAD_P.test(t))return;RAD_P.lastIndex=0;const esc2=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const h=esc2(t).replace(RAD_P,(m,a,b)=>`<span class="rad">${RAD_RS}<span class="rc">${a!==undefined?a:b}</span></span>`);const sp=document.createElement('span');sp.innerHTML=h;n.replaceWith(...sp.childNodes)})}catch(e){}}
(()=>{let pend=false;const run=()=>{pend=false;radDOM(document.getElementById('app'))};const mo=new MutationObserver(()=>{if(!pend){pend=true;requestAnimationFrame(run)}});const go=()=>{const a=document.getElementById('app');if(a){mo.observe(a,{childList:true,subtree:true,characterData:true});run()}};if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go()})();

route();

/* ---------- le cours de M. Thyes (livrets) ---------- */
window.COURS=window.COURS||{};
const CN={
 '6e':{entiers6:1,decimaux6:2,operations6:3,division6:4,fractions:5,droites6:6,perp6:7,angles6:8,triangles6:9,symetrie6:10,aires6:11,volumes6:12,prop6:13,donnees6:14},
 '5e':{calcul5:1,relatifs:2,fractions5:3,carres5:4,litteral5:5,angles5:6,triangles5:7,para5:8,symc5:9,solides5:10,prop5:11,fonctions5:12,stats5:13,probas5:14,algo5:15},
 '4e':{relatifs4:1,fractions4:2,puissances:3,arith4:4,litteral:5,equations:6,angles:7,pythagore:8,thales:9,transfo:10,volumes:11,proportionnalite:12,stats:13,probas:14},
 '3e':{arithmetique:1,puissances3:2,litteral3:3,equations3:4,fonctions3:5,affines3:6,prop3:7,thales3:8,trigo3:9,transfo3:10,volumes3:11,stats3:12,probas3:13,tableur3:14},
 '2de':{nombres2:1,arith2:2,racines2:3,litteral2:4,equations2:5,fonctions2:6,var2:7,reference2:8,evol2:9,vecteurs2a:10,vecteurs2:11,droites2:12,stats2:13,probas2:14,algo2:15},
 '1re':{degre1:1,gsuites1:2,suites1:3,deriv1:4,variations1:5,expo1:6,trigo1:7,prodscal1:8,droites1:9,condi1:10,va1:11,listes1:12}};
const hasCours=(L,ch)=>!!(CN[L.id]&&CN[L.id][ch.id]);
function loadCours(lv,cb){if(COURS[lv])return cb(COURS[lv]);const s=document.createElement('script');s.src=`cours/${lv}.js`;s.onload=()=>cb(COURS[lv]||null);s.onerror=()=>cb(null);document.head.appendChild(s)}
const LABK=t=>/^D[ée]f/.test(t)?'def':/^Propri|^Th[ée]or|^R[ée]ciproque|^Formule|^Notation/.test(t)?'prop':/^Exemple/.test(t)?'ex':/^À toi/.test(t)?'toi':/^R[ée]daction/.test(t)?'red':/^D[ée]fi/.test(t)?'defi':/^R[èe]gle|^M[ée]thode|^Objectif|^Avec/.test(t)?'meth':/^Attention|^À retenir|^Remarque|^Rappel/.test(t)?'att':'oth';
const stripT=h=>h.replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').trim();
function coursHTML(blocks,mode){let nIn=0;
 const red=h=>h.replace(/<r>([\s\S]*?)<\/r>/g,(m,inner)=>{const txt=stripT(inner);if(!txt)return inner;
   if(mode==='complet')return`<span class="c-ans">${inner}</span>`;
   const short=txt.length<=30&&(txt.match(/[A-Za-zÀ-ÿ]{2,}/g)||[]).length<=5&&!/class="fr"|<img/.test(inner);
   if(short){nIn++;return`<input class="c-in" data-a="${esc(txt)}" style="width:${Math.min(22,Math.max(3,txt.length+1.5))}ch" autocomplete="off" spellcheck="false" aria-label="Case à compléter">`}
   return`<button class="c-rev" type="button" data-h="${esc(inner)}">Écris-le sur ton cahier, puis touche ici pour comparer</button>`});
 const B=b=>{switch(b.t){
  case'h2':return`<h3 class="c-h2">${b.h}</h3>`;
  case'label':return`<p class="c-lab" data-k="${LABK(b.text)}"><span>${esc(b.text)}</span></p>`;
  case'img':return`<figure class="c-fig"><img src="cours/img/${b.src}" alt="" loading="lazy" style="max-width:min(100%,${Math.round(b.w*1.45)}px)"></figure>`;
  case'box':return`<div class="c-box">${b.cols.map(c=>`<div class="c-col">${c.map(B).join('')}</div>`).join('')}</div>`;
  case'grid':case'table':return`<div class="c-tw"><table class="c-tab">${b.rows.map((r,i)=>`<tr>${r.filter(c=>c!==null).map(c=>`<td>${red(c||'').replace(/<img src="/g,'<img src="cours/img/')}</td>`).join('')}</tr>`).join('')}</table></div>`;
  default:if(!b.h)return'';return`<p class="${b.hand?'c-hand':'c-p'}${b.indent>14?' c-ind':''}">${red(b.h)}</p>`}};
 const html=blocks.map(B).join('');return{html,nIn}}
const normA=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’ʼ`]/g,"'").replace(/[−–—]/g,'-').replace(/×/g,'x').replace(/\s+/g,'').replace(/[.;:]+$/,'');
const pdfU=(L,ch,v)=>`cours/pdf/${L.id}-${CN[L.id][ch.id]}-${v}.pdf`;
/* Feuilles d'exercices distribuées en classe : on n'en ajoute une qu'après validation de M. Thyes.
   Format : 'niveau-chapitre':[{f:'nom-du-fichier-sans-.pdf',t:'Titre',corrige:true}] -> cours/feuilles/<f>-eleve.pdf et <f>-prof.pdf */
const FEUILLES={
 '6e-4':[{f:'6e-4-division',t:'Problèmes : la division',corrige:false}],
 '6e-9':[{f:'6e-9-feuille1',t:'Feuille de constructions : triangles et quadrilatères',corrige:false}],
 '5e-2':[{f:'5e-2-relatifs',t:'Nombres relatifs : je reprends pas à pas',corrige:false}],
 '5e-6':[{f:'5e-6-rappels-angles',t:'Rappels : les angles et les constructions',corrige:true}],
 '5e-8':[{f:'5e-8-parallelogramme',t:'Les propriétés du parallélogramme',corrige:true},{f:'5e-8-rosace',t:'Fiche de construction : la rosace aux parallélogrammes',corrige:true},{f:'5e-8-rose',t:'Fiche de construction : la rose des vents',corrige:true}],
 '5e-9':[{f:'5e-9-symetries',t:'Symétries et médiatrice',corrige:false}],
 '4e-2':[{f:'4e-2-priorites',t:'Priorités opératoires et fractions',corrige:false},{f:'4e-2-problemes',t:'Problèmes : calculer avec des fractions',corrige:false}],
 '4e-5':[{f:'4e-5-lit',t:'Expressions littérales',corrige:false},{f:'4e-5-dev',t:'Développer pour résoudre des problèmes',corrige:false},{f:'4e-5-fact',t:'Factoriser',corrige:false},{f:'4e-5-prog',t:'Programmes de calcul',corrige:false}],
 '4e-6':[{f:'4e-6-equations',t:'Résoudre des équations',corrige:true},{f:'4e-6-eq-produit',t:'x des deux côtés, produit nul',corrige:true}],
 '4e-9':[{f:'4e-9-thales',t:'Thalès : sens direct, réciproque et contraposée',corrige:true},{f:'4e-9-papillon',t:'Thalès mène l\'enquête : problèmes en papillon',corrige:true}],
 '4e-8':[{f:'4e-8-pythagore',t:'Pythagore : sens direct, réciproque et contraposée',corrige:false}],
 '2de-6':[{f:'2de-6-avance',t:'Généralités sur les fonctions : niveau avancé',corrige:true}]
};
const feuillesCard=(L,ch)=>{if(!CN[L.id]||CN[L.id][ch.id]==null)return'';const k=L.id+'-'+CN[L.id][ch.id],F=FEUILLES[k];if(!F||!F.length)return'';return`<div class="card cours-card" style="--c:${L.hex}"><div><span class="cc-k">Les feuilles d'exercices</span><p>Les feuilles distribuées en classe, à retrouver ici si tu l'as perdue.</p></div><div class="cc-btns">${F.map(x=>`<a class="btn" href="cours/feuilles/${x.f}-eleve.pdf" download="${esc(x.t)} - ${L.label}.pdf" target="_blank" rel="noopener">${esc(x.t)} (PDF)</a>${x.corrige?`<a class="btn ghost" href="cours/feuilles/${x.f}-prof.pdf" download="${esc(x.t)} - corrige.pdf" target="_blank" rel="noopener">Corrigé</a>`:''}`).join('')}</div></div>`};
const coursCard=(L,ch)=>`<div class="card cours-card" style="--c:${L.hex}"><div><span class="cc-k">Le cours de M. Thyes</span><p>Ton cours du livret en PDF : la version à compléter, et la version corrigée pour vérifier ou rattraper une absence.</p></div><div class="cc-btns"><a class="btn" href="${pdfU(L,ch,'eleve')}" data-pdf="Cours ${L.label} - ${esc(ch.title)} - a completer.pdf" download="Cours ${L.label} - ${esc(ch.title)} - a completer.pdf" target="_blank" rel="noopener">Cours à compléter (PDF)</a><a class="btn ghost" href="${pdfU(L,ch,'prof')}" data-pdf="Cours ${L.label} - ${esc(ch.title)} - corrige.pdf" download="Cours ${L.label} - ${esc(ch.title)} - corrige.pdf" target="_blank" rel="noopener">Cours corrigé (PDF)</a></div></div>`;
/* Diaporamas ouverts aux élèves une fois le chapitre terminé en classe. {escales:n} = seulement les n premières parties.
   Après tout changement : node .github/outils/diapos-eleves.mjs */
const DIAPOS_ELEVES={
 '6e-1':{},'6e-2':{},'6e-3':{},'6e-4':{},'6e-6':{},'6e-7':{},'6e-9':{},
 '5e-1':{escales:2},'5e-8':{},
 '4e-1':{},'4e-2':{},'4e-5':{},'4e-6':{},'4e-8':{},'4e-9':{}
};
const diapoCard=(L,ch)=>{const k=L.id+'-'+(CN[L.id]&&CN[L.id][ch.id]),o=DIAPOS_ELEVES[k];if(!o)return'';return`<div class="card cours-card" style="--c:${L.hex}"><div><span class="cc-k">Revoir le cours en images</span><p>Le diaporama projeté en classe${o.escales?', pour les parties déjà vues':''}. Cherche les « À toi ! » avant de toucher l'écran : la réponse apparaît ensuite. Sur téléphone, tourne l'écran.</p></div><div class="cc-btns"><a class="btn" href="cours/diapos/?d=eleve-${k}">Ouvrir le diaporama</a></div></div>`};
function renderCours(L,ch){const idx=L.chapters.indexOf(ch)+1;
 app.innerHTML=`<a class="crumb" href="#niveau-${L.id}">Cahier de ${L.label}</a><section class="ch-head" style="--c:${L.hex}"><span class="ch-num">Chapitre ${idx}</span><h1>${ch.title}</h1></section>${coursCard(L,ch)}${diapoCard(L,ch)}${feuillesCard(L,ch)}${LESSONS[ch.id]?`<article class="card lesson">${LESSONS[ch.id]}</article>`:''}<p class="hint">Pas encore d'exercices en ligne pour ce chapitre : travaille avec ton cours.</p>`}
/* ======================= 3e : programme et brevet ======================= */
const SK3={};
const r1t=x=>+x.toFixed(1),dg3=x=>Math.round(x);
const nz3=(r,a,b)=>{let v;do{v=ri(r,a,b)}while(!v);return v};
function trSvg(V,lab={}){const T=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
 const arc=V==='A'?'M50 44 A24 24 0 0 0 70.2 32.9':'M238 160 A32 32 0 0 1 243 142.8';
 return`<svg viewBox="-50 0 350 190" width="330" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linejoin="round"><polygon points="50,20 50,160 270,160" fill="var(--hl)"/><path d="M50 145 H65 V160" stroke-width="1.6"/><path d="${arc}" stroke="var(--pen)" stroke-width="2.2"/></g>
 <g font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="var(--ink)">${T(38,18,'A')}${T(38,176,'B')}${T(282,176,'C')}</g>
 <g font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="var(--pen)">${lab.AB?T(42,95,lab.AB,'end'):''}${lab.BC?T(160,180,lab.BC):''}${lab.AC?T(168,80,lab.AC,'start'):''}${lab.ang?T(V==='A'?74:224,V==='A'?58:150,lab.ang,V==='A'?'start':'end'):''}</g></svg>`}
const TRI3=r=>pick(r,[{V:'A',a:'Â',adj:'AB',opp:'BC',hyp:'AC'},{V:'C',a:'Ĉ',adj:'BC',opp:'AB',hyp:'AC'}]);
const TFN={cos:['cos','adj','hyp','côté adjacent','hypoténuse'],sin:['sin','opp','hyp','côté opposé','hypoténuse'],tan:['tan','opp','adj','côté opposé','côté adjacent']};
const tv=(f,a)=>Math[f](a*DG);
const TRV3=x=>dec(x);

SK3.trigo3=[
 {id:'formule',t:'Choisir la bonne formule',g(r,L){const t=TRI3(r);
  if(L<=2){const f=pick(r,['cos','sin','tan']),[n,u,d]=TFN[f],ok=`${t[u]}/${t[d]}`,all=shuf(r,[`${t.adj}/${t.hyp}`,`${t.opp}/${t.hyp}`,`${t.opp}/${t.adj}`,`${t.hyp}/${t.adj}`]);
   return CH(`Le triangle ABC est rectangle en B. ${n}(${t.a}) = ?`,all,ok,`L'hypoténuse est ${t.hyp} (en face de l'angle droit). Pour l'angle ${t.a}, le côté adjacent est ${t.adj} et le côté opposé est ${t.opp}. ${n} = ${TFN[f][3]} ÷ ${TFN[f][4]}, donc ${n}(${t.a}) = ${ok}.`,{visual:trSvg(t.V)})}
  const [k1,k2]=shuf(r,['adj','opp','hyp']).slice(0,2),pair=[k1,k2].sort().join(),f=pair==='adj,hyp'?'cos':pair==='hyp,opp'?'sin':'tan';
  return CH(`Le triangle ABC est rectangle en B. On connaît l'angle ${t.a} et la longueur ${t[k1]}, on cherche ${t[k2]}. Quelle formule utilise-t-on ?`,['cos','sin','tan'],f,`Pour l'angle ${t.a} : ${t[k1]} et ${t[k2]} sont ${[k1,k2].map(k=>k==='adj'?'le côté adjacent':k==='opp'?'le côté opposé':'l\'hypoténuse').join(' et ')}. Moyen mnémotechnique SOH CAH TOA : ${f==='cos'?'CAH, cos = adjacent ÷ hypoténuse':f==='sin'?'SOH, sin = opposé ÷ hypoténuse':'TOA, tan = opposé ÷ adjacent'}.`,{visual:trSvg(t.V)})}},
 {id:'longueur',t:'Calculer une longueur',g(r,L){const t=TRI3(r),a=ri(r,22,68);
  const f=L===1?'cos':L===2?pick(r,['sin','tan']):pick(r,['cos','sin','tan']),[n,u,d]=TFN[f];
  if(L<=2){const k=ri(r,4,15),x=r1t(k*tv(f,a));const lab={ang:a+'°'};lab[t[d]]=k+' cm';lab[t[u]]='?';
   return Q(`ABC est rectangle en B, ${t.a} = ${a}° et ${t[d]} = ${k} cm. Calcule ${t[u]}, arrondi au dixième (en cm).`,x,`${n}(${t.a}) = ${fr(t[u],t[d])}, donc ${fr(t[u],k)} = ${n}(${a}°). Donc ${t[u]} = ${k} × ${n}(${a}°) ≈ ${TRV3(x)} cm.`,{visual:trSvg(t.V,lab)})}
  const k=ri(r,3,12),x=r1t(k/tv(f,a));const lab={ang:a+'°'};lab[t[u]]=k+' cm';lab[t[d]]='?';
  return Q(`ABC est rectangle en B, ${t.a} = ${a}° et ${t[u]} = ${k} cm. Calcule ${t[d]}, arrondi au dixième (en cm).`,x,`${n}(${t.a}) = ${fr(t[u],t[d])}, donc ${n}(${a}°) = ${fr(k,t[d])}. L'inconnue est en bas : ${t[d]} = ${k} ÷ ${n}(${a}°) ≈ ${TRV3(x)} cm.`,{visual:trSvg(t.V,lab)})}},
 {id:'angle',t:'Calculer un angle',g(r,L){const t=TRI3(r),f=L===1?'cos':L===2?'sin':L===3?'tan':pick(r,['cos','sin','tan']),[n,u,d]=TFN[f];
  let p,q;if(f==='tan'){p=ri(r,2,12);q=ri(r,2,12)}else{q=ri(r,5,15);p=ri(r,2,q-1)}
  const A=dg3(Math['a'+f](p/q)/DG),lab={ang:'?'};lab[t[u]]=p+' cm';lab[t[d]]=q+' cm';
  return Q(`ABC est rectangle en B, ${t[u]} = ${p} cm et ${t[d]} = ${q} cm. Calcule l'angle ${t.a}, arrondi au degré.`,A,`${n}(${t.a}) = ${fr(t[u],t[d])} = ${fr(p,q)}. À la calculatrice, on utilise ${n}<sup>−1</sup> (ou arc${n}) : ${t.a} = ${n}<sup>−1</sup>(${p} ÷ ${q}) ≈ ${A}°.`,{visual:trSvg(t.V,lab)})}},
 {id:'exo',t:'Rédaction complète',g(r,L){CUR=[];const t=TRI3(r);const W=f=>f==='cos'?'côté adjacent':'côté opposé',H=f=>f==='tan'?'côté adjacent':'hypoténuse';
  if(L<=2){const f=L===1?'cos':pick(r,['sin','tan']),[n,u,d]=TFN[f],a=ri(r,25,65),k=ri(r,4,14),x=r1t(k*tv(f,a)),lab={ang:a+'°'};lab[t[d]]=k+' cm';lab[t[u]]='?';
   return CL(`Le triangle ABC est rectangle en B, ${t.a} = ${a}° et ${t[d]} = ${k} cm. Complète la rédaction pour calculer ${t[u]} (arrondi au dixième).`,
    [['Dans le triangle ABC rectangle en ',SL(['B','A','C'],'B',r),' :'],
     [SL(['cos','sin','tan'],n,r),`(${t.a}) = `,fr(W(f),H(f))],[`${n}(${t.a}) = `,fr(t[u],t[d])],[`${n}(${a}°) = `,fr(t[u],NB(k))],[t[u],' = ',NB(k),` × ${n}(${a}°)`],[t[u],' ≈ ',NB(x)],
     [`La longueur ${t[u]} mesure environ `,NB(x),' cm.']],
    `<p>${t[u]} est le ${TFN[f][3]} et ${t[d]} est l'${TFN[f][4]==='hypoténuse'?'hypoténuse':'côté adjacent'} de l'angle ${t.a} : on utilise ${n} = ${TFN[f][3]} ÷ ${TFN[f][4]}.</p><p>Dans le triangle ABC rectangle en B :</p>`+rows([`${n}(${t.a})`,'=',fr(W(f),H(f))],[`${n}(${t.a})`,'=',fr(t[u],t[d])],[`${n}(${a}°)`,'=',fr(t[u],k)])+rows([t[u],'=',`${k} × ${n}(${a}°)`],[t[u],'≈',TRV3(x)])+`<p>La longueur ${t[u]} mesure environ ${TRV3(x)} cm.</p>`,trSvg(t.V,lab))}
  const f=L===3?'cos':pick(r,['sin','tan']),[n,u,d]=TFN[f];let p,q;if(f==='tan'){p=ri(r,2,12);q=ri(r,2,12)}else{q=ri(r,6,15);p=ri(r,2,q-1)}
  const A=dg3(Math['a'+f](p/q)/DG),lab={ang:'?'};lab[t[u]]=p+' cm';lab[t[d]]=q+' cm';
  return CL(`Le triangle ABC est rectangle en B, ${t[u]} = ${p} cm et ${t[d]} = ${q} cm. Complète la rédaction pour calculer l'angle ${t.a} (arrondi au degré).`,
   [['Dans le triangle ABC rectangle en ',SL(['B','A','C'],'B',r),' :'],
    [SL(['cos','sin','tan'],n,r),`(${t.a}) = `,fr(W(f),H(f))],[`${n}(${t.a}) = `,fr(t[u],t[d]),' = ',fr(NB(p),NB(q))],[`${t.a} = arc${n}(`,NB(p),' ÷ ',NB(q),`) = ${n}`,'<sup>−1</sup>(',NB(p),' ÷ ',NB(q),')'],[t.a,' ≈ ',NB(A),'°'],
    [`L'angle ${t.a} mesure environ `,NB(A),'°.']],
   `<p>Pour l'angle ${t.a} : ${t[u]} est le ${TFN[f][3]}, ${t[d]} est ${TFN[f][4]==='hypoténuse'?'l\'hypoténuse':'le côté adjacent'}.</p><p>Dans le triangle ABC rectangle en B :</p>`+rows([`${n}(${t.a})`,'=',fr(W(f),H(f))],[`${n}(${t.a})`,'=',fr(t[u],t[d])],['','=',fr(p,q)])+rows([t.a,'=',`arc${n}(${p} ÷ ${q}) = ${n}<sup>−1</sup>(${p} ÷ ${q})`],[t.a,'≈',`${A}°`])+`<p>L'angle ${t.a} mesure environ ${A}°.</p>`,trSvg(t.V,lab))}}
];

const AFX=(a,b)=>{const A=a===1?'x':a===-1?M+'x':NT(a)+'x';return b?`${A} ${b<0?'−':'+'} ${NT(Math.abs(b))}`:A};
SK3.affines3=[
 {id:'image',t:'Images et antécédents',g(r,L){
  if(L<=3){const a=L===3?pick(r,[0.5,1.5,2.5,-0.5,-1.5]):L===1?ri(r,2,6):nz3(r,-6,6),b=L===1?ri(r,1,9):nz3(r,-9,9),x=L===1?ri(r,1,9):nz3(r,-6,6),v=rd(a*x+b);
   return Q(`f(x) = ${AFX(a,b)}. Calcule f(${n2s(x)}).`,v,`On remplace x par ${PR(x)} : f(${n2s(x)}) = ${NT(a)} × ${PR(x)} ${b<0?'−':'+'} ${Math.abs(b)} = ${NT(rd(a*x))} ${b<0?'−':'+'} ${Math.abs(b)} = ${NT(v)}.`)}
  const a=nz3(r,-6,6),b=nz3(r,-9,9),x=nz3(r,-7,7),c=a*x+b;
  return Q(`f(x) = ${AFX(a,b)}. Trouve l'antécédent de ${n2s(c)} par f.`,x,`On résout f(x) = ${n2s(c)} : ${AFX(a,b)} = ${n2s(c)}, donc ${NT(a)}x = ${n2s(c)} ${b<0?'+':'−'} ${Math.abs(b)} = ${n2s(c-b)}, donc x = ${n2s(c-b)} ÷ ${PR(a)} = ${n2s(x)}.`)}},
 {id:'coef',t:'Coefficient directeur et ordonnée à l\'origine',g(r,L){
  if(L===1){const a=nz3(r,-7,7),b=nz3(r,-9,9),rev=r()<.5,ex=rev?`${NT(b)} ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}x`:AFX(a,b),w=r()<.5;
   return Q(`f(x) = ${ex}. Quel est ${w?'le coefficient directeur a':'l\'ordonnée à l\'origine b'} ?`,w?a:b,`On écrit f(x) = ax + b : f(x) = ${AFX(a,b)}. Le coefficient directeur (devant x) est a = ${n2s(a)}, l'ordonnée à l'origine (le nombre seul) est b = ${n2s(b)}.`)}
  const a=nz3(r,-5,5),b=nz3(r,-8,8),x1=ri(r,-4,2),x2=x1+ri(r,1,5),y1=a*x1+b,y2=a*x2+b;
  if(L<=3)return Q(`f est affine, f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}. Calcule le coefficient directeur a.`,a,`a = ${fr('f(x₂) − f(x₁)','x₂ − x₁')} = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fr(n2s(y2-y1),x2-x1)} = ${n2s(a)}.`)
  return Q(`f est affine, f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}. Calcule l'ordonnée à l'origine b.`,b,`D'abord a = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${n2s(a)}. Puis f(${n2s(x1)}) = ${n2s(a)} × ${PR(x1)} + b = ${n2s(y1)}, donc b = ${n2s(y1)} − ${PR(a*x1)} = ${n2s(b)}.`)}},
 {id:'lin',t:'Fonctions linéaires et pourcentages',g(r,L){
  if(L===1){const a=ri(r,2,9),x=ri(r,2,9);return Q(`f est linéaire et f(${x}) = ${a*x}. Quel est son coefficient a ?`,a,`f linéaire : f(x) = ax. Donc ${x}a = ${a*x}, a = ${a*x} ÷ ${x} = ${a}.`)}
  if(L===2){const a=nz3(r,-4,4),b=r()<.5?0:nz3(r,-5,5),sq=!b&&r()<.3,ex=sq?`${NT(a)}x²`:AFX(a,b),ok=!b&&!sq;
   return YN(`f(x) = ${ex}. La fonction f est-elle linéaire ?`,ok,ok?`f(x) = ${NT(a)}x est de la forme ax : elle est linéaire (et ses valeurs sont proportionnelles à x).`:sq?`x est au carré : ce n'est pas de la forme ax, f n'est pas linéaire.`:`Il y a un nombre seul (b = ${n2s(b)} ≠ 0) : f est affine mais pas linéaire.`)}
  const p=pick(r,[5,10,15,20,25,30,40]),up=r()<.5,k=rd(1+(up?p:-p)/100);
  if(L===3)return Q(`${up?'Augmenter':'Diminuer'} un prix de ${p} %, c'est appliquer la fonction linéaire f(x) = ax. Que vaut a ?`,k,`${up?'Augmenter':'Diminuer'} de ${p} %, c'est multiplier par 1 ${up?'+':'−'} ${fr(p,100)} = ${TRV3(k)}. Donc f(x) = ${TRV3(k)}x.`)
  const x=pick(r,[40,60,80,120,150,200,250]);return Q(`Un article coûte ${x} €. Son prix ${up?'augmente':'baisse'} de ${p} %. Quel est son nouveau prix (en €) ?`,rd(x*k),`Coefficient : 1 ${up?'+':'−'} ${p} ÷ 100 = ${TRV3(k)}. Nouveau prix : ${x} × ${TRV3(k)} = ${TRV3(rd(x*k))} €.`)}},
 {id:'exo',t:'Exercice complet (deux tarifs)',g(r,L){CUR=[];
  let a,b,c;do{a=ri(r,5,12);b=ri(r,2,a-2);c=(a-b)*ri(r,3,12)}while(c>90);const s=c/(a-b),n=pick(r,[s-2,s-1,s+1,s+3].filter(v=>v>0)),fa=a*n,gb=b*n+c,cheap=fa<gb?'le tarif A':'le tarif B';
  const lines=[['Tarif A : ',a,' € la séance. Tarif B : abonnement de ',c,' € puis ',b,' € la séance. On note x le nombre de séances.'],
   ['1) Tarif A : f(x) = ',NB(a),'x. La fonction f est ',SL(['linéaire','affine non linéaire'],'linéaire',r),'.'],
   ['2) Tarif B : g(x) = ',NB(b),'x + ',NB(c),'. La fonction g est ',SL(['linéaire','affine non linéaire'],'affine non linéaire',r),'.'],
   [`3) Pour ${n} séances : f(${n}) = `,NB(fa),` € et g(${n}) = `,NB(gb),' €.'],
   [`En déduire : pour ${n} séances, le tarif le plus avantageux est `,SL(['le tarif A','le tarif B'],cheap,r),'.']];
  if(L>=3)lines.push(['4) Les deux tarifs sont égaux quand ',`${a}x = ${b}x + ${c}`,', soit ',NB(a-b),'x = ',NB(c),', donc x = ',NB(s),' séances.']);
  return CL(`Une salle de sport propose deux tarifs. Complète l'exercice.`,lines,
   `<p>f(x) = ${a}x est de la forme ax : linéaire. g(x) = ${b}x + ${c} a un nombre seul : affine non linéaire.</p>`+rows([`f(${n})`,'=',`${a} × ${n}`],['','=',`${fa}`])+rows([`g(${n})`,'=',`${b} × ${n} + ${c}`],['','=',`${gb}`])+(L>=3?rows([`${a}x`,'=',`${b}x + ${c}`],[`${a-b}x`,'=',`${c}`],['x','=',`${s}`]):'')+`<p>${fa<gb?`${fa} < ${gb}`:`${gb} < ${fa}`} : pour ${n} séances, ${cheap} est le plus avantageux.</p>`)}}
];

function homSvg(k){const O=[60,95],A=[130,60],Ap=[O[0]+(A[0]-O[0])*k,O[1]+(A[1]-O[1])*k],T=(p,s)=>`<text x="${p[0]}" y="${p[1]-10}" text-anchor="middle">${s}</text>`;
 return`<svg viewBox="${k<0?-110:0} 0 ${k<0?380:320} 190" width="320" aria-hidden="true"><line x1="${Math.min(O[0],Ap[0])-15}" y1="${O[1]-(Math.min(O[0],Ap[0])-15-O[0])*0.5}" x2="${Math.max(A[0],Ap[0])+15}" y2="${O[1]-(Math.max(A[0],Ap[0])+15-O[0])*0.5}" stroke="var(--soft)" stroke-dasharray="4 5"/>
 <g fill="var(--ink)">${[O,A].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4"/>`).join('')}<circle cx="${Ap[0]}" cy="${Ap[1]}" r="4" fill="var(--pen)"/></g><g font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="var(--ink)">${T(O,'O')}${T(A,'A')}<g fill="var(--pen)">${T(Ap,'A′')}</g></g></svg>`}
SK3.homo=[{id:'homo',t:'Homothéties',g(r,L){
 if(L===1){const k=ri(r,2,4),d=ri(r,2,9);return Q(`h est l'homothétie de centre O et de rapport ${k}. OA = ${d} cm. Calcule OA′, où A′ est l'image de A.`,k*d,`Avec un rapport k = ${k} positif, A′ est sur la demi-droite [OA) et OA′ = ${k} × OA = ${k} × ${d} = ${k*d} cm.`,{visual:homSvg(2)})}
 if(L===2){const k=pick(r,[-2,-3,-0.5,2,0.5,3]),ok=k<0?'De l\'autre côté de O':'Du même côté que A';
  return CH(`h est l'homothétie de centre O et de rapport ${NT(k)}. Où se trouve l'image A′ de A ?`,['Du même côté que A','De l\'autre côté de O','Sur le point O'],ok,`Si k > 0, A′ est sur la demi-droite [OA). Si k < 0, A′ est de l'autre côté de O. Ici k = ${NT(k)}, et OA′ = ${NT(Math.abs(k))} × OA.`,{visual:homSvg(k<0?-1:1.6)})}
 if(L===3){const k=pick(r,[2,3,0.5,-2,-3]),S=pick(r,[4,6,8,10,12,20]),k2=rd(k*k);return Q(`Une figure a une aire de ${S} cm². On lui applique une homothétie de rapport ${NT(k)}. Quelle est l'aire de l'image (en cm²) ?`,rd(k2*S),`Une homothétie de rapport k multiplie les longueurs par |k| et les aires par k². Ici k² = ${PR(k)}² = ${TRV3(k2)}. Aire : ${S} × ${TRV3(k2)} = ${TRV3(rd(k2*S))} cm².`)}
 const k=pick(r,[2,3,4,0.5,1.5,2.5]),d=pick(r,[2,4,6,8]),D=rd(k*d);return Q(`A′ est l'image de A par une homothétie de centre O et de rapport k positif. OA = ${d} cm et OA′ = ${TRV3(D)} cm. Que vaut k ?`,k,`k = ${fr('OA′','OA')} = ${fr(TRV3(D),d)} = ${TRV3(k)}. ${k>1?'k > 1 : c\'est un agrandissement.':'k < 1 : c\'est une réduction.'}`)}}];

SK3.vol=[
 {id:'boule',t:'Sphère et boule',g(r,L){const R=ri(r,2,12);
  if(L===1){const V=dg3(4/3*Math.PI*R**3);return Q(`Calcule le volume d'une boule de rayon ${R} cm, arrondi à l'unité (en cm³).`,V,`V = ${fr(4,3)} × π × r³ = ${fr(4,3)} × π × ${R}³ = ${fr(4,3)} × π × ${R**3} ≈ ${V} cm³.`)}
  if(L===2){const A=dg3(4*Math.PI*R*R);return Q(`Calcule l'aire d'une sphère de rayon ${R} cm, arrondie à l'unité (en cm²).`,A,`A = 4 × π × r² = 4 × π × ${R}² = 4 × π × ${R*R} ≈ ${A} cm².`)}
  if(L===3){const D=2*R,V=dg3(4/3*Math.PI*R**3);return Q(`Une balle a un diamètre de ${D} cm. Calcule son volume, arrondi à l'unité (en cm³).`,V,`Attention, la formule utilise le rayon : r = ${D} ÷ 2 = ${R} cm. V = ${fr(4,3)} × π × ${R}³ ≈ ${V} cm³.`)}
  const h=R*2,Vc=Math.PI*R*R*h,Vb=4/3*Math.PI*R**3,v=dg3(Vc-Vb);return Q(`Une boule de rayon ${R} cm est posée dans une boîte cylindrique de rayon ${R} cm et de hauteur ${h} cm. Calcule le volume restant dans la boîte, arrondi à l'unité (en cm³).`,v,`Cylindre : π × ${R}² × ${h} ≈ ${TRV3(r1t(Vc))} cm³. Boule : ${fr(4,3)} × π × ${R}³ ≈ ${TRV3(r1t(Vb))} cm³. Volume restant : π × ${R*R*h} − ${fr(4,3)} × π × ${R**3} ≈ ${v} cm³.`)}},
 {id:'reduc',t:'Agrandissement et réduction',g(r,L){const k=pick(r,[2,3,0.5,1.5]),kk=TRV3(k);
  if(L===1){const d=pick(r,[4,6,8,10,12]);return Q(`On ${k>1?'agrandit':'réduit'} une figure à l'échelle ${kk}. Un côté mesure ${d} cm. Combien mesure-t-il après (en cm) ?`,rd(k*d),`Les longueurs sont multipliées par k = ${kk} : ${d} × ${kk} = ${TRV3(rd(k*d))} cm.`)}
  if(L===2){const A=pick(r,[8,12,16,20,24]);return Q(`On ${k>1?'agrandit':'réduit'} une figure d'aire ${A} cm² à l'échelle ${kk}. Quelle est la nouvelle aire (en cm²) ?`,rd(k*k*A),`Les aires sont multipliées par k² = ${kk}² = ${TRV3(rd(k*k))} : ${A} × ${TRV3(rd(k*k))} = ${TRV3(rd(k*k*A))} cm².`)}
  if(L===3){const V=pick(r,[8,16,24,40,48]);return Q(`On ${k>1?'agrandit':'réduit'} un solide de volume ${V} cm³ à l'échelle ${kk}. Quel est le nouveau volume (en cm³) ?`,rd(k**3*V),`Les volumes sont multipliés par k³ = ${kk}³ = ${TRV3(rd(k**3))} : ${V} × ${TRV3(rd(k**3))} = ${TRV3(rd(k**3*V))} cm³.`)}
  const h=pick(r,[6,9,12,15]),p=pick(r,[[1,3],[2,3],[1,2]]),kh=p[0]/p[1],V=pick(r,[54,108,216,270]);
  return Q(`Un cône de hauteur ${h} cm et de volume ${V} cm³ est coupé par un plan parallèle à sa base, à ${TRV3(rd(h*kh))} cm du sommet. Le petit cône est une réduction du grand. Quel est son volume (en cm³) ?`,rd(V*kh**3),`Rapport de réduction : k = ${fr(TRV3(rd(h*kh)),h)} = ${fr(p[0],p[1])}. Les volumes sont multipliés par k³ = ${fr(p[0]**3,p[1]**3)} : ${V} × ${fr(p[0]**3,p[1]**3)} = ${TRV3(rd(V*kh**3))} cm³.`)}}
];

function papSvg(){return`<svg viewBox="0 0 300 180" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linejoin="round"><polygon points="150,95 50,165 250,165" fill="var(--hl)"/><polygon points="150,95 200,60 100,60" fill="var(--hl)"/><line x1="50" y1="165" x2="250" y2="165" stroke="var(--pen)"/><line x1="100" y1="60" x2="200" y2="60" stroke="var(--pen)"/></g><g font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="var(--ink)"><text x="158" y="100">A</text><text x="34" y="175">B</text><text x="256" y="175">C</text><text x="204" y="56">E</text><text x="84" y="56">D</text></g></svg>`}
/* ---- schémas cotés pour Pythagore et Thalès ---- */
const GT=(x,y,t,a='middle',c='var(--pen)',s=15)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-family="Inter,sans-serif" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
const GDIM=(P,Q,k,t)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],l=Math.hypot(dx,dy),n=[-dy/l*k,dx/l*k],a=[P[0]+n[0],P[1]+n[1]],b=[Q[0]+n[0],Q[1]+n[1]],m=1.9;
 return`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="var(--pen)" stroke-width="1.4"/><circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="2.2" fill="var(--pen)"/><circle cx="${b[0].toFixed(1)}" cy="${b[1].toFixed(1)}" r="2.2" fill="var(--pen)"/>`+GT((P[0]+Q[0])/2+n[0]*m,(P[1]+Q[1])/2+n[1]*m+5,t)};
function thSvgL(lab){lab=lab||{};const A=[160,24],B=[40,174],C=[290,174],E=[94,106.5],D=[231.5,106.5],P=p=>p.join(',');
 let s=`<svg viewBox="0 0 330 205" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linejoin="round"><polygon points="${P(A)} ${P(B)} ${P(C)}" fill="var(--hl)"/><line x1="${E[0]}" y1="${E[1]}" x2="${D[0]}" y2="${D[1]}" stroke="var(--pen)" stroke-width="3"/></g>`;
 s+=`<g font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="var(--ink)"><text x="154" y="18">A</text><text x="22" y="186">B</text><text x="296" y="186">C</text><text x="78" y="106">E</text><text x="238" y="106">D</text></g>`;
 if(lab.AE)s+=GT(116,90,lab.AE,'start');if(lab.AD)s+=GT(208,90,lab.AD,'end');if(lab.ED)s+=GT(163,126,lab.ED);if(lab.BC)s+=GT(165,198,lab.BC);
 if(lab.AB)s+=GDIM(A,B,18,lab.AB);if(lab.AC)s+=GDIM(A,C,-18,lab.AC);return s+'</svg>'}
function papSvgL(lab){lab=lab||{};const A=[150,95],B=[50,165],C=[250,165],E=[200,60],D=[100,60];
 let s=`<svg viewBox="0 0 300 200" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linejoin="round"><polygon points="150,95 50,165 250,165" fill="var(--hl)"/><polygon points="150,95 200,60 100,60" fill="var(--hl)"/><line x1="50" y1="165" x2="250" y2="165" stroke="var(--pen)" stroke-width="3"/><line x1="100" y1="60" x2="200" y2="60" stroke="var(--pen)" stroke-width="3"/></g><g font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="var(--ink)"><text x="158" y="100">A</text><text x="34" y="175">B</text><text x="256" y="175">C</text><text x="204" y="56">E</text><text x="84" y="56">D</text></g>`;
 if(lab.AE)s+=GT(184,92,lab.AE,'start');if(lab.AD)s+=GT(116,92,lab.AD,'end');if(lab.AB)s+=GT(92,124,lab.AB,'end');if(lab.AC)s+=GT(208,124,lab.AC,'start');if(lab.ED)s+=GT(150,50,lab.ED);if(lab.BC)s+=GT(150,188,lab.BC);return s+'</svg>'}
function ladderSvg(Lg,f){const s=Math.min(130/Lg,150/f),h=Math.sqrt(Lg*Lg-f*f),W=220,G=170,x0=W-f*s,y1=G-h*s;
 return`<svg viewBox="0 0 300 195" aria-hidden="true"><rect x="${W}" y="14" width="26" height="${G-14}" fill="var(--hl)" stroke="var(--ink)" stroke-width="2"/><line x1="20" y1="${G}" x2="280" y2="${G}" stroke="var(--ink)" stroke-width="2.5"/>
 <line x1="${x0.toFixed(1)}" y1="${G}" x2="${W}" y2="${y1.toFixed(1)}" stroke="var(--pen)" stroke-width="5" stroke-linecap="round"/><path d="M${W-14} ${G}v-14h14" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`
 +GT((x0+W)/2-14,(G+y1)/2-6,`${dec(Lg)} m`,'end')+GT((x0+W)/2,G+20,`${dec(f)} m`)+GT(W+34,(G+y1)/2+5,'?','start')+'</svg>'}
function ombreSvg(h,s,S){const ht=h*S/s,sc=Math.min(125/ht,200/(S+s)),g=170,x1=70,x2=x1+s*sc+50;
 const stick=`<line x1="${x1}" y1="${g}" x2="${x1}" y2="${(g-h*sc).toFixed(1)}" stroke="var(--ink)" stroke-width="4"/>`,tree=`<line x1="${x2}" y1="${g}" x2="${x2}" y2="${(g-ht*sc).toFixed(1)}" stroke="#8B5A2B" stroke-width="6"/><circle cx="${x2}" cy="${(g-ht*sc).toFixed(1)}" r="16" fill="#2E9E5B" opacity=".85"/>`;
 const ray=(x,hh,ss)=>`<line x1="${x}" y1="${(g-hh*sc).toFixed(1)}" x2="${(x+ss*sc).toFixed(1)}" y2="${g}" stroke="#E0A800" stroke-width="2" stroke-dasharray="5 4"/><line x1="${x}" y1="${g}" x2="${(x+ss*sc).toFixed(1)}" y2="${g}" stroke="var(--pen)" stroke-width="5"/>`;
 return`<svg viewBox="0 0 ${Math.max(300,x2+S*sc+30).toFixed(0)} 205" aria-hidden="true"><line x1="10" y1="${g}" x2="${(x2+S*sc+20).toFixed(1)}" y2="${g}" stroke="var(--ink)" stroke-width="2"/>${ray(x1,h,s)}${ray(x2,ht,S)}${stick}${tree}`
 +GT(x1-6,g-h*sc/2,`${dec(h)} m`,'end')+GT(x1+s*sc/2,g+22,`${dec(s)} m`)+GT(x2+S*sc/2,g+22,`${dec(S)} m`)+GT(x2-10,g-ht*sc/2,'?','end')+dsnF(x2+S*sc-19,30,'soleil')+'</svg>'}
function triG(a,b,c,la,lb,lc){const s=[a,b,c].sort((x,y)=>x-y),[p,q,R]=s,sc=230/R,cx=(R*R+p*p-q*q)/(2*R),cy=Math.sqrt(Math.max(p*p-cx*cx,1)),X0=35,Y0=165,A=[X0,Y0],B=[X0+R*sc,Y0],C=[X0+cx*sc,Y0-cy*sc];
 return`<svg viewBox="0 0 300 190" aria-hidden="true"><polygon points="${A.join(',')} ${B.join(',')} ${C.map(v=>v.toFixed(1)).join(',')}" fill="var(--hl)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`
 +GT((A[0]+B[0])/2,Y0+22,`${lc(R)}`)+GT((A[0]+C[0])/2-10,(A[1]+C[1])/2,`${lc(p)}`,'end')+GT((B[0]+C[0])/2+10,(B[1]+C[1])/2,`${lc(q)}`,'start')+'</svg>'}
SK3.pap=[{id:'papillon',t:'Configuration papillon',g(r,L){const k=pick(r,[2,3,4]),AE=ri(r,2,6),AB=AE*k,AD=ri(r,2,6),AC=AD*k,ED=ri(r,2,7),BC=ED*k;
 const head=`Les points E, A, B sont alignés dans cet ordre et les points D, A, C dans le même ordre. Les droites (ED) et (BC) sont parallèles.`;
 if(L===1)return Q(`${head} AE = ${AE} cm, AB = ${AB} cm et BC = ${BC} cm. Calcule ED (en cm).`,ED,THRED(THPAP,`AE = ${AE} cm ; AB = ${AB} cm et BC = ${BC} cm`,{AE,AB,BC},`<p style="text-align:center">ED = ${fr(`${AE} × ${BC}`,AB)} = ${ED}</p>`,`la longueur du segment [ED] est de ${ED} cm.`),{visual:papSvgL({AE:AE+' cm',AB:AB+' cm',BC:BC+' cm',ED:'?'})})
 if(L===2)return Q(`${head} AD = ${AD} cm, AE = ${AE} cm et AB = ${AB} cm. Calcule AC (en cm).`,AC,THRED(THPAP,`AD = ${AD} cm ; AE = ${AE} cm et AB = ${AB} cm`,{AE,AB,AD},`<p style="text-align:center">AC = ${fr(`${AD} × ${AB}`,AE)} = ${AC}</p>`,`la longueur du segment [AC] est de ${AC} cm.`),{visual:papSvgL({AD:AD+' cm',AE:AE+' cm',AB:AB+' cm',AC:'?'})})
 if(L===3)return Q(`${head} AD = ${AD} cm, AC = ${AC} cm et ED = ${ED} cm. Calcule BC (en cm).`,BC,THRED(THPAP,`AD = ${AD} cm ; AC = ${AC} cm et ED = ${ED} cm`,{AD,AC,ED},`<p style="text-align:center">BC = ${fr(`${ED} × ${AC}`,AD)} = ${BC}</p>`,`la longueur du segment [BC] est de ${BC} cm.`),{visual:papSvgL({AD:AD+' cm',AC:AC+' cm',ED:ED+' cm',BC:'?'})})
 const ok=r()<.5,AB2=ok?AB:AB+pick(r,[-1,1]);
 return YN(`Les points E, A, B sont alignés dans cet ordre et les points D, A, C dans le même ordre. AE = ${AE} cm, AB = ${AB2} cm, AD = ${AD} cm et AC = ${AC} cm. Les droites (ED) et (BC) sont-elles parallèles ?`,ok,THREC(THPAP,`AE = ${AE} cm ; AB = ${AB2} cm ; AD = ${AD} cm et AC = ${AC} cm`,`${fr('AE','AB')} = ${fr(AE,AB2)}`,`${fr('AD','AC')} = ${fr(AD,AC)}`,ok)+`<p><i>Produits en croix : ${AE} × ${AC} = ${AE*AC} et ${AB2} × ${AD} = ${AB2*AD}.</i></p>`,{visual:papSvgL({AE:AE+' cm',AB:AB2+' cm',AD:AD+' cm',AC:AC+' cm'})})}}];

SK3.carre=[{id:'carre',t:'Équations x² = a',g(r,L){const S=v=>`S = {${v.join(' ; ')}}`;
 let a,txt,sol;
 if(L===1){const k=ri(r,2,12);a=k*k;txt=`x² = ${a}`;sol=[n2s(-k),String(k)]}
 else if(L===2){const k=ri(r,2,9);a=pick(r,[k*k,-k*k,0]);txt=`x² = ${n2s(a)}`;sol=a>0?[n2s(-k),String(k)]:a===0?['0']:[]}
 else if(L===3){const k=ri(r,2,9),c=nz3(r,-9,9);a=k*k;txt=`x² ${c<0?'−':'+'} ${Math.abs(c)} = ${n2s(a+c)}`;sol=[n2s(-k),String(k)]}
 else{const k=ri(r,2,6),m=ri(r,2,5);a=k*k;txt=`${m}x² = ${m*a}`;sol=[n2s(-k),String(k)]}
 const k=Math.sqrt(Math.abs(a)),ok=sol.length?S(sol):'Pas de solution',ch=a===0?[ok,'Pas de solution',S(['−1','1']),'Tous les nombres']:[...new Set([ok,S([String(k)]),S([n2s(-k),String(k)]),'Pas de solution',S([String(Math.abs(a))])])].slice(0,4);
 return CH(`Résous l'équation ${txt}.`,shuf(r,ch),ok,(L>=3?`On isole x² : x² = ${a}. `:'')+(a>0?`Un nombre positif a deux racines carrées opposées : x = √${a} = ${k} ou x = −√${a} = −${k}.`:a===0?'x² = 0 a une seule solution : 0.':'Un carré est toujours positif ou nul : x² = '+n2s(a)+' n\'a pas de solution.'))}}];

SK3.etendue=[{id:'etendue',t:'Étendue et valeur manquante',g(r,L){
 const n=L===1?5:L===2?7:6,s=Array.from({length:n},()=>ri(r,4,20)),mx=Math.max(...s),mn=Math.min(...s);
 if(L<=2)return Q(`Série de notes : ${s.join(' ; ')}. Calcule l'étendue de la série.`,mx-mn,`Étendue = plus grande valeur − plus petite valeur = ${mx} − ${mn} = ${mx-mn}.`)
 if(L===3){let m,t,v,g=0;do{v=Array.from({length:n-1},()=>ri(r,6,18));m=ri(r,9,14);t=n*m-v.reduce((a,b)=>a+b,0)}while((t<0||t>20)&&++g<500);if(t<0||t>20){v=[10,12,9,14,11];m=11;t=n*m-56}
  return Q(`Voici ${n-1} notes : ${v.join(' ; ')}. Quelle doit être la ${n}e note pour que la moyenne soit ${m} ?`,t,`Il faut une somme de ${n} × ${m} = ${n*m}. Les ${n-1} notes font ${v.reduce((a,b)=>a+b,0)}. Il manque ${n*m} − ${v.reduce((a,b)=>a+b,0)} = ${t}.`)}
 const e=ri(r,6,14),lo=ri(r,2,8);return Q(`Une série a une étendue de ${e} et sa plus petite valeur est ${lo}. Quelle est sa plus grande valeur ?`,lo+e,`Étendue = max − min, donc max = min + étendue = ${lo} + ${e} = ${lo+e}.`)}}];

SK3.pgcd=[{id:'mix',t:'Diviseurs, premiers et PGCD',g(r,L){return genArith(r)}}];

Object.assign(METH,{
 'trigo3/formule':'Je repère l\'hypoténuse (en face de l\'angle droit), puis le côté adjacent et le côté opposé à l\'angle. SOH CAH TOA.',
 'trigo3/longueur':'J\'écris la formule avec les lettres, je remplace par les nombres, puis je fais le produit en croix. Calculatrice en mode degrés.',
 'trigo3/angle':'J\'écris la formule avec les lettres, je remplace, puis j\'utilise cos⁻¹, sin⁻¹ ou tan⁻¹ à la calculatrice.',
 'trigo3/exo':'On sait que (triangle rectangle, données), Or (la formule avec les lettres, puis les nombres), Donc (une phrase avec l\'unité).',
 'affines3/image':'Je remplace x par le nombre, entre parenthèses s\'il est négatif. Pour un antécédent, je résous f(x) = le nombre.',
 'affines3/coef':'f(x) = ax + b : a est devant x, b est le nombre seul. Avec deux points : a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁).',
 'affines3/lin':'Linéaire : f(x) = ax, pas de nombre seul. Augmenter de t % : × (1 + t/100). Diminuer : × (1 − t/100).',
 'affines3/exo':'J\'écris chaque tarif comme une fonction, je calcule les images, puis je compare. Pour l\'égalité, je résous l\'équation.',
 'transfo3/homo':'k > 0 : même côté que A ; k < 0 : de l\'autre côté de O. Longueurs × |k|, aires × k².',
 'volumes3/boule':'V = 4/3 × π × r³ et A = 4 × π × r². Toujours avec le rayon, pas le diamètre.',
 'volumes3/reduc':'Longueurs × k, aires × k², volumes × k³.',
 'thales3/papillon':'Même rédaction que Thalès : alignés dans cet ordre, dans le même ordre, droites parallèles, égalité avec les lettres puis les nombres.',
 'equations3/carre':'J\'isole x². Si x² = a avec a > 0 : deux solutions √a et −√a. a = 0 : une solution. a < 0 : aucune.',
 'stats3/etendue':'Étendue = plus grande valeur − plus petite valeur. Valeur manquante : somme voulue = effectif × moyenne.'});

const RULE=s=>`<div class="rule">${s}</div>`,EX=s=>`<p class="ex"><span class="note">Exemple</span>${s}</p>`,TIP=s=>`<p class="tip">Coup de pouce : ${s}</p>`;
const L3={
 trigo3:`<p class="sub">Dans un triangle rectangle, relier un angle et deux côtés.</p>${trSvg('A',{AB:'adjacent',BC:'opposé',AC:'hypoténuse'})}
${RULE(`<div style="margin:.2em 0 .6em">cos(Â) = ${fr('côté adjacent','hypoténuse')}</div><div style="margin:.6em 0">sin(Â) = ${fr('côté opposé','hypoténuse')}</div><div style="margin:.6em 0 .2em">tan(Â) = ${fr('côté opposé','côté adjacent')}</div>`)}
<p>Pour s'en souvenir : SOH CAH TOA.</p>
${EX(`ABC rectangle en B, Â = 40° et AC = 8 cm. cos(Â) = ${fr('AB','AC')}, donc AB = 8 × cos(40°) ≈ 6,1 cm.`)}
<h3>Calculer un angle</h3>${RULE(`On calcule le rapport, puis on utilise cos<sup>−1</sup>, sin<sup>−1</sup> ou tan<sup>−1</sup> à la calculatrice (en mode degrés).`)}
${TIP('rédige comme Pythagore et Thalès : On sait que, Or (formule avec les lettres puis les nombres), Donc.')}`,
 affines3:`<p class="sub">f(x) = ax + b : une droite.</p>
${RULE('Une fonction affine s\'écrit f(x) = ax + b. a est le coefficient directeur, b l\'ordonnée à l\'origine. Sa représentation graphique est une droite.')}
${RULE('Si b = 0, f(x) = ax est linéaire : elle traduit une situation de proportionnalité. Sa droite passe par l\'origine.')}
${EX(`f(x) = 3x − 2 : f(4) = 3 × 4 − 2 = 10.`)}
<h3>Coefficient directeur</h3>${RULE(`a = ${fr('f(x₂) − f(x₁)','x₂ − x₁')}`)}
${RULE('Augmenter de t % revient à multiplier par 1 + t/100 ; diminuer de t %, par 1 − t/100.')}
${TIP('pour un antécédent, on résout l\'équation f(x) = le nombre donné.')}`};
L3.puissances3=(LESSONS.puissances||'')+`<h3>Racines carrées</h3>${RULE('√a est le nombre positif dont le carré est a. √(a × b) = √a × √b.')}${EX('√50 = √25 × √2 = 5√2.')}`;
L3.litteral3=(LESSONS.litteral||'')+`<h3>Identités remarquables</h3>${RULE('(a + b)² = a² + 2ab + b² &nbsp; (a − b)² = a² − 2ab + b² &nbsp; (a − b)(a + b) = a² − b²')}${EX('x² − 9 = (x − 3)(x + 3).')}`;
L3.equations3=(LESSONS.equations||'')+`<h3>Équation produit nul</h3>${RULE('Un produit est nul si et seulement si l\'un de ses facteurs est nul : (x − 2)(x + 5) = 0 donne x = 2 ou x = −5.')}<h3>Équation x² = a</h3>${RULE('Si a > 0 : deux solutions, √a et −√a. Si a = 0 : une solution, 0. Si a < 0 : aucune solution.')}`;
L3.fonctions3=LL.fonctions2||'';
L3.prop3=(LESSONS.proportionnalite||'')+`<h3>Évolutions</h3>${RULE('Augmenter de t % : × (1 + t/100). Diminuer de t % : × (1 − t/100). Deux évolutions successives : on multiplie les coefficients.')}`;
L3.thales3=(LESSONS.thales||'')+`<h3>La configuration papillon</h3>${papSvg()}${RULE(`Les points E, A, B sont alignés dans cet ordre, les points D, A, C dans le même ordre, et (ED) // (BC). On a encore ${fr('AE','AB')} = ${fr('AD','AC')} = ${fr('ED','BC')}.`)}`;
L3.transfo3=(LESSONS.transfo||'')+`<h3>Homothéties</h3>${RULE('L\'homothétie de centre O et de rapport k envoie A sur A′ avec OA′ = |k| × OA. Si k > 0, A′ est du même côté que A ; si k < 0, de l\'autre côté de O.')}${RULE('Les longueurs sont multipliées par |k|, les aires par k².')}`;
L3.volumes3=(LESSONS.volumes||'')+`<h3>La boule</h3>${RULE(`V = ${fr(4,3)} × π × r³ &nbsp; Aire de la sphère : A = 4 × π × r²`)}<h3>Agrandissement et réduction</h3>${RULE('Dans un agrandissement ou une réduction de rapport k : longueurs × k, aires × k², volumes × k³.')}`;
L3.stats3=(LESSONS.stats||'')+`<h3>Étendue</h3>${RULE('Étendue = plus grande valeur − plus petite valeur. Elle mesure la dispersion de la série.')}`;
L3.probas3=LESSONS.probas||'';
Object.assign(LESSONS,L3);


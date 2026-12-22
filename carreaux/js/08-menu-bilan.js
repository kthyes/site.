/* ---------- menu ---------- */
const NAVL=[['','Accueil'],['cahiers','Mes cahiers','cahiers'],['bilan','Mon bilan'],['hangar','Hangar'],['classe','Ma classe'],['sauvegarde','Sauvegarde']];
const PROFL=[['prof-eval','Évaluations'],['prof','Fiches d\'exercices'],['projo','Projection en classe'],['prof-suivi','Classes en ligne'],['prof-classe','Suivi par codes']];
function navCur(){const h=location.hash.slice(1);if(/^(niveau|lecon|cours)-/.test(h))return'cahiers';if(/^prof|^projo/.test(h))return'prof';return h}
function renderNav(){const n=$('#mnav');if(!n)return;const cur=navCur(),po=profOk();
 n.innerHTML=NAVL.map(([h,t,dd])=>dd?`<button type="button" class="nv-b${cur===h?' on':''}" data-dd="${dd}" aria-haspopup="true" aria-expanded="false">${t} <span aria-hidden="true">▾</span></button>`:`<a class="nv-a" href="#${h}"${cur===h?' aria-current="page"':''}>${t}</a>`).join('')+(po?`<button type="button" class="nv-b nv-prof${cur==='prof'?' on':''}" data-dd="prof" aria-haspopup="true" aria-expanded="false">Espace prof <span aria-hidden="true">▾</span></button>`:'');
 const P=$('#mpanel');P.innerHTML=`<a href="#">Accueil</a><p class="mp-h">Mes cahiers</p><div class="mp-sub">${LEVELS.map(L=>`<a href="#niveau-${L.id}">${L.label}</a>`).join('')}</div><a href="#bilan">Mon bilan</a><a href="#hangar">Hangar <small>✦ ${credits()} crédits</small></a><a href="#classe">Ma classe</a><a href="#sauvegarde">Sauvegarde</a>${po?`<p class="mp-h prof">Espace prof</p><div class="mp-sub">${PROFL.map(([h,t])=>`<a href="#${h}">${t}</a>`).join('')}</div>`:''}`;
 const b=$('#burgerB');if(b)b.onclick=()=>{const o=P.hidden;P.hidden=!o;b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');document.body.classList.toggle('mp-open',o)}}
function closeMenus(){const d=$('#ddm');if(d)d.hidden=true;document.querySelectorAll('[data-dd]').forEach(b=>b.setAttribute('aria-expanded','false'));const P=$('#mpanel'),b=$('#burgerB');if(P&&!P.hidden){P.hidden=true;document.body.classList.remove('mp-open');if(b)b.setAttribute('aria-expanded','false')}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dd]'),d=$('#ddm');if(!d)return;
 if(b){e.preventDefault();const k=b.dataset.dd,open=!d.hidden&&d.dataset.k===k;closeMenus();if(open)return;
  d.dataset.k=k;d.innerHTML=k==='cahiers'?LEVELS.map(L=>`<a href="#niveau-${L.id}">Cahier de ${L.label}${L.sub?` <small>${L.sub}</small>`:''}</a>`).join('')+`<a href="#cahiers" class="dd-all">Tous les cahiers</a>`:PROFL.map(([h,t])=>`<a href="#${h}">${t}</a>`).join('')+`<button type="button" id="profOut">Quitter le mode prof sur cet appareil</button>`;
  const r=b.getBoundingClientRect();d.style.top=(r.bottom+6)+'px';d.style.left=Math.min(r.left,innerWidth-250)+'px';d.hidden=false;b.setAttribute('aria-expanded','true');
  const po=$('#profOut');if(po)po.onclick=()=>{try{localStorage.removeItem('carreaux_prof')}catch(_){}window._profOk=0;closeMenus();toast('Mode prof fermé sur cet appareil');location.hash='';route()};return}
 if(!d.hidden&&!e.target.closest('#ddm'))closeMenus();if(e.target.closest('#ddm a,#mpanel a'))setTimeout(closeMenus,0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
window.addEventListener('hashchange',closeMenus);

/* ---------- bilan ---------- */
function renderBilan(){
  const lvl=Math.floor(S.xp/100)+1,st=shownStreak(),due=Object.keys(S.rev||{}).filter(k=>findSk(k)).length;
  const blocks=LEVELS.map(L=>{
    const rows=L.chapters.filter(c=>c.gen).map(c=>{const k=L.id+'/'+c.id,b=S.best[k]||0,ex=(S.exams||{})[k];
      const ms=c.skills?c.skills.map(s=>mastery(skKey(L,c,s))):[],avg=ms.length?Math.round(ms.reduce((a,x)=>a+x,0)/ms.length):null;
      if(!b&&ex==null&&!avg)return null;
      return`<div class="br"><span class="br-t">${c.title}</span><span class="br-p">${pal(c,b)}</span><span class="br-n">${ex!=null?ex+'/20':'–'}</span><span class="br-j">${avg!=null?`<span class="jauge"><i style="width:${avg}%"></i></span>`:''}</span></div>`}).filter(Boolean);
    const tot=L.chapters.filter(c=>c.gen).length;
    return rows.length?`<h2 class="b-lv" style="--c:${L.hex}">Cahier de ${L.label} <small>${rows.length} chapitre${rows.length>1?'s':''} commencé${rows.length>1?'s':''} sur ${tot}</small></h2><div class="br br-h"><span>Chapitre</span><span>Paliers</span><span>Note</span><span>Jauge</span></div>${rows.join('')}`:''}).join('');
  app.innerHTML=`<a class="crumb" href="#">Accueil</a>
  <section class="card bilan"><div class="b-head"><div><span class="b-name">${S.name?esc(S.name):'Élève'}${TTL()?`<span class="me-ttl">${esc(TTL())}</span>`:''}</span><h1>Mon bilan</h1><p>${frDate(today())}</p></div>
  <div class="b-stats"><span><b>${lvl}</b>niveau</span><span><b>${S.xp}</b>XP</span><span><b>${st}</b>jour${st>1?'s':''} d'affilée</span><span><b>${S.badges.length}</b>badges</span></div></div>
  ${blocks||'<p>Tu n\'as pas encore commencé de chapitre. Lance un palier Bronze pour démarrer ton bilan.</p>'}
  <p class="b-foot">${due?`${due} compétence${due>1?'s':''} en cours de révision.`:'Aucune compétence en révision.'}</p></section>
  <p class="hint" style="margin-top:16px">Fais une capture d'écran de ce bilan pour l'envoyer à ton professeur.</p>`;
}

const METH={
'relatifs4/mult':'Je compte les signes « − » : pair → résultat positif, impair → résultat négatif. Puis je multiplie (ou divise) les distances à zéro.',
'relatifs4/ecrit':'Je retire les parenthèses avec la règle des signes (− (−a) = + a), puis je calcule de gauche à droite.',
'relatifs4/prio':'Ordre : parenthèses, puis × et ÷ de gauche à droite, puis + et −. Un seul calcul prioritaire par ligne.',
'relatifs4/pb':'Je traduis chaque étape de l\'énoncé par une addition ou une soustraction de relatifs.',
'fractions4/add':'Je mets les fractions au même dénominateur (un multiple commun), puis j\'additionne les numérateurs. Je simplifie à la fin.',
'fractions4/mult':'Je multiplie les numérateurs entre eux et les dénominateurs entre eux (règle des signes d\'abord), puis je simplifie.',
'fractions4/div':'Diviser par une fraction, c\'est multiplier par son inverse (on échange numérateur et dénominateur).',
'puissances/calc':'aⁿ = a × a × … × a (n facteurs). Attention : (−a)² est positif, mais −a² est négatif. a⁻ⁿ = 1 / aⁿ.',
'puissances/regles':'Même base : aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐˣⁿ. On ne travaille que sur les exposants.',
'puissances/sci':'Écriture scientifique : a × 10ⁿ avec un seul chiffre non nul avant la virgule. Je compte de combien de rangs la virgule se décale.',
'arith4/premier':'Je teste la divisibilité par 2, 3, 5, 7, 11, 13… et je m\'arrête quand le carré du diviseur dépasse le nombre.',
'arith4/decomp':'Je divise par le plus petit nombre premier possible, et je recommence avec le quotient jusqu\'à obtenir 1.',
'arith4/irred':'Je décompose numérateur et dénominateur en facteurs premiers et je simplifie les facteurs communs.',
'litteral/calc':'Je remplace chaque lettre par sa valeur (entre parenthèses si elle est négative) et je remets les signes × cachés.',
'litteral/reduire':'Je regroupe les termes de même famille : les x avec les x, les nombres avec les nombres. Un − devant une parenthèse change tous les signes.',
'litteral/dev':'Distributivité : k(a + b) = ka + kb ; (a + b)(c + d) = ac + ad + bc + bd. Factoriser, c\'est faire l\'inverse.',
'equations/test':'Je calcule chaque membre séparément en remplaçant x, puis je compare les deux résultats.',
'equations/resoudre':'Étape 1 : les x d\'un côté. Étape 2 : les nombres de l\'autre. Étape 3 : je divise par le coefficient de x.',
'equations/pb':'Je choisis l\'inconnue, je mets le problème en équation, je résous, puis je conclus par une phrase.',
'angles/paral':'Droites parallèles coupées par une sécante : angles alternes-internes et correspondants égaux (et réciproquement).',
'angles/triangle':'La somme des angles d\'un triangle vaut 180°. Dans un triangle isocèle, les deux angles à la base sont égaux.',
'pythagore/hyp':'Je repère l\'hypoténuse (en face de l\'angle droit). Pythagore : hyp² = côté² + côté². Puis racine carrée.',
'pythagore/cote':'Pythagore : hyp² = côté² + côté², donc côté² = hyp² − autre côté². Puis racine carrée.',
'pythagore/recip':'Je calcule séparément le carré du plus grand côté et la somme des carrés des deux autres. Égalité : rectangle (réciproque). Sinon : pas rectangle (contraposée).',
'thales/calc':'On sait que (points alignés dans cet ordre, puis dans le même ordre + droites parallèles). Or Thalès : AE/AB = AD/AC = ED/BC. Donc produit en croix.',
'thales/recip':'Je calcule séparément les deux quotients (ou les produits en croix). Égaux : parallèles (réciproque). Sinon : non parallèles.',
'thales/pb':'Je repère la configuration de Thalès (droites parallèles), j\'écris l\'égalité des quotients et j\'utilise le produit en croix.',
'transfo/reco':'Glisser = translation ; tourner autour d\'un point = rotation ; retourner (plier) = symétrie axiale ; demi-tour = symétrie centrale.',
'transfo/prop':'Les transformations conservent longueurs, angles et aires. Une rosace à n motifs : rotation de 360° ÷ n.',
'volumes/elements':'Pyramide à base de n côtés : n + 1 faces, 2n arêtes, n + 1 sommets.',
'volumes/pyr':'Volume d\'une pyramide = aire de la base × hauteur ÷ 3. Je calcule d\'abord l\'aire de la base.',
'volumes/cone':'Volume d\'un cône = π × r² × h ÷ 3. 1 cm³ = 1 mL.',
'proportionnalite/tableau':'Je passe par l\'unité (prix d\'un kilo, distance en 1 h), puis je multiplie.',
'proportionnalite/pct':'t % de N = N × t ÷ 100. Augmenter de t % : × (1 + t/100). Baisser de t % : × (1 − t/100).',
'proportionnalite/durees':'1 h = 60 min. La partie décimale d\'heures se multiplie par 60 pour obtenir des minutes.',
'stats/moy':'Moyenne = somme des valeurs ÷ nombre de valeurs (pondérée : chaque valeur × son coefficient ÷ somme des coefficients).',
'stats/med':'Je range les valeurs dans l\'ordre croissant. La médiane partage la série en deux groupes de même effectif.',
'stats/freq':'Fréquence = effectif de la valeur ÷ effectif total (× 100 pour l\'avoir en %).',
'probas/simple':'Issues équiprobables : P = nombre d\'issues favorables ÷ nombre total d\'issues.',
'probas/contraire':'P(non A) = 1 − P(A).',
'entiers6/ecrire':'J\'écris le nombre dans le tableau des classes (millions, mille, unités). Vingt et cent prennent un s seulement s\'ils terminent le nombre ; mille est invariable.',
'entiers6/comparer':'Le nombre qui a le plus de chiffres est le plus grand. À nombre de chiffres égal, je compare de gauche à droite.',
'entiers6/abscisse':'Je cherche la valeur d\'une graduation, puis je compte les graduations depuis l\'origine.',
'decimaux6/rangs':'Dans le tableau : unités, puis dixièmes (1/10), centièmes (1/100), millièmes (1/1000).',
'decimaux6/comparer':'J\'écris les nombres avec autant de décimales, puis je compare rang par rang.',
'decimaux6/arrondi':'Je regarde le chiffre juste après le rang demandé : de 0 à 4 je garde, de 5 à 9 j\'augmente.',
'operations6/addsub':'J\'aligne les virgules et je complète avec des 0.',
'operations6/mult':'Je calcule sans les virgules, puis je place autant de décimales qu\'il y en a dans les facteurs. Ordre de grandeur pour vérifier.',
'operations6/prio':'Ordre : parenthèses, puis ×, puis + et −. Pour calculer astucieusement, je cherche les paires qui font 10, 100…',
'division6/eucl':'Dividende = diviseur × quotient + reste, avec reste < diviseur.',
'division6/divis':'Par 2 : unités paires. Par 5 : 0 ou 5. Par 10 : 0. Par 3 ou 9 : somme des chiffres. Par 4 : deux derniers chiffres.',
'division6/decimale':'÷ 10, 100… : la virgule se décale vers la gauche. Je peux multiplier dividende et diviseur par le même nombre.',
'fractions/egal':'Je multiplie (ou divise) numérateur ET dénominateur par le même nombre.',
'fractions/quantite':'Prendre a/b de N : je divise N par b, puis je multiplie par a.',
'fractions/comparer':'Même dénominateur : je compare les numérateurs. Même numérateur : la plus grande a le plus petit dénominateur.',
'droites6/notation':'Crochet : la ligne s\'arrête au point. Parenthèse : la ligne continue. Sans rien : c\'est une longueur.',
'droites6/mesures':'Le milieu partage un segment en deux longueurs égales. Le diamètre est le double du rayon.',
'droites6/appartient':'Je regarde si le point est sur la ligne ET dans la bonne partie : entre les deux points pour un segment, du bon côté de l\'origine pour une demi-droite.',
'perp6/props':'On sait que… Or (propriété)… Donc… Je cherche la propriété qui commence par ce que je sais.',
'perp6/distance':'Deux droites parallèles sont partout à la même distance l\'une de l\'autre.',
'perp6/figure':'Sans codage, je vérifie à l\'équerre. Avec codage, j\'utilise les propriétés : deux perpendiculaires à une même droite sont parallèles.',
'angles6/nature':'Aigu < 90° ; droit = 90° ; obtus entre 90° et 180° ; plat = 180°. Horloge : 30° par heure.',
'angles6/mesure':'Je repère si l\'angle est aigu ou obtus pour choisir la bonne graduation. Angle droit = 90°, angle plat = 180°.',
'angles6/voir':'Je compare avec l\'angle droit, puis j\'estime. Un angle plat mesure 180°.',
'triangles6/nature':'Je compare avec les définitions : côtés égaux, angles droits, diagonales.',
'triangles6/perimetre':'Périmètre = somme des longueurs des côtés.',
'triangles6/codage':'Les traits identiques codent des longueurs égales, le petit carré un angle droit. Je me fie au codage, pas à l\'œil.',
'symetrie6/axes':'J\'imagine qu\'on plie la figure : les deux moitiés doivent se superposer.',
'symetrie6/props':'La symétrie axiale conserve les longueurs, les angles, les aires. Un point de la médiatrice est à égale distance des extrémités.',
'symetrie6/figure':'Pour chaque sommet, je compte les carreaux jusqu\'à l\'axe : le symétrique est à la même distance, de l\'autre côté.',
'aires6/perim':'Rectangle : 2 × (L + l). Carré : 4 × c. Cercle : 2 × π × r.',
'aires6/aire':'Rectangle : L × l. Triangle rectangle : a × b ÷ 2. Disque : π × r × r.',
'volumes6/volume':'Pavé : L × l × h. Cube : c × c × c. 1 000 cm³ = 1 L.',
'volumes6/unites':'1 dm³ = 1 L ; 1 cm³ = 1 mL ; 1 m³ = 1 000 L.',
'volumes6/solides':'Pavé et cube : 6 faces, 12 arêtes, 8 sommets.',
'prop6/quatrieme':'Je passe par l\'unité, ou je multiplie / additionne les colonnes.',
'prop6/reconnaitre':'Je divise chaque nombre du bas par celui du haut : toujours le même résultat → proportionnalité.',
'prop6/durees':'1 h = 60 min ; 1 min = 60 s. 0,1 h = 6 min.',
'donnees6/tableau':'Je lis à l\'intersection de la ligne et de la colonne. Pourcentage = part ÷ total × 100.',
'donnees6/diagramme':'Je lis la hauteur de chaque barre sur l\'axe vertical, en respectant l\'échelle.',
'calcul5/prio':'Je recopie l\'expression et je fais un seul calcul prioritaire par ligne : parenthèses, puis × ÷, puis + −.',
'calcul5/distrib':'k × (a + b) = k × a + k × b. J\'écris 102 = 100 + 2 ou 98 = 100 − 2.',
'calcul5/divis':'On sait que (somme des chiffres)… Or (critère de divisibilité)… Donc…',
'calcul5/decdiv':'Je multiplie dividende et diviseur par 10 ou 100 pour diviser par un entier.',
'relatifs/comparer':'Un négatif est plus petit qu\'un positif. Entre deux négatifs, le plus petit est le plus loin de zéro.',
'relatifs/addsub':'Je transforme les soustractions en additions de l\'opposé, puis j\'additionne de gauche à droite.',
'relatifs/repere':'Coordonnées (abscisse ; ordonnée) : d\'abord l\'axe horizontal, puis l\'axe vertical.',
'fractions5/comparer':'Je mets au même dénominateur (multiple commun), puis je compare les numérateurs.',
'fractions5/addsub':'Même dénominateur obligatoire. On n\'additionne jamais les dénominateurs !',
'fractions5/quantite':'Prendre a/b de N : N ÷ b × a. t % = t/100.',
'carres5/carre':'a² = a × a (et non a × 2). a³ = a × a × a.',
'carres5/expr':'Les carrés et les cubes passent avant les multiplications.',
'litteral5/calc':'Je remplace la lettre par sa valeur et je remets le signe × caché.',
'litteral5/tester':'D\'une part, je calcule le membre de gauche ; d\'autre part, celui de droite ; puis je compare.',
'litteral5/dev':'k(a + b) = ka + kb. Réduire : je regroupe les termes de même nature.',
'litteral5/equa':'x + b = c → x = c − b. ax = c → x = c ÷ a. Je vérifie la solution.',
'angles5/vocab':'Complémentaires : somme 90°. Supplémentaires : somme 180°. Opposés par le sommet : égaux.',
'angles5/paral':'Parallèles coupées par une sécante → angles alternes-internes et correspondants égaux.',
'angles5/figure':'Si les angles alternes-internes (ou correspondants) sont égaux, les droites sont parallèles ; sinon, elles ne le sont pas.',
'triangles5/somme':'La somme des angles d\'un triangle vaut 180°.',
'triangles5/constr':'Inégalité triangulaire : la plus grande longueur doit être plus petite que la somme des deux autres.',
'triangles5/aire':'Aire du triangle = base × hauteur ÷ 2.',
'para5/props':'Parallélogramme : côtés opposés égaux, angles opposés égaux, diagonales qui se coupent en leur milieu.',
'para5/aire':'Aire du parallélogramme = base × hauteur. 1 m² = 10 000 cm².',
'para5/codage':'Diagonales de même milieu : parallélogramme. + même longueur : rectangle. + perpendiculaires : losange. Les deux : carré.',
'symc5/props':'La symétrie centrale conserve longueurs, angles et aires ; l\'image d\'une droite est une droite parallèle.',
'symc5/centre':'O est centre de symétrie si un demi-tour autour de O laisse la figure identique.',
'symc5/figure':'Chaque point et son image sont alignés avec O, de part et d\'autre, à la même distance.',
'solides5/elements':'Prisme à base de n côtés : n + 2 faces, 3n arêtes, 2n sommets.',
'solides5/volume':'Prisme et cylindre : aire de la base × hauteur. Cylindre : π × r² × h.',
'solides5/disque':'Aire du disque : π × r². Périmètre : 2 × π × r.',
'prop5/quatrieme':'Passer par l\'unité ou utiliser la linéarité. Distance = vitesse × durée.',
'prop5/pct':'t % de N = N × t ÷ 100. Échelle = distance sur le plan ÷ distance réelle (même unité).',
'prop5/reconnaitre':'Je calcule les quotients : tous égaux → proportionnalité (points alignés avec l\'origine).',
'fonctions5/expr':'Je remplace la grandeur par sa valeur dans la formule.',
'fonctions5/graph':'Je pars de l\'axe de la grandeur connue, je vais jusqu\'à la courbe, je lis sur l\'autre axe.',
'stats5/freq':'Fréquence = effectif ÷ effectif total. Angle du secteur = fréquence × 360°.',
'stats5/moy':'Moyenne = somme des valeurs ÷ nombre de valeurs.',
'probas5/proba':'P = issues favorables ÷ issues possibles. Impossible : 0 ; certain : 1.',
'probas5/freq':'Sur un grand nombre d\'essais, la fréquence se rapproche de la probabilité.',
'algo5/prog':'Je suis le programme instruction par instruction, en notant la valeur des variables.',
'algo5/boucle':'Une boucle « répéter n fois » répète les instructions n fois. Polygone régulier : tourner de 360 ÷ n.'
};

METH['symetrie6/point']='Je compte les carreaux entre le point et l\'axe, puis je reporte la même distance de l\'autre côté, perpendiculairement à l\'axe.';
METH['symc5/point']='Symétrie centrale : O est le milieu du segment [AA′], je refais le trajet de A à O depuis O. Symétrie axiale : je reporte la distance de l\'autre côté de l\'axe.';

METH['operations6/poser']='J\'aligne les chiffres de même rang (et les virgules), je complète avec des 0, je calcule de droite à gauche sans oublier les retenues.';
METH['division6/poser']='Je divise étape par étape : combien de fois le diviseur dans le nombre ? J\'écris le chiffre au quotient, je soustrais, puis j\'abaisse le chiffre suivant.';


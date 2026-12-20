/* ---------- leçons ---------- */
const barSvg=`<svg viewBox="0 0 320 60" width="320"><g stroke="var(--ink)" stroke-width="2.5">${[0,1,2,3].map(i=>`<rect x="${4+i*78}" y="6" width="78" height="44" fill="${i<3?'var(--fluo)':'var(--card)'}"/>`).join('')}</g></svg>`;
const lineSvg=`<svg viewBox="0 0 340 70" width="340"><line x1="10" y1="30" x2="330" y2="30" stroke="var(--ink)" stroke-width="2.5"/>${Array.from({length:11},(_,i)=>{const x=20+i*30,v=i-5;return`<line x1="${x}" y1="22" x2="${x}" y2="38" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="60" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" fill="${v<0?'var(--red)':v>0?'var(--green)':'var(--ink)'}" font-weight="700">${v<0?M+(-v):v}</text>`}).join('')}<circle cx="170" cy="30" r="6" fill="var(--fluo)" stroke="var(--ink)" stroke-width="2"/></svg>`;

const LESSONS={
fractions:`<p class="sub">Partager, prendre une part, simplifier.</p>
<h3>Une fraction, c'est un partage</h3>
<p>${fr(3,4)} : on partage en <b>4</b> parts égales et on en prend <b>3</b>.</p>${barSvg}
<div class="rule">Pour prendre ${fr('a','b')} d'une quantité : on divise par b, puis on multiplie par a.</div>
<p class="ex"><span class="note">Exemple</span>${fr(3,4)} de 20 : 20 ÷ 4 = 5, puis 5 × 3 = 15.</p>
<h3>Fractions égales</h3>
<div class="rule">Une fraction ne change pas si on multiplie (ou divise) le numérateur et le dénominateur par le même nombre.</div>
<p class="ex"><span class="note">Exemple</span>${fr(12,18)} = ${fr(2,3)} : on a divisé en haut et en bas par 6. On ne peut plus diviser, donc c'est simplifié au maximum.</p>
<p class="tip">Avec le clavier, écris une fraction avec la barre : 2/3</p>`,
relatifs:`<p class="sub">Les nombres qui descendent sous zéro.</p>${lineSvg}
<h3>Additionner</h3>
<div class="rule">Même signe : on additionne les distances à zéro et on garde le signe.</div>
<p class="ex"><span class="note">Exemple</span>(−3) + (−5) = −8</p>
<div class="rule">Signes différents : on soustrait les distances à zéro et on garde le signe de celui qui est le plus loin de zéro.</div>
<p class="ex"><span class="note">Exemple</span>(−9) + (+4) = −5</p>
<h3>Soustraire</h3>
<div class="rule">Soustraire un nombre, c'est ajouter son opposé.</div>
<p class="ex"><span class="note">Exemple</span>(+2) − (−6) = (+2) + (+6) = 8</p>
<p class="tip">La touche − du clavier sert à écrire un nombre négatif.</p>`,
puissances:`<p class="sub">Multiplier un nombre par lui-même, en version courte.</p>
<div class="rule">a<sup>n</sup> = a × a × … × a, avec n facteurs.</div>
<p class="ex"><span class="note">Exemple</span>2<sup>5</sup> = 2 × 2 × 2 × 2 × 2 = 32</p>
<h3>Les puissances de 10</h3>
<div class="rule">10<sup>n</sup> s'écrit 1 suivi de n zéros. 10<sup>−n</sup> s'écrit avec le 1 au n-ième rang après la virgule.</div>
<p class="ex"><span class="note">Exemple</span>10<sup>4</sup> = 10 000 et 10<sup>−3</sup> = 0,001</p>
<h3>Les règles de calcul</h3>
<div class="rule">a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> et ${fr('a<sup>m</sup>','a<sup>n</sup>')} = a<sup>m−n</sup></div>
<p class="ex"><span class="note">Exemple</span>7<sup>2</sup> × 7<sup>3</sup> = 7<sup>5</sup></p>`,
pythagore:`<p class="sub">Calculer un côté d'un triangle rectangle.</p>${triSvg(3,4,'3','4','5')}
<div class="rule">Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.</div>
<p class="ex"><span class="note">Exemple</span>3² + 4² = 9 + 16 = 25 = 5², donc l'hypoténuse mesure 5.</p>
<h3>La réciproque</h3>
<div class="rule">Si le carré du plus grand côté est égal à la somme des carrés des deux autres, alors le triangle est rectangle.</div>
<p class="ex"><span class="note">Exemple</span>6, 8, 10 : 10² = 100 et 6² + 8² = 36 + 64 = 100. Il est rectangle.</p>
<p class="tip">L'hypoténuse est en face de l'angle droit. C'est toujours le côté le plus long.</p>`,
arithmetique:`<p class="sub">Nombres premiers, diviseurs et PGCD.</p>
<div class="rule">Un nombre premier a exactement deux diviseurs : 1 et lui-même.</div>
<p class="ex"><span class="note">Exemples</span>2, 3, 5, 7, 11, 13, 17… Attention, 1 n'est pas premier.</p>
<h3>Tester si un nombre est premier</h3>
<div class="rule">On essaie de le diviser par 2, 3, 5, 7… On peut s'arrêter dès que le carré du diviseur dépasse le nombre.</div>
<p class="ex"><span class="note">Exemple</span>91 = 7 × 13, donc 91 n'est pas premier.</p>
<h3>Le PGCD</h3>
<div class="rule">PGCD(a ; b) est le plus grand nombre qui divise à la fois a et b.</div>
<p class="ex"><span class="note">Exemple</span>24 = 12 × 2 et 36 = 12 × 3, donc PGCD(24 ; 36) = 12.</p>`
};

/* ---------- leçons 4e (d'après le livret) ---------- */
const parSvg=`<svg viewBox="0 0 320 180" width="320" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5"><line x1="20" y1="50" x2="300" y2="50"/><line x1="20" y1="130" x2="300" y2="130"/><line x1="113" y1="0" x2="225" y2="180" stroke="var(--pen)"/></g><g font-family="Inter,sans-serif" font-weight="800" font-size="17"><text x="158" y="74" fill="var(--green)">1</text><text x="172" y="122" fill="var(--red)">2</text><text x="214" y="152" fill="var(--c3)">3</text><text x="285" y="42" fill="var(--soft)" font-size="14">(d)</text><text x="285" y="122" fill="var(--soft)" font-size="14">(d′)</text><text x="230" y="176" fill="var(--pen)" font-size="14">(s)</text></g></svg>`;
Object.assign(LESSONS,{
relatifs4:`<p class="sub">Multiplier, diviser, et respecter les priorités.</p>
<h3>Simplifier l'écriture</h3>
<div class="rule">+(+a) = +a ; +(−a) = −a ; −(+a) = −a ; −(−a) = +a</div>
<p class="ex"><span class="note">Exemple</span>5 − (−3) = 5 + 3 = 8</p>
<h3>Multiplication et quotient</h3>
<div class="rule">On compte les signes −. Nombre pair : résultat positif. Nombre impair : résultat négatif. Puis on multiplie (ou on divise) les distances à zéro.</div>
<p class="ex"><span class="note">Exemples</span>(−4) × (+3) = −12 ; (−2) × (−5) = 10 ; (−24) ÷ (−6) = 4</p>
<h3>Priorités</h3>
<div class="rule">D'abord les parenthèses, puis × et ÷, enfin + et −.</div>
<p class="ex"><span class="note">Exemple</span>−3 + 4 × (−2) = −3 + (−8) = −11</p>
<p class="tip">Coup de pouce : compte les signes « − » : pair → positif, impair → négatif.</p>`,
fractions4:`<p class="sub">Additionner, multiplier, diviser.</p>
<div class="rule">Pour additionner ou soustraire : on met au même dénominateur, puis on ajoute les numérateurs.</div>
<p class="ex"><span class="note">Exemple</span>${fr(2,3)} + ${fr(1,6)} = ${fr(4,6)} + ${fr(1,6)} = ${fr(5,6)}</p>
<div class="rule">Pour multiplier : numérateurs entre eux, dénominateurs entre eux.</div>
<p class="ex"><span class="note">Exemple</span>${fr(2,3)} × ${fr(5,7)} = ${fr(10,21)}. Et « prendre ${fr(2,3)} de… » veut dire « multiplier par ${fr(2,3)} ».</p>
<div class="rule">L'inverse de ${fr('a','b')} est ${fr('b','a')}. L'inverse de 5 est ${fr(1,5)}.</div>
<div class="rule">Diviser, c'est multiplier par l'inverse.</div>
<p class="ex"><span class="note">Exemple</span>${fr(2,3)} ÷ ${fr(4,5)} = ${fr(2,3)} × ${fr(5,4)} = ${fr(10,12)} = ${fr(5,6)}</p>
<p class="tip">Ici, tu peux répondre sans simplifier : 10/12 est accepté.</p>`,
puissances:`<p class="sub">Multiplier un nombre par lui-même, en version courte.</p>
<div class="rule">a<sup>n</sup> = a × a × … × a, avec n facteurs.</div>
<p class="ex"><span class="note">Exemple</span>2<sup>5</sup> = 2 × 2 × 2 × 2 × 2 = 32</p>
<p class="ex"><span class="note">Attention</span>(−3)² = 9 mais −3² = −9 : sans parenthèses, le carré ne s'applique qu'au 3.</p>
<h3>Les propriétés</h3>
<div class="rule">a<sup>n</sup> × a<sup>m</sup> = a<sup>n+m</sup> ; ${fr('a<sup>n</sup>','a<sup>m</sup>')} = a<sup>n−m</sup> ; (a<sup>n</sup>)<sup>m</sup> = a<sup>n×m</sup></div>
<p class="ex"><span class="note">Exemple</span>7<sup>2</sup> × 7<sup>3</sup> = 7<sup>5</sup> et (2<sup>3</sup>)<sup>4</sup> = 2<sup>12</sup></p>
<h3>Puissances de 10 et écriture scientifique</h3>
<div class="rule">10<sup>n</sup> = 1 suivi de n zéros. 10<sup>−n</sup> = 0,0…01 avec le 1 au n-ième rang après la virgule.</div>
<div class="rule">Écriture scientifique : a × 10<sup>n</sup>, avec un seul chiffre non nul avant la virgule.</div>
<p class="ex"><span class="note">Exemples</span>150 000 000 = 1,5 × 10<sup>8</sup> ; 0,00045 = 4,5 × 10<sup>−4</sup></p>
<p class="tip">Coup de pouce : on garde la même base, on ne travaille que sur les exposants.</p>`,
arith4:`<p class="sub">Nombres premiers, décomposition, fractions irréductibles.</p>
<div class="rule">Un nombre premier a exactement deux diviseurs : 1 et lui-même.</div>
<p class="ex"><span class="note">Les premiers inférieurs à 30</span>2, 3, 5, 7, 11, 13, 17, 19, 23, 29</p>
<p class="tip" style="margin-top:0">Coup de pouce : teste la divisibilité par 2, 3, 5, 7… jusqu'à ce que le diviseur au carré dépasse le nombre.</p>
<h3>Décomposer en facteurs premiers</h3>
<div class="rule">On divise par le plus petit nombre premier possible (2, puis 3, puis 5…), et on recommence avec le quotient jusqu'à obtenir 1.</div>
<p class="ex"><span class="note">Exemple</span>60 = 2 × 2 × 3 × 5 = 2<sup>2</sup> × 3 × 5</p>
<h3>Rendre une fraction irréductible</h3>
<div class="rule">On décompose le numérateur et le dénominateur, puis on simplifie les facteurs communs.</div>
<p class="ex"><span class="note">Exemple</span>${fr(60,84)} = ${fr('2² × 3 × 5','2² × 3 × 7')} = ${fr(5,7)}</p>
<p class="ex"><span class="note">Problème</span>60 roses et 84 tulipes : le plus grand nombre de bouquets identiques est 12 (diviseur commun le plus grand), avec 5 roses et 7 tulipes chacun.</p>`,
litteral:`<p class="sub">Calculer avec des lettres.</p>
<div class="rule">Pour calculer une expression, on remplace chaque lettre par sa valeur, entre parenthèses si elle est négative.</div>
<p class="ex"><span class="note">Exemple</span>Pour x = −2 : 3x + 1 = 3 × (−2) + 1 = −5</p>
<h3>Réduire</h3>
<div class="rule">On regroupe les termes de la même famille : les x avec les x, les nombres avec les nombres.</div>
<p class="ex"><span class="note">Exemple</span>5x + 3 − 2x + 7 = 3x + 10</p>
<h3>Enlever les parenthèses</h3>
<div class="rule">+(a + b) = a + b ; −(a + b) = −a − b</div>
<p class="tip" style="margin-top:0">Coup de pouce : regarde d'abord le signe juste devant la parenthèse.</p>
<h3>Développer et factoriser</h3>
<div class="rule">k(a + b) = ka + kb ; (a + b)(c + d) = ac + ad + bc + bd</div>
<p class="ex"><span class="note">Exemple</span>(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6</p>
<div class="rule">Factoriser, c'est l'inverse : ka + kb = k(a + b).</div>
<p class="ex"><span class="note">Exemple</span>6x + 9 = 3(2x + 3)</p>
<p class="tip">Coup de pouce : dessine les flèches de la distributivité avant de calculer.</p>`,
equations:`<p class="sub">Trouver la valeur de l'inconnue.</p>
<div class="rule">Résoudre une équation, c'est trouver la ou les valeurs de x qui rendent l'égalité vraie.</div>
<h3>Tester une solution</h3>
<div class="rule">On calcule séparément chaque membre, puis on compare.</div>
<p class="ex"><span class="note">Exemple</span>−2 dans 4x + 3 = x − 3 : à gauche 4 × (−2) + 3 = −5, à droite −2 − 3 = −5. Égal : −2 est solution.</p>
<h3>Résoudre</h3>
<div class="rule">On peut ajouter, soustraire, multiplier ou diviser (par un nombre non nul) les deux membres par le même nombre.</div>
<p class="ex"><span class="note">Exemple</span>5x − 4 = 2x + 11 → 3x − 4 = 11 → 3x = 15 → x = 5</p>
<h3>Un problème</h3>
<p class="ex"><span class="note">Âne et mulet</span>x = masse d'un sac. 13x + 5 = 3x + 57, donc 10x = 52 et x = 5,2 kg.</p>
<p class="tip">Coup de pouce : les x d'un côté, les nombres de l'autre.</p>`,
angles:`<p class="sub">Angles et droites parallèles.</p>${parSvg}
<div class="rule">Les angles 1 et 2 sont alternes-internes : de part et d'autre de (s), entre (d) et (d′). Les angles 1 et 3 sont correspondants : du même côté de (s), placés de la même façon.</div>
<div class="rule">Si deux droites parallèles sont coupées par une sécante, alors les angles alternes-internes (et les correspondants) sont égaux.</div>
<div class="rule">Réciproque : si deux angles alternes-internes (ou correspondants) sont égaux, alors les droites sont parallèles.</div>
<h3>Somme des angles d'un triangle</h3>
<div class="rule">Dans un triangle, la somme des trois angles vaut 180°.</div>
<p class="ex"><span class="note">Exemple</span>Si Â = 50° et B̂ = 60°, alors Ĉ = 180 − 50 − 60 = 70°.</p>
<p class="tip">Coup de pouce : dans un triangle isocèle, les deux angles à la base sont égaux.</p>`,
pythagore:`<p class="sub">Calculer un côté d'un triangle rectangle.</p>${triSvg(3,4,'3','4','5')}
<div class="rule">Si un triangle est rectangle, alors le carré de la longueur de son hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.</div>
<p class="ex"><span class="note">Exemple rédigé</span>On sait que ABC est rectangle en C, AB = 10 et CB = 8. Or, d'après le théorème de Pythagore : AB² = BC² + CA², donc CA² = 100 − 64 = 36 et CA = √36 = 6. Donc : la longueur du segment [CA] est de 6 cm.</p>
<p class="ex"><span class="note">Pas un carré parfait ?</span>CA² = 50, donc CA = √50 ≈ 7,1 cm (arrondi au dixième).</p>
<h3>Réciproque et contraposée</h3>
<div class="rule">Si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle. Sinon, il n'est pas rectangle.</div>
<p class="ex"><span class="note">Exemple</span>EF = 7, FG = 5, EG = 4 : 7² = 49 et 5² + 4² = 41. Pas égal : EFG n'est pas rectangle.</p>
<p class="tip">Coup de pouce : commence par repérer l'hypoténuse, en face de l'angle droit.</p>`,
thales:`<p class="sub">Des longueurs proportionnelles dans un triangle.</p>${thSvg()}
<div class="rule">Si les points A, E, B sont alignés dans cet ordre, les points A, D, C sont alignés dans le même ordre et (ED) // (BC), alors ${fr('AE','AB')} = ${fr('AD','AC')} = ${fr('ED','BC')}.</div>
<p class="ex"><span class="note">Exemple</span>AD = 4, AC = 16, BC = 20, AE = 3. ${fr(3,'AB')} = ${fr(4,16)} = ${fr('ED',20)}, donc AB = 3 × 16 ÷ 4 = 12 cm et ED = 20 × 4 ÷ 16 = 5 cm.</p>
<h3>La réciproque</h3>
<div class="rule">Si les points A, E, B sont alignés dans cet ordre, les points A, D, C dans le même ordre et que ${fr('AE','AB')} = ${fr('AD','AC')}, alors (ED) et (BC) sont parallèles.</div>
<p class="tip">Coup de pouce : écris d'abord l'égalité des trois quotients, puis utilise le produit en croix.</p>`,
transfo:`<p class="sub">Glisser, tourner ou retourner ?</p>
<div class="rule">Translation : la figure glisse, sans tourner, selon une direction, un sens et une longueur (de A vers B).</div>
<div class="rule">Rotation : la figure tourne autour d'un centre O, d'un angle donné, dans un sens donné.</div>
<div class="rule">Symétrie axiale : la figure est retournée par rapport à une droite. Une rotation de 180° est une symétrie centrale.</div>
<h3>Propriétés</h3>
<div class="rule">Ces transformations conservent les longueurs, les angles, les aires et l'alignement.</div>
<p class="ex"><span class="note">À retenir</span>Une frise se construit par translation. Une rosace se construit par rotation : avec n motifs, l'angle vaut 360° ÷ n.</p>`,
volumes:`<p class="sub">Pyramides et cônes de révolution.</p>
<div class="rule">Une pyramide dont la base a n côtés a n + 1 faces, 2n arêtes et n + 1 sommets.</div>
<p class="ex"><span class="note">Exemple</span>Base carrée : 5 faces, 8 arêtes, 5 sommets.</p>
<h3>Volumes</h3>
<div class="rule">Pyramide : V = aire de la base × hauteur ÷ 3. Cône : V = π × r² × h ÷ 3.</div>
<p class="ex"><span class="note">Le cornet</span>r = 2,5 cm et h = 12 cm : V = π × 6,25 × 12 ÷ 3 ≈ 78,5 cm³, soit 78,5 mL. Il ne peut pas contenir 80 mL.</p>
<p class="tip">Coup de pouce : commence par calculer l'aire de la base.</p>`,
proportionnalite:`<p class="sub">Tableaux, pourcentages, durées, vitesses.</p>
<div class="rule">Dans un tableau de proportionnalité, on passe de la 1re ligne à la 2e en multipliant toujours par le même nombre : le coefficient.</div>
<p class="ex"><span class="note">Clash of Clans</span>1 victoire → 30 trophées, donc le coefficient est 30 : 3 victoires → 90 trophées.</p>
<h3>Pourcentages</h3>
<div class="rule">t % de N = N × t ÷ 100. Augmenter de t %, c'est multiplier par (1 + t/100). Baisser de t %, par (1 − t/100).</div>
<p class="ex"><span class="note">Exemples</span>32 % de 225 = 72. Une hausse de 20 % : × 1,20. Une baisse de 20 % : × 0,80.</p>
<h3>Durées</h3>
<div class="rule">1 h = 60 min. 1,2 h ne veut pas dire 1 h 20 min, mais 1 h + 0,2 × 60 min = 1 h 12 min.</div>
<p class="tip">Coup de pouce : commence par chercher le coefficient de proportionnalité.</p>`,
stats:`<p class="sub">Moyenne, médiane, fréquences.</p>
<p class="ex"><span class="note">Points de Gryffondor</span>482 ; 415 ; 425 ; 380 ; 415 ; 415 ; 425 ; 482 ; 450 ; 399</p>
<div class="rule">Fréquence = effectif de la valeur ÷ effectif total (× 100 pour l'avoir en %).</div>
<div class="rule">Moyenne = somme des valeurs ÷ nombre de valeurs.</div>
<p class="ex"><span class="note">Exemple</span>4 288 ÷ 10 = 428,8 points en moyenne.</p>
<div class="rule">Médiane : on range les valeurs dans l'ordre. Elle partage la série en deux groupes de même effectif.</div>
<p class="ex"><span class="note">Exemple</span>380 ; 399 ; 415 ; 415 ; 415 | 425 ; 425 ; 450 ; 482 ; 482. Entre la 5e et la 6e valeur : (415 + 425) ÷ 2 = 420.</p>
<p class="tip">Coup de pouce : pour la médiane, range d'abord les valeurs dans l'ordre croissant.</p>`,
probas:`<p class="sub">Mesurer la chance.</p>
<div class="rule">Quand les issues sont équiprobables : P = nombre d'issues favorables ÷ nombre d'issues possibles.</div>
<p class="ex"><span class="note">Exemple</span>Dé à 6 faces : P(obtenir un nombre pair) = ${fr(3,6)} = ${fr(1,2)}</p>
<div class="rule">Événement contraire : P(non A) = 1 − P(A).</div>
<p class="ex"><span class="note">Exemple</span>Un sac de 5 boules rouges, 3 bleues et 2 jaunes : P(rouge) = ${fr(5,10)}, et P(pas rouge) = ${fr(5,10)}.</p>
<div class="rule">Sur un grand nombre d'expériences, la fréquence observée se rapproche de la probabilité.</div>
<p class="tip">Coup de pouce : compte d'abord le nombre total d'issues.</p>`
});

/* ---------- compétences 4e, 3 paliers ---------- */
const numD=x=>dec(x).replace('-',M);
const Q=(text,answer,explain,o={})=>Object.assign({text,type:'num',answer,display:numD(answer),explain},o);
const CH=(text,choices,answer,explain,o={})=>Object.assign({text,type:'choice',choices,answer,display:answer,explain},o);
const FQ=(text,a,explain,o={})=>Object.assign({text,type:'frac',answer:a,display:fsimp(a[0],a[1]),explain},o);
const YN=(text,ok,explain,o)=>CH(text,['Oui','Non'],ok?'Oui':'Non',explain,o);
const prodQ=a=>{const p=a.reduce((s,v)=>s*v,1);return Q(`${a.map(rel).join(' × ')} = ?`,p,`${sgnTxt(a.filter(v=>v<0).length)}. Puis ${a.map(Math.abs).join(' × ')} = ${Math.abs(p)}.`)};
const fx=(n,d)=>fr(n2s(n),d);
const SK={};
SK.relatifs4=[
 {id:'mult',t:'Multiplier et diviser',g(r,L){
  if(L===1)return prodQ([nz(r,-10,10),nz(r,-10,10)]);
  if(L===2){if(r()<.5){const y=nz(r,-9,9),q=nz(r,-12,12),x=y*q;return Q(`${rel(x)} ÷ ${rel(y)} = ?`,q,`${sgnTxt((x<0)+(y<0))}. Puis ${Math.abs(x)} ÷ ${Math.abs(y)} = ${Math.abs(q)}.`)}return prodQ([nz(r,-6,6),nz(r,-6,6),nz(r,-5,5)])}
  return prodQ([nz(r,-5,5),nz(r,-5,5),nz(r,-4,4),nz(r,-3,3)])}},
 {id:'ecrit',t:'Additionner et soustraire',g(r,L){
  const n=L+1,a=Array.from({length:n},()=>nz(r,-8-4*L,8+4*L));let txt=n2s(a[0]),v=a[0],simp=n2s(a[0]);
  for(let i=1;i<n;i++){const op=r()<.5?'+':M,s=op==='+'?a[i]:-a[i];txt+=` ${op} ${rel(a[i])}`;v+=s;simp+=` ${s<0?M:'+'} ${Math.abs(s)}`}
  return Q(`${txt} = ?`,v,`On retire les parenthèses avec la règle des signes : ${simp} = ${n2s(v)}.`)}},
 {id:'prio',t:'Priorités opératoires',g(r,L){
  if(L===1){const a=nz(r,-10,10),b=nz(r,-6,6),c=nz(r,-6,6),v=a+b*c;return Q(`${n2s(a)} ${b<0?M:'+'} ${Math.abs(b)} × ${rel(c)} = ?`,v,`La multiplication d'abord : ${n2s(b)} × ${rel(c)} = ${n2s(b*c)}. Puis ${n2s(a)} + ${rel(b*c)} = ${n2s(v)}.`)}
  if(L===2){const a=nz(r,-6,6),b=nz(r,-9,9),c=nz(r,-9,9),v=a*(b-c);return Q(`${rel(a)} × (${n2s(b)} − ${rel(c)}) = ?`,v,`Les parenthèses d'abord : ${n2s(b)} − ${rel(c)} = ${n2s(b-c)}. Puis ${rel(a)} × ${rel(b-c)} = ${n2s(v)}.`)}
  const d=nz(r,-5,5),q=nz(r,-6,6),m=nz(r,-4,4),y=nz(r,-9,9),x=q*d+y,a=nz(r,-10,10),v=a+q*m;
  return Q(`${n2s(a)} + (${n2s(x)} − ${rel(y)}) × ${rel(m)} ÷ ${rel(d)} = ?`,v,`Parenthèses : ${n2s(x)} − ${rel(y)} = ${n2s(q*d)}. Puis de gauche à droite : ${n2s(q*d)} × ${rel(m)} = ${n2s(q*d*m)}, et ${n2s(q*d*m)} ÷ ${rel(d)} = ${n2s(q*m)}. Enfin ${n2s(a)} + ${rel(q*m)} = ${n2s(v)}.`)}},
 {id:'pb',t:'Problèmes avec les relatifs',g(r,L){
  const T0=ri(r,-12,-2),u=ri(r,2,4),h=ri(r,2,5),w=ri(r,2,9),T1=T0+u*h,T2=T1-w;
  if(L===1)return Q(`À 6 h, il fait ${n2s(T0)} °C. La température monte de ${u} °C par heure pendant ${h} heures. Quelle température fait-il ensuite (en °C) ?`,T1,`${n2s(T0)} + ${u} × ${h} = ${n2s(T0)} + ${u*h} = ${n2s(T1)}.`);
  if(L===2)return Q(`À 6 h, il fait ${n2s(T0)} °C. La température monte de ${u} °C par heure pendant ${h} heures, puis baisse de ${w} °C. Quelle température fait-il à la fin (en °C) ?`,T2,`${n2s(T0)} + ${u*h} = ${n2s(T1)}, puis ${n2s(T1)} − ${w} = ${n2s(T2)}.`);
  return Q(`Ce soir, il fait ${n2s(T2)} °C. Depuis ce matin, la température est montée de ${u} °C par heure pendant ${h} heures, puis a baissé de ${w} °C. Quelle température faisait-il ce matin (en °C) ?`,T0,`On remonte le temps : ${n2s(T2)} + ${w} = ${n2s(T1)}, puis ${n2s(T1)} − ${u*h} = ${n2s(T0)}.`)}}
];
SK.fractions4=[
 {id:'add',t:'Additionner et soustraire',g(r,L){
  const plus=r()<.6,op=plus?'+':M;
  if(L===1){const d=ri(r,3,12),a=ri(r,1,d),c=ri(r,1,d),n=plus?a+c:a-c;return FQ(`${fr(a,d)} ${op} ${fr(c,d)} = ?`,[n,d],`Même dénominateur : on ${plus?'additionne':'soustrait'} les numérateurs : ${fx(n,d)}${gcd(n,d)>1?` = ${fsimpH(n,d)}`:''}.`)}
  if(L===2){const b=ri(r,2,7),k=ri(r,2,4),d=b*k,a=ri(r,1,b+2),c=ri(r,1,d-1),n=plus?a*k+c:a*k-c;return FQ(`${fr(a,b)} ${op} ${fr(c,d)} = ?`,[n,d],`${fr(a,b)} = ${fr(a*k,d)}. Puis ${fr(a*k,d)} ${op} ${fr(c,d)} = ${fx(n,d)}${gcd(n,d)>1?` = ${fsimpH(n,d)}`:''}.`)}
  let b,d;do{b=ri(r,2,9);d=ri(r,2,9)}while(b===d||gcd(b,d)!==1);const a=ri(r,1,b+3),c=ri(r,1,d+3),n=plus?a*d+c*b:a*d-c*b;
  return FQ(`${fr(a,b)} ${op} ${fr(c,d)} = ?`,[n,b*d],`Dénominateur commun ${b*d} : ${fr(a*d,b*d)} ${op} ${fr(c*b,b*d)} = ${fx(n,b*d)}${gcd(n,b*d)>1?` = ${fsimpH(n,b*d)}`:''}.`)}},
 {id:'mult',t:'Multiplier',g(r,L){
  const a=ri(r,1,9),b=ri(r,2,9),c=ri(r,1,9),d=ri(r,2,9);
  if(L===1)return FQ(`${fr(a,b)} × ${fr(c,d)} = ?`,[a*c,b*d],`Numérateurs entre eux, dénominateurs entre eux : ${fr(a*c,b*d)}${gcd(a*c,b*d)>1?` = ${fsimpH(a*c,b*d)}`:''}.`);
  if(L===2){if(r()<.5){const n=ri(r,2,12);return FQ(`${n} × ${fr(a,b)} = ?`,[n*a,b],`${n} × ${fr(a,b)} = ${fr(n*a,b)}${gcd(n*a,b)>1?` = ${fsimpH(n*a,b)}`:''}.`)}
   return FQ(`Combien font ${fr(a,b)} de ${fr(c,d)} ?`,[a*c,b*d],`« Prendre ${fr(a,b)} de » veut dire multiplier : ${fr(a,b)} × ${fr(c,d)} = ${fr(a*c,b*d)}${gcd(a*c,b*d)>1?` = ${fsimpH(a*c,b*d)}`:''}.`)}
  const s1=r()<.5?-1:1,s2=r()<.5?-1:1,n=s1*s2*a*c;
  return FQ(`${fx(s1*a,b)} × ${fx(s2*c,d)} = ?`,[n,b*d],`Règle des signes, puis on multiplie : ${fx(n,b*d)}${gcd(n,b*d)>1?` = ${fsimpH(n,b*d)}`:''}.`)}},
 {id:'div',t:'Inverse et division',g(r,L){
  if(L===1){if(r()<.35){const n=ri(r,2,12);return FQ(`Quel est l'inverse de ${n} ?`,[1,n],`L'inverse de ${n} est ${fr(1,n)}, car ${n} × ${fr(1,n)} = 1.`)}let a,b;do{a=ri(r,1,9);b=ri(r,2,9)}while(a===b);return FQ(`Quel est l'inverse de ${fr(a,b)} ?`,[b,a],`On échange le numérateur et le dénominateur : ${fr(b,a)}.`)}
  if(L===2){const a=ri(r,1,9),b=ri(r,2,9),c=ri(r,1,9),d=ri(r,2,9);return FQ(`${fr(a,b)} ÷ ${fr(c,d)} = ?`,[a*d,b*c],`Diviser, c'est multiplier par l'inverse : ${fr(a,b)} × ${fr(d,c)} = ${fr(a*d,b*c)}${gcd(a*d,b*c)>1?` = ${fsimpH(a*d,b*c)}`:''}.`)}
  const b=ri(r,3,6),a=ri(r,1,b-1),d=ri(r,2,5),c=ri(r,1,d-1),n=(b-a)*(d-c),D=b*d;
  return FQ(`Léa mange ${fr(a,b)} d'une pizza. Tom mange ensuite ${fr(c,d)} de ce qui reste. Quelle fraction de la pizza reste-t-il ?`,[n,D],`Après Léa, il reste ${fr(b-a,b)}. Tom laisse ${fr(d-c,d)} de ce reste : ${fr(b-a,b)} × ${fr(d-c,d)} = ${fr(n,D)}${gcd(n,D)>1?` = ${fsimpH(n,D)}`:''}.`)}}
];
SK.puissances=[
 {id:'calc',t:'Calculer une puissance',g(r,L){
  if(L===1){const b=ri(r,2,5),e=ri(r,2,{2:6,3:4,4:3,5:3}[b]);return Q(`Calcule ${b}<sup>${e}</sup>`,b**e,`${b}<sup>${e}</sup> = ${Array(e).fill(b).join(' × ')} = ${b**e}.`)}
  if(L===2){const b=ri(r,2,6);if(r()<.5)return Q(`Calcule (${M}${b})²`,b*b,`(${M}${b})² = (${M}${b}) × (${M}${b}) = ${b*b}.`);return Q(`Calcule ${M}${b}²`,-b*b,`Sans parenthèses, le carré ne s'applique qu'au ${b} : ${M}${b}² = ${n2s(-b*b)}.`)}
  if(r()<.4){const b=ri(r,2,4),e=3;return Q(`Calcule (${M}${b})<sup>${e}</sup>`,-(b**e),`3 facteurs négatifs : résultat négatif. ${b}<sup>3</sup> = ${b**3}, donc ${n2s(-(b**3))}.`)}
  const b=ri(r,2,5),e=ri(r,1,b===2?4:2);return FQ(`Écris ${b}<sup>${M}${e}</sup> sous forme de fraction`,[1,b**e],`${b}<sup>${M}${e}</sup> = ${fr(1,`${b}<sup>${e}</sup>`)} = ${fr(1,b**e)}.`)}},
 {id:'regles',t:'Règles de calcul',g(r,L){
  const b=ri(r,2,9);
  if(L===1){const m=ri(r,2,7),n=ri(r,2,7);return Q(`${b}<sup>${m}</sup> × ${b}<sup>${n}</sup> = ${b}<sup>?</sup>`,m+n,`On additionne les exposants : ${m} + ${n} = ${m+n}.`)}
  if(L===2){if(r()<.5){const n=ri(r,2,5),m=n+ri(r,1,6);return Q(`${fr(`${b}<sup>${m}</sup>`,`${b}<sup>${n}</sup>`)} = ${b}<sup>?</sup>`,m-n,`On soustrait les exposants : ${m} − ${n} = ${m-n}.`)}const n=ri(r,2,5),m=ri(r,2,4);return Q(`(${b}<sup>${n}</sup>)<sup>${m}</sup> = ${b}<sup>?</sup>`,n*m,`On multiplie les exposants : ${n} × ${m} = ${n*m}.`)}
  const m=ri(r,2,6),n=ri(r,-4,5),p=ri(r,3,9),v=m+n-p;
  return Q(`${fr(`${b}<sup>${m}</sup> × ${b}<sup>${n2s(n)}</sup>`,`${b}<sup>${p}</sup>`)} = ${b}<sup>?</sup>`,v,`En haut : ${m} + ${rel(n)} = ${m+n}. Puis ${m+n} − ${p} = ${n2s(v)}.`)}},
 {id:'sci',t:'Écriture scientifique',g(r,L){
  const d=pick(r,MANT),m=d[0]+','+d.slice(1);
  if(L===1){const e=ri(r,d.length+1,8),N=spaced(d+'0'.repeat(e-(d.length-1)));return Q(`Écris ${N} en écriture scientifique : ${m} × 10<sup>?</sup>`,e,`La virgule se place après le premier chiffre : on la décale de ${e} rangs.`)}
  if(L===2){const k=ri(r,2,5),N='0,'+'0'.repeat(k-1)+d;return Q(`Écris ${N} en écriture scientifique : ${m} × 10<sup>?</sup>`,-k,`On décale la virgule de ${k} rangs vers la droite pour obtenir ${m} : l'exposant est ${n2s(-k)}.`)}
  let a,c;do{a=ri(r,1,4);c=ri(r,1,4)}while(a*c>9);const p=ri(r,-3,6),q=ri(r,2,8);
  return Q(`(${a} × 10<sup>${n2s(p)}</sup>) × (${c} × 10<sup>${q}</sup>) = ${a*c} × 10<sup>?</sup>`,p+q,`On multiplie ${a} × ${c} = ${a*c}, et on additionne les exposants : ${n2s(p)} + ${q} = ${n2s(p+q)}.`)}}
];
SK.arith4=[
 {id:'premier',t:'Reconnaître un nombre premier',g(r,L){
  const lo=[0,11,51,101][L],hi=[0,50,99,199][L],ps=[];for(let i=lo;i<=hi;i++)if(isPrime(i))ps.push(i);
  let n;if(r()<.45)n=pick(r,ps);else{do{n=ri(r,lo,hi)}while(isPrime(n)||(L>1&&n%2===0&&r()<.7))}const d=spd(n);
  return YN(`Le nombre ${n} est-il premier ?`,isPrime(n),isPrime(n)?`${n} n'a que deux diviseurs : 1 et ${n}.`:`${n} = ${d} × ${n/d}, donc il n'est pas premier.`)}},
 {id:'decomp',t:'Décomposer en facteurs premiers',g(r,L){
  if(L===1){let n;do{n=ri(r,20,99)}while(isPrime(n));const d=spd(n);return Q(`Quel est le plus petit diviseur premier de ${n} ?`,d,d===2?`${n} est pair : ${n} = 2 × ${n/2}.`:`${n} n'est divisible par aucun premier plus petit que ${d}, et ${n} = ${d} × ${n/d}.`)}
  const lo=L===2?24:120,hi=L===2?120:400;let n,f;do{n=ri(r,lo,hi);f=factors(n)}while(f.length<3);
  const c=fmtF(f),ds=[[f[0]*f[1],...f.slice(2)].join(' × '),[...f.slice(0,-2),f[f.length-2]*f[f.length-1]].join(' × '),fmtF([...f,f[0]]),fmtF([...f.slice(1),f[0]+1].filter(x=>x>1))];
  return CH(`Quelle est la décomposition de ${n} en produit de facteurs premiers ?`,mcq(r,c,ds),c,`On divise par 2, puis 3, puis 5… jusqu'à obtenir 1 : ${n} = ${f.join(' × ')} = ${c}.`)}},
 {id:'irred',t:'Fractions irréductibles et problèmes',g(r,L){
  if(L<3){let a,b;do{b=ri(r,3,L===1?9:15);a=ri(r,1,b-1)}while(gcd(a,b)!==1);const k=pick(r,L===1?[2,3,4,5]:[6,10,12,15,14]);
   return FQ(`Rends irréductible ${fr(a*k,b*k)}`,[a,b],`${a*k} et ${b*k} ont ${k} en commun : ${fr(a*k,b*k)} = ${fr(a,b)}.`,{irreducible:true})}
  const g=ri(r,3,12);let m,n;do{m=ri(r,2,9);n=ri(r,2,9)}while(m===n||gcd(m,n)!==1);const [A,B]=pick(r,[['roses','tulipes'],['billes rouges','billes bleues'],['croissants','pains au chocolat']]);
  return Q(`On a ${g*m} ${A} et ${g*n} ${B}. On veut faire le plus grand nombre de lots identiques en utilisant tout. Combien de lots ?`,g,`On cherche le plus grand diviseur commun : ${g*m} = ${g} × ${m} et ${g*n} = ${g} × ${n}. Donc ${g} lots, avec ${m} ${A} et ${n} ${B} chacun.`)}}
];
SK.litteral=[
 {id:'calc',t:'Calculer une expression',g(r,L){
  if(L<3){const a=nz(r,-6,6),b=nz(r,-9,9),v=L===1?ri(r,1,6):ri(r,-6,-1),ans=a*v+b;return Q(`Calcule ${lin(a,b)} pour x = ${n2s(v)}`,ans,`On remplace x par ${v<0?rel(v):v} : ${n2s(a)} × ${v<0?rel(v):v} ${b<0?M:'+'} ${Math.abs(b)} = ${n2s(ans)}.`)}
  const p=nz(r,-5,5),q=nz(r,-9,9),v=ri(r,-4,-1),ans=v*v+p*v+q;return Q(`Calcule ${quad(p,q)} pour x = ${n2s(v)}`,ans,`${rel(v)}² = ${v*v} ; ${n2s(p)} × ${rel(v)} = ${n2s(p*v)}. Donc ${v*v} + ${rel(p*v)} ${q<0?M:'+'} ${Math.abs(q)} = ${n2s(ans)}.`)}},
 {id:'reduire',t:'Réduire une expression',g(r,L){
  if(L===1){let a,c;do{a=ri(r,2,9);c=nz(r,-9,9)}while(a+c===0||c===1);const C=lin(a+c,0);return CH(`Réduis : ${a}x ${c<0?M:'+'} ${Math.abs(c)}x`,mcq(r,C,[lin(a*c,0),`${n2s(a+c)}x²`,lin(a-c,0),lin(a+c+1,0)]),C,`On regroupe les x : ${a} + ${rel(c)} = ${n2s(a+c)}.`)}
  let a,b,c,d;do{a=nz(r,-9,9);b=nz(r,-9,9);c=nz(r,-9,9);d=nz(r,-9,9)}while(a+c===0||b+d===0||a-c===0||b-d===0||c===a);
  if(L===2){const e=`${lin(a,b)} ${c<0?M:'+'} ${Math.abs(c)===1?'':Math.abs(c)}x ${d<0?M:'+'} ${Math.abs(d)}`,C=lin(a+c,b+d);return CH(`Réduis : ${e}`,mcq(r,C,[lin(a-c,b+d),lin(a+c,b-d),`${n2s(a+b+c+d)}x`,lin(a+c+1,b+d)]),C,`Les x avec les x : ${n2s(a)} + ${rel(c)} = ${n2s(a+c)}. Les nombres : ${n2s(b)} + ${rel(d)} = ${n2s(b+d)}.`)}
  const C=lin(a-c,b-d);return CH(`Réduis : ${lin(a,b)} − (${lin(c,d)})`,mcq(r,C,[lin(a-c,b+d),lin(a+c,b+d),lin(a+c,b-d),lin(a-c+1,b-d)]),C,`Un signe − devant la parenthèse change tous les signes : ${lin(a,b)} ${c<0?'+':M} ${Math.abs(c)===1?'':Math.abs(c)}x ${d<0?'+':M} ${Math.abs(d)} = ${C}.`)}},
 {id:'dev',t:'Développer et factoriser',g(r,L){
  if(L<3){const k=L===1?ri(r,2,7):pick(r,[-2,-3,-4,-5,-6,-1]),b=L===1?ri(r,1,9):nz(r,-9,9),C=lin(k,k*b);
   return CH(`Développe : ${k===-1?M:n2s(k)}(${lin(1,b)})`,mcq(r,C,[lin(k,b),lin(k,-k*b),lin(1,k*b),lin(k+1,k*b)]),C,`On distribue ${rel(k)} sur chaque terme : ${lin(k,0)} et ${n2s(k)} × ${rel(b)} = ${n2s(k*b)}.`)}
  if(r()<.6){let a,b;do{a=nz(r,-6,6);b=nz(r,-6,6)}while(a+b===0);const C=quad(a+b,a*b);return CH(`Développe : (${lin(1,a)})(${lin(1,b)})`,mcq(r,C,[quad(0,a*b),quad(a+b,a+b),quad(a+b,-a*b),quad(a*b,a+b)]),C,`Double distributivité : x² + ${lin(b,0)} + ${lin(a,0)} + ${n2s(a)} × ${rel(b)} = ${C}.`)}
  const k=ri(r,2,9);let a,b;do{a=ri(r,1,5);b=ri(r,1,9)}while(gcd(a,b)!==1);const C=`${k}(${lin(a,b)})`;
  return CH(`Factorise : ${lin(k*a,k*b)}`,mcq(r,C,[`${k}(${lin(a,k*b)})`,`${k*a}(x + ${b})`,`x(${k*a} + ${k*b})`,`${k}(${lin(k*a,b)})`]),C,`${k} est dans les deux termes : ${k*a}x = ${k} × ${a===1?'x':a+'x'} et ${k*b} = ${k} × ${b}. Donc ${C}.`)}}
];
SK.equations=[
 {id:'test',t:'Tester si un nombre est solution',g(r,L){
  const ok=r()<.5,v=ri(r,-6,6);
  if(L===1){const a=ri(r,2,6),b=nz(r,-9,9),d=a*v+b+(ok?0:pick(r,[-2,-1,1,2]));return YN(`Le nombre ${n2s(v)} est-il solution de ${lin(a,b)} = ${n2s(d)} ?`,ok,`On remplace : ${n2s(a)} × ${rel(v)} ${b<0?M:'+'} ${Math.abs(b)} = ${n2s(a*v+b)}. ${ok?'C\'est égal à':'Ce n\'est pas égal à'} ${n2s(d)}.`)}
  if(L===2){let a,c;do{a=ri(r,2,6);c=ri(r,1,5)}while(a===c);const b=nz(r,-9,9),d=a*v+b-c*v+(ok?0:pick(r,[-2,-1,1,2]));return YN(`Le nombre ${n2s(v)} est-il solution de ${lin(a,b)} = ${lin(c,d)} ?`,ok,`À gauche : ${n2s(a*v+b)}. À droite : ${n2s(c*v+d)}. ${ok?'Égal : c\'est une solution.':'Différent : ce n\'est pas une solution.'}`)}
  const w=ri(r,-5,-1),b=nz(r,-9,9),c=nz(r,-4,4),d=w*w+b-c*w+(ok?0:pick(r,[-2,-1,1,2]));return YN(`Le nombre ${n2s(w)} est-il solution de ${quad(0,b)} = ${lin(c,d)} ?`,ok,`À gauche : ${rel(w)}² ${b<0?M:'+'} ${Math.abs(b)} = ${n2s(w*w+b)}. À droite : ${n2s(c*w+d)}. ${ok?'Égal : c\'est une solution.':'Différent : ce n\'est pas une solution.'}`)}},
 {id:'resoudre',t:'Résoudre une équation',g(r,L){
  const x0=ri(r,-9,9);
  if(L===1){if(r()<.5){const b=nz(r,-15,15),d=x0+b;return Q(`Résous : ${lin(1,b)} = ${n2s(d)}`,x0,`On ${b>0?'soustrait':'ajoute'} ${Math.abs(b)} des deux côtés : x = ${n2s(d)} ${b>0?M:'+'} ${Math.abs(b)} = ${n2s(x0)}.`)}const a=nz(r,-9,9),d=a*x0;return Q(`Résous : ${lin(a===1?2:a,0)} = ${n2s((a===1?2:a)*x0)}`,x0,`On divise les deux membres par ${rel(a===1?2:a)} : x = ${n2s(x0)}.`)}
  if(L===2){const a=nz(r,-9,9)||2,b=nz(r,-15,15),A=a===1?3:a,d=A*x0+b;return Q(`Résous : ${lin(A,b)} = ${n2s(d)}`,x0,`${lin(A,0)} = ${n2s(d)} − ${rel(b)} = ${n2s(d-b)}, donc x = ${n2s(d-b)} ÷ ${rel(A)} = ${n2s(x0)}.`)}
  let a,c;do{a=ri(r,2,9);c=nz(r,-8,8)}while(a===c);const b=nz(r,-12,12),d=a*x0+b-c*x0;
  return Q(`Résous : ${lin(a,b)} = ${lin(c,d)}`,x0,`Les x d'un côté : ${lin(a-c,0)} ${b<0?M:'+'} ${Math.abs(b)} = ${n2s(d)}. Puis ${lin(a-c,0)} = ${n2s(d-b)}, donc x = ${n2s(d-b)} ÷ ${rel(a-c)} = ${n2s(x0)}.`)}},
 {id:'pb',t:'Mettre un problème en équation',g(r,L){
  if(L===1){const x=ri(r,2,20),a=ri(r,2,6),b=ri(r,1,15),d=a*x+b;return Q(`Je pense à un nombre. Je le multiplie par ${a}, puis j'ajoute ${b}. J'obtiens ${d}. Quel est mon nombre ?`,x,`On pose ${a}x + ${b} = ${d}. Donc ${a}x = ${d-b} et x = ${x}.`)}
  if(L===2){const s=ri(r,4,20),p=ri(r,8,15),p2=ri(r,2,p-3),q=ri(r,3,20),q2=q+(p-p2)*s;return Q(`Un âne porte ${p} sacs de farine et ${q} kg de pommes. Un mulet porte ${p2} sacs et ${q2} kg de pommes. Ils portent la même charge. Quelle est la masse d'un sac (en kg) ?`,s,`On pose ${p}x + ${q} = ${p2}x + ${q2}. Donc ${p-p2}x = ${q2-q} et x = ${s}.`)}
  const l=ri(r,3,20),k=ri(r,2,9),P=2*(2*l+k);return Q(`Le périmètre d'un rectangle est de ${P} cm. Sa longueur mesure ${k} cm de plus que sa largeur. Quelle est sa largeur (en cm) ?`,l,`Largeur x, longueur x + ${k}. 2(x + x + ${k}) = ${P}, donc 4x + ${2*k} = ${P}, 4x = ${P-2*k} et x = ${l}. La longueur fait ${l+k} cm.`)}}
];
SK.angles=[
 {id:'paral',t:'Angles et droites parallèles',g(r,L){
  let v;do{v=ri(r,25,155)}while(v===90);
  if(L===1){const k=pick(r,['alt','cor']);return Q(`(d) et (d′) sont parallèles. Combien mesure l'angle ${k==='alt'?'alterne-interne':'correspondant'} marqué (en °) ?`,v,`Droites parallèles coupées par une sécante : les angles ${k==='alt'?'alternes-internes':'correspondants'} sont égaux. Il mesure ${v}°.`,{visual:angSvg(k,v)})}
  if(L===2)return Q(`Deux angles adjacents forment un angle plat. L'un mesure ${v}°. Combien mesure l'autre (en °) ?`,180-v,`Un angle plat mesure 180° : 180 − ${v} = ${180-v}.`);
  const ok=r()<.5,w=ok?v:v+pick(r,[-3,-2,2,3]),k=pick(r,['alternes-internes','correspondants']);
  return YN(`Deux droites coupées par une sécante forment deux angles ${k} de ${v}° et ${w}°. Les droites sont-elles parallèles ?`,ok,ok?`Les angles ${k} sont égaux : d'après la réciproque, les droites sont parallèles.`:`Les angles ${k} ne sont pas égaux : les droites ne sont pas parallèles.`)}},
 {id:'triangle',t:'Angles d\'un triangle',g(r,L){
  if(L===1){let a,b;do{a=ri(r,20,110);b=ri(r,20,110)}while(a+b>165);return Q(`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième (en °) ?`,180-a-b,`180 − ${a} − ${b} = ${180-a-b}.`)}
  if(L===2){if(r()<.5){const v=2*ri(r,10,70);return Q(`Un triangle isocèle a un angle au sommet de ${v}°. Combien mesure chaque angle à la base (en °) ?`,(180-v)/2,`Les deux angles à la base sont égaux : (180 − ${v}) ÷ 2 = ${(180-v)/2}.`)}const w=ri(r,20,85);return Q(`Un triangle isocèle a deux angles à la base de ${w}°. Combien mesure l'angle au sommet (en °) ?`,180-2*w,`180 − 2 × ${w} = ${180-2*w}.`)}
  const C=[];for(let p=2;p<=5;p++)for(let q=2;q<=6;q++)if(p!==q&&180%(1+p+q)===0)C.push([p,q]);const [p,q]=pick(r,C),B=180/(1+p+q),W=['','','le double','le triple','le quadruple','le quintuple','le sextuple'];
  return Q(`Dans un triangle ABC, Â mesure ${W[p]} de B̂ et Ĉ mesure ${W[q]} de B̂. Combien mesure B̂ (en °) ?`,B,`B̂ + ${p}B̂ + ${q}B̂ = ${1+p+q}B̂ = 180°, donc B̂ = ${B}°.`)}}
];
const TRIGEN=(prims,maxc)=>{const o=[];prims.forEach(([a,b,c])=>{for(let k=1;k*c<=maxc;k++){o.push([a*k,b*k,c*k]);o.push([b*k,a*k,c*k])}});return o};
const TRI1=TRIGEN([[3,4,5],[5,12,13],[8,15,17]],30),TRI2=TRIGEN([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[12,35,37],[9,40,41]],60).filter(t=>t[2]>12);

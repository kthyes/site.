/* ============================================================
   Questions ajoutées aux notions qui tournaient sur 2 à 7 questions.
   Chargé après les exercices et avant 20-app.js.
   NQ['chapitre/notion'] = { niveau : [nombre de questions déjà existantes, [nouvelles questions]] }
   ============================================================ */
const NQ=(()=>{
const c=(t,a,w,e)=>r=>CH(t,shuf(r,[a,...w]),a,e);           // une bonne réponse, des mauvaises
const v=(t,ok,e)=>()=>CH(`Vrai ? « ${t} »`,['Oui','Non'],ok?'Oui':'Non',e);
const n=(t,a,e)=>()=>Q(t,a,e);
const vc=x=>'vecteur '+x;
const T='Translation',R='Rotation',SA='Symétrie axiale',SC2='Symétrie centrale';
const tr=(t,a,e)=>()=>CH(t,TR,a,e);
const QUAD=['parallélogramme','rectangle','losange','carré'],q4=(t,a,e)=>()=>CH(t,QUAD,a,e);
const transfoReco={
 1:[3,[
  tr('Un ascenseur monte du 1er au 4e étage. Son mouvement est une…',T,'Il glisse en ligne droite, sans tourner.'),
  tr('Les aiguilles d\'une montre avancent. Leur mouvement est une…',R,'Elles tournent autour du centre de la montre.'),
  tr('Ton reflet dans un miroir correspond à une…',SA,'Le miroir joue le rôle de l\'axe : la figure est retournée.'),
  tr('Un tiroir qu\'on ouvre fait une…',T,'Il glisse tout droit, sans tourner.'),
  tr('Une grande roue de fête foraine tourne. La roue fait une…',R,'Elle tourne autour de son axe.'),
  tr('On plie une feuille en deux : les deux dessins se superposent. C\'est une…',SA,'Le pli est l\'axe de symétrie.'),
  tr('On fait faire un demi-tour à une figure autour d\'un point. Le nom le plus précis est…',SC2,'Un demi-tour autour d\'un point est une symétrie centrale.'),
  tr('Une porte qu\'on ouvre, vue du dessus, fait une…',R,'Elle tourne autour de ses gonds.')]],
 2:[3,[
  tr('Le 4e motif d\'une frise est l\'image du 1er par une…',T,'On enchaîne trois glissements identiques : c\'est encore un glissement.'),
  tr('Dans un hexagone régulier, on passe d\'un sommet au suivant en tournant de 60° autour du centre. C\'est une…',R,'On tourne autour du centre, d\'un angle de 360° ÷ 6 = 60°.'),
  tr('Les deux ailes d\'un papillon se correspondent par une…',SA,'L\'axe passe par le corps du papillon.'),
  tr('Dans un parallélogramme de centre O, chaque sommet va sur le sommet opposé. Le nom le plus précis de cette transformation est…',SC2,'O est le milieu des deux diagonales : c\'est le centre de la symétrie.'),
  tr('Une figure et son image sont dans le même sens, de même taille, et leurs côtés sont restés parallèles deux à deux, sans demi-tour. C\'est une…',T,'Rien n\'a tourné ni été retourné : la figure a glissé.'),
  tr('La lettre N revient sur elle-même après un demi-tour autour de son milieu. Le nom le plus précis de cette transformation est…',SC2,'Un demi-tour autour d\'un point est une symétrie centrale.'),
  tr('Les pales d\'une éolienne passent d\'une position à l\'autre par une…',R,'Elles tournent autour du centre de l\'hélice.')]],
 3:[6,[
  tr('Sur un quadrillage, chaque point avance de 3 carreaux à droite et de 2 vers le haut. C\'est une…',T,'Tous les points se déplacent de la même façon.'),
  tr('Pour chaque point M d\'une figure et son image M′, la droite (d) est la médiatrice de [MM′]. C\'est une…',SA,'(d) est l\'axe : elle coupe chaque segment [MM′] en son milieu, à angle droit.'),
  tr('Pour chaque point M d\'une figure et son image M′, le point O est le milieu de [MM′]. Le nom le plus précis est…',SC2,'O est le centre de la symétrie.'),
  tr('Pour chaque point M d\'une figure et son image M′, OM = OM′ et l\'angle MOM′ mesure 50°, toujours dans le même sens. C\'est une…',R,'On tourne de 50° autour de O.'),
  tr('ABDC est un parallélogramme non rectangle. La transformation qui envoie A sur B et C sur D est une…',T,'De A à B et de C à D, c\'est le même glissement.'),
  tr('Un triangle et son image n\'ont pas la même orientation : l\'un est le retourné de l\'autre. C\'est une…',SA,'Des quatre transformations, seule la symétrie axiale retourne les figures.')]],
 4:[4,[
  tr('Une translation suivie d\'une autre translation équivaut à une…',T,'Deux glissements à la suite font un seul glissement.'),
  tr('Deux rotations de même centre et de même sens, de 50° puis 70°, équivalent à une…',R,'On tourne en tout de 50° + 70° = 120° autour du même centre.'),
  tr('ABCD est un carré de centre O. La transformation de centre O qui envoie A sur B et B sur C est une…',R,'On tourne d\'un quart de tour (90°) autour de O.'),
  tr('ABCD est un carré. La transformation qui envoie A sur B et D sur C est une translation ou une symétrie axiale. Si elle envoie aussi B sur A, c\'est une…',SA,'A et B sont échangés : une translation ne peut pas échanger deux points.'),
  tr('Une symétrie axiale suivie de la même symétrie axiale, puis d\'un glissement, équivaut à une…',T,'Les deux symétries s\'annulent : il ne reste que le glissement.')]]};
const transfoProp={
 1:[2,[
  v('Une translation conserve les angles.',true,'La figure glisse, elle ne se déforme pas.'),
  v('Une rotation conserve les longueurs.',true,'La figure tourne, elle ne se déforme pas.'),
  v('Une translation agrandit la figure.',false,'Une translation conserve les longueurs.'),
  v('L\'image d\'un cercle par une rotation est un cercle de même rayon.',true,'Une rotation conserve les longueurs, donc le rayon.'),
  v('L\'image d\'un segment de 5 cm par une translation mesure 5 cm.',true,'Une translation conserve les longueurs.'),
  v('L\'image d\'un angle de 40° par une rotation de 90° mesure 130°.',false,'Une rotation conserve les angles : l\'image mesure 40°.'),
  v('L\'image d\'un carré par une rotation peut être un rectangle non carré.',false,'Longueurs et angles sont conservés : l\'image est un carré identique.')]],
 2:[2,[
  v('L\'image d\'une droite par une translation est une droite parallèle.',true,'La droite glisse sans tourner.'),
  v('L\'image d\'une droite par une rotation de 90° est une droite parallèle.',false,'Elle a tourné de 90° : elle est perpendiculaire à la première.'),
  v('Le centre d\'une rotation ne bouge pas.',true,'Tous les autres points tournent autour de lui.'),
  v('Dans une translation (non nulle), un point peut rester à sa place.',false,'Tous les points se déplacent de la même longueur.'),
  v('Après une rotation de 360°, la figure revient à sa position de départ.',true,'360° est un tour complet.'),
  n('Un triangle a une aire de 12 cm². Quelle est l\'aire de son image par une rotation, en cm² ?',12,'Une rotation conserve les aires.'),
  n('ABC a un périmètre de 17 cm. Quel est le périmètre de son image par une translation, en cm ?',17,'Une translation conserve les longueurs, donc le périmètre.')]]};
return{
'droites6/notation':{
 1:[2,[
  c('Quelle notation désigne le segment d\'extrémités M et N ?','[MN]',['(MN)','[MN)','MN'],'Deux crochets : la ligne s\'arrête en M et en N.'),
  c('Quelle notation désigne la droite qui passe par M et N ?','(MN)',['[MN]','[MN)','MN'],'Deux parenthèses : la ligne continue des deux côtés.'),
  v('Un segment a deux extrémités.',true,'Le segment [AB] s\'arrête en A et en B.'),
  v('On peut mesurer la longueur d\'une droite avec une règle.',false,'Une droite est illimitée : elle n\'a pas de longueur.'),
  v('On peut mesurer la longueur d\'un segment avec une règle.',true,'Un segment a deux extrémités, donc une longueur.'),
  v('(AB) et (BA) désignent la même droite.',true,'Les deux passent par A et par B.')]],
 2:[4,[
  c('Quelle notation désigne la demi-droite d\'origine M qui passe par N ?','[MN)',['(MN]','[MN]','(MN)'],'Le crochet est du côté de l\'origine M, la parenthèse du côté où la ligne continue.'),
  c('Quelle est l\'origine de la demi-droite [EF) ?','E',['F','le milieu de [EF]','elle n\'en a pas'],'Le crochet est du côté de E : la ligne commence en E.'),
  c('On écrit « … = 5 cm ». Que peut-on mettre à la place des points ?','AB',['[AB]','(AB)','[AB)'],'Une longueur s\'écrit sans crochet ni parenthèse.'),
  v('[AB) et [BA) désignent la même demi-droite.',false,'La première commence en A, la seconde commence en B.'),
  v('[AB] et [BA] désignent le même segment.',true,'Les extrémités sont les mêmes.')]],
 3:[3,[
  c('B est un point du segment [AC], avec AB = 3 cm et BC = 4 cm. Quelle est la longueur AC ?','7 cm',['1 cm','12 cm','On ne peut pas savoir'],'B est entre A et C : AC = AB + BC = 3 + 4 = 7 cm.'),
  c('I appartient à [AB] et IA = IB. Le point I est…','le milieu de [AB]',['une extrémité de [AB]','en dehors de [AB]','l\'origine de [AB)'],'Le milieu est le point du segment à égale distance des deux extrémités.'),
  v('Si C appartient à [AB], alors C appartient à (AB).',true,'Le segment [AB] est une partie de la droite (AB).'),
  v('Si C appartient à (AB), alors C appartient à [AB].',false,'C peut être sur la droite, en dehors du segment.'),
  c('Le symbole ∉ signifie…','n\'appartient pas à',['appartient à','est parallèle à','est perpendiculaire à'],'La barre veut dire « non » : c\'est le contraire de ∈.')]],
 4:[3,[
  n('I est le milieu de [AB] et AB = 9 cm. Quelle est la longueur AI, en cm ?',4.5,'AI est la moitié de AB : 9 ÷ 2 = 4,5 cm.'),
  n('Combien de droites différentes passent par deux points parmi 5 points, si 3 points ne sont jamais alignés ?',10,'Chaque point est relié à 4 autres : 5 × 4 = 20. Chaque droite est comptée deux fois : 20 ÷ 2 = 10.'),
  c('A, B et C sont alignés dans cet ordre. Quelle demi-droite contient les trois points ?','[AC)',['[BC)','[BA)','[CB]'],'[AC) commence en A et passe par B puis C.'),
  c('AB = 6 cm, BC = 2 cm et AC = 8 cm. Que peut-on dire ?','B appartient à [AC]',['C appartient à [AB]','A appartient à [BC]','Les points forment un triangle'],'AB + BC = 6 + 2 = 8 = AC : B est sur le segment [AC].')]]},
'perp6/props':{
 2:[3,[
  c('(a) ⊥ (b) et (b) // (c). Que peut-on en déduire ?','(a) ⊥ (c)',['(a) // (c)','(a) // (b)','(b) ⊥ (c)'],'Si deux droites sont parallèles, toute perpendiculaire à l\'une est perpendiculaire à l\'autre.'),
  c('(d) ⊥ (m) et (e) ⊥ (m). Que peut-on en déduire ?','(d) // (e)',['(d) ⊥ (e)','(d) // (m)','(e) // (m)'],'Deux droites perpendiculaires à une même droite sont parallèles.'),
  c('(d) // (e) et (e) // (f). Que peut-on en déduire ?','(d) // (f)',['(d) ⊥ (f)','(d) ⊥ (e)','(e) ⊥ (f)'],'Deux droites parallèles à une même droite sont parallèles entre elles.'),
  v('Deux droites qui se coupent sont toujours perpendiculaires.',false,'Il faut qu\'elles se coupent en formant un angle droit.'),
  v('Deux droites perpendiculaires se coupent.',true,'Elles se coupent en formant un angle droit.'),
  v('Dans un rectangle, les côtés opposés sont parallèles.',true,'Ils sont perpendiculaires à un même côté.')]],
 4:[2,[
  c('(d₁) // (d₂), (d₂) ⊥ (d₃) et (d₃) // (d₄). Que peut-on dire de (d₁) et (d₄) ?','Elles sont perpendiculaires',['Elles sont parallèles','On ne peut pas savoir'],'(d₁) // (d₂) et (d₂) ⊥ (d₃), donc (d₁) ⊥ (d₃). Comme (d₃) // (d₄), (d₁) ⊥ (d₄).'),
  c('(d₁) // (d₂), (d₂) // (d₃) et (d₃) ⊥ (d₄). Que peut-on dire de (d₁) et (d₄) ?','Elles sont perpendiculaires',['Elles sont parallèles','On ne peut pas savoir'],'(d₁) // (d₃) et (d₃) ⊥ (d₄), donc (d₁) ⊥ (d₄).'),
  c('(d₁) // (d₂), (d₂) ⊥ (d₃) et (d₃) ⊥ (d₄). Que peut-on dire de (d₁) et (d₄) ?','Elles sont parallèles',['Elles sont perpendiculaires','On ne peut pas savoir'],'(d₂) et (d₄) sont perpendiculaires à (d₃), donc parallèles. Et (d₁) // (d₂).'),
  c('(d₁) coupe (d₂) sans angle droit, et (d₂) // (d₃). Que peut-on dire de (d₁) et (d₃) ?','Elles se coupent sans angle droit',['Elles sont parallèles','Elles sont perpendiculaires'],'(d₁) coupe deux parallèles en formant les mêmes angles.'),
  c('ABCD est un rectangle et (e) ⊥ (AB). Que peut-on dire de (e) et (CD) ?','Elles sont perpendiculaires',['Elles sont parallèles','On ne peut pas savoir'],'Dans un rectangle (AB) // (CD). (e) est perpendiculaire à (AB), donc aussi à (CD).')]]},
'triangles6/nature':{
 1:[3,[
  c('Un triangle a des côtés de 5 cm, 5 cm et 3 cm. Il est…','isocèle',['équilatéral','rectangle','quelconque'],'Il a exactement deux côtés de même longueur.'),
  c('Un triangle a des côtés de 4 cm, 4 cm et 4 cm. Il est…','équilatéral',['rectangle','quelconque','plat'],'Ses trois côtés ont la même longueur.'),
  c('Un triangle a trois angles de 60°. Il est…','équilatéral',['rectangle','quelconque','plat'],'Un triangle qui a trois angles égaux est équilatéral.'),
  c('Dans un triangle rectangle, le côté en face de l\'angle droit s\'appelle…','l\'hypoténuse',['la base','la hauteur','la diagonale'],'L\'hypoténuse est aussi le côté le plus long.'),
  c('ABC est isocèle en A. Quels côtés ont la même longueur ?','[AB] et [AC]',['[AB] et [BC]','[AC] et [BC]','les trois côtés'],'Les deux côtés égaux partent du sommet principal A.'),
  n('Combien de côtés a un quadrilatère ?',4,'« Quadri » veut dire quatre.')]],
 2:[3,[
  c('Quel quadrilatère a ses 4 côtés de même longueur et 4 angles droits ?','Carré',['Rectangle','Losange','Trapèze'],'C\'est la définition du carré.'),
  v('Dans un rectangle, les diagonales ont la même longueur.',true,'C\'est une propriété du rectangle.'),
  v('Dans un losange, les 4 côtés ont la même longueur.',true,'C\'est la définition du losange.'),
  v('Un triangle peut avoir deux angles droits.',false,'Les deux côtés seraient parallèles : ils ne se couperaient jamais.'),
  n('Un losange a un côté de 7 cm. Quel est son périmètre, en cm ?',28,'Les 4 côtés mesurent 7 cm : 4 × 7 = 28 cm.'),
  c('Un triangle rectangle qui a aussi deux côtés de même longueur est…','rectangle isocèle',['équilatéral','quelconque','plat'],'C\'est la moitié d\'un carré coupé selon une diagonale.')]],
 3:[5,[
  v('Un triangle équilatéral est aussi un triangle isocèle.',true,'Il a au moins deux côtés de même longueur.'),
  v('Un triangle rectangle peut être équilatéral.',false,'Un triangle équilatéral a trois angles de 60°.'),
  v('Un losange qui a un angle droit est un carré.',true,'Il a 4 côtés égaux et ses 4 angles sont alors droits.'),
  v('Les diagonales d\'un rectangle sont toujours perpendiculaires.',false,'C\'est vrai seulement si le rectangle est un carré.'),
  v('Les diagonales d\'un rectangle se coupent en leur milieu.',true,'C\'est une propriété du rectangle.'),
  v('Un quadrilatère qui a deux angles droits est forcément un rectangle.',false,'Un trapèze rectangle a aussi deux angles droits. Il en faut trois.')]]},
'triangles6/codage':{
 4:[3,[
  c('Sur une figure à main levée, les 4 côtés portent le même codage et aucun angle n\'est codé. On peut affirmer que c\'est un…','losange',['carré','rectangle'],'On sait seulement que les 4 côtés sont égaux.'),
  c('Sur une figure à main levée, 3 angles sont codés droits. On peut affirmer que c\'est un…','rectangle',['carré','losange'],'Un quadrilatère qui a trois angles droits est un rectangle. Rien ne dit que ses côtés sont égaux.'),
  c('Un rectangle a deux côtés qui se suivent marqués du même codage. C\'est un…','carré',['rectangle non carré','losange non carré'],'Rectangle, avec deux côtés consécutifs égaux : les 4 côtés sont égaux.'),
  v('Sur une figure, deux côtés semblent égaux mais ne sont pas codés. On peut affirmer qu\'ils sont égaux.',false,'On ne se fie qu\'au codage et à l\'énoncé, pas à l\'œil.'),
  v('Deux segments qui portent le même codage ont la même longueur.',true,'C\'est le rôle du codage.')]]},
'symetrie6/axes':{
 1:[5,[
  n('Combien d\'axes de symétrie a la lettre A (majuscule d\'imprimerie) ?',1,'Un seul axe, vertical.'),
  n('Combien d\'axes de symétrie a la lettre H (majuscule d\'imprimerie) ?',2,'Un axe vertical et un axe horizontal.'),
  n('Combien d\'axes de symétrie a la lettre F (majuscule d\'imprimerie) ?',0,'Aucun pli ne superpose les deux parties.'),
  n('Combien d\'axes de symétrie a la lettre E (majuscule d\'imprimerie) ?',1,'Un seul axe, horizontal.'),
  v('La médiatrice d\'un segment est un axe de symétrie de ce segment.',true,'En pliant le long de la médiatrice, les deux extrémités se superposent.')]],
 3:[4,[
  n('Combien d\'axes de symétrie a un parallélogramme (ni rectangle, ni losange) ?',0,'Aucun pli ne superpose les deux moitiés : il a un centre de symétrie, mais pas d\'axe.'),
  n('Combien d\'axes de symétrie a un angle ?',1,'Sa bissectrice.'),
  n('Un polygone régulier a 9 axes de symétrie. Combien de côtés a-t-il ?',9,'Un polygone régulier à n côtés a n axes de symétrie.'),
  v('Les diagonales d\'un rectangle non carré sont des axes de symétrie.',false,'En pliant selon une diagonale, les deux triangles ne se superposent pas. Les axes sont les médiatrices des côtés.'),
  v('Les diagonales d\'un losange sont des axes de symétrie.',true,'En pliant selon une diagonale, les deux triangles se superposent.')]]},
'symetrie6/props':{
 1:[4,[
  n('[AB] mesure 6 cm. Combien mesure son symétrique par rapport à une droite, en cm ?',6,'La symétrie axiale conserve les longueurs.'),
  n('Un angle mesure 35°. Combien mesure son symétrique par rapport à une droite, en degrés ?',35,'La symétrie axiale conserve les angles.'),
  v('Le symétrique d\'un cercle est un cercle de même rayon.',true,'La symétrie axiale conserve les longueurs.'),
  v('Le symétrique d\'une droite par rapport à un axe est une droite.',true,'La symétrie axiale conserve l\'alignement.'),
  v('Un point situé sur l\'axe est son propre symétrique.',true,'En pliant le long de l\'axe, il ne bouge pas.'),
  v('Le symétrique d\'un triangle a un périmètre plus petit.',false,'Les longueurs sont conservées, donc le périmètre aussi.')]]},
'volumes6/unites':{
 4:[3,[
  n('Combien de cubes de 2 cm d\'arête faut-il pour remplir une boîte cubique de 10 cm d\'arête ?',125,'Sur chaque arête, on range 10 ÷ 2 = 5 cubes : 5 × 5 × 5 = 125.'),
  n('Combien de cubes de 1 cm d\'arête faut-il pour remplir une boîte de 6 cm sur 5 cm sur 4 cm ?',120,'6 × 5 × 4 = 120.'),
  n('Un aquarium mesure 50 cm sur 30 cm sur 40 cm. Combien de litres contient-il ?',60,'50 × 30 × 40 = 60 000 cm³. 1 L = 1 000 cm³, donc 60 L.'),
  n('Combien de bouteilles de 50 cL peut-on remplir avec 12 L d\'eau ?',24,'12 L = 1 200 cL et 1 200 ÷ 50 = 24.'),
  n('Un robinet qui goutte perd 5 cL par heure. Combien de litres perd-il en 2 jours ?',2.4,'2 jours = 48 h : 48 × 5 = 240 cL = 2,4 L.'),
  n('Combien de litres faut-il pour remplir un cube de 20 cm d\'arête ?',8,'20 × 20 × 20 = 8 000 cm³ = 8 L.')]]},
'volumes6/solides':{
 1:[6,[
  c('Quelle est la forme des faces d\'un cube ?','des carrés',['des triangles','des disques','des losanges non carrés'],'Les 6 faces d\'un cube sont des carrés identiques.'),
  c('Quelle est la forme des faces d\'un pavé droit ?','des rectangles',['des triangles','des disques','des trapèzes'],'Les 6 faces d\'un pavé droit sont des rectangles.'),
  c('Quel solide n\'a aucun sommet ni aucune arête droite ?','la boule',['le cube','le pavé droit','la pyramide'],'Une boule est entièrement arrondie.'),
  c('Une boîte de chaussures a la forme d\'un…','pavé droit',['cylindre','cône','prisme à base triangulaire'],'Ses 6 faces sont des rectangles.'),
  v('Un cube est un pavé droit particulier.',true,'C\'est un pavé droit dont toutes les faces sont des carrés.')]],
 2:[6,[
  n('Combien d\'arêtes partent de chaque sommet d\'un pavé droit ?',3,'Une pour la longueur, une pour la largeur, une pour la hauteur.'),
  n('Toutes les arêtes d\'un cube mesurent 3 cm. Quelle est la longueur totale de ses arêtes, en cm ?',36,'Un cube a 12 arêtes : 12 × 3 = 36 cm.'),
  n('Quand on pose un cube sur une table, combien de faces ne touchent pas la table ?',5,'6 faces, moins celle du dessous.'),
  n('Combien de faces d\'un pavé droit sont parallèles à une face donnée (sans la compter) ?',1,'Seule la face opposée lui est parallèle.'),
  n('Combien de carrés faut-il dessiner pour le patron d\'un cube ?',6,'Un par face.')]]},
'para5/props':{
 4:[4,[
  c('Un parallélogramme a un angle droit. C\'est un…','rectangle',['losange','carré','trapèze non parallélogramme'],'Un parallélogramme qui a un angle droit est un rectangle. Rien ne dit que ses côtés sont égaux.'),
  c('Un rectangle a ses diagonales perpendiculaires. C\'est un…','carré',['rectangle non carré','losange non carré','trapèze'],'Diagonales perpendiculaires : c\'est aussi un losange. Rectangle et losange, donc carré.'),
  c('Un losange a ses diagonales de même longueur. C\'est un…','carré',['rectangle non carré','losange non carré','trapèze'],'Diagonales de même longueur : c\'est aussi un rectangle. Losange et rectangle, donc carré.'),
  v('Un quadrilatère qui a deux côtés opposés parallèles et de même longueur (non croisé) est un parallélogramme.',true,'C\'est une propriété de reconnaissance du parallélogramme.'),
  v('Un quadrilatère qui a ses diagonales perpendiculaires est toujours un losange.',false,'Il faut aussi que les diagonales se coupent en leur milieu : un cerf-volant n\'est pas un losange.')]]},
'para5/codage':{
 1:[2,[
  v('Si les diagonales d\'un quadrilatère se coupent en leur milieu, c\'est un parallélogramme.',true,'C\'est la propriété de reconnaissance par les diagonales.'),
  v('Si les diagonales d\'un quadrilatère ont la même longueur, c\'est forcément un parallélogramme.',false,'Il faut qu\'elles aient le même milieu.'),
  v('Si les diagonales d\'un quadrilatère sont perpendiculaires, c\'est forcément un parallélogramme.',false,'Un cerf-volant a des diagonales perpendiculaires sans être un parallélogramme.'),
  c('[AC] et [BD] ont le même milieu O. Quel quadrilatère est un parallélogramme ?','ABCD',['ABDC','ACBD','ADBC'],'Les diagonales sont [AC] et [BD] : les sommets se lisent dans l\'ordre A, B, C, D.'),
  n('ABCD est un parallélogramme de centre O et AC = 10 cm. Combien mesure OA, en cm ?',5,'O est le milieu de [AC] : 10 ÷ 2 = 5 cm.'),
  n('ABCD est un parallélogramme de centre O et OB = 4 cm. Combien mesure BD, en cm ?',8,'O est le milieu de [BD] : 2 × 4 = 8 cm.')]],
 2:[3,[
  q4('Les diagonales d\'un quadrilatère se coupent en leur milieu et ont la même longueur. On est sûr que c\'est un…','rectangle','Même milieu : parallélogramme. Même longueur en plus : rectangle.'),
  q4('Les diagonales d\'un quadrilatère se coupent en leur milieu et sont perpendiculaires. On est sûr que c\'est un…','losange','Même milieu : parallélogramme. Perpendiculaires en plus : losange.'),
  q4('Les diagonales d\'un quadrilatère se coupent en leur milieu. On ne sait rien d\'autre. On est sûr que c\'est un…','parallélogramme','Sans autre information, on ne peut pas en dire plus.'),
  n('ABCD est un rectangle de centre O et AC = 12 cm. Combien mesure OB, en cm ?',6,'Les diagonales ont la même longueur et le même milieu : OB = 12 ÷ 2 = 6 cm.'),
  n('ABCD est un losange de centre O. Combien de degrés mesure l\'angle AOB ?',90,'Les diagonales d\'un losange sont perpendiculaires.')]],
 3:[4,[
  q4('Diagonales de même milieu, de même longueur et perpendiculaires : c\'est un…','carré','C\'est à la fois un rectangle et un losange.'),
  c('ABCD est un parallélogramme. Que faut-il ajouter pour être sûr que c\'est un rectangle ?','AC = BD',['AB = BC','(AC) ⊥ (BD)','AB = CD'],'Un parallélogramme dont les diagonales ont la même longueur est un rectangle.'),
  c('ABCD est un parallélogramme. Que faut-il ajouter pour être sûr que c\'est un losange ?','(AC) ⊥ (BD)',['AC = BD','(AB) ⊥ (BC)','AB = CD'],'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.'),
  c('ABCD est un rectangle. Que faut-il ajouter pour être sûr que c\'est un carré ?','(AC) ⊥ (BD)',['AC = BD','AB = CD','(AB) // (CD)'],'Les trois autres affirmations sont vraies dans tous les rectangles.'),
  v('ABCD est un parallélogramme de centre O avec OA = OB. C\'est un rectangle.',true,'OA = OB donc AC = BD : les diagonales ont la même longueur.')]],
 4:[3,[
  q4('Deux cercles de même centre O ont des rayons différents. [AC] est un diamètre du premier, [BD] un diamètre du second, non alignés. On est sûr que ABCD est un…','parallélogramme','O est le milieu de [AC] et de [BD], mais les diagonales n\'ont pas la même longueur.'),
  q4('[AC] et [BD] sont deux diamètres d\'un même cercle. On est sûr que ABCD est un…','rectangle','Même milieu (le centre) et même longueur (le diamètre).'),
  q4('[AC] et [BD] sont deux diamètres perpendiculaires d\'un même cercle. On est sûr que ABCD est un…','carré','Même milieu, même longueur et perpendiculaires.'),
  c('ABCD est un parallélogramme de centre O, OA = 3 cm et OB = 3 cm. On est sûr que c\'est un…','rectangle',['losange','carré','trapèze non parallélogramme'],'AC = BD = 6 cm : les diagonales ont la même longueur.'),
  c('ABCD est un losange de centre O, OA = 3 cm et OB = 3 cm. On est sûr que c\'est un…','carré',['losange non carré','rectangle non carré','trapèze'],'AC = BD = 6 cm : un losange dont les diagonales ont la même longueur est un carré.')]]},
'symc5/props':{
 4:[3,[
  v('Une droite et sa symétrique par rapport à un point sont toujours parallèles.',true,'C\'est une propriété de la symétrie centrale.'),
  c('Le symétrique d\'un segment [AB] par rapport à un point O est un segment…','parallèle et de même longueur',['perpendiculaire et de même longueur','parallèle et deux fois plus long','de même longueur mais jamais parallèle'],'La symétrie centrale conserve les longueurs et transforme une droite en droite parallèle (ou confondue).'),
  c('A′ est le symétrique de A par rapport à O, et B′ celui de B (A, B et O non alignés). ABA′B′ est un…','parallélogramme',['trapèze non parallélogramme','triangle','quadrilatère sans propriété'],'O est le milieu de [AA′] et de [BB′] : les diagonales ont le même milieu.'),
  v('Si A′ est le symétrique de A par rapport à O, alors A est le symétrique de A′ par rapport à O.',true,'O est le milieu de [AA′] dans les deux cas.'),
  v('Le seul point qui ne bouge pas dans une symétrie centrale est le centre.',true,'Tous les autres points passent de l\'autre côté du centre.'),
  n('Un triangle a un périmètre de 14 cm. Quel est le périmètre de son symétrique par rapport à un point, en cm ?',14,'La symétrie centrale conserve les longueurs.')]]},
'symc5/centre':{
 1:[5,[
  ...[['La lettre S (majuscule)',1],['La lettre Z (majuscule)',1],['La lettre A (majuscule)',0],['La lettre T (majuscule)',0],['Un segment',1],['Un carré',1]].map(([f,o])=>()=>CH(`${f} a-t-${/^La|^Une/.test(f)?'elle':'il'} un centre de symétrie ?`,['Oui','Non'],o?'Oui':'Non',o?'La figure revient sur elle-même après un demi-tour.':'Après un demi-tour, la figure a la tête en bas : elle ne se superpose pas.'))]]},
'solides5/elements':{
 1:[6,[
  n('Combien de bases a un prisme droit ?',2,'Deux bases parallèles et superposables.'),
  c('Quelle est la forme des bases d\'un cylindre ?','des disques',['des carrés','des triangles','des rectangles'],'Un cylindre a deux disques de même rayon comme bases.'),
  c('Quelle est la forme des faces latérales d\'un prisme droit ?','des rectangles',['des disques','des triangles','des trapèzes'],'Dans un prisme droit, les faces latérales sont toujours des rectangles.'),
  v('Un pavé droit est un prisme droit.',true,'Sa base est un rectangle.'),
  c('Une boîte de conserve a la forme d\'un…','cylindre',['cône','prisme à base triangulaire','pavé droit'],'Deux bases en forme de disque et une surface latérale arrondie.')]],
 2:[3,[
  n('Combien de faces latérales a un prisme droit à base pentagonale ?',5,'Une par côté de la base.'),
  n('Combien de faces en tout a un prisme droit à base hexagonale ?',8,'6 faces latérales et 2 bases.'),
  n('Combien de sommets a un prisme droit à base pentagonale ?',10,'5 sommets sur chaque base : 2 × 5 = 10.'),
  n('Combien d\'arêtes a un prisme droit à base hexagonale ?',18,'6 sur chaque base et 6 arêtes latérales : 3 × 6 = 18.'),
  c('Le patron de la surface latérale d\'un cylindre est un…','rectangle',['disque','triangle','trapèze'],'En déroulant la surface latérale, on obtient un rectangle.')]],
 4:[7,[
  n('Un prisme droit a 21 arêtes. Combien de sommets a-t-il ?',14,'21 ÷ 3 = 7 côtés pour la base, donc 2 × 7 = 14 sommets.'),
  n('Un prisme droit a 9 faces. Combien de côtés a sa base ?',7,'9 faces − 2 bases = 7 faces latérales, donc 7 côtés.'),
  n('Un cylindre a un rayon de 5 cm. Quelle longueur, en cm et arrondie au dixième, a le côté du rectangle qui s\'enroule autour de la base ?',31.4,'C\'est le périmètre du disque : 2 × π × 5 ≈ 31,4 cm.')]]},
'prop5/reconnaitre':{
 4:[4,[
  v('Le périmètre d\'un carré est proportionnel à son côté.',true,'On multiplie toujours le côté par 4.'),
  v('Le périmètre d\'un cercle est proportionnel à son rayon.',true,'On multiplie toujours le rayon par 2 × π.'),
  v('Un taxi prend 3 € au départ, puis 2 € par km. Le prix est proportionnel à la distance.',false,'Pour 1 km : 5 €. Pour 2 km : 7 €, et pas 10 €.'),
  v('À vitesse constante, la distance parcourue est proportionnelle à la durée.',true,'On multiplie toujours la durée par la vitesse.'),
  v('L\'abonnement coûte 15 € par mois, sans autre frais. Le prix payé est proportionnel au nombre de mois.',true,'On multiplie toujours le nombre de mois par 15.'),
  v('La masse d\'un bébé est proportionnelle à son âge.',false,'À 2 ans, un enfant ne pèse pas deux fois plus qu\'à 1 an.')]]},
'probas5/proba':{
 4:[3,[
  ()=>FQ('On lance un dé à 6 faces. Quelle est la probabilité d\'obtenir un nombre premier ?',[1,2],`Les nombres premiers sont 2, 3 et 5 : 3 issues sur 6, soit ${fr(3,6)} = ${fr(1,2)}.`),
  ()=>FQ('Un sac contient 3 boules rouges, 4 vertes et 5 bleues. On en tire une. Quelle est la probabilité qu\'elle ne soit pas bleue ?',[7,12],`3 + 4 = 7 boules ne sont pas bleues, sur 12 : ${fr(7,12)}.`),
  ()=>FQ('La probabilité de gagner à un jeu est 2/7. Quelle est la probabilité de perdre ?',[5,7],`Gagner et perdre sont contraires : 1 − ${fr(2,7)} = ${fr(5,7)}.`),
  c('Laquelle de ces valeurs ne peut pas être une probabilité ?','1,2',['0','0,35','1'],'Une probabilité est toujours comprise entre 0 et 1.'),
  c('Un sac contient 5 boules rouges et rien d\'autre. Tirer une boule rouge est un événement de probabilité…','1',['0','0,5','5'],'L\'événement est certain : sa probabilité est 1.'),
  ()=>FQ('On écrit chaque lettre du mot MATHS sur une carte, et on en tire une. Quelle est la probabilité d\'obtenir une voyelle ?',[1,5],`Une seule voyelle, A, sur 5 lettres : ${fr(1,5)}.`)]]},
'probas5/freq':{
 1:[4,[
  n('On lance un dé à 6 faces 600 fois. Environ combien de fois obtient-on « 4 » ?',100,'Une chance sur 6 : 600 ÷ 6 = 100.'),
  n('On lance un dé à 6 faces 1 200 fois. Environ combien de fois obtient-on un nombre pair ?',600,'3 faces sur 6, soit la moitié : 1 200 ÷ 2 = 600.'),
  n('Une roue a 4 secteurs identiques, dont un seul gagnant. Sur 200 tours, environ combien de fois gagne-t-on ?',50,'Une chance sur 4 : 200 ÷ 4 = 50.'),
  n('Un sac contient une boule rouge et 9 boules noires. On tire 100 fois une boule, en la remettant. Environ combien de rouges ?',10,'Une chance sur 10 : 100 ÷ 10 = 10.'),
  n('On lance une pièce 60 fois et on obtient 27 « pile ». Combien de « face » a-t-on obtenus ?',33,'60 − 27 = 33.')]],
 4:[3,[
  v('Si on lance un dé 6 fois, on obtient forcément une fois chaque face.',false,'Chaque lancer est dû au hasard : une face peut sortir plusieurs fois, une autre jamais.'),
  v('Sur 10 000 lancers d\'une pièce, une fréquence de « pile » de 0,8 fait penser que la pièce est truquée.',true,'Sur un grand nombre de lancers, la fréquence devrait être proche de 0,5.'),
  v('Un dé équilibré vient de donner trois « 6 » de suite. Au lancer suivant, « 6 » a encore 1 chance sur 6.',true,'Le dé n\'a pas de mémoire.'),
  v('La fréquence d\'un événement peut être supérieure à 1.',false,'C\'est un nombre de fois divisé par le nombre total de lancers : elle est entre 0 et 1.'),
  v('Deux élèves qui lancent chacun 20 fois une pièce obtiennent forcément la même fréquence de « pile ».',false,'Les résultats varient d\'une série à l\'autre : c\'est la fluctuation.')]]},
'algo5/boucle':{
 2:[4,[
  n('Un programme répète 4 fois : « avancer de 50, tourner de 90° ». Quelle distance parcourt-on en tout ?',200,'4 fois 50 : 4 × 50 = 200.'),
  n('Un programme répète 6 fois : « avancer de 30, tourner de 60° ». Quel est le périmètre de la figure ?',180,'6 côtés de 30 : 6 × 30 = 180.'),
  n('Un programme répète 3 fois : « avancer de 80, tourner de … degrés ». Quel angle faut-il pour tracer un triangle équilatéral ?',120,'On fait un tour complet en 3 fois : 360 ÷ 3 = 120°.'),
  c('Un programme répète 2 fois : « avancer de 100, tourner de 90°, avancer de 50, tourner de 90° ». Quelle figure trace-t-il ?','un rectangle non carré',['un carré','un triangle équilatéral','un losange non carré'],'4 angles droits, des côtés de 100 et de 50 : c\'est un rectangle.'),
  n('Un programme répète 5 fois : « dire bonjour, attendre 2 secondes ». Combien de secondes attend-on en tout ?',10,'5 × 2 = 10 secondes.')]],
 3:[7,[
  n('Un programme trace un polygone régulier en tournant de 24° à chaque fois. Combien de côtés a-t-il ?',15,'360 ÷ 24 = 15.'),
  n('Un programme trace un polygone régulier en tournant de 18° à chaque fois. Combien de côtés a-t-il ?',20,'360 ÷ 18 = 20.'),
  n('x vaut 10. On répète 4 fois « ajouter 3 à x ». Que vaut x à la fin ?',22,'10 + 4 × 3 = 22.'),
  n('x vaut 1. On répète 5 fois « mettre x à 2 × x ». Que vaut x à la fin ?',32,'1 → 2 → 4 → 8 → 16 → 32.'),
  n('x vaut 50. On répète 6 fois « ajouter −4 à x ». Que vaut x à la fin ?',26,'50 − 6 × 4 = 26.')]]},
'transfo/reco':transfoReco,'transfo3/reco':transfoReco,'transfo/prop':transfoProp,'transfo3/prop':transfoProp,
'vecteurs2a/milieu':{
 1:[3,[
  c('I est le milieu de [AB]. Quel vecteur est égal au vecteur BI ?',vc('IA'),[vc('AI'),vc('IB'),vc('AB')],'On va de B à I comme de I à A : même direction, même sens, même longueur.'),
  c('Les vecteurs AM et MB sont égaux. Que peut-on dire de M ?','M est le milieu de [AB]',['M est confondu avec A','B est le milieu de [AM]','A est le milieu de [MB]'],'Vecteur AM = vecteur MB équivaut à : M est le milieu de [AB].'),
  c('B est le milieu de [AC]. Quelle égalité de vecteurs est vraie ?','AB = BC',['AB = CB','BA = BC','AC = AB'],'On va de A à B comme de B à C.'),
  v('Si AM = MB en longueurs, alors M est forcément le milieu de [AB].',false,'M peut être n\'importe quel point de la médiatrice de [AB]. Avec des vecteurs, en revanche, ce serait vrai.'),
  v('Si I est le milieu de [AB], les vecteurs IA et IB sont opposés.',true,'Même direction, même longueur, sens contraires.')]],
 3:[2,[
  c('ABCD est un parallélogramme. Quel vecteur est égal au vecteur AD ?',vc('BC'),[vc('CB'),vc('DA'),vc('DC')],'Les côtés opposés [AD] et [BC] sont parcourus dans le même sens.'),
  c('Les vecteurs EF et HG sont égaux (points non alignés). Quel quadrilatère est un parallélogramme ?','EFGH',['EFHG','EGFH','EHFG'],'Vecteur EF = vecteur HG équivaut à : EFGH est un parallélogramme.'),
  c('ABCD est un parallélogramme. Simplifie : vecteur CB + vecteur CD.',vc('CA'),[vc('AC'),vc('BD'),vc('DB')],'Règle du parallélogramme en partant de C : on arrive au sommet opposé A.'),
  c('ABCD est un parallélogramme. Simplifie : vecteur BA + vecteur BC.',vc('BD'),[vc('DB'),vc('AC'),vc('CA')],'Règle du parallélogramme en partant de B : on arrive au sommet opposé D.'),
  c('ABCD est un parallélogramme. Que vaut : vecteur AB + vecteur CD ?','vecteur nul',[vc('AC'),vc('BD'),'2 × vecteur AB'],'Vecteur CD = vecteur BA, et vecteur AB + vecteur BA est le vecteur nul.')]],
 4:[3,[
  c('ABCD est un parallélogramme de centre O. Quel vecteur est égal au vecteur DO ?',vc('OB'),[vc('BO'),vc('OD'),vc('DB')],'O est le milieu de [DB].'),
  c('ABCD est un parallélogramme de centre O. Simplifie : vecteur OA + vecteur OB + vecteur OC + vecteur OD.','vecteur nul',[vc('AC'),'2 × vecteur OA',vc('BD')],'OA et OC sont opposés, OB et OD aussi : tout s\'annule.'),
  ()=>FQ('ABCD est un parallélogramme de centre O. Complète : vecteur OB = k × vecteur DB. Que vaut k ?',[1,2],`O est le milieu de [DB] : k = ${fr(1,2)}.`),
  n('ABCD est un parallélogramme de centre O. Complète : vecteur BA + vecteur BC = k × vecteur BO. Que vaut k ?',2,'La somme est le vecteur BD, et O est le milieu de [BD] : k = 2.'),
  n('ABCD est un parallélogramme de centre O. Complète : vecteur CA = k × vecteur OC. Que vaut k ?',-2,'CA est deux fois plus long que OC et de sens contraire : k = −2.')]]},
'vecteurs2/expert':{
 2:[5,[
  r=>{const a=ri(r,2,5),b=ri(r,2,6),k=pick(r,[-3,-2,2,3]);return Q(`Pour quelle valeur de m les vecteurs de coordonnées (${a} ; ${b}) et (${n2s(k*a)} ; m) sont-ils colinéaires ?`,k*b,`<p>Le premier nombre est multiplié par ${n2s(k)}, donc le second aussi.</p>`+rows(['m','=',`${b} × ${k<0?`(${n2s(k)})`:k}`],['m','=',n2s(k*b)]))},
  r=>{const a=ri(r,2,6),b=ri(r,2,6),k=ri(r,2,4);return Q(`Les vecteurs de coordonnées (${a} ; ${b}) et (m + 1 ; ${k*b}) sont colinéaires. Que vaut m ?`,k*a-1,`<p>Le second nombre est multiplié par ${k}, donc le premier aussi.</p>`+rows(['m + 1','=',k*a],['m','=',k*a-1]))}]]},
'probas2/expert':{
 4:[5,[
  ()=>FQ('On lance deux dés équilibrés. Quelle est la probabilité d\'obtenir un double ?',[1,6],`6 doubles sur 36 issues : ${fr(6,36)} = ${fr(1,6)}.`),
  ()=>FQ('On lance deux dés équilibrés. Quelle est la probabilité que la somme soit égale à 7 ?',[1,6],`6 cases du tableau donnent 7 : (1;6), (2;5), (3;4), (4;3), (5;2), (6;1). ${fr(6,36)} = ${fr(1,6)}.`),
  ()=>FQ('On lance deux dés équilibrés. Quelle est la probabilité d\'obtenir au moins un 6 ?',[11,36],`Le contraire est « aucun 6 » : 5 × 5 = 25 issues sur 36. 1 − ${fr(25,36)} = ${fr(11,36)}.`),
  ()=>FQ('On lance deux dés équilibrés. Quelle est la probabilité que le produit des deux nombres soit impair ?',[1,4],`Les deux nombres doivent être impairs : 3 × 3 = 9 issues sur 36. ${fr(9,36)} = ${fr(1,4)}.`),
  ()=>FQ('On lance trois pièces équilibrées. Quelle est la probabilité d\'obtenir au moins un « pile » ?',[7,8],`Le contraire est « trois face » : 1 issue sur 8. 1 − ${fr(1,8)} = ${fr(7,8)}.`)]]}
}})();
/* on mélange les nouvelles questions aux anciennes, en proportion de leur nombre */
LEVELS.forEach(L=>L.chapters.forEach(ch=>(ch.skills||[]).forEach(sk=>{const k=ch.id+'/'+sk.id,N=NQ[k];if(!N)return;
 const mix=(g,l)=>function(r,...a){const [old,nw]=N[l];return r()*(old+nw.length)<nw.length?pick(r,nw)(r):g.call(this,r,...a)};
 if(D4[k]&&N[4]&&!D4[k]._nq){D4[k]=mix(D4[k],4);D4[k]._nq=1}
 const g=sk.g;sk.g=function(r,l){return N[l]&&!(l===4&&D4[k])?mix(g,l).call(this,r,l):g.call(this,r,l)}})));

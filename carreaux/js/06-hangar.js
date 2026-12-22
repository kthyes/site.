/* ---------- hangar : garage d'avions personnalisables ---------- */
const PLP='M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20';
const FILL='var(--plf, var(--pl2))';
const SHAPES={
 papier:{t:'Avion en papier',p:0,k:[24,12],d:'Le classique, plié en 4 secondes.',m:sw=>`<path d="${PLP}" fill="none" stroke="var(--pl)" stroke-linejoin="round" stroke-linecap="round" stroke-width="${sw}"/>`},
 plein:{t:'Papier coloré',p:40,k:[24,12],d:'Le même, ailes peintes.',m:sw=>`<path d="M8 4.8 L75.2 20 L17.6 20 Z M8 35.2 L75.2 20 L17.6 20 Z" fill="${FILL}" stroke="none"/><path d="${PLP}" fill="none" stroke="var(--pl)" stroke-linejoin="round" stroke-linecap="round" stroke-width="${sw}"/>`},
 planeur:{t:'Planeur',p:60,k:[44,10],d:'De très longues ailes, aucun bruit.',m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.8}" stroke-linejoin="round" stroke-linecap="round" fill="${FILL}"><path d="M6 20 H74"/><path d="M40 1 L46 1 L48 39 L42 39 Z"/><path d="M8 13 L12 13 L13 27 L9 27 Z"/></g>`},
 jet:{t:'Jet',p:80,k:[50,20],d:'Ailes en flèche, il file.',m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.7}" stroke-linejoin="round" fill="${FILL}"><path d="M44 20 L24 2 L18 2 L30 20 L18 38 L24 38 Z"/><path d="M14 20 L6 9 L3 9 L8 20 L3 31 L6 31 Z"/><ellipse cx="42" cy="20" rx="34" ry="5"/></g>`},
 helice:{t:'Avion à hélice',p:100,k:[44,10],d:'Le charme des débuts de l\'aviation.',m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.7}" stroke-linejoin="round" fill="${FILL}"><rect x="8" y="16" width="64" height="8" rx="4"/><rect x="38" y="2" width="12" height="36" rx="3"/><path d="M8 20 L4 11 L12 11 L16 20 L12 29 L4 29 Z"/></g><g class="prop"><rect x="74" y="8" width="3" height="24" rx="1.5" fill="var(--pl)"/></g>`},
 grue:{t:'Grue en origami',p:120,k:[40,12],d:'Pliée selon la tradition japonaise.',m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linejoin="round" fill="${FILL}"><path d="M20 20 L44 3 L50 20 Z"/><path d="M20 20 L44 37 L50 20 Z"/><path d="M50 20 L66 12 L76 16 L68 18 Z"/><path d="M20 20 L4 13 L14 20 L4 27 Z"/></g>`},
 fusee:{t:'Fusée',p:150,k:[34,20],d:'Destination : la Lune.',m:sw=>`<g class="flame"><path d="M10 15 Q-4 20 10 25 Z" fill="var(--orange)"/><path d="M10 17 Q2 20 10 23 Z" fill="var(--fluo)"/></g><g stroke="var(--pl)" stroke-width="${sw*.7}" stroke-linejoin="round" fill="${FILL}"><path d="M10 13 L58 13 Q78 20 58 27 L10 27 Z"/><path d="M14 13 L6 4 L22 13 Z"/><path d="M14 27 L6 36 L22 27 Z"/></g><circle cx="52" cy="20" r="3.5" fill="var(--paper)" stroke="var(--pl)" stroke-width="${sw*.5}"/>`},
 soucoupe:{t:'Soucoupe volante',p:200,k:[40,24],d:'On ne sait pas d\'où elle vient.',m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.7}" fill="${FILL}"><path d="M28 18 Q40 2 52 18 Z"/><ellipse cx="40" cy="22" rx="34" ry="8"/></g><g class="ufo"><circle cx="20" cy="22" r="2.4" fill="var(--fluo)"/><circle cx="60" cy="22" r="2.4" fill="var(--fluo)"/></g>`},
 comete:{t:'Comète',p:250,k:[64,20],d:'Une boule de feu et une longue queue.',m:sw=>`<g class="flame"><path d="M58 11 L4 20 L58 29 Z" fill="${FILL}"/><path d="M58 15 L18 20 L58 25 Z" fill="var(--pl)" opacity=".55"/></g><circle cx="64" cy="20" r="11" fill="var(--pl)"/><circle cx="67" cy="17" r="4" fill="var(--paper)" opacity=".5"/>`},
 couronne:{t:'Avion royal',p:0,need:'sujet',k:[30,14],d:'Réservé à ceux qui ont fait 80/100 à un sujet blanc.',m:sw=>`<path d="M8 4.8 L75.2 20 L17.6 20 Z M8 35.2 L75.2 20 L17.6 20 Z" fill="${FILL}" stroke="none"/><path d="${PLP}" fill="none" stroke="var(--pl)" stroke-linejoin="round" stroke-linecap="round" stroke-width="${sw}"/><path d="M14 12 L16 4 L21 9 L25 2 L29 9 L34 4 L35 12 Z" fill="#F2C14E" stroke="#B8860B" stroke-width="1.2" stroke-linejoin="round"/>`}};
const PCOL={
 blanc:{t:'Blanc',p:0,c:'#F4F3EF'},corail:{t:'Corail',p:15,c:'#FF7A6B'},menthe:{t:'Menthe',p:15,c:'#5EE0A8'},lavande:{t:'Lavande',p:15,c:'#C4A6FF'},ciel:{t:'Bleu ciel',p:15,c:'#7FB2FF'},
 citron:{t:'Citron',p:20,c:'#FFE53D'},rose:{t:'Rose bonbon',p:20,c:'#FF8AD8'},mandarine:{t:'Mandarine',p:20,c:'#FFA54C'},turquoise:{t:'Turquoise',p:20,c:'#5ED3E6'},
 neon:{t:'Néon vert',p:150,c:'#7CFF6B',cls:'glow'},arc:{t:'Arc-en-ciel',p:180,c:'#FF7A6B',cls:'rainbow'},or:{t:'Or',p:0,need:'or',c:'#F2C14E',cls:'glow',d:'Débloqué par le badge Médaille d\'or.'},diamant:{t:'Diamant',p:0,need:'diamant',c:'#BFF3FF',cls:'glow',d:'Débloqué par un palier Diamant.'}};
const MOTIFS={aucun:{t:'Uni',p:0},rayures:{t:'Rayures',p:25},pois:{t:'Pois',p:25},carreaux:{t:'Carreaux de cahier',p:30},damier:{t:'Damier',p:40},flammes:{t:'Flammes',p:60}};
const STK={aucun:{t:'Aucun',p:0},etoile:{t:'Étoile',p:15},coeur:{t:'Cœur',p:15},eclair:{t:'Éclair',p:20},numero:{t:'Numéro 1',p:25},pi:{t:'Pi',p:30,d:'Pour les vrais matheux.'}};
const TRAILS={points:{t:'Pointillés',p:0,d:'Comme dans la marge du cahier.'},tirets:{t:'Tirets',p:20},continu:{t:'Trait continu',p:30},perles:{t:'Perles',p:40},neon:{t:'Néon',p:80,d:'Une traînée qui brille.'},scintille:{t:'Scintillante',p:100,d:'Elle bouge toute seule.'},feu:{t:'Flammes',p:120},arc:{t:'Arc-en-ciel',p:150}};
const TCOL={avion:{t:'Assortie à l\'avion',p:0},blanc:{t:'Blanche',p:0,c:'#F4F3EF'},corail:{t:'Corail',p:10,c:'#FF7A6B'},menthe:{t:'Menthe',p:10,c:'#5EE0A8'},lavande:{t:'Lavande',p:10,c:'#C4A6FF'},citron:{t:'Citron',p:10,c:'#FFE53D'},rose:{t:'Rose',p:10,c:'#FF8AD8'},ciel:{t:'Bleu ciel',p:10,c:'#7FB2FF'}};
const FXS={vol:{t:'Looping seul',p:0,d:'L\'avion fait sa figure, sans plus.'},confettis:{t:'Confettis',p:60},etoiles:{t:'Pluie d\'étoiles',p:80},coeurs:{t:'Cœurs',p:60},bulles:{t:'Bulles',p:70},symboles:{t:'Symboles de maths',p:100,d:'π, √, ∞, Σ qui s\'envolent.'},artifice:{t:'Feu d\'artifice',p:150}};
const BGS={carreaux:{t:'Carreaux',p:0},points:{t:'Pointillé',p:30},seyes:{t:'Lignes de cahier',p:40},milli:{t:'Papier millimétré',p:60},uni:{t:'Uni',p:20},etoile:{t:'Ciel étoilé',p:150}};
const ESC_P=500;
/* objets à débloquer (jamais en vente) */
Object.assign(SHAPES,{
 chasse:{t:'Avion de chasse',p:0,need:'diamant3',k:[44,20],m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linejoin="round" fill="${FILL}"><path d="M77 20 L58 16.5 L36 3 L29 3 L37 16 L15 17 L7 8 L3 8 L6 20 L3 32 L7 32 L15 23 L37 24 L29 37 L36 37 L58 23.5 Z"/></g><path d="M58 18 L66 20 L58 22 Z" fill="var(--paper)" opacity=".7"/>`},
 navette:{t:'Navette spatiale',p:0,need:'regulier30',k:[40,20],m:sw=>`<g class="flame"><path d="M9 16 Q-6 20 9 24 Z" fill="var(--orange)"/><path d="M9 18 Q1 20 9 22 Z" fill="var(--fluo)"/></g><g stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linejoin="round" fill="${FILL}"><path d="M24 25 L46 25 L24 38 L17 38 Z"/><path d="M24 15 L46 15 L24 2 L17 2 Z"/><path d="M9 14 L62 14 Q78 20 62 26 L9 26 Z"/></g><path d="M62 16 Q70 20 62 24 Z" fill="var(--paper)" opacity=".6"/>`}});
const XMAS=(()=>{if(/noel/.test(location.search))return true;const d=new Date(),m=d.getMonth();return m===11||(m===0&&d.getDate()<=6)})();
Object.assign(SHAPES,{
 sapin:{t:'Sapin volant',p:120,k:[36,20],d:'Il a quitté le salon pour prendre l\'air.',m:sw=>`<rect x="2" y="16" width="10" height="8" rx="1.5" fill="#8B5A2B" stroke="var(--pl)" stroke-width="${sw*.4}"/><g stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linejoin="round" fill="#2E9E5B"><path d="M12 3 L42 20 L12 37 Z"/><path d="M30 7 L58 20 L30 33 Z"/><path d="M47 11 L72 20 L47 29 Z"/></g><path d="M20 12 Q34 22 24 30 M38 13 Q50 21 40 28" fill="none" stroke="${FILL}" stroke-width="1.6" stroke-dasharray="2 3"/><circle cx="22" cy="14" r="2" fill="#D23C3C"/><circle cx="34" cy="26" r="2" fill="#FFE53D"/><circle cx="52" cy="17" r="1.8" fill="#7FB2FF"/><path d="M76 20 l2.2 -4.5 l1 4.5 l-1 4.5 Z M73 17 l9 3 l-9 3 Z" fill="#FFE53D"/>`},
 traineau:{t:'Traîneau',p:0,need:'noel',k:[34,18],d:'Débloqué par le badge Esprit de Noël (5 défis réussis pendant les fêtes).',m:sw=>`<g fill="none" stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linecap="round"><path d="M4 34 L64 34 Q76 34 74 24"/><path d="M18 28 L16 34 M50 28 L50 34"/></g><g stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linejoin="round" fill="${FILL}"><path d="M10 10 L56 14 Q66 14 66 6 L70 8 Q70 28 56 28 L12 28 Z"/></g><rect x="20" y="4" width="14" height="10" rx="1.5" fill="#D23C3C" stroke="var(--pl)" stroke-width="${sw*.4}"/><path d="M27 4 V14 M20 9 H34" stroke="#FFE53D" stroke-width="1.6"/>`}});
Object.assign(TRAILS,{guirlande:{t:'Guirlande',p:0,need:'noel',d:'Débloquée en ouvrant les 18 cases du calendrier de l\'Avent (8 au 25 décembre).'}});SHAPES.traineau.d='Débloqué avec la traînée Guirlande, en ouvrant les 18 cases du calendrier de l\'Avent.';
if(!XMAS)Object.assign(SHAPES.sapin,{need:'horsaison',d:'Il revient en vente du 1er décembre au 6 janvier.'});
SHAPES.chasse.d='Débloqué par le badge Collection de diamants (Diamant dans 3 chapitres).';SHAPES.navette.d='Débloquée par le badge Un mois entier (30 jours de suite).';SHAPES.couronne.d='Débloqué par le badge Sujet maîtrisé (80/100 à un sujet blanc).';
Object.assign(PCOL,{galaxie:{t:'Galaxie',p:0,need:'q500',c:'#9B7BFF',cls:'rainbow',d:'Débloquée par le badge Machine à calcul (500 bonnes réponses).'}});
Object.assign(MOTIFS,{etoiles:{t:'Ciel étoilé',p:0,need:'note20',d:'Débloqué par le badge Copie parfaite (20/20 à un contrôle blanc).'}});
Object.assign(STK,{couronne:{t:'Couronne',p:0,need:'cahier',d:'Débloquée par le badge Cahier complet.'},trophee:{t:'Trophée',p:0,need:'q1000',d:'Débloqué par le badge Légende (1 000 bonnes réponses).'}});
Object.assign(TRAILS,{comete:{t:'Traînée de comète',p:0,need:'defi10',d:'Débloquée par le badge Accro aux défis (10 défis réussis).'}});
Object.assign(FXS,{diamants:{t:'Pluie de diamants',p:0,need:'diamant',d:'Débloquée par le badge Diamant.'}});
Object.assign(BGS,{aurore:{t:'Aurore boréale',p:0,need:'regulier7',d:'Débloquée par le badge Une semaine (7 jours de suite).'}});
/* ---------- boutique : nouveautés (avions, traînées maths, cartes, titres, sons, éditions limitées, prestige) ---------- */
const SEAS=(()=>{const q=location.search,d=new Date(),md=(d.getMonth()+1)*100+d.getDate();return{hallo:/halloween/.test(q)||(md>=1015&&md<=1105),print:/printemps/.test(q)||(md>=320&&md<=531),noel:XMAS}})();
const SEASD={hallo:'du 15 octobre au 5 novembre',print:'du 20 mars au 31 mai',noel:'du 1er décembre au 6 janvier'};
const SIERP=(()=>{let d='';const f=(a,b,c,n)=>{if(!n){d+=`M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]} Z`;return}const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],ab=m(a,b),bc=m(b,c),ca=m(c,a);f(a,ab,ca,n-1);f(ab,b,bc,n-1);f(ca,bc,c,n-1)};f([6,4],[78,20],[6,36],3);return d})();
const GSW=(sw,k=.6)=>`stroke="var(--pl)" stroke-width="${sw*k}" stroke-linejoin="round" fill="${FILL}"`;
Object.assign(SHAPES,{
 hydravion:{t:'Hydravion',p:140,k:[44,17],d:'Il décolle et se pose sur l\'eau.',m:sw=>`<g ${GSW(sw)}><path d="M6 19 L10 7 L17 7 L21 15 L62 14 Q77 16.5 62 21 L8 21 Z"/><rect x="28" y="10" width="26" height="4" rx="2"/><rect x="18" y="31" width="46" height="5" rx="2.5"/></g><path d="M32 21 L30 31 M52 21 L54 31" stroke="var(--pl)" stroke-width="${sw*.5}"/><path d="M62 15.5 Q70 17 62 19 Z" fill="var(--paper)" opacity=".6"/>`},
 biplan:{t:'Biplan',p:160,k:[40,20],d:'Deux paires d\'ailes, comme en 1920.',m:sw=>`<g ${GSW(sw)}><rect x="26" y="3" width="28" height="4.5" rx="2.2"/><rect x="26" y="32.5" width="28" height="4.5" rx="2.2"/><path d="M6 20 L10 11 L17 11 L21 16.5 L66 16.5 Q72 20 66 23.5 L21 23.5 Z"/></g><path d="M31 7.5 L33 32.5 M49 7.5 L47 32.5" stroke="var(--pl)" stroke-width="${sw*.45}"/><g class="prop"><rect x="73" y="9" width="3" height="22" rx="1.5" fill="var(--pl)"/></g>`},
 helico:{t:'Hélicoptère',p:170,k:[40,22],d:'Il peut faire du surplace au-dessus d\'un exercice.',m:sw=>`<g ${GSW(sw)}><path d="M30 12 Q56 10 60 22 Q56 32 32 30 Q24 28 24 21 Q24 14 30 12Z"/><path d="M24 19 L4 18 L4 24 L24 23Z"/><path d="M3 13 L8 13 L9 21 L3 21Z"/></g><path d="M50 17 Q58 18 58.5 23 L50 23Z" fill="var(--paper)" opacity=".6"/><path d="M42 12 V6 M32 30 V35 M52 30 V35 M26 35 H60" stroke="var(--pl)" stroke-width="${sw*.5}" fill="none" stroke-linecap="round"/><rect class="rotor" x="14" y="3.5" width="56" height="3" rx="1.5" fill="var(--pl)"/>`},
 montgolfiere:{t:'Montgolfière',p:180,k:[40,13],d:'On prend le temps de regarder le paysage.',m:sw=>`<g ${GSW(sw)}><path d="M40 1 C57 1 62 18 47 27 L33 27 C18 18 23 1 40 1 Z"/><rect x="34.5" y="32" width="11" height="7" rx="1.5"/></g><path d="M33 27 L35 32 M47 27 L45 32" stroke="var(--pl)" stroke-width="${sw*.4}"/><path d="M40 1 C34 8 34 20 37 27 M40 1 C46 8 46 20 43 27" fill="none" stroke="var(--pl)" stroke-width="${sw*.35}"/>`},
 dragon:{t:'Dragon en origami',p:300,k:[48,19],d:'Plié en 40 étapes. Il ne crache pas de feu (pas encore).',m:sw=>`<g ${GSW(sw,.55)}><path d="M78 17 L70 12 L66 15 L52 15 L44 2 L40 15 L30 15 L33 5 L24 15 L14 17 L2 10 L8 20 L2 30 L14 23 L30 25 L36 37 L42 25 L52 25 L66 24 L70 26 Z"/></g><circle cx="70" cy="17" r="1.6" fill="var(--paper)"/>`},
 fractal:{t:'Avion fractal',p:1500,pr:1,k:[22,20],d:'Prestige. Un triangle de Sierpiński : chaque morceau ressemble au tout.',m:sw=>`<path d="${SIERP}" fill="${FILL}" stroke="var(--pl)" stroke-width="${sw*.22}" stroke-linejoin="round"/><path d="M6 4 L78 20 L6 36 Z" fill="none" stroke="var(--pl)" stroke-width="${sw*.6}" stroke-linejoin="round"/>`},
 citrouille:{t:'Citrouille volante',p:140,ss:'hallo',k:[44,6],d:'Édition limitée Halloween.',m:sw=>`<path d="M20 20 L4 9 L9 18 L2 20 L9 22 L4 31 Z" fill="${FILL}" stroke="var(--pl)" stroke-width="${sw*.4}" stroke-linejoin="round"/><g stroke="var(--pl)" stroke-width="${sw*.5}"><ellipse cx="46" cy="22" rx="26" ry="15" fill="#FF8A1E"/><ellipse cx="46" cy="22" rx="11" ry="15" fill="none"/></g><path d="M46 7 Q48 1 53 2" fill="none" stroke="#2E9E5B" stroke-width="3" stroke-linecap="round"/><path d="M35 17 l4 5 h-8 Z M57 17 l4 5 h-8 Z" fill="#111"/><path d="M34 27 Q46 35 58 27 Q46 31 34 27 Z" fill="#111"/>`},
 papillon:{t:'Papillon',p:140,ss:'print',k:[38,20],d:'Édition limitée printemps.',m:sw=>`<g stroke="var(--pl)" stroke-width="${sw*.5}" fill="${FILL}"><path d="M40 19 C30 0 12 2 16 14 C18 18 30 19 40 19Z"/><path d="M40 21 C30 40 12 38 16 26 C18 22 30 21 40 21Z"/><path d="M42 19 C50 4 64 6 60 15 C58 18 50 19 42 19Z"/><path d="M42 21 C50 36 64 34 60 25 C58 22 50 21 42 21Z"/></g><rect x="30" y="18" width="34" height="4" rx="2" fill="var(--pl)"/><path d="M64 19 Q72 12 76 13 M64 21 Q72 28 76 27" fill="none" stroke="var(--pl)" stroke-width="${sw*.4}"/>`}});
Object.assign(TRAILS,{
 pi:{t:'Les chiffres de π',p:90,d:'3,14159265… qui défilent derrière toi.'},onde:{t:'Sinusoïde',p:90,d:'Une onde, comme la courbe du sinus.'},fibo:{t:'Suite de Fibonacci',p:110,d:'1, 1, 2, 3, 5, 8, 13… chaque nombre est la somme des deux d\'avant.'},equa:{t:'Équations',p:110,d:'Des petites équations dans ton sillage.'},
 orpur:{t:'Traînée d\'or',p:1000,pr:1,d:'Prestige. Elle brille comme un lingot.'}});
Object.assign(FXS,{
 flocons:{t:'Flocons',p:80,ss:'noel',d:'Édition limitée fin d\'année.'},chauves:{t:'Chauves-souris',p:90,ss:'hallo',d:'Édition limitée Halloween.'},petales:{t:'Pétales',p:80,ss:'print',d:'Édition limitée printemps.'},
 meteores:{t:'Pluie de météores',p:800,pr:1,d:'Prestige. Des étoiles filantes traversent l\'écran.'}});
const MAPS={nuit:{t:'Nuit d\'encre',p:0,d:'La carte de vol d\'origine.'},parchemin:{t:'Parchemin',p:80,d:'Comme une vieille carte de navigateur.'},ocean:{t:'Océan',p:100,d:'Les escales deviennent des îles au milieu de l\'eau.'},etoilee:{t:'Nuit étoilée',p:120,d:'Tu voles entre les constellations.'},
 tresor:{t:'Carte au trésor',p:900,pr:1,d:'Prestige. Parchemin brûlé et croix rouges.'}};
const TITLES={aucun:{t:'Pas de titre',p:0},copilote:{t:'Copilote',p:30},pilote:{t:'Pilote de ligne',p:60},as:{t:'As du calcul',p:90},fractions:{t:'Pro des fractions',p:100},thales:{t:'Pilote de Thalès',p:120},pytha:{t:'Maître de Pythagore',p:120},equ:{t:'Dompteur d\'équations',p:140},commandant:{t:'Commandant de bord',p:200},
 diamants:{t:'Chasseur de diamants',p:0,need:'diamant3',d:'Se mérite : Diamant dans 3 chapitres.'},calcul:{t:'Calculatrice humaine',p:0,need:'q500',d:'Se mérite : 500 bonnes réponses.'},legende:{t:'Légende de Carreaux',p:0,need:'q1000',d:'Se mérite : 1 000 bonnes réponses.'},infat:{t:'Infatigable',p:0,need:'regulier30',d:'Se mérite : 30 jours de suite.'},sansfaute:{t:'Sans faute',p:0,need:'note20',d:'Se mérite : 20/20 à un contrôle blanc.'},
 fantome:{t:'Fantôme des maths',p:60,ss:'hallo',d:'Édition limitée Halloween.'},printemps:{t:'Pilote du printemps',p:60,ss:'print',d:'Édition limitée printemps.'},lutin:{t:'Lutin des maths',p:60,ss:'noel',d:'Édition limitée fin d\'année.'},
 supreme:{t:'Commandant suprême',p:1200,pr:1,d:'Prestige. Le titre le plus rare du site.'}};
const SNDS={doux:{t:'Notes douces',p:0,d:'Le son d\'origine.'},clochette:{t:'Clochette',p:40},piano:{t:'Piano',p:50},xylo:{t:'Xylophone',p:50},retro:{t:'Rétro 8 bits',p:70,d:'Comme les vieilles consoles.'},harpe:{t:'Harpe',p:80}};
[SHAPES,TRAILS,FXS,TITLES].forEach(L=>Object.values(L).forEach(it=>{if(it.ss&&!SEAS[it.ss]){it.need='horsaison';it.d=`Édition limitée : en vente ${SEASD[it.ss]}. Si tu l'as achetée, tu la gardes.`}}));
const TTL=()=>{const k=HG().e.title;return k&&k!=='aucun'&&TITLES[k]?TITLES[k].t:''};

(()=>{const P=`<svg id="trDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
</defs></svg>`;const go=()=>document.body.insertAdjacentHTML('beforeend',P);if(document.body)go();else addEventListener('DOMContentLoaded',go)})();

const TRTX={onde:'~'.repeat(120),fibo:'1 · 1 · 2 · 3 · 5 · 8 · 13 · 21 · 34 · 55 · 89 · 144 · 233 · 377 · 610 · 987 · 1597 · ',pi:'3,1415926535 8979323846 2643383279 5028841971 6939937510 5820974944 5923078164 0628620899 8628034825 3421170679 ',equa:'2x + 3 = 7   ·   a² + b² = c²   ·   x = 2   ·   (a + b)² = a² + 2ab + b²   ·   3x − 1 = 8   ·   '};let trN=0;
function trText(){try{const tk=c=>Object.keys(TRTX).find(k=>c.contains('tr-'+k))||'',bk=tk(document.body.classList);
 document.querySelectorAll('#skyTrail,.hs-trail,.fx-trail,.ss-trail,.rt-trail,.tr-demo .trl').forEach(el=>{const dm=el.closest('.tr-demo'),k=dm?tk(dm.classList):bk;let t=el.nextElementSibling&&el.nextElementSibling.classList&&el.nextElementSibling.classList.contains('trtx')?el.nextElementSibling:null;
  if(!k){if(t)t.remove();return}if(t&&t.dataset.k===k)return;if(t)t.remove();if(!el.id)el.id='trp'+(++trN);
  el.insertAdjacentHTML('afterend',`<text class="trtx${k==='equa'?' eq':k==='onde'?' wv':''}" data-k="${k}" style="fill:${el.getAttribute('stroke')&&!dm?'var(--tr)':el.getAttribute('stroke')||'var(--tr)'}" dy="4"><textPath href="#${el.id}">${TRTX[k].repeat(3)}</textPath></text>`)})}catch(e){}}
setInterval(trText,700);
/* packs */
const PACKS={
 espace:{t:'Pack Espace',d:'La fusée bleu ciel, un autocollant étoile, une traînée scintillante et le ciel étoilé.',plane:'fusee',c:'ciel',m:'aucun',k:'etoile',g:{trail:'scintille',bg:'etoile'}},
 feu:{t:'Pack Feu',d:'La comète mandarine, un éclair, une traînée de flammes et le feu d\'artifice.',plane:'comete',c:'mandarine',m:'aucun',k:'eclair',g:{trail:'feu',fx:'artifice'}},
 cahier:{t:'Pack Cahier',d:'Le papier coloré à carreaux, l\'autocollant π, les lignes de cahier et les symboles de maths.',plane:'plein',c:'ciel',m:'carreaux',k:'pi',g:{bg:'seyes',fx:'symboles'}},
 origami:{t:'Pack Origami',d:'La grue rose à pois, un cœur, une traînée de perles et les cœurs qui s\'envolent.',plane:'grue',c:'rose',m:'pois',k:'coeur',g:{trail:'perles',fx:'coeurs'}}};
function packParts(id){const P=PACKS[id],h=HG(),pl=h.planes[P.plane],out=[];if(!ownsPlane(P.plane))out.push(SHAPES[P.plane].p);
 [['c',PCOL],['m',MOTIFS],['k',STK]].forEach(([c,L])=>{if(!(pl&&pl[c].includes(P[c]))&&L[P[c]].p)out.push(L[P[c]].p)});Object.entries(P.g).forEach(([c,v])=>{if(!ownsG(c,v))out.push(GCAT[c][v].p)});return out}
const packFull=id=>packParts(id).reduce((a,b)=>a+b,0),packPrice=id=>Math.round(packFull(id)*.7/5)*5;
const GCAT={trail:TRAILS,tcolor:TCOL,fx:FXS,bg:BGS,map:MAPS,title:TITLES,snd:SNDS},PCAT={c:PCOL,m:MOTIFS,k:STK};
/* état */
function hgNew(){return{spent:0,cur:'papier',wing:'',esc:0,planes:{papier:{c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'}},g:{trail:['points'],tcolor:['avion','blanc'],fx:['vol'],bg:['carreaux'],map:['nuit'],title:['aucun'],snd:['doux']},e:{trail:'points',tcolor:'avion',fx:'vol',bg:'carreaux',map:'nuit',title:'aucun',snd:'doux'}}}
function HG(){if(!S.hg){const h=hgNew();if(S.skin||S.own){const sk=S.skin||{},own=S.own||[];h.spent=S.spent||0;own.forEach(x=>{const [cat,id]=x.split(':');if(cat==='shape'&&SHAPES[id])h.planes[id]=h.planes[id]||{c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};else if(GCAT[cat]&&!h.g[cat].includes(id))h.g[cat].push(id)});
  if(sk.shape&&h.planes[sk.shape])h.cur=sk.shape;const P=h.planes[h.cur];own.forEach(x=>{const [cat,id]=x.split(':');if(cat==='color'&&!P.c.includes(id))P.c.push(id)});if(sk.color&&(P.c.includes(sk.color)||PCOL[sk.color]&&PCOL[sk.color].need))P.ec=sk.color;['trail','tcolor','fx','bg'].forEach(k=>{if(sk[k]&&h.g[k].includes(sk[k]))h.e[k]=sk[k]})}
 S.hg=h}const H=S.hg;['map','title','snd'].forEach(k=>{const d=Object.keys(GCAT[k])[0];if(!H.g[k])H.g[k]=[d];if(!H.e[k]||!GCAT[k][H.e[k]])H.e[k]=d});return H}
const PALC=[0,5,15,30,55],credits=()=>Math.floor(S.xp/25)+10*S.badges.length+Object.values(S.best||{}).reduce((t,v)=>t+(PALC[+v]||0),0)+5*(S.defiN||0)-(HG().spent||0);
const hasNeed=it=>!it.need||S.badges.includes(it.need);
const ownsPlane=id=>!!HG().planes[id]||(SHAPES[id].need&&S.badges.includes(SHAPES[id].need));
const planeOf=id=>{const h=HG();if(!h.planes[id]&&ownsPlane(id))h.planes[id]={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};return h.planes[id]};
const ownsP=(pid,cat,id)=>{const it=PCAT[cat][id],P=HG().planes[pid];if(it.need&&it.need!=='horsaison')return S.badges.includes(it.need);return!!(P&&P[cat].includes(id))||it.p===0};
const ownsG=(cat,id)=>{const it=GCAT[cat][id];if(it.need&&it.need!=='horsaison')return S.badges.includes(it.need);return it.p===0||HG().g[cat].includes(id)};
/* rendu */
function motifDef(m,hex){if(!m||m==='aucun')return'';const id=`mt-${m}-${hex.slice(1)}`;let D=document.getElementById('mtDefs');if(!D){document.body.insertAdjacentHTML('beforeend','<svg id="mtDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs></defs></svg>');D=document.getElementById('mtDefs')}
 if(!document.getElementById(id)){const b=`<rect width="100%" height="100%" fill="${hex}" fill-opacity=".35"/>`,P={rayures:`<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">${b}<rect width="3" height="6" fill="${hex}"/></pattern>`,
  pois:`<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse">${b}<circle cx="3" cy="3" r="1.5" fill="${hex}"/></pattern>`,
  carreaux:`<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse">${b}<path d="M5 0H0V5" fill="none" stroke="${hex}" stroke-width=".9"/></pattern>`,
  damier:`<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse">${b}<rect width="4" height="4" fill="${hex}"/><rect x="4" y="4" width="4" height="4" fill="${hex}"/></pattern>`,
  etoiles:`<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse">${b}<path d="M3 1 L3.8 2.6 L5.5 2.8 L4.2 4 L4.6 5.7 L3 4.8 L1.4 5.7 L1.8 4 L.5 2.8 L2.2 2.6 Z" fill="#FFE53D"/><circle cx="8" cy="8" r=".8" fill="#fff"/></pattern>`,
  flammes:`<pattern id="${id}" width="12" height="10" patternUnits="userSpaceOnUse">${b}<path d="M0 10 Q3 2 6 10 Q9 4 12 10 Z" fill="#FF7A3D"/><path d="M2 10 Q4 6 6 10 Q8 7 10 10 Z" fill="#FFC23D"/></pattern>`}[m];
  D.querySelector('defs').insertAdjacentHTML('beforeend',P)}return`url(#${id})`}
function stkM(k,[x,y]){if(!k||k==='aucun')return'';const T=(s,c,f=10)=>`<text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-family="Inter,sans-serif" font-weight="800" font-size="${f}" fill="${c}">${s}</text>`;
 const B={etoile:T('★','#FFE53D',12),coeur:T('♥\uFE0E','#FF5C8A',11),eclair:`<path d="M1.5 -6 L-3 1 L0 1 L-1.5 6 L3 -1 L0 -1 Z" fill="#FFE53D" stroke="#111" stroke-width=".6"/>`,numero:`<circle r="5.5" fill="#fff" stroke="#111" stroke-width=".8"/>${T('1','#111',8)}`,couronne:`<path d="M-6 3 L-6 -3 L-3 0 L0 -5 L3 0 L6 -3 L6 3 Z" fill="#F2C14E" stroke="#8a6500" stroke-width=".6" stroke-linejoin="round"/>`,trophee:`<path d="M-4 -5 H4 V-1 Q4 3 0 3 Q-4 3 -4 -1 Z M-1 3 H1 V5 H3 V6 H-3 V5 H-1 Z" fill="#F2C14E" stroke="#8a6500" stroke-width=".5"/><path d="M-4 -4 Q-7 -4 -6 -1 Q-5 1 -3.5 1 M4 -4 Q7 -4 6 -1 Q5 1 3.5 1" fill="none" stroke="#F2C14E" stroke-width=".8"/>`,pi:`<circle r="5.5" fill="#fff" stroke="#111" stroke-width=".8"/>${T('π','#111',8)}`}[k]||'';
 return`<g transform="translate(${x} ${y})">${B}</g>`}
function planeM(id,sw,cfg){const P=cfg||planeOf(id)||{ec:'blanc',em:'aucun',ek:'aucun'},S0=SHAPES[id]||SHAPES.papier,col=PCOL[P.ec]||PCOL.blanc,f=motifDef(P.em,col.c);
 return`<g class="pc-${col.cls||'plain'}" style="--pl:${col.c};--pl2:${col.c}55${f?`;--plf:${f}`:''}">${S0.m(sw)}${stkM(P.ek,S0.k)}</g>`}
function fleetM(sw,o={}){const h=HG(),cur=o.cur||h.cur,main=planeM(cur,sw,o.cfg),w=o.wing!==undefined?o.wing:(h.esc&&h.wing&&h.wing!==cur&&ownsPlane(h.wing)?h.wing:'');
 return main+(w?`<g transform="translate(-34 28) scale(.72)">${planeM(w,sw)}</g>`:'')}
function applySkin(){const h=HG(),b=document.body,P=planeOf(h.cur)||{ec:'blanc'},col=PCOL[P.ec]||PCOL.blanc,tc=TCOL[h.e.tcolor];
 b.style.setProperty('--tr',tc&&tc.c?tc.c:col.c);b.className=b.className.replace(/\b(tr|bg|mk)-\S+/g,'').trim();b.classList.add('tr-'+h.e.trail,'bg-'+h.e.bg,'mk-'+h.e.map);window.SNDK=h.e.snd;
 document.querySelectorAll('.pl-skin').forEach(g=>{g.innerHTML=fleetM(+g.dataset.sw||3.4)})}
function skinPlane(el){if(el.closest('.brand,.pl-skin,.hg-ico,.hg-prev'))return;const sw=el.getAttribute('stroke-width')||'3.4',g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','pl-skin');g.dataset.sw=sw;g.innerHTML=fleetM(+sw);el.replaceWith(g)}
new MutationObserver(ms=>{try{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;if(n.matches&&n.matches(`path[d="${PLP}"]`))skinPlane(n);else if(n.querySelectorAll)n.querySelectorAll(`path[d="${PLP}"]`).forEach(skinPlane)}}catch(e){}}).observe(document.documentElement,{childList:true,subtree:true});
function fxBurst(kind){kind=kind||HG().e.fx;if(kind==='vol'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const W=innerWidth,H=innerHeight,box=document.createElement('div');box.className='fxb';box.setAttribute('aria-hidden','true');document.body.appendChild(box);
 const C=['#FF7A6B','#5EE0A8','#C4A6FF','#7FB2FF','#FFE53D','#FF8AD8','#FFA54C'],R=Math.random;
 const part=(x,y,html,dx,dy,dur,rot,css='')=>{const s=document.createElement('span');if(html[0]==='<')s.innerHTML=html;else s.textContent=html;s.style.cssText=`left:${x}px;top:${y}px;${css}`;box.appendChild(s);
  s.animate([{transform:'translate(-50%,-50%) scale(.6) rotate(0deg)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1) rotate(${rot}deg)`,opacity:0}],{duration:dur,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'})};
 const cx=W/2,cy=H*.4;
 if(kind==='confettis')for(let i=0;i<46;i++){const a=R()*Math.PI*2,v=120+R()*260;part(cx,cy,'',Math.cos(a)*v,Math.sin(a)*v+180,1300+R()*700,R()*720-360,`width:${6+R()*5}px;height:${10+R()*6}px;background:${C[i%7]};border-radius:2px`)}
 else if(kind==='etoiles')for(let i=0;i<26;i++)part(R()*W,-20,'★',(R()-.5)*120,H*.6+R()*H*.3,1500+R()*900,R()*360,`color:${C[i%7]};font-size:${14+R()*18}px`);
 else if(kind==='coeurs')for(let i=0;i<20;i++)part(cx+(R()-.5)*160,cy+60,'♥\uFE0E',(R()-.5)*260,-160-R()*220,1400+R()*700,(R()-.5)*60,`color:${['#FF7A6B','#FF8AD8','#FF5C8A'][i%3]};font-size:${16+R()*18}px`);
 else if(kind==='symboles'){const Y=['π','√','∞','Σ','÷','×','≈','∫','Δ','%','²','θ'];for(let i=0;i<24;i++)part(cx+(R()-.5)*W*.6,cy+H*.25,Y[i%Y.length],(R()-.5)*200,-H*.35-R()*H*.2,1600+R()*800,(R()-.5)*90,`color:${C[i%7]};font:700 ${18+R()*16}px var(--display,serif)`)}
 else if(kind==='diamants')for(let i=0;i<30;i++)part(R()*W,-20,'◆',(R()-.5)*100,H*.65+R()*H*.3,1600+R()*900,R()*180,`color:${['#BFF3FF','#7FDCFF','#FFFFFF','#C4A6FF'][i%4]};font-size:${12+R()*16}px;text-shadow:0 0 8px #BFF3FF`);
 else if(kind==='bulles')for(let i=0;i<22;i++){const z=10+R()*26;part(R()*W,H+20,'',(R()-.5)*80,-H*.6-R()*H*.3,1800+R()*900,0,`width:${z}px;height:${z}px;border-radius:50%;border:2px solid ${C[i%7]};background:${C[i%7]}22`)}
 else if(kind==='artifice')[0,1,2].forEach(k=>setTimeout(()=>{const x=W*(.25+R()*.5),y=H*(.2+R()*.3),c=C[Math.floor(R()*7)];for(let i=0;i<28;i++){const a=i/28*Math.PI*2,v=70+R()*70;part(x,y,'',Math.cos(a)*v,Math.sin(a)*v+30,1000+R()*400,0,`width:5px;height:5px;border-radius:50%;background:${c};box-shadow:0 0 8px ${c}`)}},k*280));
 else if(kind==='flocons')for(let i=0;i<30;i++)part(R()*W,-20,'❄\uFE0E',(R()-.5)*140,H*.7+R()*H*.3,2000+R()*1200,R()*240,`color:#EAF6FF;font-size:${12+R()*16}px;text-shadow:0 0 6px #BFE3FF`);
 else if(kind==='chauves')for(let i=0;i<14;i++)part(cx+(R()-.5)*120,cy+40,dsn('chauve'),(R()-.5)*W*.8,-H*.3-R()*H*.3,1500+R()*700,(R()-.5)*40,`font-size:${18+R()*14}px`);
 else if(kind==='petales')for(let i=0;i<26;i++)part(R()*W,-20,'❀',(R()-.5)*200,H*.7+R()*H*.3,2200+R()*1200,R()*360,`color:${['#FF8AD8','#FFC2E8','#FFFFFF','#FFB3C7'][i%4]};font-size:${14+R()*14}px`);
 else if(kind==='meteores')for(let i=0;i<12;i++)setTimeout(()=>part(W*(.3+R()*.8),-30,'',-W*.55,H*.75,900,0,`width:70px;height:3px;border-radius:3px;background:linear-gradient(90deg,#fff,#FFE53D00);box-shadow:0 0 10px #fff;transform-origin:left;rotate:-34deg`),i*160);
 setTimeout(()=>box.remove(),3600)}
/* sauvegarde dans le code */
const K36=n=>n.toString(36),MASK=(L,arr)=>K36(Object.keys(L).reduce((m,k,i)=>m+(arr.includes(k)?2**i:0),0)),UNM=(L,s)=>Object.keys(L).filter((k,i)=>Math.floor(parseInt(s||'0',36)/2**i)%2===1),IX=(L,k)=>K36(Math.max(0,Object.keys(L).indexOf(k))),KI=(L,s)=>Object.keys(L)[parseInt(s,36)]||Object.keys(L)[0];
function hgEnc(){const h=HG();if(!h.spent&&h.cur==='papier')return'';const SK=SHAPES;
 return[K36(h.spent),IX(SK,h.cur),h.wing?IX(SK,h.wing):'',h.esc?1:0,...['trail','tcolor','fx','bg'].map(k=>MASK(GCAT[k],h.g[k])+'.'+IX(GCAT[k],h.e[k])),...Object.entries(h.planes).map(([id,P])=>[IX(SK,id),MASK(PCOL,P.c),MASK(MOTIFS,P.m),MASK(STK,P.k),IX(PCOL,P.ec),IX(MOTIFS,P.em),IX(STK,P.ek)].join('.'))].join(';')}
function hgDec(s){try{const f=s.split(';'),h=hgNew();h.spent=parseInt(f[0],36)||0;h.cur=KI(SHAPES,f[1]);h.wing=f[2]?KI(SHAPES,f[2]):'';h.esc=f[3]==='1'?1:0;
 ['trail','tcolor','fx','bg'].forEach((k,i)=>{const [m,e]=f[4+i].split('.');h.g[k]=[...new Set([...h.g[k],...UNM(GCAT[k],m)])];h.e[k]=KI(GCAT[k],e)});
 h.planes={};f.slice(8).forEach(x=>{const [i,c,m,k,ec,em,ek]=x.split('.');h.planes[KI(SHAPES,i)]={c:[...new Set(['blanc',...UNM(PCOL,c)])],m:[...new Set(['aucun',...UNM(MOTIFS,m)])],k:[...new Set(['aucun',...UNM(STK,k)])],ec:KI(PCOL,ec),em:KI(MOTIFS,em),ek:KI(STK,ek)}});
 if(!h.planes.papier)h.planes.papier={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};if(!h.planes[h.cur])h.cur='papier';return h}catch(e){return null}}

function hgPack(){const h=HG();if(!h.spent&&h.cur==='papier')return'';const b=[],w=(v,n)=>{for(let i=n-1;i>=0;i--)b.push((v>>i)&1)},SK=Object.keys(SHAPES),ix=(L,k)=>Math.max(0,Object.keys(L).indexOf(k)),mk=(L,a)=>Object.keys(L).reduce((m,k,i)=>m|(a.includes(k)?1<<i:0),0);
 w(Math.min(h.spent,16383),14);w(ix(SHAPES,h.cur),4);w(h.wing?ix(SHAPES,h.wing):15,4);w(h.esc?1:0,1);
 const gk=['trail','tcolor','fx','bg'],gd=gk.some(k=>h.g[k].length>(k==='tcolor'?2:1)||h.e[k]!==Object.keys(GCAT[k])[0]);w(gd?1:0,1);
 if(gd){gk.forEach(k=>w(mk(GCAT[k],h.g[k]),Object.keys(GCAT[k]).length));gk.forEach(k=>w(ix(GCAT[k],h.e[k]),3))}
 w(mk(SHAPES,Object.keys(h.planes)),SK.length);
 SK.forEach(id=>{const P=h.planes[id];if(!P)return;const x=P.c.length>1||P.m.length>1||P.k.length>1||P.ec!=='blanc'||P.em!=='aucun'||P.ek!=='aucun';w(x?1:0,1);
  if(x){w(mk(PCOL,P.c),Object.keys(PCOL).length);w(mk(MOTIFS,P.m),Object.keys(MOTIFS).length);w(mk(STK,P.k),Object.keys(STK).length);w(ix(PCOL,P.ec),4);w(ix(MOTIFS,P.em),3);w(ix(STK,P.ek),3)}});
 while(b.length%5)b.push(0);let o='';for(let i=0;i<b.length;i+=5)o+=B32[b.slice(i,i+5).reduce((v,x)=>v*2+x,0)];return o}
function hgUnpack(str){try{const b=[];for(const c of str){const v=B32.indexOf(c);if(v<0)return null;for(let i=4;i>=0;i--)b.push((v>>i)&1)}let q=0;const r=n=>{let v=0;for(let i=0;i<n;i++)v=v*2+(b[q++]||0);return v},SK=Object.keys(SHAPES),um=(L,m)=>Object.keys(L).filter((k,i)=>(m>>i)&1),ki=(L,i)=>Object.keys(L)[i]||Object.keys(L)[0];
 const h=hgNew();h.spent=r(14);h.cur=ki(SHAPES,r(4));const wg=r(4);h.wing=wg===15?'':ki(SHAPES,wg);h.esc=r(1);const gk=['trail','tcolor','fx','bg'];
 if(r(1)){gk.forEach(k=>{h.g[k]=[...new Set([...h.g[k],...um(GCAT[k],r({trail:8,tcolor:8,fx:7,bg:6}[k]))])]});gk.forEach(k=>{h.e[k]=ki(GCAT[k],r(3))})}
 const pm=r(10);h.planes={};SK.slice(0,10).forEach((id,i)=>{if(!((pm>>i)&1))return;const P={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};
  if(r(1)){P.c=[...new Set(['blanc',...um(PCOL,r(13))])];P.m=[...new Set(['aucun',...um(MOTIFS,r(6))])];P.k=[...new Set(['aucun',...um(STK,r(6))])];P.ec=ki(PCOL,r(4));P.em=ki(MOTIFS,r(3));P.ek=ki(STK,r(3))}h.planes[id]=P});
 if(!h.planes.papier)h.planes.papier={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};if(!h.planes[h.cur])h.cur='papier';return h}catch(e){return null}}

/* format 2 : largeurs fixes, extensible */
const HGW={SH:16,PC:24,MO:12,ST:12,trail:12,tcolor:10,fx:12,bg:10};
function hgPack2(){const h=HG();if(!h.spent&&h.cur==='papier'&&!h.pk)return'';const b=[],w=(v,n)=>{for(let i=n-1;i>=0;i--)b.push(Math.floor(v/2**i)%2)},SK=Object.keys(SHAPES),ix=(L,k)=>Math.max(0,Object.keys(L).indexOf(k)),mk=(L,a)=>Object.keys(L).reduce((m,k,i)=>m+(a.includes(k)?2**i:0),0);
 w(Math.min(h.spent,65535),16);w(ix(SHAPES,h.cur),5);w(h.wing?ix(SHAPES,h.wing):31,5);w(h.esc?1:0,1);
 const gk=['trail','tcolor','fx','bg'];gk.forEach(k=>w(mk(GCAT[k],h.g[k]),HGW[k]));gk.forEach(k=>w(ix(GCAT[k],h.e[k]),5));
 w(mk(SHAPES,Object.keys(h.planes)),HGW.SH);
 SK.forEach(id=>{const P=h.planes[id];if(!P)return;const x=P.c.length>1||P.m.length>1||P.k.length>1||P.ec!=='blanc'||P.em!=='aucun'||P.ek!=='aucun';w(x?1:0,1);
  if(x){w(mk(PCOL,P.c),HGW.PC);w(mk(MOTIFS,P.m),HGW.MO);w(mk(STK,P.k),HGW.ST);w(ix(PCOL,P.ec),5);w(ix(MOTIFS,P.em),4);w(ix(STK,P.ek),4)}});
 while(b.length%5)b.push(0);let o='';for(let i=0;i<b.length;i+=5)o+=B32[b.slice(i,i+5).reduce((v,x)=>v*2+x,0)];return o}
function hgUnpack2(str){try{const b=[];for(const c of str){const v=B32.indexOf(c);if(v<0)return null;for(let i=4;i>=0;i--)b.push((v>>i)&1)}let q=0;const r=n=>{let v=0;for(let i=0;i<n;i++)v=v*2+(b[q++]||0);return v},SK=Object.keys(SHAPES),um=(L,m)=>Object.keys(L).filter((k,i)=>Math.floor(m/2**i)%2===1),ki=(L,i)=>Object.keys(L)[i]||Object.keys(L)[0];
 const h=hgNew();h.spent=r(16);h.cur=ki(SHAPES,r(5));const wg=r(5);h.wing=wg===31?'':ki(SHAPES,wg);h.esc=r(1);const gk=['trail','tcolor','fx','bg'];
 gk.forEach(k=>{h.g[k]=[...new Set([...h.g[k],...um(GCAT[k],r(HGW[k]))])]});gk.forEach(k=>{h.e[k]=ki(GCAT[k],r(5))});
 const pm=r(HGW.SH);h.planes={};SK.forEach((id,i)=>{if(!(Math.floor(pm/2**i)%2))return;const P={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};
  if(r(1)){P.c=[...new Set(['blanc',...um(PCOL,r(HGW.PC))])];P.m=[...new Set(['aucun',...um(MOTIFS,r(HGW.MO))])];P.k=[...new Set(['aucun',...um(STK,r(HGW.ST))])];P.ec=ki(PCOL,r(5));P.em=ki(MOTIFS,r(4));P.ek=ki(STK,r(4))}h.planes[id]=P});
 if(!h.planes.papier)h.planes.papier={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};if(!h.planes[h.cur])h.cur='papier';return h}catch(e){return null}}
/* format 3 : plus de place (nouvelles catégories) */
const HGW3={SH:48,PC:32,MO:16,ST:16,trail:24,tcolor:16,fx:24,bg:16,map:12,title:32,snd:12};
function hgPack3(){const h=HG();if(!h.spent&&h.cur==='papier'&&!h.pk)return'';const b=[],w=(v,n)=>{for(let i=n-1;i>=0;i--)b.push(Math.floor(v/2**i)%2)},SK=Object.keys(SHAPES),ix=(L,k)=>Math.max(0,Object.keys(L).indexOf(k)),mk=(L,a)=>Object.keys(L).reduce((m,k,i)=>m+(a.includes(k)?2**i:0),0);
 w(Math.min(h.spent,262143),18);w(ix(SHAPES,h.cur),6);w(h.wing?ix(SHAPES,h.wing):63,6);w(h.esc?1:0,1);
 const gk=['trail','tcolor','fx','bg','map','title','snd'];gk.forEach(k=>w(mk(GCAT[k],h.g[k]),HGW3[k]));gk.forEach(k=>w(ix(GCAT[k],h.e[k]),6));
 w(mk(SHAPES,Object.keys(h.planes)),HGW3.SH);
 SK.forEach(id=>{const P=h.planes[id];if(!P)return;const x=P.c.length>1||P.m.length>1||P.k.length>1||P.ec!=='blanc'||P.em!=='aucun'||P.ek!=='aucun';w(x?1:0,1);
  if(x){w(mk(PCOL,P.c),HGW3.PC);w(mk(MOTIFS,P.m),HGW3.MO);w(mk(STK,P.k),HGW3.ST);w(ix(PCOL,P.ec),6);w(ix(MOTIFS,P.em),5);w(ix(STK,P.ek),5)}});
 while(b.length%5)b.push(0);let o='';for(let i=0;i<b.length;i+=5)o+=B32[b.slice(i,i+5).reduce((v,x)=>v*2+x,0)];return o}
function hgUnpack3(str){try{const b=[];for(const c of str){const v=B32.indexOf(c);if(v<0)return null;for(let i=4;i>=0;i--)b.push((v>>i)&1)}let q=0;const r=n=>{let v=0;for(let i=0;i<n;i++)v=v*2+(b[q++]||0);return v},SK=Object.keys(SHAPES),um=(L,m)=>Object.keys(L).filter((k,i)=>Math.floor(m/2**i)%2===1),ki=(L,i)=>Object.keys(L)[i]||Object.keys(L)[0];
 const h=hgNew();h.spent=r(18);h.cur=ki(SHAPES,r(6));const wg=r(6);h.wing=wg===63?'':ki(SHAPES,wg);h.esc=r(1);const gk=['trail','tcolor','fx','bg','map','title','snd'];
 gk.forEach(k=>{h.g[k]=[...new Set([...h.g[k],...um(GCAT[k],r(HGW3[k]))])]});gk.forEach(k=>{h.e[k]=ki(GCAT[k],r(6))});
 const pm=r(HGW3.SH);h.planes={};SK.forEach((id,i)=>{if(!(Math.floor(pm/2**i)%2))return;const P={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};
  if(r(1)){P.c=[...new Set(['blanc',...um(PCOL,r(HGW3.PC))])];P.m=[...new Set(['aucun',...um(MOTIFS,r(HGW3.MO))])];P.k=[...new Set(['aucun',...um(STK,r(HGW3.ST))])];P.ec=ki(PCOL,r(6));P.em=ki(MOTIFS,r(5));P.ek=ki(STK,r(5))}h.planes[id]=P});
 if(!h.planes.papier)h.planes.papier={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};if(!h.planes[h.cur])h.cur='papier';return h}catch(e){return null}}
/* hangar */
let HGT=null;
function hgItems(){const h=HG(),pid=h.cur;return[
 ['plane','Les avions',SHAPES,id=>ownsPlane(id),id=>h.cur===id],
 ['c',`La couleur : ${SHAPES[pid].t}`,PCOL,id=>ownsP(pid,'c',id),id=>planeOf(pid).ec===id],
 ['m',`Le motif : ${SHAPES[pid].t}`,MOTIFS,id=>ownsP(pid,'m',id),id=>planeOf(pid).em===id],
 ['k',`L'autocollant : ${SHAPES[pid].t}`,STK,id=>ownsP(pid,'k',id),id=>planeOf(pid).ek===id],
 ['trail','La traînée',TRAILS,id=>ownsG('trail',id),id=>h.e.trail===id],
 ['tcolor','La couleur de la traînée',TCOL,id=>ownsG('tcolor',id),id=>h.e.tcolor===id],
 ['fx','L\'effet quand tu réussis',FXS,id=>ownsG('fx',id),id=>h.e.fx===id],
 ['bg','Le fond du site',BGS,id=>ownsG('bg',id),id=>h.e.bg===id],
 ['map','Ta carte de vol',MAPS,id=>ownsG('map',id),id=>h.e.map===id],
 ['title','Ton titre (à côté de ton prénom)',TITLES,id=>ownsG('title',id),id=>h.e.title===id],
 ['snd','Le son quand tu réussis',SNDS,id=>ownsG('snd',id),id=>h.e.snd===id]]}
function hgIcon(cat,id,it){const h=HG(),P=planeOf(h.cur),col=PCOL[P.ec]||PCOL.blanc;
 if(cat==='plane'){const Q=HG().planes[id]||{ec:'blanc',em:'aucun',ek:'aucun'};return`<svg viewBox="-4 -4 88 48" class="hg-ico">${planeM(id,3.4,Q)}</svg>`}
 if(cat==='c')return`<svg viewBox="-4 -4 88 48" class="hg-ico">${planeM(h.cur,3.4,{...P,ec:id})}</svg>`;
 if(cat==='m')return`<svg viewBox="-4 -4 88 48" class="hg-ico">${planeM(h.cur,3.4,{...P,em:id})}</svg>`;
 if(cat==='k')return`<svg viewBox="-4 -4 88 48" class="hg-ico">${planeM(h.cur,3.4,{...P,ek:id})}</svg>`;
 if(cat==='tcolor')return`<span class="hg-sw" style="background:${it.c||col.c}"></span>`;
 if(cat==='trail')return`<svg viewBox="0 0 90 20" class="hg-ico tr-demo tr-${id}"><path class="trl" d="M4 10 C25 0 45 20 86 10" fill="none" stroke="${(TCOL[h.e.tcolor]&&TCOL[h.e.tcolor].c)||col.c}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 9"/></svg>`;
 if(cat==='bg')return`<span class="hg-bg bg-${id}"></span>`;
 if(cat==='map')return`<span class="hg-map mk-${id}"><i></i><i></i><i></i></span>`;
 if(cat==='title')return`<span class="hg-ttl">${it.t}</span>`;
 if(cat==='snd')return`<span class="hg-fxi">♪</span>`;
 return`<span class="hg-fxi">${{vol:'↻',confettis:'▮▮',etoiles:'★',coeurs:'♥\uFE0E',symboles:'π√',artifice:'✺',bulles:'○',diamants:'◆',flocons:'❄\uFE0E',chauves:dsn('chauve'),petales:'❀',meteores:'☄\uFE0E'}[id]}</span>`}
function hgPrev(){const h=HG(),t=HGT,P={...planeOf(h.cur)};let cur=h.cur,cfg=P,trail=h.e.trail,tcolor=h.e.tcolor,bg=h.e.bg,wing;
 if(t){if(t.cat==='pack'){const K=PACKS[t.id];cur=K.plane;cfg={ec:K.c,em:K.m,ek:K.k};trail=K.g.trail||trail;bg=K.g.bg||bg;tcolor=K.g.tcolor||tcolor}else if(t.cat==='plane'){cur=t.id;cfg={ec:'blanc',em:'aucun',ek:'aucun'}}else if(t.cat==='c')cfg={...P,ec:t.id};else if(t.cat==='m')cfg={...P,em:t.id};else if(t.cat==='k')cfg={...P,ek:t.id};else if(t.cat==='trail')trail=t.id;else if(t.cat==='tcolor')tcolor=t.id;else if(t.cat==='bg')bg=t.id;else if(t.cat==='esc'){const o=Object.keys(h.planes).find(k=>k!==cur);wing=o||'papier'}}
 const col=PCOL[cfg.ec]||PCOL.blanc,tc=TCOL[tcolor];return{markup:fleetM(3.4,{cur,cfg,wing:cur===wing?'papier':wing}),trail,stroke:tc&&tc.c?tc.c:col.c,bg}}
function hgPrice(t){if(t.cat==='pack')return packPrice(t.id);if(t.cat==='esc')return ESC_P;if(t.cat==='plane')return SHAPES[t.id].p;if(PCAT[t.cat])return PCAT[t.cat][t.id].p;return GCAT[t.cat][t.id].p}
function hgName(t){if(t.cat==='pack')return PACKS[t.id].t;if(t.cat==='esc')return'L\'escadrille';if(t.cat==='plane')return SHAPES[t.id].t;const it=(PCAT[t.cat]||GCAT[t.cat])[t.id];return t.cat==='c'||t.cat==='m'||t.cat==='k'?`${it.t} pour ton ${SHAPES[HG().cur].t.toLowerCase()}`:it.t}
function hgBuy(t){const h=HG(),p=hgPrice(t);if(credits()<p){toast(`Il te manque ${p-credits()} crédits. Continue à t'entraîner !`);return}
 h.spent+=p;if(t.cat==='pack'){const K=PACKS[t.id];if(!h.planes[K.plane])h.planes[K.plane]={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};const P=h.planes[K.plane];['c','m','k'].forEach(c=>{if(!P[c].includes(K[c]))P[c].push(K[c]);P['e'+c]=K[c]});Object.entries(K.g).forEach(([c,v])=>{if(!h.g[c].includes(v))h.g[c].push(v);h.e[c]=v});h.cur=K.plane}else if(t.cat==='esc'){h.esc=1;h.wing=h.wing||Object.keys(h.planes).find(k=>k!==h.cur)||''}else if(t.cat==='plane'){h.planes[t.id]={c:['blanc'],m:['aucun'],k:['aucun'],ec:'blanc',em:'aucun',ek:'aucun'};h.cur=t.id}
 else if(PCAT[t.cat]){const P=planeOf(h.cur);P[t.cat].push(t.id);P['e'+t.cat]=t.id}else{h.g[t.cat].push(t.id);h.e[t.cat]=t.id}
 HGT=null;save();applySkin();renderMe();if(t.cat==='fx')fxBurst(t.id);toast(`${hgName(t)} : acheté !`);hgRender(true)}
function hgConfirm(t){const p=hgPrice(t),c=credits();document.body.insertAdjacentHTML('beforeend',`<div class="hg-modal" role="dialog" aria-modal="true" aria-labelledby="hgmT"><div class="hg-mbox"><h2 id="hgmT">Confirmer l'achat ?</h2><p>${esc(hgName(t))} pour <b>${p} crédits</b>.</p><p class="hint">Il te restera ${c-p} crédits. Un achat ne se rembourse pas.</p><div class="row"><button type="button" class="btn" id="hgOk">Acheter</button><button type="button" class="btn ghost" id="hgNo">Annuler</button></div></div></div>`);
 const M=document.querySelector('.hg-modal'),close=()=>{M.remove();document.removeEventListener('keydown',kd)},kd=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',kd);
 M.onclick=e=>{if(e.target===M)close()};$('#hgNo').onclick=close;$('#hgOk').onclick=()=>{close();hgBuy(t)};setTimeout(()=>{const o=$('#hgOk');if(o)o.focus()},30)}
function renderHangar(){HGT=null;hgRender()}
function hgRender(keep){const h=HG(),cr=Math.max(0,credits()),y=scrollY,t=HGT,tl=t&&t.lock?((t.cat==='plane'?SHAPES:PCAT[t.cat]||GCAT[t.cat])[t.id]):null;
 const garage=Object.keys(SHAPES).filter(ownsPlane);
 app.innerHTML=`<a class="crumb" href="#">Accueil</a><section class="hg-head"><div><h1>Ton hangar</h1><p>Clique sur un objet pour l'essayer : tu ne paies que si tu confirmes l'achat.</p></div><p class="hg-cr"><b>${cr}</b> crédits</p></section>
 <details class="hg-how"><summary>Comment gagner des crédits ?</summary><ul><li><b>+5</b> Bronze, <b>+10</b> Argent, <b>+15</b> Or, <b>+25</b> Diamant, pour chaque palier validé</li><li><b>+10</b> par badge débloqué</li><li><b>+5</b> par défi du jour réussi</li><li><b>+1</b> pour 25 XP</li></ul><p class="hint" style="margin:6px 0 0">Certains objets ne s'achètent pas : ils se débloquent avec un badge. Ils sont marqués d'un cadenas.</p></details>
 <div class="hg-prev" id="hgPrev"><svg viewBox="0 0 600 220" aria-hidden="true"><path class="hg-trail trl" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 9"/><path id="hgRoute" fill="none" stroke="none" d="M-60 170 C120 170 160 60 300 60 C380 60 400 160 300 160 C200 160 220 60 300 60 C440 60 480 120 660 90"/><g class="hg-plane"></g></svg>
 <div class="hg-bar">${t?`<p><b>Essai :</b> ${esc(hgName(t))}</p>${tl?`<p class="hg-lockmsg">${dsn('cadenas')} Ne s'achète pas. ${esc(tl.d||'')}</p>`:`<button type="button" class="btn" id="hgBuy">Acheter pour ${hgPrice(t)} crédits</button>`}<button type="button" class="btn ghost" id="hgCancel">Arrêter l'essai</button>`:`<p>Ton avion actuel. Clique sur un objet pour l'essayer.</p><button type="button" class="btn ghost" id="hgFx">Voir l'effet de réussite</button>`}</div></div>
 <h2 class="h2s">Ton garage</h2><div class="hg-gar">${garage.map(id=>{const Q=h.planes[id]||{ec:'blanc',em:'aucun',ek:'aucun'};return`<div class="hg-gp${h.cur===id?' on':''}"><svg viewBox="-4 -4 88 48" class="hg-ico" aria-hidden="true">${planeM(id,3.4,Q)}</svg><b>${SHAPES[id].t}</b>${h.cur===id?'<span class="hg-st">Aux commandes</span>':`<button type="button" class="btn ghost hg-pil" data-id="${id}">Piloter</button>`}${h.esc&&h.cur!==id?(h.wing===id?'<span class="hg-st">Ailier</span>':`<button type="button" class="btn ghost hg-wing" data-id="${id}">Ailier</button>`):''}</div>`}).join('')}</div>
 <h2 class="h2s">Les packs</h2><p class="hint" style="margin-top:-4px">Un avion déjà décoré, avec sa traînée ou son effet, 30 % moins cher que les objets à l'unité.</p><div class="hg-pk">${Object.entries(PACKS).map(([id,K])=>{const full=packFull(id),pr=packPrice(id),tr=t&&t.cat==='pack'&&t.id===id;return`<button type="button" class="hg-it${tr?' try':''}${full?'':' on'}" data-cat="pack" data-id="${id}" ${full?'':'disabled'}><svg viewBox="-4 -4 88 48" class="hg-ico">${planeM(K.plane,3.4,{ec:K.c,em:K.m,ek:K.k})}</svg><b>${K.t}</b><small>${K.d}</small><span class="hg-st">${!full?'Complet : tu as déjà tout':tr?'En essai':`<s>${full}</s>${pr} crédits`}</span></button>`}).join('')}</div>
 ${hgItems().map(([cat,lab,L,own,on])=>`<h2 class="h2s">${lab}</h2><div class="hg-grid">${Object.entries(L).map(([id,it])=>{if(cat==='plane'&&ownsPlane(id))return'';const o=own(id),e=on(id),lock=!o&&!hasNeed(it),tr=t&&t.cat===cat&&t.id===id,ex=!!it.need;
  return`<button type="button" class="hg-it${e?' on':''}${tr?' try':''}${lock?' lock':''}${ex?' excl':''}${ex&&o?' own':''}${it.pr?' prest':''}" data-cat="${cat}" data-id="${id}">${it.pr?'<i class="hg-tag">Prestige</i>':it.ss?'<i class="hg-tag ss">Édition limitée</i>':''}${hgIcon(cat,id,it)}<b>${it.t}</b>${it.d?`<small>${it.d}</small>`:''}<span class="hg-st">${e?'Équipé':o?'Équiper':lock?(tr?'En essai':dsn('cadenas')+' À débloquer'):tr?'En essai':`${it.p} crédits`}</span></button>`}).join('')||'<p class="hint">Tu as tous les avions !</p>'}</div>`).join('')}
 <h2 class="h2s">Le suprême</h2><div class="hg-grid"><button type="button" class="hg-it sup${h.esc?' on':''}${t&&t.cat==='esc'?' try':''}" data-cat="esc" data-id="esc"><span class="hg-fxi">✈&#xFE0E;✈&#xFE0E;</span><b>L'escadrille</b><small>Un deuxième avion de ton garage vole avec le tien, partout sur le site. Choisis-le avec le bouton « Ailier ».</small><span class="hg-st">${h.esc?'Acheté':t&&t.cat==='esc'?'En essai':ESC_P+' crédits'}</span></button></div>
 <p class="hint">Tes achats sont dans ton code de sauvegarde : tu les retrouves sur un autre appareil.</p>`;
 const v=hgPrev(),box=$('#hgPrev');box.className='hg-prev bg-'+v.bg;const svg=box.querySelector('svg');svg.setAttribute('class','tr-demo tr-'+v.trail);const T=box.querySelector('.hg-trail');T.setAttribute('stroke',v.stroke);box.querySelector('.hg-plane').innerHTML=v.markup;
 app.querySelectorAll('.hg-it').forEach(b=>b.onclick=()=>{const cat=b.dataset.cat,id=b.dataset.id,L=cat==='esc'?null:cat==='plane'?SHAPES:(PCAT[cat]||GCAT[cat]),it=L&&L[id];
  if(cat==='pack'){if(!packFull(id))return;HGT={cat,id};hgRender(true);return}
  if(cat==='esc'){if(h.esc)return;HGT={cat,id};hgRender(true);return}
  const own=cat==='plane'?ownsPlane(id):PCAT[cat]?ownsP(h.cur,cat,id):ownsG(cat,id);
  if(own){HGT=null;if(cat==='plane')h.cur=id;else if(PCAT[cat])planeOf(h.cur)['e'+cat]=id;else h.e[cat]=id;save();applySkin();renderMe();if(cat==='fx')fxBurst(id);if(cat==='snd')sfxTry(id);hgRender(true);return}
  if(!hasNeed(it)){HGT={cat,id,lock:1};if(cat==='fx')fxBurst(id);hgRender(true);return}
  HGT={cat,id};if(cat==='fx')fxBurst(id);if(cat==='snd')sfxTry(id);hgRender(true)});
 app.querySelectorAll('.hg-pil').forEach(b=>b.onclick=()=>{h.cur=b.dataset.id;planeOf(h.cur);if(h.wing===h.cur)h.wing='';HGT=null;save();applySkin();hgRender(true)});
 app.querySelectorAll('.hg-wing').forEach(b=>b.onclick=()=>{h.wing=b.dataset.id;save();applySkin();hgRender(true)});
 if($('#hgBuy'))$('#hgBuy').onclick=()=>hgConfirm(t);if($('#hgCancel'))$('#hgCancel').onclick=()=>{HGT=null;hgRender(true)};if($('#hgFx'))$('#hgFx').onclick=()=>{fxFly('swoosh');setTimeout(()=>fxBurst(),500)};
 if(keep)scrollTo(0,y);
 const R=$('#hgRoute'),G=box.querySelector('.hg-plane'),TB=PTAB(R,2),len=TB.len,t0=performance.now();cancelAnimationFrame(window._hgA);
 const step=ts=>{if(!document.body.contains(R))return;const u=((ts-t0)/6000)%1,l=len*u,p=PAT(TB,l),q=PAT(TB,Math.min(len,l+2)),a=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
  G.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(.8) translate(-40 -20)`);T.setAttribute('d',PTRAIL(TB,l-len*.45,l-12,len/160));window._hgA=requestAnimationFrame(step)};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)window._hgA=requestAnimationFrame(step);else G.setAttribute('transform','translate(300 110) scale(1.2) translate(-40 -20)')}


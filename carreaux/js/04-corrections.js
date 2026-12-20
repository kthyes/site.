/* ---- corrections rédigées comme dans le cours (On sait que / Or / Donc) ---- */
const RSV=t=>`<i class="calc-red"></i><p class="m"><b>On sait que :</b> ${t}</p>`,ROR=t=>`<p class="m"><b>Or :</b> ${t}</p>`,RDC=t=>`<p class="m"><b>Donc :</b> ${t}</p>`;
const THEQ=(o)=>`${fr('AE','AB')} = ${fr('AD','AC')} = ${fr('ED','BC')} &nbsp;&nbsp; ${fr(o.AE??'AE',o.AB??'AB')} = ${fr(o.AD??'AD',o.AC??'AC')} = ${fr(o.ED??'ED',o.BC??'BC')}`;
const THRED=(cfg,known,o,calcHTML,concl)=>RSV(`${cfg} Les droites (ED) et (BC) sont parallèles ; ${known}.`)+ROR(`D'après le Théorème de Thalès on a l'égalité suivante :</p><p style="text-align:center">${THEQ(o)}</p><p>On peut maintenant appliquer la 4<sup>e</sup> de proportionnalité :`)+calcHTML+RDC(concl);
const THEMB='Les points A, E, B sont alignés dans cet ordre et les points A, D, C sont alignés dans le même ordre.',THPAP='Les points E, A, B sont alignés dans cet ordre et les points D, A, C sont alignés dans le même ordre.';
const THREC=(cfg,known,r1,r2,ok)=>RSV(`${cfg.replace(' sont alignés et',' sont alignés dans le même ordre et').replace(/ sont alignés\.$/,' sont alignés dans le même ordre.')} ${known}.`)+`<p>On calcule d'une part : ${r1} et d'autre part : ${r2}.</p><p>On remarque que ${ok?'les deux rapports sont égaux':'les deux rapports ne sont pas égaux'}.</p>`+ROR(`d'après ${ok?'la réciproque':'la contraposée'} du Théorème de Thalès,`)+RDC(ok?'les droites (ED) et (BC) sont parallèles.':'les droites (ED) et (BC) ne sont pas parallèles.');
SK.pythagore=[
 {id:'hyp',t:'Calculer l\'hypoténuse',g(r,L){
  if(L<3){const [a,b,c]=pick(r,L===1?TRI1:TRI2);return Q(`Le triangle est rectangle. Calcule l'hypoténuse (en cm).`,c,RSV(`le triangle est rectangle, les côtés de l'angle droit mesurent ${a} cm et ${b} cm. Son hypoténuse est le côté « ? », en face de l'angle droit.`)+ROR(`d'après le Théorème de Pythagore on a l'égalité suivante :`)+rows(['?²','=',`${a}² + ${b}²`],['?²','=',`${a*a} + ${b*b}`],['?²','=',`${c*c}`],['?','=',`√${c*c}`],['?','=',`${c}`])+RDC(`l'hypoténuse mesure ${c} cm.`),{visual:triSvg(a,b,a,b,'?')})}
  let a,b;do{a=ri(r,2,12);b=ri(r,2,12)}while(Number.isInteger(Math.sqrt(a*a+b*b)));const S=a*a+b*b,c=r1(Math.sqrt(S));
  return Q(`Le triangle est rectangle. Calcule l'hypoténuse, arrondie au dixième (en cm).`,c,RSV(`le triangle est rectangle, les côtés de l'angle droit mesurent ${a} cm et ${b} cm. Son hypoténuse est le côté « ? ».`)+ROR(`d'après le Théorème de Pythagore on a l'égalité suivante :`)+rows(['?²','=',`${a}² + ${b}²`],['?²','=',`${a*a} + ${b*b}`],['?²','=',`${S}`],['?','=',`√${S}`],['?','≈',`${dec(c)}`])+RDC(`l'hypoténuse mesure environ ${dec(c)} cm.`),{visual:triSvg(a,b,a,b,'?')})}},
 {id:'cote',t:'Calculer un autre côté',g(r,L){
  if(L<3){const [a,b,c]=pick(r,L===1?TRI1:TRI2);return Q(`Le triangle est rectangle. Calcule le côté manquant (en cm).`,b,RSV(`le triangle est rectangle, son hypoténuse mesure ${c} cm et un côté de l'angle droit mesure ${a} cm.`)+ROR(`d'après le Théorème de Pythagore on a l'égalité suivante :`)+rows([`${c}²`,'=',`${a}² + ?²`],['?²','=',`${c}² − ${a}²`],['?²','=',`${c*c} − ${a*a}`],['?²','=',`${b*b}`],['?','=',`√${b*b}`],['?','=',`${b}`])+RDC(`le côté manquant mesure ${b} cm.`),{visual:triSvg(a,b,a,'?',c)})}
  const Lg=pick(r,[4,5,6,8,10]),f=pick(r,[1,1.5,2,2.5]),S=Lg*Lg-f*f,h=r1(Math.sqrt(S));
  return Q(`Une échelle de ${Lg} m est posée contre un mur vertical. Son pied est à ${dec(f)} m du mur. À quelle hauteur touche-t-elle le mur ? (arrondi au dixième, en m)`,h,RSV(`le mur est vertical et le sol horizontal : le triangle formé par le mur, le sol et l'échelle est rectangle. Son hypoténuse est l'échelle, qui mesure ${Lg} m ; le pied est à ${dec(f)} m du mur.`)+ROR(`d'après le Théorème de Pythagore on a l'égalité suivante :`)+rows([`${Lg}²`,'=',`${dec(f)}² + h²`],['h²','=',`${Lg}² − ${dec(f)}²`],['h²','=',`${dec(S)}`],['h','=',`√${dec(S)}`],['h','≈',`${dec(h)}`])+RDC(`l'échelle touche le mur à environ ${dec(h)} m de hauteur.`),{visual:ladderSvg(Lg,f)})}},
 {id:'recip',t:'Montrer qu\'un triangle est rectangle (ou non)',g(r,L){
  const ok=r()<.5;let [a,b,c]=pick(r,L===1?TRI1:TRI2);if(!ok)c=c+(a+b>c+2?pick(r,[1,2]):1);
  let s=[a,b,c],f=x=>String(x),sq=x=>x*x;
  if(L===3){s=s.map(x=>x/2);f=dec;sq=x=>+(x*x).toFixed(2)}
  const so=s.slice().sort((x,y)=>x-y),big=so[2],o=[so[0],so[1]],shown=L===1?s:shuf(r,s),eq=sq(big)===+(sq(o[0])+sq(o[1])).toFixed(2);
  return YN(`Un triangle a des côtés de ${shown.map(f).join(' cm, ')} cm. Est-il rectangle ?`,eq,RSV(`le triangle a des côtés de ${s.map(f).join(' cm, ')} cm ; son plus grand côté mesure ${f(big)} cm.`)+`<p>On calcule d'une part : ${f(big)}² = ${dec(sq(big))}</p><p>et d'autre part : ${f(o[0])}² + ${f(o[1])}² = ${dec(sq(o[0]))} + ${dec(sq(o[1]))} = ${dec(+(sq(o[0])+sq(o[1])).toFixed(2))}.</p><p>On remarque que ${eq?'les deux résultats sont égaux':'les deux résultats ne sont pas égaux'}.</p>`+ROR(`d'après ${eq?'la réciproque':'la contraposée'} du Théorème de Pythagore,`)+RDC(eq?'le triangle est rectangle.':'le triangle n\'est pas rectangle.'),{visual:triG(s[0],s[1],s[2],0,0,x=>f(x)+' cm')})}}
];
SK.thales=[
 {id:'calc',t:'Calculer une longueur',g(r,L){
  const head=`Les points A, E, B sont alignés dans cet ordre et les points A, D, C dans le même ordre. Les droites (ED) et (BC) sont parallèles.`;
  let p=1,q=ri(r,2,5);if(L===3){do{p=ri(r,2,4);q=ri(r,p+1,7)}while(gcd(p,q)!==1)}
  const u=ri(r,1,L===3?3:8),v=ri(r,1,L===3?4:9),w=ri(r,1,L===3?4:9),AD=p*u,AC=q*u,AE=p*v,AB=q*v,ED=p*w,BC=q*w;
  if(L===2||(L===3&&r()<.5))return Q(`${head} AD = ${AD} cm, AC = ${AC} cm, BC = ${BC} cm. Calcule ED (en cm).`,ED,THRED(THEMB,`AD = ${AD} cm ; AC = ${AC} cm et BC = ${BC} cm`,{AD,AC,BC},`<p style="text-align:center">ED = ${fr(`${AD} × ${BC}`,AC)} = ${ED}</p>`,`la longueur du segment [ED] est de ${ED} cm.`),{visual:thSvgL({AD:AD+' cm',AC:AC+' cm',BC:BC+' cm',ED:'?'})});
  return Q(`${head} AD = ${AD} cm, AC = ${AC} cm, AE = ${AE} cm. Calcule AB (en cm).`,AB,THRED(THEMB,`AE = ${AE} cm ; AD = ${AD} cm et AC = ${AC} cm`,{AE,AD,AC},`<p style="text-align:center">AB = ${fr(`${AE} × ${AC}`,AD)} = ${AB}</p>`,`la longueur du segment [AB] est de ${AB} cm.`),{visual:thSvgL({AD:AD+' cm',AC:AC+' cm',AE:AE+' cm',AB:'?'})})}},
 {id:'recip',t:'Montrer que des droites sont parallèles',g(r,L){
  let p=1,q=ri(r,2,5);if(L>1){do{p=ri(r,2,4);q=ri(r,p+1,7)}while(gcd(p,q)!==1)}
  const u=ri(r,1,3),v=ri(r,1,4),AD=p*u,AC=q*u,AE=p*v,ok=r()<.5,AB=q*v+(ok?0:pick(r,[-1,1])),f=L===3?(x=>dec(x/10)):String;
  return YN(`Les points A, E, B sont alignés dans cet ordre et les points A, D, C dans le même ordre. AE = ${f(AE)}, AB = ${f(AB)}, AD = ${f(AD)}, AC = ${f(AC)}. (ED) et (BC) sont-elles parallèles ?`,ok,THREC(THEMB,`AE = ${f(AE)} ; AB = ${f(AB)} ; AD = ${f(AD)} et AC = ${f(AC)}`,`${fr('AE','AB')} = ${fr(f(AE),f(AB))}`,`${fr('AD','AC')} = ${fr(f(AD),f(AC))}`,ok)+`<p><i>Pour comparer, on peut faire les produits en croix : ${f(AE)} × ${f(AC)} et ${f(AB)} × ${f(AD)}.</i></p>`,{visual:thSvgL({AE:f(AE),AB:f(AB),AD:f(AD),AC:f(AC)})})}},
 {id:'pb',t:'Problèmes avec Thalès',g(r,L){
  let h,s,S,H;
  if(L===1){h=pick(r,[1,2]);s=pick(r,[1,2]);const m=ri(r,3,8);S=s*m;H=h*m}
  else if(L===2){h=pick(r,[1.5,1.2,0.8]);s=pick(r,[1,2,4]);const m=ri(r,3,8);S=s*m;H=+(h*m).toFixed(2)}
  else{do{h=pick(r,[1.2,1.5,1.6,1.8]);s=pick(r,[2,2.5,4,5]);S=ri(r,6,30);H=h*S/s}while(Math.abs(H*100-Math.round(H*100))>1e-6);H=+H.toFixed(2)}
  return Q(`Un bâton vertical de ${dec(h)} m a une ombre de ${dec(s)} m. Au même moment, l'ombre d'un arbre mesure ${S} m. Quelle est la hauteur de l'arbre (en m) ?`,H,RSV(`le bâton et l'arbre sont verticaux, et les rayons du soleil sont parallèles : les deux triangles (hauteur, ombre, rayon) forment une configuration de Thalès. Le bâton mesure ${dec(h)} m avec une ombre de ${dec(s)} m ; l'ombre de l'arbre mesure ${S} m.`)+ROR(`d'après le Théorème de Thalès on a l'égalité suivante :</p><p style="text-align:center">${fr('H',dec(h))} = ${fr(S,dec(s))}</p><p>On applique la 4<sup>e</sup> de proportionnalité :`)+`<p style="text-align:center">H = ${fr(`${dec(h)} × ${S}`,dec(s))} = ${dec(H)}</p>`+RDC(`l'arbre mesure ${dec(H)} m.`),{visual:ombreSvg(h,s,S)})}}
];
SK.transfo=[
 {id:'reco',t:'Reconnaître une transformation',g(r,L){const [q,a,e]=pick(r,L===1?TRQ.slice(0,3):L===2?TRQ.slice(3):TRQ);return CH(q,TR,a,e)}},
 {id:'prop',t:'Propriétés et rosaces',g(r,L){
  if(L<3){const [q,a,e]=pick(r,L===1?TRB.slice(0,2):TRB.slice(2));return CH(q,['Oui','Non'],a,e)}
  const n=pick(r,[3,4,5,6,8,9,10,12]);return Q(`Une rosace a ${n} motifs identiques. Quel est l'angle de la rotation qui passe d'un motif au suivant (en °) ?`,360/n,`Un tour complet fait 360° : 360 ÷ ${n} = ${360/n}.`)}}
];
SK.volumes=[
 {id:'elements',t:'Faces, arêtes, sommets',g(r,L){
  if(L<3){const n=pick(r,L===1?[3,4]:[5,6,8]),w=pick(r,[['faces',n+1],['arêtes',2*n],['sommets',n+1]]);return Q(`Combien ${w[0]==='arêtes'?'d\'':'de '}${w[0]} a une pyramide à base ${POLY[n]} ?`,w[1],`Base à ${n} côtés : ${n+1} faces, ${2*n} arêtes, ${n+1} sommets.`)}
  const n=ri(r,3,10);return Q(`Une pyramide a ${2*n} arêtes. Combien de côtés a sa base ?`,n,`Une pyramide dont la base a n côtés a 2n arêtes : n = ${2*n} ÷ 2 = ${n}.`)}},
 {id:'pyr',t:'Volume d\'une pyramide',g(r,L){
  if(L===1){const c=ri(r,2,9),h=3*ri(r,1,5),V=c*c*h/3;return Q(`Une pyramide a une base carrée de côté ${c} cm et une hauteur de ${h} cm. Calcule son volume (en cm³).`,V,`Aire de la base : ${c} × ${c} = ${c*c}. V = ${c*c} × ${h} ÷ 3 = ${V}.`)}
  if(L===2){const a=ri(r,3,10),b=2*ri(r,1,5),h=3*ri(r,1,5),B=a*b/2,V=B*h/3;return Q(`Une pyramide a pour base un triangle rectangle de côtés de l'angle droit ${a} cm et ${b} cm. Sa hauteur est ${h} cm. Calcule son volume (en cm³).`,V,`Aire de la base : ${a} × ${b} ÷ 2 = ${B}. V = ${B} × ${h} ÷ 3 = ${V}.`)}
  const c=ri(r,2,8),h=ri(r,2,15),V=c*c*h/3;if(!Number.isInteger(V))return this.g(r,3);
  return Q(`Une pyramide à base carrée de côté ${c} cm a un volume de ${V} cm³. Quelle est sa hauteur (en cm) ?`,h,`V = ${c*c} × h ÷ 3, donc h = ${V} × 3 ÷ ${c*c} = ${h}.`)}},
 {id:'cone',t:'Volume d\'un cône',g(r,L){
  if(L<3){const R=L===1?ri(r,1,4):ri(r,3,8),h=L===1?ri(r,3,9):ri(r,8,20),V=Math.round(Math.PI*R*R*h/3);return Q(`Un cône a un rayon de ${R} cm et une hauteur de ${h} cm. Calcule son volume, arrondi à l'unité (en cm³).`,V,`V = π × ${R}² × ${h} ÷ 3 ≈ ${V}.`)}
  const R=pick(r,[2,2.5,3,3.5]),h=ri(r,8,14),V=Math.PI*R*R*h/3,C=10*Math.round(V/10)+pick(r,[-10,10]),ok=V>=C;
  return YN(`Un cornet de glace a la forme d'un cône de rayon ${dec(R)} cm et de hauteur ${h} cm. Peut-il contenir ${C} mL de glace ?`,ok,`V = π × ${dec(R)}² × ${h} ÷ 3 ≈ ${dec(r1(V))} cm³, soit ${dec(r1(V))} mL. ${ok?'C\'est assez.':'Ce n\'est pas assez.'}`)}}
];
SK.proportionnalite=[
 {id:'tableau',t:'Quatrième proportionnelle et vitesse',g(r,L){
  if(L<3){const p=L===1?100*ri(r,2,9):pick(r,[120,150,180,240,250,320,450]),q1=ri(r,2,5);let q2;do{q2=ri(r,1,9)}while(q2===q1);
   return Q(`${q1} kg de pommes coûtent ${dec(p*q1/100)} €. Combien coûtent ${q2} kg (en €) ?`,p*q2/100,`Prix d'un kilo : ${dec(p*q1/100)} ÷ ${q1} = ${dec(p/100)} €. Puis ${dec(p/100)} × ${q2} = ${dec(p*q2/100)} €.`)}
  const v=pick(r,[40,60,80,90,100,120]),t1=pick(r,[1.5,2,.5,3]),t2=pick(r,[1.25,2.25,2.5,.75,3,1.5].filter(x=>x!==t1)),d2=v*t2;
  return Q(`Une voiture roule à vitesse constante : elle parcourt ${v*t1} km en ${fmtH(t1)}. Quelle distance parcourt-elle en ${fmtH(t2)} (en km) ?`,d2,`En 1 h : ${v*t1} ÷ ${dec(t1)} = ${v} km. ${fmtH(t2)} = ${dec(t2)} h, donc ${v} × ${dec(t2)} = ${dec(d2)} km.`)}},
 {id:'pct',t:'Pourcentages',g(r,L){
  if(L===1){const pc=pick(r,[10,20,25,50]),base=100/gcd(pc,100),N=base*ri(r,2,Math.floor(300/base)),v=N*pc/100;return Q(`Calcule ${pc} % de ${N}.`,v,`${N} × ${pc} ÷ 100 = ${v}.`)}
  if(L===2){const N=pick(r,[20,25,40,50,80,200]);let a;do{a=ri(r,1,N-1)}while((a*100)%N);return Q(`Maher a gagné ${a} parties sur ${N}. Quel pourcentage de ses parties a-t-il gagné ?`,a*100/N,`${fr(a,N)} × 100 = ${a*100/N} %.`)}
  const P=pick(r,[20,40,50,80,120,200,12.5]),pc=pick(r,[10,20,25,30,50]),up=r()<.5,k=up?1+pc/100:1-pc/100,v=+(P*k).toFixed(2);
  return Q(`Un article coûte ${dec(P)} €. Son prix ${up?'augmente':'baisse'} de ${pc} %. Quel est le nouveau prix (en €) ?`,v,`${up?'Augmenter':'Baisser'} de ${pc} %, c'est multiplier par ${dec(k)} : ${dec(P)} × ${dec(k)} = ${dec(v)} €.`)}},
 {id:'durees',t:'Durées',g(r,L){
  if(L<3){const h=ri(r,1,4)+pick(r,L===1?[.5,.25,.75]:[.1,.2,.3,.4,.6,.8]),mn=Math.round(h*60),fl=Math.floor(h);
   return Q(`${dec(h)} h = combien de minutes ?`,mn,`${dec(h)} h = ${fl} h + ${dec(+(h-fl).toFixed(2))} × 60 min = ${fl*60} + ${mn-fl*60} = ${mn} min.`)}
  const hh=ri(r,0,3),m=pick(r,[6,12,15,18,24,30,36,42,45,48,54]),v=+(hh+m/60).toFixed(2);
  return Q(`${hh?hh+' h ':''}${m} min = combien d'heures ? (en nombre décimal)`,v,`${m} min = ${m} ÷ 60 h = ${dec(+(m/60).toFixed(2))} h, donc ${dec(v)} h.`)}}
];
SK.stats=[
 {id:'moy',t:'Calculer une moyenne',g(r,L){
  if(L===1){let a,m;do{a=Array.from({length:4},()=>ri(r,5,19));m=ri(r,8,15)}while(5*m-a.reduce((s,x)=>s+x,0)<0||5*m-a.reduce((s,x)=>s+x,0)>20);a.push(5*m-a.reduce((s,x)=>s+x,0));a=shuf(r,a);return Q(`Notes de Sami : ${a.join(' ; ')}. Calcule sa moyenne.`,m,`(${a.join(' + ')}) ÷ 5 = ${5*m} ÷ 5 = ${m}.`)}
  if(L===2){const N=pick(r,[4,5,8,10]),vals=shuf(r,[8,10,12,14,15,16,18]).slice(0,3).sort((x,y)=>x-y),n=[1,1,1];for(let i=3;i<N;i++)n[ri(r,0,2)]++;const T=vals.reduce((s,v,i)=>s+v*n[i],0),m=T/N;
   return Q(`Notes : ${vals.map((v,i)=>`${v} (obtenue ${n[i]} fois)`).join(', ')}. Calcule la moyenne.`,m,`(${vals.map((v,i)=>`${v} × ${n[i]}`).join(' + ')}) ÷ ${N} = ${T} ÷ ${N} = ${dec(m)}.`)}
  let m,n,Mo,x;do{m=ri(r,9,15);n=ri(r,3,5);Mo=m+ri(r,1,2);x=Mo*(n+1)-m*n}while(x>20||x<0);
  return Q(`Lina a ${m} de moyenne sur ses ${n} premiers contrôles. Quelle note doit-elle avoir au suivant pour obtenir ${Mo} de moyenne ?`,x,`Il faut ${Mo} × ${n+1} = ${Mo*(n+1)} points en tout. Elle en a ${m} × ${n} = ${m*n}. Donc ${Mo*(n+1)} − ${m*n} = ${x}.`)}},
 {id:'med',t:'Trouver la médiane',g(r,L){
  const n=L===1?pick(r,[5,7]):L===2?pick(r,[6,8]):pick(r,[9,10,11]),a=Array.from({length:n},()=>ri(r,L===3?380:4,L===3?490:20)),s=a.slice().sort((x,y)=>x-y),med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
  return Q(`Calcule la médiane de la série : ${a.join(' ; ')}`,med,`Dans l'ordre : ${s.join(' ; ')}. ${n%2?`C'est la ${(n+1)/2}e valeur : ${med}.`:`Entre la ${n/2}e et la ${n/2+1}e valeur : (${s[n/2-1]} + ${s[n/2]}) ÷ 2 = ${dec(med)}.`}`)}},
 {id:'freq',t:'Fréquences',g(r,L){
  const N=pick(r,[20,25,40,50]);let k;do{k=ri(r,1,N-1)}while((k*100)%N);
  if(L===1)return Q(`Dans un groupe de ${N} élèves, ${k} ont un chat. Quelle est la fréquence en % ?`,k*100/N,`${fr(k,N)} × 100 = ${k*100/N} %.`);
  if(L===2){const D=pick(r,[4,5,8,10,20]);let j;do{j=ri(r,1,D-1)}while(gcd(j,D)>1&&r()<.5);return Q(`Sur ${D} lancers, on a obtenu ${j} fois « pile ». Quelle est la fréquence de « pile » (en nombre décimal) ?`,j/D,`${j} ÷ ${D} = ${dec(j/D)}.`)}
  const pc=k*100/N;return Q(`Dans un collège de ${N*10} élèves, ${pc} % viennent en bus. Combien d'élèves viennent en bus ?`,N*10*pc/100,`${N*10} × ${pc} ÷ 100 = ${N*10*pc/100}.`)}}
];
SK.probas=[
 {id:'simple',t:'Calculer une probabilité',g(r,L){
  if(L===1){const [e,k,l]=pick(r,DE);return FQ(`On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir ${e} ?`,[k,6],`Issues favorables : ${l}. Donc P = ${fr(k,6)}.`)}
  const R=ri(r,1,8),B=ri(r,1,8),J=ri(r,1,6),T=R+B+J;
  if(L===2){const [c,n]=pick(r,[['rouge',R],['bleue',B],['jaune',J]]);return FQ(`Un sac contient ${R} boules rouges, ${B} bleues et ${J} jaunes. On tire une boule au hasard. Probabilité qu'elle soit ${c} ?`,[n,T],`${T} boules en tout, dont ${n} ${c}${n>1?'s':''} : P = ${fr(n,T)}.`)}
  if(r()<.5){const [e,k]=pick(r,[['deux fois « pile »',1],['au moins un « pile »',3],['un « pile » et un « face »',2]]);return FQ(`On lance deux pièces. Probabilité d'obtenir ${e} ?`,[k,4],`4 issues : PP, PF, FP, FF. ${k} convien${k>1?'nent':'t'} : P = ${fr(k,4)}.`)}
  return FQ(`Un sac contient ${R} boules rouges, ${B} bleues et ${J} jaunes. Probabilité de tirer une boule rouge ou bleue ?`,[R+B,T],`${R} + ${B} = ${R+B} boules conviennent sur ${T} : P = ${fr(R+B,T)}.`)}},
 {id:'contraire',t:'Événement contraire',g(r,L){
  if(L===1){const b=pick(r,[5,6,8,10,12]),a=ri(r,1,b-1);return FQ(`P(A) = ${fr(a,b)}. Quelle est la probabilité de « non A » ?`,[b-a,b],`P(non A) = 1 − ${fr(a,b)} = ${fr(b-a,b)}.`)}
  if(L===2){const p=ri(r,5,95);return Q(`La probabilité qu'il pleuve demain est de ${dec(p/100)}. Quelle est la probabilité qu'il ne pleuve pas ?`,(100-p)/100,`1 − ${dec(p/100)} = ${dec((100-p)/100)}.`)}
  const R=ri(r,1,8),B=ri(r,1,8),J=ri(r,1,6),T=R+B+J;return FQ(`Un sac contient ${R} boules rouges, ${B} bleues et ${J} jaunes. Probabilité de ne pas tirer une boule rouge ?`,[T-R,T],`P(rouge) = ${fr(R,T)}, donc P(pas rouge) = 1 − ${fr(R,T)} = ${fr(T-R,T)}.`)}}
];

/* ---------- corrections en colonnes ---------- */
function colBlock(seg){
  const p=seg.split(/ (=|≈|≠) /);if(p.length<3)return`<p>${seg}</p>`;
  let h=`<div class="calc"><span class="cl">${p[0]}</span><span class="ce">${p[1]}</span><span class="cr">${p[2]}</span>`;
  for(let i=3;i<p.length;i+=2)h+=`<span class="cl"></span><span class="ce">${p[i]}</span><span class="cr">${p[i+1]}</span>`;
  return h+'</div>';
}
function fmtExplain(t){
  if(/class="(calc|pose)/.test(t))return t;
  const sents=t.split(/(?<=[.!])\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ0-9(−?√])/);let out='';
  for(let s of sents){
    s=s.replace(/\.$/,'');
    if(!/ (=|≈|≠) /.test(s)){out+=`<p>${/[!?:]$/.test(s)?s:s+'.'}</p>`;continue}
    const iEq=s.search(/ (=|≈|≠) /),ic=s.lastIndexOf(' : ',iEq);let prose='',calc=s;
    if(ic>=0){prose=s.slice(0,ic);calc=s.slice(ic+3)}
    else{const w=calc.split(' ');let k=0;while(k<w.length-1&&/^[a-zàâäéèêëîïôöùûüç'’]+$/i.test(w[k])&&(w[k].length>1&&w[k]!==w[k].toUpperCase()||/^(a|à|y)$/.test(w[k])))k++;
      if(k){prose=w.slice(0,k).join(' ');calc=w.slice(k).join(' ')}}
    if(prose)out+=`<p class="pr">${prose} :</p>`;
    const CH='(?=\\S+(?:\\s\\S+){0,5}\\s(?:=|≈)\\s)';
    calc=calc.replace(/(?:,\s*|\s+)(donc|puis|soit|alors)\s+/g,' ¤$1¤ ').replace(new RegExp(',?\\s+et\\s+'+CH,'g'),' ¤et¤ ').replace(new RegExp('\\s*[,;]\\s+'+CH,'g'),' ¤¤ ');
    calc.split(/\s*¤(\w*)¤\s*/).forEach((g,i)=>{if(i%2===1){if(g)out+=`<p class="conn">${g}</p>`;return}if(g)out+=colBlock(g)});
  }
  return out;
}
const rows=(...rs)=>`<div class="calc">${rs.map(([l,e,r])=>`<span class="cl">${l}</span><span class="ce">${e}</span><span class="cr">${r}</span>`).join('')}</div>`;

/* ---------- rédactions à trous ---------- */
let CUR=[];
function NB(a){CUR.push({k:'num',a});return`<input class="blank" data-i="${CUR.length-1}" inputmode="text" autocomplete="off" spellcheck="false" aria-label="Case ${CUR.length}">`}
function SL(opts,a,r){const o2=shuf(r,[...new Set(opts)]);CUR.push({k:'sel',a,o:o2});return`<select class="blank${opts.some(o=>o.length>16)?' wide':''}" data-i="${CUR.length-1}" aria-label="Case ${CUR.length}"><option value="">…</option>${o2.map((o,j)=>`<option value="${j}">${SAN(o)}</option>`).join('')}</select>`}
const TH_P='théorème de Pythagore',TH_RP='réciproque du théorème de Pythagore',TH_CP='contraposée du théorème de Pythagore',TH_T='théorème de Thalès',TH_RT='réciproque du théorème de Thalès',TH_CT='contraposée du théorème de Thalès';
const LETT=[['A','B','C'],['E','F','G'],['R','S','T'],['M','N','P'],['I','J','K'],['D','E','F']];
function triV(a,b,la,lb,lc,[R,P,Qv]){
  const s=Math.min(200/b,110/a),x0=52,y0=146,x1=x0+b*s,y1=y0-a*s;
  return`<svg viewBox="0 0 300 186" aria-hidden="true"><polygon points="${x0},${y0} ${x1},${y0} ${x0},${y1}" fill="var(--hl)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M${x0} ${y0-14}h14v14" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <g font-family="Inter,sans-serif" font-weight="800" font-size="17" fill="var(--ink)"><text x="${x0-16}" y="${y0+18}">${R}</text><text x="${x0-16}" y="${y1+4}">${P}</text><text x="${x1+4}" y="${y0+18}">${Qv}</text></g>
  <g font-family="Inter,sans-serif" font-weight="800" font-size="18" fill="var(--pen)"><text x="${x0-10}" y="${(y0+y1)/2+6}" text-anchor="end">${la}</text><text x="${(x0+x1)/2}" y="${y0+24}" text-anchor="middle">${lb}</text><text x="${(x0+x1)/2+14}" y="${(y0+y1)/2-6}">${lc}</text></g></svg>`;
}
function clozeHyp(r){CUR=[];
  const [a,b,c]=pick(r,TRI1),[R,P,Qv]=shuf(r,pick(r,LETT)),T=R+P+Qv,H=P+Qv;
  return{type:'cloze',blanks:CUR,text:`Le triangle ${T} est rectangle en ${R}, avec ${R}${P} = ${a} cm et ${R}${Qv} = ${b} cm. Complète la rédaction pour calculer ${H}.`,visual:triV(a,b,a,b,'?',[R,P,Qv]),
   lines:[['On sait que : le triangle ',T,' est rectangle en ',R,', avec ',`${R}${P} = `,NB(a),' cm et ',`${R}${Qv} = `,NB(b),' cm.'],
    ['Or, d\'après le ',SL([TH_P,TH_T,TH_RP],TH_P,r)],
    [`${H}² = ${R}${P}² + ${R}${Qv}²`],[`${H}² = `,NB(a),'² + ',NB(b),'²'],[`${H}² = `,NB(a*a),' + ',NB(b*b)],[`${H}² = `,NB(c*c)],[`${H} = √`,NB(c*c)],
    [`Donc : le segment [${H}] mesure `,NB(c),' cm.']],
   explain:rows([`${H}²`,'=',`${R}${P}² + ${R}${Qv}²`],['','=',`${a}² + ${b}²`],['','=',`${a*a} + ${b*b}`],['','=',`${c*c}`])+rows([H,'=',`√${c*c}`],['','=',`${c}`])+`<p>Donc : le segment [${H}] mesure ${c} cm.</p>`};
}
function clozeCote(r){CUR=[];
  const [a,b,c]=pick(r,TRI1),[R,P,Qv]=shuf(r,pick(r,LETT)),T=R+P+Qv,H=P+Qv,X=R+Qv;
  return{type:'cloze',blanks:CUR,text:`Le triangle ${T} est rectangle en ${R}, avec ${H} = ${c} cm et ${R}${P} = ${a} cm. Complète la rédaction pour calculer ${X}.`,visual:triV(a,b,a,'?',c,[R,P,Qv]),
   lines:[['On sait que : le triangle ',T,' est rectangle en ',R,', avec ',`${H} = `,NB(c),' cm et ',`${R}${P} = `,NB(a),' cm.'],
    ['Or, d\'après le ',SL([TH_P,TH_T,TH_RP],TH_P,r)],
    [`${H}² = ${R}${P}² + ${X}²`],['',NB(c),'² = ',NB(a),`² + ${X}²`],[`${X}² = `,NB(c*c),' − ',NB(a*a)],[`${X}² = `,NB(b*b)],[`${X} = √`,NB(b*b)],
    [`Donc : le segment [${X}] mesure `,NB(b),' cm.']],
   explain:rows([`${H}²`,'=',`${R}${P}² + ${X}²`],[`${c}²`,'=',`${a}² + ${X}²`],[`${X}²`,'=',`${c*c} − ${a*a}`],['','=',`${b*b}`])+rows([X,'=',`√${b*b}`],['','=',`${b}`])+`<p>Donc : le segment [${X}] mesure ${b} cm.</p>`};
}
function clozeRecip(r){CUR=[];
  const ok=r()<.5;let [a,b,c]=pick(r,TRI1);if(!ok)c+=a+b>c+2?pick(r,[1,2]):1;
  const [Z,X,Y]=shuf(r,pick(r,LETT)),T=X+Y+Z,big=X+Y,s1=Y+Z,s2=X+Z,sum=a*a+b*b;
  return{type:'cloze',blanks:CUR,visual:triG(a,b,c,0,0,v=>v+' cm'),text:`${T} est un triangle tel que ${big} = ${c} cm, ${s1} = ${a} cm et ${s2} = ${b} cm. Est-il rectangle ? Complète la rédaction.`,
   lines:[[`On sait que : dans le triangle ${T}, ${big} = `,NB(c),` cm, ${s1} = `,NB(a),` cm et ${s2} = `,NB(b),' cm. Son plus grand côté est ',SL([`[${big}]`,`[${s1}]`,`[${s2}]`],`[${big}]`,r),'.'],
    [`${big}² = `,NB(c*c)],[`${s1}² + ${s2}² = `,NB(a*a),' + ',NB(b*b),' = ',NB(sum)],
    [`On remarque que ${big}² `,SL(['=','≠'],ok?'=':'≠',r),` ${s1}² + ${s2}².`],
    ['Or, d\'après la ',SL([TH_RP,TH_CP,TH_T],ok?TH_RP:TH_CP,r)],
    [`Donc : le triangle ${T} `,SL([`est rectangle en ${Z}`,`est rectangle en ${X}`,'n\'est pas rectangle'],ok?`est rectangle en ${Z}`:'n\'est pas rectangle',r),'.']],
   explain:rows([`${big}²`,'=',`${c}²`],['','=',`${c*c}`])+rows([`${s1}² + ${s2}²`,'=',`${a}² + ${b}²`],['','=',`${a*a} + ${b*b}`],['','=',`${sum}`])+`<p>${ok?`Égalité : d'après la réciproque, ${T} est rectangle en ${Z} (le sommet en face du plus grand côté).`:`Pas d'égalité : d'après la contraposée, ${T} n'est pas rectangle.`}</p>`};
}
function clozeThales(r){CUR=[];
  const k=ri(r,2,4),AD=ri(r,2,6),AC=AD*k,AE=ri(r,2,7),AB=AE*k;
  return{type:'cloze',blanks:CUR,text:`Les points A, E, B sont alignés dans cet ordre et les points A, D, C sont alignés dans le même ordre. Les droites (ED) et (BC) sont parallèles. AE = ${AE} cm, AD = ${AD} cm et AC = ${AC} cm. Complète la rédaction pour calculer AB.`,visual:thSvgL({AE:AE+' cm',AD:AD+' cm',AC:AC+' cm',AB:'?'}),
   lines:[['<b>On sait que :</b>'],
    ['Les points A, E, B sont alignés dans ',SL(['cet ordre','le désordre','un autre ordre'],'cet ordre',r),' et les points A, D, C sont alignés dans ',SL(['le même ordre','un autre ordre','le désordre'],'le même ordre',r),'.'],
    ['Les droites (ED) et (BC) sont ',SL(['parallèles','perpendiculaires','sécantes'],'parallèles',r),'.'],
    ['AE = ',NB(AE),' cm, AD = ',NB(AD),' cm et AC = ',NB(AC),' cm.'],
    ['<b>Or :</b>'],
    ['D\'après le ',SL([TH_T,TH_P,TH_RT],TH_T,r),', on a l\'égalité suivante :'],
    [fr('AE','AB'),' = ',fr('AD','AC'),' = ',fr('ED','BC')],
    [fr(NB(AE),'AB'),' = ',fr(NB(AD),NB(AC)),' = ',fr('ED','BC')],
    ['AB = ',fr('AE × AC','AD'),' = ',fr(`${NB(AE)} × ${NB(AC)}`,NB(AD))],
    ['AB = ',NB(AB)],
    ['<b>Donc :</b>'],
    ['La longueur du segment [AB] est de ',NB(AB),' cm.']],
   explain:`<p>On recopie les données : les points alignés (dans cet ordre, puis dans le même ordre), les droites parallèles et les longueurs connues.</p><p>D'après le théorème de Thalès, on écrit d'abord l'égalité avec les lettres, puis on remplace par les nombres.</p>`+rows([fr('AE','AB'),'=',fr('AD','AC')],[fr(AE,'AB'),'=',fr(AD,AC)])+rows(['AB','=',fr(`${AE} × ${AC}`,AD)],['','=',`${AB}`])+`<p>Donc : la longueur du segment [AB] est de ${AB} cm.</p>`};
}
function clozeThRecip(r){CUR=[];
  const k=ri(r,2,4),AD=ri(r,2,5),AC=AD*k,AE=ri(r,2,6),ok=r()<.5,AB=AE*k+(ok?0:pick(r,[-1,1]));
  const P=ok?'sont parallèles':'ne sont pas parallèles';
  return{type:'cloze',blanks:CUR,text:`Les points A, E, B sont alignés dans cet ordre et les points A, D, C sont alignés dans le même ordre. AE = ${AE} cm, AB = ${AB} cm, AD = ${AD} cm et AC = ${AC} cm. Les droites (ED) et (BC) sont-elles parallèles ? Complète la rédaction.`,visual:thSvgL({AE:AE+' cm',AB:AB+' cm',AD:AD+' cm',AC:AC+' cm'}),
   lines:[['<b>On sait que :</b>'],
    ['Les points A, E, B sont alignés dans ',SL(['cet ordre','le désordre','un autre ordre'],'cet ordre',r),' et les points A, D, C sont alignés dans ',SL(['le même ordre','un autre ordre','le désordre'],'le même ordre',r),'.'],
    ['AE = ',NB(AE),' cm, AB = ',NB(AB),' cm, AD = ',NB(AD),' cm et AC = ',NB(AC),' cm.'],
    ['On calcule d\'une part : ',fr('AE','AB'),' = ',fr(NB(AE),NB(AB)),', et d\'autre part : ',fr('AD','AC'),' = ',fr(NB(AD),NB(AC)),'.'],
    ['Produits en croix : AE × AC = ',NB(AE*AC),' et AB × AD = ',NB(AB*AD),'.'],
    ['On remarque que ',fr('AE','AB'),' ',SL(['=','≠'],ok?'=':'≠',r),' ',fr('AD','AC'),'.'],
    ['<b>Or :</b>'],
    ['D\'après la ',SL([TH_RT,TH_CT,TH_RP],ok?TH_RT:TH_CT,r),'.'],
    ['<b>Donc :</b>'],
    ['Les droites (ED) et (BC) ',SL(['sont parallèles','ne sont pas parallèles'],P,r),'.']],
   explain:rows(['AE × AC','=',`${AE} × ${AC}`],['','=',`${AE*AC}`])+rows(['AB × AD','=',`${AB} × ${AD}`],['','=',`${AB*AD}`])+`<p>${ok?'Les produits sont égaux : d\'après la réciproque du théorème de Thalès, les droites (ED) et (BC) sont parallèles.':'Les produits sont différents : d\'après la contraposée du théorème de Thalès, les droites (ED) et (BC) ne sont pas parallèles.'}</p>`};
}
function clozeAngles(r){CUR=[];
  let v;do{v=ri(r,25,155)}while(v===90);const k=pick(r,['alt','cor']),nm=k==='alt'?'alternes-internes':'correspondants';
  return{type:'cloze',blanks:CUR,text:`(d) et (d′) sont parallèles. Complète la rédaction pour trouver l'angle marqué « ? ».`,visual:angSvg(k,v),
   lines:[['On sait que : (d) // (d′) et l\'angle vert mesure ',`${v}°.`],
    ['Les deux angles marqués sont ',SL(['alternes-internes','correspondants','opposés par le sommet'],nm,r),'.'],
    [`Or : si deux droites parallèles sont coupées par une sécante, alors les angles ${nm} sont `,SL(['égaux','supplémentaires','complémentaires'],'égaux',r),'.'],
    ['Donc : l\'angle « ? » mesure ',NB(v),'°.']],
   explain:`<p>Les angles sont ${nm} et les droites sont parallèles, donc ils sont égaux : ${v}°.</p>`};
}
function clozeEq(r){CUR=[];
  let a,c,b,x0;do{a=ri(r,3,9);c=ri(r,1,a-1);b=ri(r,1,12);x0=ri(r,1,9)}while(false);const d=a*x0+b-c*x0;
  return{type:'cloze',blanks:CUR,text:`Résous ${lin(a,b)} = ${lin(c,d)} en complétant les étapes.`,
   lines:[['Étape 1 : on regroupe les x dans le même membre (on enlève ',`${lin(c,0)}`,' des deux côtés).'],
    ['',NB(a-c),`x + ${b} = ${d}`],
    [`Étape 2 : on isole x (on enlève ${b}, puis on divise).`],
    ['',NB(a-c),'x = ',NB(d-b)],['x = ',NB(d-b),' ÷ ',NB(a-c)],
    ['Étape 3 : la solution est x = ',NB(x0),'.']],
   explain:rows([lin(a,b),'=',lin(c,d)],[`${lin(a-c,0)} + ${b}`,'=',`${d}`],[lin(a-c,0),'=',`${d} − ${b}`],[lin(a-c,0),'=',`${d-b}`],['x','=',`${d-b} ÷ ${a-c}`],['x','=',`${x0}`])};
}
function wrapBronze(sk,f){const g=sk.g;sk.g0=g;sk.g=function(r,L){return L===1?f(r):g.call(this,r,L)}}
wrapBronze(SK.pythagore[0],clozeHyp);wrapBronze(SK.pythagore[1],clozeCote);wrapBronze(SK.pythagore[2],clozeRecip);
wrapBronze(SK.thales[0],clozeThales);wrapBronze(SK.thales[1],clozeThRecip);
wrapBronze(SK.angles[0],clozeAngles);wrapBronze(SK.equations[1],clozeEq);

/* ---------- développement en couleurs ---------- */
function devQ(r,L){
  const k=L===1?ri(r,2,7):pick(r,[-2,-3,-4,-5,-6,-1]),b=L===1?ri(r,1,9):nz(r,-9,9),C=lin(k,k*b);
  const kS=k===-1?M:n2s(k);
  const text=`Développe : <span class="dv"><span class="k" data-dv="k">${kS}</span>(<span class="t1" data-dv="a">x</span> ${b<0?M:'+'} <span class="t2" data-dv="b">${Math.abs(b)}</span>)</span>`;
  return{text,type:'choice',choices:mcq(r,C,[lin(k,b),lin(k,-k*b),lin(1,k*b),lin(k+1,k*b)]),answer:C,display:C,after:dvArrows,
    explain:`<p>On distribue <b class="ck">${n2s(k)}</b> sur chaque terme de la parenthèse :</p>`+rows([`<span class="ck">${kS}</span>(x ${b<0?M:'+'} ${Math.abs(b)})`,'=',`<span class="c1"><b class="ck">${k<0?rel(k):k}</b> × x</span> + <span class="c2"><b class="ck">${k<0?rel(k):k}</b> × ${b<0?rel(b):b}</span>`],['','=',`<span class="c1">${lin(k,0)}</span> ${k*b<0?M:'+'} <span class="c2">${Math.abs(k*b)}</span>`])};
}
function dvArrows(host){
  const box=host.querySelector('.dv');if(!box)return;
  const draw=()=>{box.querySelectorAll('svg').forEach(s=>s.remove());const B=box.getBoundingClientRect(),c=e=>{const R=box.querySelector(`[data-dv="${e}"]`).getBoundingClientRect();return R.left-B.left+R.width/2};
    const k=c('k'),a=c('a'),b=c('b'),H=box.offsetHeight;
    const arc=(x1,x2,h,col)=>`<path d="M${x1+3} 32 C${x1+3} ${32-h} ${x2} ${32-h} ${x2} 30" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" marker-end="url(#ah${col.slice(1)})"/>`;
    box.insertAdjacentHTML('afterbegin',`<svg class="dv-svg" width="${B.width}" height="34" style="overflow:visible" aria-hidden="true"><defs>${['var(--green)','var(--c5)'].map(col=>`<marker id="ah${col.slice(1)}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`).join('')}</defs>${arc(k,a,16,'var(--green)')}${arc(k,b,30,'var(--c5)')}</svg>`)};
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(draw));
}
{const d=SK.litteral[2],g=d.g;d.g=function(r,L){if(L<3)return devQ(r,L);const q=g.call(this,r,L);
  const m=q.text.match(/^Développe : \((.+)\)\((.+)\)$/);if(m){const [a,b]=[m[1],m[2]].map(s=>{const t=s.split(/ ([+−]) /);return{x:t[0],s:t[1],n:t[2]}});
    q.explain=`<p>Double distributivité : chaque terme de la 1re parenthèse multiplie chaque terme de la 2de.</p>`+rows([`(${m[1]})(${m[2]})`,'=',`<span class="c1">x × x</span> + <span class="c2">x × ${a.s===M?'':''}${rel(b.s===M?-b.n:+b.n)}</span> + <span class="c3">${rel(a.s===M?-a.n:+a.n)} × x</span> + <span class="c4">${rel(a.s===M?-a.n:+a.n)} × ${rel(b.s===M?-b.n:+b.n)}</span>`],['','=',q.answer])}
  return q}}

/* ---------- palier Diamant (niveau brevet, 5/5 exigé) ---------- */
function quadG(A,B,C){let s=A===1?'x²':A===-1?M+'x²':n2s(A)+'x²';if(B)s+=(B<0?' − ':' + ')+(Math.abs(B)===1?'':Math.abs(B))+'x';if(C)s+=(C<0?' − ':' + ')+Math.abs(C);return s}
const sup=n=>`<sup>${n2s(n)}</sup>`;
const D4={
'relatifs4/mult'(r){let a,p,d;do{a=[nz(r,-6,6),nz(r,-5,5),nz(r,-4,4),nz(r,-3,3)];p=a.reduce((s,v)=>s*v,1);const ds=[];for(let i=2;i<=Math.abs(p);i++)if(p%i===0)ds.push(i);d=ds.length?pick(r,ds)*(r()<.5?-1:1):0}while(!d);
  return Q(`${a.map(rel).join(' × ')} ÷ ${rel(d)} = ?`,p/d,`${sgnTxt(a.filter(v=>v<0).length+(d<0))}. Puis ${a.map(Math.abs).join(' × ')} = ${Math.abs(p)} et ${Math.abs(p)} ÷ ${Math.abs(d)} = ${Math.abs(p/d)}.`)},
'relatifs4/ecrit'(r){const a=Array.from({length:5},()=>nz(r,-40,40));let txt=n2s(a[0]),v=a[0],simp=n2s(a[0]);for(let i=1;i<5;i++){const op=r()<.5?'+':M,s=op==='+'?a[i]:-a[i];txt+=` ${op} ${rel(a[i])}`;v+=s;simp+=` ${s<0?M:'+'} ${Math.abs(s)}`}
  return Q(`${txt} = ?`,v,`On retire les parenthèses : ${simp} = ${n2s(v)}. Astuce : regroupe les positifs d'un côté, les négatifs de l'autre.`)},
'relatifs4/prio'(r){const e=nz(r,-4,4),k=nz(r,-5,5),d=nz(r,-9,9),c=e*k+d,b=nz(r,-6,6),a=nz(r,-20,20),v=a-b*k;
  return Q(`${n2s(a)} − ${rel(b)} × (${n2s(c)} − ${rel(d)}) ÷ ${rel(e)} = ?`,v,`Parenthèses : ${n2s(c)} − ${rel(d)} = ${n2s(e*k)}. Puis ${rel(b)} × ${rel(e*k)} = ${n2s(b*e*k)} et ${n2s(b*e*k)} ÷ ${rel(e)} = ${n2s(b*k)}. Enfin ${n2s(a)} − ${rel(b*k)} = ${n2s(v)}.`)},
'relatifs4/pb'(r){let t,m;do{t=Array.from({length:4},()=>ri(r,-12,8));m=ri(r,-6,4)}while(Math.abs(5*m-t.reduce((s,x)=>s+x,0))>12);t.push(5*m-t.reduce((s,x)=>s+x,0));t=shuf(r,t);
  return Q(`Températures relevées à 7 h pendant 5 jours (en °C) : ${t.map(n2s).join(' ; ')}. Calcule la température moyenne.`,m,`Somme : ${t.map(n2s).join(' + ')} = ${n2s(5*m)}. Puis ${n2s(5*m)} ÷ 5 = ${n2s(m)}.`)},
'fractions4/add'(r){const D=pick(r,[12,24,30,36]),ds=[];for(let i=2;i<D;i++)if(D%i===0)ds.push(i);const b=pick(r,ds),d=pick(r,ds),f=pick(r,ds),a=ri(r,1,b),c=ri(r,1,d),e=ri(r,1,f),n=a*D/b+c*D/d-e*D/f;
  return FQ(`${fr(a,b)} + ${fr(c,d)} − ${fr(e,f)} = ?`,[n,D],`Dénominateur commun ${D} : ${fr(a*D/b,D)} + ${fr(c*D/d,D)} − ${fr(e*D/f,D)} = ${fx(n,D)}${gcd(n,D)>1?` = ${fsimpH(n,D)}`:''}.`)},
'fractions4/mult'(r){const f=[0,1,2].map(()=>[nz(r,-9,9),ri(r,2,9)]),n=f.reduce((s,x)=>s*x[0],1),d=f.reduce((s,x)=>s*x[1],1);
  return FQ(`${f.map(([a,b])=>fx(a,b)).join(' × ')} = ?`,[n,d],`Règle des signes, puis on multiplie (en simplifiant avant si possible) : ${fx(n,d)}${gcd(n,d)>1?` = ${fsimpH(n,d)}`:''}.`)},
'fractions4/div'(r){const b=ri(r,2,6),d=ri(r,2,6),a=ri(r,1,7),c=ri(r,1,7),e=ri(r,1,7),f=ri(r,2,7),sn=a*d+c*b,sd=b*d,n=sn*f,D=sd*e;
  return FQ(`(${fr(a,b)} + ${fr(c,d)}) ÷ ${fr(e,f)} = ?`,[n,D],`Parenthèses : ${fr(a,b)} + ${fr(c,d)} = ${fr(sn,sd)}. Puis ${fr(sn,sd)} × ${fr(f,e)} = ${fr(n,D)}${gcd(n,D)>1?` = ${fsimpH(n,D)}`:''}.`)},
'puissances/calc'(r){const a=ri(r,2,4),b=ri(r,2,5),c=ri(r,2,9),v=-(a**3)+b*b-1;
  return Q(`Calcule (${M}${a})³ + ${b}² − ${c}${sup(0)}`,v,`(${M}${a})³ = ${n2s(-(a**3))} ; ${b}² = ${b*b} ; ${c}${sup(0)} = 1. Donc ${n2s(-(a**3))} + ${b*b} − 1 = ${n2s(v)}.`)},
'puissances/regles'(r){const b=ri(r,2,9),m=ri(r,2,4),n=ri(r,2,3),p=ri(r,-3,4),q=ri(r,2,9),v=m*n+p-q;
  return Q(`${fr(`(${b}${sup(m)})${sup(n)} × ${b}${sup(p)}`,`${b}${sup(q)}`)} = ${b}<sup>?</sup>`,v,`(${b}${sup(m)})${sup(n)} = ${b}${sup(m*n)}. En haut : ${m*n} + ${rel(p)} = ${m*n+p}. Puis ${m*n+p} − ${q} = ${n2s(v)}.`)},
'puissances/sci'(r){let a,c;do{a=ri(r,2,9);c=ri(r,2,9)}while(a*c<10||(a*c)%10===0&&false);const p=ri(r,-4,6),q=ri(r,-3,7),m=a*c/10;
  return Q(`(${a} × 10${sup(p)}) × (${c} × 10${sup(q)}) en écriture scientifique : ${dec(m)} × 10<sup>?</sup>`,p+q+1,`${a} × ${c} = ${a*c} et ${n2s(p)} + ${rel(q)} = ${n2s(p+q)}. Mais ${a*c} n'a pas un seul chiffre avant la virgule : ${a*c} = ${dec(m)} × 10, donc l'exposant devient ${n2s(p+q+1)}.`)},
'arith4/premier'(r){const C=[221,247,253,299,319,323,341,361,377,391,403,437,451,473,493],P=[211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397];
  const n=r()<.5?pick(r,P):pick(r,C),p=isPrime(n),d=spd(n);
  return YN(`Le nombre ${n} est-il premier ?`,p,p?`On teste 2, 3, 5, 7, 11, 13, 17, 19 : aucun ne divise ${n}, et 23² = 529 dépasse ${n}. Donc ${n} est premier.`:`${n} = ${d} × ${n/d} : il n'est pas premier. Le piège : aucun petit diviseur comme 2, 3 ou 5.`)},
'arith4/decomp'(r){let n,f;do{n=ri(r,400,2000);f=factors(n)}while(f.length<4||Math.max(...f)>50);
  const c=fmtF(f),ds=[[f[0]*f[1],...f.slice(2)].join(' × '),fmtF([...f,f[0]]),fmtF([...f.slice(0,-1),f[f.length-1]+2].filter(x=>x>1)),fmtF(f.slice(1))];
  return CH(`Quelle est la décomposition de ${n} en produit de facteurs premiers ?`,mcq(r,c,ds),c,`On divise par 2, puis 3, puis 5… : ${n} = ${f.join(' × ')} = ${c}.`)},
'arith4/irred'(r){let a,b;do{b=ri(r,5,19);a=ri(r,2,b-1)}while(gcd(a,b)!==1);const k=pick(r,[12,18,24,36,45,28]);
  return FQ(`Rends irréductible ${fr(a*k,b*k)}`,[a,b],`On décompose : ${a*k} = ${fmtF(factors(a*k))} et ${b*k} = ${fmtF(factors(b*k))}. Facteurs communs : ${k}. Donc ${fr(a,b)}.`,{irreducible:true})},
'litteral/calc'(r){const A=nz(r,-4,4),B=nz(r,-6,6),C=nz(r,-9,9),v=ri(r,-4,-1),ans=A*v*v+B*v+C;
  return Q(`Calcule ${quadG(A,B,C)} pour x = ${n2s(v)}`,ans,`x² = ${rel(v)}² = ${v*v}. Donc ${n2s(A)} × ${v*v} + ${rel(B)} × ${rel(v)} ${C<0?M:'+'} ${Math.abs(C)} = ${n2s(A*v*v)} + ${rel(B*v)} ${C<0?M:'+'} ${Math.abs(C)} = ${n2s(ans)}.`)},
'litteral/reduire'(r){let a,b,c,d,e,f;do{a=ri(r,2,9);b=nz(r,-9,9);c=nz(r,-9,9);d=nz(r,-9,9);e=nz(r,-9,9);f=nz(r,-9,9)}while(a-c+e===0||b-d+f===0||c===0);
  const C=lin(a-c+e,b-d+f);return CH(`Réduis : (${lin(a,b)}) − (${lin(c,d)}) + (${lin(e,f)})`,mcq(r,C,[lin(a+c+e,b+d+f),lin(a-c+e,b+d+f),lin(a-c-e,b-d-f),lin(a-c+e,b-d-f)]),C,`Le − change les signes de la 2e parenthèse : x : ${a} − ${rel(c)} + ${rel(e)} = ${n2s(a-c+e)} ; nombres : ${n2s(b)} − ${rel(d)} + ${rel(f)} = ${n2s(b-d+f)}.`)},
'litteral/dev'(r){let a,b,c,d;do{a=ri(r,2,5);b=nz(r,-7,7);c=ri(r,1,5);d=nz(r,-7,7)}while(a*d+b*c===0);const C=quadG(a*c,a*d+b*c,b*d);
  return CH(`Développe et réduis : (${lin(a,b)})(${lin(c,d)})`,mcq(r,C,[quadG(a*c,0,b*d),quadG(a*c,a*d+b*c,b+d),quadG(a+c,a*d+b*c,b*d),quadG(a*c,a*d-b*c,b*d)]),C,`${lin(a,0)} × ${lin(c,0)} = ${quadG(a*c,0,0)} ; ${lin(a,0)} × ${rel(d)} = ${lin(a*d,0)} ; ${n2s(b)} × ${lin(c,0)} = ${lin(b*c,0)} ; ${n2s(b)} × ${rel(d)} = ${n2s(b*d)}. Total : ${C}.`)},
'equations/test'(r){const ok=r()<.5,v=nz(r,-4,4),A=ri(r,2,3),B=nz(r,-6,6),c=nz(r,-5,5),d=A*v*v+B-c*v+(ok?0:pick(r,[-2,2]));
  return YN(`Le nombre ${n2s(v)} est-il solution de ${quadG(A,0,B)} = ${lin(c,d)} ?`,ok,`À gauche : ${A} × ${rel(v)}² ${B<0?M:'+'} ${Math.abs(B)} = ${n2s(A*v*v+B)}. À droite : ${n2s(c*v+d)}. ${ok?'Égal : c\'est une solution.':'Différent : ce n\'est pas une solution.'}`)},
'equations/resoudre'(r){const x0=ri(r,-8,8);let a,c;do{a=ri(r,2,6);c=nz(r,-5,5)}while(a===c);const b=nz(r,-6,6),d=a*(x0+b)-c*x0;
  return Q(`Résous : ${a}(${lin(1,b)}) = ${lin(c,d)}`,x0,`On développe : ${lin(a,a*b)} = ${lin(c,d)}. Puis ${lin(a-c,0)} = ${n2s(d)} − ${rel(a*b)} = ${n2s(d-a*b)}, donc x = ${n2s(x0)}.`)},
'equations/pb'(r){const p2=ri(r,2,6),g=ri(r,1,4),p1=p2+g,n0=ri(r,5,20),f=g*n0;
  return Q(`Formule A : ${p1} € la séance. Formule B : abonnement de ${f} € puis ${p2} € la séance. Pour combien de séances les deux formules coûtent-elles le même prix ?`,n0,`On pose ${p1}x = ${f} + ${p2}x, donc ${g===1?`x = ${f}`:`${g}x = ${f} et x = ${n0}`}. Au-delà, la formule B devient moins chère.`)},
'angles/paral'(r){const x0=ri(r,10,30);let a,c;do{a=ri(r,2,5);c=ri(r,a+1,7)}while(false);const ang=ri(r,40,140),b=ang-a*x0,d=ang-c*x0;
  return Q(`(d) // (d′). Deux angles alternes-internes mesurent (${lin(a,b)})° et (${lin(c,d)})°. Trouve x.`,x0,`Les angles sont égaux : ${lin(a,b)} = ${lin(c,d)}, donc ${c-a===1?`x = ${x0}`:`${lin(c-a,0)} = ${n2s(b-d)} et x = ${x0}`}. Chaque angle mesure ${ang}°.`)},
'angles/triangle'(r){let x,k,m;do{x=ri(r,15,40);k=ri(r,0,30);m=ri(r,0,20)}while(180-x-(2*x+k)-0<=0||true&&(6*x+k-m!==180));return null},
'pythagore/hyp'(r){const [a,b,c,d]=pick(r,[[2,3,6,7],[1,2,2,3],[2,6,9,11],[4,4,7,9],[2,10,11,15],[6,6,7,11],[3,4,12,13],[2,4,4,6]]);
  return Q(`ABC est rectangle en B avec AB = ${a} cm et BC = ${b} cm. ACD est rectangle en C avec CD = ${c} cm. Calcule AD (en cm).`,d,`Dans ABC : AC² = ${a}² + ${b}² = ${a*a+b*b}. Dans ACD : AD² = AC² + CD² = ${a*a+b*b} + ${c*c} = ${d*d}, donc AD = ${d}. Pas besoin de calculer AC lui-même !`)},
'pythagore/cote'(r){const [h,b,c]=pick(r,[[4,3,5],[12,5,13],[8,6,10],[15,8,17],[24,7,25],[12,9,15]]);
  return Q(`Un triangle isocèle a deux côtés de ${c} cm et une base de ${2*b} cm. Calcule sa hauteur (en cm).`,h,`La hauteur coupe la base en son milieu : deux triangles rectangles de côtés ${b} et ${c}. h² = ${c}² − ${b}² = ${c*c-b*b}, donc h = ${h}.`)},
'pythagore/recip'(r){const ok=r()<.5;let [a,b,c]=pick(r,[[12,35,37],[9,40,41],[11,60,61],[28,45,53],[33,56,65],[13,84,85],[36,77,85],[20,99,101]]);if(!ok)c+=pick(r,[1,2]);const s=shuf(r,[a,b,c].map(x=>x/10)),so=[a,b,c].map(x=>x/10).sort((x,y)=>x-y),sq=x=>+(x*x).toFixed(2),eq=sq(so[2])===+(sq(so[0])+sq(so[1])).toFixed(2);
  return YN(`Un triangle a des côtés de ${s.map(dec).join(' cm, ')} cm. Est-il rectangle ?`,eq,`Plus grand côté : ${dec(so[2])}. ${dec(so[2])}² = ${dec(sq(so[2]))} et ${dec(so[0])}² + ${dec(so[1])}² = ${dec(+(sq(so[0])+sq(so[1])).toFixed(2))}. ${eq?'Égal : il est rectangle.':'Pas égal : il n\'est pas rectangle.'}`)},
'thales/calc'(r){let p,q;do{p=ri(r,2,5);q=ri(r,p+1,9)}while(gcd(p,q)!==1);const u=ri(r,1,3),v=ri(r,1,4),AE=p*v,AB=q*v,AD=p*u,AC=q*u;
  return Q(`(ED) // (BC), avec E sur [AB] et D sur [AC]. AE = ${AE} cm, AD = ${AD} cm, AC = ${AC} cm. Calcule EB (en cm).`,AB-AE,`Thalès : ${fr(AE,'AB')} = ${fr(AD,AC)}, donc AB = ${AE} × ${AC} ÷ ${AD} = ${AB}. Puis EB = AB − AE = ${AB} − ${AE} = ${AB-AE}.`,{visual:thSvgL({AE:AE+' cm',AD:AD+' cm',AC:AC+' cm'})})},
'thales/recip'(r){let p,q;do{p=ri(r,2,5);q=ri(r,p+1,9)}while(gcd(p,q)!==1);const u=ri(r,2,4),v=ri(r,2,5),ok=r()<.5,AE=p*v,AB=q*v+(ok?0:1),AD=p*u,AC=q*u;
  return YN(`Les droites (BE) et (CD) se coupent en A (configuration « papillon »), points alignés dans le même ordre. AE = ${dec(AE/10)} m, AB = ${dec(AB/10)} m, AD = ${dec(AD/10)} m, AC = ${dec(AC/10)} m. (BC) et (DE) sont-elles parallèles ?`,ok,`On compare avec le produit en croix (en dixièmes) : ${AE} × ${AC} = ${AE*AC} et ${AB} × ${AD} = ${AB*AD}. ${ok?'Égal : les droites sont parallèles.':'Différent : elles ne sont pas parallèles.'}`)},
'thales/pb'(r){const h=pick(r,[1.5,2,1.2]),a=pick(r,[2,3,4]),k=ri(r,2,6),D=a*k,H=+(h*k).toFixed(2);
  return Q(`Le bout de l'ombre d'un arbre et celui d'un bâton de ${dec(h)} m coïncident. Le bâton est à ${a} m de ce point, l'arbre à ${D} m. Quelle est la hauteur de l'arbre (en m) ?`,H,`Configuration de Thalès : ${fr('H',dec(h))} = ${fr(D,a)}, donc H = ${dec(h)} × ${D} ÷ ${a} = ${dec(H)} m.`)},
'transfo/reco'(r){const [q,a,e]=pick(r,[['Deux symétries axiales successives d\'axes parallèles équivalent à une…','Translation','Le motif « avance » de deux fois l\'écart entre les axes.'],['Deux symétries axiales successives d\'axes perpendiculaires équivalent à une…','Symétrie centrale','Le centre est le point d\'intersection des axes.'],['Deux symétries centrales successives équivalent à une…','Translation','Le vecteur vaut deux fois celui qui va du 1er centre au 2nd.'],['Deux rotations de même centre, de 30° puis 60°, équivalent à une…','Rotation','Une rotation de 90° de même centre.']]);return CH(q,TR,a,e)},
'transfo/prop'(r){const n=pick(r,[5,8,9,10,12,15,18,20,24,36]);return Q(`Une rosace est construite par rotations successives de ${360/n}° autour de son centre. Combien a-t-elle de motifs ?`,n,`360 ÷ ${360/n} = ${n} motifs.`)},
'volumes/elements'(r){const n=ri(r,5,14),w=pick(r,[['sommets','arêtes',n+1,2*n],['faces','arêtes',n+1,2*n],['arêtes','sommets',2*n,n+1]]);
  return Q(`Une pyramide a ${w[2]} ${w[0]}. Combien a-t-elle ${w[1]==='arêtes'?'d\'':'de '}${w[1]} ?`,w[3],`Base à n côtés : n + 1 sommets, n + 1 faces, 2n arêtes. Ici n = ${n}, donc ${w[3]} ${w[1]}.`)},
'volumes/pyr'(r){const c=pick(r,[10,20,30,15,25]),h=3*ri(r,3,10),V=c*c*h/3;
  return Q(`Une pyramide à base carrée de côté ${c} cm a une hauteur de ${h} cm. Quel est son volume en litres ?`,V/1000,`V = ${c} × ${c} × ${h} ÷ 3 = ${V} cm³. Or 1 L = 1 000 cm³, donc ${dec(V/1000)} L.`)},
'volumes/cone'(r){const R=ri(r,2,6),h=ri(r,4,15),V=Math.round(Math.PI*R*R*h/3),hh=r1(3*V/(Math.PI*R*R));
  return Q(`Un cône de rayon ${R} cm a un volume de ${V} cm³. Calcule sa hauteur, arrondie au dixième (en cm).`,hh,`V = π × r² × h ÷ 3, donc h = 3 × V ÷ (π × r²) = 3 × ${V} ÷ (π × ${R*R}) ≈ ${dec(hh)}.`)},
'proportionnalite/tableau'(r){const v=pick(r,[12,15,18,20,24,30]),t=pick(r,[10,15,20,25,30,40,45,50]),d=v*t/60;if(!Number.isInteger(d*10))return D4['proportionnalite/tableau'](r);
  return Q(`Un cycliste roule à ${v} km/h. Combien de minutes lui faut-il pour parcourir ${dec(d)} km ?`,t,`En 1 min il fait ${v} ÷ 60 km. t = ${dec(d)} ÷ ${v} h = ${dec(d)} × 60 ÷ ${v} min = ${t} min.`)},
'proportionnalite/pct'(r){const [a,b]=pick(r,[[20,20],[10,10],[50,50],[25,20],[20,25],[10,20],[30,10],[40,25]]),up=r()<.5,k1=up?1+a/100:1-a/100,k2=up?1-b/100:1+b/100,g=+((k1*k2-1)*100).toFixed(2);
  return Q(`Un prix ${up?'augmente':'baisse'} de ${a} %, puis ${up?'baisse':'augmente'} de ${b} %. De combien de % a-t-il varié au total ? (négatif si c'est une baisse)`,g,`On multiplie les coefficients : ${dec(k1)} × ${dec(k2)} = ${dec(+(k1*k2).toFixed(4))}. Variation : ${n2s(g)} %. Attention : on ne peut pas juste additionner les pourcentages !`)},
'proportionnalite/durees'(r){const v=18*ri(r,1,7);return Q(`Convertis ${v} km/h en m/s.`,v/3.6,`1 km/h = 1 000 m pour 3 600 s : on divise par 3,6. ${v} ÷ 3,6 = ${dec(v/3.6)} m/s.`)},
'stats/moy'(r){let n,c,T,S2;do{n=[ri(r,6,19),ri(r,6,19),ri(r,6,19)];c=shuf(r,[1,2,3]);T=c.reduce((s,x)=>s+x,0);S2=n.reduce((s,x,i)=>s+x*c[i],0)}while(S2%T!==0&&(S2*10)%T!==0||(S2*100)%T!==0&&false);const m=+(S2/T).toFixed(2);if(!Number.isInteger(m*100))return D4['stats/moy'](r);
  return Q(`Notes : ${n.map((x,i)=>`${x} (coefficient ${c[i]})`).join(', ')}. Calcule la moyenne pondérée.`,m,`(${n.map((x,i)=>`${x} × ${c[i]}`).join(' + ')}) ÷ ${T} = ${S2} ÷ ${T} = ${dec(m)}.`)},
'stats/med'(r){const vals=shuf(r,[8,9,10,11,12,13,14,15,16]).slice(0,4).sort((a,b)=>a-b),ef=vals.map(()=>ri(r,1,6)),N=ef.reduce((s,x)=>s+x,0),list=[];vals.forEach((v,i)=>{for(let j=0;j<ef[i];j++)list.push(v)});const med=N%2?list[(N-1)/2]:(list[N/2-1]+list[N/2])/2;
  return Q(`Notes d'une classe : ${vals.map((v,i)=>`${v} (${ef[i]} élève${ef[i]>1?'s':''})`).join(', ')}. Quelle est la médiane ?`,med,`Effectif total : ${N}. ${N%2?`La médiane est la ${(N+1)/2}e valeur : ${med}.`:`Entre la ${N/2}e et la ${N/2+1}e valeur : (${list[N/2-1]} + ${list[N/2]}) ÷ 2 = ${dec(med)}.`} On compte les effectifs cumulés pour la trouver.`)},
'stats/freq'(r){const N=pick(r,[27,29,31,33,37]),k=ri(r,2,N-2),v=Math.round(k*100/N);
  return Q(`Dans une classe de ${N} élèves, ${k} pratiquent un sport en club. Quelle est la fréquence en %, arrondie à l'unité ?`,v,`${k} ÷ ${N} × 100 ≈ ${dec(r1(k*100/N))}, soit environ ${v} %.`)},
'probas/simple'(r){const s=ri(r,2,12),k=6-Math.abs(7-s);return FQ(`On lance deux dés équilibrés à 6 faces et on additionne les résultats. Probabilité d'obtenir une somme de ${s} ?`,[k,36],`Il y a 6 × 6 = 36 issues. ${k} donne${k>1?'nt':''} une somme de ${s}. Donc P = ${fr(k,36)}.`)},
'probas/contraire'(r){let R,T,k,x;do{R=ri(r,2,6);T=R+ri(r,3,10);k=ri(r,3,6);x=k*R-T}while(x<=0);
  return Q(`Un sac contient ${R} boules rouges et ${T-R} boules bleues. Combien de boules bleues faut-il ajouter pour que la probabilité de tirer une rouge soit ${fr(1,k)} ?`,x,`Il faut ${k} fois plus de boules que de rouges : ${k} × ${R} = ${k*R} boules au total. On en a ${T}, donc ${k*R} − ${T} = ${x} à ajouter.`)}
};
D4['angles/triangle']=function(r){const x=ri(r,26,34),diff=180-6*x,m=ri(r,Math.max(0,-diff),20),k=m+diff;
  return Q(`Dans un triangle ABC : Â = x, B̂ = 2x${k?' + '+k:''} et Ĉ = 3x − ${m} (en degrés). Trouve x.`,x,`x + 2x + ${k} + 3x − ${m} = 180, donc 6x ${k-m<0?M:'+'} ${Math.abs(k-m)} = 180 et x = ${x}. Vérifie : ${x} + ${2*x+k} + ${3*x-m} = 180.`)};



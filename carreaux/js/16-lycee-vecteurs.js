/* ======== LYCÉE : vecteurs en 2 chapitres + exercices complets ======== */
const V=s=>`<span class="vec">${s}</span>`;
const NBt=a=>NB(a).replace('inputmode="decimal"','inputmode="text"');
const lc=(a,x,b,y)=>{const t=(c,n,first)=>{const k=Math.abs(c)===1?'':NT(Math.abs(c));return first?(c<0?M:'')+k+V(n):(c<0?' − ':' + ')+k+V(n)};return t(a,x,true)+(b?t(b,y,false):'')};
const CL=(text,lines,explain,visual)=>{const q={type:'cloze',blanks:CUR,text,lines,explain};if(visual)q.visual=visual;return q};
/* --- Chasles --- */
function chExpr(r,L){const P4=['A','B','C','D'];
 for(let t=0;t<600;t++){let terms=[];
  if(L===1){const [a,b,c]=shuf(r,P4);terms=[{s:1,p:a,q:b},{s:1,p:b,q:c}]}
  else if(L===2){const [a,b,c,d]=shuf(r,P4);terms=shuf(r,[{s:1,p:a,q:b},{s:1,p:b,q:c},{s:1,p:c,q:d}])}
  else{const n=L===3?pick(r,[2,3]):pick(r,[3,4]);for(let i=0;i<n;i++){let p,q;do{p=pick(r,P4);q=pick(r,P4)}while(p===q);terms.push({s:r()<.45?-1:1,p,q})}if(!terms.some(x=>x.s<0))continue}
  const co={};terms.forEach(({s,p,q})=>{co[q]=(co[q]||0)+s;co[p]=(co[p]||0)-s});const ks=Object.keys(co).filter(k=>co[k]);
  if(!ks.length&&L>=3)return{terms,res:''};if(ks.length===2){const A=ks.find(k=>co[k]===-1),B=ks.find(k=>co[k]===1);if(A&&B)return{terms,res:A+B}}}
 return{terms:[{s:1,p:'A',q:'B'},{s:1,p:'B',q:'C'}],res:'AC'}}
const exprV=ts=>ts.map((t,i)=>(i?(t.s<0?' − ':' + '):(t.s<0?M+' ':''))+V(t.p+t.q)).join('');

/* --- quadrillage : somme de vecteurs --- */
function arrowSvg(x1,y1,x2,y2,col,w=3){const L=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/L,uy=(y2-y1)/L,hx=x2-ux*11,hy=y2-uy*11;
 return`<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${col}" stroke-width="${w}"/><path d="M${x2} ${y2}L${(hx-uy*6).toFixed(1)} ${(hy+ux*6).toFixed(1)}L${(hx+uy*6).toFixed(1)} ${(hy-ux*6).toFixed(1)}z" fill="${col}"/>`}
function sumSvg(A,u,v,pu,pv,cands){const s=24,W=13,H=9,px=x=>x*s,py=y=>(H-y)*s;let g='';
 for(let x=0;x<=W;x++)g+=`<line x1="${px(x)}" y1="0" x2="${px(x)}" y2="${py(0)}" stroke="var(--gl)"/>`;for(let y=0;y<=H;y++)g+=`<line x1="0" y1="${py(y)}" x2="${px(W)}" y2="${py(y)}" stroke="var(--gl)"/>`;
 const lab=(x,y,t,col,dx=0,dy=-9)=>`<text x="${px(x)+dx}" y="${py(y)+dy}" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="${col}">${t}</text>`;
 g+=arrowSvg(px(pu[0]),py(pu[1]),px(pu[0]+u[0]),py(pu[1]+u[1]),'var(--pen)')+`<text x="${(px(pu[0])+px(pu[0]+u[0]))/2-10}" y="${(py(pu[1])+py(pu[1]+u[1]))/2-6}" font-family="Instrument Serif,serif" font-style="italic" font-size="20" fill="var(--pen)">u</text>`;
 g+=arrowSvg(px(pv[0]),py(pv[1]),px(pv[0]+v[0]),py(pv[1]+v[1]),'var(--orange)')+`<text x="${(px(pv[0])+px(pv[0]+v[0]))/2+8}" y="${(py(pv[1])+py(pv[1]+v[1]))/2-6}" font-family="Instrument Serif,serif" font-style="italic" font-size="20" fill="var(--orange)">v</text>`;
 g+=`<circle cx="${px(A[0])}" cy="${py(A[1])}" r="4" fill="var(--ink)"/>`+lab(A[0],A[1],'A','var(--ink)');
 cands.forEach(([n,x,y])=>{g+=`<path d="M${px(x)-4} ${py(y)-4}l8 8M${px(x)+4} ${py(y)-4}l-8 8" stroke="var(--soft)" stroke-width="2"/>`+lab(x,y,n,'var(--soft)')});
 return`<svg viewBox="-10 -14 ${px(W)+20} ${py(0)+24}" aria-hidden="true">${g}</svg>`}
const dirTxt=(dx,dy)=>[dx?`${Math.abs(dx)} carreau${Math.abs(dx)>1?'x':''} vers la ${dx>0?'droite':'gauche'}`:'',dy?`${Math.abs(dy)} carreau${Math.abs(dy)>1?'x':''} vers le ${dy>0?'haut':'bas'}`:''].filter(Boolean).join(' et ')||'aucun déplacement';

SKL.vecteurs2a=[
 {id:'chasles',t:'Relation de Chasles',g(r,L){
  const {terms,res}=chExpr(r,L),fl=terms.map(t=>t.s<0?{p:t.q,q:t.p}:{p:t.p,q:t.q}),ans=res?`vecteur ${res}`:'vecteur nul';
  let chain='';if(res){let cur=res[0];const left=fl.slice(),ord=[];while(left.length){const i=left.findIndex(e=>e.p===cur);if(i<0)break;ord.push(left[i]);cur=left[i].q;left.splice(i,1)}if(!left.length&&ord.length)chain=ord.map(e=>V(e.p+e.q)).join(' + ')}
  const ds=[res?`vecteur ${res[1]}${res[0]}`:'vecteur AB',res?'vecteur nul':'vecteur BA',`vecteur ${fl[0].q}${fl[0].p}`,`vecteur ${fl[fl.length-1].p}${fl[0].q}`,'vecteur CD','vecteur DA','vecteur AC'];
  const pre=terms.some(t=>t.s<0)?`On transforme chaque « − ${V('XY')} » en « + ${V('YX')} » : ${exprV(terms)} = ${fl.map(e=>V(e.p+e.q)).join(' + ')}. `:'';
  return CH(`Simplifie : ${exprV(terms)}`,mcq(r,ans,ds.filter(d=>d!==ans)),ans,`${pre}Relation de Chasles : ${V('XY')} + ${V('YZ')} = ${V('XZ')}, la fin d'un vecteur est le début du suivant. ${res?(chain?`On réordonne : ${chain} = ${V(res)}.`:`On obtient ${V(res)}.`):`On revient au point de départ : c'est le vecteur nul.`}`)}},
 {id:'somme',t:'Construire une somme sur un quadrillage',g(r,L){
  const combos=L===1?[[1,1]]:L===2?[[1,-1],[-1,1]]:L===3?[[2,1],[1,2]]:[[2,-1],[-1,2],[2,-2],[-2,1]];
  for(let t=0;t<400;t++){const [c1,c2]=pick(r,combos),u=[nz(r,-3,3),ri(r,-3,3)],v=[ri(r,-3,3),nz(r,-3,3)];if(u[0]*v[1]-u[1]*v[0]===0)continue;
   const A=[ri(r,3,9),ri(r,2,6)],T=[A[0]+c1*u[0]+c2*v[0],A[1]+c1*u[1]+c2*v[1]],alt=[[c1,-c2],[-c1,c2],[c2,c1],[c1,0],[0,c2],[c1+1,c2]].map(([a,b])=>[A[0]+a*u[0]+b*v[0],A[1]+a*u[1]+b*v[1]]);
   const inG=p=>p[0]>=0&&p[0]<=13&&p[1]>=0&&p[1]<=9,uniq=[];[T,...alt].forEach(p=>{if(inG(p)&&!(p[0]===A[0]&&p[1]===A[1])&&!uniq.some(q=>q[0]===p[0]&&q[1]===p[1]))uniq.push(p)});
   if(uniq[0]!==T||uniq.length<4)continue;const pts=uniq.slice(0,4),names=shuf(r,['E','F','G','H']),cands=pts.map((p,i)=>[names[i],p[0],p[1]]);
   const pu=[pick(r,[0,1]),pick(r,[4,5])],pv=[pick(r,[10,11]),pick(r,[4,5])];if(!inG([pu[0]+u[0],pu[1]+u[1]])||!inG([pv[0]+v[0],pv[1]+v[1]])){continue}
   const tx=(c,n)=>(c===1?'':c===-1?M:n2s(c))+V(n),expr=tx(c1,'u')+(c2<0?' − ':' + ')+tx(Math.abs(c2),'v'),dx=T[0]-A[0],dy=T[1]-A[1];
   return CH(`Un carreau vaut 1. Quel point M vérifie ${V('AM')} = ${expr} ?`,shuf(r,names),names[0],`On construit bout à bout à partir de A. On applique ${tx(c1,'u')} : ${dirTxt(c1*u[0],c1*u[1])}. Puis ${tx(c2,'v')} : ${dirTxt(c2*v[0],c2*v[1])}. Au total, depuis A : ${dirTxt(dx,dy)}. On arrive au point ${names[0]}.`,{visual:sumSvg(A,u,v,pu,pv,cands)})}
  return CH(`${V('AB')} + ${V('BC')} = ?`,['vecteur AC','vecteur CA','vecteur BB'],'vecteur AC','Relation de Chasles.')}},
 {id:'colin',t:'Colinéarité sans coordonnées',g(r,L){
  const a=nz(r,-4,4),b=nz(r,-4,4);
  if(L===1){const k=pick(r,[-3,-2,2,3,4]);return Q(`${V('AB')} = ${lc(a,'u',b,'v')} et ${V('CD')} = ${lc(k*a,'u',k*b,'v')}. Trouve k tel que ${V('CD')} = k${V('AB')}.`,k,`On factorise ${V('CD')} : ${lc(k*a,'u',k*b,'v')} = ${n2s(k)}(${lc(a,'u',b,'v')}). Donc ${V('CD')} = ${n2s(k)}${V('AB')}, et k = ${n2s(k)}.`)}
  if(L===2){const k=pick(r,[-3,-2,2,3]),ok=r()<.5,d=ok?k*b:k*b+pick(r,[-1,1]);return YN(`${V('AB')} = ${lc(a,'u',b,'v')} et ${V('CD')} = ${lc(k*a,'u',d,'v')}. Ces vecteurs sont-ils colinéaires ?`,ok,ok?`${lc(k*a,'u',d,'v')} = ${n2s(k)}(${lc(a,'u',b,'v')}). Donc ${V('CD')} = ${n2s(k)}${V('AB')} : ils sont colinéaires.`:`Pour avoir ${V('CD')} = k${V('AB')}, il faudrait k = ${n2s(k)} avec ${V('u')}, mais k = ${fsimpH(d,b)} avec ${V('v')}. Ce n'est pas le même nombre : ils ne sont pas colinéaires.`)}
  if(L===3){let p,q;do{p=pick(r,[2,3,4]);q=nz(r,-6,6)}while(gcd(p,q)!==1);return FQ(`${V('AB')} = ${lc(p*a,'u',p*b,'v')} et ${V('CD')} = ${lc(q*a,'u',q*b,'v')}. Trouve k tel que ${V('CD')} = k${V('AB')}.`,[q,p],`On compare les coefficients de ${V('u')} : k = ${fxs(q*a,p*a)}${SMP(q*a,p*a)}. Vérification avec ${V('v')} : ${fxs(q*b,p*b)}${SMP(q*b,p*b)}, c'est le même nombre.`)}
  const k=pick(r,[-3,-2,2,3]),ok=r()<.5,d=ok?k*b:k*b+pick(r,[-1,1]);return YN(`${V('AB')} = ${lc(a,'u',b,'v')} et ${V('AC')} = ${lc(k*a,'u',d,'v')}. Les points A, B et C sont-ils alignés ?`,ok,ok?`${V('AC')} = ${n2s(k)}${V('AB')} : les vecteurs sont colinéaires. Ils ont le point A en commun, donc A, B et C sont alignés.`:`Il n'existe pas de k tel que ${V('AC')} = k${V('AB')} (k = ${n2s(k)} avec ${V('u')}, mais ${fsimpH(d,b)} avec ${V('v')}). Les points ne sont pas alignés.`)}},
 {id:'milieu',t:'Milieu et parallélogramme',g(r,L){
  const [P,Q2,I]=pick(r,[['A','B','I'],['E','F','M'],['R','S','K']]);
  if(L===1){const ans=`${P}${I} = ${I}${Q2}`;return CH(`${I} est le milieu de [${P}${Q2}]. Quelle égalité de vecteurs est vraie ?`,mcq(r,ans,[`${P}${I} = ${Q2}${I}`,`${I}${P} = ${I}${Q2}`,`${P}${Q2} = ${I}${Q2}`]),ans,`${I} est le milieu de [${P}${Q2}] si et seulement si ${V(P+I)} = ${V(I+Q2)} : on va de ${P} à ${I} comme de ${I} à ${Q2}, même direction, même sens, même longueur.`)}
  if(L===2){const t=ri(r,0,2);if(t===0)return Q(`${I} est le milieu de [${P}${Q2}]. Complète : ${V(P+Q2)} = k${V(P+I)}. Que vaut k ?`,2,`${V(P+Q2)} = ${V(P+I)} + ${V(I+Q2)} = ${V(P+I)} + ${V(P+I)} = 2${V(P+I)}.`);
   if(t===1)return FQ(`${I} est le milieu de [${P}${Q2}]. Complète : ${V(P+I)} = k${V(P+Q2)}. Que vaut k ?`,[1,2],`${V(P+I)} est la moitié de ${V(P+Q2)} : ${V(P+I)} = ${fr(1,2)}${V(P+Q2)}.`);
   return CH(`${I} est le milieu de [${P}${Q2}]. Simplifie ${V(I+P)} + ${V(I+Q2)}.`,['vecteur nul',`vecteur ${P}${Q2}`,`vecteur ${Q2}${P}`,`2 × vecteur ${I}${P}`],'vecteur nul',`${V(I+P)} et ${V(I+Q2)} ont la même longueur et des sens opposés : leur somme est le vecteur nul.`)}
  if(L===3){if(r()<.5){const ans='AB = DC';return CH(`ABCD est un parallélogramme. Quelle égalité de vecteurs est vraie ?`,mcq(r,ans,['AB = CD','AD = CB','AC = BD']),ans,`ABCD est un parallélogramme si et seulement si ${V('AB')} = ${V('DC')}. Attention à l'ordre des lettres : ${V('AB')} et ${V('CD')} sont opposés.`)}
   return CH(`ABCD est un parallélogramme. Simplifie ${V('AB')} + ${V('AD')}.`,['vecteur AC','vecteur BD','vecteur DB','vecteur CA'],'vecteur AC',`${V('AD')} = ${V('BC')} dans le parallélogramme. Donc ${V('AB')} + ${V('AD')} = ${V('AB')} + ${V('BC')} = ${V('AC')}. C'est la règle du parallélogramme.`)}
  const t=ri(r,0,2);if(t===0)return CH(`ABCD est un parallélogramme de centre O. Quel vecteur est égal à ${V('AO')} ?`,['vecteur OC','vecteur CO','vecteur OB','vecteur AC'],'vecteur OC',`Les diagonales d'un parallélogramme se coupent en leur milieu : O est le milieu de [AC], donc ${V('AO')} = ${V('OC')}.`);
  if(t===1)return CH(`ABCD est un parallélogramme de centre O. Simplifie ${V('OA')} + ${V('OC')}.`,['vecteur nul','vecteur AC','vecteur CA','vecteur OB'],'vecteur nul',`O est le milieu de [AC] : ${V('OA')} et ${V('OC')} sont opposés. Leur somme est le vecteur nul.`);
  return Q(`ABCD est un parallélogramme de centre O. Complète : ${V('AB')} + ${V('AD')} = k${V('AO')}. Que vaut k ?`,2,`Règle du parallélogramme : ${V('AB')} + ${V('AD')} = ${V('AC')}. Et O est le milieu de [AC], donc ${V('AC')} = 2${V('AO')}.`)}},
 {id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
  if(L===1){const [a,b,c,d]=pick(r,[['A','B','C','D'],['E','F','G','H'],['M','N','P','Q']]),N=a+b+c+d;
   return CL(`Soit ${N} un quadrilatère tel que ${V(a+b)} = ${V(d+c)}. Montre que ${N} est un parallélogramme, puis déduis-en une propriété de ses diagonales.`,
    [['On sait que : ',V(a+b),' = ',SL([d+c,c+d,b+c],d+c,r)],[`Or, si ${V(a+b)} = ${V(d+c)}, alors ${N} est un `,SL(['parallélogramme','rectangle','losange'],'parallélogramme',r),'.'],
     [`Donc : ${N} est un parallélogramme.`],[`En déduire : ses diagonales [${a}${c}] et [${b}${d}] `,SL(['se coupent en leur milieu','sont perpendiculaires','ont la même longueur'],'se coupent en leur milieu',r),'.']],
    `Méthode : on recopie la donnée, on cite la propriété (${V(a+b)} = ${V(d+c)} ⟺ ${N} est un parallélogramme), puis on conclut. Un parallélogramme a toujours ses diagonales qui se coupent en leur milieu.`)}
  if(L===2){return CL(`ABC est un triangle. I est le milieu de [AB] et J le milieu de [AC]. Démontre que ${V('IJ')} = ${fr(1,2)}${V('BC')}, puis déduis-en la position des droites (IJ) et (BC).`,
    [[V('IJ'),' = ',V('IA'),' + ',SL(['AJ','JA','IB'],'AJ',r),'   (relation de Chasles)'],[' = ',SL(['½','2','−½'],'½',r),' ',V('BA'),' + ',SL(['½','2','−½'],'½',r),' ',V('AC'),'   (car I et J sont des milieux)'],
     [' = ½ (',V('BA'),' + ',V('AC'),')'],[' = ½ ',SL(['BC','CB','AC'],'BC',r)],[`En déduire : ${V('IJ')} et ${V('BC')} sont `,SL(['colinéaires','orthogonaux','opposés'],'colinéaires',r),', donc les droites (IJ) et (BC) sont ',SL(['parallèles','perpendiculaires','sécantes'],'parallèles',r),'.']],
    `I milieu de [AB] donne ${V('IA')} = ½${V('BA')} ; J milieu de [AC] donne ${V('AJ')} = ½${V('AC')}. Puis Chasles : ${V('BA')} + ${V('AC')} = ${V('BC')}. Deux vecteurs colinéaires donnent des droites parallèles : c'est le théorème des milieux.`)}
  if(L===3){const k=pick(r,[2,3,-2,-3]);
   return CL(`ABC est un triangle. D et E sont définis par ${V('AD')} = ${n2s(k)}${V('AB')} et ${V('AE')} = ${n2s(k)}${V('AC')}. Exprime ${V('DE')} en fonction de ${V('BC')}, puis déduis-en la position de (DE) et (BC).`,
    [[V('DE'),' = ',V('DA'),' + ',SL(['AE','EA','DC'],'AE',r),'   (relation de Chasles)'],[' = ',NBt(-k),' ',V('AB'),' + ',NBt(k),' ',V('AC')],[' = ',NBt(k),' (',V('BA'),' + ',V('AC'),')'],[' = ',NBt(k),' ',V('BC')],
     [`En déduire : ${V('DE')} et ${V('BC')} sont `,SL(['colinéaires','orthogonaux','égaux'],'colinéaires',r),', donc (DE) et (BC) sont ',SL(['parallèles','perpendiculaires','confondues'],'parallèles',r),'.']],
    `${V('DA')} = ${M}${V('AD')} = ${n2s(-k)}${V('AB')}. On factorise par ${n2s(k)}, puis Chasles : ${V('BA')} + ${V('AC')} = ${V('BC')}. Donc ${V('DE')} = ${n2s(k)}${V('BC')}.`)}
  let a,b,k;do{a=nz(r,-3,3);b=nz(r,-3,3);k=pick(r,[2,3,-2,-1,4])}while(false);const c=(k-1)*a,d=(k-1)*b;
  return CL(`On donne ${V('AM')} = ${lc(a,'AB',b,'AC')} et ${V('MN')} = ${lc(c,'AB',d,'AC')}. Exprime ${V('AN')} en fonction de ${V('AM')}, puis déduis-en que A, M et N sont alignés.`,
   [[V('AN'),' = ',V('AM'),' + ',SL(['MN','NM','AM'],'MN',r),'   (relation de Chasles)'],[' = ',NBt(a+c),' ',V('AB'),' + ',NBt(b+d),' ',V('AC')],[' = ',NBt(k),' (',lc(a,'AB',b,'AC'),')'],[' = ',NBt(k),' ',V('AM')],
    [`En déduire : ${V('AN')} et ${V('AM')} sont `,SL(['colinéaires','orthogonaux','opposés'],'colinéaires',r),' et ont le point A en commun, donc A, M et N sont ',SL(['alignés','non alignés'],'alignés',r),'.']],
   `On additionne coefficient par coefficient : ${n2s(a)} + ${PR(c)} = ${n2s(a+c)} et ${n2s(b)} + ${PR(d)} = ${n2s(b+d)}. On reconnaît ${n2s(k)} fois ${V('AM')}. Deux vecteurs colinéaires avec un point commun : les points sont alignés.`)}}
];
/* --- vecteurs dans un repère : on garde l'existant et on ajoute --- */
const PT=(n,p)=>`${n}(${n2s(p[0])} ; ${n2s(p[1])})`;
SKL.vecteurs2.push(
 {id:'milieuR',t:'Milieu dans un repère',g(r,L){
  const A=[ri(r,-9,9),ri(r,-9,9)],B=[ri(r,-9,9),ri(r,-9,9)],C=[ri(r,-9,9),ri(r,-9,9)],i=L===1?0:L===2?1:ri(r,0,1),nm=['x','y'][i],W=i?'l\'ordonnée':'l\'abscisse';
  if(L<=2)return Q(`${PT('A',A)} et ${PT('B',B)}. I est le milieu de [AB]. Quelle est ${W} de I ?`,(A[i]+B[i])/2,`Formule du milieu : I(${fr('x<sub>A</sub> + x<sub>B</sub>',2)} ; ${fr('y<sub>A</sub> + y<sub>B</sub>',2)}). Calcul : ${nm}<sub>I</sub> = ${fr(`${n2s(A[i])} + ${PR(B[i])}`,2)} = ${NT((A[i]+B[i])/2)}.`);
  if(L===3)return Q(`${PT('I',A)} est le milieu de [MN], avec ${PT('M',B)}. Quelle est ${W} de N ?`,2*A[i]-B[i],`On a ${nm}<sub>I</sub> = ${fr(`${nm}<sub>M</sub> + ${nm}<sub>N</sub>`,2)}, donc ${nm}<sub>N</sub> = 2${nm}<sub>I</sub> − ${nm}<sub>M</sub>. Calcul : ${nm}<sub>N</sub> = 2 × ${PR(A[i])} − ${PR(B[i])} = ${n2s(2*A[i]-B[i])}.`);
  return Q(`${PT('A',A)}, ${PT('B',B)} et ${PT('C',C)}. ABCD est un parallélogramme. En utilisant les milieux des diagonales, trouve ${W} de D.`,A[i]+C[i]-B[i],`Les diagonales [AC] et [BD] ont le même milieu K. Milieu de [AC] : ${nm}<sub>K</sub> = ${fr(`${n2s(A[i])} + ${PR(C[i])}`,2)} = ${NT((A[i]+C[i])/2)}. Puis D est tel que K soit le milieu de [BD] : ${nm}<sub>D</sub> = 2${nm}<sub>K</sub> − ${nm}<sub>B</sub> = ${n2s(A[i]+C[i])} − ${PR(B[i])} = ${n2s(A[i]+C[i]-B[i])}.`)}},
 {id:'exoR',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
  const A=[ri(r,-6,4),ri(r,-6,4)],w=[nz(r,-4,5),nz(r,-4,5)],z=[nz(r,-4,4),nz(r,-4,4)];if(w[0]*z[1]-w[1]*z[0]===0)z[0]+=1;
  const B=[A[0]+w[0],A[1]+w[1]],D=[A[0]+z[0],A[1]+z[1]],C=[B[0]+z[0],B[1]+z[1]],ab=w,P=p=>`(${n2s(p[0])} ; ${n2s(p[1])})`;
  if(L<=2&&(L===1||r()<.6)){const ok=L===1||r()<.5,C2=ok?C:[C[0]+pick(r,[-1,1]),C[1]],dc=[C2[0]-D[0],C2[1]-D[1]];
   return CL(`On donne A${P(A)}, B${P(B)}, C${P(C2)} et D${P(D)}. Calcule les coordonnées de ${V('AB')} et ${V('DC')}, puis déduis-en la nature de ABCD.`,
    [['1) ',V('AB'),' ( ',NBt(ab[0]),' ; ',NBt(ab[1]),' )'],['2) ',V('DC'),' ( ',NBt(dc[0]),' ; ',NBt(dc[1]),' )'],['3) En déduire : ',V('AB'),' ',SL(['=','≠'],ok?'=':'≠',r),' ',V('DC'),', donc ABCD ',SL(['est un parallélogramme','n\'est pas un parallélogramme'],ok?'est un parallélogramme':'n\'est pas un parallélogramme',r),'.']],
    `${V('AB')} (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>) = ${P(ab)} et ${V('DC')} (x<sub>C</sub> − x<sub>D</sub> ; y<sub>C</sub> − y<sub>D</sub>) = ${P(dc)}. ABCD est un parallélogramme si et seulement si ${V('AB')} = ${V('DC')}.`)}
  if(L<=3&&r()<.5){const k=nz(r,-2,3),ok=r()<.5,C2=[A[0]+k*w[0]+(ok?0:pick(r,[-1,1])),A[1]+k*w[1]],ac=[C2[0]-A[0],C2[1]-A[1]],det=ab[0]*ac[1]-ab[1]*ac[0];
   return CL(`On donne A${P(A)}, B${P(B)} et C${P(C2)}. Les points A, B et C sont-ils alignés ?`,
    [['1) ',V('AB'),' ( ',NBt(ab[0]),' ; ',NBt(ab[1]),' )'],['2) ',V('AC'),' ( ',NBt(ac[0]),' ; ',NBt(ac[1]),' )'],['3) det(',V('AB'),' , ',V('AC'),') = xy′ − x′y = ',NBt(det)],['4) En déduire : ',V('AB'),' et ',V('AC'),' ',SL(['sont colinéaires','ne sont pas colinéaires'],det===0?'sont colinéaires':'ne sont pas colinéaires',r),', donc A, B et C ',SL(['sont alignés','ne sont pas alignés'],det===0?'sont alignés':'ne sont pas alignés',r),'.']],
    `Déterminant : ${n2s(ab[0])} × ${PR(ac[1])} − ${PR(ac[0])} × ${PR(ab[1])} = ${n2s(det)}. Il est ${det===0?'nul : vecteurs colinéaires, et A est commun, donc les points sont alignés':'non nul : les vecteurs ne sont pas colinéaires, les points ne sont pas alignés'}.`)}
  if(L===3){const K=[(A[0]+C[0])/2,(A[1]+C[1])/2];
   return CL(`On donne A${P(A)}, B${P(B)}, C${P(C)} et D${P(D)}. Montre que ABCD est un parallélogramme, puis calcule les coordonnées de son centre K.`,
    [['1) ',V('AB'),' ( ',NBt(ab[0]),' ; ',NBt(ab[1]),' ) et ',V('DC'),' ( ',NBt(C[0]-D[0]),' ; ',NBt(C[1]-D[1]),' )'],['2) En déduire : ',V('AB'),' = ',V('DC'),', donc ABCD est un ',SL(['parallélogramme','rectangle','trapèze quelconque'],'parallélogramme',r),'.'],
     ['3) K est le milieu de [AC] : K ( ',NBt(K[0]),' ; ',NBt(K[1]),' )'],['4) Les diagonales d\'un parallélogramme ',SL(['se coupent en leur milieu','sont perpendiculaires','sont égales'],'se coupent en leur milieu',r),', donc K est aussi le milieu de [BD].']],
    `K = milieu de [AC] : (${fr(`${n2s(A[0])} + ${PR(C[0])}`,2)} ; ${fr(`${n2s(A[1])} + ${PR(C[1])}`,2)}) = (${NT(K[0])} ; ${NT(K[1])}). On peut vérifier avec [BD] : on trouve le même point.`)}
  const K=[(A[0]+C[0])/2,(A[1]+C[1])/2];
  return CL(`On donne A${P(A)}, B${P(B)} et C${P(C)}. On cherche D(x ; y) tel que ABCD soit un parallélogramme, puis son centre K.`,
   [['1) ABCD est un parallélogramme ⟺ ',V('AB'),' = ',SL(['DC','CD','BC'],'DC',r)],['2) ',V('AB'),' ( ',NBt(ab[0]),' ; ',NBt(ab[1]),' ) et ',V('DC'),' ( ',n2s(C[0]),' − x ; ',n2s(C[1]),' − y )'],
    ['3) On résout : x = ',NBt(D[0]),' et y = ',NBt(D[1])],['4) En déduire : K est le milieu de [AC], K ( ',NBt(K[0]),' ; ',NBt(K[1]),' )']],
   `${n2s(C[0])} − x = ${n2s(ab[0])} donne x = ${n2s(C[0])} − ${PR(ab[0])} = ${n2s(D[0])}. ${n2s(C[1])} − y = ${n2s(ab[1])} donne y = ${n2s(D[1])}. Le centre est le milieu des diagonales.`)}});
/* --- exercices complets dans les autres chapitres --- */
SKL.reference2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 let x1,x2,a;do{x1=ri(r,-5,4);x2=x1+ri(r,1,5);a=nz(r,-4,4)}while(false);const b=nz(r,-9,9),y1=a*x1+b,y2=a*x2+b,x0=nz(r,-6,6),k=a*x0+b;
 return CL(`f est une fonction affine telle que f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}.`,
  [['1) Le coefficient directeur : a = ',fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`),' = ',NBt(a)],['2) f(',n2s(x1),') = ',n2s(y1),' donc b = ',n2s(y1),' − a × ',PR(x1),' = ',NBt(b)],
   ['3) En déduire : f(x) = ',NBt(a),' x + (',NBt(b),')'],['4) En déduire l\'antécédent de ',n2s(k),' par f : x = ',NBt(x0)],['5) f est ',SL(['croissante','décroissante'],a>0?'croissante':'décroissante',r),' car a ',SL(['> 0','< 0'],a>0?'> 0':'< 0',r),'.']],
  `a = (${n2s(y2)} − ${PR(y1)}) ÷ (${n2s(x2)} − ${PR(x1)}) = ${n2s(a)}. b = ${n2s(y1)} − ${PR(a*x1)} = ${n2s(b)}. Antécédent : on résout ${n2s(a)}x${PM(b)} = ${n2s(k)}, donc x = ${n2s(x0)}.`)}});
SKL.droites2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 let x1,x2,m;do{x1=ri(r,-5,4);x2=x1+ri(r,1,4);m=nz(r,-4,4)}while(false);const p=ri(r,-8,8),y1=m*x1+p,y2=m*x2+p,xc=nz(r,-6,6),ok=r()<.5,yc=m*xc+p+(ok?0:pick(r,[-2,-1,1,2])),val=m*xc+p;
 return CL(`On donne A(${n2s(x1)} ; ${n2s(y1)}), B(${n2s(x2)} ; ${n2s(y2)}) et C(${n2s(xc)} ; ${n2s(yc)}).`,
  [['1) Coefficient directeur de (AB) : m = ',NBt(m)],['2) A est sur (AB) : ',n2s(y1),' = m × ',PR(x1),' + p, donc p = ',NBt(p)],['3) En déduire l\'équation : (AB) : y = ',NBt(m),' x + (',NBt(p),')'],
   ['4) Pour x = ',n2s(xc),', on obtient y = ',NBt(val)],['5) En déduire : C ',SL(['est sur (AB)','n\'est pas sur (AB)'],ok?'est sur (AB)':'n\'est pas sur (AB)',r),', donc A, B et C ',SL(['sont alignés','ne sont pas alignés'],ok?'sont alignés':'ne sont pas alignés',r),'.']],
  `m = (${n2s(y2)} − ${PR(y1)}) ÷ (${n2s(x2)} − ${PR(x1)}) = ${n2s(m)}. p = ${n2s(y1)} − ${PR(m*x1)} = ${n2s(p)}. Pour x = ${n2s(xc)} : y = ${n2s(val)}, ${ok?'c\'est bien l\'ordonnée de C':`et pas ${n2s(yc)}`}.`)}});
SKL.degre1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const a=pick(r,[1,1,-1,2]);let p,q;do{p=nz(r,-6,6);q=nz(r,-6,6)}while(p>=q);const b=-a*(p+q),c=a*p*q,D=b*b-4*a*c,neg=r()<.5,ins=IV(n2s(p),n2s(q),false,false),out=`${IV('−∞',n2s(p),false,false)} ∪ ${IV(n2s(q),'+∞',false,false)}`,ans=(neg===(a>0))?ins:out;
 return CL(`On considère f(x) = ${quadG(a,b,c)}.`,
  [['1) Δ = b² − 4ac = ',NBt(D)],['2) Les racines : x₁ = ',NBt(p),' et x₂ = ',NBt(q),'   (avec x₁ < x₂)'],['3) En déduire la forme factorisée : f(x) = ',NBt(a),' (x − x₁)(x − x₂)'],
   [`4) En déduire : f(x) ${neg?'<':'>'} 0 pour x ∈ `,SL([ins,out,IV(n2s(-q),n2s(-p),false,false)],ans,r)]],
  `Δ = ${PR(b)}² − 4 × ${PR(a)} × ${PR(c)} = ${D}, √Δ = ${q-p===0?0:Math.sqrt(D)}. Racines ${n2s(p)} et ${n2s(q)}. Un trinôme est du signe de a = ${n2s(a)} à l'extérieur des racines.`)}});
SKL.variations1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const m=ri(r,1,3),c=nz(r,-9,9),mx=2*m**3+c,mn=-2*m**3+c;
 return CL(`On considère f(x) = ${PL([1,0,-3*m*m,c])} sur ℝ.`,
  [['1) f′(x) = 3x² − ',NBt(3*m*m)],['2) f′(x) = 0 pour x = ',NBt(-m),' et pour x = ',NBt(m)],['3) Sur [',n2s(-m),' ; ',m,'], f′(x) est ',SL(['négative','positive'],'négative',r),', donc f est ',SL(['décroissante','croissante'],'décroissante',r),' sur cet intervalle.'],
   ['4) En déduire : f admet un maximum local en x = ',NBt(-m),', égal à ',NBt(mx)],['5) et un minimum local en x = ',NBt(m),', égal à ',NBt(mn)]],
  `f′(x) = 3x² − ${3*m*m} = 3(x − ${m})(x + ${m}). Du signe de 3 à l'extérieur des racines, négatif entre. f(${M}${m}) = ${n2s(mx)} et f(${m}) = ${n2s(mn)}.`)}});
SKL.suites1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const geo=r()<.55,u0=nz(r,-5,6),q=geo?pick(r,[2,3,-2]):nz(r,-6,6),f=n=>geo?u0*q**n:u0+n*q,n6=geo?5:12;
 return CL(`(u<sub>n</sub>) est définie par u<sub>0</sub> = ${n2s(u0)} et u<sub>n+1</sub> = ${geo?`${n2s(q)}u<sub>n</sub>`:`u<sub>n</sub>${PM(q)}`}.`,
  [['1) u₁ = ',NBt(f(1)),' et u₂ = ',NBt(f(2))],['2) (u<sub>n</sub>) est ',SL(['géométrique','arithmétique'],geo?'géométrique':'arithmétique',r),' de raison ',NBt(q)],
   ['3) En déduire : u<sub>n</sub> = ',geo?'':'',NBt(u0),geo?' × (':' + ',NBt(q),geo?')<sup>n</sup>':' × n'],[`4) En déduire : u<sub>${n6}</sub> = `,NBt(f(n6))]],
  geo?`On multiplie par ${n2s(q)} à chaque étape : suite géométrique, u<sub>n</sub> = u<sub>0</sub> × q<sup>n</sup>. u<sub>${n6}</sub> = ${n2s(u0)} × ${PR(q)}<sup>${n6}</sup> = ${n2s(f(n6))}.`:`On ajoute ${n2s(q)} à chaque étape : suite arithmétique, u<sub>n</sub> = u<sub>0</sub> + nr. u<sub>${n6}</sub> = ${n2s(u0)} + ${n6} × ${PR(q)} = ${n2s(f(n6))}.`)}});
SKL.condi1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const a=ri(r,2,8)/10,b=ri(r,1,9)/10,c=ri(r,1,9)/10,I=rd(a*b),J=rd((1-a)*c),PB=rd(I+J),PBA=Math.round(I/PB*100)/100;
 return CL(`Dans un lycée, ${NT(a*100)} % des élèves sont internes (A). Parmi les internes, ${NT(b*100)} % font du sport (B) ; parmi les autres, ${NT(c*100)} %. On choisit un élève au hasard.`,
  [['1) P(A ∩ B) = ',NBt(I)],['2) P(Ā ∩ B) = ',NBt(J)],['3) En déduire, avec la formule des probabilités totales : P(B) = ',NBt(PB)],['4) En déduire P',`<sub>B</sub>`,'(A), arrondie au centième : ',NBt(PBA)]],
  `P(A ∩ B) = ${NT(a)} × ${NT(b)} = ${NT(I)}. P(Ā ∩ B) = ${NT(1-a)} × ${NT(c)} = ${NT(J)}. P(B) = ${NT(I)} + ${NT(J)} = ${NT(PB)}. P<sub>B</sub>(A) = ${NT(I)} ÷ ${NT(PB)} ≈ ${NT(PBA)}.`,treeSvg(a,b,c))}});

LL.vecteurs2a=`<p class="sub">Les vecteurs sans repère : translations, Chasles, colinéarité.</p>
<h3>Vecteur et translation</h3>
<p>${V('AB')} décrit un déplacement : une direction (la droite (AB)), un sens (de A vers B) et une longueur AB.</p>
<h3>Relation de Chasles</h3>
<div class="rule">${V('AB')} + ${V('BC')} = ${V('AC')}. Et ${M}${V('AB')} = ${V('BA')}.</div>
<p class="ex"><span class="note">Exemple</span>${V('AB')} − ${V('CB')} = ${V('AB')} + ${V('BC')} = ${V('AC')}</p>
<h3>Milieu et parallélogramme</h3>
<div class="rule">I est le milieu de [AB] ⟺ ${V('AI')} = ${V('IB')} ⟺ ${V('AI')} = ½${V('AB')}<br>ABCD est un parallélogramme ⟺ ${V('AB')} = ${V('DC')}, et alors ${V('AB')} + ${V('AD')} = ${V('AC')}</div>
<h3>Colinéarité</h3>
<div class="rule">${V('u')} et ${V('v')} sont colinéaires s'il existe un réel k tel que ${V('v')} = k${V('u')}.</div>
<p>Si ${V('AB')} et ${V('CD')} sont colinéaires, (AB) et (CD) sont parallèles. Si ${V('AB')} et ${V('AC')} sont colinéaires, A, B et C sont alignés.</p>
<p class="tip">Coup de pouce : dans un exercice complet, chaque « en déduire » utilise la réponse d'avant. Recopie-la, puis cite la propriété.</p>`;
LL.vecteurs2=`<p class="sub">Les vecteurs avec des coordonnées.</p>
<div class="rule">${V('AB')} (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>) : « arrivée moins départ ».</div>
<h3>Milieu</h3>
<div class="rule">Le milieu I de [AB] a pour coordonnées I(${fr('x<sub>A</sub> + x<sub>B</sub>',2)} ; ${fr('y<sub>A</sub> + y<sub>B</sub>',2)}).</div>
<h3>Parallélogramme</h3>
<p>Pour montrer que ABCD est un parallélogramme : on calcule ${V('AB')} et ${V('DC')}, et on vérifie qu'ils ont les mêmes coordonnées.</p>
<h3>Colinéarité et alignement</h3>
<div class="rule">${V('u')} (x ; y) et ${V('v')} (x′ ; y′) sont colinéaires ⟺ xy′ − x′y = 0.</div>
<p class="ex"><span class="note">Exemple</span>${V('AB')} (2 ; 3) et ${V('AC')} (−4 ; −6) : 2 × (−6) − (−4) × 3 = 0. A, B et C sont alignés.</p>
<p class="tip">Coup de pouce : écris toujours les coordonnées des vecteurs avant de conclure.</p>`;

/* ======== Exercices complets supplémentaires + méthodes ======== */
SKL.litteral2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const a=nz(r,-6,6),b=ri(r,1,7),x1=Math.min(b-a,-a-b),x2=Math.max(b-a,-a-b);
 return CL(`On considère A(x) = (x${PM(a)})² − ${b*b}.`,
  [['1) Développe : A(x) = x² + (',NBt(2*a),')x + (',NBt(a*a-b*b),')'],['2) Factorise avec a² − b² = (a − b)(a + b) : A(x) = (x + (',NBt(a-b),'))(x + (',NBt(a+b),'))'],
   ['3) En déduire A(0), avec la forme la plus adaptée : A(0) = ',NBt(a*a-b*b)],['4) En déduire les solutions de A(x) = 0 : x₁ = ',NBt(x1),' et x₂ = ',NBt(x2),'   (x₁ < x₂)']],
  `Développer : (x${PM(a)})² = x² ${a<0?'−':'+'} ${2*Math.abs(a)}x + ${a*a}, puis on retire ${b*b}. Factoriser : (x${PM(a)})² − ${b}² = (x${PM(a)} − ${b})(x${PM(a)} + ${b}). Pour A(0), la forme développée donne directement le nombre seul. Pour A(x) = 0, la forme factorisée donne un produit nul.`)}});
SKL.equations2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 let b,c,d,e,f,g,h;do{b=nz(r,-6,6);c=ri(r,2,5);d=nz(r,-8,8);e=ri(r,1,4);f=nz(r,-8,8);g=c-e;h=d-f}while(!g||h%g||-b===-h/g);const x1=-b,x2=-h/g,lo=Math.min(x1,x2),hi=Math.max(x1,x2);
 return CL(`On considère E = (x${PM(b)})(${PL([c,d])}) − (x${PM(b)})(${PL([e,f])}).`,
  [['1) Facteur commun : (x',PM(b),'). E = (x',PM(b),')[(',PL([c,d]),') − (',PL([e,f]),')]'],['2) Factorise : E = (x',PM(b),')(',NBt(g),'x + (',NBt(h),'))'],
   ['3) En déduire les solutions de E = 0 : x₁ = ',NBt(lo),' et x₂ = ',NBt(hi),'   (x₁ < x₂)'],['4) Pour résoudre, on a utilisé : ',SL(['un produit est nul si l\'un des facteurs est nul','le théorème de Pythagore','une identité remarquable'],'un produit est nul si l\'un des facteurs est nul',r)]],
  `Dans les crochets, le signe − change les signes : ${PL([c,d])} − ${PL([e,f]).replace(/^/,'(')+')'} = ${PL([g,h])}. Produit nul : x${PM(b)} = 0 donne x = ${n2s(-b)} ; ${PL([g,h])} = 0 donne x = ${n2s(x2)}.`)}});
SKL.fonctions2.push({id:'exo',t:'Exercice complet (graphique)',g(r,L){CUR=[];
 const C=mkCurve(r),ys=C.ys,mx=Math.max(...ys),xm=ys.indexOf(mx)-4,h=ri(r,Math.min(...ys),mx-1),k=nSol(ys,h),x2=pick(r,[-3,-1,2,3]);
 return CL(`Voici la courbe d'une fonction f définie sur [−4 ; 4].`,
  [['1) f(0) = ',NBt(ys[4])],['2) L\'image de ',n2s(x2),' par f est ',NBt(ys[x2+4])],['3) L\'équation f(x) = ',n2s(h),' a ',NBt(k),' solution(s)'],['4) Le maximum de f est ',NBt(mx),', atteint en x = ',NBt(xm)],
   ['5) En déduire : pour tout x de [−4 ; 4], f(x) ',SL(['≤','≥','='],'≤',r),' ',NBt(mx)]],
  `Une image se lit sur l'axe des ordonnées, en partant de x. Pour trouver les antécédents de ${n2s(h)}, on trace la droite horizontale à cette hauteur et on compte les points d'intersection. Le maximum est l'ordonnée du point le plus haut : toutes les autres valeurs de f sont plus petites.`,fSvg(ys))}});
SKL.evol2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const P0=pick(r,[40,80,120,200,250,400]),t1=pick(r,[10,20,25,50]),t2=pick(r,[10,20,25,40]),c1=1+t1/100,c2=1-t2/100,cg=rd(c1*c2),T=rd((cg-1)*100);
 return CL(`Un vélo coûte ${P0} €. Son prix augmente de ${t1} %, puis baisse de ${t2} %.`,
  [['1) Coefficient de la hausse : ',NBt(c1)],['2) Coefficient de la baisse : ',NBt(c2)],['3) Coefficient global : ',NBt(c1),' × ',NBt(c2),' = ',NBt(cg)],
   ['4) En déduire le taux d\'évolution global : ',NBt(T),' %'],['5) En déduire le prix final : ',NBt(rd(P0*cg)),' €']],
  `Hausse de ${t1} % : × ${NT(c1)}. Baisse de ${t2} % : × ${NT(c2)}. Évolutions successives : on multiplie, ${NT(c1)} × ${NT(c2)} = ${NT(cg)}. Taux = (${NT(cg)} − 1) × 100 = ${NT(T)} %. Prix final : ${P0} × ${NT(cg)} = ${NT(P0*cg)} €.`)}});
SKL.stats2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 let v;const n=pick(r,[9,10,11,12]);do{v=Array.from({length:n},()=>ri(r,4,20))}while(v.reduce((a,b)=>a+b,0)%n);const s=v.slice().sort((a,b)=>a-b),S=v.reduce((a,b)=>a+b,0),md=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,k1=Math.ceil(n/4),k3=Math.ceil(3*n/4);
 return CL(`Notes d'un groupe : ${v.join(' ; ')}.`,
  [['1) Effectif total : ',NBt(n)],['2) Moyenne : ',NBt(S/n)],['3) Médiane : ',NBt(md)],['4) Q₁ = ',NBt(s[k1-1]),' et Q₃ = ',NBt(s[k3-1])],['5) En déduire l\'écart interquartile : ',NBt(s[k3-1]-s[k1-1])]],
  `Série rangée : ${s.join(' ; ')}. Somme ${S}, moyenne ${S} ÷ ${n} = ${S/n}. Médiane : ${n%2?`la ${(n+1)/2}e valeur`:`entre la ${n/2}e et la ${n/2+1}e valeur`}. Q₁ : rang ${k1} (${n} ÷ 4 arrondi au-dessus). Q₃ : rang ${k3}. Écart interquartile : Q₃ − Q₁.`)}});
SKL.probas2.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 let a,b,c,d;do{a=ri(r,5,40);b=ri(r,5,40);c=ri(r,5,40);d=100-a-b-c}while(d<5);const pF=(a+b)/100,pD=(a+c)/100,pI=a/100,pU=rd(pF+pD-pI);
 return CL(`Sur 100 élèves : F « fille », D « demi-pensionnaire ».${tbl([['','Demi-pensionnaire','Externe','Total'],['Fille',a,b,a+b],['Garçon',c,d,c+d],['Total',a+c,b+d,100]])}`,
  [['1) P(F) = ',NBt(pF)],['2) P(D) = ',NBt(pD)],['3) P(F ∩ D) = ',NBt(pI)],['4) En déduire : P(F ∪ D) = ',NBt(pU)],['5) En déduire la probabilité que l\'élève ne soit ni une fille, ni demi-pensionnaire : ',NBt(rd(1-pU))]],
  `P(F) = ${a+b}/100, P(D) = ${a+c}/100, P(F ∩ D) = ${a}/100. Formule : P(F ∪ D) = P(F) + P(D) − P(F ∩ D) = ${NT(pF)} + ${NT(pD)} − ${NT(pI)} = ${NT(pU)}. « Ni F ni D » est le contraire de F ∪ D : 1 − ${NT(pU)} = ${NT(1-pU)}. On peut vérifier dans le tableau : ${d} garçons externes.`)}});
SKL.deriv1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const a=nz(r,-3,3),b=nz(r,-6,6),c=nz(r,-9,9),k=nz(r,-3,3),f=a*k*k+b*k+c,m=2*a*k+b,p=f-m*k;
 return CL(`On considère f(x) = ${quadG(a,b,c)} et sa courbe C. On cherche la tangente à C au point d'abscisse ${n2s(k)}.`,
  [['1) f′(x) = ',NBt(2*a),'x + (',NBt(b),')'],['2) f′(',n2s(k),') = ',NBt(m)],['3) f(',n2s(k),') = ',NBt(f)],['4) Formule : y = f′(a)(x − a) + f(a). En déduire : y = ',NBt(m),'x + (',NBt(p),')']],
  `f′(${n2s(k)}) = ${n2s(2*a)} × ${PR(k)}${PM(b)} = ${n2s(m)} : c'est la pente de la tangente. f(${n2s(k)}) = ${n2s(f)}. y = ${n2s(m)}(x${PM(-k)})${PM(f)} ; on développe : ${n2s(m)} × ${PR(-k)}${PM(f)} = ${n2s(p)}.`)}});
SKL.expo1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const b=nz(r,-6,6),x0=-b-1;
 return CL(`On considère f(x) = (x${PM(b)})e<sup>x</sup> sur ℝ.`,
  [['1) Avec (uv)′ = u′v + uv′ : f′(x) = (x + (',NBt(b+1),'))e<sup>x</sup>'],['2) Comme e<sup>x</sup> ',SL(['> 0','< 0','= 0'],'> 0',r),', f′(x) a le signe de x + (',NBt(b+1),')'],['3) f′(x) = 0 pour x = ',NBt(x0)],
   ['4) En déduire : f est ',SL(['décroissante','croissante'],'décroissante',r),' sur ]−∞ ; ',n2s(x0),'] et ',SL(['croissante','décroissante'],'croissante',r),' sur [',n2s(x0),' ; +∞['],['5) En déduire : f admet un minimum en x = ',NBt(x0)]],
  `u = x${PM(b)}, u′ = 1, v = v′ = e<sup>x</sup>. f′(x) = e<sup>x</sup> + (x${PM(b)})e<sup>x</sup> = (x${PM(b+1)})e<sup>x</sup>. L'exponentielle est toujours positive, donc seul x${PM(b+1)} décide du signe : négatif avant ${n2s(x0)}, positif après.`)}});
SKL.prodscal1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const A=[nz(r,-5,5),nz(r,-5,5)],w=[nz(r,-4,4),nz(r,-4,4)],k=nz(r,-2,2),ok=r()<.5,B=[A[0]+w[0],A[1]+w[1]],z=ok?[-k*w[1],k*w[0]]:[-k*w[1]+pick(r,[-1,1]),k*w[0]],C=[A[0]+z[0],A[1]+z[1]],ps=w[0]*z[0]+w[1]*z[1];
 return CL(`On donne A(${n2s(A[0])} ; ${n2s(A[1])}), B(${n2s(B[0])} ; ${n2s(B[1])}) et C(${n2s(C[0])} ; ${n2s(C[1])}).`,
  [['1) ',V('AB'),' ( ',NBt(w[0]),' ; ',NBt(w[1]),' )'],['2) ',V('AC'),' ( ',NBt(z[0]),' ; ',NBt(z[1]),' )'],['3) ',V('AB'),' · ',V('AC'),' = xx′ + yy′ = ',NBt(ps)],
   ['4) En déduire : ',V('AB'),' et ',V('AC'),' ',SL(['sont orthogonaux','ne sont pas orthogonaux'],ps===0?'sont orthogonaux':'ne sont pas orthogonaux',r),', donc le triangle ABC ',SL(['est rectangle en A','n\'est pas rectangle en A'],ps===0?'est rectangle en A':'n\'est pas rectangle en A',r),'.']],
  `${V('AB')} · ${V('AC')} = ${n2s(w[0])} × ${PR(z[0])} + ${PR(w[1])} × ${PR(z[1])} = ${n2s(ps)}. Un produit scalaire nul veut dire que les vecteurs sont orthogonaux, donc l'angle en A est droit.`)}});
SKL.droites1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const A=[nz(r,-5,5),nz(r,-5,5)],w=[nz(r,-4,4),nz(r,-4,4)],B=[A[0]+w[0],A[1]+w[1]],Cp=[nz(r,-5,5),nz(r,-5,5)],c=-w[0]*Cp[0]-w[1]*Cp[1],ok=r()<.5,t=nz(r,-2,2),Dp=[Cp[0]-t*w[1],Cp[1]+t*w[0]+(ok?0:pick(r,[-1,1]))],val=w[0]*Dp[0]+w[1]*Dp[1]+c;
 return CL(`On donne A(${n2s(A[0])} ; ${n2s(A[1])}), B(${n2s(B[0])} ; ${n2s(B[1])}) et C(${n2s(Cp[0])} ; ${n2s(Cp[1])}). On cherche la droite d qui passe par C et qui est perpendiculaire à (AB).`,
  [['1) ',V('AB'),' ( ',NBt(w[0]),' ; ',NBt(w[1]),' ) est un vecteur ',SL(['normal','directeur'],'normal',r),' de d'],['2) d a une équation de la forme ',NBt(w[0]),'x + (',NBt(w[1]),')y + c = 0'],['3) C est sur d, donc c = ',NBt(c)],
   [`4) Pour D(${n2s(Dp[0])} ; ${n2s(Dp[1])}), on calcule ax + by + c = `,NBt(val)],['5) En déduire : D ',SL(['est sur d','n\'est pas sur d'],val===0?'est sur d':'n\'est pas sur d',r)]],
  `d est perpendiculaire à (AB) : ${V('AB')} est normal à d, donc d : ${n2s(w[0])}x${PM(w[1])}y + c = 0. On remplace par C : ${n2s(w[0])} × ${PR(Cp[0])} + ${PR(w[1])} × ${PR(Cp[1])} + c = 0, donc c = ${n2s(c)}.`)}});
SKL.va1.push({id:'exo',t:'Exercice complet (rédaction)',g(r,L){CUR=[];
 const n1=ri(r,1,2),n2=ri(r,2,4),m=ri(r,1,4),g1=pick(r,[10,15,20]),g2=pick(r,[3,4,5,6]),p1=n1/10,p2=n2/10,p3=rd(1-p1-p2),E=rd(p1*(g1-m)+p2*(g2-m)+p3*(-m)),ans=E>0?'favorable au joueur':E<0?'défavorable au joueur':'équitable';
 return CL(`Une urne contient 10 boules : ${n1} rouge${n1>1?'s':''}, ${n2} bleues, les autres vertes. On mise ${m} €. Rouge : on gagne ${g1} €. Bleue : on gagne ${g2} €. Verte : rien. X est le gain algébrique (gain − mise).`,
  [['1) Valeurs de X : ',NBt(g1-m),' ; ',NBt(g2-m),' ; ',NBt(-m)],['2) P(X = ',n2s(g1-m),') = ',NBt(p1),', P(X = ',n2s(g2-m),') = ',NBt(p2),', P(X = ',n2s(-m),') = ',NBt(p3)],['3) E(X) = ',NBt(E)],['4) En déduire : le jeu est ',SL(['favorable au joueur','défavorable au joueur','équitable'],ans,r)]],
  `Le gain algébrique retire la mise : ${g1} − ${m} = ${g1-m}, ${g2} − ${m} = ${g2-m}, 0 − ${m} = ${n2s(-m)}. E(X) = ${n2s(g1-m)} × ${NT(p1)} + ${n2s(g2-m)} × ${NT(p2)} + ${PR(-m)} × ${NT(p3)} = ${NT(E)}. Le signe de E(X) dit si le joueur gagne en moyenne.`)}});

Object.assign(METH,{
'nombres2/ens':'Je simplifie d\'abord le nombre (racine, fraction), puis je teste du plus petit ensemble au plus grand : ℕ, ℤ, 𝔻, ℚ, ℝ.',
'nombres2/inter':'Crochet tourné vers le nombre s\'il est compris, vers l\'extérieur s\'il est exclu. L\'infini est toujours ouvert.',
'nombres2/abs':'|a − b| est la distance entre a et b. |x − a| ≤ r : x est à moins de r de a, donc x ∈ [a − r ; a + r].',
'racines2/puis':'J\'écris tout avec la même base, puis j\'applique les règles sur les exposants, une à la fois.',
'racines2/rac':'Je cherche le plus grand carré parfait dans le nombre : √(k² × m) = k√m. Seules les racines identiques se regroupent.',
'racines2/frac':'Priorités d\'abord. Pour + et −, même dénominateur. Diviser, c\'est multiplier par l\'inverse. Je simplifie à la fin.',
'litteral2/dev':'Je repère l\'identité remarquable, je note a et b, puis je remplace dans la formule terme par terme.',
'litteral2/fact':'Je cherche un facteur commun. Sinon, je reconnais une identité remarquable lue de droite à gauche.',
'litteral2/subst':'Je remplace x par la valeur entre parenthèses, puis je respecte les priorités (puissances, ×, puis + et −).',
'litteral2/exo':'Forme développée pour calculer une image simple, forme factorisée pour résoudre A(x) = 0.',
'equations2/eq1':'Je développe, je regroupe les x à gauche et les nombres à droite, puis je divise par le coefficient de x.',
'equations2/prod':'Je mets tout d\'un côté pour avoir = 0, je factorise, puis j\'annule chaque facteur.',
'equations2/ineq':'Je résous comme une équation, mais si je multiplie ou divise par un négatif, je change le sens de l\'inégalité.',
'equations2/exo':'Je factorise par le facteur commun, puis j\'applique la règle du produit nul.',
'fonctions2/image':'Image de a : je remplace x par a (ou je pars de a sur l\'axe des abscisses et je lis l\'ordonnée).',
'fonctions2/antec':'Antécédents de k : je résous f(x) = k (ou je trace y = k et je lis les abscisses des points d\'intersection).',
'fonctions2/var':'Je lis la courbe de gauche à droite : elle monte, f est croissante ; elle descend, f est décroissante.',
'fonctions2/exo':'Image : on part de x. Antécédent ou équation : on part de y. Le maximum est une valeur de y.',
'reference2/carre':'x² = k : deux solutions si k > 0, une si k = 0, aucune si k < 0. Sur les négatifs, la fonction carré inverse l\'ordre.',
'reference2/inv':'La fonction inverse est décroissante sur chaque intervalle où elle est définie : elle inverse l\'ordre.',
'reference2/affine':'a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁), puis b avec un point. Le signe de ax + b change en x = −b/a.',
'reference2/exo':'a d\'abord, puis b avec un point, puis on écrit f(x) avant de l\'utiliser.',
'vecteurs2a/chasles':'Je change les « − XY » en « + YX », puis j\'enchaîne : la fin d\'un vecteur est le début du suivant.',
'vecteurs2a/somme':'Je pars de A et je reporte les vecteurs bout à bout, en comptant les carreaux (droite/gauche, haut/bas).',
'vecteurs2a/colin':'Je cherche k tel que v = ku : le même k doit marcher pour tous les termes.',
'vecteurs2a/milieu':'I milieu de [AB] ⟺ AI = IB. ABCD parallélogramme ⟺ AB = DC (attention à l\'ordre des lettres).',
'vecteurs2a/exo':'Chasles pour faire apparaître les bons vecteurs, puis je factorise. « En déduire » : je cite la propriété (colinéaires donc parallèles ou alignés).',
'vecteurs2/lire':'Coordonnées d\'un vecteur : arrivée moins départ, pour x puis pour y.',
'vecteurs2/calc':'Je calcule coordonnée par coordonnée, en gardant les parenthèses autour des négatifs.',
'vecteurs2/colin':'u et v colinéaires ⟺ xy′ − x′y = 0. Trois points alignés ⟺ AB et AC colinéaires.',
'vecteurs2/milieuR':'Milieu : moyenne des abscisses et moyenne des ordonnées. À l\'envers : x_B = 2x_I − x_A.',
'vecteurs2/exoR':'Je calcule les vecteurs dans un repère, je compare, puis je conclus avec la propriété du cours.',
'droites2/milieu':'Milieu : moyennes. Distance : √(écart en x² + écart en y²). Rectangle : réciproque de Pythagore.',
'droites2/eqd':'m = (y_B − y_A) ÷ (x_B − x_A), puis p en remplaçant x et y par un point de la droite.',
'droites2/sys':'J\'élimine une inconnue (combinaison ou substitution), je trouve l\'autre, puis je vérifie dans les deux équations.',
'droites2/exo':'Équation de (AB) d\'abord, puis je teste C : s\'il vérifie l\'équation, les trois points sont alignés.',
'evol2/cm':'Hausse de t % : × (1 + t/100). Baisse : × (1 − t/100). Pour revenir en arrière, je divise par le coefficient.',
'evol2/succ':'Je multiplie les coefficients (je n\'additionne pas les pourcentages), puis taux = (CM − 1) × 100.',
'evol2/prop':'p % de N : N × p/100. Proportion de proportion : je multiplie les proportions.',
'evol2/exo':'Un coefficient par évolution, je les multiplie, puis je transforme le coefficient global en taux.',
'stats2/moy':'Moyenne = somme des (valeur × effectif) ÷ effectif total. Jamais la moyenne des moyennes.',
'stats2/med':'Je range d\'abord la série. Médiane au milieu ; Q₁ au rang n/4 et Q₃ au rang 3n/4 (arrondis au-dessus).',
'stats2/transf':'Ajouter k décale la moyenne de k mais ne change pas la dispersion. Multiplier par k multiplie les deux.',
'stats2/exo':'Je range la série une fois, puis je l\'utilise pour la médiane et les quartiles.',
'probas2/p':'P(Ā) = 1 − P(A). P(A ∪ B) = P(A) + P(B) − P(A ∩ B), car l\'intersection est comptée deux fois.',
'probas2/tab':'∩ : une seule case du tableau. ∪ : j\'additionne les cases concernées sans compter deux fois la même.',
'probas2/des':'Avec deux dés, il y a 36 issues. « Au moins un » : je passe souvent par le contraire.',
'probas2/exo':'Je lis les effectifs dans le tableau, puis j\'applique la formule de P(A ∪ B) et le contraire.',
'degre1/delta':'Δ = b² − 4ac, avec des parenthèses autour des négatifs. Le signe de Δ donne le nombre de racines.',
'degre1/canon':'α = −b/(2a), puis β = f(α). Si a > 0 le sommet est un minimum, si a < 0 un maximum.',
'degre1/signe':'Je trouve les racines. Le trinôme a le signe de a à l\'extérieur des racines, le signe contraire entre.',
'degre1/exo':'Δ, puis les racines, puis la forme factorisée a(x − x₁)(x − x₂), qui donne le signe.',
'suites1/terme':'Formule explicite : je remplace n. Récurrence : je calcule les termes un par un, sans en sauter.',
'suites1/arith':'u_n = u₀ + nr. Somme = nombre de termes × (premier + dernier) ÷ 2.',
'suites1/geom':'u_n = u₀ × qⁿ. Somme des n + 1 premiers termes : u₀ × (1 − qⁿ⁺¹) ÷ (1 − q).',
'suites1/exo':'Je calcule quelques termes, je reconnais « + r » ou « × q », puis j\'utilise la formule explicite.',
'deriv1/taux':'Taux = (f(b) − f(a)) ÷ (b − a). Le nombre dérivé est la limite de ce taux quand l\'écart tend vers 0.',
'deriv1/limdef':'J\'écris f(a + h) − f(a), je développe, je divise par h (h ≠ 0), puis j\'écris lim avec h → 0 en dessous devant l\'expression, à chaque ligne, jusqu\'à pouvoir remplacer h par 0.',
'deriv1/tangr':'Je calcule f(a), puis f′(x) et f′(a). J\'écris T : y = f′(a)(x − a) + f(a), puis je développe en y = mx + p.',
'deriv1/deriv':'Je repère la forme : u × v, u/v, uⁿ, √u, e^u, cos u, sin u. Formules : (uv)′ = u′v + uv′ ; (u/v)′ = (u′v − uv′)/v² ; (√u)′ = u′/(2√u) ; (cos u)′ = −u′ sin u ; (sin u)′ = u′ cos u. Puis je remplace x.',
'deriv1/tang':'Tangente en a : y = f′(a)(x − a) + f(a). Je calcule f′(a) et f(a) séparément, puis je développe.',
'deriv1/exo':'f′(x), puis f′(a) (la pente) et f(a) (le point), puis la formule de la tangente.',
'variations1/sens':'Je calcule f′, j\'étudie son signe (tableau de signes), puis j\'en déduis les variations de f.',
'variations1/extr':'L\'extremum est là où f′ s\'annule en changeant de signe. Je calcule ensuite f en ce point.',
'variations1/opti':'J\'écris la quantité à optimiser en fonction de x, je dérive, je cherche où la dérivée change de signe.',
'variations1/exo':'f′, ses racines, son signe, puis le tableau de variations qui donne les extremums.',
'expo1/regles':'e^a × e^b = e^(a+b), e^a ÷ e^b = e^(a−b), (e^a)^n = e^(na). Je travaille seulement sur les exposants.',
'expo1/eq':'e^A = e^B ⟺ A = B : j\'égale les exposants, puis je résous l\'équation obtenue.',
'expo1/deriv':'(e^u)′ = u′e^u. Comme e^x > 0, le signe de f′ ne dépend que de l\'autre facteur.',
'expo1/exo':'Formule (uv)′, je factorise par eˣ, et le signe de f′ vient du facteur polynôme.',
'trigo1/rad':'180° = π rad : je multiplie par π/180 pour passer en radians, par 180/π pour revenir en degrés.',
'trigo1/princ':'J\'ajoute ou je retire des tours de 2π jusqu\'à arriver dans ]−π ; π].',
'trigo1/val':'Je place l\'angle sur le cercle : le cosinus est l\'abscisse du point, le sinus est l\'ordonnée.',
'prodscal1/coord':'u · v = xx′ + yy′. Orthogonaux ⟺ produit scalaire nul.',
'prodscal1/angle':'u · v = ‖u‖ × ‖v‖ × cos θ. Et ‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖².',
'prodscal1/kashi':'BC² = AB² + AC² − 2 × AB × AC × cos Â. Le signe de AB² + AC² − BC² dit si Â est aigu ou obtus.',
'prodscal1/exo':'Coordonnées des vecteurs, produit scalaire, puis conclusion : nul ⟺ angle droit.',
'droites1/cart':'ax + by + c = 0 : vecteur directeur (−b ; a). Pour c, je remplace x et y par un point de la droite.',
'droites1/normal':'ax + by + c = 0 : vecteur normal (a ; b). Deux droites sont perpendiculaires si leurs vecteurs normaux sont orthogonaux.',
'droites1/cercle':'(x − a)² + (y − b)² = R². Forme développée : je complète les carrés pour retrouver le centre et le rayon.',
'droites1/exo':'Un vecteur perpendiculaire à d est normal à d : il donne a et b, puis un point donne c.',
'condi1/arbre':'Je multiplie le long d\'un chemin. P(B) : j\'additionne tous les chemins qui finissent par B.',
'condi1/table':'« Sachant F » : je ne regarde que la ligne (ou la colonne) F, et je divise par son total.',
'condi1/indep':'Indépendants ⟺ P(A ∩ B) = P(A) × P(B). « Au moins une fois » : 1 − P(aucune fois).',
'condi1/exo':'Chemins de l\'arbre, puis probabilités totales, puis P_B(A) = P(A ∩ B) ÷ P(B).',
'va1/loi':'La somme des probabilités vaut 1. E(X) = somme des xᵢ × pᵢ. V(X) = E(X²) − E(X)².',
'va1/jeu':'Gain algébrique = gain − mise. Le jeu est favorable si E(G) > 0, équitable si E(G) = 0.',
'va1/exo':'Valeurs de X (sans oublier la mise), loi de probabilité, puis espérance et conclusion.'
});


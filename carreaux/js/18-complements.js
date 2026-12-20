/* ---------- seconde : niveau expert (calcul littéral, équations, inéquations) ---------- */
const MO4=v=>v<0?'−':'+',AB4=v=>Math.abs(v);
const P24=(a,b,c)=>{let s='';const t=(k,v,first)=>{if(!k)return'';const n=AB4(k),co=n===1&&v?'':NT(n);return(first?(k<0?'−':''):` ${MO4(k)} `)+co+v};s+=t(a,'x²',true);s+=t(b,'x',!s);s+=t(c,'',!s);return s||'0'};
const LIN4=(a,b)=>P24(0,a,b);
const PL4=(a,b)=>`(${LIN4(a,b)})`;
const sgTab4=(roots,signs,lab)=>`<table class="sg"><tr><th>x</th><td>−∞</td>${roots.map(r=>`<td></td><td>${r}</td>`).join('')}<td></td><td>+∞</td></tr>${signs.map(([n,s])=>`<tr><th>${n}</th><td></td>${s.map(v=>`<td>${v}</td>`).join('')}<td></td></tr>`).join('')}</table>`;
SKL.litteral2.splice(3,0,{id:'expert',t:'Calcul littéral avancé',g(r,L){
 const nz=()=>{let v;do{v=ri(r,-5,5)}while(!v);return v};
 if(L===1){const a=ri(r,2,5),b=nz(),c=ri(r,2,4),d=nz();  const x2=a*a-c*c,x1=2*a*b,x0=b*b+d*d,ok=P24(x2,x1,x0);
  const ch=shuf(r,[...new Set([ok,P24(x2,x1,b*b-d*d),P24(a*a+c*c,x1,x0),P24(x2,a*b,x0)])]);
  return CH(`Développe et réduis A = ${PL4(a,b)}² − ${PL4(c,d)}${PL4(c,-d)}.`,ch,ok,`<p>${PL4(a,b)}² est une identité remarquable, et ${PL4(c,d)}${PL4(c,-d)} = (${c}x)² − ${AB4(d)}² aussi.</p>`+rows(['A','=',`${P24(a*a,2*a*b,b*b)} − (${P24(c*c,0,-d*d)})`],['','=',`${P24(a*a,2*a*b,b*b)} − ${c*c}x² + ${d*d}`],['','=',ok])+`<p>Attention au signe moins devant la parenthèse : il change tous les signes.</p>`)}
 if(L===2){const a=ri(r,1,4),b=nz(),c=ri(r,1,4),d=nz(),e=ri(r,1,4),f=nz();if(c===e)return this.g(r,L);
  const ok=`${PL4(a,b)}${PL4(c-e,d-f)}`;const ch=shuf(r,[...new Set([ok,`${PL4(a,b)}${PL4(c+e,d+f)}`,`${PL4(a,b)}${PL4(c-e,d+f)}`,`${PL4(c,d)}${PL4(e,f)}`])]);
  return CH(`Factorise B = ${PL4(a,b)}${PL4(c,d)} − ${PL4(a,b)}${PL4(e,f)}.`,ch,ok,`<p>Le facteur commun est ${PL4(a,b)}. On le met en facteur, puis on réduit le second facteur sans oublier le signe moins.</p>`+rows(['B','=',`${PL4(a,b)}[${PL4(c,d)} − ${PL4(e,f)}]`],['','=',`${PL4(a,b)}(${LIN4(c,d)} − ${e===1?'':e}x ${f>0?'−':'+'} ${AB4(f)})`],['','=',ok]))}
 if(L===3){const a=ri(r,2,4),b=nz(),c=ri(r,1,3),d=nz();if(a===c)return this.g(r,L);
  const f1=`${PL4(a-c,b-d)}`,f2=`${PL4(a+c,b+d)}`,ok=f1+f2;const ch=shuf(r,[...new Set([ok,`${PL4(a-c,b+d)}${PL4(a+c,b-d)}`,`${PL4(a-c,b-d)}²`,`${PL4(a+c,b+d)}²`])]);
  return CH(`Factorise C = ${PL4(a,b)}² − ${PL4(c,d)}².`,ch,ok,`<p>C est de la forme U² − V² avec U = ${LIN4(a,b)} et V = ${LIN4(c,d)}. On utilise U² − V² = (U − V)(U + V).</p>`+rows(['C','=',`[${PL4(a,b)} − ${PL4(c,d)}][${PL4(a,b)} + ${PL4(c,d)}]`],['','=',ok]))}
 const a=ri(r,2,5),b=nz(),k=ri(r,2,4);const u=k*a,v=k*b;// k(ax+b)² − (ax+b) = (ax+b)(k(ax+b) − 1)
 const ok=`${PL4(a,b)}${PL4(u,v-1)}`;const ch=shuf(r,[...new Set([ok,`${PL4(a,b)}${PL4(u,v)}`,`${PL4(a,b)}${PL4(u,v+1)}`,`${k}${PL4(a,b)}²`])]);
 return CH(`Factorise D = ${k}${PL4(a,b)}² − ${PL4(a,b)}.`,ch,ok,`<p>Le facteur commun est ${PL4(a,b)} : ${k}${PL4(a,b)}² = ${PL4(a,b)} × ${k}${PL4(a,b)} et ${PL4(a,b)} = ${PL4(a,b)} × 1.</p>`+rows(['D','=',`${PL4(a,b)}[${k}${PL4(a,b)} − 1]`],['','=',`${PL4(a,b)}(${LIN4(u,v)} − 1)`],['','=',ok])+`<p>Piège classique : il reste « − 1 », pas « 0 ».</p>`)}});
SKL.equations2.splice(3,0,{id:'expert',t:'Équations et inéquations avancées',g(r,L){
 if(L===1){let x,p,q,k;do{p=ri(r,2,5);q=ri(r,2,5);x=ri(r,-6,9);k=ri(r,-3,4)}while(p===q||!k||(x-k)%q||x%p);const s=x/p+(x-k)/q;
  return Q(`Résous ${fr('x',p)} + ${fr(`x ${MO4(-k)} ${AB4(k)}`,q)} = ${NT(s)}.`,x,`<p>On multiplie les deux membres par ${p*q} (dénominateur commun) pour supprimer les fractions.</p>`+rows([`${q}x + ${p}(x ${MO4(-k)} ${AB4(k)})`,'=',NT(s*p*q)],[`${q+p}x ${MO4(-p*k)} ${AB4(p*k)}`,'=',NT(s*p*q)],[`${q+p}x`,'=',NT(s*p*q+p*k)],['x','=',fr(NT(s*p*q+p*k),q+p)],['x','=',NT(x)]))}
 if(L===2){let a,b,c,d;do{a=ri(r,1,4);b=ri(r,-8,8);c=ri(r,1,4);d=ri(r,-8,8)}while(!b||b%a||(-b/a)*c+d===0||a*d===b*c);const x=-b/a,fb=-d/c;
  return Q(`Résous ${fr(LIN4(a,b),LIN4(c,d))} = 0.`,x,`<p>Valeur interdite : ${LIN4(c,d)} = 0 donne x = ${fsimpH(-d,c)}. Un quotient est nul quand son numérateur est nul et son dénominateur non nul.</p>`+rows([LIN4(a,b),'=','0'],[`${a===1?'':a}x`,'=',NT(-b)],['x','=',NT(x)])+`<p>${NT(x)} n'est pas la valeur interdite, donc S = {${NT(x)}}.</p>`)}
 if(L===3){let a,b,c,d;do{a=ri(r,1,3)*(r()<.5?1:-1);b=ri(r,-6,6);c=ri(r,1,3);d=ri(r,-6,6)}while(!b||!d||b%a||d%c||-b/a===-d/c);const x1=-b/a,x2=-d/c,lo=Math.min(x1,x2),hi=Math.max(x1,x2),le=r()<.5;
  const outside=a*c>0,ok=(le?!outside:outside)?`[${NT(lo)} ; ${NT(hi)}]`:`]−∞ ; ${NT(lo)}] ∪ [${NT(hi)} ; +∞[`,bad=(le?!outside:outside)?`]−∞ ; ${NT(lo)}] ∪ [${NT(hi)} ; +∞[`:`[${NT(lo)} ; ${NT(hi)}]`;
  const s1=x=>a*x+b>0?'+':'−',s2=x=>c*x+d>0?'+':'−',pts=[lo-1,lo,(lo+hi)/2,hi,hi+1];
  const row=f=>pts.map((x,i)=>i===1||i===3?(Math.abs(f(x))<1e-9?'0':'|'):(f(x)>0?'+':'−'));
  return CH(`Résous ${PL4(a,b)}${PL4(c,d)} ${le?'≤':'≥'} 0.`,shuf(r,[ok,bad,`[${NT(lo)} ; +∞[`,`]−∞ ; ${NT(hi)}]`]),ok,`<p>On cherche où chaque facteur s'annule : ${LIN4(a,b)} s'annule en ${NT(x1)}, et ${LIN4(c,d)} s'annule en ${NT(x2)}. Puis on dresse le tableau de signes.</p>`+sgTab4([NT(lo),NT(hi)],[[LIN4(a,b),row(x=>a*x+b)],[LIN4(c,d),row(x=>c*x+d)],['produit',row(x=>(a*x+b)*(c*x+d))]])+`<p>On garde les x où le produit est ${le?'négatif ou nul':'positif ou nul'} : S = ${ok}.</p>`)}
 let p,q;do{p=ri(r,1,6);q=ri(r,-5,5)}while(!q||q===p||q===-p);// x² − p² = (x − p)(x + q) → (x−p)(x+p) − (x−p)(x+q) = (x−p)(p−q) = 0 → x = p
 const ok=`S = {${p}}`,ch=shuf(r,[ok,`S = {${p} ; ${n2s(-q)}}`,`S = {${n2s(-p)} ; ${p}}`,`S = {${n2s(-q)}}`]);
 return CH(`Résous x² − ${p*p} = ${PL4(1,-p)}${PL4(1,q)}.`,ch,ok,`<p>On ne développe pas : on factorise. x² − ${p*p} = (x − ${p})(x + ${p}), puis on passe tout à gauche.</p>`+rows([`(x − ${p})(x + ${p}) − (x − ${p})${PL4(1,q)}`,'=','0'],[`(x − ${p})[(x + ${p}) − ${PL4(1,q)}]`,'=','0'],[`(x − ${p}) × ${NT(p-q)}`,'=','0'],['x','=',String(p)])+`<p>Piège : diviser par (x − ${p}) ferait perdre la solution x = ${p}.</p>`)}});
Object.assign(METH,{'litteral2/expert':'Repère la structure avant de calculer : identité remarquable, facteur commun caché, différence de deux carrés.','equations2/expert':'Fractions : multiplie par le dénominateur commun. Quotient : valeur interdite d\'abord. Produit : tableau de signes. Jamais diviser par une expression qui peut être nulle.'});
LL.litteral2=(LL.litteral2||'')+`<h3>Pour aller plus loin</h3><div class="rule">Avant de développer ou de factoriser, cherche la <b>structure</b> : un facteur commun (même entre parenthèses), une identité remarquable, une différence de deux carrés U² − V².</div>
<p class="ex"><span class="note">Exemple 1</span>Factoriser A = (2x + 1)(x − 3) − (2x + 1)(4x + 5).</p>${rows(['A','=','(2x + 1)[(x − 3) − (4x + 5)]'],['','=','(2x + 1)(x − 3 − 4x − 5)'],['','=','(2x + 1)(−3x − 8)'])}
<p class="ex"><span class="note">Exemple 2</span>Factoriser B = (3x − 1)² − (x + 2)², de la forme U² − V².</p>${rows(['B','=','[(3x − 1) − (x + 2)][(3x − 1) + (x + 2)]'],['','=','(2x − 3)(4x + 1)'])}
<p class="ex"><span class="note">Exemple 3</span>Factoriser C = 3(x + 2)² − (x + 2) : le facteur commun est (x + 2).</p>${rows(['C','=','(x + 2)[3(x + 2) − 1]'],['','=','(x + 2)(3x + 5)'])}<p class="tip">Coup de pouce : quand un terme est exactement le facteur commun, il reste 1 (et pas 0) dans le crochet.</p>`;
LL.equations2=(LL.equations2||'')+`<h3>Équations avec des fractions</h3><div class="rule">On multiplie les deux membres par le dénominateur commun pour se ramener à une équation sans fraction.</div>
<p class="ex"><span class="note">Exemple</span>Résoudre ${fr('x',3)} + ${fr('x − 1',2)} = 4.</p>${rows(['2x + 3(x − 1)','=','24'],['5x − 3','=','24'],['5x','=','27'],['x','=',fr(27,5)])}
<h3>Équations quotient</h3><div class="rule">${fr('A','B')} = 0 équivaut à A = 0 et B ≠ 0. On cherche d'abord la valeur interdite (B = 0).</div>
<h3>Inéquations produit : le tableau de signes</h3><div class="rule">Pour résoudre (ax + b)(cx + d) ≤ 0 : on cherche où chaque facteur s'annule, on donne le signe de chaque facteur (signe de a à droite de sa racine), puis le signe du produit par la règle des signes.</div>
<p class="ex"><span class="note">Exemple</span>Résoudre (x − 2)(3 − x) ≥ 0.</p>${sgTab4(['2','3'],[['x − 2',['−','0','+','|','+']],['3 − x',['+','|','+','0','−']],['produit',['−','0','+','0','−']]])}<p>Le produit est positif ou nul entre les racines : S = [2 ; 3].</p>
<p class="tip">Piège : ne jamais diviser les deux membres par une expression qui contient x, elle peut être nulle ou négative.</p>`;

/* ---------- seconde : niveau expert, suite ---------- */
const X5={nz:(r,a,b)=>{let v;do{v=ri(r,a,b)}while(!v);return v},sq:n=>{let k=1,m=n;for(let i=2;i*i<=m;i++)while(m%(i*i)===0){m/=i*i;k*=i}return[k,m]},
 rt:(k,m)=>m===1?String(k):(k===1?'':k)+'√'+m,pt:(x,y)=>`(${n2s(x)} ; ${n2s(y)})`,pct:v=>(v>0?'+':'')+NT(v)+' %',
 lin:(m,p)=>m===0?`y = ${NT(p)}`:`y = ${m===1?'':m===-1?'−':NT(m)}x${p?` ${p<0?'−':'+'} ${NT(Math.abs(p))}`:''}`,ins:(arr,id,sk)=>{const i=arr.findIndex(s=>s.id==='exo');arr.splice(i<0?arr.length:i,0,sk)}};
X5.ins(SKL.racines2,'expert',{id:'expert',t:'Calculs avancés (racines, puissances)',g(r,L){
 if(L===1){const b=pick(r,[2,3,5,6,7]),a=ri(r,2,5),c=ri(r,2,5),s=r()<.5?1:-1,k=a+s*c;if(!k)return this.g(r,L);const ok=X5.rt(k,b).replace(/^-/,'−');
  return CH(`Écris A = √${a*a*b} ${s>0?'+':'−'} √${c*c*b} sous la forme a√${b}.`,shuf(r,[...new Set([ok,`√${a*a*b+s*c*c*b}`,X5.rt(a*c,b),X5.rt(a+c,b*2)])]),ok,`<p>On fait apparaître le plus grand carré possible sous chaque racine : ${a*a*b} = ${a*a} × ${b} et ${c*c*b} = ${c*c} × ${b}.</p>`+rows(['A','=',`√${a*a} × √${b} ${s>0?'+':'−'} √${c*c} × √${b}`],['','=',`${a}√${b} ${s>0?'+':'−'} ${c}√${b}`],['','=',ok])+`<p>Attention : √a + √b n'est pas égal à √(a + b).</p>`)}
 if(L===2){const b=pick(r,[2,3,5,7]),a=ri(r,2,9)*(r()<.4?b:1),g=gcd(a,b),ok=a%b===0?X5.rt(a/b,b):`${fr(`${a/g}√${b}`,b/g)}`;
  return CH(`Écris B = ${fr(a,'√'+b)} sans racine carrée au dénominateur.`,shuf(r,[...new Set([ok,fr(a,b),`${a}√${b}`,fr(`√${a}`,b)])]),ok,`<p>On multiplie le numérateur et le dénominateur par √${b}, car √${b} × √${b} = ${b}.</p>`+rows(['B','=',fr(`${a} × √${b}`,`√${b} × √${b}`)],['','=',fr(`${a}√${b}`,b)],['','=',ok]))}
 if(L===3){const n=ri(r,2,6),m=ri(r,1,5),k=ri(r,1,4),e=n+2*m-3*k;
  return Q(`Écris C = ${fr(`2<sup>${n}</sup> × 4<sup>${m}</sup>`,`8<sup>${k}</sup>`)} sous la forme 2<sup>p</sup>. Donne p.`,e,`<p>On écrit tout en puissances de 2 : 4 = 2² et 8 = 2³.</p>`+rows(['C','=',fr(`2<sup>${n}</sup> × 2<sup>${2*m}</sup>`,`2<sup>${3*k}</sup>`)],['','=',fr(`2<sup>${n+2*m}</sup>`,`2<sup>${3*k}</sup>`)],['','=',`2<sup>${n+2*m} − ${3*k}</sup>`],['','=',`2<sup>${n2s(e)}</sup>`]))}
 let a,b;do{a=ri(r,2,12);b=ri(r,2,12)}while(a===b);const [k,m]=X5.sq(a*b),inner=X5.rt(2*k,m),ok=`${a+b} + ${inner}`;
 return CH(`Développe et simplifie D = (√${a} + √${b})².`,shuf(r,[...new Set([ok,String(a+b),`${a+b} + √${a*b}`,`${a+b} + ${X5.rt(k,m)}`])]),ok,`<p>On utilise (u + v)² = u² + 2uv + v², avec (√${a})² = ${a}.</p>`+rows(['D','=',`${a} + 2√${a}√${b} + ${b}`],['','=',`${a+b} + 2√${a*b}`],['','=',ok]))}});
X5.ins(SKL.reference2,'expert',{id:'expert',t:'Fonctions de référence : comparer et résoudre',g(r,L){
 if(L===1){const a=-ri(r,2,9),b=-ri(r,2,9);if(a===b)return this.g(r,L);const sq=r()<.5,ok=sq?(a*a>b*b?'>':'<'):(1/a>1/b?'>':'<');
  return CH(`Sans calculer, compare ${sq?`(${n2s(a)})² et (${n2s(b)})²`:`${fr('−1',-a)} et ${fr('−1',-b)}`}.`,['<','>','='],ok,sq?`<p>La fonction carré est décroissante sur ]−∞ ; 0] : elle inverse l'ordre. ${n2s(Math.min(a,b))} < ${n2s(Math.max(a,b))} donne (${n2s(Math.min(a,b))})² > (${n2s(Math.max(a,b))})².</p>`:`<p>La fonction inverse est décroissante sur ]−∞ ; 0[ : elle inverse l'ordre. ${n2s(Math.min(a,b))} < ${n2s(Math.max(a,b))} donne ${fr('−1',-Math.min(a,b))} > ${fr('−1',-Math.max(a,b))}</p>`)}
 if(L===2){const k=ri(r,2,9),K=k*k,t=pick(r,['≤','<','≥','>']),inside=t==='≤'||t==='<',st=t.length===1&&(t==='≤'||t==='≥'),o1=st?'[':']',o2=st?']':'[';
  const ok=inside?`${o1}−${k} ; ${k}${o2}`:`]−∞ ; −${k}${st?']':'['} ∪ ${st?'[':']'}${k} ; +∞[`,bad=inside?`]−∞ ; −${k}${st?']':'['} ∪ ${st?'[':']'}${k} ; +∞[`:`${o1}−${k} ; ${k}${o2}`;
  return CH(`Résous x² ${t} ${K}.`,shuf(r,[ok,bad,`${o1}0 ; ${k}${o2}`,`]−∞ ; ${k}${o2}`]),ok,`<p>x² vaut ${K} en −${k} et en ${k}. La parabole est ${inside?'en dessous':'au-dessus'} de la droite horizontale de hauteur ${K} ${inside?'entre':'à l\'extérieur de'} ces deux valeurs.</p><p>Solution : ${ok}</p>`)}
 if(L===3){const k=ri(r,2,8),t=pick(r,['≥','>']),ok=`]0 ; ${fr(1,k)}${t==='≥'?']':'['}`;
  return CH(`Résous ${fr(1,'x')} ${t} ${k} sur ]0 ; +∞[.`,shuf(r,[ok,`[${fr(1,k)} ; +∞[`,`]−∞ ; ${fr(1,k)}]`,`]0 ; ${k}]`]),ok,`<p>Sur ]0 ; +∞[, la fonction inverse est décroissante. ${fr(1,'x')} vaut ${k} en ${fr(1,k)}, et ${fr(1,'x')} est plus grand quand x est plus petit (mais positif).</p><p>Solution : ${ok}</p>`)}
 const a=-ri(r,1,5),b=ri(r,1,5),M=Math.max(a*a,b*b),ok=`[0 ; ${M}]`;
 return CH(`On sait que ${n2s(a)} ≤ x ≤ ${b}. Quel est le meilleur encadrement de x² ?`,shuf(r,[...new Set([ok,`[${Math.min(a*a,b*b)} ; ${M}]`,`[${n2s(-a*a)} ; ${b*b}]`,`[${a*a} ; ${b*b}]`])]),ok,`<p>Piège : l'intervalle contient 0, où la fonction carré atteint son minimum. Le plus petit x² vaut donc 0, et le plus grand est atteint à l'extrémité la plus éloignée de 0, ici ${M}.</p>`)}});
X5.ins(SKL.evol2,'expert',{id:'expert',t:'Évolutions : taux global et réciproque',g(r,L){
 if(L===1){const a=pick(r,[5,10,15,20,25,30,40,50]),b=pick(r,[-5,-10,-15,-20,-25,-30,10,20,40]),cm=rd((1+a/100)*(1+b/100)),t=rd((cm-1)*100);
  return Q(`Un prix augmente de ${a} %, puis ${b>0?'augmente':'baisse'} de ${Math.abs(b)} %. Quel est le taux d'évolution global (en %) ?`,t,`<p>On multiplie les coefficients multiplicateurs, on n'additionne pas les pourcentages.</p>`+rows(['CM','=',`${NT(1+a/100)} × ${NT(1+b/100)}`],['','=',NT(cm)])+`<p>Taux global : ${NT(cm)} − 1 = ${NT(rd(cm-1))}, soit ${X5.pct(t)}.</p>`)}
 if(L===2){const t=pick(r,[5,8,10,12,15,20,25,30,35,40,45,50,60,75,80,100]),cr=1/(1+t/100),v=Math.round((cr-1)*10000)/100;
  return Q(`Après une hausse de ${t} %, de combien (en %) faut-il baisser pour revenir au prix de départ ? Arrondis au centième, sans signe.`,Math.abs(v),`<p>Le coefficient réciproque est l'inverse : ${fr(1,NT(1+t/100))}.</p>`+rows(['CM','=',fr(1,NT(1+t/100))],['','≈',NT(Math.round(cr*10000)/10000)])+`<p>Taux : ${NT(Math.round(cr*10000)/10000)} − 1 ≈ ${NT(v/100)}, soit une baisse d'environ ${NT(Math.abs(v))} %. Ce n'est pas ${t} % !</p>`)}
 if(L===3){const t=pick(r,[2,3,5,10]),n=ri(r,3,6),cm=Math.pow(1+t/100,n),v=Math.round((cm-1)*1000)/10;
  return Q(`Une population augmente de ${t} % par an pendant ${n} ans. Quel est le taux global, en %, arrondi au dixième ?`,v,`<p>${n} hausses de ${t} % : on multiplie ${n} fois par ${NT(1+t/100)}.</p>`+rows(['CM','=',`${NT(1+t/100)}<sup>${n}</sup>`],['','≈',NT(Math.round(cm*10000)/10000)])+`<p>Taux global ≈ +${NT(v)} %, plus que ${n} × ${t} = ${n*t} %.</p>`)}
 const t=pick(r,[10,15,20,25,30,40]),P=ri(r,4,30)*20,F=rd(P*(1-t/100));
 return Q(`Après une remise de ${t} %, un article coûte ${NT(F)} €. Quel était son prix avant la remise (en €) ?`,P,`<p>Prix initial × ${NT(1-t/100)} = ${NT(F)}. On divise par le coefficient, on n'ajoute pas ${t} % !</p>`+rows(['Prix initial','=',fr(NT(F),NT(1-t/100))],['','=',NT(P)]))}});
X5.ins(SKL.vecteurs2,'expert',{id:'expert',t:'Vecteurs dans un repère : alignement et constructions',g(r,L){
 const P=()=>[ri(r,-6,6),ri(r,-6,6)];
 if(L===1){const A=P(),u=[X5.nz(r,-4,4),X5.nz(r,-4,4)],k=pick(r,[-2,2,3,-1]),ok=r()<.5,B=[A[0]+u[0],A[1]+u[1]],C=[A[0]+k*u[0]+(ok?0:1),A[1]+k*u[1]];
  const ab=[B[0]-A[0],B[1]-A[1]],ac=[C[0]-A[0],C[1]-A[1]],det=ab[0]*ac[1]-ab[1]*ac[0];
  return YN(`A${X5.pt(...A)}, B${X5.pt(...B)} et C${X5.pt(...C)}. Les points A, B et C sont-ils alignés ?`,det===0,`<p>On calcule les coordonnées de AB→${X5.pt(...ab)} et AC→${X5.pt(...ac)}, puis leur déterminant.</p>`+rows(['det','=',`${PR(ab[0])} × ${PR(ac[1])} − ${PR(ab[1])} × ${PR(ac[0])}`],['','=',n2s(det)])+`<p>${det===0?'Le déterminant est nul : les vecteurs sont colinéaires, donc A, B et C sont alignés.':'Le déterminant n\'est pas nul : A, B et C ne sont pas alignés.'}</p>`)}
 if(L===2){const a=pick(r,[1,2,3]),b=pick(r,[4,8,12,9,18]);const p=a*b,m=Math.sqrt(p);if(m%1)return this.g(r,L);const ok=`m = −${m} ou m = ${m}`;
  return CH(`Pour quelles valeurs de m les vecteurs u→(${a} ; m) et v→(m ; ${b}) sont-ils colinéaires ?`,shuf(r,[ok,`m = ${m}`,`m = ${p}`,`m = ${fsimpH(b,a)}`]),ok,`<p>Colinéaires si et seulement si le déterminant est nul.</p>`+rows([`${a} × ${b} − m × m`,'=','0'],['m²','=',String(p)],['m','=',`−${m} ou ${m}`]))}
 if(L===3){const A=P(),B=P(),C=P(),D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]],ok=X5.pt(...D);
  return CH(`A${X5.pt(...A)}, B${X5.pt(...B)}, C${X5.pt(...C)}. Quelles sont les coordonnées de D pour que ABCD soit un parallélogramme ?`,shuf(r,[...new Set([ok,X5.pt(B[0]+C[0]-A[0],B[1]+C[1]-A[1]),X5.pt(A[0]+B[0]-C[0],A[1]+B[1]-C[1]),X5.pt(C[0]-A[0],C[1]-A[1]),X5.pt(D[0]+1,D[1]),X5.pt(D[0],D[1]+2),X5.pt(-D[0],-D[1]+1)])].slice(0,4)),ok,`<p>ABCD est un parallélogramme si et seulement si AB→ = DC→, c'est-à-dire AD→ = BC→. Donc D = A + BC→.</p>`+rows(['x<sub>D</sub>','=',`${n2s(A[0])} + (${n2s(C[0])} − ${PR(B[0])})`],['','=',n2s(D[0])])+rows(['y<sub>D</sub>','=',`${n2s(A[1])} + (${n2s(C[1])} − ${PR(B[1])})`],['','=',n2s(D[1])]))}
 const A=P(),B=P(),C=P(),M=[A[0]+2*(B[0]-A[0])-(C[0]-A[0]),A[1]+2*(B[1]-A[1])-(C[1]-A[1])],ok=X5.pt(...M);
 return CH(`A${X5.pt(...A)}, B${X5.pt(...B)}, C${X5.pt(...C)}. M est défini par AM→ = 2AB→ − AC→. Coordonnées de M ?`,shuf(r,[...new Set([ok,X5.pt(2*B[0]-C[0],2*B[1]-C[1]+1),X5.pt(M[0]-A[0],M[1]-A[1]),X5.pt(A[0]+2*B[0]-C[0],A[1]+2*B[1]-C[1]),X5.pt(M[0]+1,M[1]),X5.pt(M[0],M[1]-1),X5.pt(-M[0],M[1]+2)])].slice(0,4)),ok,`<p>On calcule AB→${X5.pt(B[0]-A[0],B[1]-A[1])} et AC→${X5.pt(C[0]-A[0],C[1]-A[1])}, puis 2AB→ − AC→, et on l'ajoute aux coordonnées de A.</p>`+rows(['x<sub>M</sub>','=',`${n2s(A[0])} + 2 × ${PR(B[0]-A[0])} − ${PR(C[0]-A[0])}`],['','=',n2s(M[0])])+rows(['y<sub>M</sub>','=',`${n2s(A[1])} + 2 × ${PR(B[1]-A[1])} − ${PR(C[1]-A[1])}`],['','=',n2s(M[1])]))}});
X5.ins(SKL.droites2,'expert',{id:'expert',t:'Droites : équations et intersections',g(r,L){
 if(L===1){const m=X5.nz(r,-4,4),p=ri(r,-6,6),x1=ri(r,-4,1),x2=x1+ri(r,1,4),A=[x1,m*x1+p],B=[x2,m*x2+p],ok=X5.lin(m,p);
  return CH(`Quelle est l'équation réduite de la droite (AB) avec A${X5.pt(...A)} et B${X5.pt(...B)} ?`,shuf(r,[...new Set([ok,X5.lin(-m,p),X5.lin(m,p+m),X5.lin(m+1,p)])]),ok,`<p>Coefficient directeur, puis ordonnée à l'origine avec un des points.</p>`+rows(['m','=',fr(`${n2s(B[1])} − ${PR(A[1])}`,`${n2s(B[0])} − ${PR(A[0])}`)],['','=',n2s(m)])+rows([`${n2s(A[1])}`,'=',`${n2s(m)} × ${PR(A[0])} + p`],['p','=',n2s(p)]))}
 if(L===2){let m1,m2,p1,p2,x;do{m1=X5.nz(r,-4,4);m2=X5.nz(r,-4,4);x=ri(r,-4,4);p1=ri(r,-6,6);p2=m1*x+p1-m2*x}while(m1===m2||Math.abs(p2)>12);const y=m1*x+p1,ok=X5.pt(x,y);
  return CH(`Les droites d : ${X5.lin(m1,p1)} et d' : ${X5.lin(m2,p2)} se coupent en quel point ?`,shuf(r,[...new Set([ok,X5.pt(y,x),X5.pt(x,m2*x+p2+1),X5.pt(-x,y),X5.pt(x+1,y),X5.pt(x,y-2),X5.pt(x+2,y+1)])].slice(0,4)),ok,`<p>Au point d'intersection, les deux y sont égaux.</p>`+rows([`${n2s(m1)}x ${p1<0?'−':'+'} ${Math.abs(p1)}`,'=',`${n2s(m2)}x ${p2<0?'−':'+'} ${Math.abs(p2)}`],[`${n2s(m1-m2)}x`,'=',n2s(p2-p1)],['x','=',n2s(x)])+`<p>Puis y = ${n2s(m1)} × ${PR(x)} ${p1<0?'−':'+'} ${Math.abs(p1)} = ${n2s(y)}.</p>`)}
 if(L===3){const a=ri(r,4,9),b=ri(r,2,6),x=ri(r,5,20),y=ri(r,5,20),n=x+y,T=a*x+b*y;if(a===b)return this.g(r,L);
  return Q(`Un cinéma vend ${n} places pour ${T} €. Le tarif plein coûte ${a} € et le tarif réduit ${b} €. Combien de places à tarif plein ont été vendues ?`,x,`<p>On note x les places pleines et y les réduites : x + y = ${n} et ${a}x + ${b}y = ${T}. On remplace y = ${n} − x.</p>`+rows([`${a}x + ${b}(${n} − x)`,'=',String(T)],[`${a-b}x + ${b*n}`,'=',String(T)],[`${a-b}x`,'=',String(T-b*n)],['x','=',String(x)]))}
 const m=X5.nz(r,-4,4),p=ri(r,-5,5),A=[ri(r,-4,4),ri(r,-6,6)],q=A[1]-m*A[0],ok=X5.lin(m,q);
 return CH(`Quelle est l'équation de la droite parallèle à d : ${X5.lin(m,p)} passant par A${X5.pt(...A)} ?`,shuf(r,[...new Set([ok,X5.lin(m,p),X5.lin(-m,A[1]+m*A[0]),X5.lin(m,A[1]),X5.lin(m,q+1),X5.lin(-m,q),X5.lin(m,q-2)])].slice(0,4)),ok,`<p>Deux droites parallèles ont le même coefficient directeur : y = ${n2s(m)}x + q. On trouve q avec A.</p>`+rows([n2s(A[1]),'=',`${n2s(m)} × ${PR(A[0])} + q`],['q','=',n2s(q)]))}});
X5.ins(SKL.stats2,'expert',{id:'expert',t:'Statistiques : moyennes pondérées et dispersion',g(r,L){
 if(L===1){const v=[ri(r,6,9),ri(r,10,12),ri(r,13,15),ri(r,16,19)],e=v.map(()=>ri(r,1,8)),N=e.reduce((a,b)=>a+b,0),S=v.reduce((a,x,i)=>a+x*e[i],0),m=Math.round(S/N*100)/100;
  return Q(`Notes : ${v.map((x,i)=>`${x} (${e[i]} élèves)`).join(', ')}. Calcule la moyenne, arrondie au centième.`,m,`<p>Moyenne pondérée : somme des (valeur × effectif) divisée par l'effectif total.</p>`+rows(['m','=',fr(v.map((x,i)=>`${x} × ${e[i]}`).join(' + '),e.join(' + '))],['','=',fr(S,N)],['','≈',NT(m)]))}
 if(L===2){const c=[1,2,3],n=[ri(r,6,14),ri(r,6,14)],t=ri(r,11,14),need=t*6-n[0]*1-n[1]*2;if(need%3||need/3>20||need<0)return this.g(r,L);
  return Q(`Coefficients : contrôle 1 (coeff. 1) : ${n[0]}, contrôle 2 (coeff. 2) : ${n[1]}. Quelle note faut-il au contrôle 3 (coeff. 3) pour avoir ${t} de moyenne ?`,need/3,`<p>Somme des coefficients : 6. Il faut que le total pondéré soit ${t} × 6 = ${t*6}.</p>`+rows([`${n[0]} + 2 × ${n[1]} + 3x`,'=',String(t*6)],['3x','=',String(need)],['x','=',String(need/3)]))}
 if(L===3){const s=Array.from({length:11},()=>ri(r,2,40)).sort((a,b)=>a-b),q1=s[2],q3=s[8];
  return Q(`Série rangée : ${s.join(' ; ')}. Calcule l'écart interquartile Q3 − Q1.`,q3-q1,`<p>11 valeurs. Q1 : rang ⌈11 ÷ 4⌉ = 3, Q1 = ${q1}. Q3 : rang ⌈3 × 11 ÷ 4⌉ = 9, Q3 = ${q3}.</p>`+rows(['Q3 − Q1','=',`${q3} − ${q1}`],['','=',String(q3-q1)])+`<p>Environ la moitié des valeurs est comprise entre Q1 et Q3.</p>`)}
 const m=ri(r,8,14),a=pick(r,[1.1,1.2,0.9]),b=pick(r,[2,-1,3]),M=rd(a*m+b);
 return Q(`Une série a pour moyenne ${m}. On multiplie chaque valeur par ${NT(a)} puis on ${b<0?'retire':'ajoute'} ${Math.abs(b)}. Quelle est la nouvelle moyenne ?`,M,`<p>La moyenne subit les mêmes transformations que les valeurs.</p>`+rows(['m′','=',`${NT(a)} × ${m} ${b<0?'−':'+'} ${Math.abs(b)}`],['','=',NT(M)]))}});
X5.ins(SKL.probas2,'expert',{id:'expert',t:'Probabilités : réunion, intersection, contraire',g(r,L){
 const p=()=>ri(r,2,7)/10;
 if(L===1){let a=p(),b=p(),c=Math.min(a,b)-ri(r,1,2)/10;if(c<=0)c=.1;const u=rd(a+b-c);if(u>1)return this.g(r,L);
  return Q(`P(A) = ${NT(a)}, P(B) = ${NT(b)} et P(A ∩ B) = ${NT(rd(c))}. Calcule P(A ∪ B).`,u,`<p>On retire l'intersection, sinon elle est comptée deux fois.</p>`+rows(['P(A ∪ B)','=',`P(A) + P(B) − P(A ∩ B)`],['','=',`${NT(a)} + ${NT(b)} − ${NT(rd(c))}`],['','=',NT(u)]))}
 if(L===2){let a=p(),b=p(),c=rd(Math.min(a,b)-.1);if(c<=0)return this.g(r,L);const u=rd(a+b-c);if(u>1)return this.g(r,L);const v=rd(1-u);
  return Q(`P(A) = ${NT(a)}, P(B) = ${NT(b)}, P(A ∩ B) = ${NT(c)}. Quelle est la probabilité que ni A ni B ne se réalise ?`,v,`<p>« Ni A ni B » est le contraire de « A ou B ».</p>`+rows(['P(A ∪ B)','=',`${NT(a)} + ${NT(b)} − ${NT(c)}`],['','=',NT(u)])+rows(['P(ni A ni B)','=',`1 − ${NT(u)}`],['','=',NT(v)]))}
 if(L===3){const T=200,f=ri(r,60,120),fa=ri(r,20,f-20),ga=ri(r,20,T-f-20),pa=rd(fa/T);
  return Q(`Sur ${T} élèves, ${f} sont des filles. ${fa} filles et ${ga} garçons font de l'athlétisme. On choisit un élève au hasard. Probabilité que ce soit une fille qui fait de l'athlétisme ?`,pa,`<p>On peut construire le tableau à double entrée. L'événement est « fille ET athlétisme » : ${fa} élèves sur ${T}.</p>`+rows(['p','=',fr(fa,T)],['','=',NT(pa)]))}
 const k=ri(r,7,11);let n=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j>=k)n++;const ok=fsimpH(n,36);
 return CH(`On lance deux dés équilibrés. Probabilité que la somme soit supérieure ou égale à ${k} ?`,shuf(r,[...new Set([ok,fsimpH(13-k,12),fsimpH(n,12),fsimpH(n+1,36)])]),ok,`<p>36 issues équiprobables (tableau 6 × 6). On compte les cases où la somme vaut au moins ${k} : il y en a ${n}.</p>`+rows(['p','=',fr(n,36)],['','=',ok]))}});
Object.assign(METH,{'racines2/expert':'Fais apparaître des carrés parfaits sous les racines. Écris toutes les puissances dans la même base.','reference2/expert':'Carré : décroissante puis croissante, minimum 0 en 0. Inverse : décroissante sur chaque intervalle. Fais un croquis de la courbe.','evol2/expert':'On multiplie les coefficients multiplicateurs, on n\'additionne jamais les pourcentages.','vecteurs2/expert':'Colinéarité et alignement : déterminant nul. Parallélogramme : égalité de vecteurs.','droites2/expert':'Intersection : on égalise les y. Parallèles : même coefficient directeur.','stats2/expert':'Moyenne pondérée : somme des valeurs × effectifs ÷ effectif total. Quartiles : rangs n ÷ 4 et 3n ÷ 4, arrondis au-dessus.','probas2/expert':'P(A ∪ B) = P(A) + P(B) − P(A ∩ B). « Ni A ni B » est le contraire de « A ou B ».'});
const EXH=(t,h)=>`<h3>Pour aller plus loin : ${t}</h3>${h}`;
LL.racines2=(LL.racines2||'')+EXH('racines et puissances',`<div class="rule">√(a × b) = √a × √b et ${fr('a','√b')} = ${fr('a√b','b')}. Mais √a + √b ≠ √(a + b).</div><p class="ex"><span class="note">Exemple</span>Simplifier √72 − √8.</p>${rows(['√72 − √8','=','√36 × √2 − √4 × √2'],['','=','6√2 − 2√2'],['','=','4√2'])}<p class="ex"><span class="note">Exemple</span>Écrire ${fr('2<sup>5</sup> × 4<sup>3</sup>','8<sup>2</sup>')} comme une puissance de 2.</p>${rows(['','=',fr('2<sup>5</sup> × 2<sup>6</sup>','2<sup>6</sup>')],['','=','2<sup>5</sup>'])}`);
LL.reference2=(LL.reference2||'')+EXH('résoudre avec les courbes',`<div class="rule">x² ≤ k (k > 0) donne [−√k ; √k] ; x² ≥ k donne ]−∞ ; −√k] ∪ [√k ; +∞[. Sur ]0 ; +∞[, ${fr(1,'x')} ≥ k donne ]0 ; ${fr(1,'k')}].</div><p class="ex"><span class="note">Piège</span>Si −3 ≤ x ≤ 2, alors 0 ≤ x² ≤ 9 (et non 4 ≤ x² ≤ 9) : l'intervalle contient 0.</p>`);
LL.evol2=(LL.evol2||'')+EXH('évolutions successives et réciproques',`<div class="rule">Évolutions successives : on multiplie les coefficients. Évolution réciproque : coefficient ${fr(1,'CM')}.</div><p class="ex"><span class="note">Exemple</span>+20 % puis −20 % :</p>${rows(['CM','=','1,2 × 0,8'],['','=','0,96'])}<p>Soit une baisse globale de 4 %, et non 0 %.</p><p class="ex"><span class="note">Exemple</span>Après +25 %, pour revenir au départ :</p>${rows(['CM','=',fr(1,'1,25')],['','=','0,8'])}<p>Il faut baisser de 20 %.</p>`);
LL.vecteurs2=(LL.vecteurs2||'')+EXH('alignement et constructions',`<div class="rule">A, B, C alignés ⇔ AB→ et AC→ colinéaires ⇔ det(AB→, AC→) = 0. ABCD parallélogramme ⇔ AB→ = DC→.</div><p class="ex"><span class="note">Exemple</span>A(1 ; 2), B(3 ; 5), C(7 ; 11) : AB→(2 ; 3), AC→(6 ; 9).</p>${rows(['det','=','2 × 9 − 3 × 6'],['','=','0'])}<p>Donc A, B et C sont alignés.</p>`);
LL.droites2=(LL.droites2||'')+EXH('intersections et problèmes',`<div class="rule">Le point d'intersection de y = mx + p et y = m′x + p′ vérifie mx + p = m′x + p′. Deux droites de même coefficient directeur sont parallèles.</div><p class="ex"><span class="note">Exemple</span>d : y = 2x + 1 et d′ : y = −x + 7.</p>${rows(['2x + 1','=','−x + 7'],['3x','=','6'],['x','=','2'])}<p>Puis y = 2 × 2 + 1 = 5 : le point (2 ; 5).</p>`);
LL.stats2=(LL.stats2||'')+EXH('moyenne pondérée et dispersion',`<div class="rule">Moyenne pondérée : ${fr('n<sub>1</sub>x<sub>1</sub> + … + n<sub>p</sub>x<sub>p</sub>','n<sub>1</sub> + … + n<sub>p</sub>')}. Écart interquartile : Q3 − Q1. Si on fait ax + b sur chaque valeur, la moyenne devient a × m + b.</div>`);
LL.probas2=(LL.probas2||'')+EXH('réunion et intersection',`<div class="rule">P(A ∪ B) = P(A) + P(B) − P(A ∩ B). P(Ā) = 1 − P(A). « Ni A ni B » est le contraire de A ∪ B.</div><p class="ex"><span class="note">Exemple</span>P(A) = 0,5 ; P(B) = 0,4 ; P(A ∩ B) = 0,2.</p>${rows(['P(A ∪ B)','=','0,5 + 0,4 − 0,2'],['','=','0,7'])}<p>Et P(ni A ni B) = 1 − 0,7 = 0,3.</p>`);

/* ---------- programme ---------- */
const C3=(o,arr,ids)=>arr.filter(x=>!ids||ids.includes(x.id)).map(x=>({...x,_o:o}));
/* ---- 3e : exercices difficiles (écriture scientifique, équations à factoriser, antécédents de 0) ---- */
const SCI=(m,e)=>`${dec(m)} × 10<sup>${n2s(e)}</sup>`;
const sciN=v=>{let e=Math.floor(Math.log10(Math.abs(v))+1e-9),m=+(v/10**e).toPrecision(6);if(m>=10){m=+(m/10).toPrecision(6);e++}return[m,e]};
const SK3X={sci:{id:'sci3',t:'Écriture scientifique : calculs poussés',g(r,L){
  const MS=[1.2,1.5,2,2.5,3,4,5,6,8],e1=ri(r,-9,9),e2=ri(r,-9,9),e3=ri(r,-8,8);let a,b,c,v;
  do{a=pick(r,MS);b=pick(r,MS);c=pick(r,[2,3,4,5,6,8,1.5,2.5]);v=a*b/c}while(Math.abs(v*100-Math.round(v*100))>1e-9);
  let m,e,txt,ex;
  if(L<=2){[m,e]=sciN(a*b*10**(e1+e2));[m]=sciN(a*b);const pe=Math.floor(Math.log10(a*b));e=e1+e2+pe;m=+(a*b/10**pe).toPrecision(6);
   txt=`A = ${SCI(a,e1)} × ${SCI(b,e2)}`;ex=rows(['A','=',`${dec(a)} × ${dec(b)} × 10<sup>${n2s(e1)}</sup> × 10<sup>${n2s(e2)}</sup>`],['A','=',`${dec(a*b)} × 10<sup>${n2s(e1+e2)}</sup>`],['A','=',SCI(m,e)])}
  else{const p=Math.floor(Math.log10(v)+1e-9);m=+(v/10**p).toPrecision(6);e=e1+e2-e3+p;
   const sq=L===4&&r()<.5;
   if(sq){const a2=pick(r,[2,3,4,5]),q=+(a2*a2*b/c).toPrecision(8),pq=Math.floor(Math.log10(q)+1e-9),ee=2*e1+e2-e3+pq;m=+(q/10**pq).toPrecision(6);e=ee;
    if(Math.abs(m*100-Math.round(m*100))>1e-9)return SK3X.sci.g(r,3);
    txt=`A = ${fr(`(${a2} × 10<sup>${n2s(e1)}</sup>)² × ${SCI(b,e2)}`,SCI(c,e3))}`;ex=rows(['A','=',fr(`${a2*a2} × 10<sup>${n2s(2*e1)}</sup> × ${dec(b)} × 10<sup>${n2s(e2)}</sup>`,`${dec(c)} × 10<sup>${n2s(e3)}</sup>`)],['A','=',`${fr(`${a2*a2} × ${dec(b)}`,dec(c))} × ${fr(`10<sup>${n2s(2*e1+e2)}</sup>`,`10<sup>${n2s(e3)}</sup>`)}`],['A','=',`${dec(q)} × 10<sup>${n2s(2*e1+e2-e3)}</sup>`],['A','=',SCI(m,e)])}
   else{txt=`A = ${fr(`${SCI(a,e1)} × ${SCI(b,e2)}`,SCI(c,e3))}`;ex=rows(['A','=',`${fr(`${dec(a)} × ${dec(b)}`,dec(c))} × ${fr(`10<sup>${n2s(e1)}</sup> × 10<sup>${n2s(e2)}</sup>`,`10<sup>${n2s(e3)}</sup>`)}`],['A','=',`${dec(v)} × 10<sup>${n2s(e1+e2-e3)}</sup>`],['A','=',SCI(m,e)])}}
  const ok=SCI(m,e),bad=[SCI(m,e+1),SCI(m,e-1),SCI(m,-e)].filter(x=>x!==ok);
  return CH(`Donne l'écriture scientifique de : ${txt}`,shuf(r,[ok,...[...new Set(bad)].slice(0,3)]),ok,`On regroupe les nombres décimaux et les puissances de 10, puis on remet le résultat en écriture scientifique (un seul chiffre non nul avant la virgule) :`+ex)}},
 facto:{id:'facto3',t:'Équations : factoriser d\'abord',g(r,L){const nz2=(a,b)=>{let v;do{v=ri(r,a,b)}while(!v);return v};
  let a=ri(r,1,5),b=nz2(-9,9);while(gcd(a,Math.abs(b))!==1)b=nz2(-9,9);const F=PL([a,b]),s1=[-b,a];
  if(L<=2||r()<.4){let c,d,e,g2;do{c=ri(r,1,6);d=nz2(-9,9);e=ri(r,1,6);g2=nz2(-9,9)}while(c===e||(d-g2)*a===b*(e-c)*-1&&false);
   const k=c-e,m=d-g2,s2=[-m,k],ans=SETF(s1,s2),G=PL([c,d]),Hh=PL([e,g2]);
   return CH(`Résous (${F})(${G}) = (${F})(${Hh})`,mcq(r,ans,[SETF(s1),SETF([b,a],s2),SETF(s2)]),ans,`On ne simplifie pas par (${F}) : on passe tout à gauche et on factorise.`+rows([`(${F})(${G}) − (${F})(${Hh})`,'=','0'],[`(${F})[(${G}) − (${Hh})]`,'=','0'],[`(${F})(${PL([k,m])})`,'=','0'])+`<p>Produit nul : ${F} = 0 ou ${PL([k,m])} = 0, donc x = ${fxs(-b,a)}${SMP(-b,a)} ou x = ${fxs(-m,k)}${SMP(-m,k)}.</p>`)}
  const t=ri(r,0,1);
  if(t===0){let c,d;do{c=ri(r,1,6);d=nz2(-9,9)}while(c===a);const k=a-c,m=b-d,s2=[-m,k],ans=SETF(s1,s2),G=PL([c,d]);
   return CH(`Résous (${F})² = (${F})(${G})`,mcq(r,ans,[SETF(s1),SETF(s2),SETF([b,a],s2)]),ans,rows([`(${F})² − (${F})(${G})`,'=','0'],[`(${F})[(${F}) − (${G})]`,'=','0'],[`(${F})(${PL([k,m])})`,'=','0'])+`<p>Donc x = ${fxs(-b,a)}${SMP(-b,a)} ou x = ${fxs(-m,k)}${SMP(-m,k)}.</p>`)}
  let c,d;do{c=ri(r,1,5);d=nz2(-9,9)}while(c===a||(a+c===0));const G=PL([c,d]),p1=[a-c,b-d],p2=[a+c,b+d];if(!p1[0]||!p2[0])return SK3X.facto.g(r,L);
  const ans=SETF([-p1[1],p1[0]],[-p2[1],p2[0]]);
  return CH(`Résous (${F})² − (${G})² = 0`,mcq(r,ans,[SETF([-b,a],[-d,c]),SETF([p1[1],p1[0]],[p2[1],p2[0]]),SETF([-p1[1],p1[0]])]),ans,`On reconnaît a² − b² = (a − b)(a + b) :`+rows([`[(${F}) − (${G})][(${F}) + (${G})]`,'=','0'],[`(${PL(p1)})(${PL(p2)})`,'=','0'])+`<p>Donc x = ${fxs(-p1[1],p1[0])}${SMP(-p1[1],p1[0])} ou x = ${fxs(-p2[1],p2[0])}${SMP(-p2[1],p2[0])}.</p>`)}},
 zero:{id:'zero3',t:'Antécédents de 0 (produit nul)',g(r,L){const nz2=(a,b)=>{let v;do{v=ri(r,a,b)}while(!v);return v};
  if(L<=2){const a=ri(r,1,L===1?1:5),b=nz2(-9,9),c=ri(r,1,L===1?1:4),d=nz2(-9,9);if(b*c===a*d)return SK3X.zero.g(r,L);const ans=SETF([-b,a],[-d,c]);
   return CH(`f(x) = (${PL([a,b])})(${PL([c,d])}). Quels sont les antécédents de 0 par f ?`,mcq(r,ans,[SETF([b,a],[d,c]),SETF([-b,a]),SETF([-a,b],[-c,d])]),ans,`On résout f(x) = 0 : un produit est nul si l'un de ses facteurs est nul. ${PL([a,b])} = 0 donne x = ${fxs(-b,a)}${SMP(-b,a)} ; ${PL([c,d])} = 0 donne x = ${fxs(-d,c)}${SMP(-d,c)}.`)}
  if(L===3||r()<.5){const k=ri(r,1,5),m=ri(r,1,9);if(gcd(k,m)!==1)return SK3X.zero.g(r,L);const K=k===1?'x²':`${k*k}x²`,ans=SETF([m,k],[-m,k]);
   return CH(`f(x) = ${K} − ${m*m}. Quels sont les antécédents de 0 par f ?`,mcq(r,ans,[SETF([m,k]),SETF([m*m,k*k],[-m*m,k*k]),SET()]),ans,`On factorise avec a² − b² : ${K} − ${m*m} = (${PL([k,-m])})(${PL([k,m])}). Produit nul : x = ${fxs(m,k)} ou x = ${fxs(-m,k)}.`)}
  const k=ri(r,2,9),ans=SET('0',String(k));return CH(`f(x) = x² − ${k}x. Quels sont les antécédents de 0 par f ?`,mcq(r,ans,[SET(String(k)),SET('0',n2s(-k)),SET()]),ans,`f(x) = x(x − ${k}). Produit nul : x = 0 ou x = ${k}.`)}}};
/* ---- 3e : tableur ---- */
const shT=(rows,hl)=>`<table class="shq"><tr><th></th>${rows[0].map((_,j)=>`<th>${'ABCDEF'[j]}</th>`).join('')}</tr>${rows.map((r,i)=>`<tr><th>${i+1}</th>${r.map((c,j)=>`<td${hl&&hl[0]===i+1&&hl[1]===j?' class="hl"':''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const NOMS=['Léo','Inès','Tom','Sarah','Noé','Lina','Yanis','Jade','Hugo'];
const SK3T=[
 {id:'lire',t:'Lire le résultat d\'une formule',g(r,L){const n=L<=2?5:7,v=Array.from({length:n},()=>ri(r,4,20));if(L<=2){const s0=v.reduce((a,b)=>a+b,0);v[n-1]+=(n-s0%n)%n;if(v[n-1]>20)v[n-1]-=n}
  const rows=[['Élève','Note']].concat(v.map((x,i)=>[NOMS[i],x])),R=`B2:B${n+1}`,tb=shT(rows),S0=v.reduce((a,b)=>a+b,0),so=[...v].sort((a,b)=>a-b);
  const opts=[[`=SOMME(${R})`,S0,`la somme des notes : ${v.join(' + ')} = ${S0}`],[`=MAX(${R})`,Math.max(...v),'la plus grande note'],[`=MIN(${R})`,Math.min(...v),'la plus petite note']];
  if(S0%n===0)opts.push([`=MOYENNE(${R})`,S0/n,`la moyenne : ${S0} ÷ ${n} = ${S0/n}`]);
  if(L>=2)opts.push([`=MAX(${R})−MIN(${R})`,Math.max(...v)-Math.min(...v),`l'étendue : ${Math.max(...v)} − ${Math.min(...v)}`]);
  if(L>=3){opts.push([`=NB.SI(${R};"&gt;=10")`,v.filter(x=>x>=10).length,'le nombre de notes supérieures ou égales à 10']);opts.push([`=MEDIANE(${R})`,so[(n-1)/2],`la médiane : notes rangées ${so.join(' ; ')}`]);opts.push([`=B2*2+B3`,v[0]*2+v[1],`${v[0]} × 2 + ${v[1]}`])}
  const [fo,ans,ex]=pick(r,opts);return Q(`${tb}Quel résultat affiche la formule <code>${fo}</code> ?`,ans,`Cette formule calcule ${ex}, soit ${ans}.`)}},
 {id:'ecrire',t:'Écrire une formule',g(r,L){
  if(L<=2){const n=ri(r,6,9),R=`B2:B${n+1}`,[q,good,bad]=pick(r,[['la moyenne des notes',`=MOYENNE(${R})`,[`=MOYENNE(B2;B${n+1})`,`MOYENNE(${R})`,`=SOMME(${R})/2`]],['la somme des notes',`=SOMME(${R})`,[`=SOMME(B2;B${n+1})`,`SOMME(${R})`,`=B2+B${n+1}`]],['la plus grande note',`=MAX(${R})`,[`=MAX(B2;B${n+1})`,`MAX(${R})`,`=MIN(${R})`]],['l\'étendue des notes',`=MAX(${R})−MIN(${R})`,[`=MAX(${R})`,`=B${n+1}−B2`,`=MIN(${R})−MAX(${R})`]]]);
   return CH(`Les notes sont dans les cellules B2 à B${n+1}. Quelle formule calcule ${q} ?`,shuf(r,[good,...bad]),good,`On écrit le signe =, le nom de la fonction, puis la plage ${R} (avec deux-points : de B2 jusqu'à B${n+1}).`)}
  const a=ri(r,2,9),b=ri(r,1,9),[ex,good,bad]=pick(r,[[`${a}x² − ${b}`,`=${a}*A2^2−${b}`,[`=${a}A2^2−${b}`,`=(${a}*A2)^2−${b}`,`${a}*A2^2−${b}`]],[`(x + ${b})²`,`=(A2+${b})^2`,[`=A2+${b}^2`,`=A2^2+${b}^2`,`(A2+${b})^2`]],[`${a}(x − ${b})`,`=${a}*(A2−${b})`,[`=${a}*A2−${b}`,`=${a}(A2−${b})`,`=(${a}*A2)−${b}*A2`]]]);
  return CH(`Le nombre x est en A2. Quelle formule écrire en B2 pour calculer ${ex} ?`,shuf(r,[good,...bad]),good,`On commence par =, on écrit * pour multiplier et ^ pour les puissances : ${good}.`)}},
 {id:'recopie',t:'Recopier une formule',g(r,L){const k=ri(r,2,9),row=ri(r,4,8);
  if(L<=2||r()<.5){const good=`=B${row}*${k}+A${row}`;return CH(`En C2, on a écrit <code>=B2*${k}+A2</code>, puis on a recopié la formule vers le bas. Quelle formule contient C${row} ?`,shuf(r,[good,`=B2*${k}+A2`,`=B${row}*${k}+A2`,`=C${row}*${k}+B${row}`]),good,`En recopiant vers le bas, les numéros de ligne avancent : 2 devient ${row} partout.`)}
  const good=`=B${row}*$E$1`;return CH(`En C2, on a écrit <code>=B2*$E$1</code> (E1 contient le coefficient), puis on a recopié vers le bas. Quelle formule contient C${row} ?`,shuf(r,[good,`=B${row}*$E$${row}`,`=B2*$E$1`,`=B${row}*E${row}`]),good,`B2 est une référence relative : elle devient B${row}. $E$1 est bloquée par les $ : elle ne change pas.`)}},
 {id:'fonc',t:'Tableur et fonctions',g(r,L){const a=ri(r,2,5),b=ri(r,1,9),x=ri(r,-4,4),[fo,val,ex]=pick(r,[[`=${a}*A2^2−${b}`,a*x*x-b,`${a} × (${rel(x)})² − ${b}`],[`=(A2+${b})^2`,(x+b)**2,`(${rel(x)} + ${b})²`],[`=${a}*A2−${b}*A2^2`,a*x-b*x*x,`${a} × ${rel(x)} − ${b} × (${rel(x)})²`]]);
  return Q(`${shT([['x','f(x)'],[n2s(x),'']],[2,1])}La cellule B2 contient <code>${fo}</code>. Quel nombre affiche-t-elle ?`,val,`On remplace A2 par ${n2s(x)} : ${ex} = ${n2s(val)}.`)}}];
/* ---- 4e : fractions, niveau expert ---- */
const FR4=(()=>{const R=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(Math.abs(n),d)||1;return[n/g,d/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sb=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),ml=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
 const H=(f,par)=>{const t=f[1]===1?n2s(f[0]):(f[0]<0?'−':'')+fr(Math.abs(f[0]),f[1]);return par&&f[0]<0?`(${t})`:t};
 const rf=(r,neg)=>{let d=pick(r,[2,3,4,5,6,8,9,10,12]),n=ri(r,1,2*d-1);if(gcd(n,d)>1)n=ri(r,1,d-1)*0+1+(n%(d-1));const s=neg&&r()<.4?-1:1;return R(s*n,d)};
 return{id:'fexpert',t:'Calculs de fractions difficiles',g(r,L){let a,b,c,d,res,txt,ex;
  for(let k=0;k<80;k++){a=rf(r,L>=3);b=rf(r,L>=3);c=rf(r,L>=3);d=rf(r,L>=3);
   if(L===1){res=ad(a,ml(b,c));txt=`${H(a)} + ${H(b,1)} × ${H(c,1)}`;ex=rows(['A','=',txt],['A','=',`${H(a)} + ${H(ml(b,c),1)}`],['A','=',H(res)])+'<p>Priorité : la multiplication avant l\'addition. Pour multiplier, on simplifie d\'abord en décomposant.</p>'}
   else if(L===2){res=ml(sb(a,b),c);txt=`(${H(a)} − ${H(b,1)}) × ${H(c,1)}`;ex=rows(['A','=',txt],['A','=',`${H(sb(a,b),1)} × ${H(c,1)}`],['A','=',H(res)])+'<p>D\'abord la parenthèse (même dénominateur), puis le produit (on simplifie avant de multiplier).</p>'}
   else if(L===3){const top=ad(a,b),bot=sb(c,d);if(!bot[0])continue;res=dv(top,bot);txt=fr(`${H(a)} + ${H(b,1)}`,`${H(c)} − ${H(d,1)}`);ex=rows(['A','=',fr(H(top),H(bot))],['A','=',`${H(top,1)} × ${H(R(bot[1],bot[0]),1)}`],['A','=',H(res)])+'<p>On calcule le numérateur et le dénominateur séparément, puis diviser revient à multiplier par l\'inverse.</p>'}
   else{const e=rf(r,true);res=sb(dv(a,b),ml(c,ad(d,e)));txt=`${H(a)} ÷ ${H(b,1)} − ${H(c,1)} × (${H(d)} + ${H(e,1)})`;ex=rows(['A','=',txt],['A','=',`${H(dv(a,b))} − ${H(c,1)} × ${H(ad(d,e),1)}`],['A','=',`${H(dv(a,b))} − ${H(ml(c,ad(d,e)),1)}`],['A','=',H(res)])+'<p>Priorités : la parenthèse, puis la division et la multiplication, enfin la soustraction.</p>'}
   if(res&&res[1]<=60&&Math.abs(res[0])<=200&&res[1]>1)break}
  return FQ(`Calcule et donne le résultat sous forme de fraction irréductible : A = ${txt}`,res,ex,{irreducible:true})}}})();
const LEVELS=[
 {id:'6e',label:'6e',hex:'var(--c6)',note:'Les chapitres suivent ton livret de 6e, dans le même ordre.',chapters:[
  {id:'entiers6',n:18,title:'Nombres entiers',skills:SK6.entiers6},
  {id:'decimaux6',n:19,title:'Nombres décimaux',skills:[...SK6.decimaux6,GRAD.dec]},
  {id:'operations6',n:20,title:'Opérations',skills:SK6.operations6},
  {id:'division6',n:21,title:'Division',skills:SK6.division6},
  {id:'fractions',n:1,title:'Fractions',skills:[...SK6.fractions,GRAD.frac,...SKPF.f6]},
  {id:'droites6',n:22,title:'Droites, segments, cercles',skills:SK6.droites6},
  {id:'perp6',n:23,title:'Perpendiculaires et parallèles',skills:SK6.perp6},
  {id:'angles6',n:24,title:'Angles',skills:SK6.angles6},
  {id:'triangles6',n:25,title:'Triangles et quadrilatères',skills:SK6.triangles6},
  {id:'symetrie6',n:26,title:'Symétrie axiale',skills:SK6.symetrie6},
  {id:'aires6',n:27,title:'Périmètres et aires',skills:SK6.aires6},
  {id:'volumes6',n:28,title:'Solides et volumes',skills:SK6.volumes6},
  {id:'prop6',n:29,title:'Proportionnalité',skills:SK6.prop6},
  {id:'donnees6',n:30,title:'Tableaux et diagrammes',skills:SK6.donnees6}]},
 {id:'5e',label:'5e',hex:'var(--c5)',note:'Les chapitres suivent ton livret de 5e, dans le même ordre.',chapters:[
  {id:'calcul5',n:31,title:'Calculs et divisibilité',skills:SK5.calcul5},
  {id:'relatifs',n:2,title:'Nombres relatifs',skills:[...SK5.relatifs,GRAD.rel]},
  {id:'fractions5',n:32,title:'Fractions',skills:[...SK5.fractions5,GRAD.frac,...SKPF.f5]},
  {id:'carres5',n:33,title:'Carrés et cubes',skills:SK5.carres5},
  {id:'litteral5',n:34,title:'Calcul littéral',skills:SK5.litteral5},
  {id:'angles5',n:35,title:'Angles et parallèles',skills:SK5.angles5},
  {id:'triangles5',n:36,title:'Triangles',skills:SK5.triangles5},
  {id:'para5',n:37,title:'Parallélogrammes',skills:SK5.para5},
  {id:'symc5',n:38,title:'Symétrie centrale',skills:SK5.symc5},
  {id:'solides5',n:39,title:'Prismes et cylindres',skills:SK5.solides5},
  {id:'prop5',n:40,title:'Proportionnalité',skills:SK5.prop5},
  {id:'fonctions5',n:41,title:'Grandeurs et graphiques',skills:SK5.fonctions5},
  {id:'stats5',n:42,title:'Statistiques',skills:SK5.stats5},
  {id:'probas5',n:43,title:'Probabilités',skills:SK5.probas5},
  {id:'algo5',n:44,title:'Algorithmique',skills:SK5.algo5}]},
 {id:'4e',label:'4e',hex:'var(--c4)',note:'Les chapitres suivent ton livret de 4e, dans le même ordre.',chapters:[
  {id:'relatifs4',n:6,title:'Nombres relatifs',skills:SK.relatifs4},
  {id:'fractions4',n:7,title:'Fractions',skills:[...SK.fractions4,FR4,...SKPF.f4]},
  {id:'puissances',n:3,title:'Puissances',skills:SK.puissances},
  {id:'arith4',n:8,title:'Arithmétique',skills:[...SK.arith4,...SKPF.bal]},
  {id:'litteral',n:9,title:'Expressions littérales',skills:[...SK.litteral,...SKLIT4]},
  {id:'equations',n:10,title:'Équations',skills:SK.equations},
  {id:'angles',n:11,title:'Angles et parallèles',skills:SK.angles},
  {id:'pythagore',n:4,title:'Théorème de Pythagore',skills:SK.pythagore},
  {id:'thales',n:12,title:'Théorème de Thalès',skills:[...SK.thales,...SK3.pap]},
  {id:'transfo',n:13,title:'Translations et rotations',skills:SK.transfo},
  {id:'volumes',n:14,title:'Pyramides et cônes',skills:SK.volumes},
  {id:'proportionnalite',n:15,title:'Proportionnalité',skills:SK.proportionnalite},
  {id:'stats',n:16,title:'Statistiques',skills:SK.stats},
  {id:'probas',n:17,title:'Probabilités',skills:SK.probas}]},
 {id:'3e',label:'3e',hex:'var(--c3)',note:'Le cahier de 3e suit le programme officiel et prépare au brevet.',chapters:[
  {id:'arithmetique',n:5,title:'Arithmétique',skills:[...C3('arith4',SK.arith4),...SK3.pgcd,...SKPF.bal]},
  {id:'puissances3',n:76,title:'Puissances et racines carrées',skills:[...C3('puissances',SK.puissances),SK3X.sci,...C3('racines2',SKL.racines2,['rac'])]},
  {id:'litteral3',n:77,title:'Calcul littéral',skills:[...C3('litteral',SK.litteral,['calc','reduire']),...C3('litteral2',SKL.litteral2,['dev','fact','exo'])]},
  {id:'equations3',n:78,title:'Équations',skills:[...C3('equations',SK.equations),...C3('equations2',SKL.equations2,['prod']),SK3X.facto,...SK3.carre]},
  {id:'fonctions3',n:79,title:'Notion de fonction',skills:[...C3('fonctions2',SKL.fonctions2,['image','antec']),SK3X.zero,SKRAC,...C3('fonctions2',SKL.fonctions2,['exo'])]},
  {id:'affines3',n:80,title:'Fonctions affines et linéaires',skills:SK3.affines3},
  {id:'prop3',n:81,title:'Proportionnalité et pourcentages',skills:[...C3('proportionnalite',SK.proportionnalite,['tableau','pct']),...C3('evol2',SKL.evol2,['cm','succ'])]},
  {id:'thales3',n:82,title:'Théorème de Thalès',skills:[...C3('thales',SK.thales),...SK3.pap]},
  {id:'trigo3',n:83,title:'Trigonométrie',skills:SK3.trigo3},
  {id:'transfo3',n:84,title:'Transformations et homothéties',skills:[...C3('transfo',SK.transfo),...SK3.homo]},
  {id:'volumes3',n:85,title:'Volumes, boule et réductions',skills:[...C3('volumes',SK.volumes,['pyr','cone']),...SK3.vol]},
  {id:'stats3',n:86,title:'Statistiques',skills:[...C3('stats',SK.stats),...SK3.etendue]},
  {id:'probas3',n:87,title:'Probabilités',skills:[...C3('probas',SK.probas),...C3('probas2',SKL.probas2,['tab','des','exo'])]},
  {id:'tableur3',n:88,title:'Tableur',skills:SK3T}]}
];
LEVELS[0].chapters.push({id:'problemes6',n:45,title:'Problèmes',skills:SK6.problemes6});
LEVELS[1].chapters.push({id:'problemes5',n:46,title:'Problèmes',skills:SK5.problemes5});
LEVELS[2].chapters.push({id:'problemes4',n:47,title:'Problèmes',skills:SK4P});
LEVELS[3].chapters.push({id:'problemes3',n:48,title:'Problèmes',skills:SK3P});
const SKA2=SK.arith4.map(x=>({...x})),FGEN=SKL.fonctions2.filter(x=>x.id==='image'||x.id==='antec'),FVAR=SKL.fonctions2.filter(x=>x.id==='var'||x.id==='exo'),DMIL=SKL.droites2.filter(x=>x.id==='milieu'),DRT=SKL.droites2.filter(x=>x.id!=='milieu'),GS=SKL.suites1.filter(x=>x.id==='terme'),SAG=SKL.suites1.filter(x=>x.id!=='terme'),DV=SKL.deriv1.filter(x=>x.id==='deriv'),ND=SKL.deriv1.filter(x=>x.id!=='deriv');
/* --- 2de : compléments « Généralités sur les fonctions » --- */
const FG2=[
 {id:'ineqg',t:'Inéquations (lecture graphique)',g(r,L){
  const op=['≥','≤','>','<'][L-1];let C=null,h=0;
  for(let k=0;k<30&&!C;k++){h=L===3?0:ri(r,-2,3);C=zCurve(r,h)}
  if(!C){C={ys:[-2,0,1,3,2,1,-1,-2,-1]};h=1}
  const ys=C.ys,G=L===2||L===3?FSC(r,L):{sx:1,sy:1},H=h*G.sy,ans=ineqSet(ys,h,op,G.sx),ds=['≥','≤','>','<'].filter(o=>o!==op).map(o=>ineqSet(ys,h,o,G.sx));
  const up=op==='≥'||op==='>',st=op==='>'||op==='<';
  return CH(`Voici la courbe C d'une fonction f définie sur ${FDOM(G)}. Résous graphiquement l'inéquation f(x) ${op} ${n2s(H)}.`,mcq(r,ans,ds),ans,
   `${FGR(G)} ${h===0?'La droite y = 0, c\'est l\'axe des abscisses.':`On trace la droite horizontale y = ${n2s(H)}.`} On garde les abscisses des points de la courbe situés ${up?'au-dessus':'en dessous'} de cette droite${st?' (strictement : les points où f(x) = '+n2s(H)+' sont exclus, crochets ouverts)':' (ou dessus : les points où f(x) = '+n2s(H)+' sont inclus, crochets fermés)'}. Donc ${ans}.`,{visual:fSvg(ys,{...G,...(L<=2?{h}:{})})})}},
 {id:'signes',t:'Tableau de signes',g(r,L){CUR=[];
  if(L===1){const a=nz(r,-6,6),k=ri(r,-6,6),b=-a*k;
   return CL(`f(x) = ${PL([a,b])}. Complète le tableau de signes de f(x).`,
    [[sgT(['−∞','',NBt(k),'','+∞'],[['f(x)',['',SL(SGN,sgS(-a),r),'0',SL(SGN,sgS(a),r),'']]])]],
    `f(x) = 0 ⟺ ${PL([a,b])} = 0 ⟺ x = ${n2s(k)}. Le coefficient a = ${n2s(a)} est ${a>0?'positif':'négatif'} : f(x) est du signe de a à droite de ${n2s(k)} (${sgS(a)}), et du signe contraire à gauche (${sgS(-a)}).`)}
  if(L===2){let C=null;for(let k=0;k<30&&!C;k++)C=zCurve(r,0);const ys=C?C.ys:[-2,0,1,3,2,1,-1,-2,-1];
   const keys=[-4];ys.forEach((y,i)=>{if(y===0&&i>0&&i<8)keys.push(i-4)});keys.push(4);
   const xs=[],row=[];keys.forEach((x,j)=>{xs.push(n2s(x));row.push(j===0||j===keys.length-1?'':'0');if(j<keys.length-1){const i=x+4,s=Math.sign(ys[i])||Math.sign(ys[i+1]);xs.push('');row.push(SL(SGN,sgS(s),r))}});
   return CL(`Voici la courbe C d'une fonction f définie sur [−4 ; 4]. Complète le tableau de signes de f(x).`,[[sgT(xs,[['f(x)',row]])]],
    `f(x) = 0 aux abscisses où la courbe coupe l'axe des abscisses : ${keys.slice(1,-1).map(n2s).join(' ; ')}. f(x) > 0 quand la courbe est au-dessus de l'axe, f(x) < 0 quand elle est en dessous.`,fSvg(ys))}
  if(L===3){let a,b,c,d,k,m;do{a=nz(r,-4,4);k=ri(r,-5,5);c=nz(r,-4,4);m=ri(r,-5,5)}while(k===m);b=-a*k;d=-c*m;
   const lo=Math.min(k,m),hi=Math.max(k,m),tp=[lo-1,(lo+hi)/2,hi+1],op=pick(r,['≤','<','≥','>']),pos=op==='≥'||op==='>',cl=op==='≤'||op==='≥';
   const f1=x=>a*x+b,f2=x=>c*x+d,pr=x=>f1(x)*f2(x),z=(v,root)=>v===root?'0':'';
   const rw=(f,root)=>['',SL(SGN,sgS(f(tp[0])),r),z(lo,root),SL(SGN,sgS(f(tp[1])),r),z(hi,root),SL(SGN,sgS(f(tp[2])),r),''];
   const outPos=pr(tp[0])>0,L1=`]−∞ ; ${n2s(lo)}${cl?']':'['} ∪ ${cl?'[':']'}${n2s(hi)} ; +∞[`,I1=IV(n2s(lo),n2s(hi),cl,cl),L2=`]−∞ ; ${n2s(lo)}${cl?'[':']'} ∪ ${cl?']':'['}${n2s(hi)} ; +∞[`,I2=IV(n2s(lo),n2s(hi),!cl,!cl);
   const ans=(outPos===pos)?L1:I1;
   return CL(`On veut résoudre (${PL([a,b])})(${PL([c,d])}) ${op} 0. Complète le tableau de signes, puis donne l'ensemble des solutions.`,
    [[sgT(['−∞','',NBt(lo),'',NBt(hi),'','+∞'],[[PL([a,b]),rw(f1,k)],[PL([c,d]),rw(f2,m)],['produit',['',SL(SGN,sgS(pr(tp[0])),r),'0',SL(SGN,sgS(pr(tp[1])),r),'0',SL(SGN,sgS(pr(tp[2])),r),'']]])],
     ['Donc S = ',SL([L1,I1,L2,I2],ans,r)]],
    `${PL([a,b])} s'annule en ${n2s(k)} et ${PL([c,d])} s'annule en ${n2s(m)}. Chaque facteur est du signe de son coefficient devant x à droite de sa racine. Règle des signes : le produit est ${outPos?'positif à l\'extérieur des racines et négatif entre elles':'négatif à l\'extérieur des racines et positif entre elles'}. On veut un produit ${pos?'positif':'négatif'}${cl?' ou nul (racines incluses)':' strictement (racines exclues)'} : S = ${ans}.`)}
  let z1,z2;do{z1=ri(r,-6,5);z2=ri(r,-5,6)}while(z2<=z1);const s0=pick(r,[1,-1]),sg=[s0,-s0,s0],op=pick(r,['≤','<','≥','>']),want=op==='≥'||op==='>'?1:-1,cl=op==='≤'||op==='≥';
  const set=(w,c)=>{const p=[];if(sg[0]===w)p.push(`]−∞ ; ${n2s(z1)}${c?']':'['}`);if(sg[1]===w)p.push(IV(n2s(z1),n2s(z2),c,c));if(sg[2]===w)p.push(`${c?'[':']'}${n2s(z2)} ; +∞[`);return'S = '+p.join(' ∪ ')};
  const ans=set(want,cl);
  return CH(`Voici le tableau de signes d'une fonction f définie sur ℝ. Résous l'inéquation f(x) ${op} 0.`,mcq(r,ans,[set(want,!cl),set(-want,cl),set(-want,!cl)]),ans,
   `On garde les intervalles où f(x) est ${want>0?'positif (+)':'négatif (−)'}. ${cl?`L'inégalité est large : on inclut ${n2s(z1)} et ${n2s(z2)}, où f(x) = 0.`:`L'inégalité est stricte : on exclut ${n2s(z1)} et ${n2s(z2)}, où f(x) = 0.`} Donc ${ans}.`,{visual:sgT(['−∞','',n2s(z1),'',n2s(z2),'','+∞'],[['f(x)',['',sgS(sg[0]),'0',sgS(sg[1]),'0',sgS(sg[2]),'']]])})}},
 {id:'vartab',t:'Tableau de variations',g(r,L){CUR=[];
  const C=mkCurve(r),{ys,t1,t2,d}=C,ks=[-4,t1,t2,4],vs=ks.map(x=>ys[x+4]),up=[d>0,d<0,d>0],full=vtT(ks.map(n2s),vs.map(n2s),up.map(ARW),up);
  if(L===1)return CL(`Voici la courbe C d'une fonction f définie sur [−4 ; 4]. Complète son tableau de variations.`,
   [[vtT(ks.map(n2s),vs.map(NBt),up.map(u=>SL(['↗','↘'],ARW(u),r)),up)]],
   `On lit la courbe de gauche à droite. Elle ${d>0?'monte':'descend'} de x = −4 à x = ${n2s(t1)}, ${d>0?'descend':'monte'} jusqu'à x = ${n2s(t2)}, puis ${d>0?'monte':'descend'} jusqu'à x = 4. Sous chaque abscisse, on écrit l'image lue sur la courbe : ${ks.map((x,i)=>`f(${n2s(x)}) = ${n2s(vs[i])}`).join(', ')}.`,fSvg(ys));
  if(L===2){const mx=Math.max(...vs),mn=Math.min(...vs);let k;do{k=ri(r,mn-1,mx+1)}while(vs.includes(k));
   let n=0;for(let i=0;i<3;i++)if((vs[i]-k)*(vs[i+1]-k)<0)n++;
   const t=ri(r,0,2);
   if(t===0)return Q(`Voici le tableau de variations d'une fonction f sur [−4 ; 4]. Quel est le maximum de f ?`,mx,`On cherche la plus grande valeur de la ligne de f : ${n2s(mx)}. Le maximum est une valeur de f(x), pas de x.`,{visual:full});
   if(t===1)return Q(`Voici le tableau de variations d'une fonction f sur [−4 ; 4]. Quel est le minimum de f ?`,mn,`On cherche la plus petite valeur de la ligne de f : ${n2s(mn)}.`,{visual:full});
   return Q(`Voici le tableau de variations d'une fonction f sur [−4 ; 4]. Combien de solutions l'équation f(x) = ${n2s(k)} a-t-elle ?`,n,`Sur chaque flèche, f prend une seule fois chaque valeur comprise entre ses deux extrémités. ${n2s(k)} est atteint sur ${n} flèche${n>1?'s':''} : ${n} solution${n>1?'s':''}.`,{visual:full})}
  if(L===3){const seg=t1+4>=2?0:2,x0=ks[seg],x1=ks[seg+1],[a,b]=[x0+.5,x1-.5].map(v=>dec(v).replace('-',M)),u=up[seg],ans=u?`f(${a}) < f(${b})`:`f(${a}) > f(${b})`;
   return CH(`Voici le tableau de variations d'une fonction f sur [−4 ; 4]. Compare f(${a}) et f(${b}).`,[`f(${a}) < f(${b})`,`f(${a}) > f(${b})`,`f(${a}) = f(${b})`],ans,`${a} et ${b} sont dans [${n2s(x0)} ; ${n2s(x1)}], où f est ${u?'croissante : elle conserve l\'ordre':'décroissante : elle inverse l\'ordre'}. Comme ${a} < ${b}, on a ${ans}.`,{visual:full})}
  const mx=Math.max(...vs),mn=Math.min(...vs),im=vs.filter(v=>v===mx).length===1?ks[vs.indexOf(mx)]:null;
  const lines=[['Pour tout x de [−4 ; 4] : ',NBt(mn),' ≤ f(x) ≤ ',NBt(mx)]];if(im!==null)lines.push(['Le maximum de f est atteint en x = ',NBt(im)]);
  return CL(`Voici le tableau de variations d'une fonction f sur [−4 ; 4]. Complète.`,lines,`Le minimum est la plus petite valeur de f dans le tableau (${n2s(mn)}), le maximum la plus grande (${n2s(mx)}). Toutes les valeurs de f(x) sont donc entre les deux.${im!==null?` Le maximum est atteint pour x = ${n2s(im)} : c'est une valeur de x.`:''}`,full)}},
 {id:'affg',t:'Fonction affine : lire a et b',g(r,L){CUR=[];
  let p,q,b;do{q=L<=2?1:L===3?pick(r,[2,3]):pick(r,[1,2]);p=nz(r,-3,3);b=ri(r,-3,3)}while(gcd(p,q)!==1||Math.abs(b+p*2/q)>4.5||Math.abs(b-p*2/q)>4.5);
  const vis=lSvg(p,q,b),aT=q===1?n2s(p):fxs(p,q),ex=`b est l'ordonnée à l'origine : la droite coupe l'axe des ordonnées au point (0 ; ${n2s(b)}), donc b = ${n2s(b)}. Pour a : à partir d'un point de la droite, on avance de ${q} vers la droite et on ${p>0?'monte':'descend'} de ${Math.abs(p)}. a = ${fr(`${p>0?'+':M}${Math.abs(p)}`,`+${q}`)} = ${aT}.`,exo={visual:vis};
  const T='La droite D représente une fonction affine f(x) = ax + b.';
  if(L===1)return Q(`${T} Lis graphiquement b.`,b,ex.split('. Pour a')[0]+'.',exo);
  if(L===2)return Q(`${T} Lis graphiquement le coefficient directeur a.`,p,ex,exo);
  if(L===3)return FQ(`${T} Lis graphiquement le coefficient directeur a.`,[p,q],ex,exo);
  return CL(`${T} Détermine son expression.`,[['f(x) = ',NBt(p/q),' x + ',NBt(b)]],ex+` Donc f(x) = ${q===1?PL([p,b]):`${aT}x${PM(b)}`}.`,vis)}},
 {id:'aff2',t:'Fonction affine : a et b à partir de deux images',g(r,L){CUR=[];
  if(L<=3){let a,b,x1,x2;do{a=nz(r,-5,5);b=ri(r,-9,9);x1=ri(r,-5,5);x2=ri(r,-5,5)}while(x1===x2);const y1=a*x1+b,y2=a*x2+b;
   const T=`f est une fonction affine telle que f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}.`,
    ea=`a = ${fr('f(x₂) − f(x₁)','x₂ − x₁')} = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fr(n2s(y2-y1),n2s(x2-x1))} = ${n2s(a)}.`,
    eb=`Puis f(${n2s(x1)}) = ${n2s(y1)}, donc ${n2s(a)} × ${PR(x1)} + b = ${n2s(y1)}, d'où b = ${n2s(y1)} − ${PR(a*x1)} = ${n2s(b)}.`;
   if(L===1)return Q(`${T} Calcule son coefficient directeur a.`,a,ea);
   if(L===2)return Q(`${T} On écrit f(x) = ax + b. Calcule b.`,b,`${ea} ${eb}`);
   const ok=PL([a,b]),opts=[...new Set([ok,PL([b,a]),PL([a,-b]),PL([-a,b]),PL([a,y1])])].slice(0,4);
   return CL(`${T} Complète la recherche de son expression f(x) = ax + b.`,
    [['a = ',fr('f(x₂) − f(x₁)','x₂ − x₁'),' = ',fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`),' = ',NBt(a)],
     [`f(${n2s(x1)}) = ${n2s(y1)}, donc a × ${PR(x1)} + b = ${n2s(y1)}, d'où b = `,NBt(b)],
     ['Donc f(x) = ',SL(opts,ok,r)]],`${ea} ${eb} Donc f(x) = ${ok}.`)}
  let x1,x2,y1,y2;do{x1=ri(r,-6,6);x2=ri(r,-6,6);y1=ri(r,-9,9);y2=ri(r,-9,9)}while(x1===x2||y1===y2||(y2-y1)%(x2-x1)===0);const A=y2-y1,B=x2-x1,n=y1*B-A*x1;
  return FQ(`f est une fonction affine telle que f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}. On écrit f(x) = ax + b. Calcule b.`,[n,B],`a = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fxs(A,B)}${SMP(A,B)}. Puis b = f(${n2s(x1)}) − a × ${PR(x1)} = ${fxs(n,B)}${SMP(n,B)}.`)}}
];
FGEN.push(...FG2);
Object.assign(METH,{
'fonctions2/ineqg':'f(x) ≥ k : je trace y = k et je garde les abscisses des points de la courbe au-dessus. Inégalité large : crochets fermés aux points où f(x) = k ; stricte : ouverts.',
'fonctions2/signes':'Je cherche où f(x) = 0, puis le signe entre ces valeurs. ax + b : signe de a à droite de la racine. Produit : une ligne par facteur et règle des signes.',
'fonctions2/vartab':'Je lis la courbe de gauche à droite : ↗ quand elle monte, ↘ quand elle descend. Sous chaque abscisse, j\'écris son image.',
'fonctions2/affg':'b : là où la droite coupe l\'axe des ordonnées. a : j\'avance de 1 (ou q) vers la droite et je compte de combien je monte (+) ou je descends (−).',
'fonctions2/aff2':'a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁). Puis je remplace dans f(x₁) = a × x₁ + b pour trouver b.'
});
LEVELS.push(
 {id:'2de',label:'2de',sub:'Seconde',full:'Cahier de seconde',cycle:'lycee',hex:'#C4A6FF',note:'Les chapitres suivent ton livret de seconde, dans le même ordre.',chapters:[
  {id:'nombres2',n:49,title:'Ensembles de nombres et intervalles',skills:SKL.nombres2},
  {id:'arith2',n:71,title:'Arithmétique',skills:SKA2},
  {id:'racines2',n:50,title:'Puissances et racines carrées',skills:SKL.racines2},
  {id:'litteral2',n:51,title:'Calcul littéral',skills:SKL.litteral2},
  {id:'equations2',n:52,title:'Équations et inéquations',skills:SKL.equations2},
  {id:'fonctions2',n:53,title:'Généralités sur les fonctions',skills:[...FGEN,SKRAC]},
  {id:'var2',n:72,title:'Variations et extremums',skills:FVAR},
  {id:'reference2',n:54,title:'Fonctions de référence',skills:SKL.reference2},
  {id:'evol2',n:57,title:'Proportions et évolutions',skills:SKL.evol2},
  {id:'vecteurs2a',n:70,title:'Vecteurs',skills:SKL.vecteurs2a},
  {id:'vecteurs2',n:55,title:'Repérage et coordonnées',skills:[...SKL.vecteurs2,...DMIL]},
  {id:'droites2',n:56,title:'Droites et systèmes',skills:DRT},
  {id:'stats2',n:58,title:'Statistiques',skills:SKL.stats2},
  {id:'probas2',n:59,title:'Probabilités et échantillonnage',skills:SKL.probas2},
  {id:'algo2',n:73,title:'Algorithmique et programmation'}]},
 {id:'1re',label:'1re',sub:'Spé maths',full:'Cahier de première spé',cycle:'lycee',hex:'#5ED3E6',note:'Les chapitres suivent ton livret de première, dans le même ordre.',chapters:[
  {id:'degre1',n:60,title:'Le second degré',skills:SKL.degre1},
  {id:'gsuites1',n:74,title:'Généralités sur les suites',skills:GS},
  {id:'suites1',n:61,title:'Suites arithmétiques et géométriques',skills:SAG},
  {id:'deriv1',n:62,title:'Nombre dérivé et tangente',skills:ND},
  {id:'variations1',n:63,title:'Fonction dérivée et variations',skills:[...DV,...SKL.variations1]},
  {id:'expo1',n:64,title:'La fonction exponentielle',skills:SKL.expo1},
  {id:'trigo1',n:65,title:'Trigonométrie',skills:SKL.trigo1},
  {id:'prodscal1',n:66,title:'Le produit scalaire',skills:SKL.prodscal1},
  {id:'droites1',n:67,title:'Géométrie repérée',skills:SKL.droites1},
  {id:'condi1',n:68,title:'Probabilités conditionnelles',skills:SKL.condi1},
  {id:'va1',n:69,title:'Variables aléatoires',skills:SKL.va1},
  {id:'listes1',n:75,title:'Algorithmique : les listes'}]});
[['arith2','arith4'],['var2','fonctions2'],['vecteurs2','droites2'],['gsuites1','suites1'],['variations1','deriv1']].forEach(([n,o])=>Object.keys(METH).forEach(k=>{if(k.startsWith(o+'/')){const t=k.slice(o.length+1);if(!METH[n+'/'+t])METH[n+'/'+t]=METH[k]}}));
Object.keys(D4).forEach(k=>{if(k.startsWith('arith4/'))D4['arith2/'+k.slice(7)]=D4[k]});

/* ===================== 6e ===================== */
const rd=x=>Math.round(x*1e6)/1e6;
const sp=n=>spaced(String(n));
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'],TW={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
function b100(n,fin){if(n<17)return U[n];if(n<20)return'dix-'+U[n-10];const t=Math.floor(n/10),u=n%10;
  if(t<=6)return u===0?TW[t]:u===1?TW[t]+' et un':TW[t]+'-'+U[u];
  if(t===7)return n===71?'soixante et onze':'soixante-'+b100(n-60);
  if(n===80)return fin?'quatre-vingts':'quatre-vingt';return'quatre-vingt-'+b100(n-80)}
function b1000(n,fin){const c=Math.floor(n/100),r=n%100;if(!c)return b100(r,fin);const h=c===1?'cent':U[c]+' cent'+(r||!fin?'':'s');return r?h+' '+b100(r,fin):h}
function lettres(n){const m=Math.floor(n/1e6),k=Math.floor(n/1000)%1000,r=n%1000,p=[];if(m)p.push(m===1?'un million':b1000(m,true)+' millions');if(k)p.push(k===1?'mille':b1000(k,false)+' mille');if(r||!p.length)p.push(b1000(r,true));return p.join(' ')}
const tbl=(rows,head=1)=>`<table class="dt">${rows.map((r,i)=>`<tr>${r.map(c=>i<head?`<th>${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
function barsSvg(labels,vals,step){const W=300,H=170,mx=Math.ceil(Math.max(...vals)/step)*step,bw=W/labels.length;
  let g='';for(let v=0;v<=mx;v+=step){const y=140-120*v/mx;g+=`<line x1="34" y1="${y}" x2="${W+30}" y2="${y}" stroke="var(--gl)"/><text x="28" y="${y+4}" text-anchor="end" font-size="11" fill="var(--soft)">${v}</text>`}
  return`<svg viewBox="0 0 ${W+40} ${H+14}" aria-hidden="true" font-family="Inter,sans-serif">${g}${vals.map((v,i)=>`<rect x="${40+i*bw+bw*.18}" y="${140-120*v/mx}" width="${bw*.64}" height="${120*v/mx}" fill="var(--c4)" stroke="var(--ink)" stroke-width="1.5"/><text x="${40+i*bw+bw/2}" y="160" text-anchor="middle" font-size="12" fill="var(--ink)">${labels[i]}</text>`).join('')}<line x1="34" y1="140" x2="${W+34}" y2="140" stroke="var(--ink)" stroke-width="2"/></svg>`}
/* ---- droites graduées : pas décimaux, deux points éloignés, graduations en fractions ---- */
function gradSvg(n,labs,pts){const W=360,x=i=>22+i*((W-40)/n);let s=`<line x1="${x(0)}" y1="40" x2="${W-6}" y2="40" stroke="var(--ink)" stroke-width="2.5"/><path d="M${W-4} 40 l-9 -5 v10 z" fill="var(--ink)"/>`;
 for(let i=0;i<=n;i++)s+=`<line x1="${x(i).toFixed(1)}" y1="33" x2="${x(i).toFixed(1)}" y2="47" stroke="var(--ink)" stroke-width="1.4"/>`;
 labs.forEach(([i,t])=>{if(Array.isArray(t)){const[a,b]=t;s+=`<text x="${x(i).toFixed(1)}" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${a}</text><line x1="${(x(i)-7).toFixed(1)}" y1="66" x2="${(x(i)+7).toFixed(1)}" y2="66" stroke="var(--ink)" stroke-width="1.2"/><text x="${x(i).toFixed(1)}" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${b}</text>`}
  else s+=`<text x="${x(i).toFixed(1)}" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${t}</text>`;s+=`<line x1="${x(i).toFixed(1)}" y1="28" x2="${x(i).toFixed(1)}" y2="52" stroke="var(--ink)" stroke-width="2.4"/>`});
 pts.forEach(([i,t])=>{s+=`<circle cx="${x(i).toFixed(1)}" cy="40" r="5.5" fill="var(--fluo)" stroke="var(--ink)" stroke-width="2"/><text x="${x(i).toFixed(1)}" y="20" text-anchor="middle" font-size="15" font-weight="800" fill="var(--red)">${t}</text>`});
 return`<svg viewBox="0 0 ${W} 84" aria-hidden="true" font-family="Inter,sans-serif">${s}</svg>`}
const GRAD={dec:{id:'gradue',t:'Droites graduées : pas de 0,25, graduation à retrouver',g(r,L){
  if(L===1){const st=pick(r,[.25,.5,.2]),per=Math.round(1/st),n=per*3,k=ri(r,1,n);if(k%per===0)return this.g(r,L);const v=rd(k*st);
   return Q(`Quelle est l'abscisse du point A ?`,v,`Entre 0 et 1, il y a ${per} graduations : une graduation vaut 1 ÷ ${per} = ${dec(st)}. A est à ${k} graduations de 0 : ${k} × ${dec(st)} = ${dec(v)}.`,{visual:gradSvg(n,[[0,'0'],[per,'1']],[[k,'A']])})}
  if(L===2){const st=pick(r,[.25,.5,.2,.1]),a=rd(ri(r,1,40)*st),n=pick(r,[8,10,12]),g2=n-ri(r,1,2),b=rd(a+g2*st),k=ri(r,1,n);if(k===g2)return this.g(r,L);const v=rd(a+k*st);
   return Q(`Quelle est l'abscisse du point A ? (Les deux nombres sont éloignés : trouve d'abord la valeur d'une graduation.)`,v,`De ${dec(a)} à ${dec(b)}, il y a ${g2} graduations : une graduation vaut (${dec(b)} − ${dec(a)}) ÷ ${g2} = ${dec(st)}. A est à ${k} graduations de ${dec(a)} : ${dec(a)} + ${k} × ${dec(st)} = ${dec(v)}.`,{visual:gradSvg(n,[[0,dec(a)],[g2,dec(b)]],[[k,'A']])})}
  if(L===3){const st=pick(r,[.05,.02,.25,.5]),a=rd(ri(r,2,30)*st*(st<.1?10:1)),n=10,g2=ri(r,5,9),b=rd(a+g2*st);
   return Q(`Combien vaut une graduation sur cette droite ?`,st,`De ${dec(a)} à ${dec(b)}, il y a ${g2} graduations : (${dec(b)} − ${dec(a)}) ÷ ${g2} = ${dec(rd(b-a))} ÷ ${g2} = ${dec(st)}.`,{visual:gradSvg(n,[[0,dec(a)],[g2,dec(b)]],[])})}
  const st=pick(r,[.25,.2,.5]),a=rd(ri(r,4,20)*st),n=12,g2=8,b=rd(a+g2*st),ks=shuf(r,[1,2,3,4,5,6,7,9,10,11]).slice(0,4).sort((p,q)=>p-q),nm=['A','B','C','D'],j=ri(r,0,3),v=rd(a+ks[j]*st);
  return CH(`Quel point a pour abscisse ${dec(v)} ?`,nm,nm[j],`Une graduation vaut (${dec(b)} − ${dec(a)}) ÷ ${g2} = ${dec(st)}. ${dec(v)} = ${dec(a)} + ${ks[j]} × ${dec(st)} : c'est le point situé à ${ks[j]} graduations de ${dec(a)}, le point ${nm[j]}.`,{visual:gradSvg(n,[[0,dec(a)],[g2,dec(b)]],ks.map((k,i)=>[k,nm[i]]))})}},
 frac:{id:'gradfr',t:'Droites graduées en fractions',g(r,L){
  if(L<=2){const d=L===1?pick(r,[2,4,3]):pick(r,[3,5,6,7]),n=d*2+ri(r,0,d-1),k=ri(r,1,n);if(k%d===0)return this.g(r,L);
   return FQ(`L'unité est partagée en parts égales. Quelle est l'abscisse du point A ? (écris une fraction)`,[k,d],`L'unité (de 0 à 1) est partagée en ${d} : une graduation vaut ${fr(1,d)}. A est à ${k} graduations de 0 : son abscisse est ${fr(k,d)}${gcd(k,d)>1?` = ${fsimpH(k,d)}`:''}.`,{visual:gradSvg(n,[[0,'0'],[d,'1']],[[k,'A']])})}
  if(L===3){const d=pick(r,[3,4,5,6]),a=ri(r,1,4),n=d*3,ia=0,ib=d*2,k=ri(r,1,n);if(k===ib)return this.g(r,L);const num=a*d+k;
   return FQ(`Quelle est l'abscisse du point A ? (écris une fraction) Commence par trouver ce que vaut une graduation.`,[num,d],`De ${a} à ${a+2}, il y a ${ib} graduations : une graduation vaut 2 ÷ ${ib} = ${fr(1,d)}. A est à ${k} graduations de ${a} : ${a} + ${fr(k,d)} = ${fr(a*d,d)} + ${fr(k,d)} = ${fr(num,d)}.`,{visual:gradSvg(n,[[ia,String(a)],[ib,String(a+2)]],[[k,'A']])})}
  const d=pick(r,[3,4,5,6]),p=ri(r,1,d-1),n=d*2+2,k=ri(r,2,n);if(gcd(p,d)!==1)return this.g(r,L);// graduation 0 = 0 ; graduation d = 1 ; repère à p/d
  const nm=['A','B','C','D'],ks=shuf(r,Array.from({length:n},(_,i)=>i+1).filter(i=>i!==d)).slice(0,4).sort((x,y)=>x-y),j=ri(r,0,3);
  return CH(`Sur cette droite, une graduation vaut ${fr(1,d)}. Quel point a pour abscisse ${fr(ks[j],d)} ?`,nm,nm[j],`${fr(ks[j],d)} = ${ks[j]} × ${fr(1,d)} : c'est le point situé à ${ks[j]} graduations de 0, le point ${nm[j]}.`,{visual:gradSvg(n,[[0,'0'],[d,'1']],ks.map((k,i)=>[k,nm[i]]))})}},
 rel:{id:'gradrel',t:'Droites graduées avec des relatifs',g(r,L){
  const st=L<=2?pick(r,[1,2,.5]):pick(r,[.5,.25,.2]),a=-ri(r,2,8)*(st<1?1:st),n=12,g2=pick(r,[8,10]),b=rd(a+g2*st),k=ri(r,1,n);if(k===g2)return this.g(r,L);const v=rd(a+k*st);
  return Q(`Quelle est l'abscisse du point A ?`,v,`De ${n2s(a)} à ${n2s(b)}, il y a ${g2} graduations : une graduation vaut (${n2s(b)} − (${n2s(a)})) ÷ ${g2} = ${dec(rd(b-a))} ÷ ${g2} = ${dec(st)}. A est à ${k} graduations de ${n2s(a)} : ${n2s(a)} + ${k} × ${dec(st)} = ${n2s(v)}.`,{visual:gradSvg(n,[[0,n2s(a)],[g2,n2s(b)]],[[k,'A']])})}}};
function nlSvg(start,step,n,mark,lab){const x=i=>20+i*(300/n);let s=`<line x1="10" y1="40" x2="330" y2="40" stroke="var(--ink)" stroke-width="2.5"/>`;
  for(let i=0;i<=n;i++)s+=`<line x1="${x(i)}" y1="${i%5===0?30:34}" x2="${x(i)}" y2="${i%5===0?50:46}" stroke="var(--ink)" stroke-width="${i%5===0?2:1.2}"/>`;
  s+=`<text x="${x(0)}" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${start}</text><text x="${x(5)}" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${lab}</text>`;
  s+=`<circle cx="${x(mark)}" cy="40" r="6" fill="var(--fluo)" stroke="var(--ink)" stroke-width="2"/><text x="${x(mark)}" y="20" text-anchor="middle" font-size="15" font-weight="800" fill="var(--red)">A</text>`;
  return`<svg viewBox="0 0 340 78" aria-hidden="true" font-family="Inter,sans-serif">${s}</svg>`}
const SK6={};
SK6.entiers6=[
 {id:'ecrire',t:'Écrire un nombre en chiffres et en lettres',g(r,L){
  if(L<4){const n=L===1?ri(r,101,999):L===2?ri(r,1001,99999):ri(r,1e6,9e8)-ri(r,0,999)*(r()<.5?1:0);return Q(`Écris en chiffres : « ${lettres(n)} »`,n,`On place chaque classe dans le tableau (millions, mille, unités) : ${sp(n)}.`)}
  const n=pick(r,[80,280,200,300,480,80000,200000,300080,1280,2080,700,90080,180]);const c=lettres(n);
  const v=[c.replace('quatre-vingts','quatre-vingt'),c.replace(/quatre-vingt(?!s)/,'quatre-vingts'),c.replace(/cents/,'cent').replace(/cent(?![s ])$/,'cents'),c.replace(/cent /,'cents '),c.replace('mille','milles'),c.replace(/(\w) (\w)/,'$1-$2')].filter(x=>x!==c);
  return CH(`Comment s'écrit ${sp(n)} en lettres ?`,mcq(r,c,v),c,`« Vingt » et « cent » prennent un s quand ils sont multipliés et à la fin du nombre (quatre-vingts, deux cents), mais pas s'ils sont suivis d'un autre nombre. « Mille » ne prend jamais de s. Ici : ${c}.`)}},
 {id:'comparer',t:'Comparer et ranger',g(r,L){
  if(L===1){const a=ri(r,1000,99999),b=a+pick(r,[-1,1])*pick(r,[1,10,100,1000,9000]);const c=a<b?'<':a>b?'>':'=';return CH(`Compare : ${sp(a)} … ${sp(b)}`,['<','>','='],c,`On compare chiffre par chiffre, de la gauche vers la droite : ${sp(a)} ${c} ${sp(b)}.`)}
  if(L===2){const d=[ri(r,1,9),0,ri(r,1,9),ri(r,1,9)].map(String),A=[d.join(''),d[0]+d[2]+d[1]+d[3],d[0]+d[1]+d[2],d[0]+d[1]+d[2]+'0'+d[3]].map(Number),s=[...new Set(A)];const mn=Math.min(...s);
   return CH(`Quel est le plus petit nombre ?`,mcq(r,sp(mn),s.filter(x=>x!==mn).map(sp)),sp(mn),`Celui qui a le moins de chiffres est le plus petit : ${sp(mn)}.`)}
  if(L===3){const a=ri(r,100,5000),b=a+ri(r,5,60);return Q(`Combien de nombres entiers sont strictement compris entre ${sp(a)} et ${sp(b)} ?`,b-a-1,`De ${a+1} à ${b-1} : ${b-1} − ${a+1} + 1 = ${b-a-1} nombres.`)}
  const ds=shuf(r,[0,1,2,3,4,5,6,7,8,9]).slice(0,4),w=pick(r,['grand','petit']),pair=r()<.5;
  const perms=[];const rec=(p,rest)=>{if(!rest.length){perms.push(p);return}rest.forEach((d,i)=>rec(p+d,rest.filter((_,j)=>j!==i)))};rec('',ds.map(String));
  let ok=perms.filter(p=>p[0]!=='0'&&(!pair||+p[3]%2===0)).map(Number);if(!ok.length)return this.g(r,4);const v=w==='grand'?Math.max(...ok):Math.min(...ok);
  return Q(`Avec les chiffres ${ds.join(', ')} utilisés chacun une fois, quel est le plus ${w} nombre${pair?' pair':''} de 4 chiffres ?`,v,`On place les chiffres du plus ${w==='grand'?'grand au plus petit':'petit au plus grand (sans 0 au début)'}${pair?', en gardant un chiffre pair à la fin':''} : ${sp(v)}.`)}},
 {id:'abscisse',t:'Lire une abscisse',g(r,L){
  if(L<4){const st=L===1?1:L===2?pick(r,[2,5,10]):pick(r,[25,50,100]),s0=L===3?pick(r,[1000,2000,500]):0,m=ri(r,1,14);
   return Q(`Les graduations vont de ${sp(st)} en ${sp(st)}. Quelle est l'abscisse du point A ?`,s0+m*st,`A est à ${m} graduations de ${sp(s0)} : ${sp(s0)} + ${m} × ${st} = ${sp(s0+m*st)}.`,{visual:nlSvg(sp(s0),st,15,m,sp(s0+5*st))})}
  const a=10*ri(r,5,30),g=ri(r,6,12),st=pick(r,[2,5,10]),b=a+g*st,k=ri(r,1,g-1);
  return Q(`Sur une droite graduée, A a pour abscisse ${a} et B pour abscisse ${b}. Il y a ${g} graduations régulières de A à B. Quelle est l'abscisse du point situé ${k} graduations après A ?`,a+k*st,`Une graduation vaut (${b} − ${a}) ÷ ${g} = ${st}. Donc ${a} + ${k} × ${st} = ${a+k*st}.`)}}
];
SK6.decimaux6=[
 {id:'rangs',t:'Partie entière, partie décimale',g(r,L){
  if(L===1){const d=Array.from({length:7},()=>ri(r,0,9));d[0]=ri(r,1,9);const x=d.slice(0,3).join('')+','+d.slice(3).join(''),[nm,i]=pick(r,[['dixièmes',3],['centièmes',4],['millièmes',5],['dizaines',1],['unités',2]]);
   return Q(`Quel est le chiffre des ${nm} dans ${x} ?`,d[i],`Dans le tableau : ${d[0]} centaines, ${d[1]} dizaines, ${d[2]} unités, ${d[3]} dixièmes, ${d[4]} centièmes, ${d[5]} millièmes. Réponse : ${d[i]}.`)}
  if(L===2){const a=ri(r,1,9),b=ri(r,0,9),c=ri(r,1,9),v=rd(a+b/10+c/1000);return Q(`Écris en nombre décimal : ${a} + ${fr(b,10)} + ${fr(c,1000)}`,v,`${fr(b,10)} = ${dec(b/10)} et ${fr(c,1000)} = ${dec(c/1000)}, donc ${dec(v)}.`)}
  if(L===3){const v=rd(ri(r,100,999)/100),[nm,k]=pick(r,[['dixièmes',10],['centièmes',100]]);return Q(`Combien y a-t-il de ${nm} dans ${dec(v)} ?`,Math.floor(rd(v*k)),`${dec(v)} = ${Math.floor(rd(v*k))} ${nm}${k===10?' (et un reste)':''}.`)}
  const a=ri(r,1,9),b=ri(r,11,19),c=ri(r,1,9),v=rd(a+b/10+c/100);return Q(`Quel nombre a ${a} unités, ${b} dixièmes et ${c} centièmes ?`,v,`${b} dixièmes = ${dec(b/10)}. Donc ${a} + ${dec(b/10)} + ${dec(c/100)} = ${dec(v)}.`)}},
 {id:'comparer',t:'Comparer des décimaux',g(r,L){
  if(L===1){const a=rd(ri(r,100,999)/100),b=rd(a+pick(r,[-1,1])*pick(r,[.01,.1,.09,.9])),c=a<b?'<':a>b?'>':'=';return CH(`Compare : ${dec(a)} … ${dec(b)}`,['<','>','='],c,`On écrit avec autant de décimales et on compare : ${dec(a)} ${c} ${dec(b)}.`)}
  if(L===2){const e=ri(r,2,8),s=[e+.08,e+.8,e+.008,e+.18,e+.8001].map(rd),mn=Math.min(...s);return CH(`Quel est le plus petit nombre ?`,mcq(r,dec(mn),s.filter(x=>x!==mn).map(dec)),dec(mn),`Même partie entière : on compare les dixièmes, puis les centièmes… ${dec(mn)} a le plus petit.`)}
  if(L===3){const x=rd(ri(r,1,9)+ri(r,1,9)/10+ri(r,1,9)/100),c=dec(x),v=[c+'0',c.replace(',',',0'),c.replace(/,(\d)/,',$10'),'0'+c];
   return CH(`Quelle écriture est égale à ${c}0 ?`,mcq(r,c,[c.replace(',',',0'),c.replace(/,(\d)/,',$10'),c+'1',c.replace(/(\d),/,'$10,')]),c,`On peut supprimer les zéros à la fin de la partie décimale, jamais un zéro placé entre deux chiffres.`)}
  const a=ri(r,10,98),k=ri(r,1,3),A=a/10,B=(a+k)/10;return Q(`Combien de nombres décimaux à deux chiffres après la virgule sont strictement compris entre ${dec(A)} et ${dec(B)} ?`,10*k-1,`On écrit ${A.toFixed(2).replace('.',',')} et ${B.toFixed(2).replace('.',',')} : entre les deux il y a ${10*k-1} nombres à deux décimales.`)}},
 {id:'arrondi',t:'Arrondir et encadrer',g(r,L){
  const x=rd(ri(r,1000,99999)/1000);
  if(L<4){const k=[0,1,10,100][L],nm=['','à l\'unité','au dixième','au centième'][L],v=Math.round(x*k)/k;return Q(`Arrondis ${dec(x)} ${nm}.`,v,`On regarde le chiffre juste après : de 0 à 4 on garde, de 5 à 9 on augmente. Arrondi ${nm} : ${dec(v)}.`)}
  const typ=pick(r,['défaut','excès']),v=typ==='défaut'?Math.floor(x*10)/10:Math.ceil(x*10)/10;return Q(`Donne l'arrondi au dixième par ${typ} de ${dec(x)}.`,v,`${dec(Math.floor(x*10)/10)} < ${dec(x)} < ${dec(Math.ceil(x*10)/10)}. Par ${typ} : ${dec(v)}.`)}}
];
SK6.operations6=[
 {id:'addsub',t:'Additionner et soustraire',g(r,L){
  const a=rd(ri(r,100,9999)/[1,10,100,100,10][L]),b=rd(ri(r,10,999)/[1,10,10,100,100][L]);
  if(L===1)return Q(`${dec(a)} + ${dec(b)} = ?`,rd(a+b),`On pose en alignant les virgules : ${dec(rd(a+b))}.`);
  if(L===2){const[x,y]=a>b?[a,b]:[b,a];return Q(`${dec(x)} − ${dec(y)} = ?`,rd(x-y),`On aligne les virgules et on complète avec des 0 : ${dec(rd(x-y))}.`)}
  if(L===3){const c=rd(ri(r,1,99)/10);return Q(`${dec(a)} + ${dec(b)} − ${dec(c)} = ?`,rd(a+b-c),`${dec(a)} + ${dec(b)} = ${dec(rd(a+b))}, puis ${dec(rd(a+b))} − ${dec(c)} = ${dec(rd(a+b-c))}.`)}
  const n1=ri(r,80,150),p1=pick(r,[7.5,8,9.5,6.5]),n2=ri(r,20,60),p2=pick(r,[5.2,4.5,5,3.8]),v=rd(n1*p1+n2*p2);
  return Q(`Un cinéma vend ${n1} places à ${dec(p1)} € et ${n2} places à ${dec(p2)} €. Quelle est la recette (en €) ?`,v,`${n1} × ${dec(p1)} = ${dec(rd(n1*p1))} et ${n2} × ${dec(p2)} = ${dec(rd(n2*p2))}. Total : ${dec(v)} €.`)}},
 {id:'mult',t:'Multiplier',g(r,L){
  if(L===1){const a=rd(ri(r,11,99)/10),b=ri(r,2,9);return Q(`${dec(a)} × ${b} = ?`,rd(a*b),`On calcule sans la virgule (${a*10} × ${b} = ${a*10*b}), puis on remet 1 décimale : ${dec(rd(a*b))}.`)}
  if(L===2){const a=rd(ri(r,11,99)/10),b=rd(ri(r,11,99)/100);return Q(`${dec(a)} × ${dec(b)} = ?`,rd(a*b),`Sans virgules : ${Math.round(a*10)} × ${Math.round(b*100)} = ${Math.round(a*10)*Math.round(b*100)}. 1 + 2 = 3 décimales : ${dec(rd(a*b))}.`)}
  if(L===3){const a=rd(ri(r,101,9999)/100),[op,k]=pick(r,[['× 10',10],['× 100',100],['× 1 000',1000],['× 0,1',.1],['× 0,01',.01]]);return Q(`${dec(a)} ${op} = ?`,rd(a*k),`${k>1?'Multiplier par '+sp(k)+' : la virgule se décale vers la droite':'Multiplier par '+dec(k)+' : la virgule se décale vers la gauche'}. ${dec(rd(a*k))}.`)}
  const a=rd(ri(r,31,98)/10),b=rd(ri(r,21,99)/10*(r()<.5?1:10)),oa=Math.round(a),ob=Math.round(b/(b>=10?10:1))*(b>=10?10:1),c=oa*ob;
  return CH(`Quel est le meilleur ordre de grandeur de ${dec(a)} × ${dec(b)} ?`,mcq(r,sp(c),[sp(c*10),dec(rd(c/10)),sp(c*100)]),sp(c),`On arrondit : ${dec(a)} ≈ ${oa} et ${dec(b)} ≈ ${ob}, donc ${oa} × ${ob} = ${c}.`)}},
 {id:'prio',t:'Priorités et calcul astucieux',g(r,L){
  const a=ri(r,2,20),b=ri(r,2,9),c=ri(r,2,9),d=ri(r,2,9);
  if(L===1)return Q(`${a} + ${b} × ${c} = ?`,a+b*c,`La multiplication d'abord : ${b} × ${c} = ${b*c}. Puis ${a} + ${b*c} = ${a+b*c}.`);
  if(L===2)return Q(`(${a} + ${b}) × ${c} = ?`,(a+b)*c,`Les parenthèses d'abord : ${a} + ${b} = ${a+b}. Puis ${a+b} × ${c} = ${(a+b)*c}.`);
  if(L===3){const v=a*b-c*d;return v<0?this.g(r,3):Q(`${a} × ${b} − ${c} × ${d} = ?`,v,`Les multiplications d'abord : ${a*b} − ${c*d} = ${v}.`)}
  const n=ri(r,11,99),[x,y]=pick(r,[[25,4],[4,25],[50,2],[5,20],[2,50]]);return Q(`Calcule astucieusement : ${x} × ${n} × ${y}`,x*n*y,`On regroupe ${x} × ${y} = ${x*y}, puis ${x*y} × ${n} = ${x*n*y}.`)}}
];
SK6.division6=[
 {id:'eucl',t:'Division euclidienne',g(r,L){
  const d=L===1?ri(r,2,9):ri(r,11,25),q=ri(r,5,60),rs=ri(r,0,d-1),n=d*q+rs;
  if(L===1)return Q(`Dans la division euclidienne de ${n} par ${d}, quel est le quotient ?`,q,`${d} × ${q} = ${d*q} et ${d} × ${q+1} = ${d*(q+1)} dépasse ${n}. Donc ${n} = ${d} × ${q} + ${rs}.`);
  if(L===2)return Q(`Dans la division euclidienne de ${n} par ${d}, quel est le reste ?`,rs,`${n} = ${d} × ${q} + ${rs}, et ${rs} < ${d}.`);
  if(L===3){const w=pick(r,['bouquets complets','roses restantes']);return Q(`Un fleuriste a ${n} roses. Il fait des bouquets de ${d} roses. Combien de ${w} ?`,w==='bouquets complets'?q:rs,`${n} = ${d} × ${q} + ${rs} : ${q} bouquets, et il reste ${rs} roses.`)}
  const N=ri(r,100,900);const k=Math.ceil((N+1)/d)*d;return Q(`Quel est le plus petit multiple de ${d} strictement supérieur à ${N} ?`,k,`${N} = ${d} × ${Math.floor(N/d)} + ${N%d}. Le multiple suivant est ${d} × ${Math.floor(N/d)+1} = ${k}.`)}},
 {id:'divis',t:'Critères de divisibilité',g(r,L){
  if(L<4){const ds=[[2,5,10],[3,9],[4,3,9]][L-1],d=pick(r,ds),n=ri(r,100,9999)*(r()<.5?1:0)||d*ri(r,20,900),ok=n%d===0,s=String(n).split('').reduce((a,x)=>a+ +x,0);
   const why={2:`son chiffre des unités est ${n%10}`,5:`son chiffre des unités est ${n%10}`,10:`son chiffre des unités est ${n%10}`,3:`la somme de ses chiffres vaut ${s}`,9:`la somme de ses chiffres vaut ${s}`,4:`ses deux derniers chiffres forment ${n%100}`}[d];
   return YN(`${sp(n)} est-il divisible par ${d} ?`,ok,`${sp(n)} : ${why}, ${ok?'donc il est divisible par '+d:'donc il n\'est pas divisible par '+d}.`)}
  let a,b,c,st;do{a=ri(r,1,9);b=ri(r,0,9);c=ri(r,0,9);st=(9-(a+b+c)%9)%9}while(st===0);
  return Q(`Quel chiffre mettre à la place de ★ pour que ${a}${b}★${c} soit divisible par 9 ?`,st,`La somme ${a} + ${b} + ★ + ${c} doit être un multiple de 9 : ${a+b+c} + ${st} = ${a+b+c+st}.`)}},
 {id:'decimale',t:'Division décimale',g(r,L){
  if(L===1){const a=rd(ri(r,11,9999)/10),[op,k]=pick(r,[['÷ 10',10],['÷ 100',100],['÷ 1 000',1000]]);return Q(`${dec(a)} ${op} = ?`,rd(a/k),`Diviser par ${sp(k)} : la virgule se décale de ${String(k).length-1} rang${k>10?'s':''} vers la gauche. ${dec(rd(a/k))}.`)}
  if(L===2){const d=pick(r,[2,4,5,8]),v=rd(ri(r,11,400)/pick(r,[10,100])),n=rd(v*d);return Q(`${dec(n)} ÷ ${d} = ?`,v,`On pose la division, en ajoutant des 0 si besoin : ${dec(v)}.`)}
  if(L===3){const a=rd(ri(r,11,999)/10),[op,k]=pick(r,[['÷ 0,1',.1],['÷ 0,01',.01]]);return Q(`${dec(a)} ${op} = ?`,rd(a/k),`Diviser par ${dec(k)}, c'est multiplier par ${k===.1?10:100} : ${dec(rd(a/k))}.`)}
  const q=ri(r,3,40),d=pick(r,[.2,.3,.4,.5,.6,.8,1.2]),n=rd(q*d);return Q(`${dec(n)} ÷ ${dec(d)} = ?`,q,`On multiplie les deux nombres par ${d<1?10:10} : ${dec(rd(n*10))} ÷ ${dec(rd(d*10))} = ${q}.`)}}
];
SK6.fractions=[
 {id:'egal',t:'Fractions égales',g(r,L){
  let a,b;do{b=ri(r,2,9);a=ri(r,1,b+3)}while(gcd(a,b)!==1);const k=ri(r,2,L>2?12:6);
  if(L===1)return Q(`Complète : ${fr(a,b)} = ${fr('?',b*k)}`,a*k,`${b} × ${k} = ${b*k}, donc on multiplie aussi ${a} par ${k} : ${a*k}.`);
  if(L===2)return Q(`Complète : ${fr(a*k,b*k)} = ${fr('?',b)}`,a,`${b*k} ÷ ${k} = ${b}, donc ${a*k} ÷ ${k} = ${a}.`);
  if(L===3)return FQ(`Simplifie au maximum ${fr(a*k,b*k)}`,[a,b],`On divise en haut et en bas par ${k} : ${fr(a,b)}.`,{irreducible:true});
  const k2=ri(r,2,5);return Q(`Complète : ${fr(a*k,'?')} = ${fr(a*k2,b*k2)}`,b*k,`${fr(a*k2,b*k2)} = ${fr(a,b)}. Pour avoir ${a*k} en haut, on multiplie par ${k} : ${b} × ${k} = ${b*k}.`)}},
 {id:'quantite',t:'Fraction d\'une quantité',g(r,L){
  const b=pick(r,[2,3,4,5,6,10]),a=ri(r,1,b-1),k=ri(r,2,L>1?12:6),N=b*k;
  if(L<3)return Q(`Combien font ${fr(a,b)} de ${N}${L===2?' €':''} ?`,a*k,`${N} ÷ ${b} = ${k}, puis ${k} × ${a} = ${a*k}.`);
  if(L===3)return Q(`Dans une classe de ${N} élèves, les ${fr(a,b)} mangent à la cantine. Combien d'élèves ne mangent pas à la cantine ?`,N-a*k,`${fr(a,b)} de ${N} = ${a*k} élèves mangent à la cantine. ${N} − ${a*k} = ${N-a*k} n'y mangent pas.`);
  const b2=pick(r,[2,3,4]),k2=ri(r,2,6),N2=b*b2*k2,first=N2/b*a,rest=N2-first;if(rest%b2)return this.g(r,4);
  return Q(`Un livre a ${N2} pages. Léo en lit ${fr(a,b)} lundi, puis la moitié de ce qui reste mardi. Combien de pages reste-t-il ?`,rest/2,`Lundi : ${fr(a,b)} de ${N2} = ${first}. Il reste ${rest}. Mardi : ${rest} ÷ 2 = ${rest/2}. Il reste ${rest/2} pages.`)}},
 {id:'comparer',t:'Comparer des fractions',g(r,L){
  if(L===1){const b=ri(r,2,12),a=pick(r,[ri(r,1,b-1),b,ri(r,b+1,b+9)]),c=['Plus petit que 1','Égal à 1','Plus grand que 1'],ans=a<b?c[0]:a===b?c[1]:c[2];return CH(`La fraction ${fr(a,b)} est…`,c,ans,a<b?`Le numérateur est plus petit que le dénominateur.`:a===b?`Numérateur = dénominateur.`:`Le numérateur est plus grand que le dénominateur.`)}
  let a,b,c,d;
  if(L===2){d=b=ri(r,3,12);a=ri(r,1,2*b);do{c=ri(r,1,2*b)}while(c===a)}
  else if(L===3){a=c=ri(r,1,9);b=ri(r,2,12);do{d=ri(r,2,12)}while(d===b)}
  else{b=ri(r,2,6);d=b*ri(r,2,3);a=ri(r,1,2*b);do{c=ri(r,1,2*d)}while(c*b===a*d)}
  const s=a*d<c*b?'<':a*d>c*b?'>':'=';
  return CH(`Compare : ${fr(a,b)} … ${fr(c,d)}`,['<','>','='],s,L===2?`Même dénominateur : on compare les numérateurs ${a} et ${c}.`:L===3?`Même numérateur : la plus grande est celle qui a le plus petit dénominateur.`:`On met au même dénominateur : ${fr(a,b)} = ${fr(a*d/b,d)}, que l'on compare à ${fr(c,d)}.`)}}
];
SK6.droites6=[
 {id:'notation',t:'Droite, segment, demi-droite',g(r,L){
  const N=[['[AB]','le segment d\'extrémités A et B'],['(AB)','la droite qui passe par A et B'],['[AB)','la demi-droite d\'origine A qui passe par B'],['AB','la longueur du segment [AB]']];
  if(L<3){const [s,m]=pick(r,L===1?N.slice(0,2):N);return CH(`Que désigne ${s} ?`,N.map(x=>x[1]),m,`Crochet : la ligne s'arrête au point. Parenthèse : la ligne continue. Sans rien : c'est un nombre, une longueur.`)}
  if(L===3){const [q,a,e]=pick(r,[['Trois points sont alignés quand…','ils appartiennent à une même droite','C\'est la définition de l\'alignement.'],['Un point C appartient à (AB) mais pas à [AB]. Alors C est…','sur la droite, en dehors du segment','La droite continue au-delà de A et B, pas le segment.'],['Le symbole ∈ signifie…','appartient à','B ∈ (AC) se lit « B appartient à la droite (AC) ».']]);return CH(q,a==='sur la droite, en dehors du segment'?shuf(r,[a,'sur le segment [AB]','en dehors de la droite (AB)','au milieu de [AB]']):a==='appartient à'?shuf(r,[a,'n\'appartient pas à','est parallèle à','est perpendiculaire à']):shuf(r,[a,'ils sont à la même distance','ils forment un triangle','ils sont sur un même cercle']),a,e)}
  const [q,a,e]=pick(r,[['Par deux points distincts, combien de droites passe-t-il ?','1','Une seule droite passe par deux points distincts.'],['Par un point, combien de droites passe-t-il ?','une infinité','On peut en tracer autant qu\'on veut.'],['Combien de segments différents peut-on tracer avec 4 points dont 3 ne sont jamais alignés ?','6','AB, AC, AD, BC, BD, CD : 6 segments.']]);return CH(q,mcq(r,a,['1','2','6','une infinité','4']),a,e)}},
 {id:'mesures',t:'Milieu, cercle et longueurs',g(r,L){
  if(L===1){if(r()<.5){const d=ri(r,3,30);return Q(`Un cercle a un diamètre de ${d} cm. Quel est son rayon (en cm) ?`,d/2,`Le diamètre est le double du rayon : ${d} ÷ 2 = ${dec(d/2)}.`)}const R=pick(r,[ri(r,2,20),rd(ri(r,15,95)/10)]);return Q(`Un cercle a un rayon de ${dec(R)} cm. Quel est son diamètre (en cm) ?`,rd(2*R),`Le diamètre est le double du rayon : 2 × ${dec(R)} = ${dec(rd(2*R))}.`)}
  if(L===2){const d=ri(r,5,19);return Q(`M est le milieu de [KC] et KC = ${d} cm. Combien mesure KM (en cm) ?`,d/2,`Le milieu partage le segment en deux longueurs égales : ${d} ÷ 2 = ${dec(d/2)}.`)}
  if(L===3){const a=rd(ri(r,15,60)/10),b=rd(ri(r,15,60)/10);return Q(`A, B et C sont alignés dans cet ordre. AB = ${dec(a)} cm et BC = ${dec(b)} cm. Combien mesure AC (en cm) ?`,rd(a+b),`B est entre A et C : AC = AB + BC = ${dec(a)} + ${dec(b)} = ${dec(rd(a+b))}.`)}
  const R=ri(r,3,9),d=ri(r,1,R-1);return Q(`Un cercle a pour centre O et pour rayon ${R} cm. Le point M est à ${d} cm de O (à l'intérieur du cercle). Combien de cm faut-il ajouter pour atteindre le cercle en partant de O, en passant par M ?`,R-d,`Tous les points du cercle sont à ${R} cm de O. Il reste ${R} − ${d} = ${R-d} cm.`)}}
];
SK6.perp6=[
 {id:'props',t:'Perpendiculaires et parallèles',g(r,L){
  const P=[['(a) ⊥ (c) et (b) ⊥ (c)','(a) // (b)','Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles entre elles.'],
   ['(a) // (b) et (c) ⊥ (a)','(c) ⊥ (b)','Si deux droites sont parallèles, alors toute droite perpendiculaire à l\'une est perpendiculaire à l\'autre.'],
   ['(a) // (c) et (b) // (c)','(a) // (b)','Si deux droites sont parallèles à une même droite, alors elles sont parallèles entre elles.']];
  const [h,c,p]=pick(r,P);
  if(L===1){CUR=[];return{type:'cloze',blanks:CUR,text:`On sait que ${h}. Complète la rédaction.`,lines:[[`On sait que : ${h}.`],['Or : ',SL(P.map(x=>x[2]),p,r)],['Donc : ',SL(['(a) // (b)','(a) ⊥ (b)','(c) ⊥ (b)','(c) // (b)'],c,r),'.']],explain:`<p>${p}</p><p>Donc ${c}.</p>`}}
  if(L===2)return CH(`${h}. Que peut-on en déduire ?`,mcq(r,c,['(a) // (b)','(a) ⊥ (b)','(c) ⊥ (b)','(c) // (b)']),c,p);
  if(L===3){const [x,y,z]=shuf(r,pick(r,[['d','e','f'],['a','b','c'],['d₁','d₂','d₃'],['Δ','D','D′']])),t=ri(r,0,2),R=[[`(${x}) ⊥ (${y}) et (${y}) ⊥ (${z})`,'Elles sont parallèles',P[0][2]],[`(${x}) // (${y}) et (${y}) ⊥ (${z})`,'Elles sont perpendiculaires',P[1][2]],[`(${x}) // (${y}) et (${y}) // (${z})`,'Elles sont parallèles',P[2][2]]][t];
   return CH(`${R[0]}. Que peut-on dire de (${x}) et (${z}) ?`,['Elles sont parallèles','Elles sont perpendiculaires','On ne peut pas savoir'],R[1],R[2])}
  const k=pick(r,[0,1]);return CH(k?`(d₁) ⊥ (d₂), (d₂) ⊥ (d₃) et (d₃) ⊥ (d₄). Que peut-on dire de (d₁) et (d₄) ?`:`(d₁) ⊥ (d₂), (d₂) ⊥ (d₃) et (d₃) // (d₄). Que peut-on dire de (d₁) et (d₄) ?`,['Elles sont parallèles','Elles sont perpendiculaires','On ne peut pas savoir'],k?'Elles sont perpendiculaires':'Elles sont parallèles',k?`(d₁) // (d₃) (deux perpendiculaires à (d₂)), et (d₃) ⊥ (d₄), donc (d₁) ⊥ (d₄).`:`(d₁) // (d₃), et (d₃) // (d₄), donc (d₁) // (d₄).`)}},
 {id:'distance',t:'Distances et parallèles',g(r,L){
  const a=ri(r,2,9),b=ri(r,1,9);
  if(L===1)return Q(`A est à ${a} cm de (d). (d′) est parallèle à (d) et passe par A. Quelle est la distance entre (d) et (d′) (en cm) ?`,a,`Deux parallèles sont partout à la même distance : ${a} cm.`);
  if(L===2)return Q(`(d₁) et (d₂) sont parallèles à (d), de part et d'autre de (d), à ${a} cm et ${b} cm. Distance entre (d₁) et (d₂) (en cm) ?`,a+b,`Elles sont de chaque côté : ${a} + ${b} = ${a+b} cm.`);
  if(L===3){const [x,y]=a>b?[a,b]:[b+a,b];return Q(`(d₁) et (d₂) sont parallèles à (d), du même côté de (d), à ${x} cm et ${y} cm. Distance entre (d₁) et (d₂) (en cm) ?`,x-y,`Même côté : ${x} − ${y} = ${x-y} cm.`)}
  return CH(`Combien de droites parallèles à (d) sont situées à exactement ${a} cm de (d) ?`,['0','1','2','une infinité'],'2',`Une de chaque côté de (d).`)}}
];
SK6.angles6=[
 {id:'nature',t:'Nature d\'un angle',g(r,L){
  const C=['aigu','droit','obtus','plat'];
  if(L<3){const v=L===1?pick(r,[ri(r,10,80),90,ri(r,100,170),180]):pick(r,[89,91,ri(r,1,20),179,ri(r,92,178)]);const n=v<90?'aigu':v===90?'droit':v<180?'obtus':'plat';return CH(`Un angle de ${v}° est…`,C,n,`Aigu : entre 0° et 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.`)}
  if(L===3){const h=ri(r,1,6);return Q(`Quel angle (le plus petit) forment les aiguilles d'une horloge à ${h} h ?`,30*h,`Le cadran fait 360° pour 12 heures : 30° par heure. ${h} × 30 = ${30*h}°.`)}
  const h=pick(r,[1,2,3,4,5,7,8,9,10,11]),v=Math.abs(30*h+15-180),a=Math.min(v,360-v);return Q(`Quel angle (le plus petit) forment les aiguilles d'une horloge à ${h} h 30 ?`,a,`À ${h} h 30, la petite aiguille est à mi-chemin entre ${h} et ${h+1} : ${30*h+15}°. La grande est sur le 6 : 180°. Écart : ${a}°.`)}},
 {id:'mesure',t:'Mesurer et calculer un angle',g(r,L){
  const a=ri(r,15,75);
  if(L===1){const b=180-a,ob=r()<.5;return Q(`Sur un rapporteur, on lit ${a} sur une graduation et ${b} sur l'autre. L'angle est ${ob?'obtus':'aigu'}. Quelle est sa mesure (en °) ?`,ob?b:a,`Un angle ${ob?'obtus mesure plus':'aigu mesure moins'} de 90° : c'est ${ob?b:a}°.`)}
  if(L===2)return Q(`Un angle droit est partagé en deux angles. L'un mesure ${a}°. Combien mesure l'autre ?`,90-a,`90 − ${a} = ${90-a}.`);
  if(L===3)return Q(`Un angle plat est partagé en deux angles. L'un mesure ${a+40}°. Combien mesure l'autre ?`,140-a,`180 − ${a+40} = ${140-a}.`);
  const b=ri(r,20,70);return Q(`Un angle plat est partagé en trois angles : ${a}°, ${b}° et un troisième. Combien mesure-t-il ?`,180-a-b,`180 − ${a} − ${b} = ${180-a-b}.`)}}
];
SK6.triangles6=[
 {id:'nature',t:'Triangles et quadrilatères',g(r,L){
  if(L===1){const [q,a,e]=pick(r,[['Un triangle qui a deux côtés de même longueur est…','isocèle','Isocèle : deux côtés égaux.'],['Un triangle qui a trois côtés de même longueur est…','équilatéral','Équilatéral : trois côtés égaux.'],['Un triangle qui a un angle droit est…','rectangle','Rectangle : un angle droit.']]);return CH(q,['isocèle','équilatéral','rectangle','quelconque'],a,e)}
  if(L===2){const [q,a,e]=pick(r,[['Quel quadrilatère a 4 angles droits et des diagonales de même longueur ?','Rectangle','Le rectangle.'],['Un quadrilatère a 4 côtés de même longueur, mais on ne sait rien de ses angles. C\'est forcément un…','Losange','Si un quadrilatère a 4 côtés de même longueur, alors c\'est un losange. Ce n\'est pas forcément un carré : il faudrait aussi un angle droit.'],['Quel quadrilatère est à la fois un rectangle et un losange ?','Carré','Le carré.']]);return CH(q,['Rectangle','Losange','Carré','Trapèze'],a,e)}
  if(L===3){const [q,ok,e]=pick(r,[['Un carré est un rectangle.',true,'Il a 4 angles droits.'],['Un rectangle est un carré.',false,'Ses 4 côtés ne sont pas forcément égaux.'],['Un carré est un losange.',true,'Il a 4 côtés égaux.'],['Un losange a toujours 4 angles droits.',false,'Pas forcément.'],['Les diagonales d\'un losange sont perpendiculaires.',true,'Oui, c\'est une propriété du losange.']]);return YN(`Vrai ? « ${q} »`,ok,e)}
  const n=2*ri(r,4,12);return Q(`Avec ${n} allumettes posées bout à bout, combien de rectangles différents (côtés entiers, carré compris) peut-on former ?`,Math.floor(n/4),`Longueur + largeur = ${n/2}. Les couples possibles : ${Array.from({length:Math.floor(n/4)},(_,i)=>`${n/2-i-1} et ${i+1}`).join(', ')}. Donc ${Math.floor(n/4)}.`)}},
 {id:'perimetre',t:'Périmètre de triangles et losanges',g(r,L){
  const a=ri(r,3,12),b=ri(r,2,9);
  if(L===1)return Q(`Un triangle isocèle a deux côtés de ${a} cm et une base de ${b} cm. Quel est son périmètre (en cm) ?`,2*a+b,`${a} + ${a} + ${b} = ${2*a+b}.`);
  if(L===2)return Q(`Un triangle équilatéral a un périmètre de ${3*a} cm. Combien mesure un côté ?`,a,`Trois côtés égaux : ${3*a} ÷ 3 = ${a}.`);
  if(L===3)return Q(`Un triangle isocèle a un périmètre de ${2*a+b} cm et deux côtés égaux de ${a} cm. Combien mesure la base ?`,b,`${2*a+b} − 2 × ${a} = ${b}.`);
  return Q(`Un losange et un triangle équilatéral ont le même périmètre. Le côté du triangle mesure ${4*a} cm. Combien mesure le côté du losange ?`,3*a,`Périmètre : 3 × ${4*a} = ${12*a}. Le losange a 4 côtés égaux : ${12*a} ÷ 4 = ${3*a}.`)}}
];
const AX={A:1,B:1,C:1,D:1,E:1,H:2,I:2,K:1,L:0,M:1,N:0,O:2,S:0,T:1,U:1,V:1,W:1,X:2,Y:1,Z:0};
SK6.symetrie6=[
 {id:'axes',t:'Axes de symétrie',g(r,L){
  if(L===1){const [f,n]=pick(r,[['un carré',4],['un rectangle (non carré)',2],['un losange (non carré)',2],['un triangle équilatéral',3],['un triangle isocèle (non équilatéral)',1]]);return Q(`Combien d'axes de symétrie a ${f} ?`,n,`Plie la figure dans ta tête : ${f} a ${n} axe${n>1?'s':''} de symétrie.`)}
  if(L===2){const l=pick(r,Object.keys(AX));return Q(`Combien d'axes de symétrie a la lettre majuscule ${l} (en écriture d'imprimerie simple) ?`,AX[l],`${l} : ${AX[l]} axe${AX[l]>1?'s':''}.`)}
  if(L===3){const [f,n]=pick(r,[['un pentagone régulier',5],['un hexagone régulier',6],['un octogone régulier',8],['un cercle','une infinité']]);return CH(`Combien d'axes de symétrie a ${f} ?`,['4','5','6','8','une infinité'].filter((x,i,a)=>true),String(n),`Un polygone régulier à n côtés a n axes ; un cercle en a une infinité (tous ses diamètres).`)}
  const ls=shuf(r,Object.keys(AX)).slice(0,6),k=ls.filter(l=>AX[l]>0).length;return Q(`Parmi les lettres ${ls.join(', ')}, combien ont au moins un axe de symétrie ?`,k,`Avec axe : ${ls.filter(l=>AX[l]>0).join(', ')||'aucune'}. Sans axe : ${ls.filter(l=>!AX[l]).join(', ')||'aucune'}.`)}},
 {id:'props',t:'Propriétés de la symétrie',g(r,L){
  const a=ri(r,3,12);
  if(L===1){const [q,ok]=pick(r,[['La symétrie axiale conserve les longueurs.',true],['La symétrie axiale conserve les angles.',true],['La symétrie axiale agrandit les figures.',false],['La symétrie axiale conserve les aires.',true]]);return YN(`Vrai ? « ${q} »`,ok,`La symétrie axiale conserve les longueurs, les angles, les aires et l'alignement.`)}
  if(L===2)return Q(`[A′B′] est le symétrique de [AB] par rapport à (d), et AB = ${a} cm. Combien mesure A′B′ ?`,a,`La symétrie conserve les longueurs : ${a} cm.`);
  if(L===3)return Q(`M est sur la médiatrice de [AB] et MA = ${a} cm. Combien mesure MB ?`,a,`Tout point de la médiatrice est à égale distance des extrémités : MB = MA = ${a} cm.`);
  const b=ri(r,2,9),c=ri(r,2,9);return Q(`Un triangle a des côtés de ${a}, ${b} et ${c} cm. Quel est le périmètre de son symétrique par rapport à une droite (en cm) ?`,a+b+c,`La symétrie conserve les longueurs, donc le périmètre : ${a+b+c} cm.`)}}
];
SK6.aires6=[
 {id:'perim',t:'Périmètres',g(r,L){
  const Lg=ri(r,3,20),l=ri(r,2,Lg);
  if(L===1)return Q(`Quel est le périmètre d'un rectangle de ${Lg} cm sur ${l} cm ?`,2*(Lg+l),`P = 2 × (${Lg} + ${l}) = ${2*(Lg+l)} cm.`);
  if(L===2)return Q(`Un carré a un périmètre de ${4*l} cm. Combien mesure son côté ?`,l,`${4*l} ÷ 4 = ${l}.`);
  if(L===3){const R=ri(r,2,12),v=r1(2*Math.PI*R);return Q(`Quelle est la longueur d'un cercle de rayon ${R} cm (arrondie au dixième) ?`,v,`L = 2 × π × r = 2 × π × ${R} ≈ ${dec(v)} cm.`)}
  const p=pick(r,[8,12,15]);return Q(`Un jardin rectangulaire mesure ${Lg} m sur ${l} m. On le clôture avec un grillage à ${p} € le mètre. Combien coûte la clôture (en €) ?`,2*(Lg+l)*p,`Périmètre : 2 × (${Lg} + ${l}) = ${2*(Lg+l)} m. Coût : ${2*(Lg+l)} × ${p} = ${2*(Lg+l)*p} €.`)}},
 {id:'aire',t:'Aires',g(r,L){
  const Lg=ri(r,3,20),l=ri(r,2,Lg);
  if(L===1)return Q(`Quelle est l'aire d'un rectangle de ${Lg} cm sur ${l} cm (en cm²) ?`,Lg*l,`A = L × l = ${Lg} × ${l} = ${Lg*l} cm².`);
  if(L===2){const b=2*ri(r,2,10),h=ri(r,2,12);return Q(`Un triangle rectangle a des côtés de l'angle droit de ${b} cm et ${h} cm. Quelle est son aire (en cm²) ?`,b*h/2,`C'est la moitié d'un rectangle : ${b} × ${h} ÷ 2 = ${b*h/2} cm².`)}
  if(L===3){const R=ri(r,2,10),v=r1(Math.PI*R*R);return Q(`Quelle est l'aire d'un disque de rayon ${R} cm (arrondie au dixième, en cm²) ?`,v,`A = π × r × r = π × ${R} × ${R} ≈ ${dec(v)} cm².`)}
  const k=pick(r,[20,25,10]),A=k*ri(r,3,20),w=pick(r,[5,10,12,15,20]);if(A%w)return this.g(r,4);
  return Q(`On sème du gazon sur un terrain rectangulaire de ${w} m sur ${A/w} m. Il faut 1 kg de graines pour ${k} m². Combien de kg faut-il ?`,A/k,`Aire : ${w} × ${A/w} = ${A} m². Graines : ${A} ÷ ${k} = ${A/k} kg.`)}}
];
SK6.volumes6=[
 {id:'volume',t:'Volume du pavé et du cube',g(r,L){
  const a=ri(r,2,12),b=ri(r,2,10),c=ri(r,2,10);
  if(L===1)return Q(`Quel est le volume d'un pavé droit de ${a} cm × ${b} cm × ${c} cm (en cm³) ?`,a*b*c,`V = L × l × h = ${a} × ${b} × ${c} = ${a*b*c} cm³.`);
  if(L===2)return Q(`Quel est le volume d'un cube d'arête ${a} cm (en cm³) ?`,a**3,`V = c × c × c = ${a}³ = ${a**3} cm³.`);
  if(L===3){const x=10*ri(r,3,8),y=10*ri(r,2,5),z=10*ri(r,2,5),v=x*y*z/1000;return Q(`Un aquarium mesure ${x} cm × ${y} cm × ${z} cm. Combien de litres d'eau peut-il contenir ?`,v,`V = ${x} × ${y} × ${z} = ${sp(x*y*z)} cm³. Et 1 000 cm³ = 1 L : ${v} L.`)}
  const V=a*b*c;return Q(`Un pavé droit a un volume de ${V} cm³, une longueur de ${a} cm et une largeur de ${b} cm. Quelle est sa hauteur (en cm) ?`,c,`h = V ÷ (L × l) = ${V} ÷ ${a*b} = ${c} cm.`)}},
 {id:'unites',t:'Unités de volume et de contenance',g(r,L){
  if(L===1){const k=ri(r,2,9),[q,a]=pick(r,[[`${k} dm³ = combien de L ?`,k],[`${k} L = combien de cm³ ?`,k*1000],[`${k*10} cm³ = combien de mL ?`,k*10],[`${k} m³ = combien de L ?`,k*1000],[`${k*1000} mL = combien de L ?`,k],[`${k} L = combien de dm³ ?`,k]]);return Q(q,a,`1 dm³ = 1 L ; 1 cm³ = 1 mL ; 1 L = 1 000 cm³ ; 1 m³ = 1 000 L.`)}
  if(L===2){const v=ri(r,100,9000);return Q(`${sp(v)} cm³ = combien de litres ?`,v/1000,`1 000 cm³ = 1 L, donc ${sp(v)} ÷ 1 000 = ${dec(v/1000)} L.`)}
  if(L===3){const v=rd(ri(r,1,40)/10);return Q(`${dec(v)} m³ = combien de litres ?`,rd(v*1000),`1 m³ = 1 000 L : ${dec(v)} × 1 000 = ${sp(rd(v*1000))} L.`)}
  const c=pick(r,[10,20,5]);return Q(`Combien de petits cubes de 1 cm d'arête faut-il pour remplir une boîte cubique de ${c} cm d'arête ?`,c**3,`${c} × ${c} × ${c} = ${sp(c**3)} petits cubes, soit ${dec(c**3/1000)} L.`)}},
 {id:'solides',t:'Faces, arêtes, sommets',g(r,L){
  const S=[['faces','un cube',6],['arêtes','un cube',12],['sommets','un pavé droit',8],['faces','un pavé droit',6],['arêtes','un pavé droit',12]];
  if(L<3){const [w,s,n]=pick(r,S);return Q(`Combien de ${w} a ${s} ?`,n,`Un pavé droit (et un cube) a 6 faces, 12 arêtes et 8 sommets.`)}
  if(L===3){const [s,f,a,v]=pick(r,[['un prisme droit à base triangulaire',5,9,6],['une pyramide à base carrée',5,8,5],['une pyramide à base triangulaire',4,6,4],['un cube',6,12,8],['un pavé droit',6,12,8]]),[w,n]=pick(r,[['faces',f],['arêtes',a],['sommets',v]]);return Q(`Combien de ${w} a ${s} ?`,n,`${s[0].toUpperCase()+s.slice(1)} a ${f} faces, ${a} arêtes et ${v} sommets.`)}
  const x=ri(r,2,6),y=ri(r,2,5),z=ri(r,2,4);return Q(`Combien de petits cubes de 1 cm d'arête faut-il pour remplir un pavé droit de ${x} cm de longueur, ${y} cm de largeur et ${z} cm de hauteur ?`,x*y*z,`Une couche contient ${x} × ${y} = ${x*y} cubes, et il y a ${z} couches : ${x*y} × ${z} = ${x*y*z} cubes.`)}}
];
SK6.prop6=[
 {id:'quatrieme',t:'Compléter un tableau',g(r,L){
  if(L===1){const p=ri(r,2,15),a=ri(r,2,6),b=ri(r,7,30);return Q(`${a} places de cinéma coûtent ${a*p} €. Combien coûtent ${b} places (en €) ?`,b*p,`Une place : ${a*p} ÷ ${a} = ${p} €. Puis ${b} × ${p} = ${b*p} €.`)}
  if(L===2){const p=pick(r,[1.2,1.5,2.5,0.8,1.6]),a=ri(r,2,5),b=ri(r,6,12);return Q(`${a} croissants coûtent ${dec(rd(a*p))} €. Combien coûtent ${b} croissants (en €) ?`,rd(b*p),`Un croissant : ${dec(rd(a*p))} ÷ ${a} = ${dec(p)} €. ${b} × ${dec(p)} = ${dec(rd(b*p))} €.`)}
  if(L===3){const n=pick(r,[2,3,4,5,6,8]),f=n*pick(r,[25,40,50,60,75,100]),m=n*pick(r,[2,3,4]);return Q(`Pour ${n} personnes, il faut ${f} g de farine. Combien en faut-il pour ${m} personnes (en g) ?`,f*m/n,`${m} = ${n} × ${m/n}, donc ${f} × ${m/n} = ${f*m/n} g.`)}
  const a=ri(r,2,6),b=a+ri(r,1,4),p=ri(r,3,12);return Q(`${a} cahiers coûtent ${a*p} € et ${b} cahiers coûtent ${b*p} €. Combien coûtent ${a+b} cahiers (en €) ?`,(a+b)*p,`On additionne les colonnes : ${a} + ${b} = ${a+b}, donc ${a*p} + ${b*p} = ${(a+b)*p} €.`)}},
 {id:'reconnaitre',t:'Reconnaître la proportionnalité',g(r,L){
  const k=pick(r,[2,3,4,5,12,14]),xs=shuf(r,[1,2,3,4,5,6,7,8,9,10]).slice(0,L+1).sort((a,b)=>a-b),ok=r()<.5,ys=xs.map(x=>x*k);if(!ok)ys[ri(r,1,ys.length-1)]+=pick(r,[-1,1,2]);
  if(L===4){const [q,a]=pick(r,[['La taille d\'un enfant est proportionnelle à son âge.',false],['Le prix payé est proportionnel au nombre de baguettes (même prix chacune).',true],['Le périmètre d\'un carré est proportionnel à son côté.',true],['L\'aire d\'un carré est proportionnelle à son côté.',false],['La masse de farine est proportionnelle au nombre de gâteaux (même recette).',true],['Le prix d\'un taxi avec une prise en charge fixe est proportionnel à la distance.',false],['La distance parcourue à vitesse constante est proportionnelle à la durée.',true],['Le nombre de roues est proportionnel au nombre de vélos.',true],['La pointure est proportionnelle à l\'âge.',false],['Le prix de l\'essence est proportionnel au nombre de litres achetés.',true],['La température est proportionnelle à l\'heure de la journée.',false]]);return YN(`Vrai ? « ${q} »`,a,a?'On multiplie toujours par le même nombre.':'Il n\'y a pas de coefficient fixe.')}
  return YN(`Ce tableau est-il un tableau de proportionnalité ?`,ok,`On divise chaque nombre du bas par celui du haut : ${xs.map((x,i)=>dec(rd(ys[i]/x))).join(' ; ')}. ${ok?'Toujours le même : oui.':'Pas toujours le même : non.'}`,{visual:tbl([xs,ys],0)})}},
 {id:'durees',t:'Heures et minutes',g(r,L){
  if(L===1){const h=ri(r,1,12);if(r()<.5)return Q(`${60*h} min = combien d'heures ?`,h,`1 h = 60 min : ${60*h} ÷ 60 = ${h}.`);const m=pick(r,[0,0,10,15,20,30,45]);return Q(`${h} h${m?' '+m+' min':''} = combien de minutes ?`,60*h+m,`1 h = 60 min : ${h} × 60${m?' + '+m:''} = ${60*h+m}.`)}
  if(L===2){const h=ri(r,1,3)+pick(r,[.1,.2,.5,.25,.75]),m=Math.round(h*60);return Q(`${dec(h)} h = combien de minutes ?`,m,`${dec(h)} h = ${Math.floor(h)} h + ${dec(rd(h-Math.floor(h)))} × 60 min = ${m} min. Ce n'est pas ${Math.floor(h)} h ${String(dec(h)).split(',')[1]} !`)}
  if(L===3){const m=ri(r,70,400);return Q(`${m} min = ${Math.floor(m/60)} h et combien de minutes ?`,m%60,`${m} = 60 × ${Math.floor(m/60)} + ${m%60}.`)}
  const hh=ri(r,1,3),mm=pick(r,[6,12,15,18,24,30,36,42,45,48,54]);return Q(`${hh} h ${mm} min = combien d'heures (en nombre décimal) ?`,rd(hh+mm/60),`${mm} min = ${mm} ÷ 60 = ${dec(rd(mm/60))} h. Donc ${dec(rd(hh+mm/60))} h.`)}}
];
SK6.donnees6=[
 {id:'tableau',t:'Lire un tableau',g(r,L){
  const T=['À pied','Vélo','Bus','Voiture'],A=T.map(()=>ri(r,2,11)),B=T.map(()=>ri(r,2,11)),i=ri(r,0,3),tA=A.reduce((s,x)=>s+x,0),tB=B.reduce((s,x)=>s+x,0);
  const vis=tbl([['Transport',...T,'Total'],['6e A',...A,tA],['6e B',...B,tB]]);
  if(L===1)return Q(`Combien d'élèves de 6e B viennent ${T[i]==='Bus'?'en bus':T[i]==='Voiture'?'en voiture':T[i]==='Vélo'?'à vélo':'à pied'} ?`,B[i],`On lit la ligne 6e B, colonne « ${T[i]} » : ${B[i]}.`,{visual:vis});
  if(L===2)return Q(`Combien d'élèves des deux classes viennent en « ${T[i]} » ?`,A[i]+B[i],`${A[i]} + ${B[i]} = ${A[i]+B[i]}.`,{visual:vis});
  if(L===3)return Q(`Combien d'élèves de plus en 6e ${tA>=tB?'A':'B'} qu'en 6e ${tA>=tB?'B':'A'} ?`,Math.abs(tA-tB),`${Math.max(tA,tB)} − ${Math.min(tA,tB)} = ${Math.abs(tA-tB)}.`,{visual:vis});
  const tot=pick(r,[20,25,50]),v=ri(r,1,tot-1),pc=v*100/tot;if(!Number.isInteger(pc))return this.g(r,4);
  return Q(`Dans une classe de ${tot} élèves, ${v} viennent à pied. Quel pourcentage des élèves cela représente-t-il ?`,pc,`${fr(v,tot)} = ${fr(pc,100)} = ${pc} %.`)}},
 {id:'diagramme',t:'Lire un diagramme en barres',g(r,L){
  const F=['Pomme','Banane','Kiwi','Fraise'],step=pick(r,[1,2,5]),V=F.map(()=>step*ri(r,1,9)),i=ri(r,0,3),j=(i+ri(r,1,3))%4,tot=V.reduce((s,x)=>s+x,0),vis=barsSvg(F,V,step*2>V.reduce((a,b)=>Math.max(a,b))?step:step*2);
  if(L===1)return Q(`D'après le diagramme, combien d'élèves préfèrent « ${F[i]} » ?`,V[i],`On lit la hauteur de la barre « ${F[i]} » : ${V[i]}.`,{visual:vis});
  if(L===2)return Q(`D'après le diagramme, combien d'élèves ont répondu en tout ?`,tot,`${V.join(' + ')} = ${tot}.`,{visual:vis});
  if(L===3)return Q(`Combien d'élèves de plus préfèrent « ${V[i]>=V[j]?F[i]:F[j]} » plutôt que « ${V[i]>=V[j]?F[j]:F[i]} » ?`,Math.abs(V[i]-V[j]),`${Math.max(V[i],V[j])} − ${Math.min(V[i],V[j])} = ${Math.abs(V[i]-V[j])}.`,{visual:vis});
  return FQ(`D'après le diagramme, quelle fraction des élèves préfère « ${F[i]} » ?`,[V[i],tot],`${V[i]} élèves sur ${tot} : ${fr(V[i],tot)}${gcd(V[i],tot)>1?` = ${fsimpH(V[i],tot)}`:''}.`,{visual:vis})}}
];


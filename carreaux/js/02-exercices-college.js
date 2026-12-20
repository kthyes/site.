/* ---------- générateurs d'exercices ---------- */
function genFrac(r){
  const t=ri(r,0,3);
  if(t===0){const b=pick(r,[2,3,4,5,10]),a=ri(r,1,b-1),k=ri(r,2,9),n=b*k;
    return{text:`Combien font ${fr(a,b)} de ${n} ?`,type:'num',answer:a*k,display:String(a*k),explain:`${n} ÷ ${b} = ${k}, puis ${k} × ${a} = ${a*k}.`}}
  if(t===1){let a,b;do{b=ri(r,2,9);a=ri(r,1,b-1)}while(gcd(a,b)!==1);const k=ri(r,2,6);
    return{text:`Simplifie au maximum ${fr(a*k,b*k)}`,type:'frac',irreducible:true,answer:[a,b],display:`${a}/${b}`,explain:`On divise le numérateur et le dénominateur par ${k} : ${fr(a*k,b*k)} = ${fr(a,b)}.`}}
  if(t===2){const b=ri(r,2,9),a=ri(r,1,b-1),k=ri(r,2,8);
    return{text:`Complète : ${fr(a,b)} = ${fr('?',b*k)}`,type:'num',answer:a*k,display:String(a*k),explain:`${b} × ${k} = ${b*k}, donc on multiplie aussi ${a} par ${k} : ${a*k}.`}}
  const b=ri(r,2,12);const a=pick(r,[ri(r,1,b-1),b,ri(r,b+1,b+9)]);
  const c=['Plus petit que 1','Égal à 1','Plus grand que 1'];const ans=a<b?c[0]:a===b?c[1]:c[2];
  return{text:`La fraction ${fr(a,b)} est…`,type:'choice',choices:c,answer:ans,display:ans,
    explain:a<b?`Le numérateur ${a} est plus petit que le dénominateur ${b}.`:a===b?`Le numérateur et le dénominateur sont égaux.`:`Le numérateur ${a} est plus grand que le dénominateur ${b}.`}
}
function genRel(r){
  const t=ri(r,0,2);
  if(t<2){const x=nz(r,-15,15),y=nz(r,-15,15);
    if(t===0){const s=x+y;let e;
      if(s===0)e=`${rel(x)} et ${rel(y)} sont opposés : leur somme vaut 0.`;
      else if((x>0)===(y>0))e=`Même signe : ${Math.abs(x)} + ${Math.abs(y)} = ${Math.abs(s)}, et on garde le signe ${x>0?'+':M}.`;
      else e=`Signes différents : ${Math.max(Math.abs(x),Math.abs(y))} − ${Math.min(Math.abs(x),Math.abs(y))} = ${Math.abs(s)}, avec le signe de ${rel(Math.abs(x)>Math.abs(y)?x:y)}.`;
      return{text:`${rel(x)} + ${rel(y)} = ?`,type:'num',answer:s,display:n2s(s),explain:e}}
    const s=x-y;
    return{text:`${rel(x)} − ${rel(y)} = ?`,type:'num',answer:s,display:n2s(s),explain:`Soustraire ${rel(y)}, c'est ajouter ${rel(-y)} : ${rel(x)} + ${rel(-y)} = ${n2s(s)}.`}}
  const set=new Set();while(set.size<3)set.add(ri(r,-20,20));const arr=[...set];const mn=Math.min(...arr);
  return{text:`Quel est le plus petit nombre ?`,type:'choice',choices:arr.map(n2s),answer:n2s(mn),display:n2s(mn),
    explain:mn<0?`Chez les négatifs, le plus petit est celui qui est le plus loin de zéro.`:`Ils sont tous positifs : le plus petit est le plus proche de zéro.`}
}
function genPow(r){
  const t=ri(r,0,3);
  if(t===0){const b=ri(r,2,5),e=ri(r,2,{2:6,3:4,4:3,5:3}[b]),v=b**e;
    return{text:`Calcule ${b}<sup>${e}</sup>`,type:'num',answer:v,display:String(v),explain:`${b}<sup>${e}</sup> = ${Array(e).fill(b).join(' × ')} = ${v}.`}}
  if(t===1){const n=ri(r,1,4),v=10**-n;
    return{text:`Écris 10<sup>${M}${n}</sup> en écriture décimale`,type:'num',answer:v,display:dec(v),explain:`Le 1 se place au ${n}${n===1?'er':'e'} rang après la virgule : ${dec(v)}.`}}
  if(t===2){const b=ri(r,2,9),m=ri(r,2,7),n=ri(r,2,7);
    return{text:`${b}<sup>${m}</sup> × ${b}<sup>${n}</sup> = ${b}<sup>?</sup>`,type:'num',answer:m+n,display:String(m+n),explain:`Même nombre, on additionne les exposants : ${m} + ${n} = ${m+n}.`}}
  const b=ri(r,2,9),n=ri(r,2,5),m=n+ri(r,1,6);
  return{text:`${fr(`${b}<sup>${m}</sup>`,`${b}<sup>${n}</sup>`)} = ${b}<sup>?</sup>`,type:'num',answer:m-n,display:String(m-n),explain:`On soustrait les exposants : ${m} − ${n} = ${m-n}.`}
}
const TRI=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25],[20,21,29],[12,16,20]];
function triSvg(a,b,la,lb,lc){
  const s=Math.min(200/b,110/a),x0=46,y0=146,x1=x0+b*s,y1=y0-a*s;
  return `<svg viewBox="0 0 290 180" aria-hidden="true"><polygon points="${x0},${y0} ${x1},${y0} ${x0},${y1}" fill="var(--hl)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M${x0} ${y0-14}h14v14" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <g font-family="Inter,sans-serif" font-weight="800" font-size="20" fill="var(--pen)"><text x="${x0-10}" y="${(y0+y1)/2+7}" text-anchor="end">${la}</text><text x="${(x0+x1)/2}" y="${y0+26}" text-anchor="middle">${lb}</text><text x="${(x0+x1)/2+14}" y="${(y0+y1)/2-6}">${lc}</text></g></svg>`;
}
function genPyth(r){
  const t=ri(r,0,2);const [a,b,c]=pick(r,TRI);
  if(t===0)return{text:`Le triangle est rectangle. Calcule l'hypoténuse (en cm).`,visual:triSvg(a,b,a,b,'?'),type:'num',answer:c,display:String(c),explain:`?² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}, donc ? = ${c}.`};
  if(t===1)return{text:`Le triangle est rectangle. Calcule le côté manquant (en cm).`,visual:triSvg(a,b,a,'?',c),type:'num',answer:b,display:String(b),explain:`?² = ${c}² − ${a}² = ${c*c} − ${a*a} = ${b*b}, donc ? = ${b}.`};
  const ok=r()<.5,cc=ok?c:c+1;
  return{text:`Un triangle a des côtés de ${a} cm, ${b} cm et ${cc} cm. Est-il rectangle ?`,type:'choice',choices:['Oui','Non'],answer:ok?'Oui':'Non',display:ok?'Oui':'Non',
    explain:`${cc}² = ${cc*cc} et ${a}² + ${b}² = ${a*a+b*b}. ${ok?'C\'est égal : il est rectangle.':'Ce n\'est pas égal : il n\'est pas rectangle.'}`}
}
const isPrime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const spd=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return d;return n};
const PRIMES=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97];
function genArith(r){
  const t=ri(r,0,2);
  if(t===0){let n;if(r()<.45)n=pick(r,PRIMES);else{do{n=ri(r,21,99)}while(isPrime(n)||n%2===0&&r()<.6)}
    const p=isPrime(n),d=spd(n);
    return{text:`Le nombre ${n} est-il premier ?`,type:'choice',choices:['Oui','Non'],answer:p?'Oui':'Non',display:p?'Oui':'Non',
      explain:p?`${n} n'a que deux diviseurs : 1 et ${n}.`:`${n} = ${d} × ${n/d}, donc il n'est pas premier.`}}
  if(t===1){let n;do{n=ri(r,21,199)}while(isPrime(n));const d=spd(n);
    return{text:`Quel est le plus petit diviseur premier de ${n} ?`,type:'num',answer:d,display:String(d),
      explain:d===2?`${n} est pair : ${n} = 2 × ${n/2}.`:`${n} n'est divisible par aucun nombre premier plus petit que ${d}, et ${n} = ${d} × ${n/d}.`}}
  const g=ri(r,2,12);let m,n;do{m=ri(r,2,9);n=ri(r,2,9)}while(m===n||gcd(m,n)!==1);
  return{text:`Calcule PGCD(${g*m} ; ${g*n})`,type:'num',answer:g,display:String(g),
    explain:`${g*m} = ${g} × ${m} et ${g*n} = ${g} × ${n}. Comme ${m} et ${n} n'ont pas d'autre diviseur commun que 1, le PGCD vaut ${g}.`}
}

/* ---------- générateurs 4e (livret) ---------- */
function shuf(r,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function mcq(r,correct,ds){const out=[correct];for(const d of ds){if(out.length>=4)break;if(!out.includes(d))out.push(d)}return shuf(r,out)}
function lin(a,b,v='x'){let s='';if(a!==0)s=a===1?v:a===-1?M+v:n2s(a)+v;if(b!==0){if(s)s+=b<0?` − ${-b}`:` + ${b}`;else s=n2s(b)}return s||'0'}
function quad(p,q){let s='x²';if(p)s+=(p<0?' − ':' + ')+(Math.abs(p)===1?'':Math.abs(p))+'x';if(q)s+=(q<0?' − ':' + ')+Math.abs(q);return s}
const sgnTxt=k=>`${k} signe${k>1?'s':''} −, nombre ${k%2?'impair : le résultat est négatif':'pair : le résultat est positif'}`;
function fsimp(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?n2s(n):`${n2s(n)}/${d}`}
function fsimpH(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?n2s(n):fr(n2s(n),d)}
const spaced=s=>s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');

function genRel4(r){
  const t=ri(r,0,3);
  if(t===0){const x=nz(r,-12,12),y=nz(r,-12,12),k=(x<0)+(y<0);
    return{text:`${rel(x)} × ${rel(y)} = ?`,type:'num',answer:x*y,display:n2s(x*y),explain:`${sgnTxt(k)}. Puis ${Math.abs(x)} × ${Math.abs(y)} = ${Math.abs(x*y)}.`}}
  if(t===1){const a=[nz(r,-6,6),nz(r,-6,6),nz(r,-5,5)],k=a.filter(v=>v<0).length,p=a[0]*a[1]*a[2];
    return{text:`${a.map(rel).join(' × ')} = ?`,type:'num',answer:p,display:n2s(p),explain:`${sgnTxt(k)}. Puis ${a.map(Math.abs).join(' × ')} = ${Math.abs(p)}.`}}
  if(t===2){const y=nz(r,-9,9),q=nz(r,-9,9),x=y*q,k=(x<0)+(y<0);
    return{text:`${rel(x)} ÷ ${rel(y)} = ?`,type:'num',answer:q,display:n2s(q),explain:`${sgnTxt(k)}. Puis ${Math.abs(x)} ÷ ${Math.abs(y)} = ${Math.abs(q)}.`}}
  const a=nz(r,-10,10),b=nz(r,-6,6),c=nz(r,-6,6),v=a+b*c;
  return{text:`${n2s(a)} ${b<0?M:'+'} ${Math.abs(b)} × ${rel(c)} = ?`,type:'num',answer:v,display:n2s(v),
    explain:`La multiplication passe d'abord : ${n2s(b)} × ${rel(c)} = ${n2s(b*c)}. Puis ${n2s(a)} + ${rel(b*c)} = ${n2s(v)}.`}
}
function genFrac4(r){
  const t=ri(r,0,3);
  if(t===0){const b=ri(r,2,7),k=ri(r,2,4),d=b*k,a=ri(r,1,b+2),c=ri(r,1,d-1),plus=r()<.6,n=plus?a*k+c:a*k-c;
    return{text:`${fr(a,b)} ${plus?'+':M} ${fr(c,d)} = ?`,type:'frac',answer:[n,d],display:fsimp(n,d),
      explain:`On met au même dénominateur : ${fr(a,b)} = ${fr(a*k,d)}. Puis ${fr(a*k,d)} ${plus?'+':M} ${fr(c,d)} = ${fr(n2s(n),d)}${gcd(n,d)>1?` = ${fsimpH(n,d)}`:''}.`}}
  if(t===1){const a=ri(r,1,9),b=ri(r,2,9),c=ri(r,1,9),d=ri(r,2,9),n=a*c,dd=b*d;
    return{text:`${fr(a,b)} × ${fr(c,d)} = ?`,type:'frac',answer:[n,dd],display:fsimp(n,dd),
      explain:`Numérateurs entre eux, dénominateurs entre eux : ${fr(n,dd)}${gcd(n,dd)>1?` = ${fsimpH(n,dd)}`:''}.`}}
  if(t===2){if(r()<.35){const n=ri(r,2,12);return{text:`Quel est l'inverse de ${n} ?`,type:'frac',answer:[1,n],display:`1/${n}`,explain:`L'inverse de ${n} est ${fr(1,n)}, car ${n} × ${fr(1,n)} = 1.`}}
    let a,b;do{a=ri(r,1,9);b=ri(r,2,9)}while(a===b);
    return{text:`Quel est l'inverse de ${fr(a,b)} ?`,type:'frac',answer:[b,a],display:fsimp(b,a),explain:`On échange le numérateur et le dénominateur : ${fr(b,a)}.`}}
  const a=ri(r,1,9),b=ri(r,2,9),c=ri(r,1,9),d=ri(r,2,9),n=a*d,dd=b*c;
  return{text:`${fr(a,b)} ÷ ${fr(c,d)} = ?`,type:'frac',answer:[n,dd],display:fsimp(n,dd),
    explain:`Diviser, c'est multiplier par l'inverse : ${fr(a,b)} × ${fr(d,c)} = ${fr(n,dd)}${gcd(n,dd)>1?` = ${fsimpH(n,dd)}`:''}.`}
}
const MANT=['12','25','34','45','602','78','91','15','36'];
function genPow4(r){
  const t=ri(r,0,6);
  if(t<=3){let q;do{q=genPow(r)}while(false);return q}
  if(t===4){const b=ri(r,2,9),n=ri(r,2,5),m=ri(r,2,4);
    return{text:`(${b}<sup>${n}</sup>)<sup>${m}</sup> = ${b}<sup>?</sup>`,type:'num',answer:n*m,display:String(n*m),explain:`On multiplie les exposants : ${n} × ${m} = ${n*m}.`}}
  if(t===5){const d=pick(r,MANT),m=d[0]+','+d.slice(1);
    if(r()<.6){const e=ri(r,d.length+1,8),N=spaced(d+'0'.repeat(e-(d.length-1)));
      return{text:`Écris ${N} en écriture scientifique : ${m} × 10<sup>?</sup>`,type:'num',answer:e,display:String(e),explain:`La virgule se place après le premier chiffre : on la décale de ${e} rangs, donc ${m} × 10<sup>${e}</sup>.`}}
    const k=ri(r,2,5),N='0,'+'0'.repeat(k-1)+d;
    return{text:`Écris ${N} en écriture scientifique : ${m} × 10<sup>?</sup>`,type:'num',answer:-k,display:n2s(-k),explain:`On décale la virgule de ${k} rangs vers la droite pour avoir ${m}, donc l'exposant est ${n2s(-k)}.`}}
  const b=ri(r,2,6);
  if(r()<.5)return{text:`Calcule (${M}${b})²`,type:'num',answer:b*b,display:String(b*b),explain:`(${M}${b})² = (${M}${b}) × (${M}${b}) = ${b*b}. Le carré s'applique au nombre entier, signe compris.`};
  return{text:`Calcule ${M}${b}²`,type:'num',answer:-b*b,display:n2s(-b*b),explain:`Sans parenthèses, le carré ne s'applique qu'au ${b} : ${M}${b}² = ${M}(${b} × ${b}) = ${n2s(-b*b)}.`}
}
function factors(n){const f=[];let d=2;while(n>1){while(n%d===0){f.push(d);n/=d}d++}return f}
function fmtF(f){const m={};f.forEach(p=>m[p]=(m[p]||0)+1);return Object.keys(m).map(Number).sort((a,b)=>a-b).map(p=>m[p]>1?`${p}<sup>${m[p]}</sup>`:String(p)).join(' × ')}
function genArith4(r){
  const t=ri(r,0,3);
  if(t===0){let n,f;do{n=ri(r,24,180);f=factors(n)}while(f.length<3||isPrime(n));
    const merged=[f[0]*f[1],...f.slice(2)],merged2=[...f.slice(0,-2),f[f.length-2]*f[f.length-1]];
    const wrong=f.slice();wrong.push(f[0]);
    const c=fmtF(f),ds=[merged.join(' × '),merged2.join(' × '),fmtF(wrong),fmtF([...f.slice(1),f[0]+1].filter(x=>x>1))];
    return{text:`Quelle est la décomposition de ${n} en produit de facteurs premiers ?`,type:'choice',choices:mcq(r,c,ds),answer:c,display:c,
      explain:`On divise par 2, puis 3, puis 5… jusqu'à obtenir 1 : ${n} = ${f.join(' × ')} = ${c}. Tous les facteurs doivent être premiers.`}}
  if(t===1){let a,b;do{b=ri(r,3,15);a=ri(r,1,b-1)}while(gcd(a,b)!==1);const k=pick(r,[2,3,4,6,10,12]);
    return{text:`Rends irréductible ${fr(a*k,b*k)}`,type:'frac',irreducible:true,answer:[a,b],display:`${a}/${b}`,explain:`${a*k} et ${b*k} ont ${k} en commun : ${fr(a*k,b*k)} = ${fr(a,b)}.`}}
  if(t===2){let n;if(r()<.45)n=pick(r,PRIMES);else{do{n=ri(r,21,99)}while(isPrime(n))}const p=isPrime(n),d=spd(n);
    return{text:`Le nombre ${n} est-il premier ?`,type:'choice',choices:['Oui','Non'],answer:p?'Oui':'Non',display:p?'Oui':'Non',
      explain:p?`${n} n'a que deux diviseurs : 1 et ${n}.`:`${n} = ${d} × ${n/d}, donc il n'est pas premier.`}}
  const g=ri(r,3,12);let m,n;do{m=ri(r,2,9);n=ri(r,2,9)}while(m===n||gcd(m,n)!==1);
  const [A,B]=pick(r,[['roses','tulipes'],['billes rouges','billes bleues'],['croissants','pains au chocolat']]);
  return{text:`On a ${g*m} ${A} et ${g*n} ${B}. On veut faire le plus grand nombre de lots identiques en utilisant tout. Combien de lots ?`,type:'num',answer:g,display:String(g),
    explain:`On cherche le plus grand diviseur commun : ${g*m} = ${g} × ${m} et ${g*n} = ${g} × ${n}. Donc ${g} lots, avec ${m} ${A} et ${n} ${B} chacun.`}
}
function genLit(r){
  const t=ri(r,0,4);
  if(t===0){const a=nz(r,-5,5),b=nz(r,-9,9),v=nz(r,-5,5),ans=a*v+b;
    return{text:`Calcule ${lin(a,b)} pour x = ${n2s(v)}`,type:'num',answer:ans,display:n2s(ans),explain:`On remplace x par ${rel(v)} : ${n2s(a)} × ${rel(v)} ${b<0?M:'+'} ${Math.abs(b)} = ${n2s(ans)}.`}}
  if(t===1){const p=nz(r,-5,5),v=nz(r,-4,4),ans=v*v+p*v;
    return{text:`Calcule ${quad(p,0)} pour x = ${n2s(v)}`,type:'num',answer:ans,display:n2s(ans),explain:`${rel(v)}² = ${v*v} et ${n2s(p)} × ${rel(v)} = ${n2s(p*v)}, donc ${v*v} + ${rel(p*v)} = ${n2s(ans)}.`}}
  if(t===2){let a,b,c,d;do{a=nz(r,-9,9);b=nz(r,-9,9);c=nz(r,-9,9);d=nz(r,-9,9)}while(a+c===0||b+d===0||c===a);
    const e=`${lin(a,b)} ${c<0?M:'+'} ${Math.abs(c)===1?'':Math.abs(c)}x ${d<0?M:'+'} ${Math.abs(d)}`;
    const C=lin(a+c,b+d),ds=[lin(a-c,b+d),lin(a+c,b-d),`${n2s(a+b+c+d)}x`,lin(a+c+1,b+d)];
    return{text:`Réduis : ${e}`,type:'choice',choices:mcq(r,C,ds),answer:C,display:C,explain:`Les x avec les x : ${n2s(a)} + ${rel(c)} = ${n2s(a+c)}. Les nombres avec les nombres : ${n2s(b)} + ${rel(d)} = ${n2s(b+d)}.`}}
  if(t===3){let k;do{k=nz(r,-6,6)}while(k===1);const b=nz(r,-9,9);const C=lin(k,k*b);
    return{text:`Développe : ${k===-1?M:n2s(k)}(${lin(1,b)})`,type:'choice',choices:mcq(r,C,[lin(k,b),lin(k,-k*b),lin(1,k*b),lin(k+1,k*b)]),answer:C,display:C,
      explain:`On distribue ${rel(k)} sur chaque terme : ${n2s(k)} × x = ${lin(k,0)} et ${n2s(k)} × ${rel(b)} = ${n2s(k*b)}.`}}
  let a,b;do{a=nz(r,-6,6);b=nz(r,-6,6)}while(a+b===0);const C=quad(a+b,a*b);
  return{text:`Développe : (${lin(1,a)})(${lin(1,b)})`,type:'choice',choices:mcq(r,C,[quad(0,a*b),quad(a+b,a+b),quad(a+b,-a*b),quad(a*b,a+b)]),answer:C,display:C,
    explain:`Double distributivité : x × x + x × ${rel(b)} + ${n2s(a)} × x + ${n2s(a)} × ${rel(b)} = ${C}.`}
}
function genEq(r){
  const t=ri(r,0,3);
  if(t===0){const x0=ri(r,-9,9);let a,c;do{a=ri(r,2,9);c=ri(r,1,8)}while(a===c);const b=nz(r,-12,12),d=a*x0+b-c*x0;
    return{text:`Résous : ${lin(a,b)} = ${lin(c,d)}`,type:'num',answer:x0,display:n2s(x0),
      explain:`Les x d'un côté : ${lin(a-c,0)} ${b<0?M:'+'} ${Math.abs(b)} = ${n2s(d)}. Les nombres de l'autre : ${lin(a-c,0)} = ${n2s(d-b)}. Donc x = ${n2s(d-b)} ÷ ${rel(a-c)} = ${n2s(x0)}.`}}
  if(t===1){const x0=ri(r,-9,9),a=ri(r,2,9),b=nz(r,-15,15),d=a*x0+b;
    return{text:`Résous : ${lin(a,b)} = ${n2s(d)}`,type:'num',answer:x0,display:n2s(x0),explain:`${lin(a,0)} = ${n2s(d)} − ${rel(b)} = ${n2s(d-b)}, donc x = ${n2s(d-b)} ÷ ${a} = ${n2s(x0)}.`}}
  if(t===2){const x0=ri(r,-6,6);let a,c;do{a=ri(r,2,6);c=ri(r,1,5)}while(a===c);const b=nz(r,-9,9),d=a*x0+b-c*x0,v=r()<.5?x0:x0+pick(r,[-2,-1,1,2]),ok=v===x0;
    return{text:`Le nombre ${n2s(v)} est-il solution de ${lin(a,b)} = ${lin(c,d)} ?`,type:'choice',choices:['Oui','Non'],answer:ok?'Oui':'Non',display:ok?'Oui':'Non',
      explain:`Membre de gauche : ${n2s(a*v+b)}. Membre de droite : ${n2s(c*v+d)}. ${ok?'Ils sont égaux : c\'est une solution.':'Ils sont différents : ce n\'est pas une solution.'}`}}
  const s=ri(r,4,20),p=ri(r,8,15),p2=ri(r,2,p-3),q=ri(r,3,20),q2=q+(p-p2)*s;
  return{text:`Un âne porte ${p} sacs de farine et ${q} kg de pommes. Un mulet porte ${p2} sacs de farine et ${q2} kg de pommes. Ils portent la même charge. Quelle est la masse d'un sac (en kg) ?`,type:'num',answer:s,display:String(s),
    explain:`On pose ${p}x + ${q} = ${p2}x + ${q2}, donc ${p-p2}x = ${q2-q} et x = ${s}.`}
}
function angSvg(kind,v){
  const lab=kind==='alt'?[175,120]:[214,150];
  return`<svg viewBox="0 0 320 180" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5"><line x1="20" y1="50" x2="300" y2="50"/><line x1="20" y1="130" x2="300" y2="130"/><line x1="113" y1="0" x2="225" y2="180" stroke="var(--pen)"/></g>
  <g font-family="Inter,sans-serif" font-weight="800" font-size="17"><text x="155" y="74" fill="var(--green)">${v}°</text><text x="${lab[0]}" y="${lab[1]}" fill="var(--red)">?</text><text x="285" y="42" fill="var(--soft)" font-size="14">(d)</text><text x="285" y="122" fill="var(--soft)" font-size="14">(d′)</text></g></svg>`;
}
function genAngles(r){
  const t=ri(r,0,4);
  if(t===0){let v;do{v=ri(r,25,155)}while(v===90);const k=pick(r,['alt','cor']);
    return{text:`(d) et (d′) sont parallèles. Combien mesure l'angle ${k==='alt'?'alterne-interne':'correspondant'} marqué ?`,visual:angSvg(k,v),type:'num',answer:v,display:String(v),
      explain:`Des droites parallèles coupées par une sécante forment des angles ${k==='alt'?'alternes-internes':'correspondants'} égaux : ${v}°.`}}
  if(t===1){const v=ri(r,20,160);return{text:`Deux angles adjacents forment un angle plat. L'un mesure ${v}°. Combien mesure l'autre (en °) ?`,type:'num',answer:180-v,display:String(180-v),explain:`Un angle plat mesure 180° : 180 − ${v} = ${180-v}.`}}
  if(t===2){let a,b;do{a=ri(r,20,110);b=ri(r,20,110)}while(a+b>165);return{text:`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième (en °) ?`,type:'num',answer:180-a-b,display:String(180-a-b),explain:`La somme des angles d'un triangle vaut 180° : 180 − ${a} − ${b} = ${180-a-b}.`}}
  if(t===3){if(r()<.5){const v=2*ri(r,10,70);return{text:`Un triangle isocèle a un angle au sommet de ${v}°. Combien mesure chaque angle à la base (en °) ?`,type:'num',answer:(180-v)/2,display:String((180-v)/2),explain:`Les deux angles à la base sont égaux : (180 − ${v}) ÷ 2 = ${(180-v)/2}.`}}
    const w=ri(r,20,85);return{text:`Un triangle isocèle a deux angles à la base de ${w}°. Combien mesure l'angle au sommet (en °) ?`,type:'num',answer:180-2*w,display:String(180-2*w),explain:`180 − 2 × ${w} = ${180-2*w}.`}}
  const C=[];for(let p=2;p<=5;p++)for(let q=2;q<=6;q++)if(p!==q&&180%(1+p+q)===0)C.push([p,q]);const [p,q]=pick(r,C),B=180/(1+p+q),W=['','','le double','le triple','le quadruple','le quintuple','le sextuple'];
  return{text:`Dans un triangle ABC, Â mesure ${W[p]} de B̂ et Ĉ mesure ${W[q]} de B̂. Combien mesure B̂ (en °) ?`,type:'num',answer:B,display:String(B),explain:`B̂ + ${p}B̂ + ${q}B̂ = ${1+p+q}B̂ = 180°, donc B̂ = 180 ÷ ${1+p+q} = ${B}.`}
}
const r1=x=>Math.round(x*10)/10;
function genPyth4(r){
  const t=ri(r,0,4);
  if(t<=2)return genPyth(r);
  if(t===3){let a,b;do{a=ri(r,2,12);b=ri(r,2,12)}while(Number.isInteger(Math.sqrt(a*a+b*b)));const S=a*a+b*b,c=r1(Math.sqrt(S));
    return{text:`Le triangle est rectangle. Calcule l'hypoténuse, arrondie au dixième (en cm).`,visual:triSvg(a,b,a,b,'?'),type:'num',answer:c,display:dec(c),explain:`?² = ${a}² + ${b}² = ${S}, donc ? = √${S} ≈ ${dec(c)}.`}}
  const L=pick(r,[4,5,6,8,10]),f=pick(r,[1,1.5,2,2.5]),S=L*L-f*f,h=r1(Math.sqrt(S));
  return{text:`Une échelle de ${L} m est posée contre un mur vertical. Son pied est à ${dec(f)} m du mur. À quelle hauteur touche-t-elle le mur ? (arrondi au dixième, en m)`,type:'num',answer:h,display:dec(h),
    explain:`L'échelle est l'hypoténuse : h² = ${L}² − ${dec(f)}² = ${dec(S)}, donc h = √${dec(S)} ≈ ${dec(h)}.`}
}
function thSvg(){return`<svg viewBox="0 0 300 180" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-linejoin="round"><polygon points="150,14 40,164 270,164" fill="var(--hl)"/><line x1="113" y1="64" x2="190" y2="64" stroke="var(--pen)"/></g><g font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="var(--ink)"><text x="144" y="12">A</text><text x="22" y="174">B</text><text x="274" y="174">C</text><text x="96" y="66">E</text><text x="196" y="66">D</text></g></svg>`}
function genThales(r){
  const t=ri(r,0,3),k=ri(r,2,5),AD=ri(r,2,8),AC=AD*k,AE=ri(r,2,9),AB=AE*k,ED=ri(r,2,9),BC=ED*k,head=`Les points A, E, B sont alignés dans cet ordre et les points A, D, C sont alignés dans le même ordre. (ED) // (BC).`;
  if(t===0)return{text:`${head} AD = ${AD} cm, AC = ${AC} cm, AE = ${AE} cm. Calcule AB (en cm).`,visual:thSvgL({AD:AD+' cm',AC:AC+' cm',AE:AE+' cm',AB:'?'}),type:'num',answer:AB,display:String(AB),
    explain:`Thalès : ${fr('AE','AB')} = ${fr('AD','AC')}, soit ${fr(AE,'AB')} = ${fr(AD,AC)}. Donc AB = ${AE} × ${AC} ÷ ${AD} = ${AB}.`};
  if(t===1)return{text:`${head} AD = ${AD} cm, AC = ${AC} cm, BC = ${BC} cm. Calcule ED (en cm).`,visual:thSvgL({AD:AD+' cm',AC:AC+' cm',BC:BC+' cm',ED:'?'}),type:'num',answer:ED,display:String(ED),
    explain:`Thalès : ${fr('ED','BC')} = ${fr('AD','AC')}, soit ${fr('ED',BC)} = ${fr(AD,AC)}. Donc ED = ${BC} × ${AD} ÷ ${AC} = ${ED}.`};
  if(t===2){const ok=r()<.5,AB2=ok?AB:AB+1;
    return{text:`Les points A, E, B sont alignés dans cet ordre et les points A, D, C sont alignés dans le même ordre. AE = ${AE}, AB = ${AB2}, AD = ${AD}, AC = ${AC}. Les droites (ED) et (BC) sont-elles parallèles ?`,visual:thSvgL({AE:AE,AB:AB2,AD:AD,AC:AC}),type:'choice',choices:['Oui','Non'],answer:ok?'Oui':'Non',display:ok?'Oui':'Non',
      explain:`On compare ${fr(AE,AB2)} et ${fr(AD,AC)} : ${AE} × ${AC} = ${AE*AC} et ${AB2} × ${AD} = ${AB2*AD}. ${ok?'C\'est égal : les droites sont parallèles.':'Ce n\'est pas égal : elles ne sont pas parallèles.'}`}}
  const h=pick(r,[1,1.5,2]),s=pick(r,[1,2,4]),m=ri(r,3,8),S=s*m,H=h*m;
  return{text:`Un bâton vertical de ${dec(h)} m a une ombre de ${s} m. Au même moment, l'ombre d'un arbre mesure ${S} m. Quelle est la hauteur de l'arbre (en m) ?`,type:'num',answer:H,display:dec(H),
    explain:`Les rayons du soleil sont parallèles : l'ombre de l'arbre est ${m} fois plus longue, donc l'arbre mesure ${dec(h)} × ${m} = ${dec(H)} m.`}
}
const TR=['Translation','Rotation','Symétrie axiale','Symétrie centrale'];
const TRQ=[
 ['On fait glisser une figure sans la tourner. C\'est une…','Translation','Glisser, c\'est translater.'],
 ['On fait tourner une figure autour d\'un point. C\'est une…','Rotation','Tourner autour d\'un centre, c\'est une rotation.'],
 ['On retourne une figure, comme un calque plié. C\'est une…','Symétrie axiale','Retourner, c\'est une symétrie axiale.'],
 ['Dans une frise, pour passer d\'un motif au suivant, on utilise une…','Translation','Le motif glisse le long de la bande.'],
 ['Une rosace qui tourne autour de son centre est obtenue par une…','Rotation','Chaque motif tourne autour du centre.'],
 ['Une rotation d\'angle 180° est aussi une…','Symétrie centrale','Faire un demi-tour autour d\'un point, c\'est la symétrie centrale.']];
const TRB=[['Une translation conserve-t-elle les longueurs ?','Oui','Les transformations du collège conservent longueurs, angles et aires.'],
 ['Une rotation conserve-t-elle les angles ?','Oui','Une rotation conserve longueurs, angles et aires.'],
 ['Une rotation change-t-elle l\'aire d\'une figure ?','Non','La figure tourne mais garde la même taille.'],
 ['Une translation retourne-t-elle la figure ?','Non','Elle la fait seulement glisser : pas de retournement.']];
function genTransf(r){
  const t=ri(r,0,2);
  if(t===0){const [q,a,e]=pick(r,TRQ);return{text:q,type:'choice',choices:TR,answer:a,display:a,explain:e}}
  if(t===1){const [q,a,e]=pick(r,TRB);return{text:q,type:'choice',choices:['Oui','Non'],answer:a,display:a,explain:e}}
  const n=pick(r,[3,4,5,6,8,9,10,12]);
  return{text:`Une rosace a ${n} motifs identiques. Quel est l'angle de la rotation qui passe d'un motif au suivant (en °) ?`,type:'num',answer:360/n,display:String(360/n),explain:`Un tour complet fait 360° : 360 ÷ ${n} = ${360/n}.`}
}
const POLY={3:'triangulaire',4:'carrée',5:'pentagonale',6:'hexagonale',8:'octogonale'};
function genVol(r){
  const t=ri(r,0,3);
  if(t===0){const c=ri(r,2,9),h=3*ri(r,1,5),V=c*c*h/3;
    return{text:`Une pyramide a une base carrée de côté ${c} cm et une hauteur de ${h} cm. Calcule son volume (en cm³).`,type:'num',answer:V,display:String(V),explain:`Aire de la base : ${c} × ${c} = ${c*c}. V = ${c*c} × ${h} ÷ 3 = ${V}.`}}
  if(t===1){const L=ri(r,3,10),l=ri(r,2,L),h=3*ri(r,1,5),V=L*l*h/3;
    return{text:`Une pyramide a une base rectangulaire de ${L} cm sur ${l} cm et une hauteur de ${h} cm. Calcule son volume (en cm³).`,type:'num',answer:V,display:String(V),explain:`Aire de la base : ${L} × ${l} = ${L*l}. V = ${L*l} × ${h} ÷ 3 = ${V}.`}}
  if(t===2){const R=ri(r,1,6),h=ri(r,3,15),V=Math.round(Math.PI*R*R*h/3);
    return{text:`Un cône a un rayon de ${R} cm et une hauteur de ${h} cm. Calcule son volume, arrondi à l'unité (en cm³).`,type:'num',answer:V,display:String(V),explain:`V = π × ${R}² × ${h} ÷ 3 = π × ${R*R} × ${h} ÷ 3 ≈ ${V}.`}}
  const n=pick(r,[3,4,5,6,8]),w=pick(r,[['faces',n+1],['arêtes',2*n],['sommets',n+1]]);
  return{text:`Combien ${w[0]==='arêtes'?'d\'':'de '}${w[0]} a une pyramide à base ${POLY[n]} ?`,type:'num',answer:w[1],display:String(w[1]),
    explain:`Base à ${n} côtés : ${n+1} faces (la base + ${n} triangles), ${2*n} arêtes et ${n+1} sommets.`}
}
function fmtH(t){const h=Math.floor(t),m=Math.round((t-h)*60);return h?(m?`${h} h ${m} min`:`${h} h`):`${m} min`}
function genProp(r){
  const t=ri(r,0,5);
  if(t===0){const p=pick(r,[120,150,180,240,250,320,450]),q1=ri(r,2,5);let q2;do{q2=ri(r,1,9)}while(q2===q1);
    return{text:`${q1} kg de pommes coûtent ${dec(p*q1/100)} €. Combien coûtent ${q2} kg (en €) ?`,type:'num',answer:p*q2/100,display:dec(p*q2/100),explain:`Prix d'un kilo : ${dec(p*q1/100)} ÷ ${q1} = ${dec(p/100)} €. Puis ${dec(p/100)} × ${q2} = ${dec(p*q2/100)} €.`}}
  if(t===1){const pc=pick(r,[10,20,25,30,40,50,75,15,5,12,32]),base=100/gcd(pc,100),k=ri(r,Math.max(1,Math.ceil(20/base)),Math.max(Math.ceil(20/base),Math.floor(400/base))),N=base*k,v=N*pc/100;
    return{text:`Calcule ${pc} % de ${N}.`,type:'num',answer:v,display:String(v),explain:`${N} × ${pc} ÷ 100 = ${v}.`}}
  if(t===2){const N=pick(r,[20,25,40,50,80,200]);let a;do{a=ri(r,1,N-1)}while((a*100)%N);
    return{text:`Maher a gagné ${a} parties sur ${N}. Quel pourcentage de ses parties a-t-il gagné ?`,type:'num',answer:a*100/N,display:String(a*100/N),explain:`${fr(a,N)} × 100 = ${a*100/N} %.`}}
  if(t===3){const P=pick(r,[20,40,50,80,120,200]),pc=pick(r,[10,20,25,50]),up=r()<.5,v=up?P*(100+pc)/100:P*(100-pc)/100;
    return{text:`Un article coûte ${P} €. Son prix ${up?'augmente':'baisse'} de ${pc} %. Quel est le nouveau prix (en €) ?`,type:'num',answer:v,display:dec(v),explain:`${up?'Augmenter':'Baisser'} de ${pc} %, c'est multiplier par ${dec(up?1+pc/100:1-pc/100)} : ${P} × ${dec(up?1+pc/100:1-pc/100)} = ${dec(v)} €.`}}
  if(t===4){const h=ri(r,1,4)+pick(r,[.1,.2,.25,.3,.4,.5,.75]),mn=Math.round(h*60),fl=Math.floor(h);
    return{text:`${dec(h)} h = combien de minutes ?`,type:'num',answer:mn,display:String(mn),explain:`${dec(h)} h = ${fl} h + ${dec(+(h-fl).toFixed(2))} × 60 min = ${fl*60} + ${mn-fl*60} = ${mn} min. Attention, ce n'est pas ${fl} h ${dec(+(h-fl).toFixed(2)).split(',')[1]} min !`}}
  const v=pick(r,[40,60,80,90,100,120]),t1=pick(r,[1.5,2,.5,3]),t2=pick(r,[1.25,2.25,2.5,.75,3,1.5].filter(x=>x!==t1)),d2=v*t2;
  return{text:`Une voiture roule à vitesse constante : elle parcourt ${v*t1} km en ${fmtH(t1)}. Quelle distance parcourt-elle en ${fmtH(t2)} (en km) ?`,type:'num',answer:d2,display:dec(d2),
    explain:`En 1 h elle fait ${v*t1} ÷ ${dec(t1)} = ${v} km. ${fmtH(t2)} = ${dec(t2)} h, donc ${v} × ${dec(t2)} = ${dec(d2)} km.`}
}
function genStat(r){
  const t=ri(r,0,3);
  if(t===0){let a,m;do{a=Array.from({length:4},()=>ri(r,5,19));m=ri(r,8,15)}while(5*m-a.reduce((s,x)=>s+x,0)<0||5*m-a.reduce((s,x)=>s+x,0)>20);a.push(5*m-a.reduce((s,x)=>s+x,0));a=shuf(r,a);
    return{text:`Notes de Sami : ${a.join(' ; ')}. Calcule sa moyenne.`,type:'num',answer:m,display:String(m),explain:`(${a.join(' + ')}) ÷ 5 = ${5*m} ÷ 5 = ${m}.`}}
  if(t===1){const n=pick(r,[5,6,7,8]),a=Array.from({length:n},()=>ri(r,4,20)),s=a.slice().sort((x,y)=>x-y),med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
    return{text:`Calcule la médiane de la série : ${a.join(' ; ')}`,type:'num',answer:med,display:dec(med),
      explain:`On range dans l'ordre : ${s.join(' ; ')}. ${n%2?`La médiane est la ${(n+1)/2}e valeur : ${med}.`:`Elle est entre la ${n/2}e et la ${n/2+1}e valeur : (${s[n/2-1]} + ${s[n/2]}) ÷ 2 = ${dec(med)}.`}`}}
  if(t===2){let m,n,M,x;do{m=ri(r,9,15);n=ri(r,3,5);M=m+ri(r,1,2);x=M*(n+1)-m*n}while(x>20||x<0);
    return{text:`Lina a ${m} de moyenne sur ses ${n} premiers contrôles. Quelle note doit-elle avoir au contrôle suivant pour obtenir ${M} de moyenne ?`,type:'num',answer:x,display:String(x),
      explain:`Il faut un total de ${M} × ${n+1} = ${M*(n+1)} points. Elle en a déjà ${m} × ${n} = ${m*n}. Donc ${M*(n+1)} − ${m*n} = ${x}.`}}
  const N=pick(r,[20,25,40,50]);let k;do{k=ri(r,1,N-1)}while((k*100)%N);
  return{text:`Dans un groupe de ${N} élèves, ${k} ont un chat. Quelle est la fréquence en % ?`,type:'num',answer:k*100/N,display:String(k*100/N),explain:`${fr(k,N)} × 100 = ${k*100/N} %.`}
}
const DE=[['un nombre impair',3,'1, 3 et 5'],['un diviseur de 6',4,'1, 2, 3 et 6'],['un nombre supérieur ou égal à 3',4,'3, 4, 5 et 6'],['un nombre inférieur ou égal à 4',4,'1, 2, 3 et 4'],['un nombre différent de 6',5,'1, 2, 3, 4 et 5'],['un 1 ou un 6',2,'1 et 6'],['un nombre strictement supérieur à 4',2,'5 et 6'],['un 2',1,'2'],['un nombre pair',3,'2, 4 et 6'],['un multiple de 3',2,'3 et 6'],['un nombre supérieur ou égal à 5',2,'5 et 6'],['un 6',1,'6'],['un nombre premier',3,'2, 3 et 5'],['un nombre inférieur à 3',2,'1 et 2']];
function genProba(r){
  const t=ri(r,0,3);
  if(t===0){const R=ri(r,1,8),B=ri(r,1,8),J=ri(r,1,6),T=R+B+J,[c,n]=pick(r,[['rouge',R],['bleue',B],['jaune',J]]);
    return{text:`Un sac contient ${R} boules rouges, ${B} bleues et ${J} jaunes. On tire une boule au hasard. Quelle est la probabilité qu'elle soit ${c} ?`,type:'frac',answer:[n,T],display:`${n}/${T}`,
      explain:`Il y a ${T} boules en tout, dont ${n} ${c}${n>1?'s':''} : P = ${fr(n,T)}.`}}
  if(t===1){const [e,k,l]=pick(r,DE);return{text:`On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir ${e} ?`,type:'frac',answer:[k,6],display:fsimp(k,6),explain:`Issues favorables : ${l}. Donc P = ${fr(k,6)}.`}}
  if(t===2){if(r()<.5){const b=pick(r,[5,6,8,10,12]),a=ri(r,1,b-1);return{text:`P(A) = ${fr(a,b)}. Quelle est la probabilité de l'événement contraire « non A » ?`,type:'frac',answer:[b-a,b],display:`${b-a}/${b}`,explain:`P(non A) = 1 − ${fr(a,b)} = ${fr(b-a,b)}.`}}
    const p=ri(r,5,95);return{text:`La probabilité qu'il pleuve demain est de 0,${String(p).padStart(2,'0')}. Quelle est la probabilité qu'il ne pleuve pas ?`,type:'num',answer:(100-p)/100,display:dec((100-p)/100),explain:`1 − ${dec(p/100)} = ${dec((100-p)/100)}.`}}
  const [e,k]=pick(r,[['deux fois « pile »',1],['au moins un « pile »',3],['un « pile » et un « face »',2]]);
  return{text:`On lance deux pièces de monnaie. Quelle est la probabilité d'obtenir ${e} ?`,type:'frac',answer:[k,4],display:fsimp(k,4),explain:`Il y a 4 issues : PP, PF, FP, FF. ${k} convien${k>1?'nent':'t'}, donc P = ${fr(k,4)}.`}
}


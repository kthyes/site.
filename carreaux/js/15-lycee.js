/* ======================= LYCÉE : 2de et 1re spé ======================= */
const NT=x=>dec(rd(x)).replace('-',M);
const fxs=(n,d)=>Math.abs(d)===1?NT(n*d):d<0?fx(-n,-d):fx(n,d);
const TM=(c,v,first)=>{const a=Math.abs(c),k=a===1?'':NT(a);return first?(c<0?M:'')+k+v:(c<0?' − ':' + ')+k+v};
const PM=x=>x<0?` − ${NT(-x)}`:` + ${NT(x)}`;
const PR=x=>x<0?`(${NT(x)})`:NT(x);
function PL(cs,v='x'){const n=cs.length-1;let s='';cs.forEach((c,i)=>{const e=n-i;if(!c)return;const a=Math.abs(c),t=(a===1&&e>0?'':NT(a))+(e>0?v:'')+(e===2?'²':e===3?'³':'');s+=s?(c<0?' − ':' + ')+t:(c<0?M:'')+t});return s||'0'}
const IV=(a,b,lc,rc)=>`${lc?'[':']'}${a} ; ${b}${rc?']':'['}`;
const SET=(...v)=>v.length?`S = {${v.join(' ; ')}}`:'S = ∅';
const SETF=(...fs)=>{const u=[];fs.forEach(([n,d])=>{if(!u.some(([a,b])=>a*d===n*b))u.push([n,d])});u.sort((p,q)=>p[0]/p[1]-q[0]/q[1]);return SET(...u.map(([n,d])=>fsimp(n,d)))};
const FT=(n,d)=>fsimp(n,d);
const SMP=(n,d)=>Math.abs(d)===1?'':(gcd(n,d)>1||d<0)?` = ${fsimpH(n,d)}`:'';
const ivDir=(v,up,cl)=>up?IV(v,'+∞',cl,false):IV('−∞',v,false,cl);
const OV=s=>`<span style="text-decoration:overline">${s}</span>`;
function piT(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}if(n===0)return'0';const k=n===1?'':n===-1?M:n2s(n);return d===1?`${k}π`:`${k}π/${d}`}

/* --- courbes --- */
function smoothPath(P){const n=P.length,dl=[],m=[];for(let i=0;i<n-1;i++)dl.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
 m[0]=dl[0];m[n-1]=dl[n-2];for(let i=1;i<n-1;i++)m[i]=dl[i-1]*dl[i]<=0?0:(dl[i-1]+dl[i])/2;
 for(let i=0;i<n-1;i++){if(!dl[i]){m[i]=m[i+1]=0;continue}const a=m[i]/dl[i],b=m[i+1]/dl[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*dl[i];m[i+1]=t*b*dl[i]}}
 let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<n-1;i++){const h=P[i+1][0]-P[i][0];d+=` C${(P[i][0]+h/3).toFixed(1)} ${(P[i][1]+m[i]*h/3).toFixed(1)} ${(P[i+1][0]-h/3).toFixed(1)} ${(P[i+1][1]-m[i+1]*h/3).toFixed(1)} ${P[i+1][0]} ${P[i+1][1]}`}return d}
const FSC=(r,L)=>L<2?{sx:1,sy:1}:pick(r,L===2?[{sx:1,sy:1,sub:1},{sx:1,sy:2},{sx:2,sy:1},{sx:1,sy:1,sub:1}]:[{sx:1,sy:2,sub:1},{sx:2,sy:2},{sx:.5,sy:1,sub:1},{sx:1,sy:.5,sub:1},{sx:2,sy:1,sub:1}]);
const FDOM=g=>`[${n2s(-4*g.sx)} ; ${n2s(4*g.sx)}]`,FGR=g=>g.sx===1&&g.sy===1?(g.sub?'Attention : chaque unité est partagée en deux petits carreaux.':''):`Attention à la graduation : un carreau vaut ${n2s(g.sx)} sur l'axe des abscisses et ${n2s(g.sy)} sur l'axe des ordonnées.`;
function mkCurve(r){for(let k=0;k<300;k++){const t1=ri(r,-2,-1),t2=ri(r,1,2),d=r()<.5?1:-1,ys=[ri(r,-2,3)];let ok=true;
 for(let x=-3;x<=4;x++){const dir=x<=t1?d:x<=t2?-d:d,v=ys[ys.length-1]+dir*ri(r,1,2);if(v<-3||v>4){ok=false;break}ys.push(v)}
 if(ok)return{ys,t1,t2,d}}return{ys:[0,1,2,1,0,-1,0,1,2],t1:-2,t2:1,d:1}}
function fSvg(ys,o={}){const s=28,X0=-5,X1=5,Y0=-4,Y1=5,px=x=>(x-X0)*s,py=y=>(Y1-y)*s,W=px(X1),H=py(Y0),sx=o.sx||1,sy=o.sy||1;let g='';
 if(o.sub){for(let x=X0;x<X1;x+=.5)g+=`<line x1="${px(x)}" y1="0" x2="${px(x)}" y2="${H}" stroke="var(--gl2)"/>`;for(let y=Y0;y<Y1;y+=.5)g+=`<line x1="0" y1="${py(y)}" x2="${W}" y2="${py(y)}" stroke="var(--gl2)"/>`}
 for(let x=X0;x<=X1;x++)g+=`<line x1="${px(x)}" y1="0" x2="${px(x)}" y2="${H}" stroke="var(--gl)"/>`;
 for(let y=Y0;y<=Y1;y++)g+=`<line x1="0" y1="${py(y)}" x2="${W}" y2="${py(y)}" stroke="var(--gl)"/>`;
 g+=`<line x1="0" y1="${py(0)}" x2="${W}" y2="${py(0)}" stroke="var(--soft)" stroke-width="1.6"/><line x1="${px(0)}" y1="0" x2="${px(0)}" y2="${H}" stroke="var(--soft)" stroke-width="1.6"/>`;
 g+=`<g font-family="Inter,sans-serif" font-size="12" fill="var(--soft)"><text x="${px(1)}" y="${py(0)+15}" text-anchor="middle">${n2s(sx)}</text><text x="${px(0)-5}" y="${py(1)+4}" text-anchor="end">${n2s(sy)}</text><text x="${px(0)-5}" y="${py(0)+15}" text-anchor="end">0</text></g>`;
 if(o.h!==undefined)g+=`<line x1="0" y1="${py(o.h)}" x2="${W}" y2="${py(o.h)}" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 5"/><text x="${W-4}" y="${py(o.h)-6}" text-anchor="end" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="var(--orange)">y = ${n2s(o.h*sy)}</text>`;
 const P=ys.map((y,i)=>[px(i-4),py(y)]);
 g+=`<path d="${smoothPath(P)}" fill="none" stroke="var(--pen)" stroke-width="3" stroke-linecap="round"/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="3.5" fill="var(--pen)"/><circle cx="${P[8][0]}" cy="${P[8][1]}" r="3.5" fill="var(--pen)"/>`;
 g+=`<text x="${P[0][0]+6}" y="${P[0][1]+(ys[1]>ys[0]?20:-10)}" font-family="Instrument Serif,serif" font-size="18" font-style="italic" fill="var(--pen)">C</text>`;
 return`<svg viewBox="-4 -4 ${W+8} ${H+8}" aria-hidden="true">${g}</svg>`}
const nSol=(ys,h)=>{const xs=new Set();ys.forEach((y,i)=>{if(y===h)xs.add(i)});for(let i=0;i<ys.length-1;i++)if((ys[i]-h)*(ys[i+1]-h)<0)xs.add(i+.5);return xs.size};
/* --- 2de généralités : inéquations graphiques, tableaux de signes et de variations, droites --- */
const SGN=['+',M];
const sgS=v=>v>0?'+':M;
function sgT(xs,rows){const R=(n,c)=>`<tr><th>${n}</th>${c.map(v=>`<td>${v}</td>`).join('')}</tr>`;
 return`<table class="sg">${R('x',xs)}${rows.map(([n,c])=>R(n,c)).join('')}</table>`}
function vtT(xs,vals,arr,up,nm='f'){const n=xs.length;
 const hi=i=>i===0?!up[0]:i===n-1?up[n-2]:up[i-1];
 let a='<tr><th>x</th>',b=`<tr class="f"><th>${nm}</th>`;
 for(let i=0;i<n;i++){a+=`<td>${xs[i]}</td>`;b+=`<td class="${hi(i)?'hi':'lo'}">${vals[i]}</td>`;if(i<n-1){a+='<td></td>';b+=`<td class="ar">${arr[i]}</td>`}}
 return`<table class="vt">${a}</tr>${b}</tr></table>`}
const ARW=u=>u?'↗':'↘';
/* courbe de mkCurve qui coupe y = h seulement en des abscisses entières, sans palier ni point isolé */
function zCurve(r,h){for(let k=0;k<600;k++){const C=mkCurve(r),ys=C.ys;let ok=ys.some(y=>y>h)&&ys.some(y=>y<h);
 for(let i=0;ok&&i<9;i++){if(i<8&&(ys[i]-h)*(ys[i+1]-h)<0)ok=false;
  if(ys[i]===h){const l=i>0?ys[i-1]-h:null,q=i<8?ys[i+1]-h:null;if(l===0||q===0)ok=false;if(l!==null&&q!==null&&l*q>0)ok=false;}}
 if(ys[0]===h||ys[8]===h)ok=false;
 if(ok)return C}return null}
function ineqSet(ys,h,op,sx=1){const pos=op==='≥'||op==='>',st=op==='>'||op==='<',pts=[];
 for(let i=0;i<9;i++){const v=ys[i]-h;pts.push({x:i-4,int:true,in:pos?(st?v>0:v>=0):(st?v<0:v<=0)});
  if(i<8){const s=Math.sign(ys[i]-h)||Math.sign(ys[i+1]-h);pts.push({x:i-3.5,int:false,in:pos?s>0:s<0})}}
 const out=[];let i=0;while(i<pts.length){if(!pts[i].in){i++;continue}let j=i;while(j+1<pts.length&&pts[j+1].in)j++;
  const A=pts[i],B=pts[j],a=A.int?A.x:A.x-.5,b=B.int?B.x:B.x+.5;out.push(IV(n2s(a*sx),n2s(b*sx),A.int,B.int));i=j+1}
 return out.length?'S = '+out.join(' ∪ '):'S = ∅'}
function lSvg(p,q,b,o={}){const s=26,X0=-5,X1=5,Y0=-5,Y1=5,px=x=>(x-X0)*s,py=y=>(Y1-y)*s,W=px(X1),H=py(Y0);let g='';
 for(let x=X0;x<=X1;x++)g+=`<line x1="${px(x)}" y1="0" x2="${px(x)}" y2="${H}" stroke="var(--gl)"/>`;
 for(let y=Y0;y<=Y1;y++)g+=`<line x1="0" y1="${py(y)}" x2="${W}" y2="${py(y)}" stroke="var(--gl)"/>`;
 g+=`<line x1="0" y1="${py(0)}" x2="${W}" y2="${py(0)}" stroke="var(--soft)" stroke-width="1.6"/><line x1="${px(0)}" y1="0" x2="${px(0)}" y2="${H}" stroke="var(--soft)" stroke-width="1.6"/>`;
 g+=`<g font-family="Inter,sans-serif" font-size="12" fill="var(--soft)"><text x="${px(1)}" y="${py(0)+15}" text-anchor="middle">1</text><text x="${px(0)-5}" y="${py(1)+4}" text-anchor="end">1</text><text x="${px(0)-5}" y="${py(0)+15}" text-anchor="end">0</text></g>`;
 const f=x=>b+p*x/q;
 g+=`<line x1="${px(-6)}" y1="${py(f(-6))}" x2="${px(6)}" y2="${py(f(6))}" stroke="var(--pen)" stroke-width="3" stroke-linecap="round"/>`;
 if(o.step){const x0=o.x0||0;g+=`<path d="M${px(x0)} ${py(f(x0))} H${px(x0+q)} V${py(f(x0+q))}" fill="none" stroke="var(--orange)" stroke-width="2.4" stroke-dasharray="6 4"/><g font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="var(--orange)"><text x="${px(x0+q/2)}" y="${py(f(x0))+(p>0?16:-7)}" text-anchor="middle">+${q}</text><text x="${px(x0+q)+6}" y="${(py(f(x0))+py(f(x0+q)))/2+4}">${p>0?'+':M}${Math.abs(p)}</text></g><circle cx="${px(0)}" cy="${py(b)}" r="4.5" fill="var(--orange)"/>`}
 const lx=f(4)>4.3||f(4)<-4.3?(p*q>0?(4.3-b)*q/p:(-4.3-b)*q/p):4;
 g+=`<text x="${px(lx)+8}" y="${py(f(lx))+(p>0?16:-6)}" font-family="Instrument Serif,serif" font-size="18" font-style="italic" fill="var(--pen)">D</text>`;
 return`<svg viewBox="-4 -4 ${W+8} ${H+8}" aria-hidden="true">${g}</svg>`}
function vSvg(A,B,nm='u'){const s=26,W=10,H=7,px=x=>x*s,py=y=>(H-y)*s;let g='';
 for(let x=0;x<=W;x++)g+=`<line x1="${px(x)}" y1="0" x2="${px(x)}" y2="${py(0)}" stroke="var(--gl)"/>`;for(let y=0;y<=H;y++)g+=`<line x1="0" y1="${py(y)}" x2="${px(W)}" y2="${py(y)}" stroke="var(--gl)"/>`;
 const x1=px(A[0]),y1=py(A[1]),x2=px(B[0]),y2=py(B[1]),L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L,hx=x2-ux*11,hy=y2-uy*11;
 g+=`<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="var(--pen)" stroke-width="3"/><path d="M${x2} ${y2}L${(hx-uy*6).toFixed(1)} ${(hy+ux*6).toFixed(1)}L${(hx+uy*6).toFixed(1)} ${(hy-ux*6).toFixed(1)}z" fill="var(--pen)"/><circle cx="${x1}" cy="${y1}" r="3.5" fill="var(--ink)"/>`;
 const mx=(x1+x2)/2-uy*16,my=(y1+y2)/2+ux*16;
 g+=`<g font-family="Inter,sans-serif" font-size="15" font-weight="600" fill="var(--ink)"><text x="${x1-ux*14}" y="${y1-uy*14+5}" text-anchor="middle">A</text><text x="${x2+ux*14}" y="${y2+uy*14+5}" text-anchor="middle">B</text></g><text x="${mx}" y="${my+5}" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="20" fill="var(--pen)">${nm}</text>`;
 return`<svg viewBox="-12 -12 ${px(W)+24} ${py(0)+24}" aria-hidden="true">${g}</svg>`}
function treeSvg(a,b,c,lab={}){const t=v=>v===null?'?':NT(v),T=(x,y,s,col='var(--ink)')=>`<text x="${x}" y="${y}" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="${col}" text-anchor="middle">${s}</text>`,ln=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--soft)" stroke-width="1.6"/>`;
 let g=ln(14,110,110,50)+ln(14,110,110,170)+ln(132,50,232,22)+ln(132,50,232,78)+ln(132,170,232,142)+ln(132,170,232,198);
 g+=T(121,55,'A')+T(121,175,'Ā')+T(246,27,'B')+T(246,83,'B̄')+T(246,147,'B')+T(246,203,'B̄');
 const pv=(v)=>v===null?null:rd(1-v);
 g+=T(48,70,t(a),'var(--pen)')+T(48,160,t(pv(a)),'var(--pen)')+T(176,26,t(b),'var(--pen)')+T(176,86,t(pv(b)),'var(--pen)')+T(176,146,t(c),'var(--pen)')+T(176,208,t(pv(c)),'var(--pen)');
 return`<svg viewBox="0 0 270 220" aria-hidden="true"><circle cx="14" cy="110" r="4" fill="var(--ink)"/>${g}</svg>`}

const SKL={};
/* ---------------- 2de ---------------- */
SKL.nombres2=[
 {id:'ens',t:'Ensembles de nombres',g(r,L){
  const E=['ℕ','ℤ','𝔻','ℚ','ℝ'];let c;
  if(L===1){const t=ri(r,0,2);
   if(t===0){const n=ri(r,0,60);c=[String(n),'ℕ',`${n} est un entier positif ou nul.`]}
   else if(t===1){const n=ri(r,1,60);c=[M+n,'ℤ',`${M}${n} est un entier négatif : il est dans ℤ, mais pas dans ℕ.`]}
   else{let a;do{a=ri(r,-99,99)}while(a%10===0);c=[NT(a/10),'𝔻',`${NT(a/10)} a un nombre fini de chiffres après la virgule, et ce n'est pas un entier.`]}}
  else if(L===2){const t=ri(r,0,3);
   if(t===0){const b=pick(r,[3,6,7,9,11,12]);let a;do{a=ri(r,1,20)}while(gcd(a,b)!==1);c=[`${a}/${b}`,'ℚ',`La division ${a} ÷ ${b} ne s'arrête jamais : ${a}/${b} est un quotient d'entiers, mais pas un décimal.`]}
   else if(t===1){const b=pick(r,[2,4,5,8,20,25]);let a;do{a=ri(r,1,30)}while(a%b===0);c=[`${a}/${b}`,'𝔻',`${a}/${b} = ${NT(a/b)}.`]}
   else if(t===2){const k=ri(r,2,12);c=[`√${k*k}`,'ℕ',`√${k*k} = ${k}, car ${k}² = ${k*k}.`]}
   else{const n=pick(r,[2,3,5,6,7,10,11,13]);c=[`√${n}`,'ℝ',`${n} n'est pas un carré parfait, donc √${n} est irrationnel.`]}}
  else{const t=ri(r,0,5);
   if(t===0){const k=ri(r,2,9),b=pick(r,[2,3,4,5]);c=[`${M}${k*b}/${b}`,'ℤ',`${M}${k*b}/${b} = ${M}${k}.`]}
   else if(t===1){const k=ri(r,2,9);c=[`${M}√${k*k}`,'ℤ',`${M}√${k*k} = ${M}${k}.`]}
   else if(t===2){const n=pick(r,[2,3,5,7]),k=ri(r,1,4);c=[`√${n} × √${n*k*k}`,'ℕ',`√${n} × √${n*k*k} = √${n*n*k*k} = ${n*k}.`]}
   else if(t===3){c=[pick(r,['π','2π','π/2']),'ℝ','π est irrationnel, ses multiples non nuls aussi.']}
   else if(t===4){const b=pick(r,[3,7,9]);let a;do{a=ri(r,1,b-1)}while(gcd(a,b)!==1);c=[`${a}/${b} + ${b-a}/${b}`,'ℕ',`${a}/${b} + ${b-a}/${b} = ${b}/${b} = 1.`]}
   else{const n=pick(r,[2,3,5]);c=[`(√${n})² + 0,5`,'𝔻',`(√${n})² = ${n}, donc on obtient ${NT(n+.5)}.`]}}
  return CH(`Quel est le plus petit ensemble qui contient ${c[0]} ?`,E,c[1],`${c[2]} Le plus petit ensemble qui le contient est ${c[1]}.`)}},
 {id:'inter',t:'Intervalles',g(r,L){
  if(L===1){const a=nz(r,-9,9),k=ri(r,0,3),op=['≥','>','≤','<'][k],A=n2s(a),ans=[IV(A,'+∞',true,false),IV(A,'+∞',false,false),IV('−∞',A,false,true),IV('−∞',A,false,false)];
   return CH(`Quel intervalle correspond à x ${op} ${A} ?`,shuf(r,ans),ans[k],`x est ${k<2?'plus grand':'plus petit'} que ${A}. ${k%2===0?`${A} est compris : le crochet est tourné vers ${A}`:`${A} est exclu : le crochet est tourné vers l'extérieur`}. Du côté de l'infini, le crochet est toujours ouvert. On écrit ${ans[k]}.`)}
  if(L===2){const a=ri(r,-9,5),b=a+ri(r,2,9),lc=r()<.5,rc=r()<.5,ch=[[1,1],[1,0],[0,1],[0,0]].map(([p,q])=>IV(n2s(a),n2s(b),!!p,!!q)),ans=IV(n2s(a),n2s(b),lc,rc);
   return CH(`Quel intervalle correspond à ${n2s(a)} ${lc?'≤':'<'} x ${rc?'≤':'<'} ${n2s(b)} ?`,shuf(r,ch),ans,`${n2s(a)} est ${lc?'compris':'exclu'} et ${n2s(b)} est ${rc?'compris':'exclu'}. On écrit ${ans}.`)}
  const a=ri(r,-9,0),c=a+ri(r,1,4),b=c+ri(r,1,4),d=b+ri(r,1,4),l1=r()<.5,r1=r()<.5,l2=r()<.5,r2=r()<.5,A=n2s,I=IV(A(a),A(b),l1,r1),J=IV(A(c),A(d),l2,r2);
  if(L===3){const ans=IV(A(c),A(b),l2,r1);return CH(`I = ${I} et J = ${J}. Que vaut I ∩ J ?`,mcq(r,ans,[IV(A(a),A(d),l1,r2),IV(A(c),A(b),!l2,r1),IV(A(c),A(b),l2,!r1),IV(A(a),A(c),l1,!l2)]),ans,`I ∩ J contient les nombres qui sont à la fois dans I et dans J. On part de ${A(c)} (${l2?'compris':'exclu'}, comme dans J) et on va jusqu'à ${A(b)} (${r1?'compris':'exclu'}, comme dans I). Donc I ∩ J = ${ans}.`)}
  const ans=IV(A(a),A(d),l1,r2);return CH(`I = ${I} et J = ${J}. Que vaut I ∪ J ?`,mcq(r,ans,[IV(A(c),A(b),l2,r1),IV(A(a),A(d),!l1,r2),IV(A(a),A(d),l1,!r2)]),ans,`I ∪ J contient les nombres qui sont dans I ou dans J. Les deux intervalles se chevauchent : on part de ${A(a)} (${l1?'compris':'exclu'}) et on va jusqu'à ${A(d)} (${r2?'compris':'exclu'}). Donc I ∪ J = ${ans}.`)}},
 {id:'abs',t:'Valeur absolue et distance',g(r,L){
  if(L===1){const a=nz(r,-30,30),b=nz(r,-12,12);if(r()<.5)return Q(`Calcule |${n2s(a)}|`,Math.abs(a),`La valeur absolue est la distance à zéro : |${n2s(a)}| = ${Math.abs(a)}.`);
   return Q(`Calcule |${n2s(a)} − ${PR(b)}|`,Math.abs(a-b),`On calcule d'abord l'intérieur : ${n2s(a)} − ${PR(b)} = ${n2s(a-b)}. Puis |${n2s(a-b)}| = ${Math.abs(a-b)}.`)}
  if(L===2){let a,b;do{a=ri(r,-60,60)/10;b=ri(r,-60,60)/10}while(a===b);return Q(`Sur une droite graduée, A a pour abscisse ${NT(a)} et B a pour abscisse ${NT(b)}. Calcule la distance AB.`,rd(Math.abs(b-a)),`La distance entre deux nombres est la valeur absolue de leur différence : AB = |${NT(b)} − ${PR(a)}| = |${NT(b-a)}| = ${NT(Math.abs(b-a))}.`)}
  const a=nz(r,-8,8),R=ri(r,1,9),X=`|x${PM(-a)}|`;
  if(L===3){const ans=SET(n2s(a-R),n2s(a+R));return CH(`Résous l'équation ${X} = ${R}`,mcq(r,ans,[SET(n2s(-a-R),n2s(-a+R)),SET(n2s(a+R)),SET(n2s(-R),n2s(R))]),ans,`${X} = ${R} veut dire : la distance entre x et ${n2s(a)} vaut ${R}. Première solution : x = ${n2s(a)} − ${R} = ${n2s(a-R)}. Seconde solution : x = ${n2s(a)} + ${R} = ${n2s(a+R)}.`)}
  const lc=r()<.5,ans=IV(n2s(a-R),n2s(a+R),lc,lc);return CH(`Quel est l'ensemble des x tels que ${X} ${lc?'≤':'<'} ${R} ?`,mcq(r,ans,[`${IV('−∞',n2s(a-R),false,lc)} ∪ ${IV(n2s(a+R),'+∞',lc,false)}`,IV(n2s(-a-R),n2s(-a+R),lc,lc),IV(n2s(a-R),n2s(a+R),!lc,!lc)]),ans,`${X} ${lc?'≤':'<'} ${R} veut dire : x est à une distance ${lc?'inférieure ou égale':'strictement inférieure'} à ${R} de ${n2s(a)}. Bornes : ${n2s(a)} − ${R} = ${n2s(a-R)} et ${n2s(a)} + ${R} = ${n2s(a+R)}. L'ensemble est ${ans}.`)}}
];
SKL.racines2=[
 {id:'puis',t:'Puissances',g(r,L){
  if(L===1){const b=ri(r,2,9),m=nz(r,-6,7),n=nz(r,-6,7);return Q(`${b}<sup>${n2s(m)}</sup> × ${b}<sup>${n2s(n)}</sup> = ${b}<sup>?</sup>`,m+n,`On additionne les exposants : ${n2s(m)} + ${rel(n)} = ${n2s(m+n)}.`)}
  if(L===2){const b=ri(r,2,9),m=nz(r,-5,5),n=nz(r,-4,4),p=nz(r,-5,6);return Q(`${fr(`(${b}<sup>${n2s(m)}</sup>)<sup>${n2s(n)}</sup>`,`${b}<sup>${n2s(p)}</sup>`)} = ${b}<sup>?</sup>`,m*n-p,`En haut, on multiplie les exposants : ${n2s(m)} × ${rel(n)} = ${n2s(m*n)}. Puis on soustrait l'exposant du bas : ${n2s(m*n)} − ${rel(p)} = ${n2s(m*n-p)}.`)}
  const [b,B]=L===3?[2,[[4,2],[8,3],[16,4]]]:[3,[[9,2],[27,3],[81,4]]],[[c1,e1],[c2,e2]]=shuf(r,B),m=nz(r,-4,5),n=nz(r,-3,4),p=nz(r,-3,3),v=m+e1*n-e2*p;
  return Q(`${fr(`${b}<sup>${n2s(m)}</sup> × ${c1}<sup>${n2s(n)}</sup>`,`${c2}<sup>${n2s(p)}</sup>`)} = ${b}<sup>?</sup>`,v,`On écrit tout en puissances de ${b} : ${c1} = ${b}<sup>${e1}</sup> et ${c2} = ${b}<sup>${e2}</sup>. Donc ${c1}<sup>${n2s(n)}</sup> = ${b}<sup>${n2s(e1*n)}</sup> et ${c2}<sup>${n2s(p)}</sup> = ${b}<sup>${n2s(e2*p)}</sup>. Exposant final : ${n2s(m)} + ${rel(e1*n)} − ${rel(e2*p)} = ${n2s(v)}.`)}},
 {id:'rac',t:'Racines carrées',g(r,L){
  if(L===1){if(r()<.5){const k=ri(r,2,15);return Q(`Calcule √${k*k}`,k,`${k}² = ${k*k}, donc √${k*k} = ${k}.`)}
   const n=pick(r,[2,3,5,6,7]),a=ri(r,1,4),b=ri(r,1,4);return Q(`Calcule √${n*a*a} × √${n*b*b}`,n*a*b,`On regroupe sous une même racine : √${n*a*a} × √${n*b*b} = √${n*n*a*a*b*b} = ${n*a*b}.`)}
  const m=pick(r,[2,3,5,6,7]);
  if(L===2){const k=ri(r,2,7);return Q(`Écris √${k*k*m} sous la forme a√${m}. Que vaut a ?`,k,`On cherche un carré dans ${k*k*m} : ${k*k*m} = ${k*k} × ${m}. Donc √${k*k*m} = √${k*k} × √${m} = ${k}√${m}.`)}
  if(L===3){let p,q,a,b,v;do{p=ri(r,2,5);q=ri(r,2,5);a=nz(r,-3,4);b=nz(r,-3,3);v=a*p+b*q}while(!v||p===q);
   const t=(c,k)=>(c===1?'':c===-1?M:n2s(c))+`√${k*k*m}`;return Q(`Écris ${t(a,p)} ${b<0?'−':'+'} ${t(Math.abs(b),q)} sous la forme a√${m}. Que vaut a ?`,v,`On simplifie chaque racine : √${p*p*m} = ${p}√${m} et √${q*q*m} = ${q}√${m}. On regroupe les √${m} : ${n2s(a)} × ${p} ${b<0?'−':'+'} ${Math.abs(b)} × ${q} = ${n2s(v)}.`)}
  if(r()<.5){const a=ri(r,1,6);return Q(`(${a} + √${m})² = A + ${2*a}√${m}. Que vaut A ?`,a*a+m,`On développe avec (a + b)² = a² + 2ab + b². Calcul : (${a} + √${m})² = ${a*a} + ${2*a}√${m} + ${m}. Donc A = ${a*a} + ${m} = ${a*a+m}.`)}
  let a,b;do{a=pick(r,[2,3,5,6,7,10,11]);b=pick(r,[2,3,5,7])}while(a===b);return Q(`Calcule (√${a} − √${b})(√${a} + √${b})`,a-b,`On utilise (a − b)(a + b) = a² − b². Calcul : (√${a})² − (√${b})² = ${a} − ${b} = ${n2s(a-b)}.`)}},
 {id:'frac',t:'Calculs avec des fractions',g(r,L){
  if(L===1){let b,d;do{b=ri(r,2,9);d=ri(r,2,9)}while(b===d);const a=nz(r,-9,9),c=ri(r,1,9),pl=r()<.5,n=pl?a*d+c*b:a*d-c*b,D=b*d;
   return FQ(`${fxs(a,b)} ${pl?'+':'−'} ${fr(c,d)} = ?`,[n,D],`On met au même dénominateur ${D} : ${fxs(a*d,D)} ${pl?'+':'−'} ${fr(c*b,D)} = ${fxs(n,D)}${SMP(n,D)}.`)}
  if(L===2){const a=nz(r,-7,7),b=ri(r,2,6),c=ri(r,1,7),d=ri(r,2,6),e=ri(r,1,6),f=ri(r,2,6),N=a*c,Dd=b*d,n=N*f-e*Dd,D=Dd*f;
   return FQ(`${fxs(a,b)} × ${fr(c,d)} − ${fr(e,f)} = ?`,[n,D],`La multiplication d'abord : ${fxs(a,b)} × ${fr(c,d)} = ${fxs(N,Dd)}. Puis on soustrait : ${fxs(N,Dd)} − ${fr(e,f)} = ${fxs(N*f,D)} − ${fr(e*Dd,D)} = ${fxs(n,D)}${SMP(n,D)}.`)}
  if(L===3){const a=ri(r,1,7),b=ri(r,2,6),c=nz(r,-7,7),d=ri(r,2,6),e=ri(r,1,7),f=ri(r,2,7),S=a*d+c*b,Dd=b*d;if(!S)return FQ(`${fr(a,b)} + ${fr(a,b)} = ?`,[2*a,b],`${fr(a,b)} + ${fr(a,b)} = ${fr(2*a,b)}.`);
   return FQ(`(${fr(a,b)} ${c<0?'−':'+'} ${fr(Math.abs(c),d)}) ÷ ${fr(e,f)} = ?`,[S*f,Dd*e],`Les parenthèses d'abord : ${fr(a,b)} ${c<0?'−':'+'} ${fr(Math.abs(c),d)} = ${fxs(S,Dd)}. Diviser par ${fr(e,f)}, c'est multiplier par ${fr(f,e)} : ${fxs(S,Dd)} × ${fr(f,e)} = ${fxs(S*f,Dd*e)}${SMP(S*f,Dd*e)}.`)}
  const a=ri(r,1,5),b=ri(r,2,6),c=ri(r,1,4),d=ri(r,2,6),n=(a*b-1)*d,D=b*(c*d+1);
  return FQ(`Calcule ${fr(`${a} − ${fr(1,b)}`,`${c} + ${fr(1,d)}`)}`,[n,D],`En haut : ${a} − ${fr(1,b)} = ${fr(a*b-1,b)}. En bas : ${c} + ${fr(1,d)} = ${fr(c*d+1,d)}. On divise : ${fr(a*b-1,b)} × ${fr(d,c*d+1)} = ${fr(n,D)}${SMP(n,D)}.`)}}
];
SKL.litteral2=[
 {id:'dev',t:'Développer',g(r,L){
  if(L===1){const a=nz(r,-9,9),askB=r()<.6;return Q(`On développe (x${PM(a)})² et on obtient x² + bx + c. Que vaut ${askB?'b':'c'} ?`,askB?2*a:a*a,`On utilise ${a>0?'(a + b)² = a² + 2ab + b²':'(a − b)² = a² − 2ab + b²'}. Calcul : (x${PM(a)})² = x² ${a>0?'+':'−'} 2 × ${Math.abs(a)} × x + ${Math.abs(a)}² = ${PL([1,2*a,a*a])}. Donc ${askB?`b = ${n2s(2*a)}`:`c = ${a*a}`}.`)}
  if(L===2){const k=ri(r,2,5),a=nz(r,-7,7),ans=PL([k*k,2*k*a,a*a]);return CH(`Développe (${k}x${PM(a)})²`,mcq(r,ans,[PL([k*k,0,a*a]),PL([k*k,k*a,a*a]),PL([k,2*k*a,a*a]),PL([k*k,2*k*a,-a*a])]),ans,`On applique l'identité remarquable, terme par terme : (${k}x)² = ${k*k}x², 2 × ${k}x × ${PR(a)} = ${n2s(2*k*a)}x et ${PR(a)}² = ${a*a}. Donc (${k}x${PM(a)})² = ${ans}.`)}
  if(L===3){const k=ri(r,1,6),a=ri(r,1,9),K=k===1?'':k,ans=PL([k*k,0,-a*a]);return CH(`Développe (${K}x + ${a})(${K}x − ${a})`,mcq(r,ans,[PL([k*k,0,a*a]),PL([k*k,-2*k*a,-a*a]),PL([k*k,2*k*a,-a*a]),PL([k,0,-a*a])]),ans,`On utilise (a + b)(a − b) = a² − b². Calcul : (${K}x)² − ${a}² = ${ans}.`)}
  let a,b,c;do{a=nz(r,-6,6);b=nz(r,-6,6);c=nz(r,-6,6)}while(2*a-b-c===0);const ans=PL([2*a-b-c,a*a-b*c]);
  return CH(`Développe et réduis (x${PM(a)})² − (x${PM(b)})(x${PM(c)})`,mcq(r,ans,[PL([2*a+b+c,a*a+b*c]),PL([2*a-b-c,a*a+b*c]),PL([2,2*a+b+c,a*a+b*c]),PL([2*a-b+c,a*a-b*c])]),ans,`Premier morceau : (x${PM(a)})² = ${PL([1,2*a,a*a])}. Second morceau : (x${PM(b)})(x${PM(c)}) = ${PL([1,b+c,b*c])}. Le signe − devant la parenthèse change tous les signes : ${PL([1,2*a,a*a])} − ${PL([1,b+c,b*c]).replace(/^/,'(')+')'} = ${ans}.`)}},
 {id:'fact',t:'Factoriser',g(r,L){
  if(L===1){const k=ri(r,2,9),m=nz(r,-9,9),ans=`${k}x(x${PM(m)})`;return CH(`Factorise ${PL([k,k*m,0])}`,mcq(r,ans,[`${k}x(x${PM(k*m)})`,`${k}(x${PM(m)})`,`x(${k}x${PM(m)})`]),ans,`Le facteur commun est ${k}x : ${PL([k,k*m,0])} = ${k}x × x ${m<0?'−':'+'} ${k}x × ${Math.abs(m)} = ${ans}.`)}
  if(L===2){const k=ri(r,1,5),a=ri(r,1,9),K=k===1?'':k,ans=`(${K}x − ${a})(${K}x + ${a})`;return CH(`Factorise ${PL([k*k,0,-a*a])}`,mcq(r,ans,[`(${K}x − ${a})²`,`(${K}x + ${a})²`,k>1?`(${k*k}x − ${a})(${k*k}x + ${a})`:`(x − ${a*a})(x + ${a*a})`]),ans,`On reconnaît a² − b² avec a = ${K}x et b = ${a}, car ${PL([k*k,0,0])} = (${K}x)² et ${a*a} = ${a}². Donc ${PL([k*k,0,-a*a])} = ${ans}.`)}
  if(L===3){const k=ri(r,1,4),a=nz(r,-8,8),K=k===1?'':k,ans=`(${K}x${PM(a)})²`;return CH(`Factorise ${PL([k*k,2*k*a,a*a])}`,mcq(r,ans,[`(${K}x${PM(-a)})²`,`(${K}x − ${Math.abs(a)})(${K}x + ${Math.abs(a)})`,`(${k*k===1?'':k*k}x${PM(a)})²`,`(${K}x${PM(a*a)})²`]),ans,`On reconnaît a² ${a>0?'+':'−'} 2ab + b² avec a = ${K}x et b = ${Math.abs(a)} : ${PL([k*k,0,0])} = (${K}x)², ${a*a} = ${Math.abs(a)}² et 2 × ${K}x × ${Math.abs(a)} = ${2*k*Math.abs(a)}x. Donc ${PL([k*k,2*k*a,a*a])} = ${ans}.`)}
  let a,b,c,d,e,f,s2;const minus=r()<.5;do{a=ri(r,1,4);b=nz(r,-6,6);c=ri(r,1,4);d=nz(r,-6,6);e=ri(r,1,4);f=nz(r,-6,6);s2=minus?[c-e,d-f]:[c+e,d+f]}while(!s2[0]&&!s2[1]||gcd(a,b)!==1);
  const P=`(${PL([a,b])})`,ans=`${P}(${PL(s2)})`;
  return CH(`Factorise ${P}(${PL([c,d])}) ${minus?'−':'+'} ${P}(${PL([e,f])})`,mcq(r,ans,[`${P}(${PL(minus?[c-e,d+f]:[c+e,d-f])})`,`${P}(${PL(minus?[c+e,d+f]:[c-e,d-f])})`,`${P}²(${PL(s2)})`]),ans,`Le facteur commun est ${P}. On le met devant et on regroupe le reste : ${P}[(${PL([c,d])}) ${minus?'−':'+'} (${PL([e,f])})]. Dans les crochets : ${PL([c,d])} ${minus?`− ${PL([e,f]).replace(/^/,'(')+')'}`:`+ ${PL([e,f])}`} = ${PL(s2)}. Donc on obtient ${ans}.`)}},
 {id:'subst',t:'Calculer une expression',g(r,L){
  if(L===1){const a=nz(r,-5,5),b=nz(r,-9,9),c=nz(r,-9,9),x=nz(r,-5,-1),v=a*x*x+b*x+c;return Q(`Calcule A = ${PL([a,b,c])} pour x = ${n2s(x)}`,v,`On remplace x par (${n2s(x)}) : A = ${n2s(a)} × (${n2s(x)})² ${b<0?'−':'+'} ${Math.abs(b)} × (${n2s(x)}) ${c<0?'−':'+'} ${Math.abs(c)} = ${n2s(a*x*x)} ${b*x<0?'−':'+'} ${Math.abs(b*x)} ${c<0?'−':'+'} ${Math.abs(c)} = ${n2s(v)}.`)}
  if(L===2){const a=ri(r,2,5),b=nz(r,-9,9),c=ri(r,1,20),x=nz(r,-4,4),v=(a*x+b)**2-c;return Q(`Calcule B = (${PL([a,b])})² − ${c} pour x = ${n2s(x)}`,v,`Les parenthèses d'abord : ${a} × ${PR(x)} ${b<0?'−':'+'} ${Math.abs(b)} = ${n2s(a*x+b)}. Puis ${PR(a*x+b)}² − ${c} = ${(a*x+b)**2} − ${c} = ${n2s(v)}.`)}
  if(L===3){const p=nz(r,-3,3),q=pick(r,[2,3,4]),a=nz(r,-4,4),b=nz(r,-5,5),n=a*p*p+b*q*q,D=q*q;return FQ(`Calcule C = ${PL([a,0,b])} pour x = ${fxs(p,q)}`,[n,D],`x² = (${fxs(p,q)})² = ${fr(p*p,q*q)}. Puis C = ${n2s(a)} × ${fr(p*p,q*q)} ${b<0?'−':'+'} ${Math.abs(b)} = ${fxs(a*p*p,D)} ${b<0?'−':'+'} ${fr(Math.abs(b)*D,D)} = ${fxs(n,D)}${SMP(n,D)}.`)}
  const k=pick(r,[1,2,3]),m=pick(r,[2,3,5,6,7,10,11,13]),sg=r()<.5?1:-1,X=`${k} ${sg>0?'+':'−'} √${m}`;return Q(`Calcule D = x² − ${2*k}x pour x = ${X}`,m-k*k,`x² = (${X})² = ${k*k} ${sg>0?'+':'−'} ${2*k}√${m} + ${m} = ${k*k+m} ${sg>0?'+':'−'} ${2*k}√${m}. Et ${2*k}x = ${2*k*k} ${sg>0?'+':'−'} ${2*k}√${m}. Donc D = ${k*k+m} ${sg>0?'+':'−'} ${2*k}√${m} − ${2*k*k} ${sg>0?'−':'+'} ${2*k}√${m} = ${n2s(m-k*k)}.`)}}
];
SKL.equations2=[
 {id:'eq1',t:'Équations du premier degré',g(r,L){
  if(L===1){let a,c;do{a=nz(r,-9,9);c=nz(r,-9,9)}while(a===c);const x=nz(r,-9,9),b=nz(r,-15,15),d=(a-c)*x+b;
   return Q(`Résous ${PL([a,b])} = ${PL([c,d])}`,x,`On regroupe les x à gauche et les nombres à droite : ${n2s(a)}x − ${PR(c)}x = ${n2s(d)} − ${PR(b)}. Donc ${n2s(a-c)}x = ${n2s(d-b)}, puis x = ${n2s(d-b)} ÷ ${PR(a-c)} = ${n2s(x)}.`)}
  if(L===2){let a,c,b,d;do{a=nz(r,-9,9);c=nz(r,-9,9);b=nz(r,-12,12);d=nz(r,-12,12)}while(a===c||(d-b)%(a-c)===0);
   return FQ(`Résous ${PL([a,b])} = ${PL([c,d])}`,[d-b,a-c],`On regroupe : ${n2s(a)}x − ${PR(c)}x = ${n2s(d)} − ${PR(b)}. Donc ${n2s(a-c)}x = ${n2s(d-b)}, puis x = ${fxs(d-b,a-c)}${SMP(d-b,a-c)}.`)}
  if(L===3){let a,b,c,d,e;do{a=nz(r,-6,6);b=nz(r,-6,6);c=nz(r,-9,9);d=nz(r,-6,6);e=nz(r,-6,6)}while(a===d);const n=c-a*b-d*e,D=a-d;
   return FQ(`Résous ${n2s(a)}(x${PM(b)}) − ${PR(c)} = ${n2s(d)}(x${PM(-e)})`,[n,D],`On développe : ${PL([a,a*b-c])} = ${PL([d,-d*e])}. On regroupe : ${n2s(a)}x − ${PR(d)}x = ${n2s(-d*e)} − ${PR(a*b-c)}. Donc ${n2s(D)}x = ${n2s(n)}, puis x = ${fxs(n,D)}${SMP(n,D)}.`)}
  let a,b,c,d;do{a=nz(r,-6,6);b=ri(r,2,7);c=nz(r,-6,6);d=ri(r,2,7)}while(b===d);const n=-b*c-a*d,D=d-b;
  return FQ(`Résous ${fr(PL([1,a]),b)} = ${fr(PL([1,-c]),d)}`,[n,D],`Produit en croix : ${d}(x${PM(a)}) = ${b}(x${PM(-c)}). On développe : ${PL([d,a*d])} = ${PL([b,-b*c])}. Donc ${n2s(D)}x = ${n2s(n)}, puis x = ${fxs(n,D)}${SMP(n,D)}.`)}},
 {id:'prod',t:'Équations produit nul',g(r,L){
  if(L===1){let p,q;do{p=nz(r,-9,9);q=nz(r,-9,9)}while(p===q||p===-q);const ans=SETF([p,1],[q,1]);
   return CH(`Résous (x${PM(-p)})(x${PM(-q)}) = 0`,mcq(r,ans,[SETF([-p,1],[-q,1]),SETF([p,1],[-q,1]),SET(n2s(p*q))]),ans,`Un produit est nul si l'un des facteurs est nul. Premier facteur : x${PM(-p)} = 0, soit x = ${n2s(p)}. Second facteur : x${PM(-q)} = 0, soit x = ${n2s(q)}.`)}
  if(L===2){let a,b,c,d;do{a=ri(r,2,5);b=nz(r,-9,9);c=ri(r,1,5);d=nz(r,-9,9)}while(b*c===a*d||gcd(a,b)!==1);const ans=SETF([-b,a],[-d,c]);
   return CH(`Résous (${PL([a,b])})(${PL([c,d])}) = 0`,mcq(r,ans,[SETF([b,a],[d,c]),SETF([-a,b],[-c,d]),SETF([-b,a],[d,c])]),ans,`Un produit est nul si l'un des facteurs est nul. Premier facteur : ${PL([a,b])} = 0, soit x = ${fxs(-b,a)}${SMP(-b,a)}. Second facteur : ${PL([c,d])} = 0, soit x = ${fxs(-d,c)}${SMP(-d,c)}.`)}
  if(L===3){const t=ri(r,0,2),k=ri(r,2,9);
   if(t===0){const ans=SET('0',String(k));return CH(`Résous x² = ${k}x`,mcq(r,ans,[SET(String(k)),SET(n2s(-k),String(k)),SET('0')]),ans,`On passe tout à gauche : x² − ${k}x = 0. On factorise : x(x − ${k}) = 0. Donc x = 0 ou x = ${k}. Attention : diviser par x ferait perdre la solution 0.`)}
   if(t===1){const ans=SET(n2s(-k),String(k));return CH(`Résous x² − ${k*k} = 0`,mcq(r,ans,[SET(String(k)),SET(String(k*k)),SET()]),ans,`x² − ${k*k} = (x − ${k})(x + ${k}). Le produit est nul pour x = ${k} ou x = ${n2s(-k)}.`)}
   return CH(`Résous x² + ${k} = 0`,mcq(r,SET(),[SET(n2s(-k)),SET(`${M}√${k}`,`√${k}`),SET('0')]),SET(),`x² + ${k} = 0 donne x² = ${n2s(-k)}. Un carré n'est jamais négatif : il n'y a pas de solution.`)}
  let p,q,s,t;do{p=ri(r,1,4);q=nz(r,-6,6);s=ri(r,1,4);t=nz(r,-6,6)}while(p===s||(q-t)===0&&false);const ans=SETF([t-q,p-s],[-(q+t),p+s]);
  return CH(`Résous (${PL([p,q])})² − (${PL([s,t])})² = 0`,mcq(r,ans,[SETF([q-t,p-s],[q+t,p+s]),SETF([t-q,p-s]),SETF([-(q+t),p+s],[t+q,p-s])]),ans,`On reconnaît a² − b², qui se factorise en (a − b)(a + b). On obtient [(${PL([p,q])}) − (${PL([s,t])})][(${PL([p,q])}) + (${PL([s,t])})] = 0, soit (${PL([p-s,q-t])})(${PL([p+s,q+t])}) = 0. Premier facteur : x = ${fxs(t-q,p-s)}${SMP(t-q,p-s)}. Second facteur : x = ${fxs(-(q+t),p+s)}${SMP(-(q+t),p+s)}.`)}},
 {id:'ineq',t:'Inéquations',g(r,L){
  const OPS=['<','≤','>','≥'];
  if(L<=2){const a=L===1?ri(r,2,9):-ri(r,2,9),b=nz(r,-15,15),c=nz(r,-15,15),k=ri(r,0,3),op=OPS[k],v=FT(c-b,a),flip=a<0,up=(k>=2)!==flip,cl=k%2===1,ans=ivDir(v,up,cl);
   return CH(`Résous ${PL([a,b])} ${op} ${n2s(c)}`,mcq(r,ans,[ivDir(v,!up,cl),ivDir(v,up,!cl),ivDir(FT(c+b,a),up,cl),ivDir(FT(a,c-b),up,cl)]),ans,`On soustrait ${PR(b)} des deux côtés : ${n2s(a)}x ${op} ${n2s(c-b)}. On divise par ${PR(a)}${flip?` : c'est un nombre négatif, donc on change le sens de l'inégalité`:''}. On obtient x ${flip?OPS[(k+2)%4]:op} ${v}, soit ${ans}.`)}
  if(L===3){let a,c;do{a=nz(r,-8,8);c=nz(r,-8,8)}while(a===c);const b=nz(r,-12,12),d=nz(r,-12,12),k=ri(r,0,3),op=OPS[k],A=a-c,v=FT(d-b,A),flip=A<0,up=(k>=2)!==flip,cl=k%2===1,ans=ivDir(v,up,cl);
   return CH(`Résous ${PL([a,b])} ${op} ${PL([c,d])}`,mcq(r,ans,[ivDir(v,!up,cl),ivDir(v,up,!cl),ivDir(FT(b-d,A),up,cl)]),ans,`On regroupe : ${n2s(a)}x − ${PR(c)}x ${op} ${n2s(d)} − ${PR(b)}, soit ${n2s(A)}x ${op} ${n2s(d-b)}. On divise par ${PR(A)}${flip?`, négatif : le sens change`:''}. Donc x ${flip?OPS[(k+2)%4]:op} ${v}, soit ${ans}.`)}
  let p,q;do{p=nz(r,-7,7);q=nz(r,-7,7)}while(p>=q);const k=ri(r,0,3),op=OPS[k],cl=k%2===1,inside=IV(n2s(p),n2s(q),cl,cl),outside=`${IV('−∞',n2s(p),false,cl)} ∪ ${IV(n2s(q),'+∞',cl,false)}`,ans=k<2?inside:outside;
  return CH(`Résous (x${PM(-p)})(x${PM(-q)}) ${op} 0`,mcq(r,ans,[k<2?outside:inside,IV(n2s(-q),n2s(-p),cl,cl),k<2?IV(n2s(p),n2s(q),!cl,!cl):`${IV('−∞',n2s(p),false,!cl)} ∪ ${IV(n2s(q),'+∞',!cl,false)}`]),ans,`Tableau de signes : x${PM(-p)} s'annule en ${n2s(p)} et x${PM(-q)} s'annule en ${n2s(q)}. Le produit est positif à l'extérieur de ${n2s(p)} et ${n2s(q)}, et négatif entre les deux. On veut un produit ${k<2?'négatif':'positif'}${cl?' ou nul':''}, donc ${ans}.`)}}
];
SKL.fonctions2=[
 {id:'image',t:'Images',g(r,L){
  if(L===1){const C=mkCurve(r),x=ri(r,-4,4);return Q(`Voici la courbe C d'une fonction f définie sur [−4 ; 4]. Lis graphiquement l'image de ${n2s(x)} par f.`,C.ys[x+4],`On part de ${n2s(x)} sur l'axe des abscisses, on va verticalement jusqu'à la courbe, puis on lit l'ordonnée du point. Donc f(${n2s(x)}) = ${n2s(C.ys[x+4])}.`,{visual:fSvg(C.ys)})}
  if(L===2){const a=nz(r,-4,4),b=nz(r,-8,8),c=nz(r,-9,9),x=nz(r,-5,5),v=a*x*x+b*x+c;return Q(`f(x) = ${PL([a,b,c])}. Calcule f(${n2s(x)}).`,v,`On remplace x par ${PR(x)} : f(${n2s(x)}) = ${n2s(a)} × ${PR(x)}² ${b<0?'−':'+'} ${Math.abs(b)} × ${PR(x)} ${c<0?'−':'+'} ${Math.abs(c)} = ${n2s(a*x*x)} ${b*x<0?'−':'+'} ${Math.abs(b*x)} ${c<0?'−':'+'} ${Math.abs(c)} = ${n2s(v)}.`)}
  if(L===3){const a=nz(r,-3,3),b=nz(r,-6,6),p=nz(r,-3,3),q=pick(r,[2,3]),n=a*p*p+b*p*q,D=q*q;return FQ(`f(x) = ${PL([a,b,0])}. Calcule f(${FT(p,q)}).`,[n,D],`f(${FT(p,q)}) = ${n2s(a)} × ${fr(p*p,D)} ${b<0?'−':'+'} ${Math.abs(b)} × ${fxs(p,q)} = ${fxs(a*p*p,D)} ${b*p<0?'−':'+'} ${fr(Math.abs(b*p)*q,D)} = ${fxs(n,D)}${SMP(n,D)}.`)}
  let a,b,c,d,x;do{a=nz(r,-5,5);b=nz(r,-6,6);c=nz(r,-3,3);d=nz(r,-6,6);x=nz(r,-4,4)}while(c*x+d===0||a*d===b*c);const n=a*x+b,D=c*x+d;
  return FQ(`f(x) = ${fr(PL([a,b]),PL([c,d]))}. Calcule f(${n2s(x)}).`,[n,D],`En haut : ${n2s(a)} × ${PR(x)} ${b<0?'−':'+'} ${Math.abs(b)} = ${n2s(n)}. En bas : ${n2s(c)} × ${PR(x)} ${d<0?'−':'+'} ${Math.abs(d)} = ${n2s(D)}. Donc f(${n2s(x)}) = ${fxs(n,D)}${SMP(n,D)}.`)}},
 {id:'antec',t:'Antécédents',g(r,L){
  if(L<=2){const C=mkCurve(r),mn=Math.min(...C.ys),mx=Math.max(...C.ys),h=L===1?ri(r,mn,mx):ri(r,mn-1,mx+1),k=nSol(C.ys,h),G=FSC(r,L),H=h*G.sy;
   return Q(L===1?`Voici la courbe C d'une fonction f définie sur [−4 ; 4]. Combien le nombre ${n2s(h)} a-t-il d'antécédents par f ?`:`Voici la courbe C d'une fonction f définie sur ${FDOM(G)}. Combien de solutions l'équation f(x) = ${n2s(H)} a-t-elle ?`,k,`${FGR(G)} On trace la droite horizontale à la hauteur ${n2s(H)}. On compte ses points d'intersection avec la courbe : il y en a ${k}. ${k?`Les solutions sont les abscisses de ces points.`:`La courbe ne monte jamais jusqu'à cette hauteur.`}`,{visual:fSvg(C.ys,L===1?{h}:G)})}
  if(L===3){const a=nz(r,-7,7),b=nz(r,-9,9),k=nz(r,-12,12);return FQ(`f(x) = ${PL([a,b])}. Quel est l'antécédent de ${n2s(k)} par f ?`,[k-b,a],`On résout f(x) = ${n2s(k)} : ${PL([a,b])} = ${n2s(k)}. Donc ${n2s(a)}x = ${n2s(k-b)}, puis x = ${fxs(k-b,a)}${SMP(k-b,a)}.`)}
  const p=nz(r,-9,9),t=ri(r,0,3),m=t===0?-ri(r,1,9):t===1?0:ri(r,1,8)**2,k=m+p,ans=m<0?SET():m===0?SET('0'):SET(n2s(-Math.sqrt(m)),String(Math.sqrt(m)));
  return CH(`f(x) = x²${PM(p)}. Quels sont les antécédents de ${n2s(k)} par f ?`,mcq(r,ans,[m>0?SET(String(Math.sqrt(m))):SET(`${Math.abs(m)||1}`),m>0?SET(n2s(-(m+2*p)),String(m+2*p)):SET('0','1'),SET(String(k*k+p)),SET(n2s(-k),n2s(k))]),ans,`On résout x²${PM(p)} = ${n2s(k)}, soit x² = ${n2s(m)}. ${m<0?'Un carré n\'est jamais négatif : aucun antécédent.':m===0?'Seul 0 a pour carré 0.':`Deux solutions : x = √${m} = ${Math.sqrt(m)} et x = ${M}√${m} = ${n2s(-Math.sqrt(m))}.`}`)}},
 {id:'var',t:'Variations et extremums',g(r,L){
  const C=mkCurve(r),{ys,t1,t2,d}=C,G=L===2||L===3?FSC(r,L):{sx:1,sy:1},vis={visual:fSvg(ys,G)};
  if(L===1){const up=d<0,ans=IV(n2s(t1),n2s(t2),true,true);return CH(`Voici la courbe C d'une fonction f définie sur [−4 ; 4]. Sur quel intervalle f est-elle ${up?'croissante':'décroissante'} ?`,shuf(r,[ans,IV('−4',n2s(t1),true,true),IV(n2s(t2),'4',true,true),IV('−4',n2s(t2),true,true)]),ans,`Entre les abscisses ${n2s(t1)} et ${n2s(t2)}, la courbe ${up?'monte':'descend'} quand on va vers la droite : f est ${up?'croissante':'décroissante'} sur ${ans}.`,vis)}
  if(L===2){const mx=Math.max(...ys),xm=ys.indexOf(mx)-4;return Q(`Voici la courbe C d'une fonction f définie sur ${FDOM(G)}. Quel est le maximum de f sur ${FDOM(G)} ?`,mx*G.sy,`${FGR(G)} Le point le plus haut de la courbe a pour ordonnée ${n2s(mx*G.sy)}, atteint en x = ${n2s(xm*G.sx)}. Le maximum de f est ${n2s(mx*G.sy)}.`,vis)}
  if(L===3){const a=ri(r,-4,0),b=ri(r,a+2,4),sl=ys.slice(a+4,b+5),mn=Math.min(...sl);return Q(`Voici la courbe C d'une fonction f définie sur ${FDOM(G)}. Quel est le minimum de f sur l'intervalle [${n2s(a*G.sx)} ; ${n2s(b*G.sx)}] ?`,mn*G.sy,`${FGR(G)} On ne regarde que la partie de la courbe entre x = ${n2s(a*G.sx)} et x = ${n2s(b*G.sx)}. Le point le plus bas de cette partie a pour ordonnée ${n2s(mn*G.sy)}.`,vis)}
  const up=d<0,[a,b]=shuf(r,['−0,5','0,5']),lt=(a==='−0,5')===up,ans=lt?`f(${a}) < f(${b})`:`f(${a}) > f(${b})`;
  return CH(`Voici la courbe C d'une fonction f définie sur [−4 ; 4]. Compare f(${a}) et f(${b}) sans lire leurs valeurs.`,[`f(${a}) < f(${b})`,`f(${a}) > f(${b})`,`f(${a}) = f(${b})`],ans,`−0,5 et 0,5 sont tous les deux dans [${n2s(t1)} ; ${n2s(t2)}], où f est ${up?'croissante':'décroissante'}. Comme −0,5 < 0,5, on a f(−0,5) ${up?'<':'>'} f(0,5). Donc ${ans}.`,vis)}}
];
SKL.reference2=[
 {id:'carre',t:'Fonction carré',g(r,L){
  if(L===1){const t=ri(r,0,3);
   if(t===0){const a=ri(r,1,12),ans=SET(n2s(-a),String(a));return CH(`Résous x² = ${a*a}`,mcq(r,ans,[SET(String(a)),SET(String(a*a/2)),SET()]),ans,`Deux nombres ont pour carré ${a*a} : ${a} et ${M}${a}.`)}
   if(t===1){const k=pick(r,[2,3,5,6,7,10]),ans=SET(`${M}√${k}`,`√${k}`);return CH(`Résous x² = ${k}`,mcq(r,ans,[SET(`√${k}`),SET(n2s(-k*k),String(k*k)),SET()]),ans,`${k} n'est pas un carré parfait, mais il est positif. Les solutions sont √${k} et ${M}√${k}.`)}
   const k=ri(r,1,20);return CH(`Résous x² = ${M}${k}`,mcq(r,SET(),[SET(`${M}√${k}`,`√${k}`),SET(n2s(-k)),SET('0')]),SET(),`Un carré est toujours positif ou nul : x² = ${M}${k} n'a aucune solution.`)}
  if(L===2){const a=ri(r,1,9),k=ri(r,0,3),op=['<','≤','>','≥'][k],cl=k%2===1,ins=IV(n2s(-a),String(a),cl,cl),out=`${IV('−∞',n2s(-a),false,cl)} ∪ ${IV(String(a),'+∞',cl,false)}`,ans=k<2?ins:out;
   return CH(`Résous x² ${op} ${a*a}`,mcq(r,ans,[k<2?out:ins,k<2?IV('−∞',String(a),false,cl):IV(String(a),'+∞',cl,false),k<2?IV('0',String(a),cl,cl):IV(String(a*a),'+∞',cl,false)]),ans,`x² = ${a*a} pour x = ${M}${a} et x = ${a}. Sur la parabole, x² est ${k<2?'plus petit':'plus grand'} que ${a*a} ${k<2?'entre':'à l\'extérieur de'} ${M}${a} et ${a}. Donc ${ans}.`)}
  if(L===3){const a=ri(r,1,6),b=a+ri(r,1,5),ans=IV(String(a*a),String(b*b),true,true);return CH(`On sait que ${M}${b} ≤ x ≤ ${M}${a}. Dans quel intervalle se trouve x² ?`,mcq(r,ans,[IV(n2s(-b*b),n2s(-a*a),true,true),IV('0',String(b*b),true,true),IV(String(2*a),String(2*b),true,true)]),ans,`Sur ]−∞ ; 0], la fonction carré est décroissante : elle inverse l'ordre. (${M}${b})² = ${b*b} et (${M}${a})² = ${a*a}. Donc ${a*a} ≤ x² ≤ ${b*b}.`)}
  let a,b;do{a=ri(r,1,7);b=ri(r,1,7)}while(a===b);const m=Math.max(a,b)**2,ans=IV('0',String(m),true,true);
  return CH(`On sait que ${M}${a} ≤ x ≤ ${b}. Dans quel intervalle se trouve x² ?`,mcq(r,ans,[IV(String(a*a),String(b*b),true,true),IV(String(Math.min(a,b)**2),String(m),true,true),IV(n2s(-a*a),String(b*b),true,true)]),ans,`Attention, 0 est dans l'intervalle : le plus petit carré est celui de 0, qui vaut 0. Le plus grand carré est atteint au bord le plus loin de 0 : ${Math.max(a,b)}² = ${m}. Donc 0 ≤ x² ≤ ${m}.`)}},
 {id:'inv',t:'Fonction inverse',g(r,L){
  if(L===1){let a,b;do{a=nz(r,-9,9);b=ri(r,2,9)}while(gcd(a,b)!==1);return FQ(`Quelle est l'image de ${fxs(a,b)} par la fonction inverse ?`,[b,a],`L'inverse de ${fxs(a,b)} est ${fxs(b,a)}${SMP(b,a)}, car leur produit vaut 1.`)}
  if(L===2){const a=ri(r,1,6),b=a+ri(r,1,6),ans=IV(FT(1,b),FT(1,a),true,true);return CH(`On sait que ${a} ≤ x ≤ ${b}. Dans quel intervalle se trouve ${fr(1,'x')} ?`,mcq(r,ans,[IV(FT(1,a),FT(1,b),true,true),IV(String(a),String(b),true,true),IV(n2s(-b),n2s(-a),true,true)]),ans,`Sur ]0 ; +∞[, la fonction inverse est décroissante : elle inverse l'ordre. ${fr(1,a)} et ${fr(1,b)} échangent leurs places. Donc ${fr(1,b)} ≤ ${fr(1,'x')} ≤ ${fr(1,a)}.`)}
  if(L===3){const k=nz(r,-9,9),m=ri(r,1,9);return FQ(`Résous ${fr(1,'x')} = ${fxs(k,m)}`,[m,k],`x est l'inverse de ${fxs(k,m)} : x = ${fxs(m,k)}${SMP(m,k)}.`)}
  const a=ri(r,1,6),b=a+ri(r,1,6),ans=IV(FT(-1,a),FT(-1,b),true,true);return CH(`On sait que ${M}${b} ≤ x ≤ ${M}${a}. Dans quel intervalle se trouve ${fr(1,'x')} ?`,mcq(r,ans,[IV(FT(-1,b),FT(-1,a),true,true),IV(FT(1,b),FT(1,a),true,true),IV(String(a),String(b),true,true)]),ans,`Sur ]−∞ ; 0[, la fonction inverse est aussi décroissante. 1/(${M}${b}) = ${FT(-1,b)} et 1/(${M}${a}) = ${FT(-1,a)}. L'ordre s'inverse : ${FT(-1,a)} ≤ 1/x ≤ ${FT(-1,b)}.`)}},
 {id:'affine',t:'Fonctions affines',g(r,L){
  if(L<=2){let x1,x2,y1,y2;do{x1=ri(r,-6,6);x2=ri(r,-6,6);y1=ri(r,-9,9);y2=ri(r,-9,9)}while(x1===x2||(L===1?(y2-y1)%(x2-x1)!==0:(y2-y1)%(x2-x1)===0));
   const t=`f est une fonction affine avec f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}. Quel est son coefficient directeur a ?`,ex=`Formule : <i>a</i> = ${fr('f(x₂) − f(x₁)','x₂ − x₁')} = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fxs(y2-y1,x2-x1)}${SMP(y2-y1,x2-x1)}.`;
   return L===1?Q(t,(y2-y1)/(x2-x1),ex):FQ(t,[y2-y1,x2-x1],ex)}
  if(L===3){let x1,x2,y1,y2;do{x1=ri(r,-6,6);x2=ri(r,-6,6);y1=ri(r,-9,9);y2=ri(r,-9,9)}while(x1===x2||y1===y2);const A=y2-y1,B=x2-x1,n=y1*B-A*x1;
   return FQ(`f est une fonction affine avec f(${n2s(x1)}) = ${n2s(y1)} et f(${n2s(x2)}) = ${n2s(y2)}. On écrit f(x) = ax + b. Que vaut b ?`,[n,B],`Coefficient : <i>a</i> = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fxs(A,B)}${SMP(A,B)}. Ordonnée à l'origine : <i>b</i> = ${n2s(y1)} − <i>a</i> × ${PR(x1)} = ${fxs(n,B)}${SMP(n,B)}.`)}
  const a=nz(r,-7,7),b=nz(r,-12,12),pos=r()<.5,v=FT(-b,a),up=(a>0)===pos,ans=ivDir(v,up,false);
  return CH(`f(x) = ${PL([a,b])}. Pour quelles valeurs de x a-t-on f(x) ${pos?'>':'<'} 0 ?`,mcq(r,ans,[ivDir(v,!up,false),ivDir(FT(b,a),up,false),ivDir(FT(-a,b),up,false)]),ans,`Racine : x = ${fxs(-b,a)}${SMP(-b,a)}. Le coefficient directeur ${n2s(a)} est ${a>0?'positif : f est croissante, elle est négative puis positive':'négatif : f est décroissante, elle est positive puis négative'}. Donc f(x) ${pos?'>':'<'} 0 sur ${ans}.`)}}
];
SKL.vecteurs2=[
 {id:'lire',t:'Coordonnées d\'un vecteur',g(r,L){
  if(L<=2){let A,B;do{A=[ri(r,1,9),ri(r,1,6)];B=[ri(r,1,9),ri(r,1,6)]}while(A[0]===B[0]||A[1]===B[1]);const dx=B[0]-A[0],dy=B[1]-A[1],ax=L===1?'x':'y',v=L===1?dx:dy;
   return Q(`Un carreau vaut 1. Le vecteur u va de A à B. Lis ${L===1?'son abscisse x':'son ordonnée y'} : u (x ; y).`,v,`De A à B, on se déplace de ${Math.abs(dx)} carreau${Math.abs(dx)>1?'x':''} vers la ${dx>0?'droite':'gauche'} et de ${Math.abs(dy)} carreau${Math.abs(dy)>1?'x':''} vers le ${dy>0?'haut':'bas'}. Donc x = ${n2s(dx)} et y = ${n2s(dy)}.`,{visual:vSvg(A,B)})}
  const A=[nz(r,-8,8),nz(r,-8,8)],B=[nz(r,-8,8),nz(r,-8,8)],C=[nz(r,-8,8),nz(r,-8,8)],i=ri(r,0,1),nm=['x','y'][i];
  if(L===3)return Q(`A(${n2s(A[0])} ; ${n2s(A[1])}) et B(${n2s(B[0])} ; ${n2s(B[1])}). Quelle est ${i?'l\'ordonnée':'l\'abscisse'} du vecteur AB ?`,B[i]-A[i],`On fait « arrivée moins départ » : ${nm}<sub>B</sub> − ${nm}<sub>A</sub> = ${n2s(B[i])} − ${PR(A[i])} = ${n2s(B[i]-A[i])}.`);
  const D=A[i]+C[i]-B[i];return Q(`A(${n2s(A[0])} ; ${n2s(A[1])}), B(${n2s(B[0])} ; ${n2s(B[1])}) et C(${n2s(C[0])} ; ${n2s(C[1])}). ABCD est un parallélogramme. Quelle est ${i?'l\'ordonnée':'l\'abscisse'} de D ?`,D,`ABCD est un parallélogramme si et seulement si les vecteurs AB et DC sont égaux. On en déduit D = A + C − B. Calcul : ${nm}<sub>D</sub> = ${n2s(A[i])} + ${PR(C[i])} − ${PR(B[i])} = ${n2s(D)}.`)}},
 {id:'calc',t:'Somme et produit par un réel',g(r,L){
  const u=[nz(r,-7,7),nz(r,-7,7)],v=[nz(r,-7,7),nz(r,-7,7)],i=ri(r,0,1),nm=i?'l\'ordonnée':'l\'abscisse',U=`u (${n2s(u[0])} ; ${n2s(u[1])}) et v (${n2s(v[0])} ; ${n2s(v[1])})`;
  if(L===1)return Q(`${U}. Quelle est ${nm} de u + v ?`,u[i]+v[i],`On additionne coordonnée par coordonnée : ${n2s(u[i])} + ${PR(v[i])} = ${n2s(u[i]+v[i])}.`);
  if(L===2){const k=nz(r,-4,4),m=ri(r,2,4);return Q(`${U}. Quelle est ${nm} de ${n2s(k)}u − ${m}v ?`,k*u[i]-m*v[i],`${n2s(k)} × ${PR(u[i])} − ${m} × ${PR(v[i])} = ${n2s(k*u[i])} − ${PR(m*v[i])} = ${n2s(k*u[i]-m*v[i])}.`)}
  if(L===3)return Q(`${U}. On cherche w tel que u + w = v. Quelle est ${nm} de w ?`,v[i]-u[i],`On isole w : w = v − u. Calcul : ${n2s(v[i])} − ${PR(u[i])} = ${n2s(v[i]-u[i])}.`);
  return FQ(`${U}. On cherche w tel que u + 2w = v. Quelle est ${nm} de w ?`,[v[i]-u[i],2],`On isole w : 2w = v − u, donc w = ${fr(1,2)}(v − u). Calcul : ${fr(`${n2s(v[i])} − ${PR(u[i])}`,2)} = ${fxs(v[i]-u[i],2)}${SMP(v[i]-u[i],2)}.`)}},
 {id:'colin',t:'Colinéarité',g(r,L){
  if(L<=2){const ok=r()<.5,q=L===1?1:pick(r,[2,3]),u=[nz(r,-4,4)*q,nz(r,-4,4)*q],p=nz(r,-3,3),v=[u[0]*p/q,u[1]*p/q];if(!ok)v[ri(r,0,1)]+=pick(r,[-1,1]);const det=u[0]*v[1]-u[1]*v[0];
   return YN(`u (${n2s(u[0])} ; ${n2s(u[1])}) et v (${NT(v[0])} ; ${NT(v[1])}). Ces vecteurs sont-ils colinéaires ?`,det===0,`On calcule le déterminant xy′ − x′y : ${n2s(u[0])} × ${PR(v[1])} − ${PR(v[0])} × ${PR(u[1])} = ${NT(u[0]*v[1])} − ${PR(rd(v[0]*u[1]))} = ${NT(det)}. ${det===0?'Il est nul : les vecteurs sont colinéaires.':'Il n\'est pas nul : les vecteurs ne sont pas colinéaires.'}`)}
  if(L===3){const a=nz(r,-6,6),b=nz(r,-6,6),c=nz(r,-6,6);return FQ(`u (m ; ${n2s(a)}) et v (${n2s(b)} ; ${n2s(c)}). Pour quelle valeur de m ces vecteurs sont-ils colinéaires ?`,[a*b,c],`Colinéaires si le déterminant est nul : m × ${PR(c)} − ${PR(b)} × ${PR(a)} = 0. Donc ${n2s(c)}m = ${n2s(a*b)}, puis m = ${fxs(a*b,c)}${SMP(a*b,c)}.`)}
  const A=[nz(r,-6,6),nz(r,-6,6)],w=[nz(r,-3,3),nz(r,-3,3)],k=nz(r,-3,3),ok=r()<.5,B=[A[0]+w[0],A[1]+w[1]],C=[A[0]+k*w[0]+(ok?0:pick(r,[-1,1])),A[1]+k*w[1]],ab=[B[0]-A[0],B[1]-A[1]],ac=[C[0]-A[0],C[1]-A[1]],det=ab[0]*ac[1]-ab[1]*ac[0];
  return YN(`A(${n2s(A[0])} ; ${n2s(A[1])}), B(${n2s(B[0])} ; ${n2s(B[1])}) et C(${n2s(C[0])} ; ${n2s(C[1])}). Ces points sont-ils alignés ?`,det===0,`On compare les vecteurs AB (${n2s(ab[0])} ; ${n2s(ab[1])}) et AC (${n2s(ac[0])} ; ${n2s(ac[1])}). Déterminant : ${n2s(ab[0])} × ${PR(ac[1])} − ${PR(ac[0])} × ${PR(ab[1])} = ${n2s(det)}. ${det===0?'Il est nul : AB et AC sont colinéaires, les points sont alignés.':'Il n\'est pas nul : les points ne sont pas alignés.'}`)}}
];
const TRIP=[[3,4,5],[6,8,10],[5,12,13],[8,6,10],[4,3,5],[12,5,13],[9,12,15],[8,15,17]];
SKL.droites2=[
 {id:'milieu',t:'Milieu et distance',g(r,L){
  const A=[ri(r,-9,9),ri(r,-9,9)],B=[ri(r,-9,9),ri(r,-9,9)],i=ri(r,0,1),nm=['x','y'][i],P=p=>`(${n2s(p[0])} ; ${n2s(p[1])})`;
  if(L===1)return Q(`A${P(A)} et B${P(B)}. Quelle est ${i?'l\'ordonnée':'l\'abscisse'} du milieu I de [AB] ?`,(A[i]+B[i])/2,`On fait la moyenne : ${nm}<sub>I</sub> = ${fr(`${n2s(A[i])} + ${PR(B[i])}`,2)} = ${fr(n2s(A[i]+B[i]),2)} = ${NT((A[i]+B[i])/2)}.`);
  if(L===2)return Q(`I${P(A)} est le milieu de [MN], avec M${P(B)}. Quelle est ${i?'l\'ordonnée':'l\'abscisse'} de N ?`,2*A[i]-B[i],`I est le milieu : ${nm}<sub>I</sub> = ${fr(`${nm}<sub>M</sub> + ${nm}<sub>N</sub>`,2)}, donc ${nm}<sub>N</sub> = 2${nm}<sub>I</sub> − ${nm}<sub>M</sub>. Calcul : ${nm}<sub>N</sub> = 2 × ${PR(A[i])} − ${PR(B[i])} = ${n2s(2*A[i]-B[i])}.`);
  if(L===3){const [p,q,h]=pick(r,TRIP),C=[A[0]+p*pick(r,[-1,1]),A[1]+q*pick(r,[-1,1])];return Q(`A${P(A)} et B${P(C)}. Calcule la distance AB.`,h,`AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²). Écarts : ${n2s(C[0]-A[0])} et ${n2s(C[1]-A[1])}. AB = √(${p*p} + ${q*q}) = √${h*h} = ${h}.`)}
  const w=[nz(r,-3,3),nz(r,-3,3)],k=pick(r,[1,2]),ok=r()<.5,B2=[A[0]+w[0],A[1]+w[1]],C=[A[0]-k*w[1]+(ok?0:pick(r,[-1,1])),A[1]+k*w[0]],d2=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2,ab=d2(A,B2),ac=d2(A,C),bc=d2(B2,C),s=[ab,ac,bc].sort((x,y)=>x-y),rect=s[2]===s[0]+s[1];
  return YN(`A${P(A)}, B${P(B2)} et C${P(C)}. Le triangle ABC est-il rectangle ?`,rect,`On calcule les carrés des longueurs : AB² = ${ab}, AC² = ${ac} et BC² = ${bc}. Le plus grand vaut ${s[2]}, et ${s[0]} + ${s[1]} = ${s[0]+s[1]}. ${rect?'Égalité : d\'après la réciproque du théorème de Pythagore, ABC est rectangle.':'Pas d\'égalité : ABC n\'est pas rectangle.'}`)}},
 {id:'eqd',t:'Équations de droites',g(r,L){
  if(L===1){let x1,x2,m;do{x1=ri(r,-6,6);x2=ri(r,-6,6);m=nz(r,-5,5)}while(x1===x2);const y1=ri(r,-9,9),y2=y1+m*(x2-x1);return Q(`A(${n2s(x1)} ; ${n2s(y1)}) et B(${n2s(x2)} ; ${n2s(y2)}). Quel est le coefficient directeur m de la droite (AB) ?`,m,`m = ${fr('y<sub>B</sub> − y<sub>A</sub>','x<sub>B</sub> − x<sub>A</sub>')} = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fxs(y2-y1,x2-x1)} = ${n2s(m)}.`)}
  if(L===2){const m=nz(r,-6,6),x=nz(r,-6,6),y=ri(r,-12,12);return Q(`La droite d a pour coefficient directeur ${n2s(m)} et passe par A(${n2s(x)} ; ${n2s(y)}). Son équation est y = ${n2s(m)}x + p. Que vaut p ?`,y-m*x,`A est sur d, donc ses coordonnées vérifient l'équation : ${n2s(y)} = ${n2s(m)} × ${PR(x)} + p. Donc p = ${n2s(y)} − ${PR(m*x)} = ${n2s(y-m*x)}.`)}
  if(L===3){let x1,x2,y1,y2;do{x1=ri(r,-6,6);x2=ri(r,-6,6);y1=ri(r,-9,9);y2=ri(r,-9,9)}while(x1===x2||(y2-y1)%(x2-x1)===0);const A=y2-y1,B=x2-x1,n=y1*B-A*x1;
   return FQ(`A(${n2s(x1)} ; ${n2s(y1)}) et B(${n2s(x2)} ; ${n2s(y2)}). L'équation de (AB) est y = mx + p. Que vaut p ?`,[n,B],`D'abord m = ${fr(`${n2s(y2)} − ${PR(y1)}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fxs(A,B)}${SMP(A,B)}. A est sur la droite : p = ${n2s(y1)} − m × ${PR(x1)} = ${fxs(n,B)}${SMP(n,B)}.`)}
  const m=nz(r,-5,5),p=nz(r,-9,9),x=nz(r,-6,6),ok=r()<.5,y=m*x+p+(ok?0:pick(r,[-2,-1,1,2]));return YN(`Le point M(${n2s(x)} ; ${n2s(y)}) est-il sur la droite d'équation y = ${PL([m,p])} ?`,ok,`On remplace x par ${PR(x)} : ${n2s(m)} × ${PR(x)}${PM(p)} = ${n2s(m*x+p)}. ${ok?`On trouve bien ${n2s(y)} : M est sur la droite.`:`On trouve ${n2s(m*x+p)} et pas ${n2s(y)} : M n'est pas sur la droite.`}`)}},
 {id:'sys',t:'Systèmes d\'équations',g(r,L){
  const x=nz(r,-8,8),y=nz(r,-8,8);
  if(L===1){const S=x+y,D=x-y;return Q(`Résous le système : x + y = ${n2s(S)} et x − y = ${n2s(D)}. Que vaut x ?`,x,`On additionne les deux équations : 2x = ${n2s(S)} + ${PR(D)} = ${n2s(S+D)}. Donc x = ${n2s(S+D)} ÷ 2 = ${n2s(x)}.`)}
  if(L<=3){let a,b,d,e;do{a=nz(r,-5,5);b=nz(r,-5,5);d=nz(r,-5,5);e=nz(r,-5,5)}while(a*e-b*d===0);const c=a*x+b*y,f=d*x+e*y,ask=L===2?'x':'y';
   const ex=ask==='x'?`On élimine y : on multiplie la 1re équation par ${PR(e)} et la 2e par ${PR(b)}, puis on soustrait. On obtient ${n2s(a*e-b*d)}x = ${n2s(c*e-b*f)}, donc x = ${n2s(x)}.`:`On élimine x : on multiplie la 1re équation par ${PR(d)} et la 2e par ${PR(a)}, puis on soustrait. On obtient ${n2s(b*d-a*e)}y = ${n2s(c*d-a*f)}, donc y = ${n2s(y)}.`;
   return Q(`Résous le système : ${TM(a,'x',true)}${TM(b,'y')} = ${n2s(c)} et ${TM(d,'x',true)}${TM(e,'y')} = ${n2s(f)}. Que vaut ${ask} ?`,ask==='x'?x:y,ex+` Vérification : ${n2s(a)} × ${PR(x)} + ${PR(b)} × ${PR(y)} = ${n2s(c)}.`)}
  const pa=ri(r,6,14),pe=ri(r,3,pa-1),[a1,e1,a2,e2]=pick(r,[[3,2,2,3],[2,1,1,3],[4,3,2,5],[3,4,1,2]]),T1=a1*pa+e1*pe,T2=a2*pa+e2*pe;
  return Q(`Au cinéma, ${a1} places adultes et ${e1} places enfants coûtent ${T1} €. ${a2} places adultes et ${e2} places enfants coûtent ${T2} €. Combien coûte une place adulte (en €) ?`,pa,`On note a le prix adulte et e le prix enfant : ${a1}a + ${e1}e = ${T1} et ${a2}a + ${e2}e = ${T2}. On élimine e : (${a1} × ${e2} − ${a2} × ${e1})a = ${T1} × ${e2} − ${T2} × ${e1}, soit ${a1*e2-a2*e1}a = ${T1*e2-T2*e1}. Une place adulte coûte ${T1*e2-T2*e1} ÷ ${a1*e2-a2*e1} = ${pa} €.`)}}
];
SKL.evol2=[
 {id:'cm',t:'Coefficient multiplicateur',g(r,L){
  const t=pick(r,[2,5,8,10,12,15,20,25,30,40,50,60,75]),up=r()<.5,CM=rd(1+(up?t:-t)/100);
  if(L===1)return Q(`Un prix ${up?'augmente':'baisse'} de ${t} %. Par quel nombre est-il multiplié ?`,CM,`${up?'Augmenter':'Baisser'} de ${t} %, c'est multiplier par 1 ${up?'+':'−'} ${fr(t,100)}. Calcul : 1 ${up?'+':'−'} ${NT(t/100)} = ${NT(CM)}.`);
  if(L===2)return Q(`Une quantité est multipliée par ${NT(CM)}. Quel est le taux d'évolution (en %, positif ou négatif) ?`,up?t:-t,`Taux = (CM − 1) × 100 = (${NT(CM)} − 1) × 100 = ${n2s(up?t:-t)} %. C'est une ${up?'hausse':'baisse'}.`);
  const V0=pick(r,[20,40,60,80,120,150,200,250,360,480,500,1200]);
  if(L===3)return Q(`Un article coûte ${V0} €. Son prix ${up?'augmente':'baisse'} de ${t} %. Quel est son nouveau prix (en €) ?`,rd(V0*CM),`Coefficient multiplicateur : ${NT(CM)}. Nouveau prix : ${V0} × ${NT(CM)} = ${NT(V0*CM)} €.`);
  return Q(`Après ${up?'une hausse':'une baisse'} de ${t} %, un article coûte ${NT(V0*CM)} €. Quel était son prix avant (en €) ?`,V0,`Si P est le prix avant : P × ${NT(CM)} = ${NT(V0*CM)}. Donc P = ${NT(V0*CM)} ÷ ${NT(CM)} = ${V0} €.`)}},
 {id:'succ',t:'Évolutions successives et réciproques',g(r,L){
  if(L<=2){const t1=pick(r,[10,20,25,30,50]),t2=pick(r,[10,20,25,40,50]),s2=L===1?1:-1,c1=1+t1/100,c2=1+s2*t2/100,T=rd((c1*c2-1)*100);
   return Q(`Un prix augmente de ${t1} %, puis ${L===1?'augmente':'baisse'} de ${t2} %. Quel est le taux d'évolution global (en %) ?`,T,`On multiplie les coefficients : ${NT(c1)} × ${NT(c2)} = ${NT(c1*c2)}. Taux global : (${NT(c1*c2)} − 1) × 100 = ${NT(T)} %. Attention, les pourcentages ne s'additionnent pas`)}
  if(L===3&&r()<.5){const a=pick(r,[10,15,30,40,35,45,-10,-15,-30,-35,-40,8,12]),c=1+a/100,b=Math.round((1/c-1)*1000)/10;
   return Q(`Un prix ${a>0?'augmente':'baisse'} de ${Math.abs(a)} %. De quel pourcentage doit-il ${a>0?'baisser':'augmenter'} pour revenir à sa valeur de départ ? (arrondi au dixième)`,Math.abs(b),`Le coefficient de départ est ${NT(c)}. Le coefficient réciproque est 1 ÷ ${NT(c)} ≈ ${NT(Math.round(1/c*10000)/10000)}. Son taux : (${NT(Math.round(1/c*10000)/10000)} − 1) × 100 ≈ ${NT(b)} %, soit une ${b<0?'baisse':'hausse'} d'environ ${NT(Math.abs(b))} %.`)}
  if(L===3){const [a,b]=pick(r,[[25,-20],[-20,25],[100,-50],[-50,100],[150,-60],[-60,150],[60,-37.5],[400,-80],[300,-75],[-75,300],[-80,400],[900,-90],[-90,900],[60,-37.5],[-37.5,60]]),c=1+a/100;
   return Q(`Un prix ${a>0?'augmente':'baisse'} de ${NT(Math.abs(a))} %. De quel pourcentage doit-il ${a>0?'baisser':'augmenter'} pour revenir à sa valeur de départ ?`,Math.abs(b),`Le coefficient de départ est ${NT(c)}. Le coefficient réciproque est 1 ÷ ${NT(c)} = ${NT(1/c)}. Son taux : (${NT(1/c)} − 1) × 100 = ${NT(b)} %, soit une ${b<0?'baisse':'hausse'} de ${NT(Math.abs(b))} %.`)}
  const t=pick(r,[10,20,-10,-20,5,50]),n=pick(r,[2,3]),c=1+t/100,T=rd((c**n-1)*100);
  return Q(`Une population ${t>0?'augmente':'diminue'} de ${Math.abs(t)} % par an pendant ${n} ans. Quel est le taux d'évolution global (en %) ?`,T,`Coefficient sur ${n} ans : ${NT(c)}<sup>${n}</sup> = ${NT(c**n)}. Taux global : (${NT(c**n)} − 1) × 100 = ${NT(T)} %.`)}},
 {id:'prop',t:'Proportions',g(r,L){
  if(L===1){const p=pick(r,[10,15,20,25,30,35,40,45,60,75]),N=pick(r,[200,400,600,800,1200,1500]);return Q(`Un lycée compte ${N} élèves. ${p} % sont en seconde. Combien y a-t-il d'élèves de seconde ?`,N*p/100,`${p} % de ${N} : ${N} × ${NT(p/100)} = ${N*p/100}.`)}
  if(L===2){const p1=pick(r,[20,40,50,60,80]),p2=pick(r,[10,20,25,30,50]);return Q(`${p1} % des élèves d'un lycée sont des filles. Parmi elles, ${p2} % font de la natation. Quelle proportion des élèves du lycée sont des filles qui font de la natation (en %) ?`,p1*p2/100,`Proportion de proportion : on multiplie. ${NT(p1/100)} × ${NT(p2/100)} = ${NT(p1*p2/10000)}, soit ${NT(p1*p2/100)} %.`)}
  if(L===3){const N=pick(r,[20,25,40,50,80,200,250,400]),p=pick(r,[5,10,15,20,25,30,40,60,75,80]),n=N*p/100;if(!Number.isInteger(n))return Q(`Dans une classe de 20 élèves, 5 sont internes. Quelle proportion (en %) ?`,25,`5 ÷ 20 = 0,25, soit 25 %.`);
   return Q(`Sur ${N} personnes interrogées, ${n} ont répondu oui. Quelle proportion (en %) ?`,p,`Proportion : ${n} ÷ ${N} = ${NT(p/100)}, soit ${p} %.`)}
  const p=pick(r,[5,10,20,25,40,50,75]),N=pick(r,[40,80,120,200,400,600]),n=N*p/100;return Q(`${n} élèves ont choisi la spécialité maths, soit ${p} % des élèves de première. Combien y a-t-il d'élèves de première ?`,N,`Si N est le nombre total d'élèves : N × ${NT(p/100)} = ${n}. Donc N = ${n} ÷ ${NT(p/100)} = ${N}.`)}}
];
SKL.stats2=[
 {id:'moy',t:'Moyenne',g(r,L){
  if(L===1){let v;do{v=Array.from({length:5},()=>ri(r,2,20))}while(v.reduce((s,x)=>s+x,0)%5);const S=v.reduce((s,x)=>s+x,0);return Q(`Notes : ${v.join(' ; ')}. Calcule la moyenne.`,S/5,`On additionne puis on divise par l'effectif : (${v.join(' + ')}) ÷ 5 = ${S} ÷ 5 = ${S/5}.`)}
  if(L===2){const vals=shuf(r,[8,9,10,11,12,13,14,15,16]).slice(0,4).sort((a,b)=>a-b),N=pick(r,[10,20,25]);let e;do{e=vals.map(()=>ri(r,1,N-3))}while(e.reduce((s,x)=>s+x,0)!==N);const S=vals.reduce((s,x,i)=>s+x*e[i],0);
   return Q(`Voici les notes d'un groupe. Calcule la moyenne.${tbl([['Note',...vals],['Effectif',...e]])}`,rd(S/N),`Moyenne pondérée : (${vals.map((x,i)=>`${x} × ${e[i]}`).join(' + ')}) ÷ ${N} = ${S} ÷ ${N} = ${NT(S/N)}.`)}
  if(L===3){const v=Array.from({length:4},()=>ri(r,6,18)),S=v.reduce((s,x)=>s+x,0);let m=ri(r,10,15),x=5*m-S;if(x<0||x>20){m=Math.round((S+12)/5);x=5*m-S}
   return Q(`Léo a eu ${v.join(' ; ')}. Quelle note doit-il avoir au 5e contrôle pour avoir ${m} de moyenne ?`,x,`Il faut un total de 5 × ${m} = ${5*m}. Il a déjà ${v.join(' + ')} = ${S}. Il lui faut ${5*m} − ${S} = ${x}.`)}
  const n1=pick(r,[10,15,20,25]),n2=pick(r,[5,10,15,20]),m1=ri(r,8,15),m2=ri(r,8,15),T=n1*m1+n2*m2,N=n1+n2;
  return Q(`Un groupe de ${n1} élèves a ${m1} de moyenne. Un autre groupe de ${n2} élèves a ${m2} de moyenne. Quelle est la moyenne de l'ensemble (arrondie au centième) ?`,Math.round(T/N*100)/100,`Attention, on ne fait pas la moyenne des moyennes. Total des notes : ${n1} × ${m1} + ${n2} × ${m2} = ${T}. Moyenne : ${T} ÷ ${N} ≈ ${NT(Math.round(T/N*100)/100)}.`)}},
 {id:'med',t:'Médiane et quartiles',g(r,L){
  const n=L===1?pick(r,[7,9]):L===2?pick(r,[8,10]):pick(r,[8,9,10,11,12]),v=Array.from({length:n},()=>ri(r,1,30)),s=v.slice().sort((a,b)=>a-b);
  if(L<=2){const md=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;return Q(`Série : ${v.join(' ; ')}. Quelle est la médiane ?`,md,`On range dans l'ordre : ${s.join(' ; ')}. ${n%2?`Il y a ${n} valeurs : la médiane est la ${(n+1)/2}e, soit ${md}.`:`Il y a ${n} valeurs : la médiane est entre la ${n/2}e et la ${n/2+1}e. Calcul : (${s[n/2-1]} + ${s[n/2]}) ÷ 2 = ${NT(md)}.`}`)}
  const k1=Math.ceil(n/4),k3=Math.ceil(3*n/4),q1=s[k1-1],q3=s[k3-1];
  if(L===3)return Q(`Série : ${v.join(' ; ')}. Quel est le premier quartile Q₁ ?`,q1,`On range : ${s.join(' ; ')}. ${n} ÷ 4 = ${NT(n/4)}, on arrondit à l'entier supérieur : ${k1}. Q₁ est la ${k1}e valeur, soit ${q1}.`);
  return Q(`Série : ${v.join(' ; ')}. Calcule l'écart interquartile Q₃ − Q₁.`,q3-q1,`On range : ${s.join(' ; ')}. Q₁ est la ${k1}e valeur (${q1}) et Q₃ est la ${k3}e valeur (${q3}), car 3 × ${n} ÷ 4 = ${NT(3*n/4)}. Écart interquartile : ${q3} − ${q1} = ${q3-q1}.`)}},
 {id:'transf',t:'Effet d\'un changement sur une série',g(r,L){
  const m=ri(r,8,15)+pick(r,[0,.5]),k=ri(r,2,5);
  if(L===1)return Q(`Une série a pour moyenne ${NT(m)}. On ajoute ${k} à toutes les valeurs. Quelle est la nouvelle moyenne ?`,m+k,`Si on ajoute ${k} à chaque valeur, la moyenne augmente aussi de ${k} : ${NT(m)} + ${k} = ${NT(m+k)}.`);
  if(L===2)return Q(`Une série a pour moyenne ${NT(m)}. On multiplie toutes les valeurs par ${k}. Quelle est la nouvelle moyenne ?`,m*k,`La moyenne est multipliée par ${k} : ${NT(m)} × ${k} = ${NT(m*k)}.`);
  if(L===3){const v=Array.from({length:8},()=>ri(r,1,40));return Q(`Série : ${v.join(' ; ')}. Quelle est l'étendue ?`,Math.max(...v)-Math.min(...v),`Étendue = plus grande valeur − plus petite valeur = ${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v)-Math.min(...v)}.`)}
  const add=r()<.5,ans=add?'Il ne change pas':`Il est multiplié par ${k}`;return CH(`On ${add?`ajoute ${k} à`:`multiplie par ${k}`} toutes les valeurs d'une série. Que devient l'écart-type ?`,[`Il ne change pas`,`Il augmente de ${k}`,`Il est multiplié par ${k}`,`Il est multiplié par ${k*k}`],ans,add?`L'écart-type mesure la dispersion autour de la moyenne. Si on décale toutes les valeurs de ${k}, elles restent aussi écartées les unes des autres : il ne change pas.`:`Si on multiplie toutes les valeurs par ${k}, les écarts à la moyenne sont aussi multipliés par ${k} : l'écart-type est multiplié par ${k}.`)}}
];
SKL.probas2=[
 {id:'p',t:'Calculer avec les probabilités',g(r,L){
  const pA=ri(r,20,70)/100,pB=ri(r,15,60)/100,pI=ri(r,5,Math.round(Math.min(pA,pB)*100)-2)/100,pU=rd(pA+pB-pI);
  if(L===1)return Q(`P(A) = ${NT(pA)}. Calcule P(${OV('A')}).`,rd(1-pA),`L'événement contraire : P(${OV('A')}) = 1 − P(A) = 1 − ${NT(pA)} = ${NT(1-pA)}.`);
  if(L===2)return Q(`P(A) = ${NT(pA)}, P(B) = ${NT(pB)} et P(A ∩ B) = ${NT(pI)}. Calcule P(A ∪ B).`,pU,`P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${NT(pA)} + ${NT(pB)} − ${NT(pI)} = ${NT(pU)}.`);
  if(L===3)return Q(`P(A) = ${NT(pA)}, P(B) = ${NT(pB)} et P(A ∪ B) = ${NT(pU)}. Calcule P(A ∩ B).`,pI,`On part de P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Donc P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${NT(pA)} + ${NT(pB)} − ${NT(pU)} = ${NT(pI)}.`);
  return Q(`P(A) = ${NT(pA)}, P(B) = ${NT(pB)} et P(A ∩ B) = ${NT(pI)}. Calcule la probabilité que ni A ni B ne se réalise.`,rd(1-pU),`« Ni A ni B » est le contraire de A ∪ B. P(A ∪ B) = ${NT(pA)} + ${NT(pB)} − ${NT(pI)} = ${NT(pU)}. Donc la probabilité cherchée vaut 1 − ${NT(pU)} = ${NT(1-pU)}.`)}},
 {id:'tab',t:'Tableau à double entrée',g(r,L){
  const a=ri(r,5,40),b=ri(r,5,40),c=ri(r,5,40),d=ri(r,5,40),N=a+b+c+d,T=tbl([['','Demi-pensionnaire','Externe','Total'],['Fille',a,b,a+b],['Garçon',c,d,c+d],['Total',a+c,b+d,N]]),pre=`On choisit un élève au hasard. F : « c'est une fille », D : « il est demi-pensionnaire ».${T}`;
  if(L===1)return FQ(`${pre}Calcule P(F ∩ D).`,[a,N],`F ∩ D : les filles demi-pensionnaires. Il y en a ${a} sur ${N}. P(F ∩ D) = ${fr(a,N)}${SMP(a,N)}.`);
  if(L===2)return FQ(`${pre}Calcule P(F ∪ D).`,[a+b+c,N],`F ∪ D : les filles, plus les garçons demi-pensionnaires. Effectif : ${a+b} + ${c} = ${a+b+c}. P(F ∪ D) = ${fr(a+b+c,N)}${SMP(a+b+c,N)}.`);
  if(L===3)return FQ(`${pre}Calcule P(${OV('F')} ∩ D).`,[c,N],`${OV('F')} ∩ D : les garçons demi-pensionnaires. Il y en a ${c}. P = ${fr(c,N)}${SMP(c,N)}.`);
  return FQ(`${pre}Calcule P(F ∪ ${OV('D')}).`,[a+b+d,N],`F ∪ ${OV('D')} : les filles, plus les garçons externes. Effectif : ${a+b} + ${d} = ${a+b+d}. P = ${fr(a+b+d,N)}${SMP(a+b+d,N)}.`)}},
 {id:'des',t:'Lancers de dés',g(r,L){
  const ways=s=>{let k=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===s)k++;return k};
  const one=(txt,pr)=>{const f=[1,2,3,4,5,6].filter(pr);return FQ(`On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir ${txt} ?`,[f.length,6],`Issues favorables : ${f.join(', ')}. Il y en a ${f.length} sur 6. P = ${fr(f.length,6)}${SMP(f.length,6)}.`)};
  const two=(txt,pr,op='')=>{const o=[];for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(pr(i,j))o.push(`(${i} ; ${j})`);const n=o.length;return FQ(`On lance deux dés équilibrés${op}. Quelle est la probabilité ${txt} ?`,[n,36],`Il y a 6 × 6 = 36 issues équiprobables (dé 1 ; dé 2). ${n<=12?`Issues favorables : ${o.join(', ')}.`:`On compte les issues favorables : il y en a ${n}.`} P = ${fr(n,36)}${SMP(n,36)}.`)};
  if(L===1){const k=ri(r,2,5),t=ri(r,0,8);
   return [()=>one('un nombre pair',x=>x%2===0),()=>one('un nombre impair',x=>x%2===1),()=>one('un multiple de 3',x=>x%3===0),()=>one('un nombre premier',x=>[2,3,5].includes(x)),()=>one('un diviseur de 6',x=>6%x===0),
    ()=>one(`au moins ${k}`,x=>x>=k),()=>one(`au plus ${k}`,x=>x<=k),()=>one(`un nombre différent de ${k}`,x=>x!==k),()=>one(`un nombre strictement supérieur à ${k}`,x=>x>k)][t]()}
  if(L===2){const s=ri(r,2,12),w=ways(s);return FQ(`On lance deux dés équilibrés et on additionne. Quelle est la probabilité d'obtenir ${s} ?`,[w,36],`Il y a 6 × 6 = 36 issues. Couples qui donnent ${s} : ${(()=>{const o=[];for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===s)o.push(`(${i} ; ${j})`);return o.join(', ')})()}. P = ${fr(w,36)}${SMP(w,36)}.`)}
  if(L===3){const t=ri(r,0,5),s=ri(r,8,11),u=ri(r,3,6),a=ri(r,4,7),b=a+ri(r,1,3);
   return [()=>two(`que la somme soit au moins ${s}`,(i,j)=>i+j>=s,' et on additionne'),()=>two(`que la somme soit au plus ${u}`,(i,j)=>i+j<=u,' et on additionne'),()=>two('que la somme soit paire',(i,j)=>(i+j)%2===0,' et on additionne'),
    ()=>two('que la somme soit un multiple de 3',(i,j)=>(i+j)%3===0,' et on additionne'),()=>two(`que la somme soit comprise entre ${a} et ${b} (inclus)`,(i,j)=>i+j>=a&&i+j<=b,' et on additionne'),()=>two('que la somme soit un nombre premier',(i,j)=>[2,3,5,7,11].includes(i+j),' et on additionne')][t]()}
  const t=ri(r,0,6),k=ri(r,1,6),d=ri(r,2,4),m=pick(r,[10,12,15,18,20,24]);
  return [()=>two(`d'obtenir au moins un ${k}`,(i,j)=>i===k||j===k),()=>two('que le produit soit pair',(i,j)=>(i*j)%2===0,' et on multiplie'),()=>two('d\'obtenir deux nombres différents',(i,j)=>i!==j),()=>two('d\'obtenir un double',(i,j)=>i===j),
   ()=>two(`que l'écart entre les deux nombres soit au moins ${d}`,(i,j)=>Math.abs(i-j)>=d),()=>two(`que le produit soit au moins ${m}`,(i,j)=>i*j>=m,' et on multiplie'),()=>two(`que le plus grand des deux nombres soit ${k}`,(i,j)=>Math.max(i,j)===k)][t]()}}
];
/* ---------------- 1re spé ---------------- */
SKL.degre1=[
 {id:'delta',t:'Discriminant et racines',g(r,L){
  if(L===1){const a=nz(r,-5,5),b=nz(r,-9,9),c=nz(r,-9,9);return Q(`Calcule le discriminant Δ de ${quadG(a,b,c)}`,b*b-4*a*c,`Δ = b² − 4ac = ${PR(b)}² − 4 × ${PR(a)} × ${PR(c)} = ${b*b} − ${PR(4*a*c)} = ${n2s(b*b-4*a*c)}.`)}
  if(L===2){const t=ri(r,0,2);let a,b,c,D;do{a=nz(r,-4,4);b=nz(r,-8,8);c=nz(r,-8,8);D=b*b-4*a*c}while(t===0?D>=0:t===1?D!==0:D<=0);if(t===1){}
   const ans=['Aucune racine','Une seule racine','Deux racines'][t];return CH(`Combien de racines le trinôme ${quadG(a,b,c)} a-t-il ?`,['Aucune racine','Une seule racine','Deux racines'],ans,`On calcule Δ = ${PR(b)}² − 4 × ${PR(a)} × ${PR(c)} = ${n2s(D)}. ${D<0?'Comme Δ < 0, il n\'y a pas de racine réelle.':D===0?'Comme Δ est nul, il y a une racine double.':'Comme Δ > 0, il y a deux racines distinctes.'}`)}
  if(L===3){const a=pick(r,[1,1,2,-1]);let p,q;do{p=nz(r,-7,7);q=nz(r,-7,7)}while(p===q);const b=-a*(p+q),c=a*p*q,D=b*b-4*a*c,s=Math.sqrt(D),mx=Math.max(p,q);
   return Q(`Quelle est la plus grande racine de ${quadG(a,b,c)} ?`,mx,`Δ = ${PR(b)}² − 4 × ${PR(a)} × ${PR(c)} = ${D}, et √Δ = ${s}. Les racines : x₁ = ${fr(`${n2s(-b)} − ${s}`,2*a)} = ${n2s((-b-s)/(2*a))} et x₂ = ${fr(`${n2s(-b)} + ${s}`,2*a)} = ${n2s((-b+s)/(2*a))}. La plus grande est ${n2s(mx)}.`)}
  let p,q,s,t;do{p=pick(r,[2,3]);q=nz(r,-7,7);s=pick(r,[1,2,3]);t=nz(r,-7,7)}while(gcd(p,q)!==1||q*s===t*p);const a=p*s,b=-(p*t+q*s),c=q*t,D=b*b-4*a*c,sq=Math.sqrt(D),x1=[-b-sq,2*a],x2=[-b+sq,2*a],mn=x1[0]/x1[1]<x2[0]/x2[1]?x1:x2;
  return FQ(`Quelle est la plus petite racine de ${quadG(a,b,c)} ?`,mn,`Δ = ${PR(b)}² − 4 × ${a} × ${PR(c)} = ${D}, et √Δ = ${sq}. Les racines : ${fr(`${n2s(-b)} − ${sq}`,2*a)} = ${fsimpH(x1[0],x1[1])} et ${fr(`${n2s(-b)} + ${sq}`,2*a)} = ${fsimpH(x2[0],x2[1])}. La plus petite est ${fsimpH(mn[0],mn[1])}.`)}},
 {id:'canon',t:'Forme canonique et sommet',g(r,L){
  if(L<=2){const al=nz(r,-6,6),be=nz(r,-9,9),b=-2*al,c=al*al+be,ask=L===1?'α':'β';
   return Q(`f(x) = ${quadG(1,b,c)} s'écrit (x − α)² + β. Que vaut ${ask} ?`,L===1?al:be,`α = ${fr('−b','2a')} = ${fr(n2s(-b),2)} = ${n2s(al)}.${L===2?` Puis β = f(α) = ${PR(al)}² ${b<0?'−':'+'} ${Math.abs(b)} × ${PR(al)} + ${c} = ${n2s(be)}.`:''} Donc f(x) = (x${PM(-al)})²${PM(be)}.`)}
  let a,b;do{a=nz(r,-4,4);b=nz(r,-9,9)}while(Math.abs(a)===1);const c=nz(r,-9,9);
  if(L===3)return FQ(`f(x) = ${quadG(a,b,c)}. Quelle est l'abscisse α du sommet de la parabole ?`,[-b,2*a],`α = ${fr('−b','2a')} = ${fr(n2s(-b),2*a)}${SMP(-b,2*a)}.`);
  const n=4*a*c-b*b,D=4*a,al=FT(-b,2*a),be=FT(n,D),mi=a>0,ans=`${mi?'Un minimum':'Un maximum'}, égal à ${be}, atteint en x = ${al}`;
  return CH(`f(x) = ${quadG(a,b,c)}. Quel est l'extremum de f ?`,mcq(r,ans,[`${mi?'Un maximum':'Un minimum'}, égal à ${be}, atteint en x = ${al}`,`${mi?'Un minimum':'Un maximum'}, égal à ${al}, atteint en x = ${be}`,`${mi?'Un minimum':'Un maximum'}, égal à ${c}, atteint en x = 0`]),ans,`Le coefficient de x² vaut ${n2s(a)} : il est ${mi?'positif, la parabole est tournée vers le haut et elle a un minimum':'négatif, la parabole est tournée vers le bas et elle a un maximum'}. Sommet : α = ${fr(n2s(-b),2*a)}${SMP(-b,2*a)}, et β = f(α) = ${fxs(n,D)}${SMP(n,D)}.`)}},
 {id:'signe',t:'Signe d\'un trinôme',g(r,L){
  const OPS=['<','≤','>','≥'];let p,q;do{p=nz(r,-7,7);q=nz(r,-7,7)}while(p>=q);
  if(L<=3){const a=L===3?1:nz(r,-3,3),k=L===1?pick(r,[0,2]):ri(r,0,3),op=OPS[k],cl=k%2===1,neg=k<2,ins=IV(n2s(p),n2s(q),cl,cl),out=`${IV('−∞',n2s(p),false,cl)} ∪ ${IV(n2s(q),'+∞',cl,false)}`,ans=(neg===(a>0))?ins:out;
   const f=L===3?quadG(1,-(p+q),p*q):`${a===1?'':a===-1?M:n2s(a)}(x${PM(-p)})(x${PM(-q)})`;
   return CH(`Résous ${f} ${op} 0`,mcq(r,ans,[ans===ins?out:ins,IV(n2s(-q),n2s(-p),cl,cl),ans===ins?IV(n2s(p),n2s(q),!cl,!cl):`${IV('−∞',n2s(p),false,!cl)} ∪ ${IV(n2s(q),'+∞',!cl,false)}`]),ans,`${L===3?`Δ = ${(p+q)**2} − 4 × ${PR(p*q)} = ${(q-p)**2}, les racines sont ${n2s(p)} et ${n2s(q)}. `:`Les racines sont ${n2s(p)} et ${n2s(q)}. `}Un trinôme est du signe de a à l'extérieur des racines, et du signe contraire entre les racines. Ici le coefficient de x² vaut ${n2s(a)} : il est ${a>0?'positif':'négatif'}. On veut ${neg?'négatif':'positif'}${cl?' ou nul':''} : ${ans}.`)}
  let a,b,c;do{a=nz(r,-4,4);b=nz(r,-6,6);c=nz(r,-9,9)}while(b*b-4*a*c>=0);const k=ri(r,0,3),op=OPS[k],pos=k>=2,ans=(pos===(a>0))?'S = ℝ':'S = ∅';
  return CH(`Résous ${quadG(a,b,c)} ${op} 0`,['S = ℝ','S = ∅',SET('0'),IV('−∞','0',false,false)],ans,`On calcule Δ = ${PR(b)}² − 4 × ${PR(a)} × ${PR(c)} = ${n2s(b*b-4*a*c)}. Comme Δ < 0, le trinôme ne s'annule jamais : il garde le signe du coefficient de x² (${n2s(a)}), il est toujours ${a>0?'positif':'négatif'}. Donc ${ans}.`)}}
];
SKL.suites1=[
 {id:'terme',t:'Calculer des termes',g(r,L){
  if(L===1){const a=nz(r,-6,6),b=nz(r,-9,9),k=ri(r,2,12);return Q(`u<sub>n</sub> = ${PL([a,b],'n')}. Calcule u<sub>${k}</sub>.`,a*k+b,`On remplace n par ${k} : u<sub>${k}</sub> = ${n2s(a)} × ${k}${PM(b)} = ${n2s(a*k+b)}.`)}
  if(L===2){const b=nz(r,-6,6),c=nz(r,-9,9),k=ri(r,2,8);return Q(`u<sub>n</sub> = ${PL([1,b,c],'n')}. Calcule u<sub>${k}</sub>.`,k*k+b*k+c,`u<sub>${k}</sub> = ${k}² ${b<0?'−':'+'} ${Math.abs(b)} × ${k}${PM(c)} = ${k*k} ${b<0?'−':'+'} ${Math.abs(b*k)}${PM(c)} = ${n2s(k*k+b*k+c)}.`)}
  if(L===3){const a=pick(r,[2,3,-1,-2]),b=nz(r,-5,5),u0=nz(r,-4,5),u=[u0];for(let i=0;i<3;i++)u.push(a*u[i]+b);
   return Q(`u<sub>0</sub> = ${n2s(u0)} et u<sub>n+1</sub> = ${n2s(a)}u<sub>n</sub>${PM(b)}. Calcule u<sub>3</sub>.`,u[3],`On calcule pas à pas. ${[0,1,2].map(i=>`Étape ${i+1} : u<sub>${i+1}</sub> = ${n2s(a)} × ${PR(u[i])}${PM(b)} = ${n2s(u[i+1])}`).join('. ')}.`)}
  const u0=nz(r,-3,5),u=[u0],v=r()<.5;for(let i=0;i<4;i++)u.push(v?u[i]+2*i+1:2*u[i]-i);
  return Q(`u<sub>0</sub> = ${n2s(u0)} et u<sub>n+1</sub> = ${v?'u<sub>n</sub> + 2n + 1':'2u<sub>n</sub> − n'}. Calcule u<sub>4</sub>.`,u[4],`Attention, n change à chaque étape. ${[0,1,2,3].map(i=>`Étape ${i+1} : u<sub>${i+1}</sub> = ${v?`${PR(u[i])} + 2 × ${i} + 1`:`2 × ${PR(u[i])} − ${i}`} = ${n2s(u[i+1])}`).join('. ')}.`)}},
 {id:'arith',t:'Suites arithmétiques',g(r,L){
  const u0=nz(r,-10,15),R=nz(r,-6,6);
  if(L===1){const k=ri(r,5,30);return Q(`(u<sub>n</sub>) est arithmétique de premier terme u<sub>0</sub> = ${n2s(u0)} et de raison ${n2s(R)}. Calcule u<sub>${k}</sub>.`,u0+k*R,`u<sub>n</sub> = u<sub>0</sub> + nr, donc u<sub>${k}</sub> = ${n2s(u0)} + ${k} × ${PR(R)} = ${n2s(u0+k*R)}.`)}
  if(L===2){const p=ri(r,1,6),q=p+ri(r,2,8);return Q(`(u<sub>n</sub>) est arithmétique avec u<sub>${p}</sub> = ${n2s(u0+p*R)} et u<sub>${q}</sub> = ${n2s(u0+q*R)}. Quelle est sa raison ?`,R,`De u<sub>${p}</sub> à u<sub>${q}</sub>, on ajoute ${q-p} fois la raison : r = ${fr(`${n2s(u0+q*R)} − ${PR(u0+p*R)}`,q-p)} = ${fr(n2s((q-p)*R),q-p)} = ${n2s(R)}.`)}
  if(L===3){const n=ri(r,9,30),un=u0+n*R,S=(n+1)*(u0+un)/2;return Q(`(u<sub>n</sub>) est arithmétique, u<sub>0</sub> = ${n2s(u0)} et r = ${n2s(R)}. Calcule S = u<sub>0</sub> + u<sub>1</sub> + … + u<sub>${n}</sub>.`,S,`Dernier terme : u<sub>${n}</sub> = ${n2s(u0)} + ${n} × ${PR(R)} = ${n2s(un)}. Il y a ${n+1} termes. S = ${fr(`nombre de termes × (premier + dernier)`,2)}. S = ${n+1} × (${n2s(u0)} + ${PR(un)}) ÷ 2 = ${n2s(S)}.`)}
  const n=ri(r,10,60),V=u0+n*R;return Q(`(u<sub>n</sub>) est arithmétique, u<sub>0</sub> = ${n2s(u0)} et r = ${n2s(R)}. Pour quel rang n a-t-on u<sub>n</sub> = ${n2s(V)} ?`,n,`On résout ${n2s(u0)} + n × ${PR(R)} = ${n2s(V)}. Donc ${n2s(R)}n = ${n2s(V-u0)}, puis n = ${n2s(V-u0)} ÷ ${PR(R)} = ${n}.`)}},
 {id:'geom',t:'Suites géométriques',g(r,L){
  if(L===1){const u0=nz(r,-5,5),q=pick(r,[2,3,-2,10]),k=ri(r,2,q===10?4:6);return Q(`(u<sub>n</sub>) est géométrique, u<sub>0</sub> = ${n2s(u0)} et q = ${n2s(q)}. Calcule u<sub>${k}</sub>.`,u0*q**k,`u<sub>n</sub> = u<sub>0</sub> × q<sup>n</sup>, donc u<sub>${k}</sub> = ${n2s(u0)} × ${PR(q)}<sup>${k}</sup> = ${n2s(u0)} × ${n2s(q**k)} = ${n2s(u0*q**k)}.`)}
  if(L===2){const u0=ri(r,1,5),q=pick(r,[2,3,4,5]),p=ri(r,1,3),a=u0*q**p,b=a*q*q;return Q(`(u<sub>n</sub>) est géométrique de raison positive, u<sub>${p}</sub> = ${a} et u<sub>${p+2}</sub> = ${b}. Quelle est sa raison ?`,q,`De u<sub>${p}</sub> à u<sub>${p+2}</sub>, on multiplie deux fois par q : q² = ${b} ÷ ${a} = ${q*q}. Comme q > 0, q = ${q}.`)}
  if(L===3){const q=pick(r,[2,3]),n=ri(r,4,8),S=(q**(n+1)-1)/(q-1);return Q(`Calcule S = 1 + ${q} + ${q}² + … + ${q}<sup>${n}</sup>.`,S,`Somme des termes d'une suite géométrique : 1 + q + … + q<sup>n</sup> = ${fr('q<sup>n+1</sup> − 1','q − 1')}. S = ${fr(`${q}<sup>${n+1}</sup> − 1`,`${q} − 1`)} = ${fr(q**(n+1)-1,q-1)} = ${S}.`)}
  const u0=ri(r,1,6),q=pick(r,[2,3,-2]),n=ri(r,3,7),S=u0*(1-q**(n+1))/(1-q);return Q(`(u<sub>n</sub>) est géométrique, u<sub>0</sub> = ${u0} et q = ${n2s(q)}. Calcule u<sub>0</sub> + u<sub>1</sub> + … + u<sub>${n}</sub>.`,S,`S = u<sub>0</sub> × ${fr('1 − q<sup>n+1</sup>','1 − q')} avec ${n+1} termes. S = ${u0} × ${fr(`1 − ${PR(q)}<sup>${n+1}</sup>`,`1 − ${PR(q)}`)} = ${u0} × ${fr(n2s(1-q**(n+1)),1-q)} = ${n2s(S)}.`)}}
];
SKL.deriv1=[
 {id:'taux',t:'Taux de variation et nombre dérivé',g(r,L){
  if(L===1){const a=nz(r,-5,5),h=pick(r,[1,2,3,.5]);return Q(`f(x) = x². Calcule le taux de variation de f entre ${n2s(a)} et ${NT(a+h)}.`,rd(2*a+h),`On calcule T = ${fr(`f(${NT(a+h)}) − f(${n2s(a)})`,`${NT(a+h)} − ${PR(a)}`)} = ${fr(`${NT((a+h)**2)} − ${a*a}`,NT(h))} = ${NT(2*a+h)}.`)}
  if(L===2){const a=nz(r,-3,3),b=nz(r,-6,6),c=nz(r,-9,9);let x1,x2;do{x1=ri(r,-4,4);x2=ri(r,-4,4)}while(x1===x2);const f=x=>a*x*x+b*x+c,T=(f(x2)-f(x1))/(x2-x1);
   return Q(`f(x) = ${quadG(a,b,c)}. Calcule le taux de variation de f entre ${n2s(x1)} et ${n2s(x2)}.`,T,`f(${n2s(x1)}) = ${n2s(f(x1))} et f(${n2s(x2)}) = ${n2s(f(x2))}. T = ${fr(`${n2s(f(x2))} − ${PR(f(x1))}`,`${n2s(x2)} − ${PR(x1)}`)} = ${fr(n2s(f(x2)-f(x1)),x2-x1)} = ${n2s(T)}.`)}
  if(L===3){const a=nz(r,-4,4),b=nz(r,-8,8),c=nz(r,-9,9),k=nz(r,-4,4);return Q(`f(x) = ${quadG(a,b,c)}. Pour h ≠ 0, on trouve ${fr(`f(${n2s(k)} + h) − f(${n2s(k)})`,'h')} = ${n2s(2*a*k+b)}${PM(a)}h. Que vaut f′(${n2s(k)}) ?`,2*a*k+b,`Le nombre dérivé est la limite du taux quand h tend vers 0. Le terme ${n2s(a)}h tend vers 0. Donc f′(${n2s(k)}) = ${n2s(2*a*k+b)}.`)}
  const a=nz(r,-6,6);return FQ(`f(x) = ${fr(1,'x')}. Pour h ≠ 0 assez petit, on trouve ${fr(`f(${n2s(a)} + h) − f(${n2s(a)})`,'h')} = ${fr(M+'1',`${n2s(a)}(${n2s(a)} + h)`)}. Que vaut f′(${n2s(a)}) ?`,[-1,a*a],`Quand h tend vers 0, le dénominateur tend vers ${PR(a)}², soit ${a*a}. Donc f′(${n2s(a)}) = ${fr(M+'1',a*a)}.`)}},
 {id:'deriv',t:'Calculer une dérivée',g(r,L){
  if(L===1){const a=nz(r,-5,5),b=nz(r,-9,9),c=nz(r,-9,9),k=nz(r,-4,4);return Q(`f(x) = ${quadG(a,b,c)}. Calcule f′(${n2s(k)}).`,2*a*k+b,`On dérive terme à terme : (x²)′ = 2x et (x)′ = 1. Une constante a pour dérivée 0. Donc f′(x) = ${PL([2*a,b])}. Puis f′(${n2s(k)}) = ${n2s(2*a)} × ${PR(k)}${PM(b)} = ${n2s(2*a*k+b)}.`)}
  if(L===2){const a=nz(r,-3,3),b=nz(r,-5,5),c=nz(r,-9,9),d=nz(r,-9,9),k=nz(r,-3,3),v=3*a*k*k+2*b*k+c;return Q(`f(x) = ${PL([a,b,c,d])}. Calcule f′(${n2s(k)}).`,v,`(x³)′ = 3x². Donc f′(x) = ${PL([3*a,2*b,c])}. Puis f′(${n2s(k)}) = ${n2s(3*a)} × ${k*k} ${2*b*k<0?'−':'+'} ${Math.abs(2*b*k)}${PM(c)} = ${n2s(v)}.`)}
  if(L===3){const t=ri(r,0,3);
   if(t===0){const a=nz(r,-4,4),b=nz(r,-9,9),k=ri(r,1,4),n=3*a*k*k+b,D=2*k;return FQ(`f(x) = (${PL([a,b])})√x sur ]0 ; +∞[. Calcule f′(${k*k}).`,[n,D],`Produit u × v avec u = ${PL([a,b])}, u′ = ${n2s(a)}, et v = √x, v′ = ${fr(1,'2√x')}. Donc f′(x) = ${n2s(a)}√x + ${fr(PL([a,b]),'2√x')}. En x = ${k*k}, √x = ${k} : f′(${k*k}) = ${n2s(a)} × ${k} ${a*k*k+b<0?'−':'+'} ${fr(Math.abs(a*k*k+b),2*k)} = ${fxs(n,D)}${SMP(n,D)}.`)}
   if(t===1){let a,m,x0,b;do{a=nz(r,-6,6);m=ri(r,1,6);x0=ri(r,-5,5);b=m*m-a*x0}while(Math.abs(b)>30);return FQ(`f(x) = √(${PL([a,b])}). Calcule f′(${n2s(x0)}).`,[a,2*m],`(√u)′ = ${fr("u′","2√u")} avec u = ${PL([a,b])} et u′ = ${n2s(a)}. En x = ${n2s(x0)} : u = ${m*m}, √u = ${m}. Donc f′(${n2s(x0)}) = ${fr(n2s(a),`2 × ${m}`)} = ${fxs(a,2*m)}${SMP(a,2*m)}.`)}
   if(t===2){let a,b,k;do{a=nz(r,-3,3);b=nz(r,-4,4);k=ri(r,-2,2)}while(Math.abs(a*k+b)>3);const n=pick(r,[3,4]),v=n*a*(a*k+b)**(n-1);return Q(`f(x) = (${PL([a,b])})<sup>${n}</sup>. Calcule f′(${n2s(k)}).`,v,`(u<sup>n</sup>)′ = n × u′ × u<sup>n−1</sup>. Ici u = ${PL([a,b])}, u′ = ${n2s(a)} : f′(x) = ${n} × ${PR(a)} × (${PL([a,b])})<sup>${n-1}</sup>. En x = ${n2s(k)}, u = ${n2s(a*k+b)} : f′(${n2s(k)}) = ${n*a} × ${PR(a*k+b)}<sup>${n-1}</sup> = ${n2s(v)}.`)}
   let a,b,c,d,x0;do{a=nz(r,-3,3);x0=ri(r,-3,3);b=-a*x0;c=nz(r,-5,5);d=nz(r,-6,6)}while(Math.abs(b)>9);const v=c+a*(c*x0+d);
   return Q(`f(x) = (${PL([c,d])})e<sup>${PL([a,b])}</sup>. Calcule f′(${n2s(x0)}).`,v,`Produit : u = ${PL([c,d])}, u′ = ${n2s(c)} ; v = e<sup>${PL([a,b])}</sup>, v′ = ${n2s(a)}e<sup>${PL([a,b])}</sup>. f′(x) = e<sup>${PL([a,b])}</sup> × (${n2s(c)} + ${PR(a)}(${PL([c,d])})). En x = ${n2s(x0)}, l'exposant vaut 0 et e<sup>0</sup> = 1 : f′(${n2s(x0)}) = ${n2s(c)} + ${PR(a)} × ${PR(c*x0+d)} = ${n2s(v)}.`)}
  const t=ri(r,0,3);
  if(t===0){let a,b,k;do{a=nz(r,-4,4);b=nz(r,-9,9);k=ri(r,1,3)}while(a*k*k+b===0||b-a*k*k===0);const n=b-a*k*k,D=2*k*(a*k*k+b)**2;
   return FQ(`f(x) = ${fr('√x',PL([a,b]))}. Calcule f′(${k*k}).`,[n,D],`Quotient u/v avec u = √x, u′ = ${fr(1,'2√x')} ; v = ${PL([a,b])}, v′ = ${n2s(a)}. f′(x) = ${fr(`${fr(PL([a,b]),'2√x')} − ${PR(a)}√x`,`(${PL([a,b])})²`)}. En x = ${k*k} (√x = ${k}) : numérateur = ${fr(n2s(a*k*k+b),2*k)} − ${n2s(a*k)} = ${fr(n2s(n),2*k)} ; dénominateur = ${PR(a*k*k+b)}² = ${(a*k*k+b)**2}. f′(${k*k}) = ${fxs(n,D)}${SMP(n,D)}.`)}
  if(t===1){const T=pick(r,[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]);const [x0,q,m]=T,c=q*q,s=pick(r,[1,-1]),X=s*x0;
   return FQ(`f(x) = √(x² + ${c}). Calcule f′(${n2s(X)}).`,[X,m],`(√u)′ = ${fr("u′","2√u")} avec u = x² + ${c}, u′ = 2x. Donc f′(x) = ${fr('2x',`2√(x² + ${c})`)} = ${fr('x',`√(x² + ${c})`)}. En x = ${n2s(X)} : √(${X*X} + ${c}) = ${m}. f′(${n2s(X)}) = ${fxs(X,m)}${SMP(X,m)}.`)}
  const a=ri(r,2,5),b=nz(r,-5,5),u=`${a}x²${PM(b)}`,cs=pick(r,['cos','sin']),k=ri(r,2,4);
  if(t===2){const ans=cs==='cos'?`f′(x) = ${M}${2*a}x sin(${u})`:`f′(x) = ${2*a}x cos(${u})`;
   const ds=cs==='cos'?[`f′(x) = ${2*a}x sin(${u})`,`f′(x) = ${M}sin(${u})`,`f′(x) = ${M}${2*a}x cos(${u})`]:[`f′(x) = ${M}${2*a}x cos(${u})`,`f′(x) = cos(${u})`,`f′(x) = ${2*a}x sin(${u})`];
   return CH(`f(x) = ${cs}(${u}). Quelle est la dérivée de f ?`,mcq(r,ans,ds),ans,`Formule (${cs} u)′ = ${cs==='cos'?`${M}u′ sin u`:'u′ cos u'}, avec u = ${u} et u′ = ${2*a}x. Le piège : ne pas oublier u′ devant, ni le signe ${M} pour le cosinus.`)}
  const which=ri(r,0,1);
  if(which===0){const ans=`f′(x) = ${M}${fr(`${k} sin(${k}x)`,`2√(cos(${k}x))`)}`;return CH(`f(x) = √(cos(${k}x)), là où cos(${k}x) > 0. Quelle est la dérivée de f ?`,mcq(r,ans,[`f′(x) = ${fr(`${k} sin(${k}x)`,`2√(cos(${k}x))`)}`,`f′(x) = ${M}${fr(`sin(${k}x)`,`2√(cos(${k}x))`)}`,`f′(x) = ${fr(1,`2√(${M}${k} sin(${k}x))`)}`]),ans,`(√u)′ = ${fr("u′","2√u")} avec u = cos(${k}x). Et u′ = ${M}${k} sin(${k}x), car (cos(kx))′ = ${M}k sin(kx). Donc f′(x) = ${fr(`${M}${k} sin(${k}x)`,`2√(cos(${k}x))`)}.`)}
  const ans=`f′(x) = ${fr(`cos(√x)`,'2√x')}`;return CH(`f(x) = sin(√x) sur ]0 ; +∞[. Quelle est la dérivée de f ?`,mcq(r,ans,[`f′(x) = cos(√x)`,`f′(x) = ${fr(`cos(√x)`,'√x')}`,`f′(x) = ${M}${fr(`cos(√x)`,'2√x')}`]),ans,`(sin u)′ = u′ cos u avec u = √x et u′ = ${fr(1,'2√x')}. Donc f′(x) = ${fr(1,'2√x')} × cos(√x) = ${fr('cos(√x)','2√x')}.`)}},
 {id:'tang',t:'Tangente à une courbe',g(r,L){
  const a=nz(r,-3,3),b=nz(r,-6,6),c=nz(r,-9,9),k=nz(r,-3,3),f=x=>a*x*x+b*x+c,m=2*a*k+b,p=f(k)-m*k;
  if(L===1)return Q(`f(x) = ${quadG(a,b,c)}. Quel est le coefficient directeur de la tangente à la courbe au point d'abscisse ${n2s(k)} ?`,m,`C'est le nombre dérivé f′(${n2s(k)}). f′(x) = ${PL([2*a,b])}, donc f′(${n2s(k)}) = ${n2s(m)}.`);
  if(L===2)return Q(`f(x) = ${quadG(a,b,c)}. La tangente au point d'abscisse ${n2s(k)} a pour équation y = mx + p. Que vaut p ?`,p,`Formule : y = f′(a)(x − a) + f(a). Ici f(${n2s(k)}) = ${n2s(f(k))} et f′(${n2s(k)}) = ${n2s(m)}. y = ${n2s(m)}(x${PM(-k)})${PM(f(k))}, soit y = ${PL([m,p])}. Donc p = ${n2s(p)}.`);
  if(L===3){const A=nz(r,-2,2),B=nz(r,-3,3),Cc=nz(r,-5,5),D=nz(r,-5,5),g=x=>A*x**3+B*x*x+Cc*x+D,gp=x=>3*A*x*x+2*B*x+Cc,k2=nz(r,-2,2),M2=gp(k2),P2=g(k2)-M2*k2;
   return Q(`f(x) = ${PL([A,B,Cc,D])}. La tangente au point d'abscisse ${n2s(k2)} a pour équation y = mx + p. Que vaut p ?`,P2,`f′(x) = ${PL([3*A,2*B,Cc])}. f(${n2s(k2)}) = ${n2s(g(k2))} et f′(${n2s(k2)}) = ${n2s(M2)}. y = ${n2s(M2)}(x${PM(-k2)})${PM(g(k2))}, soit y = ${PL([M2,P2])}. Donc p = ${n2s(P2)}.`)}
  const mm=nz(r,-8,8);return FQ(`f(x) = ${quadG(a,b,c)}. En quel point la tangente est-elle parallèle à la droite y = ${PL([mm,0])} ? Donne son abscisse.`,[mm-b,2*a],`Deux droites parallèles ont le même coefficient directeur. On résout f′(x) = ${n2s(mm)} : ${PL([2*a,b])} = ${n2s(mm)}. Donc ${n2s(2*a)}x = ${n2s(mm-b)}, puis x = ${fxs(mm-b,2*a)}${SMP(mm-b,2*a)}.`)}},
 {id:'limdef',t:'Nombre dérivé avec la limite',g(r,L){CUR=[];
  const HX=a=>a===1?' + h':a===-1?' − h':`${PM(a)}h`,LI=(t='0',v='h')=>`<span class="lim"><span>lim</span><span>${v}→${t}</span></span>`,T=(k)=>fr(`f(${n2s(k)} + h) − f(${n2s(k)})`,'h');
  if(L<=2){const a=L===1?1:nz(r,-3,3),b=L===1?ri(r,-4,4):nz(r,-6,6),c=L===1?ri(r,-5,5):nz(r,-9,9),k=nz(r,-4,4),m=2*a*k+b,f=x=>a*x*x+b*x+c;
   const lines=[[`f(${n2s(k)} + h) − f(${n2s(k)}) = `,NBt(m),' h ',a<0?'− ':'+ ',NBt(Math.abs(a)),' h²'],[`Pour h ≠ 0 : `,T(k),' = ',NBt(m),HX(a)],
    [`f′(${n2s(k)}) = `,LI(),' ',T(k),' = ',LI(),` (${n2s(m)}${HX(a)}) = `,NBt(m)]];
   return CL(`f(x) = ${quadG(a,b,c)}. Calcule f′(${n2s(k)}) avec la définition du nombre dérivé.`,lines,
    `f(${n2s(k)} + h) = ${L===1?`(${n2s(k)} + h)² = ${k*k} + ${n2s(2*k)}h + h²`:`${n2s(a)}(${n2s(k)} + h)²${b?` ${b<0?'−':'+'} ${Math.abs(b)}(${n2s(k)} + h)`:''}${PM(c)}`} et f(${n2s(k)}) = ${n2s(f(k))}. En développant, f(${n2s(k)} + h) − f(${n2s(k)}) = ${n2s(m)}h${HX(a)}². On divise par h (h ≠ 0) : ${n2s(m)}${HX(a)}. Quand h tend vers 0, ${n2s(a)}h tend vers 0, donc la limite vaut ${n2s(m)}. On écrit : f′(${n2s(k)}) = ${LI()} (${n2s(m)}${HX(a)}) = ${n2s(m)}.`)}
  if(L===3){const a=nz(r,-3,3),b=nz(r,-6,6),c=nz(r,-9,9),k=nz(r,-4,4),m=2*a*k+b,E=`(${n2s(m)}${HX(a)})`;
   const ok=`f′(${n2s(k)}) = ${LI()} ${T(k)} = ${LI()} ${E} = ${n2s(m)}`;
   const ds=[`f′(${n2s(k)}) = ${LI('0','x')} ${T(k)} = ${LI('0','x')} ${E} = ${n2s(m)}`,`f′(${n2s(k)}) = ${T(k)} = ${E} = ${n2s(m)}`,`f′(${n2s(k)}) = ${LI(n2s(k))} ${T(k)} = ${LI(n2s(k))} ${E} = ${n2s(m)}`,`f′(${n2s(k)}) = ${T(k)} = ${E}, donc ${LI()} = ${n2s(m)}`];
   return CH(`f(x) = ${quadG(a,b,c)}. Pour h ≠ 0, on a trouvé ${T(k)} = ${n2s(m)}${HX(a)}. Quelle rédaction de f′(${n2s(k)}) est correcte ?`,mcq(r,ok,ds),ok,
    `On écrit « lim » avec en dessous « h → 0 » : c'est h qui tend vers 0, pas x, et pas vers ${n2s(k)}. Le « lim » s'écrit devant l'expression, à chaque ligne, jusqu'à ce qu'on puisse remplacer h par 0. Écrire ${T(k)} = ${n2s(m)} sans « lim » est faux : ce quotient vaut ${n2s(m)}${HX(a)}, pas ${n2s(m)}.`)}
  if(r()<.5){const k=pick(r,[-3,-2,2,3,4,5]),K=n2s(k),hk=`${K} + h`;const ok=`−1 / (${k<0?`(${K})`:K}(${hk}))`;
   const opts=[ok,`1 / (${k<0?`(${K})`:K}(${hk}))`,`−h / (${k<0?`(${K})`:K}(${hk}))`,`−1 / (${hk})`];const v=`−1/${k*k}`;
   return CL(`f(x) = ${fr(1,'x')}. Calcule f′(${K}) avec la définition du nombre dérivé.`,[[`f(${hk}) − f(${K}) = `,fr(1,hk),' − ',fr(1,K),' = ',fr(`${K} − (${hk})`,`${k<0?`(${K})`:K}(${hk})`),' = ',fr('−h',`${k<0?`(${K})`:K}(${hk})`)],
     ['Pour h ≠ 0 : ',T(k),' = ',SL(opts,ok,r)],[`f′(${K}) = `,LI(),' ',T(k),' = ',SL([v,`1/${k*k}`,`−1/${Math.abs(k)}`,'0'],v,r)]],
    `On met au même dénominateur, puis on divise par h : ${T(k)} = ${fr(-1,`${K}(${hk})`)}. Quand h tend vers 0, ${hk} tend vers ${K}, donc le dénominateur tend vers ${K} × ${PR(k)} = ${k*k}. f′(${K}) = ${LI()} ${fr(-1,`${K}(${hk})`)} = ${fr(-1,k*k)}.`)}
  const k=ri(r,2,5),K2=k*k,ok=`1 / (√(${K2} + h) + ${k})`,v=`1/${2*k}`;
  return CL(`f(x) = √x. Calcule f′(${K2}) avec la définition du nombre dérivé.`,[['Pour h ≠ 0 : ',T(K2),' = ',fr(`√(${K2} + h) − ${k}`,'h'),' = ',fr(`(${K2} + h) − ${K2}`,`h(√(${K2} + h) + ${k})`),' = ',SL([ok,`1 / (√(${K2} + h) − ${k})`,`h / (√(${K2} + h) + ${k})`,`1 / ${2*k}`],ok,r)],
    [`f′(${K2}) = `,LI(),' ',T(K2),' = ',SL([v,`1/${k}`,`${2*k}`,'0'],v,r)]],
   `On multiplie en haut et en bas par la quantité conjuguée √(${K2} + h) + ${k} : (√(${K2} + h) − ${k})(√(${K2} + h) + ${k}) = ${K2} + h − ${K2} = h. On simplifie par h : ${fr(1,`√(${K2} + h) + ${k}`)}. Quand h tend vers 0, √(${K2} + h) tend vers ${k}. f′(${K2}) = ${LI()} ${fr(1,`√(${K2} + h) + ${k}`)} = ${fr(1,2*k)}.`)}},
 {id:'tangr',t:'Équation de tangente (rédaction)',g(r,L){CUR=[];
  if(L===1){const a=nz(r,-3,3),b=nz(r,-6,6),c=nz(r,-9,9),k=nz(r,-3,3),f=x=>a*x*x+b*x+c,m=2*a*k+b,p=f(k)-m*k,fp=PL([2*a,b]);
   return CL(`f(x) = ${quadG(a,b,c)}. Détermine l'équation de la tangente T à la courbe au point d'abscisse ${n2s(k)}.`,
    [[`f(${n2s(k)}) = `,NBt(f(k))],['f′(x) = ',SL([fp,PL([a,b]),PL([2*a,-b]),PL([2*a,b+c])].filter((v,i,A)=>A.indexOf(v)===i),fp,r)],[`f′(${n2s(k)}) = `,NBt(m)],
     [`T : y = f′(${n2s(k)})(x − ${PR(k)}) + f(${n2s(k)})`],['T : y = ',NBt(m),' x + ',NBt(p)]],
    `f(${n2s(k)}) = ${n2s(f(k))} et f′(x) = ${fp}, donc f′(${n2s(k)}) = ${n2s(m)}. T : y = ${n2s(m)}(x${PM(-k)})${PM(f(k))}, soit y = ${PL([m,p])}.`)}
  if(L===2){if(r()<.5){const k=pick(r,[-2,-1,1,2,3]),c=nz(r,-3,3),A=c*k*k,fk=c*k,m=-c,p=2*c*k;
    return CL(`f(x) = ${fr(n2s(A),'x')} sur ℝ privé de 0. Détermine l'équation de la tangente T au point d'abscisse ${n2s(k)}.`,
     [[`f(${n2s(k)}) = `,NBt(fk)],[`f′(${n2s(k)}) = `,NBt(m)],['T : y = ',NBt(m),' x + ',NBt(p)]],
     `(${fr(1,'x')})′ = ${fr(-1,'x²')}, donc f′(x) = ${fr(n2s(-A),'x²')}. f(${n2s(k)}) = ${fr(n2s(A),n2s(k))} = ${n2s(fk)} et f′(${n2s(k)}) = ${fr(n2s(-A),k*k)} = ${n2s(m)}. T : y = ${n2s(m)}(x${PM(-k)})${PM(fk)}, soit y = ${PL([m,p])}.`)}
   const A=nz(r,-2,2),B=nz(r,-3,3),Cc=nz(r,-5,5),D=nz(r,-5,5),g=x=>A*x**3+B*x*x+Cc*x+D,k=nz(r,-2,2),m=3*A*k*k+2*B*k+Cc,p=g(k)-m*k;
   return CL(`f(x) = ${PL([A,B,Cc,D])}. Détermine l'équation de la tangente T au point d'abscisse ${n2s(k)}.`,[[`f(${n2s(k)}) = `,NBt(g(k))],[`f′(${n2s(k)}) = `,NBt(m)],['T : y = ',NBt(m),' x + ',NBt(p)]],
    `f′(x) = ${PL([3*A,2*B,Cc])}. f(${n2s(k)}) = ${n2s(g(k))} et f′(${n2s(k)}) = ${n2s(m)}. T : y = ${n2s(m)}(x${PM(-k)})${PM(g(k))}, soit y = ${PL([m,p])}.`)}
  if(L===3){let p,q;do{p=ri(r,-4,3);q=ri(r,-3,4)}while(p>=q||(p+q)%2);const b=-3*(p+q)/2,c=3*p*q,d=nz(r,-6,6),g=x=>x**3+b*x*x+c*x+d;
   return CL(`f(x) = ${PL([1,b,c,d])}. En quels points la courbe a-t-elle une tangente horizontale ? (x₁ < x₂)`,[['f′(x) = 0 pour x₁ = ',NBt(p),' et x₂ = ',NBt(q)],['Points : (x₁ ; ',NBt(g(p)),') et (x₂ ; ',NBt(g(q)),')']],
    `Tangente horizontale ⟺ coefficient directeur nul ⟺ f′(x) = 0. f′(x) = ${PL([3,2*b,c])} = 3(x${PM(-p)})(x${PM(-q)}), qui s'annule en ${n2s(p)} et ${n2s(q)}. Puis f(${n2s(p)}) = ${n2s(g(p))} et f(${n2s(q)}) = ${n2s(g(q))}.`)}
  if(r()<.5){const k=ri(r,1,4),c=k*k;return CL(`f(x) = x² + ${c}. En quels points la tangente passe-t-elle par l'origine O ? (a₁ < a₂)`,[['a₁ = ',NBt(-k),' et a₂ = ',NBt(k)],['Tangente en a₂ : y = ',NBt(2*k),' x']],
    `Tangente en a : y = 2a(x − a) + a² + ${c}. Elle passe par O(0 ; 0) si 0 = 2a(0 − a) + a² + ${c}, soit −a² + ${c} = 0, donc a² = ${c} : a = −${k} ou a = ${k}. En a = ${k} : y = ${2*k}(x − ${k}) + ${k*k+c} = ${2*k}x.`)}
  const k=ri(r,1,3),m=3*k*k,d=nz(r,-5,5);return CL(`f(x) = x³${PM(d)}. En quels points la tangente est-elle parallèle à la droite y = ${m}x ? (a₁ < a₂)`,[['a₁ = ',NBt(-k),' et a₂ = ',NBt(k)],['Tangente en a₂ : y = ',NBt(m),' x + ',NBt(k**3+d-m*k)]],
   `Parallèle ⟺ même coefficient directeur : f′(a) = ${m}. f′(a) = 3a², donc 3a² = ${m}, a² = ${k*k}, a = −${k} ou a = ${k}. En a = ${k} : f(${k}) = ${k**3+d}, y = ${m}(x − ${k}) + ${k**3+d} = ${PL([m,k**3+d-m*k])}.`)}}
];
SKL.variations1=[
 {id:'sens',t:'Sens de variation',g(r,L){
  if(L===1){const a=nz(r,-4,4),al=nz(r,-5,5),b=-2*a*al,c=nz(r,-9,9),inc=r()<.5,ans=(inc===(a>0))?IV(n2s(al),'+∞',true,false):IV('−∞',n2s(al),false,true);
   return CH(`f(x) = ${quadG(a,b,c)}. Sur quel intervalle f est-elle ${inc?'croissante':'décroissante'} ?`,mcq(r,ans,[ans[0]===']'?IV(n2s(al),'+∞',true,false):IV('−∞',n2s(al),false,true),IV(n2s(-al),'+∞',true,false),IV('−∞',n2s(-al),false,true)]),ans,`f′(x) = ${PL([2*a,b])}. f′(x) = 0 pour x = ${n2s(al)}. ${a>0?'f′ est négative puis positive : f décroît puis croît.':'f′ est positive puis négative : f croît puis décroît.'} Donc f est ${inc?'croissante':'décroissante'} sur ${ans}.`)}
  if(L<=3){let p,q;do{p=nz(r,-4,4);q=nz(r,-4,4)}while(p>=q||(p+q)%2);const A=L===2?1:-1,B=-3*A*(p+q)/2,Cc=3*A*p*q,inc=L===2?false:true,ans=IV(n2s(p),n2s(q),true,true);
   return CH(`f(x) = ${PL([A,B,Cc,0])}. Sur quel intervalle f est-elle ${inc?'croissante':'décroissante'} ?`,mcq(r,ans,[IV('−∞',n2s(p),false,true),IV(n2s(q),'+∞',true,false),IV(n2s(-q),n2s(-p),true,true)]),ans,`f′(x) = ${PL([3*A,2*B,Cc])} = ${A<0?M:''}3(x${PM(-p)})(x${PM(-q)}). Le trinôme f′ est du signe de ${A<0?M:''}3 à l'extérieur des racines ${n2s(p)} et ${n2s(q)}, et du signe contraire entre elles. Entre ${n2s(p)} et ${n2s(q)}, f′ est ${inc?'positive':'négative'} : f est ${inc?'croissante':'décroissante'} sur ${ans}.`)}
  const k=ri(r,1,6),ans=`Décroissante sur ]0 ; ${k}], puis croissante sur [${k} ; +∞[`;return CH(`f(x) = x + ${fr(k*k,'x')} sur ]0 ; +∞[. Quelles sont ses variations ?`,mcq(r,ans,[`Croissante sur ]0 ; ${k}], puis décroissante sur [${k} ; +∞[`,`Décroissante sur ]0 ; ${k*k}], puis croissante sur [${k*k} ; +∞[`,`Croissante sur ]0 ; +∞[`]),ans,`f′(x) = 1 − ${fr(k*k,'x²')} = ${fr(`x² − ${k*k}`,'x²')} = ${fr(`(x − ${k})(x + ${k})`,'x²')}. Pour x > 0, f′(x) a le signe de x − ${k} : négative avant ${k}, positive après.`)}},
 {id:'extr',t:'Extremums',g(r,L){
  if(L<=2){let a,b;do{a=nz(r,-4,4);b=nz(r,-9,9)}while(Math.abs(a)===1&&L===2&&false);const c=nz(r,-9,9);
   if(L===1)return FQ(`f(x) = ${quadG(a,b,c)}. En quelle valeur x f atteint-elle son ${a>0?'minimum':'maximum'} ?`,[-b,2*a],`f′(x) = ${PL([2*a,b])} s'annule pour x = ${fxs(-b,2*a)}${SMP(-b,2*a)}, et change de signe.`);
   return FQ(`f(x) = ${quadG(a,b,c)}. Quelle est la valeur de son ${a>0?'minimum':'maximum'} ?`,[4*a*c-b*b,4*a],`L'extremum est atteint en x = ${fxs(-b,2*a)}${SMP(-b,2*a)}. On calcule f en ce point : on trouve ${fxs(4*a*c-b*b,4*a)}${SMP(4*a*c-b*b,4*a)}.`)}
  if(L===3){const m=ri(r,1,3),c=nz(r,-9,9),v=2*m**3+c;return Q(`f(x) = ${PL([1,0,-3*m*m,c])}. Quelle est la valeur du maximum local de f ?`,v,`f′(x) = 3x² − ${3*m*m} = 3(x − ${m})(x + ${m}). f′ est positive avant ${M}${m}, négative entre ${M}${m} et ${m} : le maximum local est en x = ${M}${m}. f(${M}${m}) = ${PR(-m)}³ − ${3*m*m} × ${PR(-m)}${PM(c)} = ${n2s(-(m**3))} + ${3*m**3}${PM(c)} = ${n2s(v)}.`)}
  const a=ri(r,1,4),k=ri(r,1,6),A=a===1?'':a,B=a*k*k;return Q(`f(x) = ${A}x + ${fr(B,'x')} sur ]0 ; +∞[. Quel est le minimum de f ?`,2*a*k,`f′(x) = ${a} − ${fr(B,'x²')} = ${fr(`${a}x² − ${B}`,'x²')}, qui s'annule en x = ${k} (x > 0) : négative avant, positive après. Le minimum vaut f(${k}) = ${a} × ${k} + ${fr(B,k)} = ${a*k} + ${a*k} = ${2*a*k}.`)}},
 {id:'opti',t:'Problèmes d\'optimisation',g(r,L){
  if(L===1){const P=4*ri(r,3,25);return Q(`Un rectangle a un périmètre de ${P} cm. On note x sa largeur : son aire est A(x) = x(${P/2} − x). Quelle est l'aire maximale (en cm²) ?`,(P/4)**2,`A(x) = ${PL([-1,P/2,0])}. A′(x) = ${PL([-2,P/2])} s'annule en x = ${P/4}, positive avant, négative après. L'aire maximale est A(${P/4}) = ${P/4} × ${P/4} = ${(P/4)**2} cm². Le rectangle optimal est un carré.`)}
  if(L===2){const S=2*ri(r,4,30);return Q(`On cherche deux nombres positifs de somme ${S} dont le produit est le plus grand possible. Quel est ce produit maximal ?`,S*S/4,`Si x est le premier nombre, le second est ${S} − x et le produit vaut P(x) = x(${S} − x) = ${PL([-1,S,0])}. P′(x) = ${PL([-2,S])} s'annule en x = ${S/2}. Le produit maximal est ${S/2} × ${S/2} = ${S*S/4}.`)}
  const b=2*ri(r,10,60),c=ri(r,50,300),x0=b/2,mx=x0*x0-c;
  if(L===3)return Q(`Une entreprise fabrique x objets par jour. Son bénéfice (en €) est B(x) = ${PL([-1,b,-c])}. Combien d'objets doit-elle fabriquer pour un bénéfice maximal ?`,x0,`B′(x) = ${PL([-2,b])}. B′(x) = 0 pour x = ${x0}, positif avant, négatif après : le bénéfice est maximal pour ${x0} objets.`);
  return Q(`Le bénéfice (en €) pour x objets est B(x) = ${PL([-1,b,-c])}. Quel est le bénéfice maximal (en €) ?`,mx,`B′(x) = ${PL([-2,b])} s'annule en x = ${x0}. Le bénéfice maximal vaut B(${x0}) = ${PR(-(x0*x0))} + ${b} × ${x0} − ${c} = ${n2s(mx)} €.`)}}
];
SKL.expo1=[
 {id:'regles',t:'Règles de calcul',g(r,L){
  const E=s=>`e<sup>${s}</sup>`;
  if(L===1){const a=nz(r,-7,7),b=nz(r,-7,7);return Q(`${E(n2s(a))} × ${E(n2s(b))} = ${E('?')}`,a+b,`e<sup>a</sup> × e<sup>b</sup> = e<sup>a+b</sup>. Exposant : ${n2s(a)} + ${PR(b)} = ${n2s(a+b)}.`)}
  if(L===2){const a=nz(r,-6,6),b=nz(r,-5,5);if(r()<.5)return Q(`${fr(E(n2s(a)),E(n2s(b)))} = ${E('?')}`,a-b,`${fr('e<sup>a</sup>','e<sup>b</sup>')} = e<sup>a−b</sup>. Exposant : ${n2s(a)} − ${PR(b)} = ${n2s(a-b)}.`);return Q(`(${E(n2s(a))})<sup>${n2s(b)}</sup> = ${E('?')}`,a*b,`(e<sup>a</sup>)<sup>n</sup> = e<sup>na</sup>. Exposant : ${n2s(a)} × ${PR(b)} = ${n2s(a*b)}.`)}
  if(L===3){const a=nz(r,-4,4),b=nz(r,-3,3),c=nz(r,-6,6),d=nz(r,-6,6),v=a*b+c-d;return Q(`${fr(`(${E(n2s(a))})<sup>${n2s(b)}</sup> × ${E(n2s(c))}`,E(n2s(d)))} = ${E('?')}`,v,`En haut : ${n2s(a)} × ${PR(b)} + ${PR(c)} = ${n2s(a*b+c)}. Puis ${n2s(a*b+c)} − ${PR(d)} = ${n2s(v)}.`)}
  const k=ri(r,2,4),m=nz(r,-5,5),n=nz(r,-5,5),v=k+m-n;return Q(`${fr(`(${E('x')})<sup>${k}</sup> × ${E(`${n2s(m)}x`)}`,E(`${n2s(n)}x`))} = ${E('?x')}. Quel nombre remplace le ? ?`,v,`On additionne et on soustrait les exposants : ${k}x + ${PR(m)}x − ${PR(n)}x = ${v===0?'0':n2s(v)+'x'}.`)}},
 {id:'eq',t:'Équations avec exponentielle',g(r,L){
  const E=s=>`e<sup>${s}</sup>`;
  if(L===1){const a=nz(r,-9,9),b=nz(r,-9,9);return Q(`Résous ${E(`x${PM(a)}`)} = ${E(n2s(b))}`,b-a,`Deux exponentielles sont égales quand leurs exposants sont égaux. Donc x${PM(a)} = ${n2s(b)}, puis x = ${n2s(b-a)}.`)}
  if(L===2){const a=nz(r,-6,6),b=nz(r,-9,9),c=nz(r,-9,9);return FQ(`Résous ${E(PL([a,b]))} = ${E(n2s(c))}`,[c-b,a],`On égale les exposants : ${PL([a,b])} = ${n2s(c)}. Donc ${n2s(a)}x = ${n2s(c-b)}, puis x = ${fxs(c-b,a)}${SMP(c-b,a)}.`)}
  if(L===3){let a,c;do{a=nz(r,-6,6);c=nz(r,-6,6)}while(a===c);const b=nz(r,-9,9),d=nz(r,-9,9);return FQ(`Résous ${E(PL([a,b]))} = ${E(PL([c,d]))}`,[d-b,a-c],`On égale les exposants : ${PL([a,b])} = ${PL([c,d])}. Donc ${n2s(a-c)}x = ${n2s(d-b)}, puis x = ${fxs(d-b,a-c)}${SMP(d-b,a-c)}.`)}
  let p,q;do{p=nz(r,-5,5);q=nz(r,-5,5)}while(p>=q);const s=p+q,P=p*q,ans=SET(n2s(p),n2s(q));
  return CH(`Résous ${E(PL([1,-s,0]))} = ${E(n2s(-P))}`,mcq(r,ans,[SET(n2s(-p),n2s(-q)),SET(n2s(p)),SET()]),ans,`On égale les exposants : ${PL([1,-s,0])} = ${n2s(-P)}, soit ${quadG(1,-s,P)} = 0. On calcule Δ = ${s*s} − 4 × ${PR(P)} = ${(q-p)**2}. Racines : ${n2s(p)} et ${n2s(q)}.`)}},
 {id:'deriv',t:'Dériver avec l\'exponentielle',g(r,L){
  if(L===1){const a=nz(r,-6,6),b=nz(r,-6,6);return Q(`f(x) = ${n2s(a)}e<sup>x</sup>${PM(b)}x. Calcule f′(0).`,a+b,`(e<sup>x</sup>)′ = e<sup>x</sup>. Donc f′(x) = ${n2s(a)}e<sup>x</sup>${PM(b)}, et f′(0) = ${n2s(a)} × 1${PM(b)} = ${n2s(a+b)}.`)}
  if(L===2){const a=nz(r,-5,5),b=nz(r,-6,6);return Q(`f(x) = (${PL([a,b])})e<sup>x</sup>. Calcule f′(0).`,a+b,`Produit uv avec u = ${PL([a,b])}, u′ = ${n2s(a)} et v = v′ = e<sup>x</sup>. f′(x) = ${n2s(a)}e<sup>x</sup> + (${PL([a,b])})e<sup>x</sup> = (${PL([a,a+b])})e<sup>x</sup>. Donc f′(0) = ${n2s(a+b)}.`)}
  if(L===3){const a=nz(r,-5,5),b=nz(r,-9,9),k=nz(r,-4,4);return Q(`f(x) = e<sup>${PL([a,b])}</sup>. Calcule f′(x) pour x = ${fxs(-b,a)}.`,a,`(e<sup>ax+b</sup>)′ = a e<sup>ax+b</sup>, donc f′(x) = ${n2s(a)}e<sup>${PL([a,b])}</sup>. Pour x = ${fxs(-b,a)}, l'exposant vaut 0, et e<sup>0</sup> = 1. Donc f′ vaut ${n2s(a)}.`)}
  const a=ri(r,1,5),b=nz(r,-9,9);return FQ(`f(x) = (${PL([a,b])})e<sup>x</sup>. En quelle valeur x f atteint-elle son minimum ?`,[-(a+b),a],`f′(x) = (${PL([a,a+b])})e<sup>x</sup>. Comme e<sup>x</sup> > 0, f′ a le signe de ${PL([a,a+b])}, qui s'annule en x = ${fxs(-(a+b),a)}${SMP(-(a+b),a)}. Négative avant, positive après : c'est le minimum.`)}}
];
const TRV={0:['1','0'],30:['√3/2','1/2'],45:['√2/2','√2/2'],60:['1/2','√3/2'],90:['0','1'],120:['−1/2','√3/2'],135:['−√2/2','√2/2'],150:['−√3/2','1/2'],180:['−1','0'],210:['−√3/2','−1/2'],225:['−√2/2','−√2/2'],240:['−1/2','−√3/2'],270:['0','−1'],300:['1/2','−√3/2'],315:['√2/2','−√2/2'],330:['√3/2','−1/2']};
const TRALL=['0','1/2','√2/2','√3/2','1','−1/2','−√2/2','−√3/2','−1'];
const neg=s=>s==='0'?'0':s[0]==='−'?s.slice(1):'−'+s;
SKL.trigo1=[
 {id:'rad',t:'Degrés et radians',g(r,L){
  const D=pick(r,L===1?[15,18,20,30,36,45,60,72,90,120,180]:[135,150,210,225,240,270,300,315,330,360,540,105,165]);
  if(L<=2)return FQ(`Écris ${D}° en radians sous la forme kπ. Que vaut k ?`,[D,180],`180° correspondent à π rad. Donc ${D}° = ${fr(D,180)}π = ${piT(D,180)}.`);
  const [n,d]=pick(r,L===3?[[2,3],[3,4],[5,6],[5,4],[7,6],[3,2],[1,5],[2,5],[1,9],[4,3],[1,12],[5,12]]:[[11,6],[7,4],[5,3],[9,4],[13,6],[8,3],[7,12],[11,12],[7,5],[17,6],[9,5],[19,12]]);return Q(`Convertis ${n}π/${d} rad en degrés.`,180*n/d,`π rad = 180°, donc ${n}π/${d} rad = ${n} × 180 ÷ ${d} = ${180*n/d}°.`)}},
 {id:'princ',t:'Mesure principale',g(r,L){
  const d=pick(r,[2,3,4,6]),ns=[];for(let n=-d+1;n<=d;n++)if(gcd(n,d)===1||n===0)ns.push(n);let n0=pick(r,ns.filter(n=>n!==0));const k=L===1?1:L===2?pick(r,[1,2]):L===3?pick(r,[-1,-2,2]):pick(r,[3,-3,4,-4]),N=n0+2*k*d,ans=piT(n0,d);
  return CH(`Quelle est la mesure principale de ${piT(N,d)} ?`,mcq(r,ans,[piT(-n0,d),piT(n0+d,d),piT(n0-d,d),piT(n0+2*d,d)].filter(s=>s!==ans)),ans,`On enlève ou on ajoute des tours complets (2π, soit ${2*d}π/${d}) pour arriver dans ]−π ; π]. ${piT(N,d)} ${k>0?'−':'+'} ${Math.abs(k)} × 2π = ${fr(`${n2s(N)}π ${k>0?'−':'+'} ${Math.abs(2*k*d)}π`,d)} = ${ans}.`)}},
 {id:'val',t:'Cosinus et sinus',g(r,L){
  if(L<=3){const pool=L===1?[0,30,45,60,90]:L===2?[120,135,150,180]:[210,225,240,270,300,315,330],D=pick(r,pool),isC=r()<.5,v=TRV[D][isC?0:1],ang=L===3&&r()<.5?piT(D-360,180):piT(D,180);
   return CH(`Que vaut ${isC?'cos':'sin'}(${ang}) ?`,mcq(r,v,shuf(r,[neg(v),TRV[D][isC?1:0],neg(TRV[D][isC?1:0]),...TRALL]).filter(s=>s!==v)),v,`On place ${ang} sur le cercle trigonométrique (${D}°). ${isC?'Le cosinus est l\'abscisse':'Le sinus est l\'ordonnée'} du point : ${isC?'cos':'sin'}(${ang}) = ${v}.`)}
  const PO=[['cos','1/2',['−π/3','π/3']],['cos','−1/2',['−2π/3','2π/3']],['cos','√2/2',['−π/4','π/4']],['cos','−√2/2',['−3π/4','3π/4']],['sin','1/2',['π/6','5π/6']],['sin','√3/2',['π/3','2π/3']],['sin','−1/2',['−5π/6','−π/6']],['sin','√2/2',['π/4','3π/4']]],[f,v,s]=pick(r,PO),ot=pick(r,PO.filter(e=>e[1]===v&&e[0]!==f).concat(PO.filter(e=>e[0]===f&&e[1]!==v))),ans=SET(...s);
  return CH(`Résous ${f}(x) = ${v} dans ]−π ; π].`,mcq(r,ans,[SET(s[1]),SET(s[0]),SET(...ot[2])]),ans,`Sur le cercle trigonométrique, on trace ${f==='cos'?'la droite verticale x':'la droite horizontale y'} = ${v}. Elle coupe le cercle en deux points : ${s.join(' et ')}.`)}}
];
SKL.prodscal1=[
 {id:'coord',t:'Produit scalaire en coordonnées',g(r,L){
  const u=[nz(r,-7,7),nz(r,-7,7)],v=[nz(r,-7,7),nz(r,-7,7)];
  if(L===1)return Q(`u (${n2s(u[0])} ; ${n2s(u[1])}) et v (${n2s(v[0])} ; ${n2s(v[1])}). Calcule u · v.`,u[0]*v[0]+u[1]*v[1],`u · v = xx′ + yy′ = ${n2s(u[0])} × ${PR(v[0])} + ${PR(u[1])} × ${PR(v[1])} = ${n2s(u[0]*v[0])} + ${PR(u[1]*v[1])} = ${n2s(u[0]*v[0]+u[1]*v[1])}.`);
  if(L===2){const ok=r()<.5,k=nz(r,-3,3),w=ok?[-k*u[1],k*u[0]]:[-k*u[1]+pick(r,[-1,1]),k*u[0]],s=u[0]*w[0]+u[1]*w[1];return YN(`u (${n2s(u[0])} ; ${n2s(u[1])}) et v (${n2s(w[0])} ; ${n2s(w[1])}). Ces vecteurs sont-ils orthogonaux ?`,s===0,`u · v = ${n2s(u[0])} × ${PR(w[0])} + ${PR(u[1])} × ${PR(w[1])} = ${n2s(s)}. ${s===0?'Il est nul : les vecteurs sont orthogonaux.':'Il n\'est pas nul : ils ne sont pas orthogonaux.'}`)}
  if(L===3){const a=nz(r,-6,6),b=nz(r,-6,6),c=nz(r,-6,6);return FQ(`u (m ; ${n2s(a)}) et v (${n2s(b)} ; ${n2s(c)}). Pour quelle valeur de m ces vecteurs sont-ils orthogonaux ?`,[-a*c,b],`Orthogonaux si u · v = 0 : m × ${PR(b)} + ${PR(a)} × ${PR(c)} = 0. Donc ${n2s(b)}m = ${n2s(-a*c)}, puis m = ${fxs(-a*c,b)}${SMP(-a*c,b)}.`)}
  const A=[nz(r,-5,5),nz(r,-5,5)],B=[nz(r,-5,5),nz(r,-5,5)],C=[nz(r,-5,5),nz(r,-5,5)],ab=[B[0]-A[0],B[1]-A[1]],ac=[C[0]-A[0],C[1]-A[1]],s=ab[0]*ac[0]+ab[1]*ac[1];
  return Q(`A(${n2s(A[0])} ; ${n2s(A[1])}), B(${n2s(B[0])} ; ${n2s(B[1])}) et C(${n2s(C[0])} ; ${n2s(C[1])}). Calcule AB · AC.`,s,`AB (${n2s(ab[0])} ; ${n2s(ab[1])}) et AC (${n2s(ac[0])} ; ${n2s(ac[1])}). AB · AC = ${n2s(ab[0])} × ${PR(ac[0])} + ${PR(ab[1])} × ${PR(ac[1])} = ${n2s(s)}.`)}},
 {id:'angle',t:'Normes et angles',g(r,L){
  const a=ri(r,1,9),b=2*ri(r,1,6),th=pick(r,[0,60,90,120,180]),cs={0:1,60:.5,90:0,120:-.5,180:-1}[th],ps=a*b*cs;
  if(L===1)return Q(`‖u‖ = ${a}, ‖v‖ = ${b} et l'angle entre u et v mesure ${th}°. Calcule u · v.`,ps,`u · v = ‖u‖ × ‖v‖ × cos θ = ${a} × ${b} × cos(${th}°) = ${a*b} × ${NT(cs)} = ${NT(ps)}.`);
  if(L===2){const ans=`${th}°`;return CH(`‖u‖ = ${a}, ‖v‖ = ${b} et u · v = ${NT(ps)}. Quelle est la mesure de l'angle entre u et v ?`,['0°','60°','90°','120°','180°'],ans,`cos θ = ${fr('u · v','‖u‖ × ‖v‖')} = ${fr(NT(ps),a*b)} = ${NT(cs)}. Donc θ = ${th}°.`)}
  const s=nz(r,-20,20);
  if(L===3)return Q(`‖u‖ = ${a}, ‖v‖ = ${b} et u · v = ${n2s(s)}. Calcule ‖u + v‖².`,a*a+2*s+b*b,`‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖² = ${a*a} + 2 × ${PR(s)} + ${b*b} = ${a*a+2*s+b*b}.`);
  const N=a*a+2*s+b*b;if(N<0)return Q(`‖u‖ = ${a}, ‖v‖ = ${b} et u · v = 0. Calcule ‖u + v‖².`,a*a+b*b,`u et v sont orthogonaux : ‖u + v‖² = ${a*a} + ${b*b} = ${a*a+b*b}.`);
  return Q(`‖u‖ = ${a}, ‖v‖ = ${b} et ‖u + v‖² = ${N}. Calcule u · v.`,s,`Formule de polarisation : u · v = ${fr(1,2)}(‖u + v‖² − ‖u‖² − ‖v‖²). Calcul : u · v = (${N} − ${a*a} − ${b*b}) ÷ 2 = ${n2s(s)}.`)}},
 {id:'kashi',t:'Formule d\'Al-Kashi',g(r,L){
  const b=ri(r,2,9),c=ri(r,2,9);
  if(L<=2){const th=L===1?60:120,v=b*b+c*c+(L===1?-1:1)*b*c;return Q(`Dans le triangle ABC, AB = ${c}, AC = ${b} et l'angle Â mesure ${th}°. Calcule BC².`,v,`Al-Kashi : BC² = AB² + AC² − 2 × AB × AC × cos Â. BC² = ${c*c} + ${b*b} − 2 × ${c} × ${b} × ${L===1?'0,5':'(−0,5)'} = ${c*c+b*b} ${L===1?'−':'+'} ${b*c} = ${v}.`)}
  let a;do{a=ri(r,Math.abs(b-c)+1,b+c-1)}while(false);const n=b*b+c*c-a*a,D=2*b*c;
  if(L===3)return FQ(`Dans le triangle ABC, BC = ${a}, AC = ${b} et AB = ${c}. Calcule cos Â.`,[n,D],`On isole le cosinus dans Al-Kashi : cos Â = ${fr('AB² + AC² − BC²','2 × AB × AC')} = ${fr(`${c*c} + ${b*b} − ${a*a}`,`2 × ${c} × ${b}`)} = ${fxs(n,D)}${SMP(n,D)}.`);
  return YN(`Dans le triangle ABC, BC = ${a}, AC = ${b} et AB = ${c}. L'angle Â est-il obtus ?`,n<0,`Le cosinus de Â a le signe de AB² + AC² − BC² = ${c*c} + ${b*b} − ${a*a} = ${n2s(n)}. ${n<0?'Négatif : cos Â < 0, l\'angle est obtus.':n===0?'Nul : l\'angle est droit.':'Positif : cos Â > 0, l\'angle est aigu.'}`)}}
];
const CART=(a,b,c)=>`${TM(a,'x',true)}${TM(b,'y')}${c?PM(c):''} = 0`;
SKL.droites1=[
 {id:'cart',t:'Équations cartésiennes',g(r,L){
  const a=nz(r,-6,6),b=nz(r,-6,6),c=nz(r,-9,9),eq=CART(a,b,c);
  if(L===1){const x=nz(r,-5,5),ok=r()<.5,y0=ok&&(-a*x-c)%b===0?(-a*x-c)/b:nz(r,-5,5),v=a*x+b*y0+c;return YN(`Le point A(${n2s(x)} ; ${n2s(y0)}) est-il sur la droite d'équation ${eq} ?`,v===0,`On remplace : ${n2s(a)} × ${PR(x)} + ${PR(b)} × ${PR(y0)}${PM(c)} = ${n2s(v)}. ${v===0?'On trouve 0 : A est sur la droite.':'On ne trouve pas 0 : A n\'est pas sur la droite.'}`)}
  if(L===2){const ans=`(${n2s(-b)} ; ${n2s(a)})`;return CH(`Quel vecteur dirige la droite d'équation ${eq} ?`,mcq(r,ans,[`(${n2s(a)} ; ${n2s(b)})`,`(${n2s(b)} ; ${n2s(a)})`,`(${n2s(a)} ; ${n2s(-b)})`]),ans,`Une droite d'équation ax + by + c = 0 a pour vecteur directeur (−b ; a). Ici a = ${n2s(a)} et b = ${n2s(b)}, donc u ${ans}.`)}
  if(L===3){const x0=nz(r,-6,6),y0=nz(r,-6,6),p=nz(r,-5,5),q=nz(r,-5,5),C=-q*x0+p*y0;return Q(`La droite d passe par A(${n2s(x0)} ; ${n2s(y0)}) et a pour vecteur directeur u (${n2s(p)} ; ${n2s(q)}). Son équation s'écrit ${CART(q,-p,0).replace(' = 0','')} + c = 0. Que vaut c ?`,C,`Avec u (−b ; a) = (${n2s(p)} ; ${n2s(q)}), on a a = ${n2s(q)} et b = ${n2s(-p)}. A est sur d : ${n2s(q)} × ${PR(x0)} + ${PR(-p)} × ${PR(y0)} + c = 0. Donc c = ${n2s(C)}.`)}
  return FQ(`Quel est le coefficient directeur de la droite d'équation ${eq} ?`,[-a,b],`On isole y : ${n2s(b)}y = ${PL([-a,-c])}. On divise par ${PR(b)} : le coefficient de x devient ${fxs(-a,b)}${SMP(-a,b)}. C'est le coefficient directeur.`)}},
 {id:'normal',t:'Vecteur normal',g(r,L){
  const a=nz(r,-6,6),b=nz(r,-6,6),c=nz(r,-9,9);
  if(L===1){const ans=`(${n2s(a)} ; ${n2s(b)})`;return CH(`Quel est un vecteur normal à la droite d'équation ${CART(a,b,c)} ?`,mcq(r,ans,[`(${n2s(-b)} ; ${n2s(a)})`,`(${n2s(b)} ; ${n2s(a)})`,`(${n2s(a)} ; ${n2s(c)})`]),ans,`Une droite d'équation ax + by + c = 0 a pour vecteur normal n (a ; b). Ici n ${ans}.`)}
  if(L===2){const x0=nz(r,-6,6),y0=nz(r,-6,6),C=-a*x0-b*y0;return Q(`La droite d passe par A(${n2s(x0)} ; ${n2s(y0)}) et a pour vecteur normal n (${n2s(a)} ; ${n2s(b)}). Son équation s'écrit ${CART(a,b,0).replace(' = 0','')} + c = 0. Que vaut c ?`,C,`A est sur d : ${n2s(a)} × ${PR(x0)} + ${PR(b)} × ${PR(y0)} + c = 0. Donc c = ${n2s(C)}.`)}
  if(L===3){const ok=r()<.5,k=nz(r,-2,2),a2=ok?-k*b:-k*b+pick(r,[-1,1]),b2=k*a,s=a*a2+b*b2;return YN(`Les droites ${CART(a,b,c)} et ${CART(a2,b2,nz(r,-9,9))} sont-elles perpendiculaires ?`,s===0,`Vecteurs normaux : (${n2s(a)} ; ${n2s(b)}) et (${n2s(a2)} ; ${n2s(b2)}). Produit scalaire : ${n2s(a)} × ${PR(a2)} + ${PR(b)} × ${PR(b2)} = ${n2s(s)}. ${s===0?'Nul : les droites sont perpendiculaires.':'Non nul : elles ne sont pas perpendiculaires.'}`)}
  const x=nz(r,-6,6),y=nz(r,-6,6);let a2,b2;do{a2=nz(r,-5,5);b2=nz(r,-5,5)}while(a*b2-a2*b===0);const c1=-a*x-b*y,c2=-a2*x-b2*y;
  return Q(`Les droites ${CART(a,b,c1)} et ${CART(a2,b2,c2)} se coupent en un point. Quelle est son abscisse ?`,x,`On résout le système. On élimine y : on multiplie la 1re équation par ${PR(b2)} et la 2e par ${PR(b)}, puis on soustrait. On obtient ${n2s(a*b2-a2*b)}x = ${n2s(-(c1*b2-c2*b))}, donc x = ${n2s(x)}.`)}},
 {id:'cercle',t:'Équation d\'un cercle',g(r,L){
  const a=nz(r,-6,6),b=nz(r,-6,6),R=ri(r,1,9),C=`(x${PM(-a)})² + (y${PM(-b)})² = ${R*R}`;
  if(L===1)return Q(`Quel est le rayon du cercle d'équation ${C} ?`,R,`Équation du cercle de centre (a ; b) et de rayon R : (x − a)² + (y − b)² = R². Ici R² = ${R*R}, donc R = ${R}.`);
  if(L===2){const [p,q,h]=pick(r,TRIP.filter(t=>t[2]<=10)),ok=r()<.5,Rr=h,P=[a+p,b+(ok?q:q+1)],d=(P[0]-a)**2+(P[1]-b)**2;return YN(`Le point M(${n2s(P[0])} ; ${n2s(P[1])}) est-il sur le cercle d'équation (x${PM(-a)})² + (y${PM(-b)})² = ${Rr*Rr} ?`,d===Rr*Rr,`On remplace : (${n2s(P[0])}${PM(-a)})² + (${n2s(P[1])}${PM(-b)})² = ${(P[0]-a)**2} + ${(P[1]-b)**2} = ${d}. ${d===Rr*Rr?`On trouve ${Rr*Rr} : M est sur le cercle.`:`On ne trouve pas ${Rr*Rr} : M n'est pas sur le cercle.`}`)}
  const c=a*a+b*b-R*R,D=`x² + y²${PM(-2*a)}x${PM(-2*b)}y${PM(c)} = 0`.replace(' + 0 = 0',' = 0');
  if(L===3)return Q(`Le cercle a pour équation ${D}. Calcule le carré de son rayon R².`,R*R,`On complète les carrés : x²${PM(-2*a)}x = (x${PM(-a)})² − ${a*a} et y²${PM(-2*b)}y = (y${PM(-b)})² − ${b*b}. L'équation devient (x${PM(-a)})² + (y${PM(-b)})² = ${a*a} + ${b*b}${PM(-c)} = ${R*R}.`);
  const i=ri(r,0,1);return Q(`Le cercle a pour équation ${D}. Quelle est ${i?'l\'ordonnée':'l\'abscisse'} de son centre ?`,i?b:a,`On complète les carrés : x²${PM(-2*a)}x = (x${PM(-a)})² − ${a*a} et y²${PM(-2*b)}y = (y${PM(-b)})² − ${b*b}. Le centre est (${n2s(a)} ; ${n2s(b)}).`)}}
];
SKL.condi1=[
 {id:'arbre',t:'Arbres de probabilités',g(r,L){
  const a=ri(r,2,8)/10,b=ri(r,1,9)/10,c=ri(r,1,9)/10,I=rd(a*b),J=rd((1-a)*c),PB=rd(I+J),vis={visual:treeSvg(a,b,c)};
  if(L===1)return Q(`Calcule P(A ∩ B) à l'aide de l'arbre.`,I,`On multiplie les probabilités le long du chemin A puis B : P(A ∩ B) = P(A) × P<sub>A</sub>(B) = ${NT(a)} × ${NT(b)} = ${NT(I)}.`,vis);
  if(L===2)return Q(`Calcule P(Ā ∩ B̄) à l'aide de l'arbre.`,rd((1-a)*(1-c)),`Chemin Ā puis B̄ : P(Ā ∩ B̄) = ${NT(1-a)} × ${NT(1-c)} = ${NT((1-a)*(1-c))}.`,vis);
  if(L===3)return Q(`Calcule P(B) à l'aide de l'arbre.`,PB,`Formule des probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B). P(A ∩ B) = ${NT(a)} × ${NT(b)} = ${NT(I)} et P(Ā ∩ B) = ${NT(1-a)} × ${NT(c)} = ${NT(J)}. P(B) = ${NT(I)} + ${NT(J)} = ${NT(PB)}.`,vis);
  const n=Math.round(I*100),D=Math.round(PB*100);return FQ(`Calcule P<sub>B</sub>(A), la probabilité de A sachant B.`,[n,D],`P<sub>B</sub>(A) = ${fr('P(A ∩ B)','P(B)')}. P(A ∩ B) = ${NT(a)} × ${NT(b)} = ${NT(I)}. P(B) = ${NT(I)} + ${NT(1-a)} × ${NT(c)} = ${NT(PB)}. P<sub>B</sub>(A) = ${fr(NT(I),NT(PB))} = ${fr(n,D)}${SMP(n,D)}.`,vis)}},
 {id:'table',t:'Probabilités conditionnelles et tableaux',g(r,L){
  if(L<=3){const a=ri(r,5,40),b=ri(r,5,40),c=ri(r,5,40),d=ri(r,5,40),N=a+b+c+d,T=tbl([['','Sport (S)','Pas de sport','Total'],['Fille (F)',a,b,a+b],['Garçon',c,d,c+d],['Total',a+c,b+d,N]]),pre=`On choisit un élève au hasard.${T}`;
   if(L===1)return FQ(`${pre}Calcule P(F ∩ S).`,[a,N],`F ∩ S : les filles qui font du sport. ${a} sur ${N}. P(F ∩ S) = ${fr(a,N)}${SMP(a,N)}.`);
   if(L===2)return FQ(`${pre}Calcule P<sub>F</sub>(S), la probabilité qu'il fasse du sport sachant que c'est une fille.`,[a,a+b],`On se restreint aux filles : il y en a ${a+b}, dont ${a} font du sport. P<sub>F</sub>(S) = ${fr(a,a+b)}${SMP(a,a+b)}.`);
   return FQ(`${pre}Calcule P<sub>S</sub>(F), la probabilité que ce soit une fille sachant qu'il fait du sport.`,[a,a+c],`On se restreint aux sportifs : ${a+c} élèves, dont ${a} filles. P<sub>S</sub>(F) = ${fr(a,a+c)}${SMP(a,a+c)}.`)}
  const [pa,pb]=pick(r,[[.4,.25],[.5,.3],[.2,.5],[.6,.25],[.8,.5]]),N=200,nA=N*pa,nB=N*pb,ok=r()<.5,nI=Math.round(nA*pb)+(ok?0:pick(r,[-5,5])),pI=nI/N;
  return YN(`Sur ${N} élèves, ${nA} sont en internat (A), ${nB} font du théâtre (B), et ${nI} font les deux. Les événements A et B sont-ils indépendants ?`,ok,`P(A) = ${NT(pa)}, P(B) = ${NT(pb)}, donc P(A) × P(B) = ${NT(pa*pb)}. Et P(A ∩ B) = ${nI} ÷ ${N} = ${NT(pI)}. ${ok?'Égalité : A et B sont indépendants.':'Pas égal : A et B ne sont pas indépendants.'}`)}},
 {id:'indep',t:'Indépendance',g(r,L){
  const a=ri(r,1,9)/10,b=ri(r,1,9)/10;
  if(L===1)return Q(`A et B sont indépendants, P(A) = ${NT(a)} et P(B) = ${NT(b)}. Calcule P(A ∩ B).`,rd(a*b),`Indépendants : P(A ∩ B) = P(A) × P(B) = ${NT(a)} × ${NT(b)} = ${NT(a*b)}.`);
  if(L===2)return Q(`A et B sont indépendants, P(A) = ${NT(a)} et P(B) = ${NT(b)}. Calcule P(A ∪ B).`,rd(a+b-a*b),`P(A ∩ B) = ${NT(a)} × ${NT(b)} = ${NT(a*b)}. P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${NT(a)} + ${NT(b)} − ${NT(a*b)} = ${NT(a+b-a*b)}.`);
  if(L===3){const ok=r()<.5,pI=ok?rd(a*b):rd(a*b+pick(r,[.01,.02,-.01])),good=Math.abs(pI-a*b)<1e-9;return YN(`P(A) = ${NT(a)}, P(B) = ${NT(b)} et P(A ∩ B) = ${NT(pI)}. A et B sont-ils indépendants ?`,good,`P(A) × P(B) = ${NT(a)} × ${NT(b)} = ${NT(a*b)}. ${good?'C\'est égal à P(A ∩ B) : ils sont indépendants.':`C'est différent de ${NT(pI)} : ils ne sont pas indépendants.`}`)}
  const n=pick(r,[2,3]),p=pick(r,[.1,.2,.3,.4,.5]);return Q(`Un archer touche la cible avec une probabilité de ${NT(p)}. Il tire ${n} fois, les tirs sont indépendants. Quelle est la probabilité qu'il touche au moins une fois ?`,rd(1-(1-p)**n),`Le contraire : « il rate les ${n} tirs », de probabilité ${NT(1-p)}<sup>${n}</sup> = ${NT((1-p)**n)}. Donc P = 1 − ${NT((1-p)**n)} = ${NT(1-(1-p)**n)}.`)}}
];
SKL.va1=[
 {id:'loi',t:'Loi et espérance',g(r,L){
  const xs=shuf(r,[-3,-2,-1,0,1,2,3,4,5,6,8,10]).slice(0,4).sort((a,b)=>a-b);let ps;do{ps=[ri(r,1,6),ri(r,1,6),ri(r,1,6)];}while(ps.reduce((s,x)=>s+x,0)>9);ps.push(10-ps.reduce((s,x)=>s+x,0));ps=ps.map(p=>p/10);
  const E=rd(xs.reduce((s,x,i)=>s+x*ps[i],0)),E2=rd(xs.reduce((s,x,i)=>s+x*x*ps[i],0));
  if(L===1){const h=ri(r,0,3);return Q(`Loi de X (une probabilité est cachée) :${tbl([['x<sub>i</sub>',...xs.map(n2s)],['P(X = x<sub>i</sub>)',...ps.map((p,i)=>i===h?'?':NT(p))]])}Quelle est la probabilité cachée ?`,ps[h],`La somme des probabilités vaut 1. Probabilité cachée : 1 − (${ps.filter((_,i)=>i!==h).map(NT).join(' + ')}) = ${NT(ps[h])}.`)}
  const T=tbl([['x<sub>i</sub>',...xs.map(n2s)],['P(X = x<sub>i</sub>)',...ps.map(NT)]]);
  if(L===2){const k=xs[ri(r,1,2)],v=rd(xs.reduce((s,x,i)=>s+(x>=k?ps[i]:0),0));return Q(`Loi de X :${T}Calcule P(X ≥ ${n2s(k)}).`,v,`On additionne les probabilités des valeurs supérieures ou égales à ${n2s(k)} : ${xs.map((x,i)=>x>=k?NT(ps[i]):null).filter(Boolean).join(' + ')} = ${NT(v)}.`)}
  if(L===3)return Q(`Loi de X :${T}Calcule l'espérance E(X).`,E,`E(X) = somme des x<sub>i</sub> × p<sub>i</sub>. E(X) = ${xs.map((x,i)=>`${PR(x)} × ${NT(ps[i])}`).join(' + ')} = ${NT(E)}.`);
  return Q(`Loi de X :${T}On donne E(X) = ${NT(E)}. Calcule la variance V(X).`,rd(E2-E*E),`V(X) = E(X²) − E(X)². E(X²) = ${xs.map((x,i)=>`${x*x} × ${NT(ps[i])}`).join(' + ')} = ${NT(E2)}. V(X) = ${NT(E2)} − ${PR(E)}² = ${NT(E2-E*E)}.`)}},
 {id:'jeu',t:'Jeux et gains',g(r,L){
  const m=ri(r,1,5),g=pick(r,[5,10,20,50]),p=pick(r,[.05,.1,.2,.25]),Eg=rd(p*g-m);
  if(L===1)return Q(`Un jeu coûte ${m} €. On gagne ${g} € avec une probabilité de ${NT(p)}, sinon rien. Calcule l'espérance du gain algébrique G (en €).`,Eg,`Gain si on gagne : G = ${g} − ${m} = ${g-m}. Gain sinon : G = ${M}${m}. E(G) = ${g-m} × ${NT(p)} + ${PR(-m)} × ${NT(1-p)} = ${NT(Eg)}.`);
  if(L===2){const ans=Eg>0?'Favorable au joueur':Eg<0?'Défavorable au joueur':'Équitable';return CH(`Un jeu coûte ${m} €. On gagne ${g} € avec une probabilité de ${NT(p)}, sinon rien. Ce jeu est-il favorable au joueur ?`,['Favorable au joueur','Défavorable au joueur','Équitable'],ans,`E(G) = ${NT(p)} × ${g} − ${m} = ${NT(Eg)}. ${Eg>0?'Positive : en moyenne le joueur gagne.':Eg<0?'Négative : en moyenne le joueur perd.':'Nulle : le jeu est équitable.'}`)}
  if(L===3)return Q(`On gagne ${g} € avec une probabilité de ${NT(p)}, sinon rien. Quelle mise rend le jeu équitable (en €) ?`,rd(p*g),`Équitable si E(G) = 0. L'espérance du lot vaut ${NT(p)} × ${g} = ${NT(p*g)}. La mise doit être de ${NT(p*g)} €.`);
  const E=ri(r,-5,8)+pick(r,[0,.5]),a=nz(r,-4,4),b=nz(r,-9,9);return Q(`E(X) = ${NT(E)}. On pose Y = ${PL([a,b],'X')}. Calcule E(Y).`,rd(a*E+b),`L'espérance est linéaire : E(aX + b) = aE(X) + b. E(Y) = ${n2s(a)} × ${PR(E)}${PM(b)} = ${NT(a*E+b)}.`)}}
];

/* --- leçons --- */
const LL={
nombres2:`<p class="sub">Ranger les nombres dans des ensembles, écrire des intervalles.</p>
<h3>Les ensembles de nombres</h3>
<div class="rule">ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ</div>
<p>ℕ : entiers naturels (0, 1, 2…). ℤ : entiers relatifs (−3…). 𝔻 : décimaux (2,75). ℚ : quotients d'entiers (1/3). ℝ : tous les réels (√2, π).</p>
<h3>Intervalles</h3>
<p class="ex"><span class="note">Exemple</span>−2 < x ≤ 5 s'écrit x ∈ ]−2 ; 5]. Le crochet est tourné vers le nombre s'il est compris.</p>
<div class="rule">I ∩ J : dans I et dans J. I ∪ J : dans I ou dans J.</div>
<h3>Valeur absolue</h3>
<div class="rule">|a − b| est la distance entre a et b. |x − a| ≤ r ⟺ x ∈ [a − r ; a + r].</div>
<p class="tip">Coup de pouce : du côté de l'infini, le crochet est toujours ouvert.</p>`,
racines2:`<p class="sub">Puissances, racines carrées et fractions sans calculatrice.</p>
<h3>Puissances</h3>
<div class="rule">a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> ; a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup> ; (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup> ; a<sup>−n</sup> = 1/a<sup>n</sup></div>
<p class="ex"><span class="note">Exemple</span>8<sup>2</sup> = (2<sup>3</sup>)<sup>2</sup> = 2<sup>6</sup></p>
<h3>Racines carrées</h3>
<div class="rule">√(ab) = √a × √b et (√a)² = a, pour a et b positifs. Attention : √(a + b) ≠ √a + √b.</div>
<p class="ex"><span class="note">Exemple</span>√72 = √(36 × 2) = 6√2</p>
<p class="tip">Coup de pouce : pour simplifier une racine, cherche le plus grand carré parfait qui divise le nombre (4, 9, 16, 25, 36…).</p>`,
litteral2:`<p class="sub">Développer, factoriser, substituer.</p>
<h3>Identités remarquables</h3>
<div class="rule">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>(a + b)(a − b) = a² − b²</div>
<p class="ex"><span class="note">Exemple</span>(3x − 2)² = 9x² − 12x + 4</p>
<h3>Factoriser</h3>
<p>On cherche un facteur commun, ou on reconnaît une identité lue de droite à gauche.</p>
<p class="ex"><span class="note">Exemple</span>(x + 1)(2x − 3) + (x + 1)(x + 5) = (x + 1)(3x + 2)</p>
<p class="tip">Coup de pouce : un signe − devant une parenthèse change tous les signes à l'intérieur.</p>`,
equations2:`<p class="sub">Résoudre, c'est trouver toutes les solutions.</p>
<h3>Premier degré</h3>
<p>On regroupe les x d'un côté, les nombres de l'autre, puis on divise.</p>
<h3>Équation produit nul</h3>
<div class="rule">A × B = 0 ⟺ A = 0 ou B = 0</div>
<p class="ex"><span class="note">Exemple</span>(2x − 1)(x + 3) = 0 donne x = 1/2 ou x = −3, donc S = {−3 ; 1/2}.</p>
<h3>Inéquations</h3>
<div class="rule">Quand on multiplie ou divise par un nombre négatif, on change le sens de l'inégalité.</div>
<p class="tip">Coup de pouce : pour une inéquation produit, fais un tableau de signes.</p>`,
fonctions2:`<p class="sub">Image, antécédent, courbe, signe, variations, fonctions affines.</p>
<h3>1. Image et antécédent</h3>
<div class="rule">Si f(a) = b : b est l'image de a, et a est un antécédent de b.</div>
<p>Un nombre a une seule image, mais peut avoir 0, 1 ou plusieurs antécédents.</p>
<h3>2. Courbe représentative</h3>
<div class="rule">La courbe C<sub>f</sub> est formée des points M(x ; f(x)). Un point M(x ; y) est sur C<sub>f</sub> si et seulement si y = f(x).</div>
<p>Image : on part de x sur l'axe des abscisses, on monte jusqu'à la courbe, on lit l'ordonnée. Antécédents de k : on trace la droite horizontale y = k et on lit les abscisses des points d'intersection.</p>
<h3>3. Résoudre graphiquement une inéquation</h3>
<div class="rule">Les solutions de f(x) ≥ k sont les abscisses des points de C<sub>f</sub> situés au-dessus de la droite y = k (ou dessus). Pour f(x) > k, on exclut les points où f(x) = k : crochets ouverts.</div>
${fSvg([-2,0,1,3,2,1,-1,-2,-1],{h:1})}
<p class="ex"><span class="note">Exemple</span>Sur ce graphique, f(x) ≥ 1 pour S = [−2 ; 1], et f(x) > 1 pour S = ]−2 ; 1[. Pour f(x) < 1 : S = [−4 ; −2[ ∪ ]1 ; 4].</p>
<div class="rule">f(x) ≥ g(x) : on garde les abscisses des points où C<sub>f</sub> est au-dessus de C<sub>g</sub>.</div>
<h3>4. Tableau de signes</h3>
<div class="rule">Le tableau de signes indique, pour chaque x, si f(x) est positif (+), négatif (−) ou nul (0). Sur la courbe : f(x) > 0 quand C<sub>f</sub> est au-dessus de l'axe des abscisses, f(x) < 0 quand elle est en dessous, f(x) = 0 quand elle le coupe.</div>
<div class="rule">Signe de ax + b : il s'annule en x = ${fr('−b','a')}. À droite de cette valeur, ax + b est du signe de a ; à gauche, du signe contraire.</div>
<p class="ex"><span class="note">Exemple</span>f(x) = 2x − 6 s'annule en x = 3, et a = 2 est positif :</p>
${sgT(['−∞','','3','','+∞'],[['2x − 6',['','−','0','+','']]])}
<div class="rule">Pour un produit (ax + b)(cx + d) : une ligne par facteur, puis la règle des signes sur la dernière ligne.</div>
${sgT(['−∞','','−1','','2','','+∞'],[['x + 1',['','−','0','+','','+','']],['x − 2',['','−','','−','0','+','']],['produit',['','+','0','−','0','+','']]])}
<p>Donc (x + 1)(x − 2) ≤ 0 pour S = [−1 ; 2].</p>
<h3>5. Variations et tableau de variations</h3>
<div class="rule">f est croissante sur I si, pour tous a ≤ b de I, f(a) ≤ f(b) : elle conserve l'ordre, la courbe monte. f est décroissante sur I si, pour tous a ≤ b de I, f(a) ≥ f(b) : elle inverse l'ordre, la courbe descend.</div>
<div class="rule">Le tableau de variations résume ces sens avec des flèches ↗ et ↘. Sous chaque abscisse importante, on écrit son image.</div>
${vtT(['−4','−1','2','4'],['1','4','−2','3'],['↗','↘','↗'],[true,false,true])}
<div class="rule">M est le maximum de f sur I s'il existe a dans I tel que f(a) = M et f(x) ≤ M pour tout x de I. De même pour le minimum m : f(x) ≥ m.</div>
<p class="ex"><span class="note">Lecture</span>Ici, le maximum de f est 4, atteint en x = −1 ; le minimum est −2, atteint en x = 2. Pour tout x de [−4 ; 4] : −2 ≤ f(x) ≤ 4.</p>
<p class="tip">Coup de pouce : le maximum est une valeur de y, pas de x.</p>
<h3>6. Fonctions affines</h3>
<div class="rule">Une fonction affine s'écrit f(x) = ax + b. Sa courbe est une droite. a est le coefficient directeur, b l'ordonnée à l'origine.</div>
<div class="rule">Lire b : c'est l'ordonnée du point où la droite coupe l'axe des ordonnées. Lire a : à partir d'un point de la droite, on avance de 1 vers la droite et on compte de combien on monte (+) ou on descend (−).</div>
${lSvg(2,1,-1,{step:true})}
<p class="ex"><span class="note">Exemple</span>La droite coupe l'axe des ordonnées en −1, donc b = −1. On avance de 1, on monte de 2 : a = 2. Donc f(x) = 2x − 1.</p>
<div class="rule">À partir de deux images : a = ${fr('f(x₂) − f(x₁)','x₂ − x₁')}, puis on trouve b en remplaçant dans f(x₁) = a × x₁ + b.</div>
<p class="ex"><span class="note">Exemple</span>f(1) = 5 et f(3) = 9.</p>
<p>a = ${fr('9 − 5','3 − 1')}<br>a = ${fr('4','2')}<br>a = 2</p>
<p>f(1) = 5<br>2 × 1 + b = 5<br>b = 5 − 2<br>b = 3</p>
<p>Donc f(x) = 2x + 3.</p>
<div class="rule">Si a > 0, f est croissante ; si a < 0, f est décroissante ; si a = 0, f est constante.</div>
<p class="tip">Coup de pouce : vérifie toujours ton résultat avec la deuxième image : 2 × 3 + 3 = 9. ✓</p>`,
reference2:`<p class="sub">Carré, inverse et fonctions affines.</p>
<h3>Fonction carré</h3>
<div class="rule">x ↦ x² est décroissante sur ]−∞ ; 0] et croissante sur [0 ; +∞[. Son minimum est 0.</div>
<p class="ex"><span class="note">Exemple</span>x² = 9 ⟺ x = −3 ou x = 3.</p>
<h3>Fonction inverse</h3>
<div class="rule">x ↦ 1/x est décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[.</div>
<h3>Fonctions affines</h3>
<div class="rule">f(x) = ax + b, avec a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁).</div>
<p class="tip">Coup de pouce : une fonction décroissante inverse l'ordre.</p>`,
vecteurs2:`<p class="sub">Déplacements, sommes et colinéarité.</p>
<h3>Coordonnées</h3>
<div class="rule">AB (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>) : « arrivée moins départ ».</div>
<h3>Opérations</h3>
<p>On calcule coordonnée par coordonnée : si u (2 ; −1), alors 3u (6 ; −3).</p>
<h3>Colinéarité</h3>
<div class="rule">u (x ; y) et v (x′ ; y′) sont colinéaires ⟺ xy′ − x′y = 0.</div>
<p class="ex"><span class="note">Exemple</span>u (2 ; 3) et v (−4 ; −6) : 2 × (−6) − (−4) × 3 = 0. Colinéaires.</p>
<p class="tip">Coup de pouce : ABCD est un parallélogramme si et seulement si AB = DC (en vecteurs).</p>`,
droites2:`<p class="sub">Calculer dans un repère.</p>
<h3>Milieu et distance</h3>
<div class="rule">Milieu : ((x<sub>A</sub> + x<sub>B</sub>)/2 ; (y<sub>A</sub> + y<sub>B</sub>)/2). Distance : AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²).</div>
<h3>Équation réduite</h3>
<div class="rule">y = mx + p, avec m = (y<sub>B</sub> − y<sub>A</sub>) ÷ (x<sub>B</sub> − x<sub>A</sub>).</div>
<p>Pour trouver p, on remplace x et y par les coordonnées d'un point de la droite.</p>
<h3>Systèmes</h3>
<p>Par substitution, ou par combinaison : on multiplie les équations pour éliminer une inconnue.</p>
<p class="tip">Coup de pouce : vérifie toujours ta solution dans les deux équations.</p>`,
evol2:`<p class="sub">Pourcentages, hausses et baisses.</p>
<h3>Coefficient multiplicateur</h3>
<div class="rule">Hausse de t % : × (1 + t/100). Baisse de t % : × (1 − t/100).</div>
<p class="ex"><span class="note">Exemple</span>Baisse de 15 % : × 0,85.</p>
<h3>Évolutions successives</h3>
<div class="rule">On multiplie les coefficients. Les pourcentages ne s'additionnent pas.</div>
<p class="ex"><span class="note">Exemple</span>+20 % puis −20 % : 1,2 × 0,8 = 0,96, soit −4 %.</p>
<h3>Évolution réciproque</h3>
<p>Pour revenir à la valeur de départ, on multiplie par 1/CM.</p>
<p class="tip">Coup de pouce : taux = (CM − 1) × 100.</p>`,
stats2:`<p class="sub">Résumer une série de données.</p>
<h3>Moyenne</h3>
<div class="rule">Moyenne = (somme des valeurs × effectifs) ÷ effectif total.</div>
<h3>Médiane et quartiles</h3>
<p>On range les valeurs. La médiane partage la série en deux moitiés. Q₁ est la plus petite valeur telle qu'au moins 25 % des données sont inférieures ou égales ; Q₃ pour 75 %.</p>
<div class="rule">Écart interquartile : Q₃ − Q₁. Étendue : max − min.</div>
<p class="tip">Coup de pouce : pour Q₁, calcule n ÷ 4 et arrondis à l'entier supérieur pour avoir son rang.</p>`,
probas2:`<p class="sub">Calculer la chance qu'un événement se produise.</p>
<div class="rule">P(${OV('A')}) = 1 − P(A)<br>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</div>
<h3>Équiprobabilité</h3>
<p>P(A) = nombre d'issues favorables ÷ nombre d'issues possibles.</p>
<p class="ex"><span class="note">Exemple</span>Deux dés : 36 issues. Somme 7 : 6 issues, donc P = 6/36 = 1/6.</p>
<p class="tip">Coup de pouce : « au moins un » se calcule souvent avec l'événement contraire.</p>`,
degre1:`<p class="sub">Trinômes ax² + bx + c.</p>
<h3>Discriminant</h3>
<div class="rule">Δ = b² − 4ac. Si Δ > 0 : deux racines x = (−b ± √Δ) ÷ (2a). Si Δ = 0 : une racine −b/(2a). Si Δ < 0 : aucune.</div>
<h3>Forme canonique</h3>
<div class="rule">f(x) = a(x − α)² + β, avec α = −b/(2a) et β = f(α). Le sommet est S(α ; β).</div>
<h3>Signe</h3>
<p>Le trinôme est du signe de a, sauf entre les racines.</p>
<p class="ex"><span class="note">Exemple</span>x² − 5x + 6 < 0 : racines 2 et 3, a > 0, donc S = ]2 ; 3[.</p>
<p class="tip">Coup de pouce : si a > 0, la parabole est tournée vers le haut.</p>`,
suites1:`<p class="sub">Des listes de nombres qui suivent une règle.</p>
<h3>Suites arithmétiques</h3>
<div class="rule">u<sub>n+1</sub> = u<sub>n</sub> + r ; u<sub>n</sub> = u<sub>0</sub> + nr<br>Somme = nombre de termes × (premier + dernier) ÷ 2</div>
<h3>Suites géométriques</h3>
<div class="rule">u<sub>n+1</sub> = q × u<sub>n</sub> ; u<sub>n</sub> = u<sub>0</sub> × q<sup>n</sup><br>1 + q + … + q<sup>n</sup> = (1 − q<sup>n+1</sup>) ÷ (1 − q)</div>
<p class="ex"><span class="note">Exemple</span>u<sub>0</sub> = 3, q = 2 : u<sub>4</sub> = 3 × 2<sup>4</sup> = 48.</p>
<p class="tip">Coup de pouce : de u<sub>0</sub> à u<sub>n</sub>, il y a n + 1 termes.</p>`,
deriv1:`<p class="sub">La pente de la courbe en un point.</p>
<h3>Nombre dérivé</h3>
<p>f′(a) est la limite du taux de variation (f(a + h) − f(a)) ÷ h quand h tend vers 0. C'est le coefficient directeur de la tangente.</p>
<h3>Dérivées usuelles</h3>
<div class="rule">(xⁿ)′ = nxⁿ⁻¹ ; (1/x)′ = −1/x² ; (√x)′ = 1/(2√x)<br>(u + v)′ = u′ + v′ ; (uv)′ = u′v + uv′ ; (u/v)′ = (u′v − uv′)/v²</div>
<h3>Tangente</h3>
<div class="rule">y = f′(a)(x − a) + f(a)</div>
<p class="tip">Coup de pouce : la dérivée d'une constante est 0.</p>`,
variations1:`<p class="sub">Le signe de f′ donne les variations de f.</p>
<div class="rule">f′ > 0 sur I : f croissante sur I. f′ < 0 sur I : f décroissante sur I.</div>
<h3>Extremum</h3>
<p>Si f′ s'annule en a en changeant de signe, f a un extremum local en a.</p>
<p class="ex"><span class="note">Exemple</span>f(x) = x³ − 3x : f′(x) = 3(x − 1)(x + 1). Maximum local en −1, minimum local en 1.</p>
<p class="tip">Coup de pouce : fais toujours le tableau de signes de f′, puis le tableau de variations de f.</p>`,
expo1:`<p class="sub">La fonction égale à sa dérivée.</p>
<div class="rule">exp′ = exp, e<sup>0</sup> = 1, et e<sup>x</sup> > 0 pour tout x.</div>
<h3>Règles</h3>
<div class="rule">e<sup>a</sup> × e<sup>b</sup> = e<sup>a+b</sup> ; e<sup>a</sup> ÷ e<sup>b</sup> = e<sup>a−b</sup> ; (e<sup>a</sup>)<sup>n</sup> = e<sup>na</sup> ; e<sup>a</sup> = e<sup>b</sup> ⟺ a = b</div>
<h3>Dérivée</h3>
<div class="rule">(e<sup>ax+b</sup>)′ = a e<sup>ax+b</sup></div>
<p class="tip">Coup de pouce : dans (ax + b)e<sup>x</sup>, la dérivée a le signe du facteur polynôme, car e<sup>x</sup> > 0.</p>`,
trigo1:`<p class="sub">Le cercle trigonométrique.</p>
<div class="rule">π rad = 180°. Tout réel x repère un point M du cercle : cos x est son abscisse, sin x son ordonnée.</div>
<h3>Valeurs à connaître</h3>
<p>cos(π/6) = √3/2, cos(π/4) = √2/2, cos(π/3) = 1/2. sin(π/6) = 1/2, sin(π/4) = √2/2, sin(π/3) = √3/2.</p>
<h3>Mesure principale</h3>
<p>On ajoute ou retire des multiples de 2π pour arriver dans ]−π ; π].</p>
<p class="ex"><span class="note">Exemple</span>17π/6 − 2π = 5π/6.</p>
<p class="tip">Coup de pouce : dessine le cercle et place le point avant de répondre.</p>`,
prodscal1:`<p class="sub">Un produit de deux vecteurs qui donne un nombre.</p>
<div class="rule">u · v = xx′ + yy′ = ‖u‖ × ‖v‖ × cos(u, v)</div>
<div class="rule">u et v sont orthogonaux ⟺ u · v = 0</div>
<h3>Al-Kashi</h3>
<div class="rule">BC² = AB² + AC² − 2 × AB × AC × cos Â</div>
<p class="ex"><span class="note">Exemple</span>AB = 3, AC = 4, Â = 60° : BC² = 9 + 16 − 12 = 13.</p>
<p class="tip">Coup de pouce : ‖u + v‖² = ‖u‖² + 2 u · v + ‖v‖².</p>`,
droites1:`<p class="sub">Droites et cercles dans un repère orthonormé.</p>
<div class="rule">Droite ax + by + c = 0 : vecteur directeur (−b ; a), vecteur normal (a ; b).</div>
<p>Pour trouver c, on remplace x et y par les coordonnées d'un point de la droite.</p>
<h3>Cercle</h3>
<div class="rule">Centre (a ; b), rayon R : (x − a)² + (y − b)² = R²</div>
<p class="ex"><span class="note">Exemple</span>x² + y² − 4x + 2y − 4 = 0 donne (x − 2)² + (y + 1)² = 9 : centre (2 ; −1), rayon 3.</p>
<p class="tip">Coup de pouce : x² − 2ax = (x − a)² − a².</p>`,
condi1:`<p class="sub">Probabilités quand on sait déjà quelque chose.</p>
<div class="rule">P<sub>A</sub>(B) = P(A ∩ B) ÷ P(A)</div>
<h3>Arbres</h3>
<p>On multiplie le long d'un chemin. La somme des branches issues d'un même nœud vaut 1.</p>
<div class="rule">Probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B)</div>
<h3>Indépendance</h3>
<div class="rule">A et B indépendants ⟺ P(A ∩ B) = P(A) × P(B)</div>
<p class="tip">Coup de pouce : « sachant F », on ne regarde que la ligne (ou la colonne) F du tableau.</p>`,
va1:`<p class="sub">Associer un nombre à chaque issue.</p>
<p>La loi de X donne la probabilité de chaque valeur. La somme des probabilités vaut 1.</p>
<div class="rule">E(X) = Σ x<sub>i</sub> × p<sub>i</sub> ; V(X) = E(X²) − E(X)²</div>
<div class="rule">E(aX + b) = aE(X) + b</div>
<h3>Jeux</h3>
<p>Un jeu est équitable si l'espérance du gain vaut 0, favorable si elle est positive.</p>
<p class="tip">Coup de pouce : le gain algébrique tient compte de la mise (gain − mise).</p>`
};


/* ===================== Rédaction pas à pas ===================== */
const RDX=(()=>{
const B=BigInt,gB=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
function R(n,d=1n){if(d===0n)throw'div0';if(d<0n){n=-n;d=-d}const g=gB(n,d)||1n;return{n:n/g,d:d/g}}
const isR=v=>typeof v==='object',toF=v=>isR(v)?Number(v.n)/Number(v.d):v;
function op(o,a,b){if(isR(a)&&isR(b)){if(o==='+')return R(a.n*b.d+b.n*a.d,a.d*b.d);if(o==='-')return R(a.n*b.d-b.n*a.d,a.d*b.d);if(o==='*')return R(a.n*b.n,a.d*b.d);if(o==='/')return R(a.n*b.d,a.d*b.n);
  if(o==='^'&&b.d===1n&&b.n>=-30n&&b.n<=30n){let e=b.n<0n?-b.n:b.n,r=R(1n);for(let i=0n;i<e;i++)r=op('*',r,a);return b.n<0n?op('/',R(1n),r):r}}
  const x=toF(a),y=toF(b);if(o==='/'&&y===0)throw'div0';return o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?x/y:Math.pow(x,y)}
function brace(s,i){let d=0;for(let j=i;j<s.length;j++){if(s[j]==='{')d++;else if(s[j]==='}'){d--;if(!d)return[s.slice(i+1,j),j+1]}}throw'brace'}
function arg(s,i){if(s[i]==='{')return brace(s,i);if(s[i]==='\\'){const m=s.slice(i).match(/^\\[a-zA-Z]+/);return[m[0],i+m[0].length]}return[s[i]||'',i+1]}
function tex2a(s){s=s.replace(/\\text\{\s*ou\s*\}|\\mathrm\{\s*ou\s*\}|\\operatorname\{ou\}/g,'|').replace(/ou/g,'|').replace(/\\left|\\right|\\[,;!:]|\\ |~|\\mathrm\{([^}]*)\}/g,(m,g)=>g||'').replace(/\\cdot|\\times/g,'*').replace(/\\div/g,'/').replace(/[−–]/g,'-').replace(/\{,\}/g,'.').replace(/,/g,'.').replace(/\\placeholder(\[[^\]]*\])?\{\}/g,'?').replace(/×/g,'*').replace(/÷/g,'/');
  let o='';for(let i=0;i<s.length;){
    const fm=s.slice(i).match(/^\\[dt]?frac/);if(fm){i+=fm[0].length;let a,b;[a,i]=arg(s,i);[b,i]=arg(s,i);o+=`((${tex2a(a)})/(${tex2a(b)}))`;continue}
    if(s.startsWith('\\sqrt',i)){i+=5;let a;[a,i]=arg(s,i);o+=`sqrt(${tex2a(a)})`;continue}
    if(s[i]==='^'){let a;[a,i]=arg(s,i+1);o+=`^(${tex2a(a)})`;continue}
    if(s[i]==='{'){let a;[a,i]=brace(s,i);o+=`(${tex2a(a)})`;continue}
    if(s[i]==='\\')throw'cmd';o+=s[i];i++}
  return o}
function parse(a){const t=[];let i=0;
  while(i<a.length){const c=a[i];if(/\s/.test(c)){i++;continue}
    if(/[0-9.]/.test(c)){let j=i;while(j<a.length&&/[0-9.]/.test(a[j]))j++;const v=a.slice(i,j);if(v==='.'||(v.match(/\./g)||[]).length>1)throw'num';t.push({k:'n',v});i=j;continue}
    if(a.startsWith('sqrt',i)){t.push({k:'f'});i+=4;continue}
    if(c==='x'||c==='X'){t.push({k:'x'});i++;continue}
    if('+-*/^()'.includes(c)){t.push({k:c});i++;continue}throw'char'}
  const u=[];for(const q of t){const p=u[u.length-1];if(p&&(p.k==='n'||p.k==='x'||p.k===')')&&(q.k==='n'||q.k==='x'||q.k==='('||q.k==='f'))u.push({k:'*',imp:1});u.push(q)}
  let p=0;const pk=()=>u[p],eat=k=>{if(!u[p]||u[p].k!==k)throw'syntax';p++};
  const E=()=>{let l=T();while(pk()&&(pk().k==='+'||pk().k==='-')){const o=u[p++].k;l={o,a:l,b:T()}}return l};
  const T=()=>{let l=F();while(pk()&&(pk().k==='*'||pk().k==='/')){const q=u[p++];l={o:q.k,a:l,b:F(),imp:q.imp}}return l};
  const F=()=>{if(pk()&&(pk().k==='-'||pk().k==='+')){const o=u[p++].k,v=F();return o==='-'?{o:'neg',a:v}:v}return P()};
  const P=()=>{const b=A();if(pk()&&pk().k==='^'){p++;return{o:'^',a:b,b:F()}}return b};
  const A=()=>{const q=pk();if(!q)throw'end';if(q.k==='n'){p++;return{o:'num',v:q.v}}if(q.k==='x'){p++;return{o:'x'}}
    if(q.k==='f'){p++;eat('(');const a=E();eat(')');return{o:'sqrt',a}}if(q.k==='('){p++;const a=E();eat(')');return{o:'par',a}}throw'syntax'};
  if(!u.length)throw'empty';const tr=E();if(p!==u.length)throw'syntax';return tr}
function isq(n){if(n<0n)return null;const r=B(Math.round(Math.sqrt(Number(n))));return r*r===n?r:null}
function ev(n,x){switch(n.o){case'num':{const[a,b='']=n.v.split('.');return R(B((a||'0')+b),10n**B(b.length))}case'x':return x;case'par':return ev(n.a,x);
  case'neg':{const v=ev(n.a,x);return isR(v)?R(-v.n,v.d):-v}case'sqrt':{const v=ev(n.a,x);if(toF(v)<0)throw'sqrt';if(isR(v)){const a=isq(v.n),b=isq(v.d);if(a!==null&&b!==null)return R(a,b)}return Math.sqrt(toF(v))}
  default:return op(n.o,ev(n.a,x),ev(n.b,x))}}
const same=(a,b)=>isR(a)&&isR(b)?a.n===b.n&&a.d===b.d:Math.abs(toF(a)-toF(b))<=1e-9*Math.max(1,Math.abs(toF(a)));
const XS=[R(3n,7n),R(-5n,4n),R(11n,3n)];
function eqv(t1,t2){for(const x of XS){let a=null,b=null;try{a=ev(t1,x)}catch(e){}try{b=ev(t2,x)}catch(e){}if(a===null||b===null){if(a!==b)return false;continue}if(!same(a,b))return false}return true}
function coefs(e){const f=x=>op('-',ev(e.L,x),ev(e.R,x)),y=[0n,1n,2n,3n].map(k=>f(R(k)));
  const d1=[op('-',y[1],y[0]),op('-',y[2],y[1]),op('-',y[3],y[2])],d2=[op('-',d1[1],d1[0]),op('-',d1[2],d1[1])];if(!same(op('-',d2[1],d2[0]),R(0n)))return null;
  const a=op('/',d2[0],R(2n)),c=y[0],b=op('-',d1[0],a),y5=f(R(5n));if(!same(y5,op('+',op('+',op('*',a,R(25n)),op('*',b,R(5n))),c)))return null;return[a,b,c]}
function roots(e){const k=coefs(e);if(!k)throw'deg';const[a,b,c]=k,z=R(0n);
  if(same(a,z)){if(same(b,z))return same(c,z)?'all':[];return[toF(op('/',op('-',z,c),b))]}
  const D=toF(op('-',op('*',b,b),op('*',R(4n),op('*',a,c))));if(D<-1e-12)return[];const A2=2*toF(a),bf=toF(b);if(Math.abs(D)<1e-12)return[-bf/A2];const q=Math.sqrt(D);return[(-bf-q)/A2,(-bf+q)/A2]}
function solveL(parts){let out=[];for(const e of parts){const v=roots(e);if(v==='all')return'all';out.push(...v)}out.sort((p,q)=>p-q);return out.filter((v,i)=>!i||Math.abs(v-out[i-1])>1e-9)}
const setSame=(p,q)=>p==='all'||q==='all'?p===q:p.length===q.length&&p.every((v,i)=>Math.abs(v-q[i])<1e-9*Math.max(1,Math.abs(v)));
const hasX=n=>!!n&&(n.o==='x'||hasX(n.a)||hasX(n.b));
const prodZero=e=>{const l=un(e.L);return intV(e.R)===0n&&l.o==='*'&&hasX(l.a)&&hasX(l.b)};
const un=n=>{while(n&&n.o==='par')n=n.a;return n};
function intV(n){n=un(n);if(!n)return null;if(n.o==='num'&&!n.v.includes('.'))return B(n.v);if(n.o==='neg'){const v=intV(n.a);return v===null?null:-v}return null}
function fracP(n){n=un(n);let s=1n;if(n.o==='neg'){s=-1n;n=un(n.a)}if(n.o!=='/')return null;const a=intV(n.a),b=intV(n.b);return a===null||b===null?null:{n:s*a,d:b}}
const irr=n=>{if(intV(n)!==null)return true;const f=fracP(n);return!!f&&f.d>1n&&f.n!==0n&&gB(f.n,f.d)===1n};
function terms(n,out=[]){n=un(n);if(n.o==='+'||n.o==='-'){terms(n.a,out);terms(n.b,out)}else out.push(n);return out}
function sameDen(n){const t=terms(n);if(t.length>=2){const fs=t.map(x=>{let y=un(x);if(y.o==='neg')y=y.a;return fracP(y)});if(fs.every(Boolean)&&fs.every(f=>f.d===fs[0].d))return true}
  const f=un(n);if(f.o==='/'&&intV(f.b)!==null&&terms(f.a).length>=2)return true;return false}
const hasProd=n=>{n=un(n);if(!n||!n.o)return false;if(n.o==='*'&&!n.imp)return true;return!!((n.a&&hasProd(n.a))||(n.b&&hasProd(n.b)))};
function decomp(n){let f=false;(function w(m){if(!m||f)return;if(m.o==='/'&&hasProd(m.a)&&hasProd(m.b))f=true;w(m.a);w(m.b)})(n);return f}
function mono(n){n=un(n);if(n.o==='neg')n=un(n.a);const dg=m=>{m=un(m);if(m.o==='x')return 1;if(m.o==='^'&&un(m.a).o==='x'){const e=intV(m.b);return e!==null&&e>=2n?Number(e):-1}return-1};
  if(n.o==='num')return 0;const d=dg(n);if(d>0)return d;if(n.o==='*'&&un(n.a).o==='num'){const d2=dg(n.b);if(d2>0)return d2}return-1}
function polyF(n){const ds=terms(n).map(mono);return ds.every(d=>d>=0)&&new Set(ds).size===ds.length}
function xeq1(e){return un(e.L).o==='x'&&(irr(e.R)||un(e.R).o==='num'||(un(e.R).o==='neg'&&un(un(e.R).a).o==='num'))}
function xeq(t){return t.every(xeq1)}
function pEq(a){const s=a.split('=');if(s.length!==2)throw'eqsign';return{L:parse(s[0]),R:parse(s[1])}}
function pLine(lat,isEq){let a=tex2a(lat).trim();if(!isEq){a=a.replace(/^=+/,'');if(a.includes('=')||a.includes('|'))throw'eqsign';return parse(a)}return a.split('|').map(x=>x.trim()).filter(Boolean).map(pEq)}
function check(ex,lats){const isEq=ex.kind==='eq',res=lats.map(()=>({ok:true}));let st;
  if(isEq)st=ex.a.split('|').map(pEq);else st=parse(ex.a);
  const ls0=isEq?solveL(st):null;let trees=[];
  for(let i=0;i<lats.length;i++){let t;try{t=pLine(lats[i],isEq)}catch(e){res[i]={ok:false,m:isEq?'Je ne comprends pas cette ligne : écris une égalité avec un seul signe = (ou deux égalités séparées par « ou »).':'Je ne comprends pas cette écriture.'};return{ok:false,res,msg:`Ligne ${i+1} : ${res[i].m}`}}
    let good;try{good=isEq?setSame(ls0,solveL(t)):eqv(st,t)}catch(e){good=false}
    if(!good){res[i]={ok:false,m:isEq?'cette équation n\'a plus la même solution que celle d\'avant.':'ce n\'est plus égal à la ligne d\'avant.'};return{ok:false,res,msg:`Ligne ${i+1} : ${res[i].m}`}}
    trees.push(t)}
  const last=trees[trees.length-1],fin=ex.final;
  if((ex.rules||[]).includes('steps1')&&trees.length<2)return{ok:false,res,msg:'Tout est juste, mais détaille au moins une étape avant le résultat.'};
  if((ex.rules||[]).includes('sameden')&&!trees.slice(0,-1).some(sameDen)&&!(trees.length===1&&sameDen(last)))return{ok:false,res,msg:'Tout est juste, mais il manque l\'étape où les fractions ont le même dénominateur.'};
  if((ex.rules||[]).includes('facto')&&!trees.some(t=>t.some(prodZero)))return{ok:false,res,msg:'Tout est juste, mais il faut factoriser pour obtenir une équation « produit = 0 » avant de conclure.'};
  if((ex.rules||[]).includes('split')&&!trees.some(t=>t.length>1))return{ok:false,res,msg:'Tout est juste, mais écris l\'étape avec les deux cas : « … = … ou … = … ».'};
  if((ex.rules||[]).includes('decomp')&&!trees.some(decomp))return{ok:false,res,msg:'Tout est juste, mais décompose le numérateur et le dénominateur en produits pour simplifier avant de multiplier.'};
  const fm={frac:[t=>irr(t),'une fraction irréductible (ou un entier)'],int:[t=>intV(t)!==null,'un nombre entier'],poly:[t=>polyF(t),'une expression développée et réduite'],xeq:[t=>xeq(t),'« x = … » (ou « x = … ou x = … ») avec des fractions irréductibles ou des entiers']}[fin];
  if(fm&&!fm[0](last))return{ok:false,res,msg:`Tout est juste, mais ta dernière ligne doit être ${fm[1]}.`};
  return{ok:true,res,msg:''}}
return{check,parse,tex2a,eqv,solveL,pEq}})();

/* --- énoncés à rédiger --- */
const RDG=(()=>{
const lcmR=(a,b)=>a/gcd(a,b)*b,red=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]};
const fH=(n,d)=>d===1?(n<0?M+(-n):String(n)):(n<0?M:'')+fr(Math.abs(n),d),fA=(n,d)=>`((${n})/(${d}))`;
const nH=v=>v<0?`(${M}${-v})`:String(v),nA=v=>v<0?`(${v})`:String(v);
const X=(c,k)=>k===0?String(Math.abs(c)):(Math.abs(c)===1?'':Math.abs(c))+'x'+(k===2?'²':k===3?'³':'');
function tH(ts){let s='';ts.forEach(([c,k],i)=>{if(c===0&&ts.length>1)return;s+=(s?(c<0?` ${M} `:' + '):(c<0?M:''))+X(c,k)});return s||'0'}
const pTerms=P=>{const t=[];for(let k=P.length-1;k>=0;k--)if(P[k])t.push([P[k],k]);return t.length?t:[[0,0]]};
const pMul=(A,Bp)=>{const o=Array(A.length+Bp.length-1).fill(0);A.forEach((a,i)=>Bp.forEach((b,j)=>o[i+j]+=a*b));return o};
const pAdd=(A,Bp,s=1)=>{const o=Array(Math.max(A.length,Bp.length)).fill(0);A.forEach((a,i)=>o[i]+=a);Bp.forEach((b,i)=>o[i]+=s*b);return o};
const lH=(a,b)=>tH([[a,1],[b,0]]),lA=(a,b)=>`(${a}*x+(${b}))`;
const nz=(r,a,b)=>{let v;do{v=ri(r,a,b)}while(!v);return v};
const G={};
G.fsum=(r,lv)=>{const col=lv<=1;let b,d;if(col){b=ri(r,2,7);d=b*ri(r,2,4)}else{do{b=ri(r,2,9);d=ri(r,2,12)}while(b===d||d%b===0||b%d===0||lcmR(b,d)>60)}
  const a=ri(r,1,2*b-1),c=ri(r,1,d-1),D=lcmR(b,d),a2=a*D/b,c2=c*D/d;let minus=lv>=1&&r()<.4&&a2>c2;
  const N=minus?a2-c2:a2+c2,[rn,rd]=red(N,D),sg=minus?M:'+',sol=[];
  if(b!==D)sol.push(`${fr(a2,D)} ${sg} ${fr(c2,D)}`);sol.push(fr(N,D));if(rd!==D)sol.push(fH(rn,rd));
  return{kind:'x',a:`${fA(a,b)}${minus?'-':'+'}${fA(c,d)}`,html:`${fr(a,b)} ${sg} ${fr(c,d)}`,sol,rules:lv<=2?['sameden']:[],final:'frac',cons:'Calcule en détaillant tes étapes. Donne le résultat sous forme de fraction irréductible.'}};
G.fprod=(r,lv)=>{const P=[2,3,5,7],p=pick(r,P),q=pick(r,P),a1=ri(r,1,5),b1=ri(r,2,7),c1=ri(r,1,5),d1=ri(r,2,7),A=p*a1,Bb=q*b1,C=q*c1,Dd=p*d1,[rn,rd]=red(A*C,Bb*Dd);
  const sol=[fr(`${p} × ${a1} × ${q} × ${c1}`,`${q} × ${b1} × ${p} × ${d1}`),fr(`${a1} × ${c1}`,`${b1} × ${d1}`),fr(a1*c1,b1*d1)];if(rd!==b1*d1)sol.push(fH(rn,rd));
  return{kind:'x',a:`${fA(A,Bb)}*${fA(C,Dd)}`,html:`${fr(A,Bb)} × ${fr(C,Dd)}`,sol,rules:lv<=3?['decomp']:[],final:'frac',cons:'Calcule en simplifiant avant de multiplier : décompose en produits. Donne une fraction irréductible.'}};
G.calc=(r,lv)=>{const neg=lv>=1&&r()<.6,v=()=>neg?nz(r,-9,9):ri(r,2,9),a=v(),b=v(),c=v(),d=v(),f=ri(r,0,2);
  if(f===0)return{kind:'x',a:`${nA(a)}+${nA(b)}*${nA(c)}`,html:`${nH(a)} + ${nH(b)} × ${nH(c)}`,sol:[`${nH(a)} + ${nH(b*c)}`,String(a+b*c).replace('-',M)],rules:lv<=3?['steps1']:[],final:'int',cons:'Calcule en respectant les priorités, une étape par ligne.'};
  if(f===1)return{kind:'x',a:`${nA(a)}*(${nA(b)}-${nA(c)})+${nA(d)}`,html:`${nH(a)} × (${nH(b)} ${M} ${nH(c)}) + ${nH(d)}`,sol:[`${nH(a)} × ${nH(b-c)} + ${nH(d)}`,`${nH(a*(b-c))} + ${nH(d)}`,String(a*(b-c)+d).replace('-',M)],rules:lv<=3?['steps1']:[],final:'int',cons:'Calcule en respectant les priorités, une étape par ligne.'};
  return{kind:'x',a:`(${nA(a)}-${nA(b)})*(${nA(c)}+${nA(d)})`,html:`(${nH(a)} ${M} ${nH(b)}) × (${nH(c)} + ${nH(d)})`,sol:[`${nH(a-b)} × ${nH(c+d)}`,String((a-b)*(c+d)).replace('-',M)],rules:lv<=3?['steps1']:[],final:'int',cons:'Calcule en respectant les priorités, une étape par ligne.'}};
G.eq=(r,lv)=>{const a=nz(r,-9,9);let c=r()<.4?0:nz(r,-9,9);if(c===a)c=0;let b=nz(r,-12,12),d;let xn,xd=1;
  if(lv<=2||r()<.5){xn=ri(r,-9,9);d=a*xn+b-c*xn}else{d=nz(r,-15,15);[xn,xd]=red(d-b,a-c);if(xd<0){xn=-xn;xd=-xd}}
  const A=a-c,Dd=d-b,sol=[];if(c!==0)sol.push(`${lH(A,0).replace(' + 0','')} = ${Dd<0?M+(-Dd):Dd}`);else sol.push(`${X(A,1).replace(/^$/,'')}${A<0&&!X(A,1).startsWith(M)?'':''} = ${Dd<0?M+(-Dd):Dd}`);
  sol[0]=`${A<0?M:''}${Math.abs(A)===1?'':Math.abs(A)}x = ${Dd<0?M+(-Dd):Dd}`;sol.push(`x = ${fH(xn,xd)}`);
  return{kind:'eq',a:`${lA(a,b)}=${c?lA(c,d):`(${d})`}`,html:`${lH(a,b)} = ${c?lH(c,d):(d<0?M+(-d):d)}`,sol,rules:lv<=3?['steps1']:[],final:'xeq',cons:'Résous l\'équation en détaillant tes étapes. Termine par « x = … ».'}};
G.dev=(r,lv)=>{const s=(lo,hi)=>nz(r,lo,hi);let A,html,a,mid,res;
  if(lv<=1){const k=ri(r,2,7),p=s(1,6),q=s(-9,9),c=s(-6,6),d=s(-9,9);a=`${k}*${lA(p,q)}+(${c})*x+(${d})`;html=`${k}(${lH(p,q)}) ${tH([[c,1],[d,0]]).startsWith(M)?'':'+ '}${tH([[c,1],[d,0]])}`;mid=tH([[k*p,1],[k*q,0],[c,1],[d,0]]);res=[[k*p+c,1],[k*q+d,0]]}
  else{const f=lv===2?pick(r,['kd','pp']):lv===3?pick(r,['sq','ab','pp']):pick(r,['sqpp','ksq','pp']);
    const p=s(1,6),q=s(-9,9),u=s(-6,6),v=s(-9,9);
    if(f==='kd'){const k=ri(r,2,6);a=`${k}*${lA(p,q)}-${lA(u,v)}`;html=`${k}(${lH(p,q)}) ${M} (${lH(u,v)})`;mid=tH([[k*p,1],[k*q,0],[-u,1],[-v,0]]);res=pTerms(pAdd([k*q,k*p],[v,u],-1))}
    else if(f==='pp'){a=`${lA(p,q)}*${lA(u,v)}`;html=`(${lH(p,q)})(${lH(u,v)})`;mid=tH([[p*u,2],[p*v,1],[q*u,1],[q*v,0]]);res=pTerms(pMul([q,p],[v,u]))}
    else if(f==='sq'){a=`${lA(p,q)}^2`;html=`(${lH(p,q)})²`;mid=tH([[p*p,2],[2*p*q,1],[q*q,0]]);res=pTerms(pMul([q,p],[q,p]))}
    else if(f==='ab'){const qq=Math.abs(q);a=`${lA(p,qq)}*${lA(p,-qq)}`;html=`(${lH(p,qq)})(${lH(p,-qq)})`;mid=tH([[p*p,2],[-qq*qq,0]]);res=pTerms(pMul([qq,p],[-qq,p]))}
    else if(f==='ksq'){const k=s(-4,4);a=`${k}*${lA(p,q)}^2`;html=`${k<0?M+(-k):k}(${lH(p,q)})²`;const sq=pMul([q,p],[q,p]);mid=`${k<0?M+(-k):k}(${tH(pTerms(sq))})`;res=pTerms(sq.map(z=>z*k))}
    else{const P1=pMul([q,p],[q,p]),P2=pMul([v,u],[s(-5,5),s(1,4)]);const w=P2;a=`${lA(p,q)}^2-(${w[2]}*x^2+(${w[1]})*x+(${w[0]}))`;html=`(${lH(p,q)})² ${M} (${tH(pTerms(w))})`;mid=`${tH(pTerms(P1))} ${M} (${tH(pTerms(w))})`;res=pTerms(pAdd(P1,w,-1))}}
  return{kind:'x',a,html,sol:[mid,tH(res)],rules:[],final:'poly',cons:'Développe et réduis en détaillant tes étapes.'}};
G.eqf=(r,lv)=>{const pl=(a,b)=>lH(a,b).replace(/ \+ 0$/,''),s=(lo,hi)=>nz(r,lo,hi);
  const ff=(n,d)=>{let[p,q]=red(n,d);if(q<0){p=-p;q=-q}return fH(p,q)};const t=ri(r,0,3);
  if(t===0){const a=ri(r,1,4),b=s(-9,9);let c,d,e,f2;do{c=ri(r,1,6);d=s(-9,9);e=ri(r,1,6);f2=s(-9,9)}while(c===e);const k=c-e,m=d-f2,F=pl(a,b);
    return{kind:'eq',a:`${lA(a,b)}*${lA(c,d)}=${lA(a,b)}*${lA(e,f2)}`,html:`(${F})(${pl(c,d)}) = (${F})(${pl(e,f2)})`,sol:[`(${F})(${pl(c,d)}) ${M} (${F})(${pl(e,f2)}) = 0`,`(${F})[(${pl(c,d)}) ${M} (${pl(e,f2)})] = 0`,`(${F})(${pl(k,m)}) = 0`,`${F} = 0 ou ${pl(k,m)} = 0`,`x = ${ff(-b,a)} ou x = ${ff(-m,k)}`],rules:lv<=3?['facto']:[],final:'xeq',cons:'Résous l\'équation en détaillant. Ne simplifie pas par la parenthèse commune : factorise. Écris « ou » avec la touche ou.'}}
  if(t===1){const a=ri(r,1,4),b=s(-9,9),n=ri(r,2,9),F=pl(a,b);return{kind:'eq',a:`${lA(a,b)}^2=${n*n}`,html:`(${F})² = ${n*n}`,sol:[`${F} = ${n} ou ${F} = ${M}${n}`,`x = ${ff(n-b,a)} ou x = ${ff(-n-b,a)}`],rules:lv<=3?['split']:[],final:'xeq',cons:'Résous l\'équation en détaillant tes étapes. Écris « ou » avec la touche ou.'}}
  if(t===2){const k=ri(r,2,9),m=ri(r,2,9);return{kind:'eq',a:`${k}*x^2=${m}*x`,html:`${k}x² = ${m}x`,sol:[`${k}x² ${M} ${m}x = 0`,`x(${pl(k,-m)}) = 0`,`x = 0 ou ${pl(k,-m)} = 0`,`x = 0 ou x = ${ff(m,k)}`],rules:lv<=3?['facto']:[],final:'xeq',cons:'Résous l\'équation. Attention : on ne divise jamais par x !'}}
  const a=ri(r,1,4),b=s(-9,9);let c,d;do{c=ri(r,1,4);d=s(-9,9)}while(c===a);const p1=[a-c,b-d],p2=[a+c,b+d],F=pl(a,b),Gg=pl(c,d);
  return{kind:'eq',a:`${lA(a,b)}^2-${lA(c,d)}^2=0`,html:`(${F})² ${M} (${Gg})² = 0`,sol:[`[(${F}) ${M} (${Gg})][(${F}) + (${Gg})] = 0`,`(${pl(...p1)})(${pl(...p2)}) = 0`,`x = ${ff(-p1[1],p1[0])} ou x = ${ff(-p2[1],p2[0])}`],rules:lv<=3?['facto']:[],final:'xeq',cons:'Résous l\'équation : factorise avec a² − b², puis produit nul. Écris « ou » avec la touche ou.'}};
const MAP={'6e/fractions':['fsum'],'5e/calcul5':['calc'],'5e/relatifs':['calc'],'5e/fractions5':['fsum'],'5e/litteral5':['dev'],'4e/relatifs4':['calc'],'4e/fractions4':['fsum','fprod'],'4e/litteral':['dev'],'4e/equations':['eq'],'3e/litteral3':['dev'],'3e/equations3':['eq','eqf','eqf'],'2de/nombres2':['fsum','fprod'],'2de/litteral2':['dev'],'2de/equations2':['eq','eqf']};
const LV={'6e':0,'5e':1,'4e':2,'3e':3,'2de':4,'1re':5};
return{has:(L,ch)=>!!MAP[L.id+'/'+ch.id],make:(L,ch,r)=>{const g=pick(r,MAP[L.id+'/'+ch.id]);return G[g](r,LV[L.id]??3)},G}})();

let mlP=null;
function loadML(){return mlP||(mlP=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='lib/mathlive/mathlive.min.js';
  s.onload=()=>{try{const F=window.MathfieldElement;F.fontsDirectory=new URL('lib/mathlive/fonts/',location.href).href;F.soundsDirectory=null;F.decimalSeparator=',';
    const kb=window.mathVirtualKeyboard;kb.layouts=[{label:'maths',rows:[
      ['7','8','9',{latex:'\\frac{#@}{#?}',label:'<span style="display:inline-flex;flex-direction:column;line-height:.9;font-size:.8em">▢<span style="border-top:1.5px solid;width:1em"></span>▢</span>',class:'small'},'(',')'],
      ['4','5','6',{latex:'\\times',label:'×'},{latex:'\\div',label:'÷'},'x'],
      ['1','2','3','+','-',{latex:'#@^{2}',label:'a²'}],
      ['0',{latex:'{,}',label:','},'=',{latex:'\\text{ ou }',label:'ou'},{latex:'\\sqrt{#0}',label:'√'},'[left]','[right]','[backspace]']]}];
    }catch(e){}ok()};s.onerror=()=>{mlP=null;ko()};document.head.appendChild(s)}))}
function startRedac(L,ch,R){app.innerHTML=`<a class="crumb" href="#lecon-${L.id}-${ch.id}">${ch.title}</a><p class="hint">Chargement du clavier de maths…</p>`;
  loadML().then(()=>R?runRedac(L,ch,R.i,R.score,R.seen):runRedac(L,ch,0,0,[])).catch(()=>{app.innerHTML+=`<p class="hint">Le clavier de maths n'a pas pu se charger. Vérifie ta connexion puis réessaie.</p>`})}
function runRedac(L,ch,i,score,seen){const N=5;keyHandler=null;if(i>=N||!i)srDel();
  if(i>=N){app.innerHTML=`<a class="crumb" href="#lecon-${L.id}-${ch.id}">${ch.title}</a><section class="card rd-end" style="--c:${L.hex}"><h1>${score} / ${N} rédactions justes</h1><p>${score===N?'Rédaction impeccable, bravo !':score>=3?'Bien rédigé. Relis les corrections pour les autres.':'Reprends les corrections, puis retente : la rédaction s\'apprend en la refaisant.'}</p><div class="cta-row"><button class="btn" type="button" id="rdAgain">Encore 5 calculs</button><a class="btn ghost" href="#lecon-${L.id}-${ch.id}">Retour au chapitre</a></div></section>`;
    $('#rdAgain').onclick=()=>runRedac(L,ch,0,0,[]);return}
  let ex,k=0;do{ex=RDG.make(L,ch,Math.random);k++}while(seen.includes(ex.a)&&k<20);seen.push(ex.a);
  const isEq=ex.kind==='eq';
  app.innerHTML=`<a class="crumb" href="#lecon-${L.id}-${ch.id}">${ch.title}</a>
  <section class="rd card" style="--c:${L.hex}"><div class="rd-top"><span class="rd-k">Rédiger pas à pas</span><span class="rd-n">${i+1} / ${N}</span></div>
  <p class="rd-cons">${ex.cons}</p>
  <div class="rd-start">${isEq?'':'<span class="rd-eq">A =</span>'}<span class="rd-ex">${ex.html}</span></div>
  <div class="rd-lines"></div>
  <div class="rd-btns"><button class="btn ghost" type="button" id="rdAdd">+ Ligne suivante</button><button class="btn" type="button" id="rdOk">Valider ma rédaction</button></div>
  <p class="rd-help">Une étape par ligne. Tu peux sauter des étapes si tu es sûr de toi${(ex.rules||[]).length?', mais certaines sont obligatoires à ton niveau':''}. Sur ordinateur : « / » pour une fraction, « ^ » pour une puissance, Entrée pour passer à la ligne.</p>
  <div class="rd-fb" aria-live="polite"></div></section>`;
  const box=$('.rd-lines'),fb=$('.rd-fb');let done=false;
  const add=(focus=true)=>{const row=document.createElement('div');row.className='rd-row';row.innerHTML=`${isEq?'':'<span class="rd-eq">=</span>'}<math-field class="rd-mf" math-virtual-keyboard-policy="auto" aria-label="Ligne ${box.children.length+1}"></math-field><span class="rd-mark" aria-hidden="true"></span><button type="button" class="rd-del" aria-label="Supprimer cette ligne">×</button>`;
    box.appendChild(row);const mf=row.querySelector('math-field');try{mf.menuItems=[];mf.smartFence=true}catch(e){}
    mf.addEventListener('keydown',e=>{if(e.key==='Enter'&&!done){e.preventDefault();add()}});
    row.querySelector('.rd-del').onclick=()=>{if(box.children.length>1){row.remove()}else{mf.value=''}};if(focus)setTimeout(()=>mf.focus(),30);return mf};
  add(false);
  $('#rdAdd').onclick=()=>add();
  $('#rdOk').onclick=()=>{if(done)return;const rows=[...box.querySelectorAll('.rd-row')],lats=rows.map(r=>r.querySelector('math-field').value.trim());
    const filled=rows.filter((r,j)=>lats[j]),L2=lats.filter(Boolean);if(!L2.length){fb.innerHTML='<p class="rd-msg ko">Écris au moins une ligne.</p>';return}
    rows.forEach((r,j)=>{if(!lats[j])r.remove()});
    let res;try{res=RDX.check(ex,L2)}catch(e){res={ok:false,res:L2.map(()=>({ok:true})),msg:'Je n\'arrive pas à lire ta rédaction. Vérifie chaque ligne.'}}
    filled.forEach((r,j)=>{const m=r.querySelector('.rd-mark'),rr=res.res[j]||{ok:true};r.classList.toggle('ok',rr.ok&&res.res.slice(0,j+1).every(z=>z.ok));r.classList.toggle('ko',!rr.ok);m.textContent=!rr.ok?'✗':res.res.slice(0,j).every(z=>z.ok)?'✓':''});
    if(!res.ok&&res.res.every(z=>z.ok)&&res.msg.startsWith('Tout est juste')){/* étapes ou forme : on laisse corriger une fois */}
    done=true;filled.forEach(r=>r.querySelector('math-field').setAttribute('read-only',''));const ok=res.ok;const g=award(ok);srPut({k:'redac',l:L.id,c:ch.id,i:i+1,score:score+(ok?1:0),seen});
    fb.innerHTML=`<p class="rd-msg ${ok?'ok':'ko'}">${ok?`Rédaction juste ! ${g?`+${g} XP`:''}`:SAN(res.msg)}</p>
      <div class="rd-sol"><span class="rd-k">${ok?'Une rédaction possible':'La correction'}</span><div class="rd-col"><div>${isEq?'':'A = '}${ex.html}</div>${ex.sol.map(l=>`<div>${isEq?'':'= '}${l}</div>`).join('')}</div></div>
      <button class="btn" type="button" id="rdNext">${i+1<N?'Calcul suivant':'Voir mon score'}</button>`;
    $('#rdAdd').disabled=true;$('#rdOk').disabled=true;try{window.mathVirtualKeyboard.hide()}catch(e){}
    $('#rdNext').onclick=()=>{runRedac(L,ch,i+1,score+(ok?1:0),seen);scrollTo(0,0)};setTimeout(()=>$('#rdNext').scrollIntoView({block:'nearest',behavior:'smooth'}),80)};
}
function renderChapter(L,ch){
  const key=L.id+'/'+ch.id,b=S.best[key]||0,idx=L.chapters.indexOf(ch)+1,nx=Math.min(4,b+1),rd=RDG.has(L,ch);let n=0;
  const step=(t,d,btn,main)=>`<section class="ch-step${main?' main':''}"><span class="cs-n" aria-hidden="true">${++n}</span><div class="cs-t"><h2>${t}</h2>${d}</div>${btn}</section>`;
  const pills=[1,2,3,4].map(p=>{const done=b>=p,open=p===1||b>=p-1;return`<button type="button" class="pil ${done?'done':open?'open':'lock'}" style="--pc:${PAL[p].c}" ${open?`data-p="${p}"`:`data-skip="${p}"`} title="${PAL[p].nm} : ${done?'validé, rejouer':open?'à valider':'verrouillé, tenter en 5/5'}"><span aria-hidden="true">${p===4?DIA:'★'.repeat(p)}</span>${PAL[p].nm}</button>`}).join('');
  const hasRes=hasCours(L,ch)||feuillesCard(L,ch)||LESSONS[ch.id];
  app.innerHTML=`<a class="crumb" href="#niveau-${L.id}">Cahier de ${L.label}</a>
  <section class="ch-head" style="--c:${L.hex}"><span class="ch-num">Chapitre ${idx}</span><h1>${ch.title}</h1></section>
  ${hasRes?`<details class="ch-res"><summary>${diapoCard(L,ch)?'Le cours, le diaporama et les feuilles du chapitre':'Le cours et les feuilles du chapitre'}</summary><div class="ch-res-in">${hasCours(L,ch)?coursCard(L,ch):''}${diapoCard(L,ch)}${feuillesCard(L,ch)}${LESSONS[ch.id]?`<details class="card lesson-d"><summary>Lire le cours ici${L.cycle==='lycee'?' (en détail)':''}</summary><div class="lesson lesson-in">${LESSONS[ch.id]}</div></details>`:''}</div></details>`:''}
  ${srCard(L,ch)}<div class="ch-steps" style="--c:${L.hex}">
  ${step("S'entraîner",`<p>${b>=4?'Tous les paliers sont validés. Rejoue le Diamant pour garder la main.':`Prochain palier : <b>${PAL[nx].nm}</b>. ${nx===4?'5 bonnes réponses sur 5.':'4 bonnes réponses sur 5 pour le valider.'}`}</p><div class="pils" role="group" aria-label="Les paliers">${pills}</div>`,`<button class="btn big" type="button" data-p="${nx}">${b===0?'Commencer':b>=4?'Rejouer':'Continuer'}</button>`,true)}
  ${rd?step('Rédiger','<p>5 calculs à écrire ligne par ligne, comme sur ta copie. Chaque étape est vérifiée.</p>','<button class="btn ghost" type="button" id="redac">Commencer</button>'):''}
  <details class="ch-step ch-more"><summary><span class="cs-n" aria-hidden="true">${++n}</span><div class="cs-t"><h2>Plus d'exercices</h2><p>Par notion, ou une feuille à faire sur ton cahier.</p></div><span class="btn ghost cs-open" aria-hidden="true">Ouvrir</span></summary><div class="ch-more-in">
  <h3 class="h3s">Par notion</h3>
  <p class="hint">Chaque jauge monte avec tes bonnes réponses. « Maîtrisé » demande le palier Diamant.</p>
  <ul class="skills">${ch.skills.map(s=>{const m=mastery(skKey(L,ch,s));return`<li class="skill"><div class="sk-top"><b>${s.t}</b><span class="sk-l">${mLabel(m)}</span></div><span class="jauge" role="img" aria-label="${m} sur 100"><i style="width:${m}%"></i></span><button class="sk-btn" data-s="${s.id}" type="button">S'entraîner sur cette notion</button></li>`}).join('')}</ul>
  <h3 class="h3s">Sur ton cahier</h3>
  <div class="card exam-card"><p>Une feuille d'exercices à faire sur ton cahier, avec la correction cachée sous chaque exercice.</p><button class="btn ghost" type="button" id="feuille">Générer une feuille</button></div>
  ${profOk()?`<div class="cta-row" style="margin:10px 0 0"><a class="btn ghost" href="#projo-${L.id}-${ch.id}">Projeter ce chapitre en classe</a></div>`:''}
  </div></details>
  ${step('Se tester',`<p>Contrôle blanc : 10 questions corrigées à la fin, note sur 20.${(S.exams||{})[key]!=null?` Ta meilleure note : <b>${S.exams[key]}/20</b>.`:''}</p>`,'<button class="btn ghost" type="button" id="exam">Lancer</button>')}
  </div>
`;
  app.querySelectorAll('[data-p]').forEach(bt=>bt.onclick=()=>startSkillSession(L,ch,{palier:+bt.dataset.p}));
  app.querySelectorAll('[data-skip]').forEach(bt=>bt.onclick=()=>startSkillSession(L,ch,{palier:+bt.dataset.skip,skip:true}));
  app.querySelectorAll('[data-s]').forEach(bt=>bt.onclick=()=>startSkillSession(L,ch,{skill:bt.dataset.s}));
  srBind();$('#exam').onclick=()=>startExam(L,ch);
  $('#feuille').onclick=()=>renderFeuille(L,ch);const rdb=$('#redac');if(rdb)rdb.onclick=()=>startRedac(L,ch);
}
const essaiRate=k=>{S.tent=S.tent||{};S.tent[k]=(S.tent[k]||0)+1};
/* après une série : les questions ratées avec leur correction, le cours, et les notions à retravailler */
function erreursHTML(L,ch,ko,seule){
  if(!ko.length)return'';const ids=[...new Set(ko.map(r=>r.s))],nm=id=>(ch.skills.find(s=>s.id===id)||{}).t||'';
  const cours=hasCours(L,ch)||LESSONS[ch.id];
  return`<section class="card err-c"><h2>${ko.length>1?`Tes ${ko.length} erreurs, corrigées`:'Ton erreur, corrigée'}</h2><div class="corr-list">${ko.map((r,i)=>corrItem(r,`Erreur ${i+1}`,nm(r.s),i===0)).join('')}</div>
  ${cours||!seule?`<div class="err-b">${cours?'<button class="btn ghost" type="button" id="errC">Revoir le cours</button>':''}${seule?'':ids.map(id=>`<button class="btn ghost" type="button" data-rt="${id}">Retravailler : ${nm(id)}</button>`).join('')}</div>`:''}</section>`;
}
function erreursBind(L,ch){
  app.querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>startSkillSession(L,ch,{skill:b.dataset.rt}));
  const c=$('#errC');if(c)c.onclick=()=>{const h='#lecon-'+L.id+'-'+ch.id,go=()=>{const d=$('.ch-res');if(!d)return;d.open=true;const e=$('.lesson-d',d);if(e)e.open=true;d.scrollIntoView()};
    if(location.hash===h)route();else location.hash=h;setTimeout(go,60)};
}
function startSkillSession(L,ch,mode,R){
  combo=0;const res=R?R.res.map(r=>typeof r==='object'?r:{ok:r}):[];let i=res.length,gained=R?R.gained:0;const key=L.id+'/'+ch.id,b0=S.best[key]||0,lvl=R?R.lvl:mode.palier||mode.lvl||Math.min(4,b0+1);
  const pool=R?R.pool.map(id=>ch.skills.find(s=>s.id===id)):mode.skill?[ch.skills.find(s=>s.id===mode.skill)]:shuf(Math.random,ch.skills);
  const sr=R||{k:'skill',l:L.id,c:ch.id,mode,lvl,pool:pool.map(s=>s.id),sd:[0,0,0,0,0].map(srSeed),res:[],gained:0};if(!R)srPut(sr);
  const title=mode.skill?pool[0].t:ch.title;
  app.innerHTML=`<section class="session"><div class="sess-top"><button class="quit" type="button" id="quit">Quitter</button><h1>${title}</h1><span class="ptag" style="--pc:${PAL[lvl].c}">${PAL[lvl].nm}</span></div>
  <div class="segs">${'<i></i>'.repeat(5)}</div><div class="combo" id="combo" aria-live="polite"></div><div class="card" id="qh"></div></section>`;
  $('#quit').onclick=()=>{location.hash='lecon-'+L.id+'-'+ch.id;route()};window.scrollTo(0,0);
  const segs=[...app.querySelectorAll('.segs i')];
  segs.forEach((s,k)=>{if(k<i)s.classList.add(res[k].ok?'ok':'ko')});const vu=res.filter(r=>r.q).map(r=>qKey(r.q));
  function next(){
    if(i>=5)return finish();
    segs.forEach((s,k)=>s.classList.toggle('cur',k===i));
    $('#combo').textContent=combo>=3?`Série de ${combo} : bonus +5 XP`:'';
    const sk=pool[i%pool.length],q=neuve(r=>sk.g(r,lvl),sr.sd[i],vu);
    mountQ($('#qh'),q,{onAnswer(ok,rep){res.push({ok,q,v:rep,s:sk.id});segs[i].classList.remove('cur');segs[i].classList.add(ok?'ok':'ko');updMastery(skKey(L,ch,sk),ok,lvl);schedRev(skKey(L,ch,sk),ok,lvl);const g=award(ok,5*(lvl-1));gained+=g;i++;sr.res=res;sr.gained=gained;srPut(sr);return g},
      nextLabel:i<4?'Question suivante':'Voir mon résultat',onNext:next});
  }
  function finish(){
    keyHandler=null;srDel();const good=res.filter(r=>r.ok).length,ko=res.filter(r=>!r.ok&&r.q);
    if(!S.played.includes(L.id))S.played.push(L.id);
    let html;
    if(mode.palier){
      const need=(lvl===4||mode.skip)?5:4,ok=good>=need;if(ok)S.best[key]=Math.max(b0,lvl);else essaiRate(key);save();if(ok){setTimeout(()=>fxFly('star'),300);const gn=PALC[lvl]-PALC[b0];if(lvl>b0&&gn>0)setTimeout(()=>toast(`+${gn} crédits pour ${lvl-b0>1?'tes paliers validés':'ton palier validé'} ✦`),900)}checkBadges();
      if(good===5)unlock('parfait');if(ok&&lvl>=3)unlock('or');if(ok&&lvl===4)unlock('diamant');
      html=`<div class="res-pal">${pal(ch,S.best[key]||0)}</div><h1>${ok?`Palier ${PAL[lvl].nm} validé !`:`${good} sur 5`}</h1>${ok&&mode.skip&&lvl>b0+1?`<p><b>Saut réussi : les paliers précédents sont validés aussi.</b></p>`:''}
      <p>${ok?(lvl<4?`${good} bonnes réponses sur 5 et +${gained} XP. Le palier ${PAL[lvl+1].nm} est débloqué.`:`Sans faute et +${gained} XP. Chapitre terminé au niveau Diamant : chapeau !`):`Il faut ${need===5?'5 bonnes réponses sur 5 (sans faute)':'4 bonnes réponses sur 5'} pour valider le palier ${PAL[lvl].nm}. Relis les corrections, puis réessaie${mode.skip?', ou reprends le parcours depuis le palier débloqué':''}. Tu gagnes quand même +${gained} XP.`}</p>
      <div class="row">${ok&&lvl<4?`<button class="btn" type="button" id="nx">Passer au palier ${PAL[lvl+1].nm}</button>`:`<button class="btn" type="button" id="again">${ok?'Rejouer':'Réessayer'}</button>`}<a class="btn ghost" href="#lecon-${L.id}-${ch.id}">Retour au chapitre</a></div>`;
    }else{
      const sk=pool[0],nk=skKey(L,ch,sk),ok=good>=(lvl===4?5:4);
      if(ok){S.nv=S.nv||{};S.nv[nk]=Math.max(S.nv[nk]||0,lvl)}else if(mode.lvl)essaiRate(nk);
      save();if(good===5)unlock('parfait');const m=mastery(nk);
      html=`<h1>${good} sur 5</h1><p>+${gained} XP. Ta jauge « ${sk.t} » : ${mLabel(m).toLowerCase()}.</p><span class="jauge big"><i style="width:${m}%"></i></span>${mode.lvl?`<p><b>${ok?'Devoir réussi, bravo !':`Il faut ${lvl===4?'5':'4'} bonnes réponses sur 5 pour réussir ce devoir.`}</b></p>`:''}<p style="font-size:1rem">Cet entraînement fait monter ta jauge. Pour débloquer le palier suivant, valide un palier depuis la page du chapitre.</p>
      <div class="row"><button class="btn" type="button" id="again">Encore 5 questions</button><a class="btn ghost" href="#lecon-${L.id}-${ch.id}">Retour au chapitre</a></div>`;
    }
    if(S.played.length>=4)unlock('explorateur');if(Object.values(S.best).filter(v=>v>0).length>=10)unlock('collection');save();
    app.innerHTML=`<section class="card results">${html}</section>${erreursHTML(L,ch,ko,!!mode.skill)}`;erreursBind(L,ch);
    const a=$('#again'),n=$('#nx');if(a)a.onclick=()=>startSkillSession(L,ch,mode);if(n){n.onclick=()=>startSkillSession(L,ch,{palier:lvl+1});n.focus({preventScroll:true});keyHandler=e=>{if(e.key==='Enter'){e.preventDefault();n.click()}}}window.scrollTo(0,0);
  }
  next();
}


/* ===================== exercices visuels (géométrie) ===================== */
const DG=Math.PI/180,LC=['var(--pen)','var(--green)','var(--c3)','var(--orange)'];
function clipT(px,py,ux,uy,m,W=320,H=220){let t=1e9;if(ux>1e-9)t=Math.min(t,(W-m-px)/ux);if(ux<-1e-9)t=Math.min(t,(m-px)/ux);if(uy>1e-9)t=Math.min(t,(H-m-py)/uy);if(uy<-1e-9)t=Math.min(t,(m-py)/uy);return t}
function inter(a,b){const u1=[Math.cos(a[2]),Math.sin(a[2])],u2=[Math.cos(b[2]),Math.sin(b[2])],den=u1[0]*u2[1]-u1[1]*u2[0];if(Math.abs(den)<1e-9)return null;const s=((b[0]-a[0])*u2[1]-(b[1]-a[1])*u2[0])/den;return[a[0]+s*u1[0],a[1]+s*u1[1]]}
function raMark(a,b){const I=inter(a,b);if(!I)return'';const u=[Math.cos(a[2]),Math.sin(a[2])],v=[Math.cos(b[2]),Math.sin(b[2])],s=11;return`<path d="M${I[0]+s*u[0]} ${I[1]+s*u[1]}L${I[0]+s*u[0]+s*v[0]} ${I[1]+s*u[1]+s*v[1]}L${I[0]+s*v[0]} ${I[1]+s*v[1]}" fill="none" stroke="var(--red)" stroke-width="2"/>`}
function linesSvg(L,marks=[]){let s='';L.forEach((l,i)=>{const ux=Math.cos(l[2]),uy=Math.sin(l[2]),t1=clipT(l[0],l[1],ux,uy,2),t2=clipT(l[0],l[1],-ux,-uy,2);
  s+=`<line x1="${l[0]+t1*ux}" y1="${l[1]+t1*uy}" x2="${l[0]-t2*ux}" y2="${l[1]-t2*uy}" stroke="${LC[i]}" stroke-width="2.6"/>`;
  const e=i%2?-1:1,tl=e>0?clipT(l[0],l[1],ux,uy,24):clipT(l[0],l[1],-ux,-uy,24),lx=l[0]+e*tl*ux-uy*12,ly=l[1]+e*tl*uy+ux*12;
  s+=`<text x="${lx}" y="${ly+5}" text-anchor="middle" font-size="15" font-weight="800" fill="${LC[i]}">(${l[3]})</text>`});
  marks.forEach(([i,j])=>s+=raMark(L[i],L[j]));
  return`<svg viewBox="0 0 320 220" aria-hidden="true" font-family="Inter,sans-serif"><rect x="0" y="0" width="320" height="220" fill="var(--card)"/>${s}</svg>`}
const inBox=p=>p&&p[0]>40&&p[0]<280&&p[1]>35&&p[1]<185;
const relA=(a,b)=>{const d=((a-b)%180+180)%180;return d<1e-6||d>180-1e-6?'Parallèles':Math.abs(d-90)<1e-6?'Perpendiculaires':'Ni l\'un ni l\'autre'};
const PP=['Parallèles','Perpendiculaires','Ni l\'un ni l\'autre'];
function perpFig(r,L){
  const th=ri(r,0,179);
  if(L<=2){const n=L===1?2:3;let ls,ang;do{ang=[th];for(let i=1;i<n;i++){const k=pick(r,['p','q','n']);ang.push(th+(k==='p'?0:k==='q'?90:pick(r,[ri(r,25,65),ri(r,115,155)])))}
      ls=ang.map((a,i)=>[ri(r,90,230),ri(r,60,160),a*DG,'d'+(i+1)]);}while(ang.some((a,i)=>ang.some((b,j)=>j>i&&relA(a,b)==='Parallèles'&&Math.abs((ls[i][0]-ls[j][0])*Math.sin(a*DG)-(ls[i][1]-ls[j][1])*Math.cos(a*DG))<40))||ls.some((a,i)=>ls.some((b,j)=>j>i&&relA(ang[i],ang[j])!=='Parallèles'&&!inBox(inter(a,b)))));
    const [i,j]=n===2?[0,1]:pick(r,[[0,1],[0,2],[1,2]]),ans=relA(ang[i],ang[j]);
    return CH(`Observe la figure. Les droites (d${i+1}) et (d${j+1}) sont…`,PP,ans,ans==='Parallèles'?'Elles ne se coupent jamais : elles gardent toujours le même écartement.':ans==='Perpendiculaires'?'Elles se coupent en formant un angle droit (vérifie avec l\'équerre).':'Elles se coupent, mais pas à angle droit.',{visual:linesSvg(ls)})}
  let ls;const c=[160,110];
  if(L===3){do{const o1=ri(r,40,70),o2=-ri(r,40,70),u=[Math.cos((th+90)*DG),Math.sin((th+90)*DG)];
      ls=[[c[0]+o1*Math.cos(th*DG),c[1]+o1*Math.sin(th*DG),(th+90)*DG,'d1'],[c[0]+o2*Math.cos(th*DG),c[1]+o2*Math.sin(th*DG),(th+90)*DG,'d2'],[c[0]+ri(r,-20,20)*u[0],c[1]+ri(r,-20,20)*u[1],th*DG,'d3']]}while(!inBox(inter(ls[0],ls[2]))||!inBox(inter(ls[1],ls[2])));
    return CH(`D'après le codage, que peut-on dire de (d1) et (d2) ?`,PP,'Parallèles',`(d1) ⊥ (d3) et (d2) ⊥ (d3) : si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles.`,{visual:linesSvg(ls,[[0,2],[1,2]])})}
  let ok=false;for(let k=0;k<60&&!ok;k++){const o1=ri(r,45,75),o2=-ri(r,45,75),o3=ri(r,-50,-25),o4=ri(r,25,50),cs=Math.cos(th*DG),sn=Math.sin(th*DG),nx=-sn,ny=cs;
    ls=[[c[0]+o1*cs,c[1]+o1*sn,(th+90)*DG,'d1'],[c[0]+o2*cs,c[1]+o2*sn,(th+90)*DG,'d2'],[c[0]+o3*nx,c[1]+o3*ny,th*DG,'d3'],[c[0]+o4*nx,c[1]+o4*ny,th*DG,'d4']];
    ok=[[0,2],[1,2],[1,3],[0,3]].every(([i,j])=>inBox(inter(ls[i],ls[j])))}
  const [q,a,e]=pick(r,[['(d1) et (d2)','Parallèles','(d1) et (d2) sont perpendiculaires à (d3), donc parallèles.'],['(d3) et (d4)','Parallèles','(d3) et (d4) sont perpendiculaires à (d2), donc parallèles.'],['(d1) et (d4)','Perpendiculaires','(d1) // (d2) (toutes deux ⊥ (d3)) et (d4) ⊥ (d2), donc (d4) ⊥ (d1).']]);
  return CH(`D'après le codage, que peut-on dire de ${q} ?`,PP,a,e+' On se fie au codage, pas à l\'œil.',{visual:linesSvg(ls,[[0,2],[1,2],[1,3]])})}
function ptsSvg(base,th,pts,off){const u=[Math.cos(th),Math.sin(th)],P=t=>[base[0]+t*62*u[0],base[1]+t*62*u[1]],t1=clipT(base[0],base[1],u[0],u[1],4),t2=clipT(base[0],base[1],-u[0],-u[1],4);
  let s=`<line x1="${base[0]+t1*u[0]}" y1="${base[1]+t1*u[1]}" x2="${base[0]-t2*u[0]}" y2="${base[1]-t2*u[1]}" stroke="var(--ink)" stroke-width="2"/>`;
  const cross=(x,y,n,c)=>`<path d="M${x-5} ${y-5}L${x+5} ${y+5}M${x+5} ${y-5}L${x-5} ${y+5}" stroke="${c}" stroke-width="2.4"/><text x="${x-u[1]*-16}" y="${y-16*u[0]+4}" text-anchor="middle" font-size="16" font-weight="800" fill="${c}">${n}</text>`;
  pts.forEach(([n,t])=>{const [x,y]=P(t);s+=cross(x,y,n,'var(--pen)')});off.forEach(([n,x,y])=>s+=cross(x,y,n,'var(--c3)'));
  return`<svg viewBox="0 0 320 220" aria-hidden="true" font-family="Inter,sans-serif"><rect width="320" height="220" fill="var(--card)"/>${s}</svg>`}
function belongs(o,X,Y,tP,tX,tY,on){if(!on)return false;if(o==='droite')return true;if(o==='segment')return(tP-tX)*(tP-tY)<=1e-9;return(tP-tX)*(tY-tX)>=-1e-9}
const OBJ={droite:(X,Y)=>`(${X}${Y})`,segment:(X,Y)=>`[${X}${Y}]`,demi:(X,Y)=>`[${X}${Y})`},ONM={droite:'la droite',segment:'le segment',demi:'la demi-droite'};
function appFig(r,L){
  const names=shuf(r,['A','B','C','D','E','F','G','K','M']),ts=shuf(r,L<4?[-1,0,1,1.8,.5]:[-1.4,-.5,.4,1.2,2,2.7]).slice(0,L<4?4:5).sort((a,b)=>a-b),th=ri(r,-25,25)*DG,mid=(ts[0]+ts[ts.length-1])/2,base=[160-mid*62*Math.cos(th),118-mid*62*Math.sin(th)];
  const pts=ts.map((t,i)=>[names[i],t]),offP=[names[ts.length],base[0]+ri(r,-60,60),base[1]+(r()<.5?-1:1)*ri(r,45,70)];
  const tOf=n=>{const p=pts.find(q=>q[0]===n);return p?p[1]:null};
  const o=L===1?'droite':L===2?'segment':L===3?'demi':pick(r,['droite','segment','demi','segment','demi']);
  let X,Y;if(L<4){[X,Y]=[pts[1][0],pts[2][0]]}else{[X,Y]=shuf(r,pts).slice(0,2).map(p=>p[0])}
  const cand=[...pts.map(p=>p[0]).filter(n=>n!==X&&n!==Y),offP[0]],P=pick(r,cand),on=tOf(P)!==null,ok=belongs(o,X,Y,tOf(P),tOf(X),tOf(Y),on);
  const why=!on?`${P} n'est pas sur la droite qui porte ${OBJ[o](X,Y)}.`:o==='droite'?`${P} est sur la droite (${X}${Y}), qui continue des deux côtés.`:o==='segment'?(ok?`${P} est entre ${X} et ${Y}.`:`${P} est sur la droite (${X}${Y}), mais pas entre ${X} et ${Y} : le segment s'arrête aux points.`):(ok?`La demi-droite part de ${X} et continue du côté de ${Y} : ${P} est de ce côté.`:`La demi-droite ${OBJ.demi(X,Y)} part de ${X} vers ${Y}. ${P} est de l'autre côté de ${X}.`);
  const vis=ptsSvg(base,th,pts,[offP]);
  if(L===1&&r()<.5)return YN(`Le point ${P} appartient-il à la droite (${X}${Y}) ?`,ok,why,{visual:vis});
  return CH(`Complète avec ∈ ou ∉ : ${P} … ${OBJ[o](X,Y)}`,['∈','∉'],ok?'∈':'∉',`${ok?'∈ : appartient.':'∉ : n\'appartient pas.'} ${why}`,{visual:vis})}
function angFig(m,f0,mark,lab){const V=[160,170],R=125,p=a=>[V[0]+R*Math.cos(a*DG),V[1]-R*Math.sin(a*DG)],a1=p(f0),a2=p(f0+m),ra=30;
  const arc=m===90&&mark?`<path d="M${V[0]+16*Math.cos(f0*DG)} ${V[1]-16*Math.sin(f0*DG)}L${V[0]+16*Math.cos(f0*DG)+16*Math.cos((f0+90)*DG)} ${V[1]-16*Math.sin(f0*DG)-16*Math.sin((f0+90)*DG)}L${V[0]+16*Math.cos((f0+90)*DG)} ${V[1]-16*Math.sin((f0+90)*DG)}" fill="none" stroke="var(--red)" stroke-width="2"/>`
   :`<path d="M${V[0]+ra*Math.cos(f0*DG)} ${V[1]-ra*Math.sin(f0*DG)}A${ra} ${ra} 0 ${m>180?1:0} 0 ${V[0]+ra*Math.cos((f0+m)*DG)} ${V[1]-ra*Math.sin((f0+m)*DG)}" fill="var(--hl)" stroke="var(--red)" stroke-width="2"/>`;
  return`<svg viewBox="0 0 320 190" aria-hidden="true" font-family="Inter,sans-serif"><rect width="320" height="190" fill="var(--card)"/>${arc}<line x1="${V[0]}" y1="${V[1]}" x2="${a1[0]}" y2="${a1[1]}" stroke="var(--ink)" stroke-width="2.6"/><line x1="${V[0]}" y1="${V[1]}" x2="${a2[0]}" y2="${a2[1]}" stroke="var(--ink)" stroke-width="2.6"/>${lab||''}</svg>`}
function angVoir(r,L){
  if(L===1){const m=pick(r,[ri(r,20,65),90,ri(r,115,160),180]),n=m<90?'aigu':m===90?'droit':m<180?'obtus':'plat';return CH(`Quelle est la nature de cet angle ?`,['aigu','droit','obtus','plat'],n,`Compare avec l'angle droit (le petit carré rouge marque un angle droit). Cet angle est ${n}.`,{visual:angFig(m,ri(r,0,Math.min(25,180-m)),true)})}
  if(L<4){const m=L===2?pick(r,[30,60,120,150]):pick(r,[40,50,70,110,130,140]),C=L===2?['30°','60°','120°','150°']:[m,m+20,m-20,180-m].filter((x,i,a)=>x>0&&x<180&&a.indexOf(x)===i).map(x=>x+'°');
   return CH(`Estime la mesure de cet angle.`,shuf(r,C),m+'°',`L'angle est ${m<90?'aigu (moins de 90°)':'obtus (plus de 90°)'} : il mesure ${m}°. Vérifie toujours que la mesure est cohérente avec la nature de l'angle.`,{visual:angFig(m,ri(r,0,Math.min(20,180-m)),true)})}
  const a=ri(r,25,155),f0=0,V=[160,170],b=a/2*DG,lab=`<line x1="${V[0]}" y1="${V[1]}" x2="${V[0]-140}" y2="${V[1]}" stroke="var(--ink)" stroke-width="2.6"/><text x="${V[0]+46*Math.cos(b)}" y="${V[1]-46*Math.sin(b)+5}" text-anchor="middle" font-size="15" font-weight="800" fill="var(--green)">${a}°</text><text x="${V[0]+46*Math.cos((a+180)/2*DG)}" y="${V[1]-46*Math.sin((a+180)/2*DG)+5}" text-anchor="middle" font-size="17" font-weight="800" fill="var(--red)">?</text>`;
  return Q(`Les deux angles forment un angle plat. Combien mesure l'angle « ? » (en °) ?`,180-a,`Un angle plat mesure 180° : 180 − ${a} = ${180-a}.`,{visual:angFig(a,f0,false,lab)})}
function gridFig(W,H,red,blue,axis,ctr){const c=20;let g='';for(let i=0;i<=W;i++)g+=`<line x1="${10+i*c}" y1="10" x2="${10+i*c}" y2="${10+H*c}" stroke="var(--gl)"/>`;for(let j=0;j<=H;j++)g+=`<line x1="10" y1="${10+j*c}" x2="${10+W*c}" y2="${10+j*c}" stroke="var(--gl)"/>`;
  const poly=(P,col)=>`<polygon points="${P.map(([x,y])=>`${10+x*c},${10+y*c}`).join(' ')}" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const ax=axis?`<line x1="${10+axis[0]*c}" y1="${10+axis[1]*c}" x2="${10+axis[2]*c}" y2="${10+axis[3]*c}" stroke="var(--ink)" stroke-width="2.4" stroke-dasharray="7 5"/><text x="${14+axis[2]*c}" y="${axis[3]*c+4}" font-size="14" font-weight="800" fill="var(--ink)">(d)</text>`:'';
  const o=ctr?`<circle cx="${10+ctr[0]*c}" cy="${10+ctr[1]*c}" r="4" fill="var(--ink)"/><text x="${16+ctr[0]*c}" y="${ctr[1]*c+4}" font-size="14" font-weight="800" fill="var(--ink)">O</text>`:'';
  return`<svg viewBox="0 0 ${W*c+40} ${H*c+20}" aria-hidden="true" font-family="Inter,sans-serif"><rect width="${W*c+40}" height="${H*c+20}" fill="var(--card)"/>${g}${poly(red,'var(--red)')}${poly(blue,'var(--pen)')}${ax}${o}</svg>`}
function rndPoly(r,x0,x1,y0,y1){let P;do{P=Array.from({length:ri(r,3,4)},()=>[ri(r,x0,x1),ri(r,y0,y1)]);const cx=P.reduce((s,p)=>s+p[0],0)/P.length,cy=P.reduce((s,p)=>s+p[1],0)/P.length;P.sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx))}while(new Set(P.map(p=>p.join())).size<P.length||Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0))<6);return P}
function symFig(r,L){
  const ok=r()<.5;let red,good,bad,axis,W=12,H=9;
  if(L===1||L===3){red=rndPoly(r,L===3?2:1,L===3?6:5,1,8);good=red.map(([x,y])=>[12-x,y]);bad=L===1?red.map(([x,y])=>[x+6,y]):good.map(([x,y])=>[x+1,y]);axis=[6,0,6,9]}
  else if(L===2){W=10;H=10;red=rndPoly(r,1,9,1,4);good=red.map(([x,y])=>[x,10-y]);bad=good.map(([x,y])=>[x,y-1]);axis=[0,5,10,5]}
  else{W=10;H=10;red=rndPoly(r,4,9,1,5).filter(p=>true);if(red.some(([x,y])=>x<=y))return symFig(r,4);good=red.map(([x,y])=>[y,x]);bad=red.map(([x,y])=>[10-x,y]);axis=[0,0,10,10]}
  return YN(`La figure bleue est-elle la symétrique de la figure rouge par rapport à la droite (d) ?`,ok,ok?`Chaque sommet bleu est à la même distance de (d) que le sommet rouge, de l'autre côté : c'est bien la symétrique.`:`Compte les carreaux : un sommet bleu n'est pas à la même distance de (d) que son sommet rouge. Ce n'est pas la symétrique.`,{visual:gridFig(W,H,red,ok?good:bad,axis)})}
function symcFig(r,L){
  const ok=r()<.5,red=rndPoly(r,1,5,1,L>2?8:4),good=red.map(([x,y])=>[12-x,10-y]),bad=L%2?red.map(([x,y])=>[12-x,y]):red.map(([x,y])=>[x+6,y+(L>2?1:5)]);
  return YN(`La figure bleue est-elle la symétrique de la figure rouge par rapport au point O ?`,ok,ok?`Chaque sommet bleu est à l'opposé de son sommet rouge, à la même distance de O : c'est un demi-tour.`:L%2?`Attention : la figure a été retournée comme avec une symétrie axiale, pas tournée d'un demi-tour autour de O.`:`La figure a glissé, elle n'a pas fait un demi-tour autour de O.`,{visual:gridFig(12,10,red,ok?good:bad,null,[6,5])})}
const tk=(P,Q,n)=>{const m=[(P[0]+Q[0])/2,(P[1]+Q[1])/2],d=Math.hypot(Q[0]-P[0],Q[1]-P[1]),u=[(Q[0]-P[0])/d,(Q[1]-P[1])/d],nn=[-u[1],u[0]];let s='';for(let i=0;i<n;i++){const o=(i-(n-1)/2)*5;s+=`<line x1="${m[0]+o*u[0]-7*nn[0]}" y1="${m[1]+o*u[1]-7*nn[1]}" x2="${m[0]+o*u[0]+7*nn[0]}" y2="${m[1]+o*u[1]+7*nn[1]}" stroke="var(--red)" stroke-width="2.2"/>`}return s};
const ra3=(V,P,Q)=>{const a=[P[0]-V[0],P[1]-V[1]],b=[Q[0]-V[0],Q[1]-V[1]],la=Math.hypot(...a),lb=Math.hypot(...b),s=12,u=[a[0]/la*s,a[1]/la*s],v=[b[0]/lb*s,b[1]/lb*s];return`<path d="M${V[0]+u[0]} ${V[1]+u[1]}L${V[0]+u[0]+v[0]} ${V[1]+u[1]+v[1]}L${V[0]+v[0]} ${V[1]+v[1]}" fill="none" stroke="var(--red)" stroke-width="2"/>`};
function shapeSvg(P,ticks,rights,rot,extra=''){return`<svg viewBox="0 0 320 220" aria-hidden="true"><rect width="320" height="220" fill="var(--card)"/><g transform="rotate(${rot} 160 110)"><polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="var(--hl)" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>${extra}${ticks.map(([i,j,n])=>tk(P[i],P[j],n)).join('')}${rights.map(([v,a,b])=>ra3(P[v],P[a],P[b])).join('')}</g></svg>`}
function codeFig(r,L){
  const rot=ri(r,-15,15);
  if(L<=2){const T={'équilatéral':[[[70,180],[250,180],[160,24]],[[0,1,1],[1,2,1],[2,0,1]],[]],'isocèle':[[[80,185],[240,185],[160,30]],[[0,2,1],[1,2,1]],[]],'rectangle':[[[70,190],[260,190],[70,50]],[],[[0,1,2]]],'rectangle et isocèle':[[[80,195],[230,195],[80,45]],[[0,1,1],[0,2,1]],[[0,1,2]]],'quelconque':[[[60,190],[260,170],[120,40]],[],[]]};
   const ks=L===1?['équilatéral','isocèle','rectangle']:Object.keys(T),k=pick(r,ks),[P,t,ri2]=T[k];
   return CH(`D'après le codage, ce triangle est…`,L===1?['équilatéral','isocèle','rectangle']:['équilatéral','isocèle','rectangle','rectangle et isocèle','quelconque'],k,`Les petits traits identiques codent des longueurs égales ; le petit carré code un angle droit. Ici : ${k}.`,{visual:shapeSvg(P,t,ri2,rot)})}
  const Q={'rectangle':[[[50,50],[270,50],[270,175],[50,175]],[],[[0,1,3],[1,2,0],[2,3,1],[3,0,2]]],'losange':[[[160,15],[275,110],[160,205],[45,110]],[[0,1,1],[1,2,1],[2,3,1],[3,0,1]],[]],'carré':[[[85,35],[235,35],[235,185],[85,185]],[[0,1,1],[1,2,1],[2,3,1],[3,0,1]],[[0,1,3]]]};
  if(L===3){const k=pick(r,Object.keys(Q)),[P,t,rr]=Q[k];return CH(`D'après le codage, ce quadrilatère est un…`,['rectangle','losange','carré'],k,`Rectangle : 4 angles droits. Losange : 4 côtés égaux. Carré : 4 côtés égaux et un angle droit.`,{visual:shapeSvg(P,t,rr,rot)})}
  const [k,P,t,rr,e]=pick(r,[['losange',Q['carré'][0],Q['carré'][1],[],'Il ressemble à un carré, mais aucun angle droit n\'est codé : on peut seulement affirmer que c\'est un losange.'],['rectangle',Q.rectangle[0],[],[[0,1,3],[1,2,0],[2,3,1]],'Trois angles droits suffisent : le quatrième l\'est forcément. C\'est un rectangle.'],['carré',Q.losange[0],Q.losange[1],[[0,1,3]],'Il est penché, mais 4 côtés égaux et un angle droit : c\'est un carré.']]);
  return CH(`D'après le codage (et seulement le codage), ce quadrilatère est un…`,['rectangle','losange','carré'],k,e,{visual:shapeSvg(P,t,rr,0)})}
function paraFig(r,L){
  const O=[160,110],T={'parallélogramme':[[[60,165],[215,165],[260,55],[105,55]],[[0,1],[2,1]],false],'rectangle':[[[55,170],[265,170],[265,50],[55,50]],[[0,1],[2,1],[1,1],[3,1]],false],'losange':[[[160,30],[262,110],[160,190],[58,110]],[[0,1],[2,1],[1,2],[3,2]],true],'carré':[[[160,32],[238,110],[160,188],[82,110]],[[0,1],[2,1],[1,1],[3,1]],true],'quelconque':[[[60,175],[250,160],[235,45],[95,70]],[],false]};
  const draw=(P,tks,perp,lab=true)=>{const I=inter([P[0][0],P[0][1],Math.atan2(P[2][1]-P[0][1],P[2][0]-P[0][0])],[P[1][0],P[1][1],Math.atan2(P[3][1]-P[1][1],P[3][0]-P[1][0])]);
    let s=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="var(--hl)" stroke="var(--ink)" stroke-width="2.6"/><line x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[2][0]}" y2="${P[2][1]}" stroke="var(--soft)" stroke-width="1.8"/><line x1="${P[1][0]}" y1="${P[1][1]}" x2="${P[3][0]}" y2="${P[3][1]}" stroke="var(--soft)" stroke-width="1.8"/>`;
    tks.forEach(([i,n])=>s+=tk(P[i],I,n));if(perp)s+=ra3(I,P[0],P[1]);
    s+='ABCD'.split('').map((n,i)=>{const d=[P[i][0]-I[0],P[i][1]-I[1]],l=Math.hypot(...d);return`<text x="${P[i][0]+d[0]/l*16}" y="${P[i][1]+d[1]/l*16+5}" text-anchor="middle" font-size="15" font-weight="800" fill="var(--ink)">${n}</text>`}).join('')+`<text x="${I[0]+8}" y="${I[1]-8}" font-size="13" font-weight="800" fill="var(--ink)">O</text>`;
    return`<svg viewBox="0 0 320 220" aria-hidden="true" font-family="Inter,sans-serif"><rect width="320" height="220" fill="var(--card)"/>${s}</svg>`};
  const E={'parallélogramme':'Les diagonales se coupent en leur milieu (OA = OC et OB = OD) : parallélogramme.','rectangle':'Diagonales qui se coupent en leur milieu ET de même longueur : rectangle.','losange':'Diagonales qui se coupent en leur milieu ET perpendiculaires : losange.','carré':'Diagonales de même milieu, de même longueur et perpendiculaires : carré.','quelconque':'Aucun codage : on ne peut rien affirmer.'};
  if(L===1){const k=pick(r,['parallélogramme','quelconque']),[P,t,p]=T[k];return YN(`D'après le codage, ABCD est-il forcément un parallélogramme ?`,k!=='quelconque',k!=='quelconque'?E[k]:'Rien n\'indique que O est le milieu des diagonales : on ne peut pas conclure.',{visual:draw(P,t,p)})}
  if(L<4){const ks=L===2?['parallélogramme','rectangle','losange']:['parallélogramme','rectangle','losange','carré'],k=pick(r,ks),[P,t,p]=T[k];return CH(`D'après le codage des diagonales, ABCD est un…`,ks,k,E[k],{visual:draw(P,t,p)})}
  const [k,P,t,p,e]=pick(r,[['parallélogramme',T.rectangle[0],T['parallélogramme'][1],false,'Il ressemble à un rectangle, mais seul « même milieu » est codé : on peut seulement dire parallélogramme.'],['losange',T['carré'][0],T.losange[1],true,'Il ressemble à un carré, mais les demi-diagonales ne sont pas codées égales : losange seulement.'],['rectangle',T.rectangle[0],T.rectangle[1],false,E.rectangle]]);
  return CH(`D'après le codage (et seulement le codage), ABCD est un…`,['parallélogramme','rectangle','losange','carré'],k,e,{visual:draw(P,t,p)})}
function angSvg2(k,v,w){const lab=k==='alt'?[175,120]:[214,150];return`<svg viewBox="0 0 320 180" aria-hidden="true"><g stroke="var(--ink)" stroke-width="2.5"><line x1="20" y1="50" x2="300" y2="${w===v?50:44}"/><line x1="20" y1="130" x2="300" y2="130"/><line x1="113" y1="0" x2="225" y2="180" stroke="var(--pen)"/></g><g font-family="Inter,sans-serif" font-weight="800" font-size="16"><text x="150" y="74" fill="var(--green)">${v}°</text><text x="${lab[0]-6}" y="${lab[1]}" fill="var(--c3)">${w}°</text><text x="285" y="38" fill="var(--soft)" font-size="14">(d)</text><text x="285" y="122" fill="var(--soft)" font-size="14">(d′)</text><text x="228" y="176" fill="var(--pen)" font-size="14">(s)</text></g></svg>`}
SK6.droites6.push({id:'appartient',t:'Appartient ou n\'appartient pas (∈, ∉)',g:appFig});
SK6.perp6.push({id:'figure',t:'Reconnaître sur une figure',g:perpFig});
SK6.angles6.push({id:'voir',t:'Reconnaître et estimer un angle',g:angVoir});
SK6.symetrie6.push({id:'figure',t:'Reconnaître une figure symétrique',g:symFig});
SK6.triangles6.push({id:'codage',t:'Lire un codage',g:codeFig});
SK5.para5.push({id:'codage',t:'Reconnaître avec les diagonales',g:paraFig});
SK5.symc5.push({id:'figure',t:'Reconnaître une symétrie centrale',g:symcFig});
SK5.angles5.push({id:'figure',t:'Parallèles ou pas ? (figure)',g(r,L){
  const v=ri(r,40,135),k=pick(r,['alt','cor']),nm=k==='alt'?'alternes-internes':'correspondants';
  if(L<3)return Q(`(d) // (d′). Quelle est la mesure de l'angle marqué « ? » (en °) ?`,v,`Les angles marqués sont ${nm}, et les droites sont parallèles : ils sont égaux.`,{visual:angSvg(k,v)});
  const ok=r()<.5,w=ok?v:v+pick(r,L===3?[-6,-4,4,6]:[-2,-1,1,2]);
  return YN(`Les droites (d) et (d′) sont-elles parallèles ? (figure à main levée : fie-toi aux mesures)`,ok,ok?`Les angles ${nm} sont égaux (${v}°) : les droites sont parallèles.`:`Les angles ${nm} mesurent ${v}° et ${w}° : ils ne sont pas égaux, donc les droites ne sont pas parallèles.`,{visual:angSvg2(k,v,w)})}});

/* ---------- symétrique d'un point sur quadrillage ---------- */
function ptGrid(W,H,pts,axis,ctr,poly){const c=24,X=x=>12+x*c,Y=y=>12+y*c;let g='';
  for(let i=0;i<=W;i++)g+=`<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(H)}" stroke="var(--gl)"/>`;for(let j=0;j<=H;j++)g+=`<line x1="${X(0)}" y1="${Y(j)}" x2="${X(W)}" y2="${Y(j)}" stroke="var(--gl)"/>`;
  if(poly)g+=`<polygon points="${poly.map(([x,y])=>X(x)+','+Y(y)).join(' ')}" fill="#D9302A22" stroke="var(--red)" stroke-width="2.2"/>`;
  if(axis)g+=`<line x1="${X(axis[0])}" y1="${Y(axis[1])}" x2="${X(axis[2])}" y2="${Y(axis[3])}" stroke="var(--ink)" stroke-width="2.6" stroke-dasharray="8 5"/><text x="${X(axis[2])+(axis[0]===axis[2]?6:-30)}" y="${Y(axis[3])+(axis[0]===axis[2]?-4:-6)}" font-size="15" font-weight="800" fill="var(--ink)">(d)</text>`;
  if(ctr)g+=`<circle cx="${X(ctr[0])}" cy="${Y(ctr[1])}" r="5" fill="var(--ink)"/><text x="${X(ctr[0])+7}" y="${Y(ctr[1])-7}" font-size="15" font-weight="800" fill="var(--ink)">O</text>`;
  pts.forEach(([n,x,y,col])=>{g+=`<path d="M${X(x)-5} ${Y(y)-5}L${X(x)+5} ${Y(y)+5}M${X(x)+5} ${Y(y)-5}L${X(x)-5} ${Y(y)+5}" stroke="${col}" stroke-width="2.6"/><text x="${X(x)+6}" y="${Y(y)-6}" font-size="15" font-weight="800" fill="${col}">${n}</text>`});
  return`<svg viewBox="0 0 ${W*c+24} ${H*c+24}" aria-hidden="true" font-family="Inter,sans-serif"><rect width="${W*c+24}" height="${H*c+24}" fill="var(--card)"/>${g}</svg>`}
function symPt(r,L,mode){
  const W=12,H=10,inb=([x,y])=>x>=0&&x<=W&&y>=0&&y<=H,ax=6,O=[6,5];
  const refV=([x,y])=>[2*ax-x,y],refH=([x,y])=>[x,10-y],cen=([x,y])=>[2*O[0]-x,2*O[1]-y],refD=([x,y])=>[y,x];
  let kind,A,poly=null,axis=null,ctr=null,qtxt,correct,ds,expl;
  const pickA=(f)=>{let p;do{p=[ri(r,1,W-1),ri(r,1,H-1)]}while(!f(p));return p};
  if(mode==='6'){
    if(L===1||L===3){axis=[ax,0,ax,H];A=pickA(p=>p[0]<ax&&p[0]>=ax-(L===1?4:5));correct=refV(A);ds=[[correct[0]+1,correct[1]],[A[0]+6,A[1]],[correct[0],correct[1]+1],[correct[0]-1,correct[1]]];
      expl=`${'A'} est à ${ax-A[0]} carreau${ax-A[0]>1?'x':''} à gauche de (d). Son symétrique est sur la même ligne, à ${ax-A[0]} carreau${ax-A[0]>1?'x':''} à droite de (d).`;
      if(L===3){const B=[A[0]-ri(r,2,3),A[1]+ri(r,2,3)],C=[A[0]-ri(r,1,3),A[1]-ri(r,2,3)];if(!inb(B)||!inb(C)||B[0]<0||C[0]<0||C[0]===B[0])return symPt(r,L,mode);poly=[A,B,C]}}
    else if(L===2){axis=[0,5,W,5];A=pickA(p=>p[1]<5&&p[1]>=1);correct=refH(A);ds=[[correct[0],correct[1]+1],[A[0],A[1]+5],[correct[0]+1,correct[1]],[correct[0],correct[1]-1]];
      expl=`A est à ${5-A[1]} carreau${5-A[1]>1?'x':''} au-dessus de (d). Son symétrique est sur la même colonne, à ${5-A[1]} carreau${5-A[1]>1?'x':''} en dessous.`}
    else{axis=[0,0,10,10];A=pickA(p=>p[0]>p[1]+1&&p[0]<=10&&p[1]<=9);correct=refD(A);ds=[[10-A[0],A[1]],[A[0],10-A[1]],[correct[0]+1,correct[1]],[correct[0],correct[1]+1]];
      expl=`L'axe est en diagonale : on traverse (d) perpendiculairement, en suivant les diagonales des carreaux. A(${A[0]} ; ${A[1]}) a pour symétrique le point où les deux nombres sont échangés.`}
    qtxt=`Quel point est le symétrique de A par rapport à la droite (d) ?`;kind='ax'}
  else{
    const wantC=L===1?true:L===2?false:r()<.5;ctr=O;
    if(L>=2)axis=[ax+(L>=3?ri(r,-3,-1)*0+(-2):0),0,ax+(L>=3?-2:0),H];
    const axX=axis?axis[0]:ax,refV2=([x,y])=>[2*axX-x,y];
    A=pickA(p=>p[0]<axX&&p[0]>=1&&!(p[0]===O[0]&&p[1]===O[1]));
    if(L===4){const A1=refV2(A),A2=cen(A1);if(!inb(A1)||!inb(A2))return symPt(r,L,mode);correct=A2;ds=[A1,cen(A),refV2(cen(A)),[A2[0]+1,A2[1]]];
      qtxt=`On prend le symétrique de A par rapport à (d), puis le symétrique de ce point par rapport à O. Sur quel point arrive-t-on ?`;
      expl=`1) Symétrique de A par rapport à (d) : même ligne, même distance de l'autre côté de (d), on arrive en (${A1.join(' ; ')}). 2) Puis demi-tour autour de O : O est le milieu entre ce point et son image.`}
    else if(wantC){correct=cen(A);ds=[[2*O[0]-A[0],A[1]],[A[0],2*O[1]-A[1]],[correct[0]+1,correct[1]],[correct[0],correct[1]-1]];if(axis)ds.unshift(refV2(A));
      qtxt=`Quel point est le symétrique de A par rapport au point O ?`;const dx=O[0]-A[0],dy=O[1]-A[1];
      expl=`Pour aller de A à O : ${Math.abs(dx)} carreau${Math.abs(dx)>1?'x':''} vers la ${dx>0?'droite':'gauche'} et ${Math.abs(dy)} vers le ${dy>0?'bas':'haut'}. On recommence le même trajet depuis O : O est le milieu du segment entre A et son symétrique.`}
    else{correct=refV2(A);ds=[cen(A),[correct[0]+1,correct[1]],[A[0],2*O[1]-A[1]],[correct[0],correct[1]+1]];
      qtxt=`Quel point est le symétrique de A par rapport à la droite (d) ?`;expl=`A est à ${axX-A[0]} carreau${axX-A[0]>1?'x':''} à gauche de (d) : son symétrique est sur la même ligne, à ${axX-A[0]} carreau${axX-A[0]>1?'x':''} à droite. Attention à ne pas confondre avec le symétrique par rapport à O.`}
  }
  if(!inb(correct))return symPt(r,L,mode);
  const key=p=>p.join(','),seen=new Set([key(A),key(correct)]);if(ctr)seen.add(key(ctr));
  const cand=[correct];for(const d of ds){if(cand.length>=4)break;if(inb(d)&&!seen.has(key(d))&&!(poly&&poly.some(p=>key(p)===key(d)))){seen.add(key(d));cand.push(d)}}
  if(cand.length<3)return symPt(r,L,mode);
  const names=shuf(r,['E','F','G','H','K','M','P','R']).slice(0,cand.length),order=shuf(r,cand.map((p,i)=>i)),pts=[['A',A[0],A[1],'var(--red)']];
  if(poly){pts.push(['B',poly[1][0],poly[1][1],'var(--red)'],['C',poly[2][0],poly[2][1],'var(--red)'])}
  order.forEach((idx,k)=>pts.push([names[k],cand[idx][0],cand[idx][1],'var(--pen)']));
  const ans=names[order.indexOf(0)];
  return CH(qtxt,names.slice().sort(),ans,`${expl} C'est le point ${ans}.`,{visual:ptGrid(mode==='6'&&L===4?10:W,mode==='6'&&L===4?10:H,pts,axis,ctr,poly)})}
SK6.symetrie6.push({id:'point',t:'Trouver le symétrique d\'un point',g:(r,L)=>symPt(r,L,'6')});
SK5.symc5.push({id:'point',t:'Symétrique d\'un point (centrale et axiale)',g:(r,L)=>symPt(r,L,'5')});

/* ===================== opérations posées ===================== */
const fmtN=(x,d)=>x.toFixed(d).replace('.',',');
function gridHTML(rows,opt={}){return`<table class="pose${opt.cls?' '+opt.cls:''}">${rows.map(r=>`<tr${r.cls?` class="${r.cls}"`:''}>${r.cells.map(c=>`<td${c.c?` class="${c.c}"`:''}>${c.t??''}</td>`).join('')}</tr>`).join('')}</table>`}
/* addition / soustraction posée : nums = nombres, op '+' ou '−' */
function poseAddSub(nums,op,res,o={}){
  const D=Math.max(...[...nums,res].map(x=>{const s=String(rd(x));return s.includes('.')?s.split('.')[1].length:0}));
  const strs=[...nums,res].map(x=>fmtN(rd(x),D)),I=Math.max(...strs.map(s=>s.split(',')[0].length)),W=I+(D?1+D:0);
  const cellsOf=(s,orig)=>{const [ip,dp]=s.split(','),pad=' '.repeat(I-ip.length)+ip+(D?','+dp:''),od=String(rd(orig)).includes('.')?String(rd(orig)).split('.')[1].length:0;
    return[...pad].map((ch,k)=>({t:ch===' '?'':ch,c:(D&&k>I+od&&ch==='0')?'pz':''}))};
  const rows=[];
  if(o.carries&&op==='+'){const dg=nums.map(x=>fmtN(rd(x),D).replace(',','').padStart(I+D,'0'));const car=Array(I+D).fill(0);let c=0;for(let k=I+D-1;k>=0;k--){const s=dg.reduce((a,x)=>a+ +x[k],0)+c;c=Math.floor(s/10);if(k>0)car[k-1]=c}
    const cr=[];let ci=0;for(let k=0;k<W;k++){if(D&&k===I){cr.push({t:''});continue}cr.push({t:car[ci]?String(car[ci]):'',c:'car'});ci++}rows.push({cells:[{t:''},...cr]})}
  nums.forEach((x,i)=>{const cs=cellsOf(strs[i],x);if(o.hide&&o.hide[0]===i)cs[o.hide[1]]={t:'★',c:'hid'};rows.push({cells:[{t:i===nums.length-1?op:'',c:'op'},...cs],cls:i===nums.length-1?'prule':''})});
  rows.push({cells:[{t:'',c:'op'},...(o.noRes?Array(W).fill({t:'?',c:'q'}).map((c,k)=>D&&k===I?{t:','}:{t:'',c:'blankc'}):cellsOf(strs[nums.length],res))],cls:'pres'});
  return gridHTML(rows)}
function poseMul(a,b){const sa=String(a),sb=String(b),bd=[...sb].reverse().map(Number),parts=bd.map((d,i)=>a*d),P=a*b,W=String(P).length+1;
  const right=(s,shift=0)=>{const arr=Array(W).fill({t:''});[...s].forEach((ch,k)=>arr[W-shift-s.length+k]={t:ch});for(let z=0;z<shift;z++)arr[W-1-z]={t:'0',c:'pz'};return arr};
  const rows=[{cells:[{t:'',c:'op'},...right(sa)]},{cells:[{t:'×',c:'op'},...right(sb)],cls:'prule'}];
  if(bd.length>1){parts.forEach((p,i)=>rows.push({cells:[{t:i===parts.length-1?'+':'',c:'op'},...right(String(p),i)],cls:i===parts.length-1?'prule':''}))}
  rows.push({cells:[{t:'',c:'op'},...right(String(P))],cls:'pres'});return gridHTML(rows)}
/* division posée (potence) : dividende (nombre, nd décimales), diviseur entier */
function poseDiv(N,nd,d,o={}){
  const s=fmtN(N,nd),digs=s.replace(',','').split('').map(Number),k=s.split(',')[0].length,cd=i=>1+(nd&&i>=k?i+1:i),LW=s.length+1;
  const steps=[];let cur=0,started=false,q='';
  for(let i=0;i<digs.length;i++){cur=cur*10+digs[i];if(nd&&i===k)q+=(q===''?'0':'')+',';if(!started&&cur<d&&i<k-1)continue;started=true;const qq=Math.floor(cur/d),pr=qq*d;steps.push({i,pr,rem:cur-pr});q+=qq;cur-=pr}
  const rows=[],mk=()=>Array(LW).fill(null).map(()=>({t:''}));
  const r0=mk();[...s].forEach((ch,j)=>r0[j+1]={t:ch});rows.push(r0);
  steps.forEach((st,si)=>{const pr=String(st.pr),pc=mk();if(st.pr||si===steps.length-1&&false){for(let j=0;j<pr.length;j++){const di=st.i-(pr.length-1-j);if(di>=0)pc[cd(di)]={t:pr[j],c:'ul'}}
    const fd=Math.max(0,st.i-pr.length+1);pc[cd(fd)-1]={t:'−',c:'op'};
    for(let di=fd;di<=st.i;di++)if(pc[cd(di)].c!=='ul')pc[cd(di)]={t:'',c:'ul'};
    rows.push(pc)}
    const nx=steps[si+1],bring=nx?digs.slice(st.i+1,nx.i+1).join(''):'',txt=nx?(st.rem?String(st.rem)+bring:bring):String(st.rem),end=nx?nx.i:st.i,rr=mk();
    for(let j=0;j<txt.length;j++){const di=end-(txt.length-1-j);if(di>=0)rr[cd(di)]={t:txt[j]}}
    rows.push(rr)});
  const R=rows.map((r,i)=>({cells:[...r,{t:i===0?String(d):i===1?(o.hideQ!=null?[...q].map((ch,j)=>j===o.hideQ?'★':ch).join(''):(o.noQ?'':q)):'',c:i===0?'dv':i===1?'qt':'rt'}]}));
  return{html:gridHTML(R,{cls:'potence'}),q,steps}}
const poseNote=t=>`<div class="pose-wrap">${t}</div>`;
/* ---- compétences ---- */
SK6.operations6.push({id:'poser',t:'Poser une opération',g(r,L){
  if(L===1){const a=rd(ri(r,100,9999)/pick(r,[10,100])),b=rd(ri(r,10,999)/pick(r,[1,10,100])),s=rd(a+b);
    return Q(`Pose et calcule l'addition.`,s,`<p>On aligne les virgules, on complète avec des 0 (en gris) et on n'oublie pas les retenues (en rouge) :</p>${poseNote(poseAddSub([a,b],'+',s,{carries:true}))}<p>Donc ${dec(a)} + ${dec(b)} = ${dec(s)}.</p>`,{visual:poseNote(poseAddSub([a,b],'+',s,{noRes:true}))})}
  if(L===2){const a=rd(ri(r,200,999)/pick(r,[1,10])),b=rd(ri(r,100,a*100-1)/100),s=rd(a-b);
    return Q(`Pose et calcule la soustraction.`,s,`<p>On aligne les virgules et on complète ${dec(a)} avec des 0 pour avoir autant de décimales :</p>${poseNote(poseAddSub([a,b],'−',s))}<p>Donc ${dec(a)} − ${dec(b)} = ${dec(s)}. Vérification : ${dec(s)} + ${dec(b)} = ${dec(a)}.</p>`,{visual:poseNote(poseAddSub([a,b],'−',s,{noRes:true}))})}
  if(L===3){const a=ri(r,102,987),b=ri(r,12,98),P=a*b;
    return Q(`Pose et calcule ${a} × ${b}.`,P,`<p>On multiplie ${a} par chaque chiffre de ${b}, en décalant d'un rang (le 0 gris) pour les dizaines, puis on additionne :</p>${poseNote(poseMul(a,b))}<p>${a} × ${b%10} = ${a*(b%10)} et ${a} × ${Math.floor(b/10)*10} = ${a*Math.floor(b/10)*10}. Total : ${P}.</p>`)}
  if(r()<.5){const a=ri(r,1000,8999),b=ri(r,100,999),s=a+b,pos=ri(r,1,3);const sb=String(b).padStart(4,' '),dg=+sb[pos];if(sb[pos]===' ')return this.g(r,4);
    return Q(`Quel chiffre est caché par ★ dans cette addition posée ?`,dg,`<p>On regarde la colonne de ★ en partant de la droite, avec les retenues :</p>${poseNote(poseAddSub([a,b],'+',s,{carries:true}))}<p>Le chiffre caché est ${dg}.</p>`,{visual:poseNote(poseAddSub([a,b],'+',s,{hide:[1,pos]}))})}
  const a=ri(r,102,987),b=ri(r,2,9),P=a*b,sp2=String(P),pos=ri(r,0,sp2.length-1),dg=+sp2[pos],hid=sp2.slice(0,pos)+'★'+sp2.slice(pos+1);
  return Q(`${a} × ${b} = ${hid}. Quel chiffre est caché par ★ ?`,dg,`<p>On pose la multiplication :</p>${poseNote(poseMul(a,b))}<p>${a} × ${b} = ${P}, donc ★ = ${dg}.</p>`)}});
SK6.division6.push({id:'poser',t:'Poser une division',g(r,L){
  if(L===1){const d=ri(r,2,9),n=ri(r,100,999),q=Math.floor(n/d),rs=n%d,pd=poseDiv(n,0,d);
    return Q(`Pose la division euclidienne de ${n} par ${d}. Quel est le quotient ?`,q,`<p>On pose la potence et on divise étape par étape :</p>${poseNote(pd.html)}<p>Quotient : ${q}, reste : ${rs}. Vérification : ${d} × ${q} + ${rs} = ${n}.</p>`,{visual:poseNote(poseDiv(n,0,d,{noQ:true}).html)})}
  if(L===2){const d=ri(r,11,25),n=ri(r,1000,9999),q=Math.floor(n/d),rs=n%d,pd=poseDiv(n,0,d);
    return Q(`Pose la division euclidienne de ${n} par ${d}. Quel est le reste ?`,rs,`<p>On pose la potence :</p>${poseNote(pd.html)}<p>Quotient : ${q}, reste : ${rs} (et ${rs} < ${d}). Vérification : ${d} × ${q} + ${rs} = ${n}.</p>`,{visual:poseNote(poseDiv(n,0,d,{noQ:true}).html)})}
  if(L===3){const d=ri(r,2,9),nd=pick(r,[1,2]);let m;do{m=ri(r,11,999)}while(m%10===0);const q=rd(m/10**nd),N=rd(q*d);
    const pd=poseDiv(N,nd,d);return Q(`Pose et calcule ${fmtN(N,nd)} ÷ ${d}.`,q,`<p>On divise comme d'habitude et on place la virgule dans le quotient quand on abaisse le premier chiffre après la virgule :</p>${poseNote(pd.html)}<p>Donc ${fmtN(N,nd)} ÷ ${d} = ${dec(q)}.</p>`,{visual:poseNote(poseDiv(N,nd,d,{noQ:true}).html)})}
  const d=ri(r,3,9),n=ri(r,200,999),pd=poseDiv(n,0,d),q=pd.q,pos=ri(r,0,q.length-1);if(q.length<2)return this.g(r,4);
  return Q(`Quel chiffre du quotient est caché par ★ dans cette division posée ?`,+q[pos],`<p>Le produit soustrait à cette étape vaut ${d} × ★ : on cherche le chiffre qui donne ce produit.</p>${poseNote(pd.html)}<p>Le chiffre caché est ${q[pos]}.</p>`,{visual:poseNote(poseDiv(n,0,d,{hideQ:pos}).html)})}});


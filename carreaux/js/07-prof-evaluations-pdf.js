/* ---------- espace prof : évaluations courtes ---------- */
const EVC={'6e':'#E3A008','5e':'#2E9E5B','4e':'#E26A12','3e':'#D23C3C','2de':'#7556D1','1re':'#1592AD'};
const EVDIFF={facile:[1,1,2],standard:[1,2,2],exigeante:[2,2,3]};
function evGen(r,ch,note,diff){
 const sks=(ch.skills||[]).filter(s=>s.id!=='exo'&&!/^p_/.test(s.id)),pool=sks.length?sks:ch.skills,lv=EVDIFF[diff]||EVDIFF.standard;
 const nE=note===10?3:2,order=Array.from({length:nE},(_,i)=>pool.length>=nE?pool[Math.round(i*(pool.length-1)/Math.max(1,nE-1))]:pool[i%pool.length]);
 const hasVis=order.some(s=>{try{CUR=[];const q=s.g.call(s,mulberry(7),2);return!!q.visual}catch(e){return false}});
 const plan=hasVis?(note===10?[[2,[1,2]],[2,[1,2]],[2,[2,2]]]:[[2,[1,1]],[1,[3]]]):(note===10?[[3,[1,1,1]],[3,[1,1,2]],[3,[1,1,1]]]:[[3,[1,1,1]],[1,[2]]]);
 const seen=new Set();
 return plan.map(([n,pts],e)=>{const s=order[e],l=lv[Math.min(e,lv.length-1)]+(n===1&&note===5?1:0),items=[];
  for(let i=0;i<n;i++){let q,t=0;do{CUR=[];q=(l===1&&s.g0?s.g0:s.g).call(s,r,Math.min(4,l));t++}while((q.type==='cloze'||seen.has(q.text))&&t<12);
   if(q.type==='cloze'){CUR=[];q=s.g.call(s,r,Math.min(4,l+1))}seen.add(q.text);items.push({q,p:pts[i]})}
  const VB=/^(Résous|Calcule|Développe et réduis|Développe|Factorise|Réduis|Simplifie)\s+/;let verb=null;
  if(items.length>1&&items.every(it=>{const m=it.q.text.match(VB);return m&&(verb===null||verb===m[1])&&(verb=m[1])})){items.forEach(it=>{it.q={...it.q,text:it.q.text.replace(VB,'').replace(/\.\s*$/,'')}})}else verb=null;
  return{s,items,verb,pts:pts.reduce((a,b)=>a+b,0),grid:/poser/.test(s.id)}})}
function evPlane(c){return`<svg class="ev-plane" viewBox="0 0 150 70" aria-hidden="true"><path d="M4 64 C40 66 58 40 84 40 C100 40 104 54 94 56 C84 58 86 40 104 30 C114 24 122 20 128 17" fill="none" stroke="${c}" stroke-width="1.6" stroke-dasharray="2.5 4.5" stroke-linecap="round"/><g transform="translate(130 16) rotate(-26) scale(.42) translate(-75 -20)"><path d="M8 4.8 L75.2 20 L17.6 20 Z M8 35.2 L75.2 20 L17.6 20 Z" fill="${c}" fill-opacity=".22"/><path d="M6.4 20 L75.2 20 L8 4.8 L17.6 20 L8 35.2 L75.2 20" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g></svg>`}
const evKeepCh=q=>q.choices.length<=2||q.choices.every(c=>!/[0-9x=+−×÷√]/.test(plainQ(c)));
function evItem(it,j,grid){const q=it.q,lab=`<b class="ev-l">${LET[j]})</b> `;let body=`<div class="ev-q">${lab}${q.text}${it.p>1?` <i class="ev-pt">(${it.p} pts)</i>`:''}</div>`;
 if(grid)return body+`<div class="ev-grid"></div><p class="ev-line">= ……………………………</p>`;
 if(q.visual)body+=`<div class="ev-vis">${q.visual}</div>`;
 if(q.type==='choice'&&evKeepCh(q))body+=`<div class="ev-opts">${q.choices.map(c=>`<span>☐ ${c}</span>`).join('')}</div>`;
 else body+=`<p class="ev-line">……………………………………</p><p class="ev-line">……………………………………</p>`;
 return body}
function evCard(o,ex,suj,c){const L=LEVELS.find(l=>l.id===o.level),ch=L.chapters.find(x=>x.id===o.ch);
 return`<div class="ev-card" style="--ev:${c}">${evPlane(c)}<div class="ev-in">
 <div class="ev-top"><span class="ev-tag">Évaluation ${L.label}</span>${o.versions>1?`<span class="ev-suj">Sujet ${suj}</span>`:''}</div>
 <div class="ev-tit"><h2>${esc(o.title||ch.title)}</h2><span class="ev-note">…… / ${o.note}</span></div>
 <p class="ev-id">Nom, prénom : ………………………………… Classe : ……</p>
 <p class="ev-cons">${esc(o.cons)}</p>
 ${ex.map((e,i)=>{const n=e.items.length,mx=Math.max(...e.items.map(x=>plainQ(x.q.text).length+(x.q.type==='choice'&&evKeepCh(x.q)?30:0))),vis=e.items.some(x=>x.q.visual),lim=o.per===4?[14,40]:o.per===2?[50,100]:[70,140],cols=e.grid?Math.min(2,n):vis?Math.min(2,n):mx<=lim[0]?Math.min(3,n):mx<=lim[1]?Math.min(2,n):1;
  return`<div class="ev-ex"><p class="ev-exh"><span class="ev-exl">Exercice ${i+1}</span><span class="ev-exp">/ ${e.pts}</span> ${e.verb?`<b>${e.verb}.</b>`:esc(e.s.t)}</p><div class="ev-box" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${e.items.map((it,j)=>`<div class="ev-it${it.q.visual&&!e.grid?' v':''}">${evItem(it,j,e.grid)}</div>`).join('')}</div></div>`}).join('')}
 </div></div>`}
function evCorr(o,ex,suj){return`<div class="ev-corr"><h3>Corrigé${o.versions>1?` du sujet ${suj}`:''}</h3>${ex.map((e,i)=>`<p class="ev-ch"><b>Exercice ${i+1}</b> (${e.pts} pts) : ${esc(e.s.t)}</p>${METH[o.ch+'/'+e.s.id]?`<p class="ev-m">Méthode : ${METH[o.ch+'/'+e.s.id]}</p>`:''}<ol type="a">${e.items.map(it=>`<li><span class="ev-ans">${it.q.type==='cloze'?'voir la rédaction':it.q.display}</span>${it.p>1?` (${it.p} pts)`:''}</li>`).join('')}</ol>`).join('')}</div>`}
function buildEval(o){const c=EVC[o.level]||'#E26A12',L=LEVELS.find(l=>l.id===o.level),ch=L.chapters.find(x=>x.id===o.ch);
 const S2=['A','B'].slice(0,o.versions).map((suj,v)=>({suj,ex:evGen(mulberry(hashStr(o.seed+'|'+o.level+'|'+o.ch+'|'+o.note+'|'+o.diff+'|'+v)),ch,o.note,o.diff)}));
 const per=o.per,order=per===4?(o.versions>1?[0,1,1,0]:[0,0,0,0]):per===2?(o.versions>1?[0,1]:[0,0]):[0],pages=[];
 const nPages=per===1?o.versions:1;
 for(let p=0;p<nPages;p++){const idx=per===1?[p]:order;pages.push(`<section class="ev-page ev-p${per}${p?' pb':''}">${idx.map(i=>evCard(o,S2[i].ex,S2[i].suj,c)).join('')}</section>`)}
 return pages.join('')+`<section class="sheet pb ev-corrp"><div class="sh-head"><h1>Corrigé : ${esc(o.title||ch.title)}</h1><p class="sh-code">Évaluation ${L.label} sur ${o.note}, code ${esc(o.seed)}</p></div>${S2.map(x=>evCorr(o,x.ex,x.suj)).join('')}</section>`}
function evFit(){document.querySelectorAll('.ev-card').forEach(card=>{const inn=card.querySelector('.ev-in');let f=1;inn.style.fontSize='';inn.style.transform='';
 const H=card.clientHeight-4;for(let k=0;k<4&&inn.scrollHeight>H;k++){f-=.045;inn.style.fontSize=(f*100)+'%'}
 if(inn.scrollHeight>H){const s=Math.max(.6,H/inn.scrollHeight);inn.style.transform=`scale(${s})`;inn.style.transformOrigin='top left';inn.style.width=(100/s)+'%';if(s<.75)card.dataset.tight=1;else delete card.dataset.tight}else delete card.dataset.tight});
 const t=document.querySelector('.ev-card[data-tight]'),w=$('#ev-warn'),pp=document.querySelector('.ev-page');if(w)w.textContent=t?(pp&&pp.classList.contains('ev-p1')?'Le sujet est très chargé : passe en difficulté facile ou en note sur 5.':`Le sujet est serré dans ce format : passe à ${pp&&pp.classList.contains('ev-p4')?'2':'1'} par page pour plus de place.`):''}
function renderProfEval(){
 app.innerHTML=`<a class="crumb" href="#">Accueil</a>${profTabs('eval')}<section class="prof-ui card"><h1>Espace prof : évaluations</h1>
 <p class="hint">Une petite évaluation sur un chapitre, notée sur 5 ou sur 10, prête à imprimer avec son corrigé. Deux sujets (A et B) se placent en quinconce pour que deux voisins n'aient pas le même.</p>
 <div class="pf-grid">
  <label>Niveau <select id="ev-lv">${LEVELS.map(l=>`<option value="${l.id}">${l.label}</option>`).join('')}</select></label>
  <label>Chapitre <select id="ev-ch"></select></label>
  <label>Note <select id="ev-note"><option value="5">sur 5</option><option value="10" selected>sur 10</option></select></label>
  <label>Difficulté <select id="ev-diff"><option value="facile">Facile</option><option value="standard" selected>Standard</option><option value="exigeante">Exigeante</option></select></label>
  <label>Sujets <select id="ev-v"><option value="1">1 sujet</option><option value="2" selected>2 sujets (A/B)</option></select></label>
  <label>Format <select id="ev-per"><option value="4" selected>4 par page (A6)</option><option value="2">2 par page (A5)</option><option value="1">1 par page (A4)</option></select></label>
  <label>Code <input id="ev-seed" maxlength="12" autocomplete="off"></label>
 </div>
 <label class="pf-t">Titre <input id="ev-title" maxlength="60" placeholder="Le nom du chapitre par défaut"></label>
 <label class="pf-t">Consigne <input id="ev-cons" maxlength="90" value="Écris tous tes calculs, une étape par ligne."></label>
 <div class="row"><button class="btn" id="ev-go" type="button">Générer l'évaluation</button><button class="btn ghost" id="ev-new" type="button">Nouveau tirage</button><button class="btn" id="ev-pdf" type="button">Télécharger le PDF</button><button class="btn ghost" id="ev-print" type="button">Imprimer</button></div>
 <p class="hint" id="ev-ph" style="margin-top:10px"></p><p class="err" id="ev-warn"></p></section><div id="ev-out"></div>`;
 const lv=$('#ev-lv'),chS=$('#ev-ch');lv.value=S.lastL&&LEVELS.some(l=>l.id===S.lastL)?S.lastL:'4e';$('#ev-seed').value=Math.random().toString(36).slice(2,7).toUpperCase();
 const fill=()=>{const L=LEVELS.find(l=>l.id===lv.value);chS.innerHTML=L.chapters.filter(c=>c.skills&&!/^problemes/.test(c.id)).map(c=>`<option value="${c.id}">${L.chapters.indexOf(c)+1}. ${c.title}</option>`).join('')};fill();lv.onchange=fill;
 const go=()=>{const o={level:lv.value,ch:chS.value,note:+$('#ev-note').value,diff:$('#ev-diff').value,versions:+$('#ev-v').value,per:+$('#ev-per').value,seed:($('#ev-seed').value.trim()||'X').toUpperCase(),title:$('#ev-title').value.trim(),cons:$('#ev-cons').value.trim()};
  $('#ev-out').innerHTML=buildEval(o);
  requestAnimationFrame(()=>requestAnimationFrame(evFit));
  $('#ev-ph').textContent=`Évaluation générée : ${o.versions>1?'sujets A et B':'1 sujet'}, ${o.per} par page, puis le corrigé. Code : ${o.seed} (garde-le pour la régénérer à l'identique).`;
  $('#ev-out').scrollIntoView({behavior:'smooth',block:'start'})};
 $('#ev-go').onclick=go;$('#ev-new').onclick=()=>{$('#ev-seed').value=Math.random().toString(36).slice(2,7).toUpperCase();go()};
 $('#ev-pdf').onclick=()=>{if(!$('#ev-out').innerHTML)go();setTimeout(()=>{evFit();evPDF()},200)};
 $('#ev-print').onclick=()=>{if(!$('#ev-out').innerHTML)go();setTimeout(()=>{evFit();try{window.print()}catch(e){}},120)};
}

/* ---------- PDF sans bibliothèque : DOM -> SVG -> canvas -> JPEG -> PDF ---------- */
let PDFCSS=null;
/* tout le style de la page (fichiers css du site + styles ajoutés), pour les PDF */
async function pageCSS(){const out=[];for(const sh of document.styleSheets){try{out.push([...sh.cssRules].map(r=>r.cssText).join('\n'))}catch(e){if(sh.href&&new URL(sh.href).origin===location.origin){try{out.push(await (await fetch(sh.href)).text())}catch(_){}}}}return out.join('\n')}
async function domShot(node,W,H,scale,offY=0){
 if(!PDFCSS)PDFCSS=await pageCSS();
 const wrap=document.createElement('div');wrap.setAttribute('xmlns','http://www.w3.org/1999/xhtml');wrap.style.cssText=`width:${W}px;height:${H}px;overflow:hidden;background:#fff;position:relative`;
 const st=document.createElement('style');st.textContent=PDFCSS;wrap.appendChild(st);
 const inner=document.createElement('div');inner.style.cssText=`position:absolute;left:0;top:${-offY}px;width:${W}px`;const cl=node.cloneNode(true);cl.style.margin='0';cl.style.boxShadow='none';inner.appendChild(cl);wrap.appendChild(inner);
 const xml=new XMLSerializer().serializeToString(wrap);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W*scale}" height="${H*scale}" viewBox="0 0 ${W} ${H}"><foreignObject x="0" y="0" width="${W}" height="${H}">${xml}</foreignObject></svg>`;
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();
 const c=document.createElement('canvas');c.width=Math.round(W*scale);c.height=Math.round(H*scale);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
 const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));return{bytes:new Uint8Array(await blob.arrayBuffer()),w:c.width,h:c.height}}
function makePDF(imgs,mm=12){const A4W=595.28,A4H=841.89,m=mm*72/25.4,enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const put=d=>{const b=typeof d==='string'?enc.encode(d):d;parts.push(b);len+=b.length};
 put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const N=imgs.length,obj=(n,body)=>{offs[n]=len;put(`${n} 0 obj\n`);body();put('\nendobj\n')};
 const kids=imgs.map((_,i)=>`${3+i*3} 0 R`).join(' ');
 obj(1,()=>put('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>put(`<< /Type /Pages /Kids [${kids}] /Count ${N} >>`));
 imgs.forEach((im,i)=>{const p=3+i*3,aw=A4W-2*m,ah=im.h/im.w*aw,ahh=Math.min(ah,A4H-2*m),aww=ahh/ah*aw;
  const cs=`q ${aww.toFixed(2)} 0 0 ${ahh.toFixed(2)} ${m.toFixed(2)} ${(A4H-m-ahh).toFixed(2)} cm /Im0 Do Q`;
  obj(p,()=>put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4W} ${A4H}] /Resources << /XObject << /Im0 ${p+2} 0 R >> >> /Contents ${p+1} 0 R >>`));
  obj(p+1,()=>put(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
  obj(p+2,()=>{put(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`);put(im.bytes);put('\nendstream')})});
 const n=3+N*3,xref=len;let x=`xref\n0 ${n}\n0000000000 65535 f \n`;for(let i=1;i<n;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 put(x+`trailer\n<< /Size ${n} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})}
async function savePDF(blob,name){const fn=name.replace(/[\/\\:*?"<>|]/g,'-');
 const ns=await Promise.race([getDL(),new Promise(r=>setTimeout(()=>r(null),2500))]);
 if(ns){try{await ns.save({filename:fn,data:blob});toast('PDF enregistré');return}catch(err){const c=err&&err.code;if(c==='declined'){toast('Téléchargement annulé');return}}}
 try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);toast('PDF prêt')}catch(e){toast('Le PDF n\'a pas pu être téléchargé ici')}}
async function evPDF(){const out=$('#ev-out');if(!out||!out.innerHTML)return;toast('Fabrication du PDF…');
 try{const imgs=[],SC=2.6;for(const pg of out.querySelectorAll('.ev-page')){const r=pg.getBoundingClientRect();imgs.push(await domShot(pg,r.width,r.height,SC))}
  const cp=out.querySelector('.ev-corrp');if(cp){const pw=imgs.length?out.querySelector('.ev-page').getBoundingClientRect().width:703,ph=pw*272/186;
   const prev=cp.style.cssText;cp.style.width=pw+'px';cp.style.maxWidth='none';cp.style.margin='0';cp.style.padding='0';const H=cp.scrollHeight;
   for(let y=0;y<H;y+=ph-20)imgs.push(await domShot(cp,pw,Math.min(ph,H-y+10),SC,y));cp.style.cssText=prev}
  const o=$('#ev-ph').textContent.match(/Code : (\w+)/),ch=$('#ev-ch').selectedOptions[0].textContent.replace(/^\d+\.\s*/,'');
  await savePDF(makePDF(imgs),`Evaluation ${$('#ev-lv').value} - ${ch}${o?' - '+o[1]:''}.pdf`)}
 catch(e){console.log(e);toast('Le PDF n\'a pas pu être fabriqué : utilise « Imprimer ».')}}



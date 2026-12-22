/* ============================================================
   Comptes élèves en ligne (Supabase) : rejoindre sa classe, progression
   synchronisée, devoirs ; côté prof : classes, suivi, devoirs.
   Rien ne s'active tant que CX_URL et CX_KEY sont vides.
   ============================================================ */
const CX_URL = 'https://ugtboucvtrznnyzyvfoy.supabase.co';   // ex. https://xxxx.supabase.co
const CX_KEY = 'sb_publishable_Eojc_VLSse2Am3DVjyAkzA_-eosNZTd';   // clé « anon public » (publique par nature)
const cxOn = () => !!(CX_URL && CX_KEY);
const CXK = 'carreaux-cx', CXP = 'carreaux-cx-prof';
let CX = {}; try { CX = JSON.parse(localStorage.getItem(CXK)) || {} } catch (e) {}
const cxStore = () => { try { localStorage.setItem(CXK, JSON.stringify(CX)) } catch (e) {} };

async function cxRpc(fn, args, jwt) {
  const r = await fetch(`${CX_URL}/rest/v1/rpc/${fn}`, { method: 'POST',
    headers: Object.assign({ apikey: CX_KEY, 'Content-Type': 'application/json' }, jwt ? { Authorization: 'Bearer ' + jwt } : {}),
    body: JSON.stringify(args) });
  if (!r.ok) throw new Error('http ' + r.status);
  return r.json();
}

/* ---------- fusion de deux progressions : on garde toujours le meilleur ---------- */
function cxMerge(a, b) {
  if (!b || typeof b !== 'object') return a;
  for (const k in b) {
    const x = a[k], y = b[k];
    if (x === undefined || x === null || x === '') { a[k] = y; continue }
    if (k === 'hg') { if ((y && y.spent || 0) > (x && x.spent || 0)) a[k] = y; continue }
    if (k === 'lastDay') { if (y > x) { a.lastDay = y; if (b.streak != null) a.streak = b.streak } continue }
    if (k === 'streak' || k === 'name') continue;
    if (typeof x === 'number' && typeof y === 'number') a[k] = Math.max(x, y);
    else if (Array.isArray(x) && Array.isArray(y)) { y.forEach(v => { if (typeof v !== 'object' && !x.includes(v)) x.push(v) }) }
    else if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x)) {
      for (const j in y) { if (typeof y[j] === 'number') x[j] = Math.max(typeof x[j] === 'number' ? x[j] : 0, y[j]); else if (x[j] === undefined) x[j] = y[j] }
    }
  }
  return a;
}

/* ---------- envoi de la progression (après chaque enregistrement, regroupé) ---------- */
let cxT = 0, cxBusy = false;
function cxSync(now) {
  if (!cxOn() || !CX.token) return;
  clearTimeout(cxT);
  cxT = setTimeout(async () => {
    if (cxBusy) return cxSync();
    cxBusy = true;
    try { const ok = await cxRpc('eleve_sauver', { p_token: CX.token, p_etat: S, p_xp: S.xp || 0 }); if (ok === false) cxLost() }
    catch (e) {} finally { cxBusy = false }
  }, now ? 50 : 4000);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && CX.token) cxSync(true) });
function cxLost() { CX = {}; cxStore(); toast('Ta session de classe a été fermée : reconnecte-toi avec ton code.'); cxHome() }

function cxApply(el) {
  CX.prenom = el.prenom; CX.classes = el.classes || []; CX.devoirs = el.devoirs || []; CX.at = Date.now(); cxStore();
}
async function cxRefresh() {
  if (!cxOn() || !CX.token) return;
  try {
    const r = await cxRpc('eleve_etat', { p_token: CX.token });
    if (r.erreur === 'session') return cxLost();
    if (r.eleve) { cxMerge(S, r.eleve.etat); save(); cxApply(r.eleve); if (!location.hash || location.hash === '#') { renderMe(); renderHome() } else cxHome() }
  } catch (e) {}
}

/* ---------- accueil : devoirs + carte « Ma classe » ---------- */
const CX_ERR = { code: 'Ce code de classe n\'existe pas. Vérifie-le avec M. Thyes.', pin: 'Code secret incorrect. Attention : après 5 essais, il faut attendre 15 minutes.',
  bloque: 'Trop d\'essais : attends 15 minutes, ou demande à M. Thyes un nouveau code.', pin_format: 'Le code secret doit avoir 4 chiffres.',
  prenom: 'Écris ton prénom et l\'initiale de ton nom, par exemple « Léa M. ».', complet: 'Cette classe est complète. Préviens M. Thyes.',
  homonyme: 'Un élève porte déjà ce prénom dans ce groupe. Préviens M. Thyes.', session: 'Reconnecte-toi avec ton code de classe.' };
const cxChap = k => { const [l, c] = String(k).split('/'), L = LEVELS.find(x => x.id === l), ch = L && L.chapters.find(x => x.id === c); return { L, ch } };
const cxDate = d => d ? new Date(String(d).slice(0, 10) + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
const cxStars = n => n === 4 ? '◆ Diamant' : '★'.repeat(n) + ' ' + PAL[n].nm;

function cxDevoirsHTML() {
  const ds = (CX.devoirs || []).filter(d => cxChap(d.chap).ch);
  if (!ds.length) return '';
  const td = today();
  return `<section class="sec"><div class="card cx-dev"><h2>Mes devoirs</h2><ul>${ds.map(d => {
    const { L, ch } = cxChap(d.chap), b = S.best[d.chap] || 0, ok = b >= d.etoiles, late = !ok && d.echeance && String(d.echeance).slice(0, 10) < td;
    return `<li class="${ok ? 'ok' : late ? 'late' : ''}"><div><b>${esc(ch.title)}</b> <small>${L.label}</small><br><span class="cx-s">Objectif : ${cxStars(d.etoiles)}${d.echeance ? ` · pour ${cxDate(d.echeance)}` : ''}</span>${d.consigne ? `<br><span class="cx-s">${esc(d.consigne)}</span>` : ''}</div>
      ${ok ? '<span class="stamp ok">Fait</span>' : `<a class="btn ghost" href="#lecon-${L.id}-${ch.id}">${late ? 'En retard' : 'J\'y vais'}</a>`}</li>`
  }).join('')}</ul></div></section>`;
}
function cxCardHTML(onb) {
  if (CX.token) return `<h2>Ma classe</h2><p>Tu es dans : <b>${(CX.classes || []).map(c => esc(c.nom)).join(', ')}</b>, sous le nom <b>${esc(CX.prenom || '')}</b></p>
    <p class="hint">Ta progression est enregistrée en ligne : tu la retrouves sur n'importe quel appareil avec ton code de classe, ton prénom et ton code secret.</p>
    <details><summary>Rejoindre un autre groupe (soutien…)</summary><form id="cxJoin2" class="restore"><label for="cxC2">Code du groupe</label><div class="row"><input id="cxC2" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn" type="submit">Rejoindre</button></div><p class="err" id="cxE2"></p></form></details>
    <button class="btn ghost" id="cxOut" type="button">Se déconnecter de cet appareil</button>`;
  return `${onb ? '' : '<h2>Rejoins ta classe</h2><p>M. Thyes t\'a donné un code de classe ? Entre-le ici : ta progression sera enregistrée en ligne et tu verras tes devoirs.</p>'}
    <form id="cxJoin" class="cx-form" autocomplete="off">
      <label>Code de classe<input id="cxC" autocapitalize="characters" spellcheck="false" placeholder="ex. 4B-K7Q" required></label>
      <label>Prénom et initiale du nom<input id="cxN" maxlength="30" placeholder="ex. Léa M." required></label>
      <label>Code secret (4 chiffres)<input id="cxP" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" required></label>
      <button class="btn" type="submit">${onb ? 'C\'est parti' : 'Rejoindre ma classe'}</button>
      <p class="hint">La première fois, tu choisis ton code secret : retiens-le bien. Les fois suivantes, les mêmes informations te reconnectent. Code oublié ? M. Thyes peut le changer.</p>
      <p class="err" id="cxE"></p></form>`;
}
function cxHome() {
  if (!cxOn()) return;
  const td = $('#todo'); if (td && typeof todoHTML === 'function') { td.innerHTML = todoHTML(); bindTodo() }
  const card = $('#cxCard'); if (!card) return;
  card.innerHTML = cxCardHTML(card.dataset.onb === '1');
  const f = $('#cxJoin');
  if (f) f.onsubmit = async e => {
    e.preventDefault(); const err = $('#cxE'); err.textContent = ''; const btn = f.querySelector('button'); btn.disabled = true;
    try {
      const r = await cxRpc('eleve_entrer', { p_code: $('#cxC').value, p_prenom: $('#cxN').value, p_pin: $('#cxP').value });
      if (r.erreur) { err.textContent = CX_ERR[r.erreur] || 'Impossible pour le moment.'; return }
      CX = { token: r.eleve.token }; cxApply(r.eleve);
      if (!r.nouveau) cxMerge(S, r.eleve.etat);
      if (!S.name) S.name = r.eleve.prenom;
      const cl = (r.eleve.classes || [])[0]; if (!S.niv && cl && LEVELS.find(l => l.id === cl.niveau)) { S.niv = cl.niveau; S.lastL = cl.niveau }
      save(); cxSync(true);
      toast(r.nouveau ? 'Bienvenue ! Ta progression est maintenant enregistrée en ligne.' : 'Content de te revoir : progression récupérée.');
      renderMe(); if (!location.hash || location.hash === '#') { renderHome(); window.scrollTo(0, 0) } else cxHome();
    } catch (e2) { err.textContent = 'Pas de connexion internet pour le moment. Réessaie plus tard.' }
    finally { btn.disabled = false }
  };
  const f2 = $('#cxJoin2');
  if (f2) f2.onsubmit = async e => {
    e.preventDefault(); const err = $('#cxE2'); err.textContent = '';
    try { const r = await cxRpc('eleve_rejoindre', { p_token: CX.token, p_code: $('#cxC2').value });
      if (r.erreur) { err.textContent = CX_ERR[r.erreur] || 'Impossible pour le moment.'; return }
      cxApply(r.eleve); toast('Groupe rejoint'); cxHome() } catch (e2) { err.textContent = 'Pas de connexion internet pour le moment.' }
  };
  const o = $('#cxOut');
  if (o) o.onclick = () => { if (!confirm('Se déconnecter de la classe sur cet appareil ? Ta progression reste enregistrée en ligne.')) return; cxSync(true); CX = {}; cxStore(); route() };
}

/* ============================================================
   Espace prof : classes en ligne
   ============================================================ */
let CXP_S = null; try { CXP_S = JSON.parse(localStorage.getItem(CXP)) } catch (e) {}
const cxpStore = () => { try { CXP_S ? localStorage.setItem(CXP, JSON.stringify(CXP_S)) : localStorage.removeItem(CXP) } catch (e) {} };
async function cxAuth(body, grant) {
  const r = await fetch(`${CX_URL}/auth/v1/token?grant_type=${grant}`, { method: 'POST', headers: { apikey: CX_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error_description || j.msg || 'auth');
  CXP_S = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in - 60) * 1000 }; cxpStore();
}
async function cxJwt() {
  if (!CXP_S) throw new Error('login');
  if (Date.now() > CXP_S.exp) { try { await cxAuth({ refresh_token: CXP_S.rt }, 'refresh_token') } catch (e) { CXP_S = null; cxpStore(); throw new Error('login') } }
  return CXP_S.at;
}
async function cxDb(path, opt = {}) {
  const jwt = await cxJwt();
  const r = await fetch(`${CX_URL}/rest/v1/${path}`, { method: opt.method || 'GET',
    headers: { apikey: CX_KEY, Authorization: 'Bearer ' + jwt, 'Content-Type': 'application/json', Prefer: 'return=representation' },
    body: opt.body ? JSON.stringify(opt.body) : undefined });
  if (r.status === 401) { CXP_S = null; cxpStore(); throw new Error('login') }
  if (!r.ok) throw new Error((await r.text()).slice(0, 200));
  return r.status === 204 ? null : r.json();
}
const cxCode = nom => { const p = (nom.toUpperCase().normalize('NFD').replace(/[^A-Z0-9]/g, '') || 'C').slice(0, 3); let s = ''; for (let i = 0; i < 3; i++) s += B32[Math.floor(Math.random() * 32)]; return p + '-' + s.replace(/[01]/g, 'K') };
const cxAgo = d => { if (!d) return null; return Math.floor((Date.now() - new Date(d).getTime()) / 864e5) };
const cxAgoTxt = n => n == null ? 'jamais' : n === 0 ? 'aujourd\'hui' : n === 1 ? 'hier' : `il y a ${n} j`;
const cxDots = b => b ? `<span class="pc-b pc-${b}" title="${PAL[b].nm}">${b === 4 ? '◆' : '★'.repeat(b)}</span>` : '<span class="pc-b pc-0">·</span>';

function cxProfLogin() {
  app.innerHTML = `<a class="crumb" href="#">Accueil</a>${profTabs('suivi')}<section class="card prof-ui" style="max-width:520px"><h1>Classes en ligne</h1>
   <p class="hint">Connecte-toi avec ton compte Supabase (le compte créé pour Carreaux).</p>
   <form id="cxL" class="cx-form"><label>Adresse mail<input id="cxLm" type="email" autocomplete="username" value="kilian.thyes.maths@gmail.com"></label>
   <label>Mot de passe<input id="cxLp" type="password" autocomplete="current-password"></label><button class="btn" type="submit">Se connecter</button><p class="err" id="cxLe"></p></form></section>`;
  $('#cxL').onsubmit = async e => { e.preventDefault(); $('#cxLe').textContent = '';
    try { await cxAuth({ email: $('#cxLm').value.trim(), password: $('#cxLp').value }, 'password'); renderProfSuivi() }
    catch (e2) { $('#cxLe').textContent = 'Connexion impossible : vérifie l\'adresse et le mot de passe.' } };
}

let CXV = { classe: null };
async function renderProfSuivi() {
  if (!profOk()) return profLock(renderProfSuivi);
  if (!cxOn()) { app.innerHTML = `<a class="crumb" href="#">Accueil</a>${profTabs('suivi')}<section class="card prof-ui"><h1>Classes en ligne</h1><p class="hint">La base de données n'est pas encore branchée.</p></section>`; return }
  if (!CXP_S) return cxProfLogin();
  app.innerHTML = `<a class="crumb" href="#">Accueil</a>${profTabs('suivi')}<section class="card prof-ui"><h1>Classes en ligne</h1><p class="hint">Chargement…</p></section>`;
  let cls, ins, els;
  try {
    [cls, ins, els] = await Promise.all([cxDb('classes?select=*&order=created_at'), cxDb('inscriptions?select=*'), cxDb('eleves?select=id,prenom,xp,vu_le,etat,bloque_jusqua,created_at')]);
  } catch (e) { if (e.message === 'login') return cxProfLogin(); app.querySelector('.hint').textContent = 'Erreur : ' + e.message; return }
  const byC = id => ins.filter(i => i.classe_id === id).map(i => els.find(e => e.id === i.eleve_id)).filter(Boolean).sort((a, b) => a.prenom.localeCompare(b.prenom, 'fr'));
  if (!CXV.classe || !cls.find(c => c.id === CXV.classe)) CXV.classe = cls[0] && cls[0].id;
  const C = cls.find(c => c.id === CXV.classe);
  const lv = LEVELS.filter(L => ['6e', '5e', '4e', '3e'].includes(L.id));
  app.innerHTML = `<a class="crumb" href="#">Accueil</a>${profTabs('suivi')}
  <section class="card prof-ui"><div class="cx-top"><h1>Classes en ligne</h1><button class="btn ghost" id="cxLo" type="button">Se déconnecter</button></div>
   <div class="cx-cls">${cls.map(c => { const n = byC(c.id), act = n.filter(e => { const a = cxAgo(e.vu_le); return a != null && a <= 7 }).length;
      return `<button type="button" class="cx-cl ${c.id === CXV.classe ? 'on' : ''}" data-id="${c.id}"><b>${esc(c.nom)}</b><span class="cx-code">${esc(c.code)}</span><small>${n.length} élève${n.length > 1 ? 's' : ''} · ${act} actif${act > 1 ? 's' : ''} cette semaine</small></button>` }).join('')}</div>
   <details class="cx-new"><summary>Créer une classe ou un groupe</summary><form id="cxNew" class="cx-form cx-row"><label>Nom<input id="cxNn" maxlength="40" placeholder="ex. 4e B, Soutien 5e" required></label>
     <label>Niveau<select id="cxNl">${lv.map(L => `<option value="${L.id}">${L.label}</option>`).join('')}</select></label><button class="btn" type="submit">Créer</button></form></details></section>
  <div id="cxMain"></div>`;
  $('#cxLo').onclick = () => { CXP_S = null; cxpStore(); cxProfLogin() };
  app.querySelectorAll('.cx-cl').forEach(b => b.onclick = () => { CXV.classe = b.dataset.id; CXV.el = null; renderProfSuivi() });
  $('#cxNew').onsubmit = async e => { e.preventDefault(); const nom = $('#cxNn').value.trim(); if (!nom) return;
    for (let k = 0; k < 4; k++) { try { const r = await cxDb('classes', { method: 'POST', body: { nom, niveau: $('#cxNl').value, code: cxCode(nom) } }); CXV.classe = r[0].id; toast('Classe créée'); return renderProfSuivi() } catch (e2) { if (!/duplicate|unique/i.test(e2.message)) { toast('Erreur : ' + e2.message); return } } } };
  if (!C) { $('#cxMain').innerHTML = `<section class="card prof-ui"><p class="hint">Crée ta première classe : un code sera généré, à donner aux élèves.</p></section>`; return }
  cxClasse(C, byC(C.id), cls, ins);
}

async function cxClasse(C, eleves, cls, ins) {
  const L = LEVELS.find(l => l.id === C.niveau) || LEVELS[0], chs = ready(L);
  let devs = []; try { devs = await cxDb(`devoirs?classe_id=eq.${C.id}&select=*&order=echeance.asc.nullslast`) } catch (e) {}
  const best = (e, k) => (e.etat && e.etat.best && e.etat.best[k]) || 0;
  const inactifs = eleves.filter(e => { const a = cxAgo(e.vu_le); return a == null || a > 10 });
  const avg = chs.map(c => { const k = L.id + '/' + c.id; return eleves.length ? Math.round(100 * eleves.filter(e => best(e, k) > 0).length / eleves.length) : 0 });
  const tdy = today();
  $('#cxMain').innerHTML = `
  <section class="card prof-ui pc-card"><div class="cx-top"><h2 class="h2s" style="margin:0">${esc(C.nom)} <small>(${L.label})</small></h2>
    <div class="cx-big">Code à donner : <b>${esc(C.code)}</b></div></div>
    ${inactifs.length ? `<p class="cx-alert">⚠ Pas d'activité depuis plus de 10 jours : ${inactifs.map(e => `<b>${esc(e.prenom)}</b>`).join(', ')}.</p>` : ''}
    ${eleves.length ? `<div class="c-tw"><table class="c-tab pc-tab"><tr><td>Élève</td><td>Activité</td><td>XP</td>${chs.map(c => `<td title="${esc(c.title)}">${L.chapters.indexOf(c) + 1}</td>`).join('')}</tr>
    ${eleves.map(e => { const a = cxAgo(e.vu_le); return `<tr class="cx-tr" data-id="${e.id}"><td><b>${esc(e.prenom)}</b>${e.bloque_jusqua && new Date(e.bloque_jusqua) > new Date() ? ' 🔒' : ''}</td><td class="${a == null || a > 10 ? 'koc' : ''}">${cxAgoTxt(a)}</td><td>${e.xp}</td>${chs.map(c => `<td>${cxDots(best(e, L.id + '/' + c.id))}</td>`).join('')}</tr>` }).join('')}
    <tr class="pc-avg"><td>Ont commencé</td><td></td><td></td>${avg.map(p => `<td>${p} %</td>`).join('')}</tr></table></div>
    <p class="hint">Clique sur un élève pour changer son code secret, le renommer ou fusionner deux comptes. ★ Bronze, ★★ Argent, ★★★ Or, ◆ Diamant.</p>`
    : `<p class="hint">Aucun élève pour l'instant. Donne le code <b>${esc(C.code)}</b> : chaque élève va sur Carreaux, en bas de l'accueil, rubrique « Rejoins ta classe ».</p>`}
    <div id="cxEl"></div>
    <details class="cx-new"><summary>Renommer ou supprimer ce groupe</summary><div class="cx-row"><button class="btn ghost" id="cxRen" type="button">Renommer</button><button class="btn ghost" id="cxDel" type="button">Supprimer le groupe</button></div></details>
  </section>
  <section class="card prof-ui"><h2 class="h2s" style="margin-top:0">Devoirs</h2>
    <form id="cxDv" class="cx-form cx-row"><label>Chapitre<select id="cxDc">${chs.map(c => `<option value="${L.id}/${c.id}">${L.chapters.indexOf(c) + 1}. ${esc(c.title)}</option>`).join('')}</select></label>
      <label>Objectif<select id="cxDe">${[1, 2, 3, 4].map(n => `<option value="${n}" ${n === 2 ? 'selected' : ''}>${cxStars(n)}</option>`).join('')}</select></label>
      <label>Pour le<input id="cxDd" type="date"></label><label class="cx-wide">Consigne (facultatif)<input id="cxDt" maxlength="200" placeholder="ex. avant le contrôle de jeudi"></label>
      <button class="btn" type="submit">Donner ce devoir</button></form>
    ${devs.length ? `<ul class="cx-dl">${devs.map(d => { const { ch } = cxChap(d.chap), fait = eleves.filter(e => best(e, d.chap) >= d.etoiles), pas = eleves.filter(e => best(e, d.chap) < d.etoiles), late = d.echeance && String(d.echeance).slice(0, 10) < tdy;
      return `<li><div><b>${ch ? esc(ch.title) : esc(d.chap)}</b> · ${cxStars(d.etoiles)}${d.echeance ? ` · <span class="${late ? 'koc' : ''}">${cxDate(d.echeance)}</span>` : ''}${d.consigne ? `<br><small>${esc(d.consigne)}</small>` : ''}
        <br><span class="cx-s"><b>${fait.length} / ${eleves.length}</b> ont fini${pas.length && pas.length <= 15 ? ` · pas encore : ${pas.map(e => esc(e.prenom)).join(', ')}` : ''}</span></div>
        <button class="btn ghost cx-dx" data-id="${d.id}" type="button" title="Supprimer">Supprimer</button></li>` }).join('')}</ul>` : '<p class="hint">Aucun devoir en cours.</p>'}
  </section>`;
  $('#cxDv').onsubmit = async e => { e.preventDefault();
    try { await cxDb('devoirs', { method: 'POST', body: { classe_id: C.id, chap: $('#cxDc').value, etoiles: +$('#cxDe').value, echeance: $('#cxDd').value || null, consigne: $('#cxDt').value.trim() || null } }); toast('Devoir donné'); renderProfSuivi() }
    catch (e2) { toast('Erreur : ' + e2.message) } };
  app.querySelectorAll('.cx-dx').forEach(b => b.onclick = async () => { if (!confirm('Supprimer ce devoir ?')) return; await cxDb('devoirs?id=eq.' + b.dataset.id, { method: 'DELETE' }); renderProfSuivi() });
  $('#cxRen').onclick = async () => { const n = prompt('Nouveau nom du groupe', C.nom); if (!n || !n.trim()) return; await cxDb('classes?id=eq.' + C.id, { method: 'PATCH', body: { nom: n.trim().slice(0, 40) } }); renderProfSuivi() };
  $('#cxDel').onclick = async () => { if (!confirm(`Supprimer « ${C.nom} » et ses devoirs ? Les comptes des élèves restent (ils peuvent être dans d'autres groupes).`)) return; await cxDb('classes?id=eq.' + C.id, { method: 'DELETE' }); CXV.classe = null; renderProfSuivi() };
  app.querySelectorAll('.cx-tr').forEach(tr => tr.onclick = () => cxEleve(eleves.find(e => e.id === tr.dataset.id), C, eleves, L, chs));
}

function cxEleve(e, C, eleves, L, chs) {
  const box = $('#cxEl'), sk = (e.etat && e.etat.sk) || {};
  const weak = Object.entries(sk).filter(([k, v]) => k.startsWith(L.id + '/') && v > 0 && v < 50).sort((a, b) => a[1] - b[1]).slice(0, 6)
    .map(([k, v]) => { const f = typeof findSk === 'function' ? findSk(k) : null; return f && f.sk ? `${esc(f.sk.t)} (${v} %)` : null }).filter(Boolean);
  box.innerHTML = `<div class="cx-panel"><h3>${esc(e.prenom)}</h3>
   <p class="hint">Inscrit le ${new Date(e.created_at).toLocaleDateString('fr-FR')} · dernière activité : ${cxAgoTxt(cxAgo(e.vu_le))} · ${e.xp} XP</p>
   ${weak.length ? `<p><b>Compétences fragiles :</b> ${weak.join(', ')}.</p>` : ''}
   <div class="cx-row"><button class="btn ghost" id="cxPin" type="button">Nouveau code secret</button><button class="btn ghost" id="cxRn" type="button">Renommer</button>
   ${eleves.length > 1 ? `<label>Fusionner avec<select id="cxFu"><option value="">—</option>${eleves.filter(x => x.id !== e.id).map(x => `<option value="${x.id}">${esc(x.prenom)}</option>`).join('')}</select></label>` : ''}
   <button class="btn ghost" id="cxOutC" type="button">Retirer de ce groupe</button><button class="btn ghost" id="cxSup" type="button">Supprimer le compte</button></div></div>`;
  box.scrollIntoView({ block: 'nearest' });
  $('#cxPin').onclick = async () => { const p = String(Math.floor(1000 + Math.random() * 9000));
    const ok = await cxRpc('prof_nouveau_pin', { p_eleve: e.id, p_pin: p }, await cxJwt());
    if (ok) alert(`Nouveau code secret de ${e.prenom} : ${p}\nDonne-le-lui : il se reconnecte avec le code de classe, son prénom et ce code.`); else toast('Impossible') };
  $('#cxRn').onclick = async () => { const n = prompt('Prénom et initiale', e.prenom); if (!n || !n.trim()) return; await cxDb('eleves?id=eq.' + e.id, { method: 'PATCH', body: { prenom: n.trim().slice(0, 30) } }); renderProfSuivi() };
  const fu = $('#cxFu'); if (fu) fu.onchange = async () => { const o = eleves.find(x => x.id === fu.value); if (!o) return;
    if (!confirm(`Fusionner « ${o.prenom} » dans « ${e.prenom} » ? Le compte « ${o.prenom} » sera supprimé ; la meilleure progression est gardée.`)) { fu.value = ''; return }
    await cxRpc('prof_fusionner', { p_garder: e.id, p_suppr: o.id }, await cxJwt()); toast('Comptes fusionnés'); renderProfSuivi() };
  $('#cxOutC').onclick = async () => { if (!confirm(`Retirer ${e.prenom} de ${C.nom} ?`)) return; await cxDb(`inscriptions?eleve_id=eq.${e.id}&classe_id=eq.${C.id}`, { method: 'DELETE' }); renderProfSuivi() };
  $('#cxSup').onclick = async () => { if (!confirm(`Supprimer définitivement le compte de ${e.prenom} ? Sa progression en ligne sera effacée.`)) return; await cxDb('eleves?id=eq.' + e.id, { method: 'DELETE' }); renderProfSuivi() };
}

/* ---------- démarrage ---------- */
if (cxOn()) {
  const fp = document.getElementById('footPriv'); if (fp) fp.textContent = 'Ta progression reste sur cet appareil. Si tu rejoins ta classe, elle est aussi enregistrée en ligne (prénom, initiale, résultats), visible seulement par M. Thyes et effacée en fin d\'année.';
  if (['', '#', '#moi', '#classe', '#sauvegarde', '#prof-suivi'].includes(location.hash)) route();
  if (CX.token) cxRefresh();
}

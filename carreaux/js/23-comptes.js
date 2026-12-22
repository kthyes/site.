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
    const tk = CX.token; if (!tk) return;
    cxBusy = true;
    try { const ok = await cxRpc('eleve_sauver', { p_token: tk, p_etat: S, p_xp: S.xp || 0 }); if (ok === false && CX.token === tk) cxLost() }
    catch (e) {} finally { cxBusy = false }
  }, now ? 50 : 4000);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && CX.token) cxSync(true) });
function cxLost() { CX = {}; cxStore(); toast('Ta session de classe a été fermée : reconnecte-toi avec ton code.'); cxHome() }

/* ---------- appareil partagé : chaque élève garde sa propre progression ---------- */
const CXA = 'carreaux-cote';   // progression d'une autre personne, mise de côté le temps d'une connexion
const cxVide = () => ({ name: '', xp: 0, streak: 0, lastDay: '', best: {}, sk: {}, badges: [], defiDay: '', defiOk: false, played: [] });
const cxCle = t => String(t || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim();
const cxEntame = () => (S.xp || 0) > 0 || Object.keys(S.best || {}).length > 0;
// « Léa » (sans compte) et « Léa M. » : même élève ; « Léa M. » et « Léa B. » : non
function cxMeme(prenom) { const a = cxCle(S.name), b = cxCle(prenom); return !!a && (a === b || a === b.split(' ')[0]) }
function cxDemande(form) {
  return new Promise(res => {
    form.style.display = 'none';
    form.insertAdjacentHTML('afterend', `<div class="cx-form" id="cxQui"><p><b>Il y a déjà une progression sur cet appareil${S.name ? `, au nom de « ${esc(S.name)} »` : ''} (${S.xp || 0} XP). C'est la tienne ?</b></p>
      <button class="btn" type="button" data-r="1">Oui, c'est la mienne</button><button class="btn ghost" type="button" data-r="">Non, c'est quelqu'un d'autre</button>
      <p class="hint">Si ce n'est pas la tienne, elle est mise de côté et reviendra quand tu te déconnecteras.</p></div>`);
    $('#cxQui').querySelectorAll('button').forEach(b => b.onclick = () => { $('#cxQui').remove(); form.style.display = ''; res(!!b.dataset.r) });
    $('#cxQui').scrollIntoView({ block: 'center' });
  });
}
async function cxQuitter() {
  const tk = CX.token; clearTimeout(cxT);
  for (let i = 0; cxBusy && i < 50; i++) await new Promise(r => setTimeout(r, 100));
  let ok; try { ok = await cxRpc('eleve_sauver', { p_token: tk, p_etat: S, p_xp: S.xp || 0 }) }
  catch (e) { toast('Pas de connexion internet : réessaie plus tard, sinon tes derniers progrès seraient perdus.'); return }
  if (CX.token !== tk) return;
  if (ok === false) return cxLost();
  let cote = null; try { cote = JSON.parse(localStorage.getItem(CXA)); localStorage.removeItem(CXA) } catch (e) {}
  // l'ordre compte : on vide CX avant save(), pour ne pas envoyer une progression vide sur le compte
  srDel(); CX = {}; clearTimeout(cxT); S = Object.assign(cxVide(), cote || {}); combo = 0; save(); cxStore(); applySkin();
  toast('Tu es déconnecté de cet appareil.');
  if (location.hash.slice(1)) location.hash = ''; else route();
}
// un autre onglet a changé d'élève : on recharge pour ne pas mélanger
addEventListener('storage', e => { if (e.key !== CXK) return; let t; try { t = (JSON.parse(e.newValue) || {}).token } catch (_) {} if (t !== CX.token) { clearTimeout(cxT); CX = {}; location.reload() } });

function cxApply(el) {
  CX.prenom = el.prenom; CX.classes = el.classes || []; CX.devoirs = el.devoirs || []; CX.at = Date.now(); cxStore();
}
async function cxRefresh() {
  if (!cxOn() || !CX.token) return;
  const tk = CX.token;
  try {
    const r = await cxRpc('eleve_etat', { p_token: tk });
    if (CX.token !== tk) return;
    if (r.erreur === 'session') return cxLost();
    if (r.eleve) { cxMerge(S, r.eleve.etat); save(); cxApply(r.eleve); if (!location.hash || location.hash === '#') { renderMe(); renderHome() } else cxHome() }
  } catch (e) {}
}

/* ---------- accueil : devoirs + carte « Ma classe » ---------- */
const CX_ERR = { code: 'Ce code de classe n\'existe pas. Vérifie-le avec M. Thyes.', pin: 'Code secret incorrect. Attention : après 5 essais, il faut attendre 15 minutes.',
  bloque: 'Trop d\'essais : attends 15 minutes, ou demande à M. Thyes un nouveau code.', pin_format: 'Le code secret doit avoir 4 chiffres.',
  prenom: 'Écris ton prénom et l\'initiale de ton nom, par exemple « Léa M. ».', complet: 'Cette classe est complète. Préviens M. Thyes.',
  homonyme: 'Un élève porte déjà ce prénom dans ce groupe. Préviens M. Thyes.', session: 'Reconnecte-toi avec ton code de classe.' };
const cxDate = d => d ? new Date(String(d).slice(0, 10) + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }) : '';
const cxStars = n => n === 4 ? '◆ Diamant' : '★'.repeat(n) + ' ' + PAL[n].nm;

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
      const etat = r.nouveau ? {} : r.eleve.etat || {};
      if (cxEntame() && (cxMeme(r.eleve.prenom) || await cxDemande(f))) cxMerge(S, etat);
      else {
        if (cxEntame()) try { localStorage.setItem(CXA, JSON.stringify(S)) } catch (e3) {}
        srDel(); S = Object.assign(cxVide(), etat); combo = 0;
      }
      if (!S.name) S.name = r.eleve.prenom;
      const cl = (r.eleve.classes || [])[0]; if (!S.niv && cl && LEVELS.find(l => l.id === cl.niveau)) { S.niv = cl.niveau; S.lastL = cl.niveau }
      save(); CX = { token: r.eleve.token }; cxApply(r.eleve); cxSync(true); applySkin();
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
  if (o) o.onclick = () => { if (!confirm('Te déconnecter de cet appareil ? Ta progression reste enregistrée en ligne : tu la retrouveras avec ton code de classe, ton prénom et ton code secret.')) return; o.disabled = true; cxQuitter().finally(() => { o.disabled = false }) };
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

let CXV = { classe: null, tab: 'vue', el: null, chapDv: null };
async function renderProfSuivi() {
  if (!profOk()) return profLock(renderProfSuivi);
  const shell = inner => `<a class="crumb" href="#">Accueil</a>${profTabs('suivi')}<section class="prof-ui cxp">${inner}</section>`;
  if (!cxOn()) { app.innerHTML = shell('<h1>Mes classes</h1><p class="hint">La base de données n\'est pas encore branchée.</p>'); return }
  if (!CXP_S) return cxProfLogin();
  app.innerHTML = shell('<h1>Mes classes</h1><p class="hint">Chargement…</p>');
  let cls, ins, els, devs;
  try {
    [cls, ins, els, devs] = await Promise.all([cxDb('classes?select=*&order=created_at'), cxDb('inscriptions?select=*'), cxDb('eleves?select=id,prenom,xp,vu_le,etat,bloque_jusqua,created_at'), cxDb('devoirs?select=*&order=echeance.asc.nullslast')]);
  } catch (e) { if (e.message === 'login') return cxProfLogin(); app.querySelector('.hint').textContent = 'Erreur : ' + e.message; return }
  const byC = id => ins.filter(i => i.classe_id === id).map(i => els.find(e => e.id === i.eleve_id)).filter(Boolean).sort((a, b) => a.prenom.localeCompare(b.prenom, 'fr'));
  if (!CXV.classe || !cls.find(c => c.id === CXV.classe)) CXV.classe = cls[0] && cls[0].id;
  const C = cls.find(c => c.id === CXV.classe), lv = LEVELS.filter(L => ['6e', '5e', '4e', '3e'].includes(L.id));
  app.innerHTML = shell(`<div class="cx-top"><div><p class="cxp-k">Espace prof</p><h1>Mes classes</h1></div><button class="btn ghost" id="cxLo" type="button">Se déconnecter</button></div>
   <div class="cxp-chips">${cls.map(c => `<button type="button" class="cxp-chip ${c.id === CXV.classe ? 'on' : ''}" data-id="${c.id}">${esc(c.nom)}<small>${byC(c.id).length}</small></button>`).join('')}<button type="button" class="cxp-chip add" id="cxAdd">+ Nouvelle classe</button></div>
   <form id="cxNew" class="card cx-form cx-row" hidden><label>Nom<input id="cxNn" maxlength="40" placeholder="ex. 4e B, Soutien 5e" required></label>
     <label>Niveau<select id="cxNl">${lv.map(L => `<option value="${L.id}">${L.label}</option>`).join('')}</select></label><button class="btn" type="submit">Créer la classe</button></form>
   <div id="cxMain"></div>`);
  $('#cxLo').onclick = () => { CXP_S = null; cxpStore(); cxProfLogin() };
  $('#cxAdd').onclick = () => { const f = $('#cxNew'); f.hidden = !f.hidden; if (!f.hidden) $('#cxNn').focus() };
  app.querySelectorAll('.cxp-chip[data-id]').forEach(b => b.onclick = () => { CXV.classe = b.dataset.id; CXV.el = null; renderProfSuivi() });
  $('#cxNew').onsubmit = async e => { e.preventDefault(); const nom = $('#cxNn').value.trim(); if (!nom) return;
    for (let k = 0; k < 4; k++) { try { const r = await cxDb('classes', { method: 'POST', body: { nom, niveau: $('#cxNl').value, code: cxCode(nom) } }); CXV.classe = r[0].id; CXV.tab = 'vue'; toast('Classe créée'); return renderProfSuivi() } catch (e2) { if (!/duplicate|unique/i.test(e2.message)) { toast('Erreur : ' + e2.message); return } } } };
  if (!C) { $('#cxMain').innerHTML = `<div class="card"><p>Crée ta première classe avec « + Nouvelle classe » : un code sera généré, à donner aux élèves.</p></div>`; return }
  cxClasse(C, byC(C.id), devs.filter(d => d.classe_id === C.id), cls);
}

function cxClasse(C, eleves, devs, toutes) {
  const L = LEVELS.find(l => l.id === C.niveau) || LEVELS[0], chs = ready(L), tdy = today();
  const best = (e, k) => (e.etat && e.etat.best && e.etat.best[k]) || 0;
  const ago = e => cxAgo(e.vu_le), inact = eleves.filter(e => { const a = ago(e); return a == null || a > 10 });
  const actifs = eleves.filter(e => { const a = ago(e); return a != null && a <= 7 }).length;
  const enCours = devs.filter(d => !d.echeance || String(d.echeance).slice(0, 10) >= tdy);
  const dvInfo = d => { const fait = eleves.filter(e => atteint(e.etat, d.chap) >= d.etoiles), reste = eleves.filter(e => atteint(e.etat, d.chap) < d.etoiles), essai = reste.filter(e => essaye(e.etat, d.chap)), pas = reste.filter(e => !essaye(e.etat, d.chap)); return { fait, essai, pas, pe: eleves.length ? Math.round(100 * essai.length / eleves.length) : 0, pc: eleves.length ? Math.round(100 * fait.length / eleves.length) : 0 } };
  const dvTitle = d => { const { ch, sk } = cible(d.chap); const e = d.echeance && String(d.echeance).slice(0, 10); return `${ch ? esc(sk ? sk.t : ch.title) : esc(d.chap)}${sk ? ` <small class="cxp-in">(${esc(ch.title)})</small>` : ''} <span class="cxp-st">${cxStars(d.etoiles)}</span>${e ? ` · <span class="${e < tdy ? 'koc' : ''}">pour ${cxDate(e)}</span>` : ''}` };
  const barre = i => `<span class="cxp-pr"><i style="width:${i.pc}%"></i><i class="es" style="width:${i.pe}%"></i></span>`;
  // « Léa (★, 2 essais) » : ce que l'élève a déjà obtenu et le nombre de paliers ratés
  const essaiTxt = (e, d) => { const b = atteint(e.etat, d.chap), n = ((e.etat && e.etat.tent) || {})[d.chap] || 0, t = [b ? '★'.repeat(Math.min(b, 3)) : '', n ? `${n} essai${n > 1 ? 's' : ''} raté${n > 1 ? 's' : ''}` : ''].filter(Boolean); return esc(e.prenom) + (t.length ? ` (${t.join(', ')})` : '') };
  const moins = chs.map(c => ({ c, n: eleves.filter(e => essaye(e.etat, L.id + '/' + c.id)).length })).sort((a, b) => a.n - b.n).slice(0, 3);
  // notions ratées et pas encore rattrapées (elles attendent dans les révisions de l'élève)
  const dur = chs.flatMap(c => (c.skills || []).map(s => { const k = L.id + '/' + c.id + '/' + s.id; return { c, s, k, el: eleves.filter(e => ((e.etat && e.etat.rev) || {})[k]) } })).filter(x => x.el.length).sort((a, b) => b.el.length - a.el.length).slice(0, 6);
  const T = CXV.tab;
  let body = '';
  if (T === 'vue') {
    const items = [];
    if (inact.length) items.push(`<li><span class="dot o"></span><div><b>${inact.length} élève${inact.length > 1 ? 's' : ''} sans activité depuis plus de 10 jours</b><small>${inact.slice(0, 8).map(e => esc(e.prenom)).join(', ')}${inact.length > 8 ? '…' : ''}</small></div><button class="btn ghost" type="button" data-tab="eleves">Voir</button></li>`);
    enCours.forEach(d => { const i = dvInfo(d); items.push(`<li><span class="dot b"></span><div><b>${dvTitle(d)}</b>${barre(i)}<small>Réussi : ${i.fait.length} · Essayé : ${i.essai.length} · Pas commencé : ${i.pas.length}</small></div><button class="btn ghost" type="button" data-tab="devoirs">Détail</button></li>`) });
    if (!eleves.length) items.push(`<li><span class="dot b"></span><div><b>Donne le code <span class="cxp-code-in">${esc(C.code)}</span> à tes élèves</b><small>Sur Carreaux, au premier passage : « Je suis dans une classe de M. Thyes ». Ceux qui ont déjà le site : menu ☰ → Moi → Ma classe.</small></div></li>`);
    if (!items.length) items.push('<li><div><b>Rien d\'urgent</b><small>Tous les élèves sont actifs et aucun devoir n\'est en cours.</small></div></li>');
    body = `<div class="cxp-grid"><div class="card"><p class="cxp-k">À faire maintenant</p><ul class="cxp-list">${items.join('')}</ul></div>
      <div class="card"><p class="cxp-k">Les chapitres les moins commencés</p><ul class="cxp-list">${moins.map(m => `<li><div><b>${esc(m.c.title)}</b><small>${m.n} élève${m.n > 1 ? 's' : ''} sur ${eleves.length} ont commencé</small></div><button class="btn ghost" type="button" data-dv="${L.id}/${m.c.id}">Donner en devoir</button></li>`).join('')}</ul></div></div>
      <div class="card cxp-dur"><p class="cxp-k">Les difficultés de la classe</p>${dur.length ? `<ul class="cxp-list">${dur.map(x => `<li><span class="cxp-nb">${x.el.length}</span><div><b>${esc(x.s.t)}</b> <small class="cxp-in">(${esc(x.c.title)})</small><small>${x.el.slice(0, 8).map(e => esc(e.prenom)).join(', ')}${x.el.length > 8 ? '…' : ''}</small></div><a class="btn ghost" href="#projo-${L.id}-${x.c.id}">Projeter</a><button class="btn ghost" type="button" data-dv="${x.k}">Donner en devoir</button></li>`).join('')}</ul><p class="hint">Le nombre d'élèves qui ont raté la notion et ne l'ont pas encore rattrapée dans leurs révisions.</p>` : '<p class="hint">Rien pour l\'instant : les notions ratées par les élèves apparaîtront ici.</p>'}</div>`;
  } else if (T === 'eleves') {
    body = eleves.length ? `<div id="cxEl"></div><div class="card"><div class="c-tw"><table class="c-tab pc-tab cxp-tab"><tr><td>Élève</td><td>Dernière visite</td><td>XP</td>${chs.map(c => `<td class="cxp-th"><span>${esc(c.title)}</span></td>`).join('')}</tr>
      ${eleves.map(e => { const a = ago(e); return `<tr class="cx-tr" data-id="${e.id}"><td><b>${esc(e.prenom)}</b>${e.bloque_jusqua && new Date(e.bloque_jusqua) > new Date() ? ' <small>(bloqué 15 min)</small>' : ''}</td><td class="${a == null || a > 10 ? 'koc' : ''}">${cxAgoTxt(a)}</td><td>${e.xp}</td>${chs.map(c => `<td>${best(e, L.id + '/' + c.id) || !essaye(e.etat, L.id + '/' + c.id) ? cxDots(best(e, L.id + '/' + c.id)) : '<span class="pc-b pc-es" title="Essayé, aucun palier validé">essayé</span>'}</td>`).join('')}</tr>` }).join('')}</table></div>
      <p class="hint">Clique sur un élève pour lui donner un nouveau code secret, le renommer, fusionner deux comptes ou le retirer. ★ Bronze, ★★ Argent, ★★★ Or, ◆ Diamant.</p></div>`
      : `<div class="card"><p>Aucun élève pour l'instant. Donne le code <b class="cxp-code-in">${esc(C.code)}</b> à ta classe.</p></div>`;
  } else {
    body = `<form id="cxDv" class="card cx-form cx-row"><label>Chapitre<select id="cxDc">${chs.map(c => `<option value="${L.id}/${c.id}" ${(CXV.chapDv || '').split('/').slice(0, 2).join('/') === L.id + '/' + c.id ? 'selected' : ''}>${L.chapters.indexOf(c) + 1}. ${esc(c.title)}</option>`).join('')}</select></label>
      <label>Notion<select id="cxDn"></select></label>
      <label>Objectif<select id="cxDe">${[1, 2, 3, 4].map(n => `<option value="${n}" ${n === 2 ? 'selected' : ''}>${cxStars(n)}</option>`).join('')}</select></label>
      <label>Pour le<input id="cxDd" type="date"></label><label class="cx-wide">Consigne (facultatif)<input id="cxDt" maxlength="200" placeholder="ex. avant le contrôle de jeudi"></label>
      ${toutes.length > 1 ? `<fieldset class="cx-wide cxp-cl"><legend>Pour quelles classes ?</legend>${toutes.map(c => `<label><input type="checkbox" name="cxDk" value="${c.id}" ${c.id === C.id ? 'checked' : ''}> ${esc(c.nom)}</label>`).join('')}</fieldset>` : ''}
      <button class="btn" type="submit">Donner ce devoir</button></form>
      <div class="card">${devs.length ? `<ul class="cxp-list">${devs.map(d => { const i = dvInfo(d); return `<li><div><b>${dvTitle(d)}</b>${d.consigne ? `<small>${esc(d.consigne)}</small>` : ''}${barre(i)}
        <small class="cxp-et"><b class="f">Réussi (${i.fait.length})</b> ${i.fait.map(e => esc(e.prenom)).join(', ') || 'personne'}</small>
        <small class="cxp-et"><b class="e">Essayé (${i.essai.length})</b> ${i.essai.map(e => essaiTxt(e, d)).join(', ') || 'personne'}</small>
        <small class="cxp-et"><b class="p">Pas commencé (${i.pas.length})</b> ${i.pas.map(e => esc(e.prenom)).join(', ') || 'personne'}</small></div><button class="btn ghost cx-dx" data-id="${d.id}" type="button">Supprimer</button></li>` }).join('')}</ul>` : '<p class="hint">Aucun devoir pour cette classe.</p>'}</div>`;
  }
  $('#cxMain').innerHTML = `<div class="card cxp-head"><div class="cxp-name"><h2>${esc(C.nom)}</h2><span class="hint">${L.label}</span></div>
    <div class="cxp-code"><span class="hint">Code à donner</span><b>${esc(C.code)}</b><button class="btn ghost" type="button" id="cxCp">Copier</button></div>
    <details class="cxp-set"><summary>Réglages</summary><div><button class="btn ghost" id="cxRen" type="button">Renommer</button><button class="btn ghost" id="cxDel" type="button">Supprimer la classe</button></div></details></div>
   <div class="cxp-tiles"><div><b>${actifs} / ${eleves.length}</b><span>actifs cette semaine</span></div><div><b>${enCours.length}</b><span>devoir${enCours.length > 1 ? 's' : ''} en cours</span></div><div class="${inact.length ? 'w' : ''}"><b>${inact.length}</b><span>à relancer</span></div></div>
   <div class="cxp-tabs" role="tablist">${[['vue', 'Vue d\'ensemble'], ['eleves', `Élèves (${eleves.length})`], ['devoirs', `Devoirs (${devs.length})`]].map(([k, t]) => `<button type="button" role="tab" aria-selected="${T === k}" class="${T === k ? 'on' : ''}" data-tab="${k}">${t}</button>`).join('')}</div>
   ${body}`;
  const M = $('#cxMain');
  M.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { CXV.tab = b.dataset.tab; cxClasse(C, eleves, devs, toutes) });
  M.querySelectorAll('[data-dv]').forEach(b => b.onclick = () => { CXV.tab = 'devoirs'; CXV.chapDv = b.dataset.dv; cxClasse(C, eleves, devs, toutes); scrollTo(0, 0) });
  $('#cxCp').onclick = () => { try { navigator.clipboard.writeText(C.code).then(() => toast('Code copié')) } catch (e) { toast(C.code) } };
  $('#cxRen').onclick = async () => { const n = prompt('Nouveau nom de la classe', C.nom); if (!n || !n.trim()) return; await cxDb('classes?id=eq.' + C.id, { method: 'PATCH', body: { nom: n.trim().slice(0, 40) } }); renderProfSuivi() };
  $('#cxDel').onclick = async () => { if (!confirm(`Supprimer « ${C.nom} » et ses devoirs ? Les comptes des élèves restent (ils peuvent être dans d'autres groupes).`)) return; await cxDb('classes?id=eq.' + C.id, { method: 'DELETE' }); CXV.classe = null; renderProfSuivi() };
  const dv = $('#cxDv');
  if (dv) {
    const nots = () => { const { ch } = cible($('#cxDc').value); $('#cxDn').innerHTML = '<option value="">Tout le chapitre</option>' + ((ch && ch.skills) || []).map(s => `<option value="${s.id}">${esc(s.t)}</option>`).join('') };
    nots(); $('#cxDc').onchange = nots; const s0 = (CXV.chapDv || '').split('/')[2]; if (s0) $('#cxDn').value = s0;
  }
  if (dv) dv.onsubmit = async e => { e.preventDefault();
    const ids = toutes.length > 1 ? [...dv.querySelectorAll('[name=cxDk]:checked')].map(x => x.value) : [C.id];
    if (!ids.length) return toast('Choisis au moins une classe');
    const n = $('#cxDn').value, dvs = ids.map(id => ({ classe_id: id, chap: $('#cxDc').value + (n ? '/' + n : ''), etoiles: +$('#cxDe').value, echeance: $('#cxDd').value || null, consigne: $('#cxDt').value.trim() || null }));
    const bt = dv.querySelector('[type=submit]'); bt.disabled = true;
    try { await cxDb('devoirs', { method: 'POST', body: dvs }); CXV.chapDv = null; toast(ids.length > 1 ? `Devoir donné à ${ids.length} classes` : 'Devoir donné'); renderProfSuivi() }
    catch (e2) { bt.disabled = false; toast('Erreur : ' + e2.message) } };
  M.querySelectorAll('.cx-dx').forEach(b => b.onclick = async () => { if (!confirm('Supprimer ce devoir ?')) return; await cxDb('devoirs?id=eq.' + b.dataset.id, { method: 'DELETE' }); renderProfSuivi() });
  M.querySelectorAll('.cx-tr').forEach(tr => tr.onclick = () => cxEleve(eleves.find(e => e.id === tr.dataset.id), C, eleves, L, chs));
}

function cxEleve(e, C, eleves, L, chs) {
  const box = $('#cxEl'), sk = (e.etat && e.etat.sk) || {}, rev = (e.etat && e.etat.rev) || {};
  // à 0 % : seulement si la notion a été ratée, pas si elle n'a jamais été travaillée
  const weak = [...new Set([...Object.keys(sk), ...Object.keys(rev)])].map(k => [k, sk[k] || 0]).filter(([k, v]) => k.startsWith(L.id + '/') && v < 50 && (v > 0 || rev[k])).sort((a, b) => a[1] - b[1]).slice(0, 6)
    .map(([k, v]) => { const f = typeof findSk === 'function' ? findSk(k) : null; return f && f.sk ? `${esc(f.sk.t)} (${esc(f.ch.title)}, ${v} %)` : null }).filter(Boolean);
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

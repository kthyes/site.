/* ---------- outils ---------- */
const M='−';
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const n2s=n=>n<0?M+(-n):String(n);
const rel=n=>n<0?`(${M}${-n})`:`(+${n})`;
const dec=x=>String(+x.toFixed(10)).replace('.',',');
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=1779033703;for(const c of s){h=Math.imul(h^c.charCodeAt(0),3432918353);h=h<<13|h>>>19}return h>>>0}
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date());
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d)};
function nz(r,a,b){let x;do{x=ri(r,a,b)}while(x===0);return x}

/* ---------- petits dessins au trait (24 × 24), à la place des émoticônes ---------- */
const DSN={lama:'M8 21v-6M16 21v-6M8 15h8M16 15c2-1 2-4 1-5h-6V5L9 3v2L6 6v2h2v5c0 1 0 2 0 2M17 10l1.5-1.5',
 bateau:'M3 15h18l-3 5H6zM7 15v-5h9l2 5M10 10V6h3v4M11.5 6V3',
 skate:'M3 9c1 3 2 3 4 3h10c2 0 3 0 4-3M7 14.5a1.7 1.7 0 1 0 .1 0M17 14.5a1.7 1.7 0 1 0 .1 0',
 personne:'M12 4a3.5 3.5 0 1 0 .1 0M5 21c0-5 3-7 7-7s7 2 7 7',
 bol:'M3 11h18c0 5-4 8-9 8s-9-3-9-8zM9 7c-1-1 1-2 0-3M14 7c-1-1 1-2 0-3',
 croissant:'M3 16c0-7 4-11 9-11s9 4 9 11c-3 1-4-1-5-3-1-1-7-1-8 0-1 2-2 4-5 3zM8 6.5l1.5 5.5M16 6.5L14.5 12',
 rose:'M12 11v10M12 18c-3 0-4-2-4-3 2 0 4 1 4 3M12 11c-3 0-4-2-4-5l2 1 2-3 2 3 2-1c0 3-1 5-4 5z',
 tulipe:'M12 12v9M12 19c3 0 5-2 5-4-3 0-5 2-5 4M12 12c-4 0-5-3-5-8l3 3 2-4 2 4 3-3c0 5-1 8-5 8z',
 tournesol:'M12 5.5a2.5 2.5 0 1 0 .1 0M12 5.5V3M12 10.5V21M9.5 8H7M14.5 8H17M10 6L8.5 4.5M14 6l1.5-1.5M10 10l-1.5 1.5M14 10l1.5 1.5M12 18c2 0 4-1 4-3',
 bouquet:'M8 4a2 2 0 1 0 .1 0M16 4a2 2 0 1 0 .1 0M12 2a2 2 0 1 0 .1 0M8 8l4 6 4-6M12 6v8M7 21l5-7 5 7zM9 14h6',
 carotte:'M4 20c1-6 5-11 9-11 2 0 3 2 2 4-1 3-6 6-11 7zM14 10l2-5M15 10l5-3M9 13l2 2',
 assiette:'M12 6a6 6 0 1 0 .1 0M12 9a3 3 0 1 0 .1 0M3 4v5M3 9v11M21 4v16M21 4c-2 1-2 6 0 7',
 sac:'M6 21V10a6 6 0 0 1 12 0v11zM10 4V2.5h4V4M9 14h6v4H9zM9 9h6',
 lune:'M19 15A8 8 0 1 1 10 4a6.5 6.5 0 0 0 9 11z',
 soleil:'M12 8a4 4 0 1 0 .1 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19',
 pieces:'M12 5a7 3 0 1 0 .1 0M5 8v4c0 2 3 3 7 3s7-1 7-3V8M5 12v4c0 2 3 3 7 3s7-1 7-3v-4',
 manette:'M7 8h10c3 0 4 4 4 7 0 4-3 3-5 0H8c-2 3-5 4-5 0 0-3 1-7 4-7zM8 10v3M6.5 11.5h3M15 11h.1M17 13h.1',
 maison:'M3 12l9-8 9 8M6 10v10h12V10M10 20v-6h4v6',
 drapeau:'M6 21V4M6 4h12l-3 4 3 4H6',
 voiture:'M3 16v-4l3-1 2-4h7l3 4 3 1v4zM7 14.5a2 2 0 1 0 .1 0M17 14.5a2 2 0 1 0 .1 0',
 pizza:'M12 21L4 6c5-3 11-3 16 0zM5 9c4-2 10-2 14 0M10 12h.1M14 11.5h.1M12 16h.1',
 velo:'M6 12a4 4 0 1 0 .1 0M18 12a4 4 0 1 0 .1 0M6 16l3-7h6l3 7M9 9l3 7h-6M12 16l3-7M14 6h2l-1 3M7.5 7h3',
 etiquette:'M3 12V4h8l10 10-7 7zM7.5 7a1 1 0 1 0 .1 0',
 question:'M8.5 9c0-5 7-5 7-.5 0 3-3.5 3-3.5 6M12 18.5v.2',
 nageur:'M17 6a2 2 0 1 0 .1 0M5 13l5-5 5 5M2 16c2-2 3-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0M2 20c2-2 3-2 5 0s3 2 5 0 3-2 5 0 3 2 5 0',
 planete:'M12 6a6 6 0 1 0 .1 0M4 17C-1 21 26 5 20 6.5',
 terre:'M12 3a9 9 0 1 0 .1 0M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18',
 bonbon:'M12 8a4 4 0 1 0 .1 0M8.5 10L3 7v10l5.5-3M15.5 10L21 7v10l-5.5-3',
 chaussure:'M6 4h6v7l7 3c2 1 2 3 2 5H5c0-6 1-8 1-15zM5 16h16M12 8h-2M12 11h-2',
 billet:'M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 .1 0M6 10v4M18 10v4',
 pousse:'M12 21v-9M12 13C12 8 8 6 4 6c0 5 3 7 8 7M12 11c0-4 3-6 8-6 0 5-3 7-8 7',
 chocolat:'M6 3h12v18H6zM12 3v18M6 9h12M6 15h12',
 cadeau:'M4 9h16v4H4zM6 13v8h12v-8M12 9v12M12 9C8 9 6 4 9 4c2 0 3 3 3 5 0-2 1-5 3-5 3 0 1 5-3 5',
 renne:'M8 12c0 5 1 9 4 9s4-4 4-9c0-2-8-2-8 0zM8 11L5 8V4M5 8H2M16 11l3-3V4M19 8h3M10.5 14h.1M13.5 14h.1M11 18h2',
 bonhomme:'M12 3a3.5 3.5 0 1 0 .1 0M12 10a5.5 5.5 0 1 0 .1 0M10.8 6h.1M13.2 6h.1M12 13h.1M12 16h.1M6.5 14L3 11M17.5 14l3.5-3',
 cloche:'M5 17c2-2 2-4 2-7a5 5 0 0 1 10 0c0 3 0 5 2 7zM10 20h4M12 5V3',
 cloche0:'M5 17c2-2 2-4 2-7a5 5 0 0 1 10 0c0 3 0 5 2 7zM10 20h4M12 5V3M4 4l16 17',
 chaussette:'M9 3h8v10l-7 7c-3 2-7-2-4-5l3-3zM9 7h8',
 biscuit:'M12 3a9 9 0 1 0 .1 0M9 9h.1M15 8h.1M8 14h.1M13 13h.1M16 15h.1M12 18h.1',
 etoile:'M12 3l2.7 6 6.3.6-4.8 4.3 1.5 6.3L12 17l-5.7 3.2 1.5-6.3L3 9.6 9.3 9z',
 bougie:'M9 10h6v11H9zM12 10V8M12 8c-3-2 0-5 0-6 0 1 3 4 0 6zM6 21h12',
 flocon:'M12 2v20M3.5 7l17 10M20.5 7l-17 10M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5',
 echarpe:'M6 5c4 3 8 3 12 0v4c-4 3-8 3-12 0zM13 11v10h4V10M13 18h4',
 bonnet:'M5 17c0-8 5-12 9-12 3 0 4 3 5 7M4 17h14v4H4zM19 12a1.8 1.8 0 1 0 .1 0',
 luge:'M4 11h14M6 11v6M15 11v6M3 17h15c3 0 4-2 3-5M8 8h8',
 noeud:'M12 10L4 5v10zM12 10l8-5v10zM11 11l-4 10M13 11l4 10',
 cupcake:'M6 12h12l-2 9H8zM5 12c0-3 2-4 3-4 0-3 8-3 8 0 1 0 3 1 3 4M12 5V3M11 12v9M14 12l-.5 9',
 note:'M9 18V5l10-2v13M6.5 15.5a2.5 2.5 0 1 0 .1 0M16.5 13.5a2.5 2.5 0 1 0 .1 0',
 sapin:'M12 3l5 6h-3l4 5h-3l4 5H5l4-5H6l4-5H7zM12 19v3',
 cadenas:'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
 chauve:'M12 9l1.5-2v3c2-3 5-4 9-3-2 1-2 3-2 5-2-1-4 0-5 2-1-1-2-1-3.5 3-1.5-4-2.5-4-3.5-3-1-2-3-3-5-2 0-2 0-4-2-5 4-1 7 0 9 3V7z'};
const dsn=k=>`<svg class="dsn" viewBox="0 0 24 24" aria-hidden="true"><path d="${DSN[k]}"/></svg>`;
/* dans une figure : centré en x, posé sur la ligne y comme un texte de taille s */
const dsnF=(x,y,k,s=26)=>s?`<svg class="dsn" x="${(x-s/2).toFixed(1)}" y="${(y-s*.88).toFixed(1)}" width="${s}" height="${s}" viewBox="0 0 24 24" style="color:var(--ink)"><path d="${DSN[k]}"/></svg>`:'';

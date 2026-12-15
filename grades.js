'use strict';
window.vGrades='4.8';
/* Les grades : un titre qui vient avec le niveau. Tous les 5 niveaux au début, puis de plus en plus espacés.
   Chaque grade rapporte des pièces (pieces), change l'insigne et le socle ; le premier grade de chaque famille de couleurs
   donne aussi un objet de la boutique qu'on ne peut pas acheter (les articles avec {grade} dans boutique.js).
   Pour en ajouter, l'ajouter à la fin : les numéros déjà gagnés ne doivent pas bouger. */
const Grades=(()=>{
  /* les familles : bronze, argent, or, saphir, diamant, cosmique. a foncé, b moyen, c clair ; g1 et g2 : le fond de la page */
  const T=[
   {n:'bronze',a:'#8a5226',b:'#c9824a',c:'#f2c08a',g1:'#6e3f22',g2:'#b9733f'},
   {n:'argent',a:'#5d6a80',b:'#9aa6b8',c:'#eef2f8',g1:'#3d4a60',g2:'#8b9bb5'},
   {n:'or',a:'#9a6a06',b:'#e3a812',c:'#ffe7a0',g1:'#6b3f10',g2:'#d59a1c'},
   {n:'saphir',a:'#1d3f8f',b:'#2f6fd0',c:'#a9d2ff',g1:'#142a66',g2:'#2f62c4'},
   {n:'diamant',a:'#13708a',b:'#45c4dd',c:'#e2fbff',g1:'#0e3f55',g2:'#2c9dbd'},
   {n:'cosmique',a:'#3a1d8a',b:'#8b55d6',c:'#ffd6f5',g1:'#160b3a',g2:'#7a3fc4'}];
  /* niv : niveau où on l'obtient ; t : famille ; r : nombre de chevrons (4 : le signe infini) */
  const G=[
   {niv:0,nom:'Débutant',t:0,r:1,d:'Tout commence par un premier pas.'},
   {niv:5,nom:'Marcheur',t:0,r:2,d:'Tu as pris le rythme.'},
   {niv:10,nom:'Randonneur',t:0,r:3,d:"Tes habitudes s'installent."},
   {niv:15,nom:'Grimpeur',t:1,r:1,d:'Tu ne lâches plus.'},
   {niv:20,nom:'Alpiniste',t:1,r:2,d:"Les jours difficiles ne t'arrêtent plus."},
   {niv:25,nom:'Guide',t:1,r:3,d:'Tu montres le chemin, même sans le vouloir.'},
   {niv:30,nom:'Chef de cordée',t:2,r:1,d:'Ta régularité entraîne les autres.'},
   {niv:35,nom:'Maître des cimes',t:2,r:2,d:'Les sommets ne te font plus peur.'},
   {niv:40,nom:'Sage des sommets',t:2,r:3,d:"Tu sais ce qui compte, et tu t'y tiens."},
   {niv:50,nom:'Légende',t:3,r:3,d:'Peu de gens montent aussi haut.'},
   {niv:60,nom:'Voyageur des étoiles',t:4,r:3,d:'Ta route a quitté la Terre.'},
   {niv:75,nom:'Gardien des galaxies',t:5,r:3,d:'Tu veilles sur un chemin que tu as tracé toi-même.'},
   {niv:100,nom:'Infini',t:5,r:4,d:"Il n'y a plus de limite."}];
  const grade=l=>G.reduce((a,g,i)=>l>=g.niv?i:a,0),gain=i=>100*i;
  /* toutes les pièces gagnées avec les grades jusqu'au niveau l */
  const pieces=l=>{let s=0;for(let i=1;i<=grade(l);i++)s+=gain(i);return s};
  function insigne(i,id='g'){
    const g=G[i],c=T[g.t],k=`gr-${id}-${i}`;let o=`<defs><linearGradient id="${k}" x2="0" y2="1"><stop stop-color="${c.c}"/><stop offset=".55" stop-color="${c.b}"/><stop offset="1" stop-color="${c.a}"/></linearGradient></defs>`;
    if(g.t>=3)o+=`<path d="M-26,-12C-44,-20 -52,-6 -50,8C-44,2 -38,2 -32,6C-38,10 -40,16 -38,22C-32,14 -28,12 -24,12Z" fill="${c.b}"/><path d="M26,-12C44,-20 52,-6 50,8C44,2 38,2 32,6C38,10 40,16 38,22C32,14 28,12 24,12Z" fill="${c.b}"/>`;
    o+=`<path d="M0,-40L28,-30V0C28,18 14,30 0,38C-14,30 -28,18 -28,0V-30Z" fill="url(#${k})" stroke="${c.a}" stroke-width="3"/>`;
    o+=`<path d="M-17,8L-5,-14L0,-6L7,-20L19,8Z" fill="${c.a}"/><path d="M7,-20L2,-12L5,-13L7,-17L10,-12Z" fill="#fff"/><path d="M-5,-14L-8,-9L-5,-10L-3,-8Z" fill="#fff" opacity=".8"/>`;
    for(let r=0;r<Math.min(3,g.r);r++)o+=`<path d="M-14,${14+r*7}L0,${20+r*7}L14,${14+r*7}" fill="none" stroke="${g.t===2||g.t===5?'#fff':c.c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    if(g.t>=4)o+=[[-20,-34,1],[20,-34,1],[0,-50,1.4]].map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0,-6L1.6,-1.6L6,0L1.6,1.6L0,6L-1.6,1.6L-6,0L-1.6,-1.6Z" fill="#fff"/>`).join('');
    if(g.r>3)o+=`<text x="0" y="5" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="22" fill="#fff">∞</text>`;
    return`<svg viewBox="-54 -58 108 100" aria-hidden="true">${o}</svg>`;
  }
  const socle=t=>{const c=T[t];return`<svg viewBox="0 0 300 60" aria-hidden="true"><ellipse cx="150" cy="40" rx="140" ry="16" fill="#0003"/><path d="M40,22H260L246,44H54Z" fill="${c.a}"/><ellipse cx="150" cy="22" rx="110" ry="14" fill="${c.b}"/><ellipse cx="150" cy="20" rx="96" ry="10" fill="${c.c}" opacity=".55"/>`
    +(t>=3?[[70,18],[230,18],[150,6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".8"/>`).join(''):'')+'</svg>'};
  return{T,G,grade,gain,pieces,insigne,socle};
})();

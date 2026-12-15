/* Le grimpeur et sa garde-robe. Une tenue est un petit objet de numéros, par exemple {p:1,h:0,...} :
   p peau, h coiffure, hc couleur des cheveux, k couvre-chef, kc sa couleur, v veste, b pantalon, s sac, a détail.
   Pour ajouter un choix, l'ajouter à la fin de sa liste : les numéros déjà enregistrés ne doivent pas bouger. */
window.vGrimpeur='3.4';
const Grimpeur=(()=>{
  const PEAU=[['Très claire','#fbd9bd'],['Claire','#f4bf95'],['Dorée','#dfa06f'],['Mate','#b97a4b'],['Foncée','#8a5433'],['Très foncée','#5c3824']];
  const CHEV=[['Noir','#241c1f'],['Brun','#4a2b1a'],['Châtain','#8a5a30'],['Blond','#e6b84f'],['Roux','#c4552a'],['Gris','#b9b6b8'],['Bleu','#3f6fe0'],['Rose','#e873a8']];
  const TISSU=[['Rouge','#f0482d'],['Orange','#ff8a1f'],['Jaune','#ffc52e'],['Vert','#1f8f6a'],['Turquoise','#21a8b8'],['Bleu','#2462c7'],['Marine','#2b3a67'],['Violet','#7d53c9'],['Rose','#e8568f'],['Marron','#8a5a3c'],['Noir','#2b2638'],['Blanc','#f3f0f5']];
  const COIF=['Rasés','Courts','Bouclés','Longs','Queue de cheval','Chignon'],TETE=['Aucun','Bonnet','Casquette','Chapeau','Casque','Bandeau'],DETAIL=['Aucun','Lunettes','Barbe','Écharpe'];
  const LISTES={p:PEAU,h:COIF,hc:CHEV,k:TETE,kc:TISSU,v:TISSU,b:TISSU,s:TISSU,a:DETAIL},DEFAUT={p:1,h:0,hc:1,k:1,kc:2,v:0,b:6,s:3,a:0};
  const{P,C,L,E,mix}=Route.outils,ombre=(c,k=.24)=>mix(c,'#000000',k),clair=(c,k=.3)=>mix(c,'#ffffff',k);
  /* relit une tenue enregistrée en remplaçant ce qui n'existe pas par le choix de départ */
  const lire=o=>Object.fromEntries(Object.keys(DEFAUT).map(k=>[k,Number.isInteger(o?.[k])&&o[k]>=0&&o[k]<LISTES[k].length?o[k]:DEFAUT[k]]));
  function tete(t){
    const peau=PEAU[t.p][1],c=CHEV[t.hc][1],n=ombre(c,.2),k=TISSU[t.kc][1],q=ombre(k),couvert=t.k>0&&t.k<5;let dos='',dev='',chap='',det='';
    const nuque=P('M-5.4,-39.5C-6,-36 -5,-33.6 -3,-33L-1.4,-35.6L-1.2,-39.5Z',c),casque=P('M-5.6,-35.4C-8,-47.5 3.5,-50.5 8,-43.6C4.5,-43.8 1.2,-42.6 -.4,-39L-1.6,-35.2C-3.4,-33.6 -5,-34 -5.6,-35.4Z',c)+P('M-3.6,-43.6C-1.4,-46.4 2,-47 4.6,-45.8','none',`stroke="${clair(c,.25)}" stroke-width="1" stroke-linecap="round"`);
    if(t.h===1)dev=couvert?nuque:casque;
    if(t.h===2){dos=C(-5.6,-35,3,n)+C(-4.4,-31.8,2.6,n);dev=C(-5.2,-37.6,2.8,c)+C(-3.6,-34,2.5,c)+(couvert?'':C(-5.4,-41.4,3.4,c)+C(-2.8,-45.2,3.7,c)+C(1.8,-46.6,3.8,c)+C(5.8,-44.4,3,c)+C(-1.4,-41.6,3,c)+C(2.4,-46.8,1.2,clair(c,.25)))}
    if(t.h===3){dos=P('M-4.6,-43C-9.6,-39 -9.4,-30 -8.6,-25.4C-5.6,-23.8 -1.8,-24.6 -.4,-27.6L.6,-40Z',n);dev=(couvert?nuque:casque)+P('M-5.4,-38C-6.8,-34 -6.6,-29.6 -5.6,-26.6C-4,-28 -2.4,-31 -1.8,-35.4Z',c)}
    if(t.h===4){dos=P('M-4.6,-40.6C-11,-43 -14.4,-37 -12.4,-28.6C-9.4,-30.4 -7,-33.6 -4.4,-36.6Z',n);dev=(couvert?nuque:casque)+C(-5.8,-38.8,1.4,'#f0482d')}
    if(t.h===5){dos=couvert?C(-6.6,-34.6,3.2,n):C(-4.8,-46.4,4,n);dev=couvert?nuque:casque}
    if(t.k===1)chap=P('M-5.6,-39C-6,-48 8,-48 8.4,-39Z',k)+P('M2.4,-45.7C6,-45.2 8.2,-43 8.4,-39H4.2C4.6,-41.6 4,-44 2.4,-45.7Z',q,'opacity=".7"')+P('M-6,-40.6H8.8V-38.2H-6Z',clair(k,.22))+C(1.4,-47,2.4,t.kc===11?'#f0482d':'#ffffff');
    if(t.k===2)chap=P('M-5.6,-39.4C-6.4,-48.4 7.6,-48.6 8.2,-40Z',k)+P('M2.6,-46.4C6,-45.6 8,-43.4 8.2,-40L4.4,-39.8C4.8,-42.4 4.2,-44.8 2.6,-46.4Z',q,'opacity=".7"')+P('M5.4,-41.4C10,-42 14.6,-40.4 15.4,-38.4C12,-38.4 8,-38.8 4.6,-39.6Z',q)+C(1.2,-46.6,1,q);
    if(t.k===3)chap=`<g transform="translate(0 -.9)">`+P('M-4.6,-41.4C-5.2,-50.6 8.2,-50.6 7.8,-41.4Z',k)+P('M2.6,-48.2C6,-47.6 8,-45 7.8,-41.4H4.4C4.8,-44 4.2,-46.6 2.6,-48.2Z',q,'opacity=".7"')+P('M-4.8,-43.6H7.9V-41H-4.8Z','#fff3e0')+E(1.6,-40.8,13,2.3,k)+E(1.6,-40.1,13,1.6,q,'opacity=".5"')+'</g>';
    if(t.k===4)chap=P('M-6.4,-38.8C-7.4,-50 9.8,-50.2 9.6,-39.4Z',k)+P('M3,-47C7,-46 9.4,-43.4 9.6,-39.4L5.6,-39.2C6,-42.2 5,-45.4 3,-47Z',q,'opacity=".7"')+L('M-3.8,-41.4C-3.6,-44 -2.4,-45.8 -.8,-46.8M.6,-41.2C.8,-43.6 1.4,-45.4 2.2,-46.6',clair(k,.45),1.3)+P('M-6.5,-40.6L9.6,-41.1L9.6,-39.4L-6.4,-38.8Z',q,'opacity=".55"')+`<rect x="5.800" y="-44.600" width="3.800" height="3.400" rx="1" fill="#2a1230"/>`+C(8.4,-42.9,1.25,'#ffe36a');
    if(t.k===5)chap=P('M-5.6,-41.6C-2,-44 4.4,-44 7.9,-41.8L8.2,-39.4C4.4,-41.4 -1.8,-41.2 -5.8,-38.8Z',k)+P('M-5.2,-40.6L-11,-41.6L-10,-38.8L-11.4,-36.6L-5.4,-39Z',q);
    if(t.a===1)det=L('M-.5,-37.9L3,-38','#2a1230',.9)+P('M2.6,-38.9H8.5V-36.9C7.6,-35 4,-34.900 2.9,-36.7Z','#2a1230')+L('M4.200,-37.800l1.200,0','#8fd0ee',.9);
    if(t.a===2)det=P('M-2.2,-36.6C-.6,-34.4 3,-34.8 8,-35.2C8.400,-31 5,-28.8 2,-29C-1.400,-29.2 -3.200,-32.6 -2.2,-36.6Z',c)+L('M4.6,-33.6h2.4',ombre(peau,.35),.9);
    if(t.a===3)det=P('M-4.4,-32.800L-13.4,-31.6L-12.4,-27.2L-3.6,-29Z',ombre(k,.15))+P('M-5.4,-34C-1.500,-31.6 4.500,-31.6 8,-33.800L7.800,-30C3,-28 -2,-28.200 -5.800,-30.400Z',k);
    return dos+C(1.5,-38,6.6,peau)+(t.h?'':L('M-1,-38.100a1.500,1.600 0 1 0 -.2,2.700',ombre(peau,.3),.75))+(t.a===1?'':C(5,-37,1,'#2a1230'))+(t.a===2?det:'')+dev+chap+(t.a===2?'':det);
  }
  const haut=(t,bras)=>{const v=TISSU[t.v][1],s=TISSU[t.s][1];return`<rect x="-14" y="-30" width="10" height="17" rx="4" fill="${s}"/><path d="M-13.4,-20h8.800v2h-8.800z" fill="#000" opacity=".16"/><rect x="-14" y="-33" width="10" height="5" rx="2.500" fill="${t.s===11?'#c9b99a':'#ffe9c9'}"/>`+P('M-6,-28C-6,-33 7,-33 7,-28L6,-11H-6Z',v)+P('M2,-32C7,-32 7,-29 7,-28L6,-11H2Z',ombre(v))+bras(v)};
  const marche=o=>{const t=lire(o),b=TISSU[t.b][1];return E(0,1,11,2.6,'#000','opacity=".28"')+L('M-3,-13L-7,-1',ombre(b,.18),5)+L('M3,-13L6,-1',b,5)+L('M-9,0h6M4,0h7','#1b1024',3.4)+haut(t,v=>L('M3,-26L12,-20',v,4.4)+C(12.4,-19.700,2,PEAU[t.p][1])+L('M13,-28L16,0','#ffe9c9',2))+tete(t)};
  const vol=o=>{const t=lire(o),b=TISSU[t.b][1];return L('M-2,-13L9,-8M3,-13L14,-6',b,5)+L('M8,-7l5,2M13,-5l5,2','#1b1024',3.6)+haut(t,v=>L('M-4,-27L-8,-41M5,-27L11,-41',v,4.2)+C(-8.400,-42.400,2,PEAU[t.p][1])+C(11.400,-42.400,2,PEAU[t.p][1]))+tete(t)};
  const hasard=()=>Object.fromEntries(Object.keys(DEFAUT).map(k=>[k,Math.floor(Math.random()*LISTES[k].length)]));
  return{LISTES,DEFAUT,lire,marche,vol,tete:o=>tete(lire(o)),hasard};
})();

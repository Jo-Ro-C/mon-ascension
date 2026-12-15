/* Le campement : les abris, la déco et l'arrière-plan de chaque décor de la route.
   Chaque dessin a sa base en (0,0). Pour un abri, jour est le corps et nuit ce qui s'allume, dessiné par-dessus l'ombre de la nuit. */
window.vCamp='4.8';
const Camp=(()=>{
  const{P,C,L,G,E,S,V,mix}=Route.outils,FIN=Route.FIN,sp=n=>(V[n]||S[n])(),fen=(x,y,w,h)=>P(`M${x},${y}h${w}v${h}h${-w}z`,'#ffe08a'),lueur=(x,y,r,o=.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#lu)" opacity="${o}"/>`;
  /* dans l'ordre de Grimpeur.LISTES.e */
  const ABRIS=[
   {nom:'Tente',jour:()=>G(0,0,1.35,S.tente()),nuit:()=>P('M-19,0L-6.8,-35L5.4,0Z','#ffb63d')+P('M-10,0L-6.8,-22L-1,0Z','#fff0b0')+lueur(-6,-12,34)},
   {nom:'Bivouac',jour:()=>P('M-30,-2Q-32,-11 -22,-11H20Q30,-11 30,-2Z','#2f72e0')+P('M-30,-2Q-32,-11 -22,-11H-13V-2Z','#fff6ea')+L('M-6,-10.500V-2.500M4,-10.500V-2.500M14,-10.500V-2.500','#1b4ea8',1.300)+P('M-34,-2H34V1H-34Z','#8f8a8c')+L('M-34,-38L-52,0M36,-38L54,0','#fff0dc',1.200)+P('M-34,-40Q1,-34 36,-40L46,-14Q1,-21 -44,-14Z','#f0782d')+P('M10,-37.400Q24,-38 36,-40L46,-14Q30,-17.500 14,-18.800Z','#000','opacity=".13"')+P('M-34,-40Q1,-34 36,-40L37.500,-36Q1,-30 -35.500,-36Z','#ffc52e')+L('M-34,2V-42M36,2V-42','#6b4230',2.800)+C(-34,-42,2.200,'#ffc52e')+C(36,-42,2.200,'#ffc52e')+L('M1,-19V-15','#2a1230',1)+P('M-2,-15H4L5,-9H-3Z','#8c99a8'),nuit:()=>P('M-1.500,-14H3.500L4.300,-9.500H-2.300Z','#fff0b0')+lueur(1,-11,44,.75)},
   {nom:'Tente dôme',jour:()=>L('M-40,-8L-54,2M40,-8L54,2','#fff0dc',1.200)+P('M-46,1C-42,-34 -22,-50 0,-50C22,-50 42,-34 46,1Q0,6 -46,1Z','#21a8b8')+P('M-18,3C-22,-24 -12,-42 0,-50C12,-42 22,-24 18,3Q0,5 -18,3Z','#fff0dc')+P('M4,-49.800C24,-48 42,-32 46,1Q32,3.500 18,3C22,-22 14,-40 4,-49.800Z','#000','opacity=".14"')+L('M-46,1C-34,-30 -14,-46 0,-50C14,-46 34,-30 46,1','#15798a',1.800)+P('M-12,3C-13,-20 -7,-32 0,-32C7,-32 13,-20 12,3Q0,4.500 -12,3Z','#2a1230')+P('M0,-32C7,-32 13,-20 12,3L17,2.500C17,-18 10,-32 0,-32Z','#ffc52e')+P('M-20,-47Q0,-60 20,-47Q0,-52 -20,-47Z','#ffc52e'),nuit:()=>P('M-46,1C-42,-34 -22,-50 0,-50C22,-50 42,-34 46,1Q0,6 -46,1Z','#4fd6e0','opacity=".38"')+P('M-12,3C-13,-20 -7,-32 0,-32C7,-32 13,-20 12,3Q0,4.500 -12,3Z','#ffb63d')+P('M-7,3C-7,-12 -4,-20 0,-20C4,-20 7,-12 7,3Q0,4 -7,3Z','#fff0b0')+lueur(0,-14,46)},
   {nom:'Tipi',jour:()=>L('M-13,-80L7,-58M13,-80L-7,-58M1,-83L0,-58','#6b4230',2.6)+P('M-38,0L-5,-66H5L38,0Q0,6 -38,0Z','#fff0dc')+P('M2,-66H5L38,0Q22,4 8,4Z','#000','opacity=".13"')+P('M-33.500,-9L-29,-18Q0,-12 29,-18L33.500,-9Q0,-3 -33.500,-9Z','#d2472c')+[-22,-11,0,11,22].map(x=>P(`M${x-4},${-11+Math.abs(x)*-.06}l4,-5l4,5l-4,4z`,'#ffc52e')).join('')+P('M-13,-50L-9.500,-57Q0,-54 9.500,-57L13,-50Q0,-46 -13,-50Z','#21a8b8')+P('M-10,3Q-8,-22 0,-34Q8,-22 10,3Z','#2a1230')+P('M0,-34Q8,-22 10,3L15,2Q10,-20 0,-34Z','#d9b98e'),nuit:()=>P('M-10,3Q-8,-22 0,-34Q8,-22 10,3Z','#ffb63d')+P('M-5,3Q-4,-12 0,-20Q4,-12 5,3Z','#fff0b0')+lueur(0,-14,40)},
   {nom:'Caravane',jour:()=>P('M38,-9H56V-6H38Z','#8c99a8')+L('M54,-8V1','#8c99a8',2.600)+P('M-44,-7V-34Q-44,-56 -20,-56H18Q36,-56 41,-38L46,-18Q47,-7 40,-7Z','#fff6ea')+P('M-44,-25H44.300L46,-18Q47,-7 40,-7H-44Z','#ff7a6b')+P('M-44,-27H43.800L44.400,-24H-44Z','#ffc52e')+P('M22,-55.800Q36,-54 41,-38L46,-18Q47,-7 40,-7H30Q36,-34 22,-55.800Z','#000','opacity=".09"')+P('M-36,-46H-8V-31H-36Z','#cfe9f5','stroke="#8a4a42" stroke-width="1.500"')+P('M23,-46H32Q36,-40 37,-31H23Z','#cfe9f5','stroke="#8a4a42" stroke-width="1.500"')+P('M-36,-46H-29L-32,-31H-36ZM-8,-46H-15L-12,-31H-8Z','#e2452c')+P('M1,-8V-47Q1,-49 3,-49H16Q18,-49 18,-47V-8Z','#fff6ea','stroke="#8a4a42" stroke-width="1.500"')+P('M5,-44H14V-33H5Z','#cfe9f5')+C(15,-26,1.300,'#2a1230')+P('M-1,-3H20V0H-1Z','#7c4a2a')+[0,1,2,3,4].map(i=>P(`M${-42+i*8},-50h8l-2,9q-3,3 -6.500,0z`,i%2?'#fff6ea':'#21a8b8')).join('')+C(-18,-6,8.500,'#2a1230')+C(-18,-6,3.800,'#d7dbe6'),nuit:()=>P('M-29,-41H-15V-31H-31ZM23.800,-45H31.500Q35,-40 36,-32H23.800Z','#ffe08a')+fen(5,-44,9,11)+lueur(-22,-36,30)+lueur(10,-38,24)+lueur(31,-38,22)},
   {nom:'Van',jour:()=>P('M-40,-50H22V-45H-40Z','#7c4a2a')+P('M-36,-50L-32,-66H8L16,-50Z','#ffc52e')+P('M8,-66L16,-50H4Z','#e09a1c')+P('M-46,-7V-38Q-46,-45 -39,-45H24Q32,-45 36,-36L42,-23Q47,-21 47,-15V-7Z','#21a8b8')+P('M-46,-24H41.600L42,-23Q47,-21 47,-15V-7H-46Z','#fff6ea')+P('M-39,-40H-20V-27H-39ZM-16,-40H3V-27H-16Z','#cfe9f5')+P('M22,-40Q29,-40 32,-34L35.500,-27H20V-40Z','#cfe9f5')+L('M6,-43V-9M18,-43V-9','#15798a',1.2)+L('M14,-20H17','#2a1230',1.6)+C(44,-15,3,'#ffe36a')+P('M-48,-10H48V-6H-48Z','#8c99a8')+C(-27,-6,9,'#2a1230')+C(-27,-6,4,'#d7dbe6')+C(28,-6,9,'#2a1230')+C(28,-6,4,'#d7dbe6')+P('M-39,-40l3,0l0,13l-3,0z','#ff8a1f'),nuit:()=>fen(-36,-40,16,13)+fen(-16,-40,19,13)+P('M-32,-63H4L8,-52H-33Z','#fff0b0','opacity=".8"')+C(44,-15,3,'#fff6c9')+lueur(-18,-34,34)+lueur(50,-15,18)}
  ];
  const feu=()=>`<g>${[[-15,1],[-9,4],[0,5.500],[9,4],[15,1],[-11,-2],[11,-2]].map(([x,y])=>E(x,y,4,2.800,'#8f8a8c')).join('')}${L('M-11,1L11,-4M11,1L-11,-4','#6b4230',4)}</g>`;
  const flammes=c=>`<g${c?' class="fl"':''}>${P('M0,-30C2,-21 12,-18 8.500,-8C6,-2 -6,-2 -8.500,-8C-11,-15 -4,-18 0,-30Z','#ff6a1a')}</g><g${c?' class="fl b"':''}>${P('M1,-20C2,-14 7,-12 5,-6C3.500,-2 -3.500,-2 -5,-6C-6,-11 -1,-12 1,-20Z','#ffd23f')}</g>`;
  const banc=()=>P('M-17,-9H17V0H-17Z','#8a5230')+E(17,-4.500,3,4.500,'#e3bd8c')+E(17,-4.500,1.4,2.200,'none','stroke="#a9794e" stroke-width=".9"')+L('M-12,-6H8M-8,-3H11','#6b3c1f',1);
  const poteau=h=>L(`M0,0V-${h}`,'#6b4230',3.400)+C(0,-h,2.800,'#ffc52e');
  const hamac=()=>L('M-36,0V-38M36,0V-38','#6b4230',4)+L('M-36,-33L-24,-22M36,-33L24,-22','#fff0dc',1.500)+P('M-25,-23Q0,2 25,-23Q14,-4 0,-4Q-14,-4 -25,-23Z','#e2452c')+P('M-25,-23Q0,-3 25,-23Q14,-11 0,-10.500Q-14,-11 -25,-23Z','#ffc52e')+E(-15,-17,6,3.600,'#fff6ea','transform="rotate(38 -15 -17)"');
  const drapeau=()=>L('M0,0V-58','#fff6ea',3)+C(0,-59,2.600,'#ffc52e')+P('M1.500,-57C12,-62 22,-51 34,-57V-37C22,-31 12,-42 1.500,-37Z','#7d53c9')+P('M18,-54.500C24,-54 29,-54.600 34,-57V-37C29,-34.600 24,-34.500 18,-36.500Z','#000','opacity=".15"')+P('M10,-42L17,-52L24,-42Z','#fff');
  const COUL=['#ffc52e','#ff7aa8','#5fe0ff','#8ff08a','#ff8a3c'];
  const points=(x0,x1,y,fl,k,n)=>Array.from({length:n},(_,i)=>{const t=(i+.5)/n;return[x0+(x1-x0)*t,y+fl*4*t*(1-t),COUL[i%5]]});
  const guirlande=(x0,x1,y,fl,k,n)=>L(`M${x0},${y}Q${(x0+x1)/2},${y+fl*2} ${x1},${y}`,'#2a1230',1.4)+points(x0,x1,y,fl,k,n).map(([x,v,c])=>L(`M${x},${v}v${3*k}`,'#2a1230',1)+E(x,v+6*k,2.7*k,3.6*k,c)).join('');

  /* les paysages : pour chaque montagne, ses quatre décors de trente jours.
     ciel (haut, horizon), loin (dessins à l'horizon, répétés), co (colline), mi (dessins du milieu, répétés), v (dessins placés un par un : nom, x, y, taille), pe (petites choses au sol),
     et au besoin : mer (couleurs d'une étendue d'eau ou de lave à l'horizon), brume, oiseau */
  const LIEUX=[[
    {ciel:['#7cc4ee','#e4f5fb'],loin:['pitonN'],co:'#86c65a',mi:['arbre','arbre','sapinJ'],v:[['moulin',122,330,1.5],['mouton',30,346,1.2],['eglise',366,322,1.2]],pe:['fleurs','touffe','fleurs','rocherM']},
    {ciel:['#7fc3d8','#dff2e4'],loin:['pitonP','sapin','sapin'],co:'#3f8a55',mi:['sapin','sapin','arbreF','sapin'],v:[['sapin',30,326,2.3],['sapin',158,322,2.2],['cerf',112,344,1.15]],pe:['champi','touffeF','souche','champi']},
    {ciel:['#69b1e0','#f3ead6'],loin:['pitonP','piton'],co:'#b09468',mi:['piton','sapinJ','rocher','pitonP'],v:[['piton',44,330,1.9],['bouquetin',122,338,1.2],['abri',372,324,1.5]],pe:['rocher','cairn','touffe','rocher'],oiseau:1},
    {ciel:['#6fa9e0','#dcedfb'],loin:['pitonN'],co:'#d3e2f2',mi:['sapinN','sapinN','pitonN'],v:[['sapinN',30,326,2.2],['bonhomme',118,346,1.15],['chaletN',372,324,1.6]],pe:['congere','rocherN','cristaux','congere']}],[
    {ciel:['#4fbfe6','#dcf7f2'],loin:['rocherJ','palmierJ'],mer:['#36b7c9','#8fe0e0'],co:'#f0de9c',mi:['palmier','palmierJ','palmier'],v:[['palmier',34,338,2],['paillote',112,344,1.35],['palmierJ',378,340,2.2]],pe:['fleurO','tortue','rocherJ','touffe']},
    {ciel:['#62c2b4','#e2f6d8'],loin:['geant','geant','geant'],co:'#2a7a45',mi:['geant','palmier','geant','bambou'],v:[['geant',40,332,2],['bambou',152,328,1.7],['singe',114,346,1.1],['geant',376,330,2]],pe:['fougere','fleurJ','fougere','fleurV']},
    {ciel:['#f0b35e','#fff0cf'],loin:['temple','geantO','temple'],co:'#6f9a5a',mi:['geantO','palmier','colonnes'],v:[['temple',104,336,2],['totem',28,344,1.2],['palmier',376,334,2]],pe:['fougere','rocherJ2','fleurJ','fougere']},
    {ciel:['#93ccc1','#f1faf3'],loin:['pitonJ','pitonJ','templeB'],co:'#57a08a',mi:['geantB','bambou','pitonJ'],v:[['geantB',36,330,1.9],['templeB',116,328,1.3],['geantB',376,328,2]],pe:['fougere','fleurV','rocherJ2','fougere'],brume:1}],[
    {ciel:['#58b7e6','#fff0c8'],loin:['dune','duneR','dune'],co:'#eccb78',mi:['palmier','dune','cactus'],v:[['palmier',26,334,1.9],['oasis',100,346,.95],['palmier',150,330,1.6],['adobe',376,326,1.5]],pe:['buisson','touffeS','amphores','rocherD']},
    {ciel:['#f39a5c','#ffe6b0'],loin:['pyramide','dune','pyramide'],co:'#eeb45e',mi:['dune','cactus','dune'],v:[['pyramide',112,326,2],['chameau',28,346,1.2],['cactus',378,334,1.6]],pe:['crane','buisson','rocherD','cactusB']},
    {ciel:['#ee7d52','#ffdca6'],loin:['butte','pitonR','butte'],co:'#d27a48',mi:['arche','cactus','pitonR'],v:[['arche',100,338,1.7],['cactus',24,344,1.3],['butte',378,326,1.6]],pe:['rocherR','buisson','crane','rocherR']},
    {ciel:['#7d4a92','#ffb590'],loin:['butteP','archeP','butteP'],co:'#b05560',mi:['butteP','cactus','pitonM'],v:[['archeP',108,332,1.6],['cactus',26,344,1.3],['butteP',376,324,1.5]],pe:['rocherP','crane','buisson','rocherP'],oiseau:1}],[
    {ciel:['#8fa4b5','#efe2c8'],loin:['pitonB','cone','pitonB'],co:'#77805a',mi:['arbreV','sapinJ','mortG'],v:[['cone',112,326,2.2],['arbreV',30,334,1.9],['arbreV',378,332,2]],pe:['fougereV','rocheN','touffe','fougereV']},
    {ciel:['#7cb4c6','#f7e8ca'],loin:['pitonB','cone','pitonB'],co:'#bda27e',mi:['mortG','geyser','rocher'],v:[['geyser',120,336,1.7],['geyser',28,330,1.3],['source',74,350,.8],['mortG',376,332,1.7]],pe:['touffeS','rocher','sourceV','touffeS']},
    {ciel:['#3c1a38','#d9603a'],loin:['cone','pitonV','cone'],mer:['#ff7a1f','#ffc52e'],co:'#503b48',mi:['mort','rocheN','pitonV'],v:[['cone',104,330,2.1],['mort',26,338,1.5],['mort',378,334,1.7]],pe:['rocheN','obsid','oeufs','rocheN']},
    {ciel:['#220c28','#c2452c'],loin:['pitonV','obsid','pitonV'],mer:['#ff6a1a','#ffc52e'],co:'#5a2a33',mi:['obsid','pitonV','mort'],v:[['pitonV',40,330,1.8],['obsid',152,330,1.3],['dragon',106,346,1.05],['pitonV',378,328,1.8]],pe:['rocheN','bassin','oeufs','rocheN']}],[
    {ciel:['#7fb8ee','#eaf4ff'],loin:['ile'],co:'#e6f0fd',mi:['nuageT','arbreC','nuageT'],v:[['montgolfiere',60,330,1.4],['ile',150,326,1.3],['arbreC',372,336,1.6]],pe:['etincelleO','nuageT','etincelleO','nuageT']},
    {ciel:['#f3a9c9','#fff0f6'],loin:['ile','ile'],co:'#f6dcea',mi:['ile','arbreC'],v:[['ile',40,326,1.8],['baleine',150,290,1.3],['arbreC',376,334,1.6]],pe:['etincelle','nuageT','etincelle','nuageT']},
    {ciel:['#9a8af0','#f2efff'],loin:['arcciel','ile'],co:'#e3ddff',mi:['colonnes','ile','arbreC'],v:[['arcciel',110,334,2],['colonnes',30,340,1.3],['montgolfiere',372,318,1.4]],pe:['etincelle','nuageT','etincelle','nuageT']},
    {ciel:['#f0b35e','#fff6e0'],loin:['chateau','ile','chateau'],co:'#fff0d6',mi:['colonnes','chateau'],v:[['chateau',104,330,1.5],['portail',30,338,1.2],['colonnes',378,336,1.4]],pe:['etincelleO','nuageT','etincelleO','nuageT']}],[
    {ciel:['#5b4aa8','#f6b3c6'],loin:['ileN'],co:'#c9a9dc',mi:['arbreCN','ileN','nuageN'],v:[['montgolfiereN',60,320,1.4],['ileN',150,326,1.3],['arbreCN',372,336,1.6]],pe:['lanterne','nuageN','etoileJ','nuageN']},
    {ciel:['#1f1f5c','#5c5bb0'],loin:['ileN','lanterne'],co:'#4d4ca3',mi:['lanterne','ileN','lanterneR'],v:[['chateauN',110,330,1.5],['lanterne',40,290,1.8],['lanterneR',350,280,1.8]],pe:['lanterne','etoile','lanterneR','etoile'],vide:1},
    {ciel:['#0d1440','#2f8f8a'],loin:['ileN'],co:'#272d6c',mi:['ileN','etoiles'],v:[['lune',330,220,1.6],['ileN',60,330,1.6]],pe:['etoile','etoiles','etoile','etoileJ'],vide:1},
    {ciel:['#05061a','#2a2470'],loin:['asteroide','planeteB'],co:'#14163c',mi:['asteroide','etoiles'],v:[['satellite',110,250,1.4],['asteroide',40,340,1.5],['fusee',378,338,1.4]],pe:['etoile','etoiles','etoileJ','etoile'],vide:1}],[
    {ciel:['#020210','#1a1648'],loin:['rocheL','cratere'],co:'#7b7d94',mi:['rocheL','cratere'],v:[['planeteB',330,200,1.6],['drapeauL',60,340,1.4],['rover',380,344,1.3]],pe:['cratere','rocheL','cratere','etoile'],vide:1},
    {ciel:['#0b0620','#3a1a6a'],loin:['planete','planeteB'],co:'#28184a',mi:['asteroide','planeteB'],v:[['planete',310,220,2],['station',90,250,1.4],['asteroide',40,342,1.4]],pe:['etoile','asteroide','etoiles','etoile'],vide:1},
    {ciel:['#1a0830','#c84fb0'],loin:['cristalE','cristalR'],co:'#33114c',mi:['cristalE','planteA','cristalR'],v:[['cristalE',40,336,1.8],['ovni',300,230,1.6],['planteA',378,340,1.6]],pe:['planteA','etoile','cristalR','etoile'],vide:1},
    {ciel:['#020210','#2a2470'],loin:['planeteV','etoiles'],co:'#0d0b2a',mi:['etoiles','asteroide'],v:[['portailE',300,240,2],['planete',70,250,1.4],['comete',190,170,1.6]],pe:['etoile','etoiles','etoileJ','etoile'],vide:1}]];

  let nb=0;
  /* le campement en grand. m : montagne, j : jour sur cette montagne (0 à FIN), look : la tenue du grimpeur, avec son campement */
  function scene({m=0,j=0,look={},nuit=false,cadre='xMidYMax meet',vue='0 40 400 500'}){
    const t=Grimpeur.lire(look),mo=Route.mont(m),B=mo.B,sm=mo.som,som=j>=FIN,r=Math.min(3,Math.floor(j/30)),b=LIEUX[Math.min(m,LIEUX.length-1)][r],k=(j%30)/10,sols=B[r].s,s1=som?sols[3]:mix(sols[Math.min(3,Math.floor(k))],sols[Math.min(3,Math.floor(k)+1)],k%1),id=++nb,ciel=som?sm.ciel:b.ciel,abri=ABRIS[t.e];
    const AX=248,AY=398,AK=2.1,FX=178,FY=478;let o='',lu='',an='',h=97+m*31+r*7;const al=()=>(h=h*16807%2147483647)/2147483647;
    const defs=`<defs><linearGradient id="ci" x2="0" y2="1"><stop stop-color="${nuit?mix(ciel[0],'#10123f',.86):ciel[0]}"/><stop offset="1" stop-color="${nuit?mix(ciel[1],'#34357c',.8):ciel[1]}"/></linearGradient><linearGradient id="so" x2="0" y2="1"><stop stop-color="${mix(s1,'#ffffff',.1)}"/><stop offset="1" stop-color="${mix(s1,som?sm.are[2]:B[r].d,.35)}"/></linearGradient><radialGradient id="lu"><stop stop-color="#ffd36a"/><stop offset=".35" stop-color="#ffb03a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>`;
    o+='<rect x="-900" y="-500" width="2200" height="860" fill="url(#ci)"/>';
    if(nuit)for(let i=0;i<120;i++)o+=C((-500+al()*1400).toFixed(0),(-260+al()*500).toFixed(0),(.7+al()*1.3).toFixed(1),'#fff',`opacity="${(.4+al()*.6).toFixed(2)}"`);
    const astre=nuit?C(258,106,40,'#fff6c9','opacity=".14"')+C(258,106,24,'#fff6c9')+C(250,100,4.5,'#eadf9f')+C(264,113,3,'#eadf9f')+C(266,98,2,'#eadf9f'):C(258,106,42,sm.sol[1],'opacity=".5"')+C(258,106,27,sm.sol[0]);
    let c='';const pose=(n,x,y,s)=>G(x,y,s,sp(n)),n1=sm.nu[0],n2=sm.nu[1];
    if(!nuit&&!b.vide)for(const[x,y,s]of som?[]:[[352,132,.9],[60,140,.8],[-120,130,1.5],[560,110,1.4]])c+=`<g opacity=".9">${G(x,y,s,S.nuage(r>1&&m===3?n1:'#fff',r>1&&m===3?n2:mix(ciel[1],ciel[0],.3)))}</g>`;
    if(b.oiseau&&!som&&!nuit)c+=G(296,160,.8,S.aigle());
    if(som){ /* au-dessus des nuages */
      for(const[x,y,s]of[[-420,300,2.4],[-250,296,3],[-60,302,2],[92,300,2.6],[372,302,2.2],[520,298,3],[700,302,2.5]])c+=G(x,y,s,sm.pic());
      c+=`<rect x="-900" y="290" width="2200" height="400" fill="${sm.mer}"/>`;for(let y=300,l=0;y<372;y+=24,l++)for(let x=-700+l%2*50;x<1100;x+=104)c+=G((x+al()*40).toFixed(0),(y+al()*8).toFixed(0),(1.15+al()*.7).toFixed(2),S.nuage(sm.nu[0],sm.nu[1+l%3]));
      c+=P('M-240,620C-200,450 -120,372 10,352C110,340 290,340 390,352C520,372 600,450 640,620V800H-240Z',sm.are[1])+P('M-200,640C-160,470 -90,384 24,360C120,346 280,346 376,360C490,384 560,470 600,640V800H-200Z','url(#so)');
      c+=G(34,362,1.1,S.cairn())+G(384,368,.9,sp(b.pe[0]));
    }else{
      c+=`<g opacity="${b.brume?.6:.82}">`;[[-330,4.2],[-180,3.2],[14,2.9],[176,3.5],[330,3],[480,4],[690,3.8]].forEach(([x,s],i)=>{const n=b.loin[i%b.loin.length],H=Route.outils.TAILLE[n]?.[1]||40;c+=pose(n,x,308,(s*62/Math.max(H,34)*(/^(sapin|geant|palmier|rocher|dune)/.test(n)?.62:1)).toFixed(2))});c+='</g>';
      if(b.mer)c+=`<rect x="-900" y="286" width="2200" height="70" fill="${b.mer[0]}"/>`+[[-160,298,60],[20,294,44],[120,304,70],[250,296,50],[356,303,60],[520,298,80]].map(([x,y,l])=>L(`M${x},${y}h${l}`,b.mer[1],2.6,'opacity=".8"')).join('');
      const y0=b.mer?46:0;c+=P(`M-900,${300+y0}C-600,${262+y0*1.2} -420,${292+y0} -240,${276+y0*1.1}C-80,${262+y0*1.2} 40,${296+y0*.9} 190,${276+y0*1.1}C340,${258+y0*1.4} 420,${292+y0} 600,${274+y0}C800,${262+y0} 1000,${290+y0} 1300,${280+y0}V700H-900Z`,nuit?b.co:mix(b.co,ciel[1],.12));
      if(b.brume)for(const[x,y,a]of[[-200,286,260],[120,294,240],[430,282,260]])c+=E(x,y,a,20,'#ffffff','opacity=".55"');
      [[-420,322,2],[-340,332,2.2],[-250,322,1.9],[-165,334,2.3],[-92,324,1.9],[440,334,2.3],[516,322,2],[596,336,2.4],[684,324,2],[772,334,2.2]].forEach(([x,y,s],i)=>{c+=pose(b.mi[i%b.mi.length],x,y,s)});
      for(const[n,x,y,s]of[...b.v].sort((p,q)=>p[2]-q[2]))c+=pose(n,x,y,s);
      if(b.brume)for(const[x,y,a]of[[-160,338,220],[210,346,260],[560,340,240]])c+=E(x,y,a,13,'#ffffff','opacity=".5"');
      c+=P('M-900,358C-560,332 -300,350 -80,346C120,340 260,342 460,346C700,350 1000,338 1300,354V800H-900Z','url(#so)');
      [[-300,430,1.6,0],[-190,474,1.7,1],[-120,408,1.5,2],[-34,512,1.6,0],[398,476,1.55,3],[474,424,1.6,0],[562,484,1.7,2],[650,434,1.6,1],[262,538,1.45,1],[60,534,1.2,0]].forEach(([x,y,s,i])=>{const n=b.pe[i],l=Route.outils.TAILLE[n]?.[0]||20;c+=pose(n,x,y,(s*Math.min(1,24/l,36/(Route.outils.TAILLE[n]?.[1]||30))).toFixed(2))});
    }
    c+=E(200,448,204,42,mix(s1,som||r===3&&!m?'#7f9ac0':B[r].ch==='#dfb980'?'#a5814f':B[r].bo,.3),'opacity=".6"');
    const ombre=(x,y,l)=>E(x,y,l,l*.17,'#16262c','opacity=".2"');
    if(t.l){const g=[34,392,196,15,1.45,12];c+=G(34,392,1.35,poteau(146))+G(392,400,1.35,poteau(152))+guirlande(...g);
      points(...g).forEach(([x,v,k],i)=>{const y=v+8.7;lu+=E(x,y,3.9,5.2,mix(k,'#ffffff',.45));an+=`<g class="ha" style="animation-delay:-${i%3*.6}s">${C(x,y,17,k,'opacity=".26"')+C(x,y,8.5,k,'opacity=".35"')}</g>`})}
    if(!nuit)an='';
    if(t.d)c+=ombre(352,418,12)+G(350,418,1.3,drapeau());
    c+=ombre(AX,AY+3,98)+G(AX,AY,AK,abri.jour());
    if(t.n)c+=ombre(76,402,66)+G(76,400,1.6,hamac());
    c+=ombre(250,492,36)+G(252,492,1.75,banc());
    if(t.f)c+=G(FX,FY,1.75,feu());
    c+=G(98,470,1.75,Grimpeur.marche(t));
    o+=astre+c;
    if(nuit){o+='<rect x="-900" y="-500" width="2200" height="1300" fill="#1a1f5c" opacity=".5" style="mix-blend-mode:multiply"/>';
      if(b.mer&&m===3&&!som)o+=`<rect x="-900" y="286" width="2200" height="34" fill="url(#lu)" opacity=".5"/>`;
      if(t.f)o+=`<g style="mix-blend-mode:soft-light">${E(FX,FY,270,150,'url(#lu)')}</g>`+E(FX,FY-12,170,92,'url(#lu)','opacity=".5"');
      o+=G(AX,AY,AK,abri.nuit())+lu}
    if(t.f)an+=(nuit?'':C(FX,FY-18,42,'#ffb03a','opacity=".2"'))+G(FX,FY,1.75,flammes(1));
    const svg=(c,x)=>`<svg class="${c}" viewBox="${vue}" preserveAspectRatio="${cadre}" aria-hidden="true">${x}</svg>`;
    return(svg('ca-f',defs+o)+svg('ca-a',an)).replace(/(id="|url\(#)(ci|so|lu)\b/g,`$1$2${id}`);
  }
  /* sur la route, en petit : l'abri, et le feu et le drapeau à côté ; cote : -1 à gauche du chemin, 1 à droite */
  const petit=t=>({cle:`${t.e}${t.f}${t.d}`,dessin:c=>(t.d?G(42*c,-4,.66,drapeau()):'')+(t.e?G(0,0,.82,ABRIS[t.e].jour()):S.tente())+(t.f?G(31*c,25,.66,feu()+flammes()):'')});
  const VUES={f:['-34 -36 68 48',()=>feu()+flammes()],l:['-50 -46 100 52',()=>guirlande(-44,44,-34,10,1,9)],n:['-46 -44 92 52',hamac],d:['-22 -66 74 72',drapeau]};
  const vignette=(k,v)=>{const[b,d]=k==='e'?['-58 -84 116 98',ABRIS[v].jour]:VUES[k];return`<svg viewBox="${b}" aria-hidden="true">${d()}</svg>`};
  /* fait-il nuit dehors ? heures approximatives du soleil en France, mois par mois */
  const nuit=(d=new Date())=>{const h=d.getHours()+d.getMinutes()/60,m=d.getMonth();return h<[8.5,8,7,7,6.2,6,6,6.7,7.4,8,7.8,8.5][m]||h>=[17.3,18.1,19,20.5,21.2,21.9,21.7,21,20,19,17.2,17][m]};
  return{scene,petit,vignette,nuit};
})();

/* Après le volcan : trois étapes de 120 jours, au même format que les autres montagnes.
   Au-dessus des nuages (481 à 600), le ciel de nuit (601 à 720), puis l'espace (à partir de 721), qui recommence sans fin (Route.mont). */
window.vCiel='4.7';
{
const{P,C,L,G,E,S,V,TAILLE,mix}=Route.outils,{chemin,FIN}=Route,T=o=>Object.assign(TAILLE,o);
const ETO='M0,-6L1.600,-1.600L6,0L1.600,1.600L0,6L-1.600,1.600L-6,0L-1.600,-1.600Z';
Object.assign(S,{
 /* ---- au-dessus des nuages ---- */
 nuageT:(a='#ffffff',b='#dfe9f8')=>G(0,0,.55,S.nuage(a,b)),
 etincelle:(c='#ffffff')=>P(ETO,c)+C(0,0,1.300,'#fff'),
 ile:(h='#7cc45a',k='#9fdc6f',r='#a8795a',o='#7d5440',f='#4fae54')=>P('M-28,-30C-22,-16 -8,-6 0,-3C8,-6 22,-16 28,-30Z',r)+P('M0,-3C8,-6 22,-16 28,-30H6C8,-20 5,-10 0,-3Z',o)+L('M-14,-22L-9,-14M10,-20L6,-12',o,1.600,'opacity=".6"')
   +E(0,-30,29,9,h)+E(-4,-32,22,6,k)+L('M9,-32V-44','#7a5234',3)+C(9,-50,8,f)+C(6,-53,5,mix(f,'#ffffff',.3))+C(-12,-31,1.800,'#ff8fb1')+C(-6,-28,1.800,'#ffe36a')+C(-17,-29,1.600,'#fff'),
 montgolfiere:(a='#e2452c',b='#ffc52e')=>L('M-12,-30L-5,-16M12,-30L5,-16','#5a3520',1.200)+E(0,-50,20,23,a)+P('M-7,-72C-13,-62 -13,-40 -6,-28H6C13,-40 13,-62 7,-72C3,-74 -3,-74 -7,-72Z',b)
   +P('M0,-73C12,-72 21,-62 20,-48C19,-37 12,-30 6,-28C11,-40 11,-60 0,-73Z','#000','opacity=".14"')+P('M-6,-17H6L5,-8H-5Z','#a8683a')+L('M-6,-14H6','#7c4826',1.400)+E(-7,-58,4,7,'#fff','opacity=".35"'),
 arcciel:()=>['#e0324a','#ff8a1f','#ffd92e','#2fb36a','#2f8fe0','#8b55d6'].map((c,i)=>L(`M${-34+i*3.200},-4A${34-i*3.200},${34-i*3.200} 0 0 1 ${34-i*3.200},-4`,c,3.400)).join('')+G(-32,0,.42,S.nuage('#fff','#dfe9f8'))+G(32,0,.42,S.nuage('#fff','#dfe9f8')),
 chateau:(t='#9a7be0',u='#7f61d0')=>P('M-16,-12V-48H-6V-12Z','#fbf6ff')+P('M-19,-48L-11,-62L-3,-48Z',t)+P('M-4,-12V-58H8V-12Z','#ffffff')+P('M2,-58V-12H8V-58Z','#000','opacity=".08"')+P('M-7,-58L2,-75L11,-58Z',u)+P('M10,-12V-42H20V-12Z','#f4eefc')+P('M7,-42L15,-55L23,-42Z',t)
   +L('M2,-75V-86','#fff',1.600)+P('M2.500,-86L11,-83L2.500,-80Z','#ffc52e')+C(-11,-38,2,'#ffc52e')+C(2,-46,2.300,'#ffc52e')+C(15,-31,2,'#ffc52e')+P('M-1,-12v-9a3,3 0 0 1 6,0V-12Z','#c9a2ff')+G(0,2,1.050,S.nuage('#ffffff','#e3e8fb')),
 baleine:(a='#6f8fd8',b='#c9d8ff')=>P('M-30,-24C-30,-40 -6,-44 12,-38C22,-35 26,-28 30,-30C34,-36 40,-36 42,-32C38,-28 36,-24 30,-22C22,-12 -6,-10 -18,-14C-26,-16 -30,-19 -30,-24Z',a)+P('M-28,-22C-20,-16 0,-14 16,-18C10,-12 -10,-11 -20,-14C-25,-16 -28,-19 -28,-22Z',b)
   +C(-21,-28,1.700,'#1c2a50')+L('M-24,-21Q-21,-19 -18,-21','#1c2a50',1.200)+P('M2,-36C6,-46 14,-46 16,-40C11,-41 7,-39 2,-36Z',mix(a,'#000',.15))+L('M-14,-44C-16,-52 -22,-54 -24,-50M-14,-44C-12,-52 -6,-55 -3,-51',b,2.200),
 dirigeable:(a='#f3f1ea',b='#e2452c')=>E(0,-42,31,11,a)+P('M-24,-49C-12,-54 12,-54 24,-49V-35C12,-30 -12,-30 -24,-35Z',b,'opacity=".9"')+L('M-4,-52V-32M8,-52V-32',a,3)+E(0,-42,31,11,'none','stroke="#5a3520" stroke-width="1.200" opacity=".3"')
   +P('M30,-42L40,-50V-34Z',b)+P('M-8,-31H8L6,-24H-6Z','#7a4a2c')+L('M-8,-31L-4,-25M8,-31L4,-25','#5a3520',1)+L('M-34,-46v8','#5a3520',1.800)+E(-34,-42,1.600,6,'#c9c2b4'),
 cerfvolant:(a='#ff5a8a',b='#ffc52e')=>L('M0,-36C-6,-26 6,-18 -2,-8C-6,-2 -2,2 0,0',mix(a,'#000',.3),1.200)+P('M0,-58L10,-46L0,-34L-10,-46Z',a)+P('M0,-58L10,-46L0,-46Z',b)+P('M0,-34L-10,-46H0Z',b)+[[-4,-26],[3,-16],[-3,-6]].map(([x,y])=>P(`M${x},${y}l-3,-2l3,-2l3,2z`,b)).join(''),
 portail:(o='#e3b347')=>P('M-24,0V-44H-14V0ZM14,0V-44H24V0Z','#fffaf0')+P('M-18,0V-44H-14V0ZM20,0V-44H24V0Z','#000','opacity=".08"')+P('M-27,-44H-11V-50H-27ZM11,-44H27V-50H11Z',o)+L('M-19,-50C-19,-72 19,-72 19,-50',o,4)+C(0,-66,5,o)+C(0,-66,2.400,'#fff')+L('M-14,-40C-6,-34 6,-34 14,-40',o,1.600,'opacity=".7"')+G(0,3,1.100,S.nuage('#ffffff','#e6ecfb')),
 oiseaux:(c='#4a5b8f')=>L('M-14,-8q4,-4 7,0q3,-4 7,0M2,-18q3,-3 6,0q3,-3 6,0M-4,-26q3,-3 5,0q2,-3 5,0',c,1.800),
 arbreC:(a='#ffb3d1',b='#ff8ab8')=>L('M0,0V-20M0,-14L-7,-22M0,-17L6,-24','#c9a2d9',3)+C(-8,-28,8,b)+C(7,-29,8,b)+C(0,-36,10,a)+C(-5,-39,4.500,'#ffd6e8')+C(-9,-29,3,'#ffd6e8'),
 /* ---- le ciel de nuit ---- */
 lanterne:(c='#ffb347')=>C(0,-10,13,c,'opacity=".16"')+C(0,-10,8,c,'opacity=".25"')+P('M-5,-16C-6,-10 -5,-5 -3,-3H3C5,-5 6,-10 5,-16C3,-18 -3,-18 -5,-16Z',c)+P('M-3,-3H3V-1H-3Z','#7a3d18')+P('M-2,-15C-3,-10 -2,-6 -1,-4H1C0,-7 0,-11 1,-15Z','#fff3b0','opacity=".8"'),
 lune:(c='#fff3b8')=>C(0,-24,18,c,'opacity=".12"')+P('M4,-40A16,16 0 1 0 12,-12A13,13 0 1 1 4,-40Z',c)+C(-4,-22,2.200,mix(c,'#000',.12))+C(-1,-14,1.500,mix(c,'#000',.12)),
 etoile:(c='#ffffff')=>P(ETO,c,'transform="scale(.8)"')+C(0,0,1.100,'#fff'),
 etoiles:()=>[[-12,-4,1.400],[-4,-12,1],[6,-6,1.700],[12,-14,1],[2,2,1.100],[-10,-16,.9]].map(([x,y,r])=>C(x,y,r,'#fff',`opacity="${(.5+r/4).toFixed(2)}"`)).join(''),
 /* ---- l'espace ---- */
 cratere:(a='#9a9cb2',b='#5f6178')=>E(0,-6,22,9,mix(a,'#ffffff',.25))+E(0,-6,18,7,b)+E(3,-5,13,4.600,mix(b,'#000',.2)),
 rocheL:()=>S.rocher('#b9bbcc','#7f8197'),
 asteroide:()=>S.rocher('#8a7fa6','#5a4f78'),
 drapeauL:()=>L('M0,0V-40','#e9ecf5',2.400)+P('M1,-40H24V-26H1Z','#2f8fe0')+P(ETO,'#ffc52e','transform="translate(12.500 -33) scale(.9)"')+[[-10,4],[-16,10],[8,6],[14,12]].map(([x,y])=>E(x,y,2.200,1.300,'#5f6178','opacity=".6"')).join(''),
 rover:()=>P('M-16,-12H16V-20H-16Z','#e9ecf5')+P('M2,-20H16V-12H2Z','#000','opacity=".1"')+P('M-12,-20L-8,-26H6L10,-20Z','#c9ccda')+L('M10,-26V-36','#9a9cb2',1.600)+E(10,-37,5,1.800,'#e2452c')+P('M-14,-12H14L12,-9H-12Z','#4b4d63')+[-12,0,12].map(x=>C(x,-6,4.500,'#2a2c3e')+C(x,-6,1.800,'#9a9cb2')).join(''),
 fusee:(a='#f3f1ea',b='#e2452c')=>P('M-14,0L-8,-16H8L14,0Z','#4b4d63')+P('M-9,-12C-10,-36 -6,-54 0,-64C6,-54 10,-36 9,-12Z',a)+P('M0,-64C6,-54 10,-36 9,-12H2C4,-36 3,-52 0,-64Z','#000','opacity=".1"')+P('M0,-64C3,-60 5,-56 6,-52H-6C-5,-56 -3,-60 0,-64Z',b)
   +P('M-9,-26L-17,-14V-8L-9,-14ZM9,-26L17,-14V-8L9,-14Z',b)+C(0,-38,4.600,'#2f8fe0','stroke="#c9ccda" stroke-width="2"')+C(-1.500,-39.500,1.400,'#bfe9ff'),
 satellite:()=>P('M-30,-30H-10V-20H-30ZM10,-30H30V-20H10Z','#2f5fb8')+L('M-30,-25H-10M10,-25H30M-20,-30V-20M20,-30V-20','#8fb8ff',1)+L('M-10,-25H10','#c9ccda',2)+P('M-6,-34H6V-16H-6Z','#ffc52e')+P('M0,-34H6V-16H0Z','#000','opacity=".12"')+L('M0,-34V-42','#c9ccda',1.400)+C(0,-43,2.400,'#e2452c'),
 planete:(a='#f0a35e',b='#ffd28a',r='#ffe9c9')=>E(0,-34,26,6,'none',`stroke="${r}" stroke-width="3" opacity=".55"`)+C(0,-34,15,a)+P('M-14,-38C-6,-35 6,-35 14,-38V-34C6,-31 -6,-31 -14,-34Z',b)+P('M-12,-27C-4,-25 4,-25 12,-27C10,-23 4,-20 0,-20C-4,-20 -10,-23 -12,-27Z',b,'opacity=".7"')
   +P('M3,-48C12,-46 18,-38 15,-28C13,-23 8,-20 3,-20C9,-28 9,-40 3,-48Z','#000','opacity=".16"')+P('M-26,-34C-26,-30 26,-30 26,-34C26,-31 14,-28 0,-28C-14,-28 -26,-31 -26,-34Z',r)+C(-6,-41,3.400,'#fff','opacity=".35"'),
 planeteB:(a='#3f8fe0',b='#5ec46a')=>C(0,-24,11,a)+P('M-8,-30C-3,-32 0,-28 -2,-24C-5,-22 -9,-25 -8,-30ZM3,-19C6,-22 10,-21 9,-17C6,-15 3,-16 3,-19Z',b)+P('M3,-35C10,-33 13,-26 10,-19C8,-16 5,-14 2,-13C7,-20 8,-28 3,-35Z','#000','opacity=".18"')+C(-4,-29,2.400,'#fff','opacity=".4"'),
 comete:(c='#bfe9ff')=>P('M8,-14L-30,-2L-26,-8L-34,-6Z',c,'opacity=".35"')+P('M8,-14L-22,-6L-16,-10Z',c,'opacity=".6"')+C(8,-14,5,'#fff')+C(8,-14,8,c,'opacity=".3"'),
 station:()=>E(0,-26,28,8,'none','stroke="#c9ccda" stroke-width="3"')+P('M-6,-36H6V-16H-6Z','#e9ecf5')+P('M0,-36H6V-16H0Z','#000','opacity=".1"')+P('M-34,-30H-18V-22H-34ZM18,-30H34V-22H18Z','#2f5fb8')+L('M-18,-26H-6M6,-26H18','#c9ccda',1.600)+C(0,-26,2.400,'#ffc52e')+C(-26,-26,1.400,'#8fb8ff')+C(26,-26,1.400,'#8fb8ff'),
 ovni:()=>P('M-6,-14L-16,4H16L6,-14Z','#9dffd4','opacity=".28"')+E(0,-22,22,6,'#9aa3c0')+E(0,-24,22,4,'#c9d0e8')+P('M-10,-25C-10,-36 10,-36 10,-25Z','#9dffd4','opacity=".85"')+C(-3,-31,2,'#fff','opacity=".7"')+[-14,-5,5,14].map(x=>C(x,-20,1.600,'#ffc52e')).join(''),
 planteA:(c='#7dffb0')=>L('M0,0C-2,-10 -10,-14 -12,-24M0,0C1,-12 0,-20 2,-32M0,0C3,-8 10,-12 12,-20','#3f8f8a',2.200)+[[-12,-24],[2,-32],[12,-20]].map(([x,y])=>C(x,y,6,c,'opacity=".25"')+C(x,y,3.400,c)+C(x-1,y-1,1.100,'#fff')).join(''),
 portailE:()=>[26,20,14,8].map((r,i)=>E(0,-30,r,r*.42,'none',`stroke="${['#8b55d6','#c48bff','#ff6ad5','#ffffff'][i]}" stroke-width="${4-i*.6}" opacity="${.5+i*.15}"`)).join('')+E(0,-30,5,2,'#fff')
});
Object.assign(V,{
 ileN:()=>S.ile('#3f6f8f','#5a8fb0','#4a3d6a','#2f2650','#2f5f78'),montgolfiereN:()=>S.montgolfiere('#3f51c0','#ffc52e'),arbreCN:()=>S.arbreC('#8f7fe0','#6f5fd0'),nuageN:()=>S.nuageT('#c9cbf0','#9a9ee0'),
 chateauN:()=>S.chateau('#3f51c0','#2a1f6b').replace(/#ffffff/g,'#e6e3ff').replace(/#fbf6ff/g,'#dcd8ff'),lanterneR:()=>S.lanterne('#ff7a5a'),etoileJ:()=>S.etoile('#ffe36a'),etincelleO:()=>S.etincelle('#ffd36b'),
 cristalE:()=>S.cristaux().replace(/#a9dbf5/g,'#6ff0ff').replace(/#d8f1ff/g,'#e6fdff').replace(/#6fb3dd/g,'#3fb8d8'),cristalR:()=>S.cristaux().replace(/#a9dbf5/g,'#ff8ad8').replace(/#d8f1ff/g,'#ffe0f5').replace(/#6fb3dd/g,'#c84fb0'),
 planeteV:()=>S.planete('#8b55d6','#c48bff','#ffd6f5'),planeteR:()=>S.planeteB('#e2452c','#ff9a5a'),comete2:()=>S.comete('#ffd6f5')});
T({nuageT:[19,10,1],nuageN:[19,10,1],etincelle:[6,6,1],etincelleO:[6,6,1],ile:[29,58],ileN:[29,58],montgolfiere:[21,74],montgolfiereN:[21,74],arcciel:[40,38],chateau:[36,86],chateauN:[36,86],baleine:[36,46],dirigeable:[34,54],cerfvolant:[11,58],portail:[28,72],oiseaux:[15,28,1],arbreC:[17,47],arbreCN:[17,47],
 lanterne:[8,18,1],lanterneR:[8,18,1],lune:[14,42],etoile:[5,5,1],etoileJ:[5,5,1],etoiles:[14,18,1],cratere:[22,15,1],rocheL:[17,21],asteroide:[17,21],drapeauL:[22,40],rover:[17,38],fusee:[16,64],satellite:[30,44],planete:[26,50],planeteV:[26,50],planeteB:[12,36],planeteR:[12,36],comete:[30,22,1],comete2:[30,22,1],station:[34,38],ovni:[22,36],planteA:[14,38],cristalE:[24,62],cristalR:[24,62],portailE:[26,44]});

/* quatre décors par montagne ; s : sol aux jours 0, 10, 20, 30 de chaque décor */
const nuages={titre:'Nouvelle étape',nom:'Au-dessus des nuages',court:'Nuages',meteo:['',()=>0],
 B:[
 {n:'Mer de nuages',s:['#f4f9ff','#ecf4ff','#e4eefd','#dbe8fc'],c:'#ffffff',d:'#c9dcf4',ch:'#fff6d6',bo:'#e3b347',fa:'#c3d6f0',le:'#ffffff',eau:['#ffffff','#8cc4f2','#5a98e0'],pont:['#ffe39a','#e0a63a','#c98a24','#fff1b8']},
 {n:'Îles flottantes',s:['#fdf0f6','#fbe7f1','#f7def0','#f1d6ec'],c:'#ffffff',d:'#e9c8e2',ch:'#fff6d6',bo:'#e0a1c4',fa:'#e2c3de',le:'#ffffff',eau:['#ffffff','#a9b8f5','#7d8fe6'],pont:['#ffd6e8','#e09ac0','#c47aa4','#fff']},
 {n:'Arcs-en-ciel',s:['#efeaff','#e8e3ff','#e0dbff','#d8d3fd'],c:'#ffffff',d:'#cbc3f2',ch:'#ffffff',bo:'#b8a6f0',fa:'#cfc6f4',le:'#ffffff',eau:['#ffffff','#9ad8f0','#6fb6e6'],pont:['#fff','#c4b4f4','#a390e6','#ffe36a']},
 {n:'Cité céleste',s:['#fffaf0','#fff5e2','#ffefd2','#ffe7c0'],c:'#ffffff',d:'#f1dcb4',ch:'#ffffff',bo:'#d9a84a',fa:'#efd6a6',le:'#fffaf0',eau:['#fffaf0','#ffd36b','#e3a63a'],pont:['#fff','#e3b347','#c9952c','#fff1b8']}],
 Z:[
 {f:[['riv',5.5]],o:[['ile',2,.9],['montgolfiere',2,1],['arbreC',3,.9],['oiseaux',2,1],['nuageT',16,1],['etincelleO',8,1]],v:1},
 {f:[['fal',14.5,26]],o:[['ile',3,1],['montgolfiere',1,1],['cerfvolant',1,1],['arbreC',4,.9],['nuageT',16,1],['etincelleO',8,1],['oiseaux',1,1]]},
 {f:[['riv',24.5]],o:[['ile',4,1],['dirigeable',1,1],['arbreC',4,.95],['oiseaux',2,1],['nuageT',14,1],['etincelleO',6,1]],v:1},
 {f:[['fal',34.5,30]],o:[['ile',6,1.1],['arbreC',5,.95],['montgolfiere',1,1],['nuageT',14,1],['etincelle',8,1]],a:1},
 {f:[['riv',44.5]],o:[['ile',7,1.15],['baleine',1,1.1],['arbreC',5,.95],['cerfvolant',1,1],['nuageT',12,1],['etincelle',8,1]],v:1},
 {f:[['fal',54.5,32]],o:[['ile',7,1.15],['montgolfiere',2,1],['arbreC',4,.95],['nuageT',12,1],['etincelle',8,1],['oiseaux',2,1]]},
 {f:[['riv',64.5]],o:[['arcciel',2,1.1],['ile',4,1.05],['colonnes',2,.9],['montgolfiere',1,1],['nuageT',12,1],['etincelle',10,1]],v:1},
 {f:[['fal',74.5,30]],o:[['arcciel',2,1.1],['ile',3,1],['baleine',1,1],['colonnes',2,.9],['nuageT',12,1],['etincelle',10,1]]},
 {f:[['riv',84.5]],o:[['arcciel',3,1.1],['ile',3,1],['montgolfiere',2,1],['dirigeable',1,1],['nuageT',12,1],['etincelle',10,1]],v:1},
 {f:[['fal',94.5,34]],o:[['chateau',2,1],['portail',1,1],['colonnes',3,.95],['ile',2,1],['nuageT',12,1],['etincelleO',12,1]]},
 {f:[['riv',103.5]],o:[['chateau',3,1.05],['colonnes',3,.95],['dirigeable',1,1],['ile',2,1],['nuageT',10,1],['etincelleO',12,1]],v:2},
 {f:[],o:[['chateau',2,1],['portail',1,1],['colonnes',2,.9],['nuageT',8,1],['etincelleO',10,1]]}],
 som:{ciel:['#5b6fd6','#f7c6d9'],sol:['#fff3b8','#fffbe0'],mer:'#eadcf6',nu:['#ffffff','#e6dcf5','#efe6fa','#ddd2f0'],are:['#b9a6e6','#d2c4f2','#ebe2fb'],pic:()=>G(0,-6,.9,S.ile('#b7a6e6','#cfc2f2','#9a86cc','#7d6ab3','#8f7fd6')),v:['#ffffff','#e6dcf5'],ombre:'#a99be0',
  decor:(Y,a)=>G(150,Y(a+20),.9,S.montgolfiere('#ffc52e','#e2452c'))}};
const nuit={titre:'Nouvelle étape',nom:'Le ciel de nuit',court:'Nuit',meteo:['',()=>0],
 B:[
 {n:'Crépuscule',s:['#f2c9d8','#d9b4dc','#b9a0d8','#9a8ed2'],c:'#ffe0ec',d:'#8f80c6',ch:'#fff1c4',bo:'#f0a35e',fa:'#a796d6',le:'#f6d6ea',eau:['#f6d6ea','#6f7fd6','#4f5fc0'],pont:['#ffd6a8','#c9824a','#a8683a','#fff1b8']},
 {n:'Lanternes',s:['#7e7cc8','#6c6bbd','#5c5bb0','#4d4ca3'],c:'#9a98e0',d:'#3f3e8a',ch:'#ffe9b0',bo:'#ff9a4a',fa:'#4a4896',le:'#a9a7ea',eau:['#a9a7ea','#2f2f7a','#1f1f5c'],pont:['#ffb347','#c9682a','#a84f1d','#ffe36a']},
 {n:'Aurores',s:['#3f4596','#363c88','#2e347a','#272d6c'],c:'#4f58b0',d:'#1f2460',ch:'#d8fff0',bo:'#45e0b0',fa:'#262b66',le:'#5d67c0',eau:['#5d67c0','#45e0b0','#9d6bff'],pont:['#d8fff0','#45e0b0','#2fa884','#fff']},
 {n:"Au bord de l'espace",s:['#232760','#1e2154','#191c48','#14163c'],c:'#2f347a',d:'#0f1130',ch:'#cfe6ff',bo:'#6f8fff',fa:'#14163c',le:'#3f4596',eau:['#3f4596','#6f8fff','#3f51c0'],pont:['#cfe6ff','#6f8fff','#3f51c0','#fff']}],
 Z:[
 {f:[['riv',5.5]],o:[['ileN',2,.95],['montgolfiereN',2,1],['arbreCN',3,.9],['nuageN',14,1],['etoileJ',8,1],['lanterne',4,1]],v:1},
 {f:[['fal',14.5,26]],o:[['ileN',3,1],['montgolfiereN',1,1],['arbreCN',4,.9],['nuageN',14,1],['etoile',10,1],['lanterne',6,1]]},
 {f:[['riv',24.5]],o:[['ileN',4,1],['lune',1,1],['arbreCN',4,.9],['nuageN',12,1],['etoile',12,1],['lanterne',8,1]],v:1},
 {f:[['fal',34.5,30]],o:[['ileN',5,1.05],['lanterne',16,1],['lanterneR',8,1],['nuageN',10,1],['etoile',14,1]]},
 {f:[['riv',44.5]],o:[['ileN',5,1.1],['chateauN',1,1],['lanterne',16,1],['lanterneR',8,1],['nuageN',10,1],['etoile',14,1]],v:1},
 {f:[['fal',54.5,32]],o:[['ileN',4,1.05],['montgolfiereN',2,1],['lanterne',18,1],['lanterneR',8,1],['etoileJ',12,1],['lune',1,1]]},
 {f:[['riv',64.5]],o:[['ileN',3,1],['etoile',22,1],['etoiles',8,1],['nuageN',6,1],['comete',1,1]]},
 {f:[['riv',74.5]],o:[['ileN',3,1],['etoile',24,1],['etoiles',8,1],['lune',1,1.1],['nuageN',6,1]]},
 {f:[['riv',84.5]],o:[['ileN',2,1],['etoile',26,1],['etoiles',10,1],['comete',1,1],['satellite',1,.9]]},
 {f:[['fal',94.5,30]],o:[['asteroide',3,1],['etoile',28,1],['etoiles',10,1],['satellite',1,1],['comete',1,1]]},
 {f:[['riv',103.5]],o:[['asteroide',4,1],['etoile',30,1],['etoiles',10,1],['planeteB',1,1]]},
 {f:[],o:[['asteroide',3,1],['etoile',24,1],['etoiles',8,1],['fusee',1,1.1]]}],
 som:{ciel:['#05061a','#3a2a7a'],sol:['#e9ecf5','#ffffff'],mer:'#14163c',nu:['#3b2f7a','#2a225e','#33286c','#241c52'],are:['#0f1130','#191c48','#262a66'],pic:()=>G(0,-10,.8,S.planeteB('#6f8fff','#c9d0e8')),v:['#c9cbf0','#9a9ee0'],ombre:'#3f4596',
  decor:(Y,a)=>G(chemin(FIN).x-4,Y(a+60),1.15,S.fusee()),voile:false}};
const espace={titre:'Destination',nom:"L'espace",court:'Espace',meteo:['',()=>0],
 B:[
 {n:'La Lune',s:['#8d8fa6','#84869d','#7b7d94','#72748b'],c:'#a6a8bd',d:'#5f6178',ch:'#e9ecf5',bo:'#4b4d63',fa:'#5f6178',le:'#b9bbcc',pont:['#c9ccda','#4b4d63','#2a2c3e','#ffc52e']},
 {n:'Planètes',s:['#2b1a4f','#28184a','#241544','#20123e'],c:'#3f2a70',d:'#150b2c',ch:'#ffe6a8',bo:'#ff9a4a',fa:'#150b2c',le:'#4a3480',eau:['#4a3480','#ff6ad5','#8b55d6'],pont:['#ffe6a8','#ff9a4a','#c9682a','#fff']},
 {n:'Nébuleuse',s:['#2a0f40','#2e1046','#33114c','#361252'],c:'#ff6ad5',d:'#1a0830',ch:'#e6fdff',bo:'#6ff0ff',fa:'#1a0830',le:'#5b2fa3',eau:['#5b2fa3','#ff6ad5','#6ff0ff'],pont:['#e6fdff','#6ff0ff','#3fb8d8','#fff']},
 {n:'Galaxie',s:['#0d0b2a','#0b0a24','#09081f','#07061a'],c:'#2a2470',d:'#040312',ch:'#fff3c4',bo:'#ffc52e',fa:'#040312',le:'#2a2470',eau:['#2a2470','#c48bff','#ffd6f5'],pont:['#fff3c4','#ffc52e','#c9952c','#fff']}],
 Z:[
 {f:[['fal',5.5,22]],o:[['cratere',10,1],['rocheL',6,1],['etoile',6,1]]},
 {f:[['fal',14.5,26]],o:[['cratere',10,1.1],['rocheL',6,1],['drapeauL',1,1],['etoile',6,1]]},
 {f:[['fal',24.5,24]],o:[['cratere',8,1.2],['rocheL',5,1],['rover',1,1],['fusee',1,1],['etoile',6,1]]},
 {f:[['riv',34.5]],o:[['planete',2,1.1],['planeteB',3,1],['asteroide',4,1],['etoile',22,1],['etoiles',8,1]]},
 {f:[['riv',44.5]],o:[['planeteV',2,1.1],['planeteR',2,1],['station',1,1],['asteroide',4,1],['etoile',22,1],['etoiles',8,1]]},
 {f:[['riv',54.5]],o:[['planete',1,1.2],['planeteB',2,1],['ovni',1,1],['satellite',1,1],['etoile',22,1],['etoiles',8,1],['comete',1,1]]},
 {f:[['riv',64.5]],o:[['cristalE',5,1],['planteA',6,1],['cristalR',3,1],['etoile',20,1],['etoiles',6,1]]},
 {f:[['riv',74.5]],o:[['cristalR',5,1],['planteA',6,1],['ovni',1,1],['etoile',20,1],['etoiles',6,1],['comete2',1,1]]},
 {f:[['riv',84.5]],o:[['cristalE',5,1.05],['planteA',8,1],['planeteV',1,1],['etoile',20,1],['etoiles',6,1]]},
 {f:[['riv',94.5]],o:[['planete',1,1],['planeteV',1,1],['station',1,1],['etoile',30,1],['etoiles',12,1],['comete',1,1]]},
 {f:[['riv',103.5]],o:[['portailE',1,1.2],['planeteB',2,1],['etoileJ',20,1],['etoile',20,1],['etoiles',12,1]]},
 {f:[],o:[['etoile',24,1],['etoiles',10,1],['planeteR',1,1]]}],
 som:{ciel:['#020210','#2a1660'],sol:['#c48bff','#ffd6f5'],mer:'#09081f',nu:['#3b2a7a','#2a1d5e','#4a2a80','#241a52'],are:['#040312','#0d0b2a','#1a1648'],pic:()=>G(0,-8,.8,S.planete('#8b55d6','#c48bff','#ffd6f5')),v:['#4a3a90','#2a225e'],ombre:'#2a2470',
  decor:(Y,a)=>G(chemin(FIN).x,Y(a+52),1.5,S.portailE()),voile:false}};
Route.M.push(nuages,nuit,espace);
}

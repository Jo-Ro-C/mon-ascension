/* La route : une montagne vue de dessus, de la prairie (jour 0) au sommet (jour 120).
   Une zone fait dix jours. B : les quatre décors, trois zones chacun. ZONES : ce qu'on pose dans chaque zone.
   Une position se donne en jours (j) ou en altitude (a, en px depuis le bas). Lumière à gauche, ombre à droite. */
window.vRoute='4.8';
const Route=(()=>{
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`,E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const S={
 eglise:()=>P('M-4,0V-24L12,-36L28,-24V0Z','#ffeeda')+P('M12,0V-36L28,-24V0Z','#000','opacity=".13"')+P('M-8,-22L12,-40L32,-22L28,-18L12,-33L-4,-18Z','#4a5a8f')+P('M-22,0V-48H-4V0Z','#fff6ea')+P('M-11,0V-48h7V0Z','#000','opacity=".12"')+P('M-25,-47L-13,-78L-1,-47Z','#4a5a8f')+P('M-13,-78L-1,-47H-13Z','#000','opacity=".2"')+C(-13,-38,5,'#ffc52e')+P('M8,0v-11a4,4 0 0 1 8,0V0Z','#7a4a3a'),
 moulin:()=>P('M-12,0L-8,-42H8L12,0Z','#fff0dc')+P('M2,0V-42H8L12,0Z','#000','opacity=".14"')+P('M-11,-40L0,-56L11,-40Z','#cf3519')+P('M-4,0v-10a4,4 0 0 1 8,0V0Z','#7a4a3a')+G(0,-42,1,L('M-19,-19L19,19M-19,19L19,-19','#7a4a3a',2)+P('M-19,-19L-8,-13L-4,-4L-13,-8ZM19,19L8,13L4,4L13,8ZM19,-19L13,-8L4,-4L8,-13ZM-19,19L-13,8L-4,4L-8,13Z','#fff')+C(0,0,2.4,'#7a4a3a')),
 mouton:()=>L('M-5,-3v4M5,-3v4','#3b2a35',2.2)+C(-5,-8,5.5,'#fff')+C(0,-10,6,'#fff')+C(5,-8,5.5,'#f1e4ea')+E(10.5,-10,3.6,4.4,'#3b2a35')+C(11.6,-11,.9,'#fff'),
 foin:()=>P('M-12,0V-6A9,9 0 0 1 6,-6V0Z','#f0b63a')+C(6,-8,8,'#ffd166')+L('M6,-8m-4,0a4,4 0 1 1 4,4','#d49a22',1.6),
 barriere:(c='#fff0dc')=>L('M-18,0V-12M-6,0V-12M6,0V-12M18,0V-12M-21,-9H21M-21,-4H21',c,2.6),
 cerf:()=>L('M-9,-12V0M-5,-12V0M6,-12V0M10,-12V0','#8a5230',2.6)+P('M-13,-22C-6,-26 6,-25 12,-22C14,-16 12,-11 8,-11H-9C-13,-12 -15,-17 -13,-22Z','#b06a3c')+P('M8,-20L14,-36L20,-36L17,-20Z','#b06a3c')+P('M13,-40L24,-37L23,-33L14,-33Z','#b06a3c')+L('M15,-39C12,-46 8,-47 8,-53M11,-46L5,-47M17,-40C20,-46 23,-48 22,-54M20,-47L26,-49','#6b4230',2)+C(18,-37,1.1,'#2a1230')+C(-13,-20,2.4,'#fff'),
 champi:()=>P('M-5,0C-3,-8 -4,-14 -5,-18H5C4,-14 3,-8 6,0Z','#fff0dc')+P('M-19,-16C-18,-34 18,-34 19,-16C10,-12 -10,-12 -19,-16Z','#e2452c')+P('M4,-29.6C14,-28 19,-22 19,-16C14,-14 8,-13 4,-13Z','#000','opacity=".15"')+C(-8,-22,3.3,'#fff')+C(4,-25,2.8,'#fff')+C(11,-18,2.2,'#fff'),
 renard:()=>P('M-18,-1C-28,-4 -26,-16 -17,-15C-19,-10 -14,-7 -9,-6Z','#e8743a')+P('M-25,-9C-26,-14 -22,-17 -17,-15C-19,-12 -20,-10 -25,-9Z','#fff')+P('M-10,0C-12,-12 4,-16 8,-10L9,0Z','#e8743a')+P('M3,-12L2,-24L8,-19H12L18,-24L17,-12L10,-5Z','#f08a4b')+P('M6,-10L10,-5L14,-10L10,-12Z','#fff')+C(7.4,-14,1.1,'#2a1230')+C(12.6,-14,1.1,'#2a1230')+C(10,-6,1.3,'#2a1230'),
 chalet:()=>P('M-24,0V-12H24V0Z','#e9dcc9')+P('M-24,-12V-26L0,-42L24,-26V-12Z','#a05f32')+P('M4,0V-40L24,-26V0Z','#000','opacity=".13"')+P('M-32,-20L0,-46L32,-20L27,-15L0,-37L-27,-15Z','#6b3c1f')+L('M-25,-13H25','#6b3c1f',3)+P('M-16,-23h8v8h-8zM8,-23h8v8H8z','#ffe08a')+P('M-5,0v-10H5V0Z','#6b3c1f')+[-16,-12,-8,8,12,16].map(x=>C(x,-12,2.2,'#e2452c')).join('')+L('M-9,-33H9','#ffe08a',2),
 vache:()=>L('M-12,-9V0M-7,-9V0M7,-9V0M12,-9V0','#4a2d20',3)+P('M-16,-22C-8,-25 8,-25 15,-22C18,-15 16,-8 12,-8H-12C-17,-9 -18,-16 -16,-22Z','#fff6ea')+P('M-10,-23.6C-4,-25 1,-24 0,-18C-3,-14 -10,-15 -10,-23.6ZM6,-8C4,-14 10,-17 15.6,-14C15.5,-10 14,-8 12,-8Z','#8a4f2d')+P('M14,-28H25L26,-17C24,-13 17,-13 15,-17Z','#8a4f2d')+P('M16,-17H26C26,-12 16,-12 16,-17Z','#f4bf95')+L('M14,-28L10,-30M25,-28L29,-30','#fff0dc',2.2)+C(18,-23,1.2,'#1c0d22')+C(23,-23,1.2,'#1c0d22')+P('M13,-13h6l1,6h-8z','#ffc52e')+L('M-16,-20C-21,-17 -20,-12 -21,-8','#8a4f2d',1.8),
 fleurs:()=>[[-14,'#fff'],[-7,'#e2452c'],[0,'#7d53c9'],[7,'#fff'],[14,'#e2452c']].map(([x,c],i)=>L(`M${x},0V-${8+i%2*5}`,'#4d7a2c',1.6)+G(x,-(9+i%2*5),1,C(-2.6,0,2.4,c)+C(2.6,0,2.4,c)+C(0,-2.6,2.4,c)+C(0,2.6,2.4,c)+C(0,0,1.7,'#ffc52e'))).join(''),
 cristaux:()=>P('M-22,0L-16,-30L-9,-34L-4,0Z','#a9dbf5')+P('M-9,-34L-4,0H-12Z','#6fb3dd')+P('M-6,0L0,-56L9,-62L14,0Z','#d8f1ff')+P('M9,-62L14,0H3Z','#86c3e8')+P('M10,0L17,-28L24,-24L26,0Z','#a9dbf5')+P('M24,-24L26,0H18Z','#6fb3dd')+L('M1,-46L3,-12','#fff',1.6),
 igloo:()=>P('M-27,0C-27,-36 21,-36 21,0Z','#f4fbff')+P('M2,-27C16,-25 21,-12 21,0H8C10,-10 8,-20 2,-27Z','#b5d7ee')+L('M-25,-10H20M-19,-19H13M-12,-19V-10M4,-19V-10M-4,-27V-19','#a5cbe6',1.4)+P('M6,0V-9C6,-21 30,-21 30,-9V0Z','#dcf0fb')+P('M12,0V-7C12,-15 25,-15 25,-7V0Z','#27466e'),
 bonhomme:()=>C(0,-11,12,'#fff')+P('M4,-22.3A12,12 0 0 1 4,.3A17,17 0 0 0 4,-22.3Z','#b5d7ee')+C(0,-29,8.5,'#fff')+P('M-8,-24C-3,-20 4,-20 8,-24L9,-20C3,-16 -4,-16 -9,-20Z','#e2452c')+P('M5,-19l6,9l-5,1l-4,-9z','#cf3519')+P('M-7,-36H7V-45H-7ZM-11,-36H11V-33.5H-11Z','#2a1230')+P('M0,-29L10,-27L0,-26Z','#ff8a3c')+C(-3,-31,1.1,'#2a1230')+C(3,-31,1.1,'#2a1230')+L('M-11,-15L-20,-22M11,-15L20,-21','#6b4230',2),
 cairn:()=>E(0,-4,14,5,'#8f8a8c')+E(1,-12,10.5,4.6,'#a8a29f')+E(-1,-19.5,8,4,'#8a8487')+E(1,-26,5.4,3.4,'#a8a29f')+E(0,-31.5,3.2,2.6,'#c9c3bd'),
 bouquetin:()=>L('M-9,-11V0M-5,-11V0M6,-11V0M10,-11V0','#4a2a3a',2.8)+P('M-14,-21C-6,-25 6,-25 12,-21C14,-14 12,-9 8,-9H-9C-14,-10 -16,-16 -14,-21Z','#8f5a4a')+P('M7,-19L12,-32L22,-29L21,-24L16,-22L13,-12Z','#8f5a4a')+L('M14,-32C12,-46 3,-50 -5,-46M17,-31C17,-45 10,-52 1,-51','#3b1c30',3)+C(17,-28.5,1.1,'#fff')+P('M18,-23L17,-17L20,-22Z','#4a2a3a'),
 refuge:()=>P('M-21,0V-20H21V0Z','#d7dbe6')+P('M3,0V-20H21V0Z','#000','opacity=".16"')+P('M-25,-19L-14,-36H14L25,-19Z','#cf3519')+P('M2,-36H14L25,-19H2Z','#000','opacity=".2"')+P('M-5,0v-13h10V0Z','#3b143a')+P('M-17,-15h8v7h-8zM10,-15h7v7h-7z','#ffd98a')+L('M14,-36V-50','#fff',1.8)+P('M14,-50L24,-47L14,-43Z','#ffc52e'),
 aigle:()=>P('M0,0C-8,-12 -22,-15 -34,-8C-26,-9 -22,-6 -20,-3C-14,-5 -8,-1 -4,5L0,12L4,5C8,-1 14,-5 20,-3C22,-6 26,-9 34,-8C22,-15 8,-12 0,0Z','#6b4226')+P('M-2.6,-1L0,-7L2.6,-1L0,4Z','#fff')+P('M-1,-6L0,-9L1.4,-6Z','#ffc52e'),
 fanions:()=>L('M-34,-40C-14,-26 14,-26 34,-44','#fff',1.4)+['#2462c7','#fff','#e2452c','#15a06d','#ffc52e','#2462c7'].map((c,i)=>{const x=-27+i*11,y=-36+[0,5,7,7,4,-1][i];return P(`M${x-4},${y}h8l-1,10l-3,-3l-3,3z`,c)}).join('')+L('M-34,0V-41M34,0V-45','#4a2a3a',2.4),
 nuage:(f='#fff',o='#d5e4fb')=>P('M-34,0C-46,0 -46,-16 -34,-17C-32,-32 -12,-34 -6,-24C2,-36 22,-32 23,-19C36,-21 40,-2 28,0Z',f)+P('M-34,0C-42,0 -44,-7 -41,-11C-30,-4 14,-4 35,-10C36,-5 33,0 28,0Z',o),
 hibou:()=>L('M-20,0H20','#4a3450',4)+P('M-9,-1C-12,-20 -8,-27 0,-27C8,-27 12,-20 9,-1Z','#8d7bb8')+P('M-8,-25L-9,-32L-2,-27ZM8,-25L9,-32L2,-27Z','#8d7bb8')+E(0,-8,5.5,7,'#d9cdf2')+C(-4,-19,4.4,'#fff')+C(4,-19,4.4,'#fff')+C(-3.6,-19,2,'#18234a')+C(3.6,-19,2,'#18234a')+P('M-1.6,-16H1.6L0,-12.5Z','#ffc52e'),
 feu:()=>C(0,-9,19,'#ffb03a','opacity=".25"')+L('M-10,0L10,-4M10,0L-10,-4','#6b4230',4)+P('M0,-27C2,-19 10,-16 7,-7C5,-2 -5,-2 -7,-7C-9,-13 -3,-15 0,-27Z','#ff6a1a')+P('M0,-17C1,-12 5,-10 3.4,-6C2,-3 -2,-3 -3.4,-6C-4,-10 -1,-11 0,-17Z','#ffd23f'),
 drapeau:()=>L('M0,0V-40','#fff',2.6)+P('M1,-40C10,-44 18,-35 28,-40V-24C18,-19 10,-28 1,-24Z','#e2452c')+P('M16,-38.6C20,-38 24,-38.4 28,-40V-24C24,-22 20,-22 16,-23.4Z','#000','opacity=".16"'),
 tente:()=>P('M-26,0L-4,-32L30,0Z','#ffc52e')+P('M-4,-32L30,0H6Z','#e09a1c')+P('M-14,0L-5,-26L4,0Z','#2a1230')+L('M-4,-32L-4,-38','#6b4230',2)+P('M-4,-38L7,-35L-4,-31Z','#cf3519'),
 /* maison vue d'en haut : un grand toit, une façade basse. t : toit, m : mur, n : neige */
 toit:(t,m,n,l=20)=>P(`M${-l+3},0V-14H${l-3}V0Z`,m)+P(`M4,0V-14H${l-3}V0Z`,'#000','opacity=".12"')+P('M-5,0v-10H4V0Z','#6b3c2a')+P(`M${-l+6},-10h6v6h-6zM${l-12},-10h6v6h-6z`,'#ffd166')+P(`M${-l-3},-11L${-l+2},-31H${l-2}L${l+3},-11Z`,t)+P(`M${-l+2},-31L${-l+6},-38H${l-6}L${l-2},-31Z`,mix(t,'#ffffff',.28))+P(`M6,-11V-31H${l-2}L${l+3},-11Z`,'#000','opacity=".13"')+L(`M${-l-1},-17.5H${l+1}M${-l+1},-24H${l-1}`,'#000',1,'opacity=".16"')+P('M8,-30V-42h7v12z',mix(m,'#5a3a2c',.45))+(n?P(`M${-l-3},-12L${-l+2},-31L${-l+6},-38H${l-6}L${l-2},-31L${l+2},-14C${l-6},-20 ${l-10},-15 8,-20C0,-25 -6,-17 ${-l+6},-19Z`,n):''),
 arbre:(a='#5fa84e',b='#3f8440',c='#8fcb6a')=>P('M-2.5,0V-8H2.5V0Z','#6b4230')+C(0,-16,15,b)+C(-2,-19,12.5,a)+C(-5,-23,6.5,c)+C(5,-16,2,c)+C(-8,-13,1.8,c),
 sapin:(a='#2f8058',b='#1d5c45',n)=>P('M-2.5,1V-6H2.5V1Z','#5a3a2c')+[[17,-5,-30],[13.5,-17,-40],[9.5,-29,-50]].map(([w,y,h])=>P(`M0,${h}L${w},${y}Q0,${y+8} ${-w},${y}Z`,a)+P(`M0,${h}L${w},${y}Q${w*.5},${y+4} 1,${y+4}Z`,b)+(n?P(`M0,${h}L${w*.62},${y-10}Q${w*.3},${y-7} ${w*.12},${y-11}Q${-w*.2},${y-5} ${-w*.62},${y-10}Z`,n):'')).join(''),
 rocher:(a='#b5a08d',b='#85705f',n)=>P('M-17,0L-15,-11L-6,-20L8,-17L17,-7L15,1L-3,4Z',b)+P('M-15,-11L-6,-20L8,-17L3,-8L-8,-5Z',n||mix(a,'#ffffff',.3))+P('M-17,0L-15,-11L-8,-5L-3,4Z',a),
 piton:(a='#a98d78',b='#735b50',n)=>P('M-34,0L-22,-30L-14,-27L-2,-62L10,-38L17,-42L36,0Q4,9 -34,0Z',a)+P('M-2,-62L10,-38L17,-42L36,0Q20,5 4,5L8,-20L-1,-36Z',b)+P('M-22,-30L-14,-27L-12,-12L-20,-16Z',b,'opacity=".45"')+(n?P('M-2,-62L10,-38L5,-41L2,-32L-3,-40L-9,-34L-11,-37ZM-22,-30L-14,-27L-17,-20L-21,-24L-26,-20ZM17,-42L25,-25L19,-29L14,-26L12,-39Z',n):''),
 touffe:(c='#5f9e45')=>L('M-6,0l-3,-7M0,0V-10M6,0l3,-7',c,2.6),
 souche:()=>P('M-9,0V-9H9V0Q0,4 -9,0Z','#7c4f33')+E(0,-9,9,4.4,'#e3bd8c')+E(0,-9,5,2.4,'none','stroke="#a9794e" stroke-width="1.4"'),
 champ:(a='#f2cf63',b='#dcb045')=>P('M-40,0L-28,-38H42L34,2Z',a)+[0,1,2,3,4,5].map(i=>P(`M${-34+i*12},0L${-23+i*11.5},-38h5.6L${-28.5+i*12.2},.4Z`,b)).join(''),
 lac:(a='#57b6dd',b='#8ad3ee',c='#e9d9a4')=>P('M-52,-14C-56,-34 -20,-40 4,-37C34,-42 58,-28 52,-13C46,6 14,1 -6,4C-30,8 -50,2 -52,-14Z',c)+P('M-46,-15C-48,-30 -18,-34 4,-31C30,-36 50,-26 46,-14C40,0 12,-4 -6,-2C-28,2 -44,-2 -46,-15Z',a)+P('M-38,-19C-36,-28 -14,-30 2,-27C-10,-24 -22,-24 -38,-19Z',b)+L('M8,-14h16M-18,-10h12M18,-21h10','#fff',2,'opacity=".7"'),
 congere:()=>P('M-31,-5C-27,-13 -15,-10 -6,-14C6,-19 23,-14 31,-7C35,0 17,4 7,2C-5,7 -36,5 -31,-5Z','#bccbdc')+P('M-30,-6C-27,-13 -15,-10 -6,-14C6,-19 23,-14 30,-8C33,-4 17,0 7,-2C-5,3 -34,1 -30,-6Z','#eef4fa'),
 sommet:()=>S.piton('#b7c6d8','#7f95b3','#fff')+G(-2,-60,.8,S.drapeau())
};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));function mix(a,b,k){a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')}
const V={sapinN:()=>S.sapin('#4d8f86','#336b6c','#fff'),sapinJ:()=>S.sapin('#4a9a5c','#2f7a4b'),arbreF:()=>S.arbre('#3f8f4e','#2c6b3f','#6fb35c'),maisonB:()=>S.toit('#4a6fa8','#fff3e0'),maison:()=>S.toit('#d2472c','#fff3e0'),ferme:()=>S.toit('#a8552f','#f6dfba',0,27),cabane:()=>S.toit('#5a4636','#b5794a'),abri:()=>S.toit('#cf3519','#d7dbe6',0,23),chaletN:()=>S.toit('#8a4f2d','#c48a55','#fff',23),rocherN:()=>S.rocher('#a9b9cc','#7389a6','#fff'),rocherM:()=>S.rocher('#93a08a','#66755f'),pitonN:()=>S.piton('#a9bace','#7187a6','#fff'),pitonP:()=>S.piton('#a8948a','#715f5f','#f7fbff'),lavande:()=>S.champ('#a98bd6','#8b6cc0'),pre:()=>S.champ('#a9d35e','#8dbf4a'),lacG:()=>S.lac('#a9d8f0','#d9f1fc','#ffffff'),lacA:()=>S.lac('#3fa7b8','#7fd0d6','#cfc8bd')};
V.touffeF=()=>S.touffe('#7cc06a');V.mystere=()=>'<text y="0" font-family="Lilita One,Impact,sans-serif" font-size="50" text-anchor="middle" fill="#fff">?</text>';V.voile=()=>voileSol();
const sp=n=>(V[n]||S[n])();

/* ---- le chemin ---- */
const FIN=120,PAS=150,ZH=PAS*10,HS=560,HT=FIN*PAS+HS,SOM=60+FIN*PAS,lisse=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const chemin=j=>{const k=1-lisse((j-110)/10);return{x:200+k*(90*Math.sin(2*Math.PI*j/3.3)+18*Math.sin(2*Math.PI*j/7.7+1)),a:60+j*PAS}};
const FN=40,CUM=[0];for(let i=1;i<=FIN*FN;i++){const a=chemin((i-1)/FN),b=chemin(i/FN);CUM[i]=CUM[i-1]+Math.hypot(b.x-a.x,b.a-a.a)}
const long=j=>{const u=Math.max(0,Math.min(FIN*FN-.001,j*FN)),i=Math.floor(u);return CUM[i]+(CUM[i+1]-CUM[i])*(u-i)};

/* ---- les décors ---- s : sol aux jours 0, 10, 20, 30 ; c, d : taches claires et foncées ; ch, bo : chemin et bord ; fa : falaises ; le : leur rebord */
const B=[
 {n:'Prairie',s:['#a9dc72','#9dd46a','#8fca63','#80bd5c'],c:'#c3ea8b',d:'#7fbd57',ch:'#f6e3b4',bo:'#c79f5f',fa:'#b98a55',le:'#c6ec8e'},
 {n:'Forêt',s:['#5aa35a','#4b9355','#468a55','#5c9059'],c:'#74b566',d:'#3a7c4b',ch:'#e6c796',bo:'#86643d',fa:'#6f6a58',le:'#86c46f'},
 {n:'Rochers',s:['#a8b46a','#c0ab77','#c4a98a','#c3b9b4'],c:'#ddcb9c',d:'#a08a68',ch:'#f7ead2',bo:'#86694f',fa:'#8a6650',le:'#ecd9ae'},
 {n:'Neiges',s:['#dfeaf5','#e6f0f9','#edf5fc','#f8fcff'],c:'#ffffff',d:'#c6d9ea',ch:'#c9d8e8',bo:'#8aa5c2',fa:'#7f9cbd',le:'#ffffff'}];
/* f : rivière, crevasse ou falaise (jour où le chemin la franchit, hauteur) ; o : ce qu'on pose [quoi, combien, taille] */
const ZONES=[
 {f:[['riv',5.5]],o:[['champ',2,1],['lavande',1,1],['eglise',1,.8],['maison',3,.9],['maisonB',2,.9],['moulin',1,1],['arbre',9,1],['foin',2,1],['mouton',4,.95],['barriere',2,.9],['fleurs',9,.8],['touffe',16,.9]]},
 {f:[['fal',12.5,24],['riv',17.5]],o:[['lac',1,1],['champ',1,1],['pre',2,1],['ferme',2,.95],['moulin',1,1],['arbre',15,1],['vache',3,.9],['foin',3,1],['mouton',3,.95],['barriere',2,.9],['fleurs',9,.8],['touffe',16,.9]]},
 {f:[['riv',23.5],['fal',27.5,32]],o:[['pre',1,1],['ferme',1,.9],['arbre',16,1],['sapinJ',9,.95],['vache',4,.9],['rocherM',4,.9],['fleurs',10,.8],['touffe',16,.9]]},
 {f:[['fal',30.58,62],['riv',35.5]],o:[['cabane',1,1],['sapin',34,1.05],['arbreF',10,1],['cerf',2,.8],['champi',3,.6],['souche',4,.9],['rocherM',4,.9],['touffeF',12,.8]]},
 {f:[['fal',44.5,40]],o:[['lac',1,1],['cabane',1,1],['sapin',44,1.1],['arbreF',5,1],['renard',2,.8],['cerf',1,.8],['feu',1,.7],['champi',4,.6],['souche',4,.9],['touffeF',10,.8]]},
 {f:[['riv',52.5],['fal',56.5,46]],o:[['cabane',1,.95],['sapin',36,1.1],['rocherM',9,1],['cerf',2,.8],['renard',1,.8],['souche',5,.9],['champi',2,.6],['touffeF',10,.8]]},
 {f:[['fal',60.58,70],['riv',66.5]],o:[['piton',4,1.3],['abri',1,.95],['sapinJ',12,.9],['rocher',12,1],['bouquetin',3,.8],['cairn',2,.8],['fleurs',5,.75],['touffe',18,.8]],v:1},
 {f:[['fal',73.5,50],['fal',77.5,42]],o:[['lacA',1,1],['piton',8,1.4],['rocher',18,1],['bouquetin',3,.8],['cairn',3,.8],['fleurs',3,.7],['touffe',12,.8]],v:2},
 {f:[['riv',82.5],['fal',86.5,56]],o:[['pitonP',9,1.4],['abri',1,.95],['congere',14,1.1],['rocher',14,1],['bouquetin',2,.8],['cairn',2,.8],['fanions',1,.7]],v:2},
 {f:[['fal',90.58,74],['cre',95.5]],o:[['chaletN',1,.95],['igloo',1,.8],['pitonN',4,1.3],['sapinN',20,1],['bonhomme',1,.8],['rocherN',9,1]],v:1},
 {f:[['cre',102.5],['fal',106.5,60]],o:[['lacG',1,1],['pitonN',8,1.5],['igloo',1,.8],['cristaux',3,.7],['sapinN',4,.9],['rocherN',12,1]],v:2},
 {f:[['cre',111.5]],o:[['pitonN',6,1.4],['cristaux',3,.7],['rocherN',12,.9],['fanions',1,.7]]}];
const TAILLE={lac:[54,42],lacA:[54,42],lacG:[54,42],champ:[42,40],lavande:[42,40],pre:[42,40],ferme:[31,42],chaletN:[27,42],abri:[27,42],maison:[24,42],maisonB:[24,42],cabane:[24,42],eglise:[30,78],moulin:[22,66],arbre:[15,32],arbreF:[15,32],sapin:[15,50],sapinJ:[15,50],sapinN:[15,50],piton:[35,62],pitonP:[35,62],pitonN:[35,62],rocher:[17,21],rocherM:[17,21],rocherN:[17,21],congere:[31,22],igloo:[29,28],cerf:[20,54],fleurs:[18,20],touffe:[9,11],touffeF:[9,11],souche:[10,14],vache:[24,32],mouton:[14,18],foin:[15,18],barriere:[22,14],fanions:[36,50],cristaux:[24,62],bonhomme:[20,46],bouquetin:[20,50],renard:[26,26],feu:[12,28],champi:[19,32],cairn:[14,34]},PLAT={test:n=>TAILLE[n][2]||/^(lac|champ|lavande|pre$|congere|touffe|fleurs)/.test(n)};
const ARBRE=/^(sapin|arbre|geant|palmier|bambou)/;
const hasard=g=>()=>{g=g+0x6d2b79f5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function tache(x,y,rx,ry,h,f,o=''){const p=[];for(let n=0;n<9;n++){const t=n/9*2*Math.PI,r=.72+h()*.4;p.push([x+Math.cos(t)*rx*r,y+Math.sin(t)*ry*r])}const m=(a,b)=>`${((a[0]+b[0])/2).toFixed(0)},${((a[1]+b[1])/2).toFixed(0)}`;return P('M'+m(p[8],p[0])+p.map((q,n)=>`Q${q[0].toFixed(0)},${q[1].toFixed(0)} ${m(q,p[(n+1)%9])}`).join('')+'Z',f,o)}
/* une ligne qui traverse la montagne et coupe le chemin au jour j ; elle penche à l'opposé du chemin pour ne le couper qu'une fois */
function ligne(j){const q=chemin(j),p=Math.max(-1,Math.min(1,(chemin(j-.1).x-chemin(j+.1).x)/22));return{q,f:x=>{const d=x-q.x;return q.a+p*52*Math.tanh(d/100)+9*Math.sin(d/39)+4*Math.sin(d/17)}}}
/* la fin de la montée est une arête : demi-largeur du sol à l'altitude a */
const ARE=16950,demi=a=>a<ARE?9999:a<=SOM?64+620*(1-(a-ARE)/(SOM-ARE))**1.9:64*Math.sqrt(Math.max(0,1-((a-SOM)/78)**2));
const pts=l=>l.map(([x,y])=>`${x.toFixed(1)},${y.toFixed(1)}`).join('L');

function falaise(b,Y,j,H,h,X0,X1){
  const{q,f}=ligne(j),ht=x=>H*lisse((Math.abs(x-q.x)-19)/62)*(.86+.14*Math.sin(x/23)),xs=[];for(let x=X0;x<=X1;x+=8)xs.push(x);
  const haut=xs.map(x=>[x,Y(f(x))]),bas=xs.map(x=>[x,Y(f(x)-ht(x))]).reverse(),omb=xs.map(x=>[x+4,Y(f(x)-ht(x)*1.22)]).reverse();
  let o=P('M'+pts([...haut,...omb])+'Z','#1c2a30','opacity=".2"')+P('M'+pts([...haut,...bas])+'Z',b.fa),n=0;
  for(let x=X0;x<X1;n++){const w=13+h()*20,m=x+w*.55,A=x=>Y(f(x)),D=x=>Y(f(x)-ht(x));if(ht(x)>7||ht(x+w)>7)o+=P(`M${x.toFixed(1)},${A(x).toFixed(1)}L${m.toFixed(1)},${A(m).toFixed(1)}L${(m-3).toFixed(1)},${D(m-3).toFixed(1)}L${x.toFixed(1)},${D(x).toFixed(1)}Z`,'#fff',`opacity="${(.12+h()*.12).toFixed(2)}"`)+P(`M${m.toFixed(1)},${A(m).toFixed(1)}L${(x+w).toFixed(1)},${A(x+w).toFixed(1)}L${(x+w).toFixed(1)},${D(x+w).toFixed(1)}L${(m-3).toFixed(1)},${D(m-3).toFixed(1)}Z`,'#1c1430',`opacity="${(.08+h()*.12).toFixed(2)}"`);x+=w}
  return o+L('M'+pts(haut.filter(([x])=>ht(x)>3&&x<q.x)),b.le,6)+L('M'+pts(haut.filter(([x])=>ht(x)>3&&x>q.x)),b.le,6);
}
/* une chute (eau ou lave) qui tombe d'une falaise, à dx du chemin */
function chute(b,Y,j,H,dx,lave){
  const{q,f}=ligne(j),x=q.x+dx,h=Y(f(x)-H*lisse((Math.abs(dx)-19)/62)*(.86+.14*Math.sin(x/23))),y=Y(f(x)),[a,c,d]=lave?['#ff7a1f','#ffd23f','#b3281d']:[(b.eau||['','#4fb3de'])[1],'#ffffff',(b.eau||['','','#2f8fc0'])[2]];
  return E(x,h+10,44,15,lave?'#2b1a22':mix(b.d,'#e8d49a',.4))+E(x,h+9,38,11.5,a)+E(x,y-5,24,8,a)+P(`M${x-17},${y-5}C${x-15},${y+12} ${x-19},${h-10} ${x-21},${h+8}H${x+21}C${x+19},${h-10} ${x+15},${y+12} ${x+17},${y-5}Z`,a)+P(`M${x+7},${y-5}C${x+6},${y+12} ${x+9},${h-10} ${x+10},${h+8}H${x+21}C${x+19},${h-10} ${x+15},${y+12} ${x+17},${y-5}Z`,d,'opacity=".5"')+L(`M${x-10},${y+3}V${h-2}M${x-2},${y+9}V${h+3}M${x+6},${y+2}V${h-6}`,c,2.6,'opacity=".8"')+(lave?E(x,h+10,26,5,c,'opacity=".7"'):[-20,-9,3,14].map((u,n)=>C(x+u,h+8+n%2*3,7-n%2,'#fff','opacity=".85"')).join(''));
}
function riviere(b,Y,j,X0,X1,gel,lave){
  const{q,f}=ligne(j),l=x=>gel?13+5*Math.sin(x/21)+3*Math.sin(x/8):16+3*Math.sin(x/30),xs=[];for(let x=X0;x<=X1;x+=gel?9:12)xs.push(x);
  const pl=(u,v,d=0)=>'M'+pts([...xs.map(x=>[x,Y(f(x)+l(x)*u)+d]),...xs.map(x=>[x,Y(f(x)-l(x)*v)+d]).reverse()])+'Z',n=chemin(j+.04),p=chemin(j-.04),an=Math.atan2(p.a-n.a,n.x-p.x)*180/Math.PI;
  const g=b.gou||['#ffffff','#7fb6dc','#3b78ad','#1f4f82'],e=lave?['#2b1a22','#ff7a1f','#c93a1c']:b.eau||[b.n==='Rochers'?'#8b8480':mix(b.d,'#e8d49a',.45),'#4fb3de','#2f8fc0'],t=b.pont||['#b57a45','#7c4a2a','#6b3c1f','#8a5230'];
  let o=gel?P(pl(1.35,1.35),g[0])+P(pl(1,1),g[1])+P(pl(.45,1),g[2])+P(pl(-.25,1),g[3]):P(pl(1.4,1.35),e[0])+P(pl(1,1),e[1])+P(pl(1,-.55),e[2],'opacity=".55"')+(lave?P(pl(.35,.2),'#ffc52e','opacity=".85"'):'');
  if(!gel)for(let x=X0+20,k=0;x<X1-30;x+=46,k++)o+=L(`M${x},${(Y(f(x))+(k%3-1)*5+2).toFixed(1)}q7,-4 13,0t13,0`,lave?'#fff3b0':'#fff',2,'opacity=".65"');
  return{sol:o,pont:`<g transform="translate(${q.x.toFixed(1)} ${Y(q.a).toFixed(1)}) rotate(${an.toFixed(1)})">`+P('M-37,-13H39V21H-35Z','#1c2a30','opacity=".25"')+P('M-38,-17H38V17H-38Z',t[0])+[-32,-24,-16,-8,0,8,16,24,32].map(x=>L(`M${x},-16V16`,t[1],1.6)).join('')+L('M-40,-17H40M-40,17H40',t[2],5)+[-38,0,38].map(x=>C(x,-17,4,t[3])+C(x,17,4,t[3])).join('')+'</g>'};
}
/* nuage vu d'en haut, avec son ombre sur le sol */
const brume=(x,y,s,o=1,omb=1,n=['#ffffff','#dbe7f7'])=>(omb?G(x+26,y+64,s,`<g opacity=".13">${S.nuage('#1c2a40','#1c2a40')}</g>`):'')+G(x,y,s,`<g opacity="${o}">${S.nuage(n[0],n[1])}</g>`);
function mer(y0,y1,h,X0,X1,g,n){let o='';for(let y=y0;y<y1;y+=g)for(let x=X0+h()*80;x<X1;x+=95+h()*70)o+=G(x.toFixed(0),(y+h()*g*.7).toFixed(0),(1.1+h()*.9).toFixed(2),S.nuage(n[0],n[1+Math.floor(h()*3)]));return o}
function sol(Y,A,B_,dx,dy){const g=[],d=[];for(let a=A;a<=B_;a+=10){const w=demi(a);if(w>0||a>SOM){const n=a>SOM?0:7*Math.sin(a/19)+5*Math.sin(a/7.3),v=Math.min(w,1400);g.push([200-v-dx-n,Y(a)+dy]);d.push([200+v+dx+n*.8,Y(a)+dy])}}return'M'+pts([...g,...d.reverse()])+'Z'}

/* les montagnes, l'une après l'autre ; celles d'après sont dans montagnes.js.
   som : ciel (haut, horizon), sol (astre, halo), mer, nu (nuage et ses ombres), are (flancs), pic (sommets au loin), v (nuages sur la montagne), ombre (silhouette de la montagne suivante) */
const M=[{nom:'La montagne enneigée',court:'Neige',B,Z:ZONES,meteo:['neige',j=>(j-78)/30],som:{ciel:['#3f8fd8','#d5ecfb'],sol:['#ffe27a','#fff3b8'],mer:'#b5d2ef',nu:['#ffffff','#cfe0f5','#dbe8f8','#c6d9f0'],are:['#5f7ea6','#84a1c4','#b4cbe2'],pic:()=>S.piton('#9db9d8','#7c9cc4','#fff'),v:['#ffffff','#dbe7f7'],ombre:'#8fb4dc'}}];
/* au-delà de la dernière montagne (l'espace), elle recommence sans fin : à chaque galaxie, ses couleurs tournent d'un cran */
const tourne=(x,d)=>{let[r,g,b]=hex(x).map(v=>v/255);const M_=Math.max(r,g,b),m_=Math.min(r,g,b),l=(M_+m_)/2,c=M_-m_;let h=0,s=0;if(c){s=c/(1-Math.abs(2*l-1));h=M_===r?((g-b)/c)%6:M_===g?(b-r)/c+2:(r-g)/c+4;h*=60}h=(h+d+360)%360;
  const C_=(1-Math.abs(2*l-1))*s,X=C_*(1-Math.abs(h/60%2-1)),o=l-C_/2,[a,e,f]=h<60?[C_,X,0]:h<120?[X,C_,0]:h<180?[0,C_,X]:h<240?[0,X,C_]:h<300?[X,0,C_]:[C_,0,X];return'#'+[a,e,f].map(v=>Math.round((v+o)*255).toString(16).padStart(2,'0')).join('')};
const VARI=new Map();
function mont(m){
  if(M[m])return M[m];let v=VARI.get(m);if(v)return v;const b=M[M.length-1],c=m-M.length+1,t=tourne('#ff6ad5',c*67);
  const f=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x)?mix(tourne(x,c*67),t,.12):Array.isArray(x)?x.map(f):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,y])=>[k,typeof y==='function'?y:f(y)])):x;
  v={...b,titre:'Nouvelle galaxie',nom:`${b.nom} · galaxie ${c+1}`,B:b.B.map(f),som:f(b.som)};VARI.set(m,v);return v;
}
/* la voile du parapente, posée au sol en attendant l'envol */
/* TOILE : couleurs de la voile posée, pour chaque voile de la boutique (côtés, milieu, centre) ; TRACE : le trait derrière le grimpeur */
const TOILE=[['#cf3519','#ffc52e','#fff'],['#e0324a','#ffc52e','#2f8fe0'],['#1f2a6b','#3f51c0','#ffe36a'],['#2a1230','#e2452c','#ffc52e'],['#e2452c','#ffe9c9','#2f8fe0'],['#c98a0a','#ffd84a','#fff6c9']];
const voileSol=(n=0)=>{const[a,b,c]=TOILE[n];return'<g class="voile-sol">'+P('M-46,8C-50,-14 -22,-26 0,-26C22,-26 50,-14 46,8C32,-4 -32,-4 -46,8Z',a)+P('M-29,-1C-32,-14 -24,-21 -17,-24C-12,-14 -13,-6 -15,-2.5ZM29,-1C32,-14 24,-21 17,-24C12,-14 13,-6 15,-2.5Z',b)+P('M-6,-3C-8,-14 -5,-22 -3,-26H3C5,-22 8,-14 6,-3Z',c)+L('M-44,7L-5,24M-15,-2L-3,24M15,-2L3,24M44,7L5,24','#2a1230',1.1,'opacity=".55"')+'</g>'};
/* le trait, le long d'une suite de points {x,y,u,v} où (u,v) est la direction de côté, de longueur 1 ; x : attributs en plus */
const ETOILE='M0,-5.2L1.5,-1.7L5.2,-1.5L2.3,.9L3.3,4.5L0,2.4L-3.3,4.5L-2.3,.9L-5.2,-1.5L-1.5,-1.7Z';
const SIGNE=[null,n=>P(ETOILE,n%3?'#ffe36a':'#fff','stroke="#2a1f6b" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"'),
  n=>{const c=['#ff7aa8','#ffffff','#ffc52e','#c48bff'][n%4];return[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return C((3.1*Math.cos(a)).toFixed(1),(3.1*Math.sin(a)).toFixed(1),2.7,c,'stroke="#235c34" stroke-width="1.4" paint-order="stroke"')}).join('')+[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return C((3.1*Math.cos(a)).toFixed(1),(3.1*Math.sin(a)).toFixed(1),2.6,c)}).join('')+C(0,0,2.1,c==='#ffc52e'?'#e2452c':'#ffb02e')},
  ()=>C(0,0,6.6,'#1f5f9c')+L('M0,-5V5M-4.3,-2.5L4.3,2.5M-4.3,2.5L4.3,-2.5M-1.6,-4.4L0,-3L1.6,-4.4M-1.6,4.4L0,3L1.6,4.4','#fff',1.4),null,
  n=>{const c=['#ffd6f5','#9ff0ff','#ffffff'][n%3];return C(0,0,6,c,'opacity=".25"')+P('M0,-6L1.600,-1.600L6,0L1.600,1.600L0,6L-1.600,1.600L-6,0L-1.600,-1.600Z',c,'stroke="#2a1660" stroke-width="1.300" stroke-linejoin="round" paint-order="stroke"')}];
function trait(n,q,x,bord){
  const d=k=>'M'+q.map(p=>`${(p.x+p.u*k).toFixed(1)},${(p.y+p.v*k).toFixed(1)}`).join('L'),t=(k,c,w,cap='round')=>`<path class="fait" d="${d(k)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round" ${x}/>`;
  if(n===5)return t(0,'#1a0f3a',11)+t(0,'#8b55d6',7)+t(0,'#ff9ad8',2.400);
  if(n===4)return t(0,'#2a1230',18,'butt')+['#e0324a','#ff8a1f','#ffd92e','#2fb36a','#2f8fe0','#8b55d6'].map((c,i)=>t((i-2.5)*2.6,c,2.9)).join('');
  const[a,b]=[[bord,'#ffc52e'],['#2a1f6b','#6d5ce8'],['#235c34','#6cc24a'],['#1f5f9c','#d9f2ff']][n];return t(0,a,10)+t(0,b,6.5);
}
/* un petit bout de chemin, pour la boutique */
function bout(n,w=150){const q=[],f=x=>({x,y:38+13*Math.sin(x/21)});for(let x=-8;x<=w*.8;x+=3){const p=f(x),a=f(x+.5),l=Math.hypot(a.x-p.x,a.y-p.y);q.push({...p,u:-(a.y-p.y)/l,v:(a.x-p.x)/l})}
  const d='M'+q.concat(Array.from({length:30},(_,i)=>f(w*.8+3+i*3))).map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join('L'),s=(k,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${k}" stroke-linecap="round"/>`,S=SIGNE[n];
  return{dessin:s(33,'#a9763f')+s(26,'#e9cf9c')+trait(n,q,'',mix('#e9cf9c','#2a1230',.3))+(S?[10,34,58,82,104].filter(x=>x<w*.78).map((x,i)=>G(x,(f(x).y+(i%2?5:-5)).toFixed(1),1.15,S(i))).join(''):''),fin:f(w*.8)}}
let TR_=0,VO_=0,CA_={cle:'000',dessin:()=>S.tente()};
/* change le trait, la voile et le campement ({cle, dessin(côté)}, voir Camp.petit) ; renvoie vrai s'il faut redessiner */
function style(t,v,c=CA_){if(t===TR_&&v===VO_&&c.cle===CA_.cle)return false;TR_=t;VO_=v;CA_=c;MEMO.clear();return true}

/* une zone : altitudes de i*ZH à (i+1)*ZH ; la dernière, plus courte, est le sommet */
/* les derniers décors sont gardés en mémoire : revenir en arrière ou préparer le suivant ne coûte rien */
const MEMO=new Map();
function zone(i,vaste,m=0){const k=`${i} ${!!vaste} ${m}`;let x=MEMO.get(k);if(!x){x=dessiner(i,vaste,m);MEMO.set(k,x);if(MEMO.size>8)MEMO.delete(MEMO.keys().next().value)}return x}
function dessiner(i,vaste,m){
  const mo=mont(m),B=mo.B,sm=mo.som,ID=`${m}_${i}`;
  const som=i===12,H=som?HS:ZH,b0=i*ZH,Y=a=>b0+H-a,b=B[Math.min(3,Math.floor(i/3))],r=som?3:i%3,av=i&&!r&&!som?B[i/3-1]:null,h=hasard(i*7919+11+m*104729),X0=vaste?-620:-12,X1=vaste?1020:412,z=mo.Z[i]||{f:[],o:[]};let o='',def='';
  const gr=(id,a,c)=>`<linearGradient id="${id}${ID}" gradientUnits="userSpaceOnUse" x1="0" y1="${H}" x2="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const fond=som?b.s[3]:`url(#so${ID})`;if(!som)def+=gr('so',b.s[r],b.s[r+1]);
  const plan=d=>P(d,fond);
  if(i<11)o+=plan(`M-1000,-4H1400V${H+4}H-1000Z`);
  else{ /* autour de l'arête : la mer de nuages, vue d'en haut */
    const hz=som?330:0;
    o+=P(`M-1000,-4H1400V${H+4}H-1000Z`,sm.mer);
    if(som){def+=`<linearGradient id="az${m}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sm.ciel[0]}"/><stop offset="1" stop-color="${sm.ciel[1]}"/></linearGradient>`;o+=P(`M-1000,-1H1400V${hz+20}H-1000Z`,`url(#az${m})`)+C(332,150,30,sm.sol[1],'opacity=".5"')+C(332,150,21,sm.sol[0]);
      for(const[x,y,s]of[[-520,352,1.5],[-330,345,1.9],[-150,350,1.4],[20,350,1],[372,348,1.1],[560,350,1.7],[760,346,1.5],[930,352,1.9]])o+=G(x,y,s,sm.pic());
      o+=P('M60,360C96,330 112,300 138,272C150,258 158,262 168,246C182,222 190,204 204,202C218,204 226,226 240,244C250,258 262,256 272,272C296,302 318,332 352,360Z',sm.ombre,'class="suite"')}
    o+=mer(som?hz+12:-60,som?H+60:620,h,-640,1040,som?34:46,sm.nu);
    /* ces nuages-là sont à cheval sur les deux dernières zones, pour cacher le raccord */
    const hr=hasard(77+m);for(let x=-640;x<1040;x+=58)o+=G((x+hr()*24).toFixed(0),(Y(FIN*PAS)+22+hr()*26).toFixed(0),(1.25+hr()*.7).toFixed(2),S.nuage(sm.nu[0],sm.nu[1+Math.floor(hr()*3)]));
    if(som)o+=G(206,268,1,`<g class="suite">${C(0,3,21,'#2a1230','opacity=".22"')+C(0,0,21,'#ffc52e','stroke="#2a1230" stroke-width="3"')}<text y="9.5" font-family="Lilita One,Impact,sans-serif" font-size="27" text-anchor="middle" fill="#2a1230">?</text></g>`);
    o+=P(sol(Y,b0-80,SOM+80,30,64),sm.are[0])+P(sol(Y,b0-80,SOM+80,17,34),sm.are[1])+P(sol(Y,b0-80,SOM+80,7,14),sm.are[2])+plan(sol(Y,b0-80,SOM+80,0,0));
  }
  const dedans=(x,a,m)=>Math.abs(x-200)<demi(a)-m;
  /* relief : taches, puis frontière entre deux décors */
  if(!som)for(let n=0;n<(vaste?46:15);n++){const rx=36+h()*62,ry=18+h()*26,x=X0+h()*(X1-X0),y=70+h()*(H-140);if(dedans(x,b0+H-y,rx+20))o+=tache(x,y,rx,ry,h,n%2?b.c:b.d,`opacity="${n%2?.42:.3}"`)}
  const obst=[],feat=z.f.map(([t,j,hm,dx])=>{const l=ligne(j);for(let x=X0;x<=X1;x+=14){const a=l.f(x);if(t==='fal'){for(let q=-6;q<hm*1.25;q+=11)obst.push([x,Y(a-q),4])}else obst.push([x,Y(a),20])}if(dx)for(const u of[-34,0,34])obst.push([l.q.x+dx+u,Y(l.f(l.q.x+dx)-hm)+8,16]);return[t,j,hm,dx]});
  if(av){const{f}=ligne(i*10+.58),u=[];for(let x=-1000;x<=1400;x+=8)u.push([x,Y(f(x))]);o+=P('M'+pts(u)+`L1400,${H+4}L-1000,${H+4}Z`,av.s[3]);for(let n=0;n<(vaste?9:3);n++)o+=tache(X0+h()*(X1-X0),H-42,40+h()*24,12+h()*6,h,n%2?av.c:av.d,'opacity=".4"')}
  let ponts='';for(const[t,j,hm,dx]of feat){if(t==='fal')o+=falaise(b,Y,j,hm,h,X0-20,X1+20)+(dx?chute(b,Y,j,hm,dx,b.lave):'');else{const v=riviere(b,Y,j,X0-24,X1+24,t==='cre',t==='lav');o+=v.sol;ponts+=v.pont}}
  /* le chemin */
  const j0=som?FIN-.5:i?i*10-.5:0,j1=som?FIN:Math.min(FIN,i*10+10.2),N=Math.round((j1-j0)*30);let c='';
  for(let n=0;n<=N;n++){const q=chemin(j0+(j1-j0)*n/N);c+=`${c?'L':'M'}${q.x.toFixed(1)},${Y(q.a).toFixed(1)}`}
  if(av){const a=chemin(i*10+.58).a,f=(id,u,v)=>`<linearGradient id="${id}${ID}" gradientUnits="userSpaceOnUse" x1="0" y1="${Y(a-34)}" x2="0" y2="${Y(a+26)}"><stop offset="0" stop-color="${u}"/><stop offset="1" stop-color="${v}"/></linearGradient>`;def+=f('bo',av.bo,b.bo)+f('ch',av.ch,b.ch)}
  const tr=(w,k,x='')=>`<path d="${c}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  o+=tr(35,'#1c2a30','opacity=".14" transform="translate(3 5)"')+tr(33,av?`url(#bo${ID})`:b.bo)+tr(26,av?`url(#ch${ID})`:b.ch);
  o+=ponts+`<path d="${c}" fill="none" stroke="${mix(b.bo,'#ffffff',.12)}" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 13" stroke-dashoffset="${(long(j0)%22).toFixed(1)}"/>`;
  /* ce qui change quand on avance est dessiné à part : le décor, lui, n'est jamais redessiné */
  const bord=[];for(let n=0;n<=N;n++){const j=j0+(j1-j0)*n/N,q=chemin(j),p=chemin(j-.01),s=chemin(j+.01),dx=s.x-p.x,dy=p.a-s.a,l=Math.hypot(dx,dy);bord.push({x:q.x,y:Y(q.a),u:-dy/l,v:dx/l})}
  let dessus=trait(TR_,bord,`data-j="${j0}" pathLength="${(long(j1)-long(j0)).toFixed(2)}" stroke-dasharray="0 99999"`,mix(b.ch,'#2a1230',.3));
  if(SIGNE[TR_]&&!som)for(let n=0;n<30;n++){const j=i*10+n/3+1/6;if(j>=FIN)break;const p=bord[Math.round((j-j0)/(j1-j0)*N)],k=n%2?5:-5;dessus+=`<g class="sg" data-j="${j.toFixed(2)}" transform="translate(${(p.x+p.u*k).toFixed(1)} ${(p.y+p.v*k).toFixed(1)}) scale(1.45)">${SIGNE[TR_](n)}</g>`}
  /* ce qu'on pose, sans toucher le chemin, les étapes ni le relief */
  const jour=[];for(let j=i*10;j<=i*10+9&&j<=FIN;j++)jour.push(j);
  for(let j=Math.max(0,i*10-1);j<=Math.min(FIN,i*10+11);j+=.06){const q=chemin(j);obst.push([q.x,Y(q.a),19])}
  for(const j of jour){const q=chemin(j),y=Y(q.a);for(const u of[-26,0,26])obst.push([q.x+u,y+27,11]);if(j&&j%10===0){for(const u of[-66,-46,46,66])obst.push([q.x+u,y-14,15]);for(const u of[-88,88])obst.push([q.x+u,y-16,12],[q.x+u*.92,y+14,11])}}
  const TR=48,tr_=new Map();for(const q of obst){const k=Math.floor(q[1]/TR);tr_.has(k)?tr_.get(k).push(q):tr_.set(k,[q])}
  const gene=(x,y,R,T)=>{for(let k=Math.floor((y-T-20)/TR);k<=Math.floor((y+24)/TR);k++)for(const[u,v,m]of tr_.get(k)||[])if(u>x-R-m&&u<x+R+m&&v>y-T-m&&v<y+4+m)return true;return false};
  const pose=[],essai=(n,s,xa,xb)=>{s*=/^(piton|lac|champ|lavande|pre$)/.test(n)?1:1.18;const[rr,hh]=TAILLE[n],R=rr*s,T=hh*s;for(let k=0;k<110;k++){const x=xa+h()*(xb-xa),y=T+6+h()*(H-T-14);
      if(!dedans(x,b0+H-y,R+16)||gene(x,y,R,T)||pose.some(p=>{const u=Math.min(p.x+p.R,x+R)-Math.max(p.x-p.R,x-R),v=Math.min(p.y+5,y+5)-Math.max(p.y-p.T,y-T);if(u<=0||v<=0)return false;const deux=ARBRE.test(n)&&ARBRE.test(p.n);return u*v>(deux?.22:.03)*Math.min(4*p.R*p.T,4*R*T)/2}))continue;
      if(av&&y>Y(chemin(i*10+.5).a)-70&&!/touffe|fleurs|rocher/.test(n))continue;
      pose.push({n,x,y,R,T,s});return}};
  for(const[n,q,s]of z.o)for(let k=0;k<q;k++)essai(n,s*(.92+h()*.16),-6,406);
  if(vaste)for(const[n,q,s]of z.o)for(let k=0;k<q*1.35;k++){essai(n,s*(.92+h()*.16),X0,-10);essai(n,s*(.92+h()*.16),410,X1)}
  pose.sort((p,q)=>(PLAT.test(q.n)-PLAT.test(p.n))||p.y-q.y);
  const tentes=jour.filter(j=>j&&j%10===0&&j<FIN).map(j=>{const q=chemin(j),e=d=>{let m=999;for(let u=-.4;u<.8;u+=.1){const p=chemin(j+u);if(p.a-q.a>-20&&p.a-q.a<70)m=Math.min(m,Math.abs(p.x-q.x-d))}return m};const c=e(-50)>e(50)?-1:1;return{c,x:q.x+50*c,y:Y(q.a)+(e(-50)>30||e(50)>30?-8:4)}});
  for(const p of pose)o+=(PLAT.test(p.n)?'':E((p.x+p.R*.3).toFixed(1),p.y.toFixed(1),(p.R*.95).toFixed(1),(p.R*.3).toFixed(1),'#16262c','opacity=".2"'))+G(p.x.toFixed(1),p.y.toFixed(1),p.s.toFixed(2),sp(p.n));
  for(const t of tentes)o+='<g class="tt">'+G(t.x,t.y,.95,E(4,1,32,7,'#16262c','opacity=".22"')+CA_.dessin(t.c))+'</g>';
  if(som)o+=(sm.decor?sm.decor(Y,SOM):'')+(sm.voile===false?'':G(chemin(FIN).x-2,Y(SOM+47),.92,voileSol(VO_)))+G(chemin(FIN).x+50,Y(SOM+14),1.25,E(4,0,9,3,'#16262c','opacity=".25"')+S.drapeau());
  /* les étapes */
  for(const j of jour){const q=chemin(j),y=Y(q.a),k=j%10===0,t=j===FIN?'Sommet':j?(k?'Camp ':'Jour ')+(j+m*FIN):m?'Atterrissage':'Départ',l=k?(!j&&m?98:j+m*FIN>=100?82:74):j+m*FIN>=100?62:54;
    dessus+=`<g class="et" data-j="${j}"><circle cx="${q.x}" cy="${y+3}" r="${k?16:13}" fill="#16262c" opacity=".25"/><circle class="o" cx="${q.x}" cy="${y}" r="${k?15:12}" fill="#fff" stroke="#2a1230" stroke-width="3"/><path d="M${q.x-5},${y}l4,4l7,-8" fill="none" stroke="#2a1230" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g font-family="Lilita One,Impact,sans-serif"><rect x="${q.x-l/2}" y="${y+18}" width="${l}" height="19" rx="9.5" fill="${k?'#ffc52e':'#2a1230'}" fill-opacity="${k?1:.86}"/><text x="${q.x}" y="${y+32}" font-size="13" text-anchor="middle" fill="${k?'#2a1230':'#fff'}">${t}</text></g>`}
  /* au-dessus : nuages et aigles */
  for(let n=0;n<(z.v||0);n++){const d=(n+i)%2,y=H*(.24+.46*n)+h()*90;o+=brume(d?382:18,y,.95,.93,1,sm.v)+(vaste?brume(d?-260:660,y+200,1.5,.93,1,sm.v)+brume(d?840:-460,y-60,1.3,.93,1,sm.v):'')}
  if(z.a||!m&&i>5&&i<9){const y=H*.52+h()*120,x=i%2?70:330;o+=G(x+24,y+52,.8,`<g opacity=".16">${P('M0,0C-8,-12 -22,-15 -34,-8C-26,-9 -22,-6 -20,-3C-14,-5 -8,-1 -4,5L0,12L4,5C8,-1 14,-5 20,-3C22,-6 26,-9 34,-8C22,-15 8,-12 0,0Z','#16262c')}</g>`)+G(x,y,.9,S.aigle())}
  if(i===11)o+=brume(-6,H*.1,1.2,.95,0,sm.v)+brume(404,H*.2,1.3,.95,0,sm.v)+brume(392,H*.04,1,.95,0,sm.v);
  const svg=(c,x)=>`<svg class="${c}" viewBox="0 0 400 ${H}" preserveAspectRatio="none" aria-hidden="true">${x}</svg>`;
  return svg('fond',`<defs>${def}</defs>${o}`)+svg('trace',dessus);
}
const marcheur=`<svg id="hiker" viewBox="-50 -75 100 90" aria-hidden="true"><g><g class="b">
      <ellipse cx="0" cy="1" rx="11" ry="2.6" fill="#000" opacity=".28"/>
      <path d="M-3,-13L-7,-1M3,-13L6,-1" stroke="#2b3a67" stroke-width="5" stroke-linecap="round"/><path d="M-9,0h6M4,0h7" stroke="#1b1024" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="-14" y="-30" width="10" height="17" rx="4" fill="#1f8f6a"/><rect x="-14" y="-33" width="10" height="5" rx="2.5" fill="#ffe9c9"/>
      <path d="M-6,-28C-6,-33 7,-33 7,-28L6,-11H-6Z" fill="#f0482d"/><path d="M2,-32C7,-32 7,-29 7,-28L6,-11H2Z" fill="#b92f17"/>
      <path d="M3,-26L12,-20" stroke="#f0482d" stroke-width="4.4" stroke-linecap="round"/><path d="M13,-28L16,0" stroke="#ffe9c9" stroke-width="2" stroke-linecap="round"/>
      <circle cx="1.5" cy="-38" r="6.6" fill="#f4bf95"/><path d="M-5.6,-39C-6,-48 8,-48 8.4,-39Z" fill="#ffc52e"/><circle cx="1.4" cy="-47" r="2.4" fill="#fff"/><circle cx="5" cy="-37" r="1" fill="#2a1230"/>
    </g></g></svg>`;
/* place un décor pile sur les pixels de l'écran : sinon un trait fin apparaît entre deux décors. k : taille d'une unité */
const caler=(i,k)=>{const d=globalThis.devicePixelRatio||1,r=v=>Math.round(v*d)/d,bas=r(i*ZH*k);return`bottom:${bas}px;height:${r((i===12?HT:(i+1)*ZH)*k)-bas}px`},hauteur=k=>{const d=globalThis.devicePixelRatio||1;return Math.round(HT*k*d)/d};
return{zone,style,bout,caler,hauteur,chemin,long,PAS,ZH,HT,FIN,NZ:13,haut:i=>i===12?HS:ZH,marcheur,mont,nom:(j,m=0)=>mont(m).B[Math.min(3,Math.floor(j/30))].n,dessin:sp,M,outils:{P,C,L,G,E,S,V,TAILLE,mix}};
})();

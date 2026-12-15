/* La boutique : ce qu'on gagne et ce qu'on peut acheter.
   Les pièces ne sont pas enregistrées : app.js les recalcule depuis le journal, moins le prix de ce qui est dans cfg.achats ({id: prix payé}).
   Un article : [k, v, nom, prix, texte]. k et v sont la case de la tenue (cfg.look) et sa valeur dans Grimpeur.LISTES ; l'id est k suivi de v : ne jamais changer ceux qui existent.
   Le prix 0 est réservé à ce que tout le monde a déjà.
   À la place du prix, {med, quoi, des} : l'article ne s'achète pas, il est donné avec la médaille med (« id:niveau ») ; il reste secret avant le jour des.
   Ou {grade, quoi} : il est donné avec le grade numéro grade (grades.js) ; il reste secret tant qu'on n'est pas au grade d'avant. */
window.vBoutique='4.8';
const Boutique=(()=>{
  const GAINS={jour:10,camp:50,medaille:25,sommet:300,envie:5,toit:1000,niveau:20};
  const RAYONS=[
   ['Compagnons',"Il te suit sur toute la route.",[
    ['c',1,'Chien',400,'Fidèle, même les jours de pluie.'],['c',2,'Chat',400,'Il suit, mais c\'est lui qui décide.'],['c',4,'Chouette',600,'Elle vole à côté de toi.'],['c',3,'Renard',700,'Il connaît tous les raccourcis.'],['c',5,'Pingouin',900,'Il attend les neiges avec impatience.'],
    ['c',6,'Bébé dragon',{med:'r480:1',quoi:'Atteins le sommet du volcan',des:360},'Né dans le volcan.']]],
   ['Traces',"Le trait que tu laisses sur le chemin.",[['t',1,'Étoiles',150,'Une nuit étoilée derrière toi.'],['t',2,'Fleurs',200,'Le chemin fleurit à ton passage.'],['t',3,'Flocons',250,'Un sillage de glace.'],['t',4,'Arc-en-ciel',300,'Six couleurs, rien que ça.'],['t',5,"Poussière d'étoiles",{grade:11,quoi:'Atteins le grade Gardien des galaxies'},'Ton chemin brille derrière toi.']]],
   ['Voiles',"Pour t'envoler vers la montagne suivante, une fois au sommet.",[['w',1,'Arc-en-ciel',200,'On te verra de loin.'],['w',2,'Étoilée',300,'Pour voler dans la nuit.'],['w',3,'En flammes',400,'Attention, ça chauffe.'],['w',4,'Montgolfière',500,'Le grand voyage, dans une nacelle.'],['w',5,'Voile dorée',{med:'r480:1',quoi:'Gravis les 4 montagnes',des:360},'Pour ceux qui ont touché le toit du monde.']]],
   ['Campement',"Ton abri t'attend à chaque camp de la route, tous les 10 jours.",[['e',0,'Tente',0,'Celle du départ. Elle en a vu d\'autres.'],['e',1,'Bivouac',150,'Une bâche, un duvet et les étoiles.'],['e',2,'Tente dôme',200,'Montée en deux minutes.'],['e',3,'Tipi',250,'Il se plie et te suit partout.'],['e',4,'Caravane',400,'Avec son petit auvent rayé.'],['e',5,'Van',500,'Et une tente sur le toit.'],
    ['f',1,'Feu de camp',100,'Pour se réchauffer le soir.'],['d',1,'Drapeau',120,'Ici, c\'est chez toi.'],['l',1,'Guirlande',150,'Elle s\'allume à la nuit tombée.'],['n',1,'Hamac',180,'Le repos du grimpeur.']]],
   ['Habits',"Par-dessus ta tenue. Ils gardent les couleurs que tu as choisies quand c'est possible.",[['o',1,'Poncho',120,'Tissé à la main.'],['o',4,'Salopette',140,'De la couleur de ton pantalon.'],['o',2,'Doudoune',160,'De la couleur de ta veste.'],['o',3,'Cape rouge',200,'Comme un super-héros.'],['o',5,'Astronaute',400,'Plus haut que tous les sommets.'],
    ['o',6,'Cape dorée',{med:'serie:6',quoi:"Valide 100 jours d'affilée",des:0},'Réservée aux inarrêtables.'],['o',7,'Foulard de grimpeur',{grade:3,quoi:'Atteins le grade Grimpeur'},'Le premier signe qui ne trompe pas.']]],
   ['Sur la tête',"",[['k',6,'Chapeau de paille',60,'Idéal dans la prairie.'],['k',7,'Oreilles de renard',120,'Elles vont bien avec le renard.'],['k',8,'Bandana de pirate',150,'À l\'abordage du sommet.'],['k',9,'Casque viking',220,'Il n\'a peur de rien.'],['k',10,'Couronne',300,'Pour régner sur la montagne.'],['k',11,'Casque étoilé',{grade:10,quoi:'Atteins le grade Voyageur des étoiles'},'Pour marcher entre les planètes.']]],
   ['Équipement',"Ce que tu portes sur le dos et dans la main.",[['r',1,'Piolet',60,'Pour les passages de glace.'],['g',1,'Hotte en bois',100,'Pleine de pommes.'],['r',2,'Bâton lumineux',120,'Un cristal qui ne s\'éteint jamais.'],['g',2,'Guitare',200,'Pour les soirées au camp.'],['g',3,'Sac de cordée',{grade:6,quoi:'Atteins le grade Chef de cordée'},'Avec la corde, pour ceux qui guident.'],['x',1,'Lueur de légende',{grade:9,quoi:'Atteins le grade Légende'},'Elle se voit de loin.']]]
  ].map(([nom,quoi,l])=>({nom,quoi,l:l.map(([k,v,n,p,texte])=>({id:k+v,k,v,nom:n,texte,...(typeof p==='number'?{prix:p}:p)}))}));
  const TOUT=RAYONS.flatMap(r=>r.l);
  return{GAINS,RAYONS,TOUT,article:(k,v)=>TOUT.find(a=>a.k===k&&a.v===+v)};
})();

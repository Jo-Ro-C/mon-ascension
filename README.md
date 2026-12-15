# Mon ascension

Un jeu pour tenir ses habitudes. On part du niveau 0, on gagne de l'XP en validant ses objectifs du jour et on grimpe une montagne vue de dessus, d'une étape par journée réussie, jusqu'au sommet (jour 120). Un parapente mène ensuite à la montagne suivante : jungle, désert, puis volcan (jour 480). Une journée ratée ramène au dernier camp (tous les 10 jours).

C'est un site statique. Par défaut, chaque partie reste sur l'appareil du joueur. Avec un compte Google, facultatif, elle est aussi enregistrée en ligne et synchronisée entre ses appareils.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page |
| `route.js` | Le dessin de la route : décors, chemin, étapes, grimpeur |
| `montagnes.js` | Les montagnes 2 à 4 : jungle, désert, volcan |
| `ciel.js` | Après le volcan : au-dessus des nuages (481 à 600), le ciel de nuit (601 à 720), puis l'espace (dès 721). Même format que `montagnes.js`, avec en plus `titre` (le titre de l'envol) et `voile:false` (pas de parapente au sommet) |
| `meteo.js` | Neige, pluie, sable et braises |
| `grimpeur.js` | Le grimpeur et sa garde-robe (`LISTES`) ; la tenue choisie est dans `cfg.look` |
| `vol.js` | L'envol en parapente vers la montagne suivante |
| `camp.js` | Le campement : abris (`ABRIS`), déco et un arrière-plan par décor (`LIEUX`), de jour et de nuit |
| `boutique.js` | La boutique : ce que rapportent les pièces (`GAINS`), les articles et leurs prix (`RAYONS`) |
| `grades.js` | Les grades (Débutant à Infini) : à quel niveau, leur famille de couleurs, leurs pièces (`pieces`), l'insigne et le socle dessinés |
| `ambiance.js` | L'ambiance sonore (vent, pluie, oiseaux, grillons, feu), fabriquée par le navigateur. `ambiance()` dans `app.js` choisit les sons selon l'endroit ; le choix est gardé dans `ascension.son` |
| `style.css` | Couleurs, polices et mise en page |
| `app.js` | Les règles du jeu, l'affichage et la sauvegarde |
| `src/nuage.js` | La connexion Google et la sauvegarde en ligne (Firebase) |
| `vendor/nuage.js` | Le même, assemblé avec Firebase : ne pas modifier à la main |
| `firestore.rules` | Les règles d'accès à la base |
| `confidentialite.html` | La page de confidentialité |
| `sw.js` | Le fonctionnement sans internet |
| `manifest.webmanifest`, `icons/` | L'installation sur l'écran d'accueil |
| `fonts/` | Lilita One et Figtree (licence SIL OFL, voir `fonts/LICENCES.txt`) |

## Où changer les règles (`app.js`)

- `PRE` : les objectifs proposés au départ.
- `XP` : les points de chaque difficulté.
- `tot` : la courbe des niveaux. L'XP ne se perd jamais.
- `compute` : la position sur la route, les camps, les séries.
- Les addictions (catégorie `addict`, id en `add-`) : `compute` valide chaque jour terminé, sauf si `count` vaut 1 ce jour-là (« J'ai craqué »). Compteur et record dans `R.tenir`, paliers dans `BONUS`. Elles ne comptent pas dans le minimum.
- Le minimum et les jokers ne changent qu'en repartant du niveau 0 (`setRule`).
- `succes` : les succès et leurs niveaux (paliers). Ils sont recalculés depuis le journal, rien n'est enregistré à part. Ajouter une ligne suffit pour en créer un.
- Les pièces : `gagne()` les recalcule depuis le journal (`GAINS` dans `boutique.js`) et `solde()` retire les achats. Seuls les achats sont enregistrés, dans `cfg.achats` ; `fusion()` garde ceux des deux appareils. Baisser un gain peut donc faire passer un joueur sous zéro (affiché 0).
- Un article de la boutique est une case de la tenue (`o`, `g`, `r`, `c`, `t`, `w`, `e`, `f`, `l`, `n`, `d`, ou un couvre-chef `k` à partir de 6). `porte()` enlève de l'affichage ce que le joueur ne possède pas. Pour en ajouter un : un dessin en fin de liste, puis une ligne dans `RAYONS`.
- Les jours de repos : `REPOS` par semaine au plus, et un changement commence le lundi suivant (`setRule`). `sousMin()` refuse de supprimer ou d'espacer un objectif si un jour passe sous le minimum demandé.
- « J'ai envie de craquer » : `tenir()` lance la pause (`PAUSE`, `ASSEZ`). Une envie passée est notée dans `count['env-…']` du jour.
- Le chrono : `duree()` donne la durée d'un objectif (champ `temps`, sinon devinée dans le nom par `devine()`). L'état du chrono en cours est gardé dans `ascension.chrono` sur l'appareil ; `terminer()` coche l'objectif.
- Le bilan de la semaine : `semaine()` calcule, `drawBil()` affiche, `alleger()` propose.
- Le mode vacances : `cfg.vac` (`[{from, to}]`). Ces jours-là sont « libres » dans `compute` : on ne redescend pas, mais on peut monter. `VAC_MAX` jours par année civile, posés au plus tôt pour le lendemain (`vacOk`). Comme tout `cfg`, la dernière modification gagne entre deux appareils.
- Pourquoi j'ai raté : la raison est dans `days[jour].w` (codes de `POURQUOI`, `x` si la question est passée), fusionnée case par case comme le joker (clé `?` dans `k`). `causes()` les compte pour le bilan, `CONSEIL` donne le conseil.
- L'argent économisé : champ `cout` d'une addiction (euros par jour), multiplié par les jours tenus. `OFFRIR` : les équivalences.
- L'arrivée prévue au sommet : `arrivee()`, au rythme réel des 28 derniers jours, descentes comprises.
- Le carnet de route : seulement sur l'appareil, dans `ascension.carnet` (textes, rattachés à la partie par `gid` et `start`) et dans IndexedDB `ascension/photos` (photos réduites à 1280 px). Il est effacé par « Tout effacer » ; la copie en fichier en garde les textes.
- Les journées passées ne se modifient plus : `mark()` refuse un jour autre qu'aujourd'hui (sauf la fin d'un chrono lancé la veille), le joker ne se pose que le jour même. Seul « J'ai craqué » peut être noté après coup.
- Le bon retour : `retour()` compare la date d'ouverture gardée sur l'appareil (`ascension.ouvert`). Après 3 jours ou plus sans ouverture ni objectif coché, il accueille le joueur et fait du jour une journée de reprise (`cfg.doux`, sans descente possible), une fois tous les 14 jours au plus.
- `B` dans `route.js` : les quatre décors, trente jours chacun. `ZONES` : ce qu'on pose dans chaque tranche de dix jours.
- `lieu()` dans `app.js` dit sur quelle montagne dessiner un jour. Le passage au jour suivant un sommet lance `senvoler()`.
- La route n'a pas de fin : `Route.mont(m)` donne la montagne m ; au-delà de la dernière (l'espace), elle la recopie avec ses couleurs tournées d'un cran (« galaxie 2 », « galaxie 3 »…). Utiliser toujours `Route.mont(m)`, jamais `Route.M[m]`.
- Les envols : parapente (voile choisie), montgolfière au jour 600, fusée à partir du jour 720 (`toile` 9 dans `vol.js`). Dans l'espace, le grimpeur porte la tenue d'astronaute s'il n'a pas d'habit (`tenueIci`).
- Mon niveau : la page `v-niveau` (`drawNiv`), ouverte en touchant le niveau. `promo()` montre un nouveau grade une fois (`ascension.grade` = partie#grade ; « non » le coupe, pour les tests). Chaque niveau rapporte `GAINS.niveau` pièces, chaque grade `Grades.gain(i)`. Les objets donnés par un grade sont les articles `{grade}` de la boutique (`OBJ_G` dans `app.js`) ; la lueur est la case `x` de la tenue.
- La cérémonie du Toit du monde, au jour 480 : `toit()`, une fois par partie sur chaque appareil (`ascension.toit`), puis depuis le journal. Elle donne la médaille `r480`, 1 000 pièces (`GAINS.toit`), la voile dorée et le Bébé dragon. Les camps de « Mon camp » pour les nouvelles étapes sont dans `LIEUX` (`camp.js`).
- `config()` dans `app.js` : la première configuration, en quatre étapes (accueil, grimpeur, objectifs, rythme), sans la route.
- `LIM` : les limites des réglages.

Les réglages de départ (2 jokers par mois) sont dans `$('begin').onclick`, le minimum de 2 objectifs est dans `draft`.

## À respecter à chaque modification

- Les parties des joueurs sont dans `localStorage`, sous la clé `ascension.v1`. Ne pas renommer cette clé ni changer le format sans convertir l'ancien dans `clean()` : sinon les joueurs perdent leur progression.
- Les XP, la position et les succès ne sont pas stockés : `compute()` les recalcule à partir du journal. Une règle modifiée dans le code change donc aussi le passé des joueurs.
- Avant chaque mise en ligne, lancer `node outils/version.mjs 2.0.2` (avec le nouveau numéro). Si les fichiers reçus n'ont pas tous le même numéro, la page se recharge toute seule.
- Si un fichier est ajouté ou renommé, mettre à jour `FICHIERS` dans `sw.js`.

## La sauvegarde en ligne

- Projet Firebase : `mon-ascension` (offre gratuite Spark, base Firestore à Paris).
- Une partie = un document `parties/{identifiant du joueur}` avec `s` (la partie en texte JSON), `v` (format) et `maj` (heure du serveur).
- `fusion()` dans `app.js` réunit deux versions d'une même partie : pour chaque objectif, chaque case de chaque jour et les réglages, la modification la plus récente gagne. `gid` identifie la partie ; `gen` augmente quand on restaure un fichier ou qu'on repart de zéro, et la valeur la plus haute l'emporte alors en entier.
- La configuration présente dans `src/nuage.js` est publique par nature. La protection vient de `firestore.rules`. Ce fichier est une copie : toute modification doit aussi être publiée dans la console Firebase (Firestore, onglet Règles).
- Si l'adresse du site change, l'ajouter dans la console Firebase : Authentication, Paramètres, Domaines autorisés.

Après une modification de `src/nuage.js` :

```sh
npm install
npm run build
```

Si une nouvelle donnée personnelle est collectée, mettre à jour `confidentialite.html`.

## Essayer en local

```sh
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

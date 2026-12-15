# Mon ascension

Un jeu pour tenir ses habitudes. On part du niveau 0, on gagne de l'XP en validant ses objectifs du jour, et on en perd si on n'atteint pas son minimum.

C'est un site statique : pas de serveur, pas de compte, pas d'étape de compilation. Chaque partie reste sur l'appareil du joueur.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page et le dessin de la montagne |
| `style.css` | Couleurs, polices et mise en page |
| `app.js` | Les règles du jeu, l'affichage et la sauvegarde |
| `sw.js` | Le fonctionnement sans internet |
| `manifest.webmanifest`, `icons/` | L'installation sur l'écran d'accueil |
| `fonts/` | Lilita One et Figtree (licence SIL OFL, voir `fonts/LICENCES.txt`) |

## Où changer les règles (`app.js`)

- `PRE` : les objectifs proposés au départ.
- `XP` : les points de chaque difficulté.
- `tot` et `compute` : la courbe des niveaux, les pertes, les camps tous les 5 niveaux.
- `ZONE` : les couleurs de chaque décor.
- `LIM` : les limites des réglages.

Les réglages de départ (perte de 20 XP, 2 jokers par mois) sont dans `$('begin').onclick`, le minimum de 2 objectifs est dans `draft`.

## À respecter à chaque modification

- Les parties des joueurs sont dans `localStorage`, sous la clé `ascension.v1`. Ne pas renommer cette clé ni changer le format sans convertir l'ancien dans `clean()` : sinon les joueurs perdent leur progression.
- Les XP ne sont pas stockés : `compute()` les recalcule à partir du journal. Une règle modifiée dans le code change donc aussi le passé des joueurs.
- Si un fichier est ajouté ou renommé, mettre à jour `FICHIERS` et `VERSION` dans `sw.js`.

## Essayer en local

```sh
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

# Outils & jeux — site GitHub Pages

Site statique (HTML/CSS/JS), sans compilation : ce qui est dans ce dépôt est exactement ce qui est publié.

## Contenu

| Chemin | Rôle |
|---|---|
| `index.html` | page d'accueil (cartes Outils / Jeux) |
| `outils/km-effort/` | Simulateur km-effort |
| `jeux/schuss/`, `jeux/front-1916/`, `jeux/conquete/`, `jeux/bataille-elysee/`, `jeux/hall-b/`, `jeux/quel-agent-public-es-tu/` | un dossier par jeu |
| `assets/img/` | vignettes de l'accueil (800 × 500, WebP) |
| `assets/fonts/` | polices auto-hébergées (plus d'appel à Google Fonts) |
| `assets/lib/three.min.js` | three.js r128, utilisé par Schuss (vue 3D) et Front 1916 |
| `assets/js/outil.js` | bouton « accueil » ajouté sur chaque outil + activation du hors-connexion |
| `assets/js/stats.js` | statistiques de visite GoatCounter (mettre son code ligne 6) |
| `manifest.webmanifest`, `sw.js` | application installable et hors connexion |

Voie libre reste dans son propre dépôt (`/voie-libre/`) : l'accueil pointe simplement vers lui.

## Ajouter un outil ou un jeu à la main

1. Créer `jeux/mon-jeu/index.html` (ou `outils/...`).
2. Dans `index.html`, copier un bloc `<li>…</li>` de la grille et changer le lien, le titre, le texte et l'image (`assets/img/mon-jeu.webp`).
3. Dans `sw.js`, ajouter `"jeux/mon-jeu/"` (et l'image) dans la liste `TOUT`, puis changer la valeur de `VERSION` : c'est ce qui force les appareils à recharger le site.
4. Ajouter éventuellement `<script src="../../assets/js/outil.js" data-root="../../"></script>` et `<script src="../../assets/js/stats.js" defer></script>` juste avant `</body>` du nouveau fichier.

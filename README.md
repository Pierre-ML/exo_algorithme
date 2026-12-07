# Exo Algorithme

Un parcours d'entraînement à l'algorithmique en JavaScript, pour rattraper son retard pas à pas. Tu lis un cours, tu codes ta solution dans VS Code, et un petit site local lance les tests et te montre ton algorithme tourner (résultats, valeurs obtenues, `console.log`).

Il te faut Node (version récente). L'interface est faite avec Astro, Tailwind CSS 4 et daisyUI 5 (thème sombre sur mesure) ; `npm install` suffit pour tout récupérer.

## Démarrer

```bash
npm install    # une seule fois
npm start
```

`npm start` construit le site (dossier `dist/`) si besoin, c'est-à-dire s'il n'existe pas ou s'il est plus ancien que `src/`, puis lance le serveur local. Le site s'ouvre sur http://localhost:5050. Pour ne pas ouvrir le navigateur : `npm start -- --no-open`. Pour changer de port : `PORT=5051 npm start`.

L'accueil affiche ton compteur d'exos réussis, le menu complet des niveaux et de tous leurs exos (avec ✓ pour ceux que tu as réussis), et un bouton « Tout vérifier ». Chaque exo a sa propre adresse, par exemple `/exo/niveau-0-bases/exo-01-somme/`.

## Commandes

```bash
npm start        # construit si besoin puis sert le site (http://localhost:5050)
npm run build    # construit le site dans dist/ (astro build)
npm run dev      # développement de l'interface : astro dev (http://localhost:4321) + serveur.js, avec proxy
npm test         # vérifie tous les exos en ligne de commande
```

Ta progression est gardée dans le navigateur (`localStorage`). Le cours, `exo.js` et les tests sont relus dans le navigateur à chaque sauvegarde : pas besoin de reconstruire le site pour travailler un exo. Il ne faut reconstruire (ce que `npm start` fait seul) que si tu ajoutes ou renommes un niveau, un exo ou un titre de cours.

## Vérifier en ligne de commande

```bash
npm test                      # toutes les suites
npm test -- niveau-0          # un niveau
npm test -- exo-03            # les exos dont le nom contient exo-03
npm test -- --details         # affiche les tests échoués (attendu, obtenu, erreur)
npm test -- --json            # sortie JSON
npm test -- --racine <dossier>  # teste <dossier>/<niveau>/<exo>/exo.js
```

## Travailler un exo

1. Ouvre le site et choisis un niveau puis un exo.
2. Lis le cours (onglet **Cours**), puis l'**Énoncé**.
3. Code dans le fichier `exo.js` de l'exo, dans VS Code (bouton « Ouvrir dans VS Code »).
4. Sauvegarde : le site relance les tests tout seul. Regarde l'onglet **Tests**, et essaie ta fonction dans le **Terrain de jeu**.

## Les 8 niveaux

0. `niveau-0-bases` : les bases
1. `niveau-1-boucles` : les boucles
2. `niveau-2-tableaux-chaines` : tableaux et chaînes
3. `niveau-3-objets-map-set` : objets, Map et Set
4. `niveau-4-recherche-tri` : recherche et tri
5. `niveau-5-recursivite` : récursivité
6. `niveau-6-structures-donnees` : structures de données
7. `niveau-7-avance` : avancé

## Règle d'or

Ne regarde les indices qu'après avoir cherché. Se tromper et bloquer fait partie de l'apprentissage : un indice se révèle un par un, et seulement quand tu as vraiment essayé.

## Stack

- Astro (sortie statique) : pages générées au build à partir de `niveaux/`
- Tailwind CSS 4 (`@tailwindcss/vite`), `@tailwindcss/typography` pour le cours, daisyUI 5 pour les composants
- `serveur.js` : serveur Node sans dépendance qui sert `dist/`, l'API (`/api/exos`), les évènements de sauvegarde (`/api/evenements`), les cours, les exos, les tests et le moteur d'exécution (`site/`)

## Organisation

```
niveaux/<niveau>/<exo>/exo.js          le fichier que tu complètes
niveaux/<niveau>/<exo>/ressource.md    le cours
tests/<niveau>/<exo>.test.js           les tests
src/                                   l'interface (pages, composants, scripts, styles)
site/moteur.js, site/executeur.js      le moteur qui exécute tes tests (Web Worker)
serveur.js, outils/                    serveur local, démarrage, vérification en ligne de commande
```

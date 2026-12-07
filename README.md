# Exo Algorithme

Un parcours d'entraînement à l'algorithmique en JavaScript, pour rattraper son retard pas à pas. Tu lis un cours, tu codes ta solution dans VS Code, et un petit site local lance les tests et te montre ton algorithme tourner (résultats, valeurs obtenues, `console.log`).

Aucune dépendance : il suffit de Node (version récente) installé.

## Démarrer

```bash
npm start
```

Le site s'ouvre sur http://localhost:5050. Pour ne pas ouvrir le navigateur : `npm start -- --no-open`. Pour changer de port : `PORT=5051 npm start`.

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

## Organisation

```
niveaux/<niveau>/<exo>/exo.js          le fichier que tu complètes
niveaux/<niveau>/<exo>/ressource.md    le cours
tests/<niveau>/<exo>.test.js           les tests
```

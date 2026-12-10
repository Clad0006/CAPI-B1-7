# ADR-01 : Choix du langage et de l'organisation du code.

> 8 à 12 lignes suffisent. ADR-01 : choix du langage et de l'organisation du code. ADR-02 : décisions sur les règles de validation.

- **Date** : 02/11/2026
- **Statut** : acceptée
- **Auteurs** : A et B
- **Liens** : US-04, US-07 ; Passage d'un projet Java à un projet React car plus adapté (commit)

## Contexte
Il fallait choisir un langage adapté à une application avec formulaires, vote à tour de rôle sur un même appareil et de chargement et export de fichiers JSON. Contraintes : deux sprints et un binôme travaillant à distance.

## Options envisagées

1. **Java** : langage autorisé par le sujet, que nous avions retenu au départ. Inconvénient : une interface avec formulaires et affichage dynamique des votes y est plus lourde à construire.
2. **React (technologies web, JavaScript)** : l'interface se construit par composants, la lecture et l'écriture de JSON sont intégrées au langage. Inconvénient : il fallait changer de technologie après le début du projet.

## Décision

Nous avons décidé de passer de Java à React, plus adapté à une application centrée sur l'interface et sur le JSON. Nous n'avions pas encore écrit beaucoup de code, car la décision a été prise au début du projet : le changement a donc été facile.

## Conséquences

- Positives : un code moins lourd et plus facile à maintenir. Chaque écran correspond à un composant, ce qui facilite la répartition du travail à distance. Le changement a presque rien coûté, puisqu'il est intervenu en début de développement.
- **Négatives** (ce que l'on accepte de perdre) : le temps passé sur Java avant de changer.
- Ce qui nous ferait revenir sur cette décision : rien à ce stade.


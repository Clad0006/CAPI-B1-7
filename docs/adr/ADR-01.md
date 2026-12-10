# ADR-01 : Choix du langage et de l'organisation du code.

> 8 à 12 lignes suffisent. ADR-01 : choix du langage et de l'organisation du code. ADR-02 : décisions sur les règles de validation.

- **Date** : 02/11/2026
- **Statut** : acceptée
- **Auteurs** : A et B
- **Liens** : US-04, US-07 ; Passage d'un projet Java à un projet React car plus adapté (titre du commit)

## Contexte
Il fallait choisir un langage adapté à une application avec formulaires, vote à tour de rôle sur un même appareil et chargement et export de fichiers JSON. Il fallait aussi une organisation du code qui permette de se répartir le travail à distance et de tester les règles de validation. Contraintes : deux sprints et un binôme travaillant à distance.

## Options envisagées

1. **Java** : Langage autorisé par le sujet, que nous avions retenu au départ. Inconvénient : une interface avec formulaires et affichage dynamique des votes y est plus lourde à construire. De plus l'application n'a pas besoin de back-end et fonctionne uniquement sur le client, ce choix était donc inadapté.
2. **React (technologies web, JavaScript)** : L'interface se construit par composants et la lecture et l'écriture de JSON sont intégrées au langage. Inconvénient : il faudrait changer de technologie après le début du projet.

## Décision

Nous avons décidé de passer de Java à React, plus adapté à une application centrée sur l'interface et sur le JSON. Nous n'avions pas encore écrit beaucoup de code, car la décision a été prise au début du projet : le changement a donc été facile. Le code est organisé en séparant la logique de validation (src/functions/validation.jsx) des composants d'interface (configForm.jsx, playersForm.jsx, downloadJSON.jsx). L'utilisation de React nous a permis de facilement construire une interface dynamique et adaptée au besoin.

## Conséquences

- **Positives** : un code plus léger, avec un composant par écran, ce qui facilite le travail à distance. La validation, isolée de l'interface, a pu être testée avant d'être écrite. Le changement n'a presque rien coûté.
- **Négatives** (ce que l'on accepte de perdre) : le temps passé sur Java avant de changer.
- Ce qui nous ferait revenir sur cette décision : Si le projet devenait plus complexe et se mettait à nécessiter un serveur, nous le construirions probablement en Java. Pour ce qui est du coté client, nous ne reviendrions pas sur le changement car ca ne serait pas adapté.


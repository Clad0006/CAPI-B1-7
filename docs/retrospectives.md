# Rétrospective

## Partie A : rétrospective de sprint (séance 3, une demi-page)

### Faits

| US prévues | US terminées | Points prévus | Points réalisés (vélocité) |
|---|---|---|---|
|US-04, US-05(opt), US-07 |US-04, US-05(opt), US-07 |11 |11 |



### Start / Stop / Continue

Chacun écrit **seul 1 idée par colonne**, puis mise en commun.

| Start (commencer à faire) | Stop (arrêter de faire) | Continue (continuer à faire) |
|---|---|---|
| Relire le code du copilote dans la journée | Mal nommer les commits | Estimer en planning poker avant de coder et communiquer sur l'avancement du projet |

### Actions pour le sprint suivant (2 maximum)

| # | Action concrète et vérifiable | Comment saura-t-on qu'elle a été faite ? |
|---|---|---|
| 1 | Écrire des messages de commit qui citent l'US (ex. « US-04 : chargement du backlog JSON ») | L'historique des commits du sprint 2 contient l'identifiant de l'US dans chaque message |


---

## Partie B : rétrospective de fin de projet (séance 4, 3 questions)

### 1. Estimation et réalité (3 US)

| US | Estimation (points) | Temps réel passé | Commentaire |
|---|---|---|---|
|US-04 |5 |4 | Charger le fichier et lire les champs s'est avéré plus facile que prévu |
|US-01 |3 |2 | On a combiné US-01 et US-02 dans une seule tâche de validation ce qui a baissé les difficultés individuelles des tâches pour donner une difficulté réelle combinée de 4|
|US-02 |3 |2 | Même commentaire que pour US-01 |


Conclusion sur l'estimation en difficulté (2 lignes) :

### 2. Une pratique

Parmi la programmation par paires, les tests écrits avant le code, l'intégration continue et la revue croisée : **laquelle vous a été la plus utile, laquelle vous a le plus gênés ?** Pourquoi, avec un exemple précis de votre projet (3 lignes) :

Les tests écrits avant le code se sont avérés les plus utiles car ils ont permis d'avoir un ensemble de résultats attendus pour la fonction de validation et un objectif à atteindre pour considérer la fonction comme fonctionnelle.
Nous n'avons pas fait de programmation par paires ni de revue croisée a cause du distanciel, et l'intégration continue n'a pas été particulièrement gênante. Cependant, nous ne trouvons pas qu'elle ait été particulièrement utile non plus de par la simplicité du projet et le nombre réduit de tests. Une CI est plus utile sur un projet complexe qui pourrait avoir des régressions inattendues qui seraient repérés par celle-ci.

### 3. L'IA

- Tâches où elle a fait gagner du temps, et tâches où elle en a fait perdre (d'après `AI_LOG.md`) :
 - Elle a fait gagner du temps dans toutes les tâches pour laquelle on l'a utilisée car elle a permis de générer du code répétitif ou long qui ne présentait pas de challenge technique.
- Nombre de propositions rejetées ou corrigées :
 - 2 modifications, 0 rejets. Modification sur la CI pour enlever certains blocs qui n'étaient pas nécessaires a notre projet, legère modification sur le formulaire de joueurs pour simplifier le code.
- Ce que nous ferions différemment :
 - Rien. Nous avons utilisé l'IA avec discernement pour nous faire gagner du temps là ou nous le pouvions et avons toujours vérifié ses résultats pour s'assurer de la qualité du code.

Note. Nous allons utiliser l'IA pour améliorer le visuel du site par simple souci de présentation, cela ne fait pas partie du projet. La plupart des fichiers CSS seront donc probablement générés.

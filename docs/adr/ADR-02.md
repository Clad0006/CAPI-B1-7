# ADR-02 : décisions sur les règles de validation.

- **Date** : 10/12/2026
- **Statut** : acceptée
- **Auteurs** : A et B
- **Liens** : <US, CA, lignes de la table de décision, issues, PR>

## Contexte

Trancher sur l'interprétation des cartes café dans le calcul de l'estimation lors d'une partie a majorité absolue.

## Options envisagées

1. **Ignorer les cartes café si elles ne sont pas unanime** : 
    - Avantages : Permet à la validation de valider une règle de majorité absolue et de continuer la partie
    - Inconvénients : Les utilisateurs souhaitant une pause sont ignorés même s'ils sont en majorité
2. **Compter les cartes café dans le calcul de la majorité** :
    - Avantages : Permet de calculer une réelle majorité absolue des opinions du groupe
    - Inconvénients : Une majorité de café passe automatiquement le tour à cause de la règle sur l'unanimité du café. Le jeu peut se retrouver bloqué.

## Décision

Nous avons décidé de prendre la première option, celle d'ignorer le nombre de cafés dans le compte de la majorité absolue.
Cette décision a été prise car le café ne sera jamais déclenché tant qu'il n'est pas unanime, nous avons donc choisi de ne pas risquer que la partie soit bloquée
par des tours qui bouclent.

## Conséquences

- Positives : L'estimation avance même lorsqu'il y a un nombre important de cafés
- **Négatives** (ce que l'on accepte de perdre) : Le vote du groupe n'est pas entièrement considéré car une partie de celui ci a voté café au lieu d'une estimation
- Ce qui nous ferait revenir sur cette décision : Si le café pouvait etre déclenché avec une majorité au lieu d'une unanimité.

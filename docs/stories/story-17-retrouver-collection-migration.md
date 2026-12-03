# Retrouver sa collection après migration

Status: Draft
Epic: Qualité et exploitation

En tant que collectionneur,  
Je veux rouvrir ma collection après une mise à jour,  
Afin de retrouver mes choix et mes fiches.

## Critères d’acceptation

Étant donné une base locale d’une version précédente avec valeurs manquantes.  
Quand j’ouvre l’app mise à jour avec une migration invalide puis une migration valide.  
Alors le premier essai conserve l’état précédent. Au second, les fiches retrouvent leurs identifiants, notes, statuts, favoris et valeurs manquantes.  
Ne doit pas : changer la version du catalogue pendant la migration privée.  
Vérifié par : comparer les versions et ouvrir Collection après chaque essai.

## Contexte embarqué

Ouverture, stockage privé et Collection. Versionner le catalogue et les données privées séparément et migrer les données privées dans une transaction.

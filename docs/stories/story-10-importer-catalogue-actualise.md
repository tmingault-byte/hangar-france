# Importer un catalogue actualisé

Status: Draft
Epic: Suivre un avion

En tant que collectionneur,  
Je veux charger un lot commun par identifiant stable,  
Afin de retrouver mes choix avec les tarifs à jour.

## Critères d’acceptation

Étant donné un D.520 suivi, favori et annoté.  
Quand j’importe un lot valide qui le retire puis un lot plus récent qui le réintroduit à un nouveau prix.  
Alors le D.520 disparaît du hangar, du total et des nouvelles publications, puis revient avec son état privé et son nouveau prix dans le total Wishlist.  
Ne doit pas : modifier une copie déjà publiée.  
Vérifié par : comparer les deux imports, la fiche, le total et l’ancien lien.

Étant donné un lot actif.  
Quand je rejoue son contenu puis importe une version antérieure, un contenu différent sous la même version et des fichiers avec doublon, encodage ou identifiant invalide.  
Alors le rejeu laisse le lot en place et chaque fichier invalide affiche un motif de refus. Un lot plus récent valide avec BOM s’ouvre avec ses valeurs nulles.  
Ne doit pas : effacer les données personnelles lors du refus.  
Vérifié par : enchaîner les imports et vérifier la version active et les statuts après chaque tentative.

## Contexte embarqué

Import et hangar. Références : `data/hangar-france.json`, `data/README.md`. Remplacement complet après validation du contrat du PRD, version séparée des données privées. Comparaison date puis révision numérique. Accepter UTF-8 avec ou sans BOM. Valider identifiants canoniques, unicité, correspondance URL, types, dates et valeurs nulles.

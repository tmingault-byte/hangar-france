# Combiner les filtres du hangar

Status: Draft
Epic: Suivre un avion

En tant que collectionneur,  
Je veux intersecter rang, statut et favoris,  
Afin de retrouver les variantes qui m’intéressent.

## Critères d’acceptation

Étant donné des fiches réparties entre les rangs I à IX, plusieurs statuts et des favoris.  
Quand je combine les trois filtres puis les réinitialise.  
Alors je vois uniquement leur intersection, puis toutes les fiches dans l’ordre prévu.  
Ne doit pas : changer le favori d’une fiche filtrée.  
Vérifié par : tester chaque rang et comparer l’ordre de deux homonymes issus d’un lot inversé.

## Contexte embarqué

Hangar, résultats et Collection. Tri partagé avec la liste publiée : rang croissant, rang absent en dernier, nom sans casse ni accents, identifiant exact.

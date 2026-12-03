# Valider un complément sourcé

Status: Draft
Epic: Suivre un avion

En tant que collectionneur,  
Je veux examiner puis confirmer un complément,  
Afin de enrichir une fiche personnelle avec une donnée vérifiable.

## Critères d’acceptation

Étant donné une fiche avec des notes et une proposition de rang.  
Quand j’ouvre la proposition puis confirme son rang deux fois.  
Alors la proposition affiche sa source et une cause possible de l’absence de résultat initial. Seule la confirmation applique le rang, une seule fois.  
Ne doit pas : remplacer les notes saisies.  
Vérifié par : comparer la fiche à chaque étape et contrôler la requête de recherche.

Étant donné un brouillon personnel et une recherche sans résultat.  
Quand je lance la recherche, puis ouvre le hangar après l’arrivée d’une variante officielle homonyme.  
Alors la recherche conserve la saisie et le hangar présente les deux fiches séparées.  
Ne doit pas : rattacher le favori personnel à l’identifiant wiki.  
Vérifié par : relire le brouillon puis ouvrir les deux fiches et contrôler leurs identifiants.

## Contexte embarqué

Fiche personnelle et recherche de compléments. Les notes restent locales. Les champs validés peuvent devenir publics dans une publication.

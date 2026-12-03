# Marquer un avion favori

Status: Approved
Epic: Suivre un avion

En tant que collectionneur,  
Je veux confirmer ou retirer un favori,  
Afin de retrouver mes fiches préférées.

## Critères d’acceptation

Étant donné un avion débloqué avec une note et sans favori.  
Quand je le marque favori deux fois et rouvre l’app, puis retire le favori et rouvre l’app.  
Alors la carte affiche successivement le favori puis son retrait après chaque relance.  
Ne doit pas : modifier le statut Débloqué.  
Vérifié par : contrôler carte, statut et note aux deux relances.

## Contexte embarqué

Carte et fiche. Stocker le booléen par profil et identifiant dès confirmation. Valeur initiale : non.

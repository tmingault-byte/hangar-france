# Suivre la progression du D.520

Status: Approved
Epic: Suivre un avion

En tant que collectionneur,  
Je veux modifier le statut d’un avion,  
Afin de retrouver ma progression après fermeture.

## Critères d’acceptation

Étant donné un profil neuf et le D.520 au statut Non suivi.  
Quand je confirme Wishlist, puis Débloqué deux fois et rouvre l’app.  
Alors Collection affiche d’abord 22 000 SL, puis 0 SL et un seul D.520 débloqué après réouverture.  
Ne doit pas : modifier le favori du D.520.  
Vérifié par : relever le total après chaque choix et le favori avant et après relance.

Étant donné un D.520 débloqué.  
Quand je confirme Non suivi.  
Alors il disparaît des deux listes et sa fiche affiche Non suivi.  
Ne doit pas : effacer ses notes.  
Vérifié par : contrôler la fiche et les deux listes après relance.

## Contexte embarqué

Fiche, Collection et stockage privé local. Écriture par profil et identifiant dès confirmation. Un choix remplace l’état courant sans historique ni date de déblocage rétroactive.

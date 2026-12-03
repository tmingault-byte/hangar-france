# Publier sa collection par lien

Status: Draft
Epic: Suivre un avion

En tant que collectionneur,  
Je veux publier une copie datée et l’ouvrir par lien,  
Afin de montrer mes avions à une autre personne.

## Critères d’acceptation

Étant donné des envies et des avions débloqués, dont une fiche manuelle avec notes et photo.  
Quand je publie puis ouvre le lien sans profil et modifie un statut local.  
Alors la liste datée présente les statuts publiés dans l’ordre du hangar et garde sa copie initiale après la modification locale.  
Ne doit pas : divulguer les notes privées.  
Vérifié par : ouvrir le lien en session anonyme et vérifier la réponse, notamment l’absence des notes et de la photo personnelle.

## Contexte embarqué

Collection et lecteur de lien. Service HTTPS, propriétaire authentifié pour les écritures, contrôle du lien à chaque lecture, liste de champs publics autorisés et aucun jeton privé dans l’app.

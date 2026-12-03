# Révoquer un lien de collection

Status: Approved
Epic: Publier une collection

En tant que propriétaire d’une publication,  
Je veux mettre à jour ou retirer mon lien,  
Afin de contrôler l’accès à ma collection.

## Critères d’acceptation

Étant donné un partage actif déjà repris par un autre profil.  
Quand je republie après une modification locale, révoque deux fois puis republie.  
Alors la première republication met à jour le même lien. La révocation coupe la lecture et la dernière publication crée un nouveau lien.  
Ne doit pas : retirer les fiches déjà reprises chez le destinataire.  
Vérifié par : ouvrir les liens dans une session anonyme après chaque action et contrôler la collection destinataire.

## Contexte embarqué

Collection et lecteur public. Propriétaire authentifié. Enregistrer les instants en UTC et afficher le jour en Europe/Paris.

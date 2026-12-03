# Réessayer un enregistrement local

Status: Approved
Epic: Qualité et exploitation

En tant que collectionneur,  
Je veux reprendre une saisie après un échec,  
Afin de éviter de perdre mon travail.

## Critères d’acceptation

Étant donné une variante enregistrée et une modification en cours.  
Quand je confirme pendant une panne de stockage, puis réessaie une fois le stockage disponible.  
Alors l’app conserve l’état confirmé et la saisie, indique comment réessayer puis affiche la modification après succès.  
Ne doit pas : modifier le statut de la fiche.  
Vérifié par : simuler la panne et contrôler le formulaire, la fiche et Profil.

## Contexte embarqué

Formulaire, stockage privé et Profil. Afficher dans Profil le risque de perte à la désinstallation.

# Remplacer une photo personnelle

Status: Approved
Epic: Ajouter une variante

En tant que collectionneur,  
Je veux remplacer ou retirer la photo d’une fiche,  
Afin de garder une illustration à jour.

## Critères d’acceptation

Étant donné une fiche illustrée.  
Quand je remplace la photo avec un échec simulé, réessaie avec succès puis retire la nouvelle photo.  
Alors l’ancienne reste lisible après l’échec. Après chaque succès, la fiche affiche le changement et l’ancien fichier disparaît.  
Ne doit pas : effacer les notes de la fiche.  
Vérifié par : comparer la fiche et ses fichiers après chacune des trois opérations.

## Contexte embarqué

Fiche et stockage de photos. Supprimer l’ancienne photo après confirmation de l’enregistrement du changement.

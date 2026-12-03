# Expérience utilisateur de Hangar France

## Parcours clés

1. **Suivre le D.520.** Au premier lancement, ouvrir Aviation militaire. Les quatre autres catégories restent visibles avec le libellé « Indisponible ». Chercher « D.520 », ouvrir sa fiche et l’ajouter à la liste d’envies. Vérifier le total de 22 000 SL si la liste était vide. Marquer l’avion comme débloqué, puis retrouver son statut après réouverture.
2. **Préparer ses achats.** Combiner les filtres par rang, statut et favoris dans le Hangar. Dans Collection, lire le total des achats connus et le nombre d’avions sans tarif SL. Un changement de favori laisse le statut intact.
3. **Ajouter une variante.** Saisir le nom, puis une photo et des notes si besoin. Lire la source et la raison proposée pour l’absence de résultat. Confirmer chaque complément avant de l’appliquer.
4. **Partager une liste.** Voir les entrées à publier, puis confirmer la publication. Toute personne qui a le lien peut lire la liste sans profil. Un autre profil peut reprendre les entrées en gardant ses choix existants. Le propriétaire peut désactiver le lien. Les copies déjà reprises restent accessibles à leurs destinataires.

## Écrans et hiérarchie

- **Premier lancement** : choix de la collection, puis accès au Hangar.
- **Hangar** : recherche, filtres, cartes. Chaque carte donne le visuel, le nom, le rang, l’indice de bataille aérien réaliste, le prix d’achat, le statut et le favori.
  - **Fiche** : nom et actions de suivi, visuel agrandi, indices Arcade, Réaliste et Simulation, prix, points de recherche et lien wiki daté. Afficher les autres modes d’obtention documentés.
- **Collection** : avions débloqués, liste d’envies et total. Ouvrir ici l’ajout manuel et les commandes de publication.
- **Profil** : risque de perte à la désinstallation et version du catalogue.
- **Liste publiée** : vue accessible par lien, distincte de la collection privée, avec l’action « Reprendre la liste » pour le profil destinataire.

## Principes d’interface

- Appliquer l’[identité](brand.md) et la [direction visuelle commune](../DESIGN.md). Dans le Hangar et la Collection, poser les cartes blanches sur le fond ivoire. Utiliser le bleu nuit pour les zones d’illustration, le texte et la navigation, la rouille pour l’action principale de la fiche et le gris bleuté pour les séparateurs. Composer les titres et les noms de variantes en Barlow Condensed SemiBold, le texte et les valeurs en Inter.
- Prendre deux colonnes quand la largeur le permet et une seule quand les libellés manquent de place. Garder les détails techniques dans la fiche. Trier les cartes selon le [PRD](prd.md), par rang, nom puis identifiant.
- Nommer les gestes et leurs effets. « Marquer comme débloqué », « Achat : 22 000 SL », « Toute personne qui a le lien peut ouvrir la liste ». Afficher « Gratuit » pour zéro et « Sans tarif SL » pour un prix inconnu.
- Si une image manque, garder la carte et ses données visibles avec une vignette neutre et « Image indisponible ». Hors connexion, garder le catalogue embarqué consultable.
- Si la recherche ne donne rien, proposer de modifier la saisie ou d’effacer les filtres. Si la liste d’envies est vide, proposer de revenir au Hangar.
- Afficher les erreurs de saisie près du champ. En cas d’échec d’enregistrement, garder la saisie et le dernier état confirmé, puis proposer l’action adaptée : libérer de l’espace si nécessaire, puis réessayer. Si le lien a été désactivé, afficher « Cette liste n’est plus accessible par ce lien. »
- Prévoir des cibles tactiles de 44 points minimum et un contraste de 4,5:1 pour les textes courants. Donner un nom accessible à chaque commande, distinguer statut et favori par du texte et vérifier le parcours D.520 à 200 % et au lecteur d’écran.

## Hors périmètre V1

- Ouverture des collections Calculatrices, Synthétiseurs, Consoles de jeux et Ordinateurs.
- Publication des notes privées et des photos personnelles.
- Répertoire public des listes et synchronisation des collections privées entre appareils.

# Hangar France

Créer une application mobile de cartes à collectionner consacrée aux avions
français de War Thunder. Le catalogue initial est le fichier
`data/hangar-france.json` (65 variantes, version 2026-12-03.3).
Ce brief sert aux trois parcours de l’exercice.

## Premier parcours à tester

1. Choisir la collection Aviation militaire dans l’onboarding. Afficher aussi
   Calculatrices, Synthétiseurs, Consoles de jeux et Ordinateurs.
2. Ouvrir le catalogue, rechercher « D.520 » et ouvrir sa fiche. Afficher le
   visuel via `imageUrl`, le rang, les BR aériens, le coût d’achat de 22 000 SL,
   les points de recherche et le lien daté vers le wiki.
3. Ajouter le D.520 à la wishlist et vérifier le total. Passer l’avion au
   statut Débloqué, rouvrir l’app et vérifier la persistance du statut.
4. Vérifier les cas Gratuit (D.371) et Sans tarif SL (D.371 H.S.9).
   Un prix inconnu est exclu du total avec un compte visible des fiches
   concernées.
5. Ouvrir l’app avec le catalogue embarqué et une image indisponible.
   La carte reste lisible et utilise une vignette de secours.

## Périmètre complet

- Filtrer par rang, statut et favoris. Les favoris sont indépendants du statut.
- Importer un catalogue actualisé par identifiant stable. Le catalogue est
  commun et les statuts, notes et ajouts manuels appartiennent à l’utilisateur.
- Saisir une variante manuelle avec un nom, une photo et des notes. Proposer
  des compléments depuis des sources vérifiables, en indiquant pourquoi la
  recherche initiale a pu échouer. L’utilisateur valide les suggestions.
- Publier explicitement une collection réutilisable en excluant les notes
  privées. Tester sa consultation depuis un autre profil.
- Reprendre le fonctionnement du script Python par template. Les tarifs
  concernent l’achat en jeu en Silver Lions. Les autres modes d’obtention
  sont indiqués quand la source les documente.

## Parcours de production

- LM Studio génère le code React Native pour Expo et le script Python. Expo Go
  ou Expo Snack sert à vérifier le rendu sur téléphone.
- Base44 ou Lovable génère une version no-code mobile du même parcours.
  Conserver le code exporté dans le dépôt de rendu.
- Maestro produit la spécification, puis les tests d’acceptation, puis
  l’implémentation. Faire valider la spécification avant de lancer le code.

Comparer les résultats sur le même lot de données et conserver les preuves
(temps réel, captures, frais, limites, tests et exports) pour le PDF compact.

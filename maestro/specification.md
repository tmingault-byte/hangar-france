# CollecTrack — cahier des charges commun

L’utilisateur choisit une ou plusieurs catégories au démarrage (calculatrices,
synthétiseurs, consoles de jeux, ordinateurs). La démo suit HP-67, HP-41C
et HP-48SX. Le format de catalogue reste indépendant de la catégorie.

1. L’onboarding permet de modifier le choix après la première ouverture.
2. Le script Python lit chaque template JSON, collecte les données via une API,
   normalise les valeurs et exporte un catalogue compatible Expo.
3. Chaque fiche présente identité, caractéristiques, histoire, photos et
   documentation. Chaque donnée collectée conserve sa provenance. Les
   images réutilisées exigent une licence et un crédit.
4. Les statuts « Je l’ai », « Manquante » et « Wishlist » persistent.
5. Les prix neuf d’époque et occasion affichent source, devise et date.
   Une absence de données affiche « Indisponible ». Les raccourcis ouvrent
   des recherches d’annonces sur les sites pertinents pour la catégorie.
6. L’ajout manuel saisit nom, photo et notes. L’IA propose des compléments
   sourcés et une explication de l’absence, avec le niveau de certitude.
   Le propriétaire valide les compléments avant leur intégration.
7. Le lieu de trouvaille, le vendeur, le contexte et les commentaires
   restent associés à l’exemplaire personnel.
8. Une publication explicite rend la liste réutilisable par un autre
   utilisateur. Les notes personnelles et le vendeur restent privés.

## Vérifications d’acceptation

- Sélectionner deux catégories, fermer et rouvrir l’application.
- Ouvrir la HP-41C, vérifier une source et changer son statut.
- Contrôler qu’une fiche sans donnée de cote affiche « Indisponible » et
  ouvre une recherche d’annonces correctement encodée.
- Ajouter manuellement une référence mal orthographiée, puis refuser ou valider
  une proposition sourcée. Une recherche infructueuse conserve la saisie.
- Renseigner un vendeur et une note, publier puis réutiliser la liste depuis
  un autre compte. Vérifier l’absence des champs privés dans la liste publiée.
- Importer un catalogue produit avec un nouveau template sans modifier Python.

## Protocole comparatif

Donner ce même périmètre à LM Studio, Base44 et Maestro. Dans Maestro, faire
valider la spec avant le code et demander les tests avant l’implémentation.
Chronométrer jusqu’au premier parcours utilisable puis jusqu’au dernier test.
Relever les frais réellement engagés, les corrections, les données transmises,
les exports et les résultats des tests. Capturer les étapes et conserver les
prompts. Noter sur 5 avec une preuve par note pour le coût, la confidentialité,
la vitesse, la maîtrise du code, la collecte, la réversibilité et la prise en
main. Statut de ce document : proposition de cadrage à soumettre dans Maestro.

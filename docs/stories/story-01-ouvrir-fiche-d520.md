# Ouvrir la fiche D.520

Status: Draft
Epic: Suivre un avion

En tant que collectionneur,  
Je veux ouvrir la fiche d’une variante,  
Afin de connaître son coût et son origine.

## Critères d’acceptation

Étant donné un premier lancement avec le lot embarqué.  
Quand je lis les catégories et choisis Aviation militaire.  
Alors le hangar s’ouvre et les quatre autres catégories du brief restent visibles et indisponibles.  
Ne doit pas : enregistrer de statut pour une variante.  
Vérifié par : tenter d’ouvrir chaque catégorie puis consulter Collection.

Étant donné le hangar ouvert.  
Quand je cherche « d 520 », puis l’identifiant wiki, et ouvre le résultat.  
Alors chaque recherche trouve une seule carte D.520. La fiche affiche son image, son rang, ses BR AB/RB/SB, ses points de recherche, 22 000 SL et son lien wiki daté.  
Ne doit pas : ouvrir la fiche d’une autre variante.  
Vérifié par : comparer chaque résultat et chaque champ au JSON, puis chercher un nom accentué sans ses accents.

Étant donné une première ouverture hors connexion et une image indisponible.  
Quand j’ouvre la fiche du D.520.  
Alors la vignette de secours s’affiche et les données embarquées restent lisibles.  
Ne doit pas : effacer le lien wiki.  
Vérifié par : lancer l’app en mode avion puis contrôler la fiche.

## Contexte embarqué

Catalogue et écran de fiche. Référence : `data/hangar-france.json` et `DESIGN.md`. Une carte par identifiant wiki. Signaler chaque donnée absente et afficher les autres modes d’obtention documentés.
